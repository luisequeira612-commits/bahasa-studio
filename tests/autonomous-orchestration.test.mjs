import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { createPlan } from "../autonomous/core/planner.mjs";
import { createVerificationEngine } from "../autonomous/verification/verification-engine.mjs";
import {
  createAgentRun, getReadyAgentTasks, startAgentTask,
  recordAgentOutcome, recordTaskVerification, approveVerifiedTask, AGENT_CAPABILITIES
} from "../autonomous/orchestration/agent-orchestrator.mjs";

const policy = { orchestration: { maxRetriesPerTask: 2, maxConcurrentAgents: 1 } };
function plan(tasks) {
  return createPlan({ objective: "Probar orquestación segura", tasks });
}
function task(title, kind, dependsOn = [], risk = "low") {
  return {
    title, description: "Realizar la tarea " + title, kind, dependsOn, risk,
    acceptanceCriteria: ["Informe verificable"],
    verificationPlan: [{ criterion: "Informe verificable", validatorId: "repository-tests" }]
  };
}
const verificationEngine = createVerificationEngine({
  validators: { "repository-tests": async () => ({ passed: true, evidence: "node --test: deterministic fixture passed" }) }
});
async function verified(task) {
  return verificationEngine.verifyTask({ task });
}
function makeRun(tasks, options = {}) {
  return createAgentRun({ plan: plan(tasks), policy, runId: "test-run", ...options });
}

test("assigns specialist roles but grants no write, execution, network or merge capabilities", () => {
  const run = makeRun([
    task("Investigar fuentes", "research"),
    task("Implementar propuesta", "implementation"),
    task("Verificar evidencia", "verification")
  ]);
  assert.deepEqual(run.tasks.map((item) => item.role), ["researcher", "implementer", "verifier"]);
  for (const role of Object.keys(AGENT_CAPABILITIES)) {
    assert.equal(AGENT_CAPABILITIES[role].canWrite, false);
    assert.equal(AGENT_CAPABILITIES[role].canExecute, false);
    assert.equal(AGENT_CAPABILITIES[role].canUseNetwork, false);
    assert.equal(AGENT_CAPABILITIES[role].canMerge, false);
  }
});

test("rejects dependency cycles and invalid plans", () => {
  const cyclic = plan([
    { ...task("First", "research", ["second-02"]) },
    { ...task("Second", "research", ["first-01"]) }
  ]);
  assert.throws(() => createAgentRun({ plan: cyclic, policy, runId: "cycle" }), /cycle/i);
  assert.throws(() => createAgentRun({
    plan: { system: "BS-ADS", objective: "x", executionMode: "provider_assisted", tasks: [] },
    policy, runId: "bad"
  }), /planning_only/);
  const incomplete = createPlan({
    objective: "Plan incompleto",
    tasks: [{
      title: "Tarea sin verificador", description: "Solo propuesta",
      acceptanceCriteria: ["Informe verificable"], risk: "low"
    }]
  });
  assert.throws(() => createAgentRun({ plan: incomplete, policy, runId: "incomplete" }), /exactly one verification plan entry/);
});

test("only schedules tasks whose dependencies have completed", async () => {
  const run = makeRun([task("Research", "research"), task("Build", "implementation", ["research-01"])]);
  assert.deepEqual(getReadyAgentTasks(run).map((item) => item.id), ["research-01"]);
  startAgentTask(run, "research-01");
  recordAgentOutcome(run, "research-01", { status: "draft", summary: "Evidence gathered" });
  assert.deepEqual(getReadyAgentTasks(run), []);
  recordTaskVerification(run, "research-01", await verified(run.tasks[0]));
  assert.deepEqual(getReadyAgentTasks(run).map((item) => item.id), ["build-02"]);
});

test("agent output is always unverified until deterministic verification passes", async () => {
  const run = makeRun([task("Audit", "audit")]);
  startAgentTask(run, "audit-01");
  const item = recordAgentOutcome(run, "audit-01", {
    status: "draft", summary: "The agent claims success", evidence: ["agent output"]
  });
  assert.equal(item.status, "awaiting_verification");
  assert.equal(item.result.trust, "unverified_agent_output");
  assert.throws(() => recordTaskVerification(run, "audit-01", {
    authority: "deterministic", status: "passed", checks: []
  }), /verification engine/);
  recordTaskVerification(run, "audit-01", await verified(item));
  assert.equal(run.status, "completed");
});

test("bounds retries and blocks a task after its retry budget is consumed", () => {
  const run = makeRun([task("Audit", "audit")]);
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    startAgentTask(run, "audit-01");
    const item = recordAgentOutcome(run, "audit-01", {
      status: "retryable_failure", summary: "Transient provider failure"
    });
    if (attempt < 3) assert.equal(item.status, "queued");
    else assert.equal(item.status, "blocked");
  }
  assert.equal(run.tasks[0].attempts, 3);
  assert.throws(() => startAgentTask(run, "audit-01"), /not queued/);
});

test("requires evidence for every acceptance criterion before completing a task", async () => {
  const run = makeRun([task("Audit", "audit")]);
  startAgentTask(run, "audit-01");
  recordAgentOutcome(run, "audit-01", { status: "draft", summary: "Draft" });
  const failedEngine = createVerificationEngine({ validators: { "repository-tests": async () => ({ passed: false, evidence: "No passing test evidence" }) } });
  const item = recordTaskVerification(run, "audit-01", await failedEngine.verifyTask({ task: run.tasks[0] }));
  assert.equal(item.verification.status, "failed");
  assert.equal(item.status, "queued");
});

test("creates an evidence-bound repair packet when deterministic verification fails", async () => {
  const run = makeRun([task("Audit", "audit")]);
  startAgentTask(run, "audit-01");
  recordAgentOutcome(run, "audit-01", {
    status: "draft", summary: "Draft proposal", proposal: { claim: "unverified" }
  });
  const failedEngine = createVerificationEngine({
    validators: { "repository-tests": async () => ({ passed: false, evidence: "Expected local test evidence is missing" }) }
  });
  const item = recordTaskVerification(run, "audit-01", await failedEngine.verifyTask({ task: run.tasks[0] }));
  assert.equal(item.status, "queued");
  assert.equal(item.repairPacket.kind, "bs-ads-verified-repair-packet");
  assert.equal(item.repairPacket.status, "repair_required");
  assert.equal(item.repairPacket.taskId, "audit-01");
  assert.equal(item.repairPacket.failedCriteria.length, 1);
  assert.equal(item.repairPacket.failedCriteria[0].criterion, "Informe verificable");
  assert.match(item.repairPacket.failedCriteria[0].evidenceSha256, /^[a-f0-9]{64}$/);
  assert.equal(item.repairPacket.retriesRemaining, 2);
  assert.equal(item.repairPacket.repairContract.mayWriteRepository, false);
  assert.equal(item.repairPacket.repairContract.mayExecuteCode, false);
  assert.equal(item.repairPacket.repairContract.mayUseNetwork, false);
  assert.equal(item.repairPacket.repairContract.mayPublishOrMerge, false);
  assert.equal(item.repairPacket.certification, "not_certified");
  const retryTask = getReadyAgentTasks(run)[0];
  assert.equal(retryTask.id, "audit-01");
  assert.equal(retryTask.repairContext.packet.taskId, "audit-01");
  assert.equal(item.repairPacket.proposalSha256,
    createHash("sha256").update(JSON.stringify({ claim: "unverified" }), "utf8").digest("hex"));
  assert.deepEqual(retryTask.repairContext.previousProposal, { claim: "unverified" });
  assert.equal(retryTask.repairContext.packet.failedCriteria[0].evidenceSha256,
    item.repairPacket.failedCriteria[0].evidenceSha256);
});

test("stops repair retries and requests human review after the final failed verification", async () => {
  const run = makeRun([task("Audit", "audit")]);
  const failedEngine = createVerificationEngine({
    validators: { "repository-tests": async () => ({ passed: false, evidence: "The required test remains failing" }) }
  });
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    startAgentTask(run, "audit-01");
    recordAgentOutcome(run, "audit-01", { status: "draft", summary: "Attempt " + attempt });
    const item = recordTaskVerification(run, "audit-01", await failedEngine.verifyTask({ task: run.tasks[0] }));
    if (attempt < 3) {
      assert.equal(item.status, "queued");
      assert.equal(item.repairPacket.status, "repair_required");
    } else {
      assert.equal(item.status, "blocked");
      assert.equal(item.repairPacket.status, "human_review_required");
      assert.equal(item.repairPacket.retriesRemaining, 0);
      assert.equal(item.repairPacket.nextAction, "stop_retries_and_request_human_review");
    }
  }
});

test("medium and higher risk tasks wait for trusted host authorization after verification", async () => {
  let humanConfirmed = false;
  const run = makeRun([task("Implementar cambio", "implementation", [], "medium")], {
    humanApprovalAuthorizer: (request) => humanConfirmed &&
      request.taskId === "implementar-cambio-01" && request.runId === "test-run" &&
      request.risk === "medium" && request.verificationStatus === "passed"
  });
  startAgentTask(run, "implementar-cambio-01");
  recordAgentOutcome(run, "implementar-cambio-01", { status: "draft", summary: "Propuesta lista" });
  const waiting = recordTaskVerification(run, "implementar-cambio-01", await verified(run.tasks[0]));
  assert.equal(waiting.status, "awaiting_human_approval");
  assert.equal(run.status, "running");
  assert.throws(() => approveVerifiedTask(run, "implementar-cambio-01", {
    actor: "human", approved: true, rationale: "El agente intenta declarar una aprobación."
  }), /Trusted host did not authorize/);
  humanConfirmed = true;
  approveVerifiedTask(run, "implementar-cambio-01", {
    approved: true, rationale: "Revisé la evidencia y el diff."
  });
  assert.equal(run.status, "completed");
  assert.equal(run.tasks[0].status, "completed");
});

test("rejects cloned verification results and keeps trusted evidence immutable", async () => {
  const run = makeRun([task("Audit", "audit")]);
  startAgentTask(run, "audit-01");
  recordAgentOutcome(run, "audit-01", { status: "draft", summary: "Draft" });
  const trusted = await verified(run.tasks[0]);
  assert.throws(() => { trusted.checks[0].evidenceSha256 = "0".repeat(64); }, TypeError);
  const forged = {
    ...trusted,
    checks: trusted.checks.map((check) => ({ ...check, evidenceSha256: "0".repeat(64) }))
  };
  assert.throws(() => recordTaskVerification(run, "audit-01", forged), /BS-ADS deterministic verification engine/);
  const accepted = recordTaskVerification(run, "audit-01", trusted);
  assert.equal(accepted.verification.status, "passed");
});


test("preserves a bounded JSON curriculum proposal inside the unverified task result", () => {
  const run = makeRun([task("Draft unit", "implementation")]);
  startAgentTask(run, "draft-unit-01");
  const proposal = { kind: "curriculum_unit", language: "it", level: "A1", unit: { unitNumber: 1 } };
  const item = recordAgentOutcome(run, "draft-unit-01", {
    status: "draft", summary: "Draft created", proposal
  });
  proposal.language = "fr";
  assert.equal(item.result.proposal.language, "it");
  assert.equal(item.result.trust, "unverified_agent_output");
});

test("rejects non-object, non-serializable or oversized curriculum proposal payloads", () => {
  for (const proposal of [null, "not-an-object", () => {}]) {
    const run = makeRun([task("Draft unit", "implementation")]);
    startAgentTask(run, "draft-unit-01");
    assert.throws(() => recordAgentOutcome(run, "draft-unit-01", {
      status: "draft", summary: "Draft created", proposal
    }), /proposal/);
  }
  const run = makeRun([task("Draft unit", "implementation")]);
  startAgentTask(run, "draft-unit-01");
  assert.throws(() => recordAgentOutcome(run, "draft-unit-01", {
    status: "draft", summary: "Draft created", proposal: { content: "x".repeat(250001) }
  }), /250000/);
});


test("routes repository test failures to an implementer while retaining independent verification", async () => {
  const run = makeRun([task("Build curriculum", "implementation")]);
  startAgentTask(run, "build-curriculum-01");
  recordAgentOutcome(run, "build-curriculum-01", {
    status: "draft", summary: "Initial proposal", proposal: { section: "draft" }
  });
  const failedEngine = createVerificationEngine({
    validators: { "repository-tests": async () => ({ passed: false, evidence: "A required regression test failed" }) }
  });
  const item = recordTaskVerification(run, "build-curriculum-01",
    await failedEngine.verifyTask({ task: run.tasks[0] }));
  const retry = getReadyAgentTasks(run)[0];
  assert.equal(item.role, "implementer");
  assert.equal(retry.role, "implementer");
  assert.equal(retry.repairContext.routing.recommendedRole, "implementer");
  assert.equal(retry.repairContext.routing.verificationRole, "verifier");
  assert.deepEqual(retry.repairContext.routing.specialists, ["implementer"]);
  assert.equal(retry.capabilities.canWrite, false);
  assert.equal(run.tasks[0].role, "implementer");
});

test("routes offline research quality failures to a researcher without granting new capabilities", async () => {
  const researchTask = {
    ...task("Research vocabulary sources", "research"),
    verificationPlan: [{ criterion: "Informe verificable", validatorId: "offline-quality" }]
  };
  const run = makeRun([researchTask]);
  startAgentTask(run, "research-vocabulary-sources-01");
  recordAgentOutcome(run, "research-vocabulary-sources-01", {
    status: "draft", summary: "Source review proposal", proposal: { sources: [] }
  });
  const failedEngine = createVerificationEngine({
    validators: { "offline-quality": async () => ({ passed: false, evidence: "Source coverage evidence is incomplete" }) }
  });
  recordTaskVerification(run, "research-vocabulary-sources-01",
    await failedEngine.verifyTask({ task: run.tasks[0] }));
  const retry = getReadyAgentTasks(run)[0];
  assert.equal(retry.role, "researcher");
  assert.equal(retry.repairContext.routing.recommendedRole, "researcher");
  assert.equal(retry.repairContext.routing.verificationRole, "verifier");
  assert.equal(retry.capabilities.canWrite, false);
  assert.equal(retry.capabilities.canUseNetwork, false);
});
