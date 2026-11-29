import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import {
  createDefaultVerificationEngine
} from "../autonomous/verification/verification-engine.mjs";
import {
  validateUnitContract
} from "../autonomous/verification/unit-contract-validator.mjs";

function unit(lessonCount = 5) {
  return {
    id: "a1_u1",
    unitNumber: 1,
    vocab: [{ id: "v1", target: "olá", esp: "hola" }],
    lessons: Array.from({ length: lessonCount }, (_, index) => ({
      title: "Lección " + (index + 1),
      objective: "Objetivo " + (index + 1),
      grammar: "Explicación " + (index + 1),
      exercises: [{
        type: "mc", prompt: "¿Qué significa olá?",
        options: ["hola", "adiós"], answer: 0, vocabId: "v1"
      }]
    })),
    exercises: [{ type: "order", prompt: "Ordena", words: ["Eu", "sou"], correctOrder: ["Eu", "sou"], vocabId: "v1" }]
  };
}

function proposal(overrides = {}) {
  return {
    kind: "curriculum_unit",
    language: "pt-BR",
    level: "A1",
    unit: unit(),
    context: { previousVocabIds: [], knownVocabIds: [] },
    ...overrides
  };
}

test("accepts five- and six-lesson authoring units without requiring a publication manifest", () => {
  for (const count of [5, 6]) {
    const report = validateUnitContract(proposal({ unit: unit(count) }));
    assert.equal(report.status, "valid");
    assert.equal(report.summary.errors, 0);
    assert.equal(report.mode, "authoring");
  }
});

test("rejects units with fewer than five or more than six explicit lessons", () => {
  for (const count of [0, 1, 4, 7]) {
    const report = validateUnitContract(proposal({ unit: unit(count) }));
    assert.ok(report.issues.some((item) => item.code === "LESSON_COUNT_OUT_OF_RANGE"));
  }
});

test("requires a valid language, CEFR level, proposal kind and normalized unit", () => {
  const report = validateUnitContract(proposal({
    kind: "other", language: "bad code", level: "C3", unit: null
  }));
  const codes = report.issues.map((item) => item.code);
  assert.ok(codes.includes("PROPOSAL_KIND_INVALID"));
  assert.ok(codes.includes("LANGUAGE_CODE_INVALID"));
  assert.ok(codes.includes("CEFR_LEVEL_INVALID"));
  assert.ok(codes.includes("UNIT_INVALID"));
});

test("requires previous vocabulary for review references and accepts known current vocabulary", () => {
  const candidate = unit();
  candidate.lessons[0].reviewVocabIds = ["old-word"];
  candidate.lessons[0].vocabIds = ["v1"];
  const invalid = validateUnitContract(proposal({ unit: candidate }));
  assert.ok(invalid.issues.some((item) => item.code === "REVIEW_VOCAB_NOT_PREVIOUS"));

  const valid = validateUnitContract(proposal({
    unit: candidate,
    context: { previousVocabIds: ["old-word"], knownVocabIds: ["old-word"] }
  }));
  assert.ok(!valid.issues.some((item) => item.code === "REVIEW_VOCAB_NOT_PREVIOUS"));
  assert.ok(!valid.issues.some((item) => item.code === "VOCAB_REFERENCE_UNRESOLVED"));
});

test("rejects reused vocabulary IDs and unresolved references", () => {
  const candidate = unit();
  candidate.lessons[0].exercises[0].vocabId = "missing";
  const report = validateUnitContract(proposal({
    unit: candidate,
    context: { previousVocabIds: ["v1"], knownVocabIds: ["v1"] }
  }));
  assert.ok(report.issues.some((item) => item.code === "VOCAB_ID_COLLISION"));
  assert.ok(report.issues.some((item) => item.code === "VOCAB_REFERENCE_UNRESOLVED"));
});

test("reports duplicate lesson titles as warnings, not automatic linguistic errors", () => {
  const candidate = unit();
  candidate.lessons[1].title = candidate.lessons[0].title;
  const report = validateUnitContract(proposal({ unit: candidate }));
  assert.ok(report.issues.some((item) => item.code === "LESSON_TITLE_DUPLICATE" && item.severity === "warning"));
  assert.equal(report.status, "valid");
});

test("does not mutate a frozen multilingual proposal", () => {
  const candidate = proposal({
    language: "ja",
    unit: {
      id: "a1_u1", unitNumber: 1,
      vocab: [{ id: "v1", target: "こんにちは", esp: "hola" }],
      lessons: Array.from({ length: 5 }, (_, index) => ({
        title: "レッスン " + (index + 1), objective: "あいさつ",
        grammar: "説明", exercises: []
      })),
      exercises: []
    }
  });
  const freeze = (value) => {
    if (value && typeof value === "object" && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
  };
  freeze(candidate);
  const before = JSON.stringify(candidate);
  const report = validateUnitContract(candidate);
  assert.equal(report.status, "valid");
  assert.equal(JSON.stringify(candidate), before);
});

test("registers unit-contract in the default Verification Engine and binds evidence to the exact proposal hash", async () => {
  const candidate = proposal();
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
  assert.equal(result.checks[0].validatorId, "unit-contract");
  assert.equal(result.checks[0].subjectSha256, proposalSha256);
});

test("fails closed when the proposal hash does not match the exact content", async () => {
  const criterion = "La unidad cumple el contrato de autoría";
  const engine = createDefaultVerificationEngine();
  const result = await engine.verifyTask({
    task: {
      id: "author-unit-02", risk: "low",
      acceptanceCriteria: [criterion],
      verificationPlan: [{ criterion, validatorId: "unit-contract" }]
    },
    context: { proposal: proposal(), proposalSha256: "0".repeat(64) }
  });
  assert.equal(result.status, "failed");
});
