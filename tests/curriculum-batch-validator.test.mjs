import test from "node:test";
import assert from "node:assert/strict";
import { validateCurriculumBatch } from "../autonomous/verification/curriculum-batch-validator.mjs";

function proposal(unitNumber, target = "bonjour") {
  const id = "fr_a2_u" + unitNumber;
  return {
    kind: "curriculum_unit", language: "fr", level: "A2",
    context: { previousVocabIds: [], knownVocabIds: [] },
    unit: {
      id, unitNumber, title: "Unité " + unitNumber,
      vocab: [{ id: id + "_v1", target, esp: "saludo",
        verification: { status: "not_checked", sources: [] } }],
      lessons: Array.from({ length: 5 }, (_, index) => ({
        title: "Leçon " + (index + 1), objective: "Practiquer le français",
        exercises: []
      }))
    }
  };
}

test("validates multiple units and accumulates prior vocabulary context", () => {
  const result = validateCurriculumBatch({
    kind: "bs_ads_curriculum_batch", language: "fr", level: "A2",
    proposals: [proposal(41), proposal(42, "merci")]
  });
  assert.equal(result.status, "valid");
  assert.equal(result.unitReports.length, 2);
  assert.equal(result.summary.errors, 0);
});

test("detects duplicate unit IDs, unit numbers and vocabulary IDs across proposals", () => {
  const first = proposal(41);
  const second = proposal(41, "merci");
  second.unit.id = first.unit.id;
  second.unit.vocab[0].id = first.unit.vocab[0].id;
  const result = validateCurriculumBatch({
    kind: "bs_ads_curriculum_batch", language: "fr", level: "A2",
    proposals: [first, second]
  });
  assert.equal(result.status, "needs_repair");
  assert.ok(result.issues.some(item => item.code === "BATCH_UNIT_ID_DUPLICATE"));
  assert.ok(result.issues.some(item => item.code === "BATCH_UNIT_NUMBER_DUPLICATE"));
  assert.ok(result.issues.some(item => item.code === "BATCH_VOCAB_ID_DUPLICATE"));
});

test("flags repeated normalized lemmas for editorial review without treating them as certain errors", () => {
  const result = validateCurriculumBatch({
    kind: "bs_ads_curriculum_batch", language: "fr", level: "A2",
    proposals: [proposal(41, "École"), proposal(42, " école ")]
  });
  assert.ok(result.issues.some(item => item.code === "BATCH_LEMMA_REUSED" && item.severity === "warning"));
  assert.equal(result.summary.errors, 0);
});

test("rejects batches outside the bounded contract and mixed language/level", () => {
  assert.equal(validateCurriculumBatch({ kind: "bs_ads_curriculum_batch", proposals: [] }).status, "needs_repair");
  const result = validateCurriculumBatch({
    kind: "bs_ads_curriculum_batch", language: "fr", level: "A2",
    proposals: [{ ...proposal(41), level: "B1" }]
  });
  assert.ok(result.issues.some(item => item.code === "BATCH_SCOPE_MISMATCH"));
});

test("allows review of prior-batch vocabulary but rejects forward references", () => {
  const first = proposal(41);
  const second = proposal(42, "merci");
  second.unit.lessons[0].reviewVocabIds = [first.unit.vocab[0].id];
  const valid = validateCurriculumBatch({
    kind: "bs_ads_curriculum_batch", language: "fr", level: "A2",
    proposals: [first, second]
  });
  assert.equal(valid.unitReports[1].summary.errors, 0);

  const forwardFirst = proposal(41);
  const forwardSecond = proposal(42, "merci");
  forwardFirst.unit.lessons[0].reviewVocabIds = [forwardSecond.unit.vocab[0].id];
  const invalid = validateCurriculumBatch({
    kind: "bs_ads_curriculum_batch", language: "fr", level: "A2",
    proposals: [forwardFirst, forwardSecond]
  });
  assert.ok(invalid.unitReports[0].issues.some(item => item.code === "REVIEW_VOCAB_NOT_PREVIOUS"));
});
