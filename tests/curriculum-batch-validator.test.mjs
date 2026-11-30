import test from "node:test";
import assert from "node:assert/strict";
import "../languages/fr/curriculum/a2/units-37-40.js";
import { validateCurriculumBatch } from "../autonomous/verification/curriculum-batch-validator.mjs";

function proposal(unitNumber, targetOverride) {
  const sourceUnits = globalThis.GUARDI_CURRICULUM_BLOCKS.fr.A2["37-40"].units;
  const unit = structuredClone(sourceUnits[unitNumber % sourceUnits.length]);
  const oldIds = new Map();
  unit.unitNumber = unitNumber;
  unit.id = "fr_a2_u" + unitNumber;
  unit.vocab.forEach((word, index) => {
    const oldId = word.id;
    const nextId = unit.id + "_v" + String(index + 1).padStart(2, "0");
    oldIds.set(oldId, nextId);
    word.id = nextId;
  });
  if (targetOverride) unit.vocab[0].target = targetOverride;
  for (const lesson of unit.lessons) {
    lesson.vocabIds = (lesson.vocabIds || []).map(id => oldIds.get(id) || id);
    // Unit-internal review is deliberately removed here; this fixture tests
    // cross-unit review references supplied by the batch context.
    lesson.reviewVocabIds = [];
    for (const exercise of lesson.exercises || []) {
      if (exercise.vocabId) exercise.vocabId = oldIds.get(exercise.vocabId) || exercise.vocabId;
    }
  }
  for (const exercise of unit.exercises || []) {
    if (exercise.vocabId) exercise.vocabId = oldIds.get(exercise.vocabId) || exercise.vocabId;
  }
  return {
    kind: "curriculum_unit", language: "fr", level: "A2",
    context: { previousVocabIds: [], knownVocabIds: [] },
    unit
  };
}

test("validates multiple units and accumulates prior vocabulary context", () => {
  const first = proposal(41);
  const second = proposal(42);
  second.unit.lessons[0].reviewVocabIds = [first.unit.vocab[0].id];
  const result = validateCurriculumBatch({
    kind: "bs_ads_curriculum_batch", language: "fr", level: "A2",
    proposals: [first, second]
  });
  assert.equal(result.unitReports.length, 2);
  assert.equal(result.unitReports[0].summary.errors, 0);
  assert.equal(result.unitReports[1].summary.errors, 0);
});

test("detects duplicate unit IDs, unit numbers and vocabulary IDs across proposals", () => {
  const first = proposal(41);
  const second = proposal(42);
  second.unit.id = first.unit.id;
  second.unit.unitNumber = first.unit.unitNumber;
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
    proposals: [proposal(41, "École de Paris"), proposal(42, " école   de paris ")]
  });
  assert.ok(result.issues.some(item => item.code === "BATCH_LEMMA_REUSED" && item.severity === "warning"));
  assert.equal(result.issues.filter(item => item.severity === "error").length, 0);
});

test("rejects batches outside the bounded contract and mixed language/level", () => {
  assert.equal(validateCurriculumBatch({ kind: "bs_ads_curriculum_batch", proposals: [] }).status, "needs_repair");
  const mixed = proposal(41);
  mixed.level = "B1";
  const result = validateCurriculumBatch({
    kind: "bs_ads_curriculum_batch", language: "fr", level: "A2",
    proposals: [mixed]
  });
  assert.ok(result.issues.some(item => item.code === "BATCH_SCOPE_MISMATCH"));
});

test("allows review of prior-batch vocabulary but rejects forward references", () => {
  const first = proposal(41);
  const second = proposal(42);
  second.unit.lessons[0].reviewVocabIds = [first.unit.vocab[0].id];
  const valid = validateCurriculumBatch({
    kind: "bs_ads_curriculum_batch", language: "fr", level: "A2",
    proposals: [first, second]
  });
  assert.equal(valid.unitReports[1].summary.errors, 0);

  const forwardFirst = proposal(41);
  const forwardSecond = proposal(42);
  forwardFirst.unit.lessons[0].reviewVocabIds = [forwardSecond.unit.vocab[0].id];
  const invalid = validateCurriculumBatch({
    kind: "bs_ads_curriculum_batch", language: "fr", level: "A2",
    proposals: [forwardFirst, forwardSecond]
  });
  assert.ok(invalid.unitReports[0].issues.some(item => item.code === "REVIEW_VOCAB_NOT_PREVIOUS"));
});
