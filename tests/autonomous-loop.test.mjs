import test from "node:test";
import assert from "node:assert/strict";
import { createPlan } from "../autonomous/core/planner.mjs";
import { createAutonomousLoop } from "../autonomous/autonomous-loop.mjs";
import { createVerificationEngine, createDefaultVerificationEngine } from "../autonomous/verification/verification-engine.mjs";

const policy = {
  executionMode: "planning_only",
  provider: {
    required: false, default: "none", allowPaid: false,
    allowUnverifiedFreeEndpoints: false, openrouterFree: { enabled: false }
  },
  permissions: {
    readRepository: true, writeWorkspace: false, createBranch: false,
    createPullRequest: false, mergePullRequest: false,
    modifyApplicationRuntime: false, modifyCurriculum: false,
    modifyServiceWorker: false, modifyIndexedDb: false,
    modifyBackupFormat: false, readSecrets: false, networkAccess: false,
    executeGeneratedCommands: false, sendExternalPrompts: false
  },
  orchestration: { maxConcurrentAgents: 1, maxRetriesPerTask: 2 }
};

function makePlan(risk = "low", count = 1) {
  return createPlan({
    objective: "Test bounded autonomous loop",
    tasks: Array.from({ length: count }, (_, index) => ({
      title: "Audit task " + (index + 1),
      description: "Produce a reviewable proposal only",
      kind: "audit",
      risk,
      acceptanceCriteria: ["The proposal is independently checked"],
      verificationPlan: [{
        criterion: "The proposal is independently checked",
        validatorId: "curriculum-structure"
      }]
    }))
  });
}

function engine(passed = true) {
  return createVerificationEngine({
    validators: {
      "curriculum-structure": async ({ context }) => ({
        passed,
        evidence: passed ? "Deterministic test evidence bound to proposal" : "Validation failed",
        ...(context.proposalSha256 ? { subjectSha256: context.proposalSha256 } : {})
      })
    },
    clock: () => new Date("2026-11-29T12:00:00.000Z")
  });
}

test("completes one low-risk proposal only after deterministic verification", async () => {
  let calls = 0;
  const loop = createAutonomousLoop({
    plan: makePlan(), policy, verificationEngine: engine(),
    requestDraft: async (task) => {
      calls += 1;
      assert.equal(task.capabilities.canWrite, false);
      assert.equal(task.capabilities.canExecute, false);
      return { status: "draft", summary: "Reviewable proposal", evidence: ["proposal-1"] };
    }
  });
  const result = await loop.advance();
  assert.equal(calls, 1);
  assert.equal(result.status, "completed");
  assert.equal(result.providerRequests, 0);
  assert.equal(result.writesPerformed, false);
  assert.equal(result.run.tasks[0].verification.status, "passed");
});

test("pauses for human approval when a non-low-risk task passes", async () => {
  const loop = createAutonomousLoop({
    plan: makePlan("medium"), policy, verificationEngine: engine(),
    requestDraft: async () => ({ status: "draft", summary: "Proposal", evidence: [] })
  });
  const result = await loop.advance();
  assert.equal(result.status, "awaiting_human_approval");
  assert.equal(result.run.tasks[0].status, "awaiting_human_approval");
  assert.equal((await loop.advance()).status, "awaiting_human_approval");
});

test("fails closed when deterministic verification fails", async () => {
  const loop = createAutonomousLoop({
    plan: makePlan(), policy, verificationEngine: engine(false),
    requestDraft: async () => ({ status: "draft", summary: "Proposal", evidence: [] })
  });
  const result = await loop.advance();
  assert.equal(result.run.tasks[0].verification.status, "failed");
  assert.equal(result.run.tasks[0].status, "queued");
  assert.equal(result.writesPerformed, false);
});

test("enforces the three-cycle ceiling", async () => {
  const loop = createAutonomousLoop({
    plan: makePlan("low", 4), policy, verificationEngine: engine(),
    maxCycles: 3,
    requestDraft: async () => ({ status: "draft", summary: "Proposal", evidence: [] })
  });
  await loop.advance();
  await loop.advance();
  await loop.advance();
  const result = await loop.advance();
  assert.equal(result.status, "cycle_limit_reached");
  assert.equal(result.cycles, 3);
});

test("requires planning-only permissions and a host callback", () => {
  assert.throws(() => createAutonomousLoop({
    plan: makePlan(), policy: { ...policy, permissions: { ...policy.permissions, networkAccess: true } },
    verificationEngine: engine(), requestDraft: async () => ({})
  }), /providers disabled/);
  assert.throws(() => createAutonomousLoop({
    plan: makePlan(), policy, verificationEngine: engine()
  }), /proposal callback/);
});

test("supports pause and resume without advancing a task", () => {
  const loop = createAutonomousLoop({
    plan: makePlan(), policy, verificationEngine: engine(),
    requestDraft: async () => ({ status: "draft", summary: "Proposal", evidence: [] })
  });
  assert.equal(loop.pause().status, "paused");
  assert.equal(loop.getSnapshot().cycles, 0);
  assert.equal(loop.resume().status, "ready");
});


test("rejects overlapping advance calls while a proposal callback is active", async () => {
  let release;
  let entered;
  const started = new Promise((resolve) => { entered = resolve; });
  const gate = new Promise((resolve) => { release = resolve; });
  const loop = createAutonomousLoop({
    plan: makePlan(), policy, verificationEngine: engine(),
    requestDraft: async () => {
      entered();
      await gate;
      return { status: "draft", summary: "Serialized proposal", evidence: [] };
    }
  });
  const first = loop.advance();
  await started;
  await assert.rejects(loop.advance(), /already in progress/);
  release();
  assert.equal((await first).status, "completed");
});

test("retries callback failures only within the task and cycle limits", async () => {
  let calls = 0;
  const loop = createAutonomousLoop({
    plan: makePlan(), policy, verificationEngine: engine(),
    requestDraft: async () => {
      calls += 1;
      if (calls < 3) throw new Error("temporary callback failure");
      return { status: "draft", summary: "Recovered proposal", evidence: [] };
    }
  });
  const first = await loop.advance();
  assert.equal(first.run.tasks[0].status, "queued");
  assert.equal(first.run.tasks[0].attempts, 1);
  const second = await loop.advance();
  assert.equal(second.run.tasks[0].status, "queued");
  assert.equal(second.run.tasks[0].attempts, 2);
  const third = await loop.advance();
  assert.equal(third.status, "completed");
  assert.equal(third.run.tasks[0].attempts, 3);
  assert.equal(calls, 3);
  assert.equal(third.cycles, 3);
});

test("blocks malformed callback outcomes without attempting verification", async () => {
  let verificationCalls = 0;
  const wrappedEngine = {
    async verifyTask() {
      verificationCalls += 1;
      return engine().verifyTask(...arguments);
    }
  };
  const loop = createAutonomousLoop({
    plan: makePlan(), policy, verificationEngine: wrappedEngine,
    requestDraft: async () => ({ status: "passed", summary: "Not a valid proposal" })
  });
  const result = await loop.advance();
  assert.equal(result.status, "blocked");
  assert.equal(result.run.tasks[0].status, "blocked");
  assert.equal(verificationCalls, 0);
});


test("does not certify a proposal when a validator omits the proposal digest", async () => {
  const unboundEngine = createVerificationEngine({
    validators: {
      "curriculum-structure": async () => ({
        passed: true,
        evidence: "Repository is valid, but this result is not bound to the proposal"
      })
    }
  });
  const loop = createAutonomousLoop({
    plan: makePlan(), policy, verificationEngine: unboundEngine,
    requestDraft: async () => ({ status: "draft", summary: "Unbound proposal", evidence: [] })
  });
  const result = await loop.advance();
  assert.equal(result.run.tasks[0].verification.status, "failed");
  assert.equal(result.run.tasks[0].status, "queued");
  assert.equal(result.status, "ready");
});


test("continues only after trusted host authorization approves a verified task", async () => {
  const authorizationCalls = [];
  const loop = createAutonomousLoop({
    plan: makePlan("medium", 2), policy, verificationEngine: engine(),
    humanApprovalAuthorizer: (authorization) => {
      authorizationCalls.push(authorization);
      return authorization.taskId === "audit-task-1-01" &&
        authorization.risk === "medium" &&
        authorization.verificationStatus === "passed" &&
        authorization.rationale === "Human reviewed the verified proposal";
    },
    requestDraft: async () => ({ status: "draft", summary: "Reviewable proposal", evidence: [] })
  });
  const waiting = await loop.advance();
  assert.equal(waiting.status, "awaiting_human_approval");
  assert.throws(() => loop.approve("audit-task-1-01", { approved: true, rationale: "Looks good" }), /Trusted host did not authorize/);
  assert.equal(authorizationCalls.length, 1);
  const approved = loop.approve("audit-task-1-01", { approved: true, rationale: "Human reviewed the verified proposal" });
  assert.equal(approved.status, "ready");
  assert.equal(approved.run.tasks[0].status, "completed");
  const next = await loop.advance();
  assert.equal(next.status, "awaiting_human_approval");
  assert.equal(next.run.tasks[1].status, "awaiting_human_approval");
});

test("cannot approve without a trusted host authorization capability", async () => {
  const loop = createAutonomousLoop({
    plan: makePlan("high"), policy, verificationEngine: engine(),
    requestDraft: async () => ({ status: "draft", summary: "Proposal", evidence: [] })
  });
  await loop.advance();
  assert.throws(() => loop.approve("audit-task-1-01", {
    approved: true, rationale: "I approve"
  }), /no trusted host authorization capability/);
});


function projectMemoryFixture() {
  return {
    schemaVersion: 1,
    system: "BS-ADS",
    kind: "project_memory_snapshot",
    capturedAt: "2026-11-29T12:00:00.000Z",
    mode: "read_only",
    repository: { name: "bahasa-studio", branch: "main", commitSha: "a".repeat(40) },
    integrity: {
      status: "partial", sourceHashesRecorded: true, sourceCount: 1,
      expectedSourceCount: 8, missingSources: ["SKILL.md"],
      githubSnapshotStatus: "not_provided"
    },
    sources: [
      { path: "AGENTS.md", sha256: "b".repeat(64), bytes: 100, status: "read" },
      { path: "SKILL.md", sha256: null, bytes: null, status: "missing" }
    ],
    facts: {
      languageCatalog: { codes: ["pt-BR", "en", "it", "fr"], available: ["pt-BR", "en"], unavailable: ["it", "fr"] },
      approvedLanguageQueue: { codes: ["pt-BR", "en", "it", "fr"] },
      projectConstraints: { zeroCost: true, offline: true, noExternalAiInsideApp: true }
    },
    github: { status: "not_provided", provenance: null, snapshot: null },
    conflicts: []
  };
}

test("provides an immutable read-only Project Memory snapshot to proposal and verification context", async () => {
  const memory = projectMemoryFixture();
  let callbackMemory;
  let verificationMemory;
  const wrappedEngine = {
    async verifyTask(input) {
      verificationMemory = input.context.projectMemory;
      assert.equal(input.context.projectMemoryTrust, "untrusted_reference_data");
      return engine().verifyTask(input);
    }
  };
  const loop = createAutonomousLoop({
    plan: makePlan(), policy, verificationEngine: wrappedEngine,
    projectMemory: memory,
    requestDraft: async (task) => {
      callbackMemory = task.projectMemory;
      assert.equal(task.projectMemoryTrust, "untrusted_reference_data");
      assert.equal(Object.isFrozen(task.projectMemory), true);
      assert.equal(Object.isFrozen(task.projectMemory.facts.languageCatalog.available), true);
      assert.deepEqual(task.projectMemory.facts.languageCatalog.unavailable, ["it", "fr"]);
      return { status: "draft", summary: "Proposal informed by project snapshot", evidence: [] };
    }
  });
  const result = await loop.advance();
  assert.equal(result.status, "completed");
  assert.deepEqual(callbackMemory, memory);
  assert.deepEqual(verificationMemory, memory);
  assert.notEqual(callbackMemory, memory);
  assert.equal(memory.facts.languageCatalog.available.length, 2);
});

test("rejects malformed Project Memory before invoking the proposal callback", () => {
  let called = false;
  assert.throws(() => createAutonomousLoop({
    plan: makePlan(), policy, verificationEngine: engine(),
    projectMemory: { schemaVersion: 1, mode: "read_only" },
    requestDraft: async () => { called = true; return {}; }
  }), /valid read-only BS-ADS Project Memory snapshot/);
  assert.equal(called, false);
});

test("rejects Project Memory with invalid source hashes", () => {
  const memory = projectMemoryFixture();
  memory.sources[0].sha256 = "not-a-sha";
  assert.throws(() => createAutonomousLoop({
    plan: makePlan(), policy, verificationEngine: engine(),
    projectMemory: memory,
    requestDraft: async () => ({ status: "draft", summary: "Proposal", evidence: [] })
  }), /invalid source evidence/);
});


function unitExerciseFixture(vocabId) {
  const templates = [
    { type: "mc", prompt: "Fixture: elige la respuesta", options: ["Ciao, come stai?", "Altra risposta"], answer: 0 },
    { type: "translate_es_target", prompt: "Fixture: traduce una frase", answer: "Abito a Managua", answerLanguage: "it" },
    { type: "order", prompt: "Fixture: ordena la frase", words: ["Abito", "a", "Managua"], correctOrder: ["Abito", "a", "Managua"] },
    { type: "write", prompt: "Fixture: escribe una frase propia", modelAnswer: "Abito a Managua", hint: "Scrivi dove abiti." }
  ];
  return Array.from({ length: 14 }, (_, index) => {
    const template = templates[index % templates.length];
    return { ...template, prompt: template.prompt + " " + (index + 1), vocabId };
  });
}

test("validates a structured curriculum proposal through the real Autonomous Loop and default registry", async () => {
  const criterion = "La unidad cumple el contrato de autoría";
  const candidate = {
    kind: "curriculum_unit", language: "it", level: "A1",
    unit: {
      id: "a1_u1", unitNumber: 1,
      vocab: [{ id: "ciao", target: "ciao", esp: "hola" }],
      lessons: Array.from({ length: 5 }, (_, index) => ({
        title: "Lezione " + (index + 1),
        objective: "Saludar",
        grammar: "Uso básico",
        exercises: [{ type: "mc", prompt: "¿Qué significa ciao?", options: ["hola", "adiós"], answer: 0, vocabId: "ciao" }]
      })),
      exercises: unitExerciseFixture("ciao")
    },
    context: { previousVocabIds: [], knownVocabIds: [] }
  };
  const plan = createPlan({
    objective: "Validar una unidad propuesta",
    tasks: [{
      title: "Validar unidad italiana A1",
      description: "Validar una propuesta de unidad sin publicarla",
      kind: "verification",
      risk: "low",
      acceptanceCriteria: [criterion],
      verificationPlan: [{ criterion, validatorId: "unit-contract" }]
    }]
  });
  const loop = createAutonomousLoop({
    plan, policy, verificationEngine: createDefaultVerificationEngine(),
    requestDraft: async () => ({
      status: "draft",
      summary: "Unidad propuesta para validación",
      evidence: ["propuesta normalizada"],
      proposal: candidate
    })
  });
  const result = await loop.advance();
  assert.equal(result.status, "completed");
  assert.equal(result.run.tasks[0].verification.status, "passed");
  assert.equal(result.run.tasks[0].result.proposal.language, "it");
  assert.equal(result.writesPerformed, false);
});


test("passes failed validation evidence and the previous structured proposal to the bounded repair attempt", async () => {
  const criterion = "La unidad cumple el contrato de autoría";
  const candidate = (lessonCount) => ({
    kind: "curriculum_unit", language: "it", level: "A1",
    unit: {
      id: "a1_u1", unitNumber: 1,
      vocab: [{ id: "ciao", target: "ciao", esp: "hola" }],
      lessons: Array.from({ length: lessonCount }, (_, index) => ({
        title: "Lezione " + (index + 1), objective: "Saludar", grammar: "Uso básico",
        exercises: [unitExerciseFixture("ciao")[0]]
      })),
      exercises: unitExerciseFixture("ciao")
    },
    context: { previousVocabIds: [], knownVocabIds: [] }
  });
  const plan = createPlan({
    objective: "Crear y reparar una unidad de italiano A1",
    tasks: [{
      title: "Crear unidad italiana A1",
      description: "Autoría curricular y reparación acotada",
      kind: "curriculum",
      risk: "low",
      acceptanceCriteria: [criterion],
      verificationPlan: [{ criterion, validatorId: "unit-contract" }]
    }]
  });
  const seen = [];
  const loop = createAutonomousLoop({
    plan, policy, verificationEngine: createDefaultVerificationEngine(),
    requestDraft: async (task) => {
      seen.push(task);
      if (task.attempts === 1) {
        return { status: "draft", summary: "Primera propuesta incompleta", evidence: [], proposal: candidate(4) };
      }
      assert.equal(task.attempts, 2);
      assert.equal(task.previousResult.proposal.unit.lessons.length, 4);
      assert.equal(task.previousVerification.status, "failed");
      const check = task.previousVerification.checks[0];
      const report = JSON.parse(check.evidence);
      assert.ok(report.issues.some((issue) => issue.code === "LESSON_COUNT_OUT_OF_RANGE"));
      return { status: "draft", summary: "Propuesta corregida", evidence: [], proposal: candidate(5) };
    }
  });
  const first = await loop.advance();
  assert.equal(first.run.tasks[0].status, "queued");
  const second = await loop.advance();
  assert.equal(second.status, "completed");
  assert.equal(second.run.tasks[0].attempts, 2);
  assert.equal(seen.length, 2);
});
