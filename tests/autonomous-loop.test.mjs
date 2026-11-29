import test from "node:test";
import assert from "node:assert/strict";
import { createPlan } from "../autonomous/core/planner.mjs";
import { createAutonomousLoop } from "../autonomous/autonomous-loop.mjs";
import { createVerificationEngine } from "../autonomous/verification/verification-engine.mjs";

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
      "curriculum-structure": async () => ({
        passed,
        evidence: passed ? "Deterministic test evidence" : "Validation failed"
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
