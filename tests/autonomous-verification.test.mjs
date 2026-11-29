import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  ALLOWED_VALIDATOR_IDS, VERIFICATION_ENGINE_ID, createDefaultVerificationEngine, createVerificationEngine
} from "../autonomous/verification/verification-engine.mjs";

const criterionA = "El resultado tiene evidencia local";
const criterionB = "No se modificó el runtime educativo";
const task = (risk = "low") => ({
  id: "audit-01", risk, acceptanceCriteria: [criterionA, criterionB],
  verificationPlan: [
    { criterion: criterionA, validatorId: "repository-tests" },
    { criterion: criterionB, validatorId: "curriculum-structure" }
  ]
});
const validators = {
  "repository-tests": async () => ({ passed: true, evidence: "node --test: 12 tests passed" }),
  "curriculum-structure": async () => ({ passed: true, evidence: "Diff allowlist: no runtime paths changed" })
};

test("runs only allowlisted local validators and hashes their evidence", async () => {
  const engine = createVerificationEngine({ validators, clock: () => new Date("2026-11-29T12:00:00.000Z") });
  const result = await engine.verifyTask({ task: task(), context: { source: "local" } });
  assert.equal(result.engine, VERIFICATION_ENGINE_ID);
  assert.equal(result.authority, "deterministic");
  assert.equal(result.status, "passed");
  assert.equal(result.completionEligible, true);
  assert.equal(result.summary.passed, 2);
  for (const check of result.checks) {
    assert.match(check.evidenceSha256, /^[a-f0-9]{64}$/);
    assert.equal(check.evidenceSha256, createHash("sha256").update(check.evidence).digest("hex"));
  }
});

test("does not allow an agent-supplied validator or an unregistered validator to certify a task", async () => {
  assert.throws(() => createVerificationEngine({ validators: { "agent-claimed": () => ({ passed: true, evidence: "trust me" }) } }), /not allowlisted/);
  const engine = createVerificationEngine({ validators: {} });
  const result = await engine.verifyTask({ task: task() });
  assert.equal(result.status, "failed");
  assert.equal(result.completionEligible, false);
  assert.equal(result.summary.failed, 2);
});

test("requires exactly one registered verification plan entry per acceptance criterion", async () => {
  const engine = createVerificationEngine({ validators });
  await assert.rejects(() => engine.verifyTask({ task: { ...task(), verificationPlan: [] } }), /exactly one/);
  await assert.rejects(() => engine.verifyTask({ task: { ...task(), verificationPlan: [
    { criterion: criterionA, validatorId: "repository-tests" },
    { criterion: criterionA, validatorId: "curriculum-structure" }
  ] } }), /unknown or duplicate/);
});

test("validator exceptions and missing evidence fail closed", async () => {
  const engine = createVerificationEngine({ validators: {
    "repository-tests": async () => { throw new Error("test process failed"); },
    "curriculum-structure": async () => ({ passed: true, evidence: "" })
  } });
  const result = await engine.verifyTask({ task: task() });
  assert.equal(result.status, "failed");
  assert.equal(result.checks.every((check) => check.status === "failed"), true);
});

test("medium, high and critical changes require human approval even when checks pass", async () => {
  const engine = createVerificationEngine({ validators });
  for (const risk of ["medium", "high", "critical"]) {
    const result = await engine.verifyTask({ task: task(risk) });
    assert.equal(result.status, "passed");
    assert.equal(result.humanApprovalRequired, true);
    assert.equal(result.completionEligible, false);
  }
});

test("exports a closed allowlist of deterministic validator identifiers", () => {
  assert.deepEqual([...ALLOWED_VALIDATOR_IDS], [
    "curriculum-structure", "unit-contract", "repository-tests", "typecheck", "offline-quality"
  ]);
});

test("default registry executes the existing curriculum validator read-only and fails closed", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-verification-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const engine = createDefaultVerificationEngine({ root });
  const result = await engine.verifyTask({
    task: {
      id: "curriculum-audit-01", risk: "low",
      acceptanceCriteria: ["El validador curricular no detecta errores"],
      verificationPlan: [{ criterion: "El validador curricular no detecta errores", validatorId: "curriculum-structure" }]
    }
  });
  assert.equal(result.status, "failed");
  assert.match(result.checks[0].evidence, /LANGUAGE_MANAGER_LOAD_FAILED/);
  assert.equal(result.checks[0].validatorId, "curriculum-structure");
});

function authoringUnit(lessonCount = 5) {
  return {
    id: "a1_u1", unitNumber: 1,
    vocab: [{ id: "v1", target: "olá", esp: "hola" }],
    lessons: Array.from({ length: lessonCount }, (_, index) => ({
      title: "Lección " + (index + 1),
      objective: "Objetivo " + (index + 1),
      grammar: "Explicación " + (index + 1),
      exercises: [{ type: "mc", prompt: "¿Qué significa olá?", options: ["hola", "adiós"], answer: 0, vocabId: "v1" }]
    })),
    exercises: [{ type: "order", prompt: "Ordena", words: ["Eu", "sou"], correctOrder: ["Eu", "sou"], vocabId: "v1" }]
  };
}

function authoringProposal(overrides = {}) {
  return {
    kind: "curriculum_unit", language: "pt-BR", level: "A1",
    unit: authoringUnit(),
    context: { previousVocabIds: [], knownVocabIds: [] },
    ...overrides
  };
}

test("unit-contract accepts five or six lessons and rejects out-of-range lesson counts", async () => {
  const { validateUnitContract } = await import("../autonomous/verification/unit-contract-validator.mjs");
  for (const count of [5, 6]) {
    assert.equal(validateUnitContract(authoringProposal({ unit: authoringUnit(count) })).status, "valid");
  }
  for (const count of [0, 4, 7]) {
    const report = validateUnitContract(authoringProposal({ unit: authoringUnit(count) }));
    assert.ok(report.issues.some((item) => item.code === "LESSON_COUNT_OUT_OF_RANGE"));
  }
});

test("unit-contract checks vocabulary chronology, duplicate IDs and unresolved references", async () => {
  const { validateUnitContract } = await import("../autonomous/verification/unit-contract-validator.mjs");
  const candidate = authoringUnit();
  candidate.lessons[0].reviewVocabIds = ["old-word"];
  candidate.lessons[0].vocabIds = ["v1"];
  const missingPrior = validateUnitContract(authoringProposal({ unit: candidate }));
  assert.ok(missingPrior.issues.some((item) => item.code === "REVIEW_VOCAB_NOT_PREVIOUS"));

  const acceptedPrior = validateUnitContract(authoringProposal({
    unit: candidate,
    context: { previousVocabIds: ["old-word"], knownVocabIds: ["old-word"] }
  }));
  assert.ok(!acceptedPrior.issues.some((item) => item.code === "VOCAB_REFERENCE_UNRESOLVED"));

  const collision = validateUnitContract(authoringProposal({
    context: { previousVocabIds: ["v1"], knownVocabIds: ["v1"] }
  }));
  assert.ok(collision.issues.some((item) => item.code === "VOCAB_ID_COLLISION"));
});

test("default Verification Engine registers unit-contract and binds it to the proposal hash", async () => {
  const candidate = {
    summary: "Propuesta estructurada",
    evidence: ["unidad normalizada"],
    trust: "unverified_agent_output",
    proposal: authoringProposal()
  };
  const proposalSha256 = createHash("sha256").update(JSON.stringify(candidate), "utf8").digest("hex");
  const criterion = "La unidad cumple el contrato de autoría";
  const engine = createDefaultVerificationEngine();
  const result = await engine.verifyTask({
    task: {
      id: "author-unit-01", risk: "low",
      acceptanceCriteria: [criterion],
      verificationPlan: [{ criterion, validatorId: "unit-contract" }]
    },
    context: { proposal: candidate, proposalSha256 }
  });
  assert.equal(result.status, "passed");
  assert.equal(result.checks[0].subjectSha256, proposalSha256);

  const mismatch = await engine.verifyTask({
    task: {
      id: "author-unit-02", risk: "low",
      acceptanceCriteria: [criterion],
      verificationPlan: [{ criterion, validatorId: "unit-contract" }]
    },
    context: { proposal: candidate, proposalSha256: "0".repeat(64) }
  });
  assert.equal(mismatch.status, "failed");
});
