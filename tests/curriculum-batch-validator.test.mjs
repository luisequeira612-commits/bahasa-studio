import test from "node:test";
import assert from "node:assert/strict";
import "../languages/it/curriculum/a1/units-01-03.js";
import { validateCurriculumBatch } from "../autonomous/verification/curriculum-batch-validator.mjs";

function ensureExerciseCoverage(unit) {
  const vocabId = unit.vocab[0].id;
  unit.exercises = Array.isArray(unit.exercises) ? unit.exercises : [];
  const templates = [
    { category: "multiple_choice", type: "mc", prompt: "Fixture: elige la respuesta", options: ["Ciao, come stai?", "Altra risposta"], answer: 0 },
    { category: "translation", type: "translate_es_target", prompt: "Fixture: traduce una frase", answer: "Abito a Managua", answerLanguage: "it" },
    { category: "ordering", type: "order", prompt: "Fixture: ordena la frase", words: ["Abito", "a", "Managua"], correctOrder: ["Abito", "a", "Managua"] },
    { category: "writing", type: "write", prompt: "Fixture: escribe una frase propia", modelAnswer: "Abito a Managua", hint: "Scrivi dove abiti." }
  ];
  const allExercises = () => [
    ...unit.exercises,
    ...(Array.isArray(unit.lessons) ? unit.lessons.flatMap(lesson =>
      Array.isArray(lesson.exercises) ? lesson.exercises : []
    ) : [])
  ];
  const categories = () => new Set(allExercises().map(exercise => {
    if (exercise.type === "mc") return "multiple_choice";
    if (exercise.type === "translate_es_target") return "translation";
    if (exercise.type === "order") return "ordering";
    if (exercise.type === "listen") return "listening";
    if (["write", "writing", "production", "produce"].includes(exercise.type)) return "writing";
    return null;
  }).filter(Boolean));
  const trimOne = () => {
    if (unit.exercises.length) {
      unit.exercises.pop();
      return true;
    }
    const lesson = [...(unit.lessons || [])].reverse().find(item =>
      Array.isArray(item.exercises) && item.exercises.length > 1
    );
    if (!lesson) return false;
    lesson.exercises.pop();
    return true;
  };
  while (allExercises().length > 22 && trimOne()) {}
  let sequence = 1;
  const add = template => {
    while (allExercises().length >= 22 && trimOne()) {}
    if (allExercises().length < 22) {
      unit.exercises.push({
        type: template.type,
        prompt: template.prompt + " " + sequence++,
        vocabId,
        ...Object.fromEntries(Object.entries(template).filter(([key]) =>
          !["category", "type", "prompt"].includes(key)
        ))
      });
    }
  };
  const present = categories();
  for (const template of templates) {
    if (!present.has(template.category)) {
      add(template);
      present.add(template.category);
    }
  }
  while (allExercises().length < 14) add(templates[(sequence - 1) % templates.length]);
  return unit;
}
function proposal(unitNumber, targetOverride) {
  const sourceUnits = globalThis.GUARDI_CURRICULUM_BLOCKS.it.A1["01-03"].units;
  const unit = structuredClone(sourceUnits[unitNumber % sourceUnits.length]);
  const oldIds = new Map();
  unit.unitNumber = unitNumber;
  unit.id = "it_a1_u" + unitNumber;
  unit.vocab.forEach((word, index) => {
    const oldId = word.id;
    const nextId = unit.id + "_v" + String(index + 1).padStart(2, "0");
    oldIds.set(oldId, nextId);
    word.id = nextId;
  });
  if (targetOverride) unit.vocab[0].target = targetOverride;
  for (const lesson of unit.lessons) {
    lesson.vocabIds = (lesson.vocabIds || []).map(id => oldIds.get(id) || id);
    lesson.reviewVocabIds = [];
    for (const exercise of lesson.exercises || []) {
      if (exercise.vocabId) exercise.vocabId = oldIds.get(exercise.vocabId) || exercise.vocabId;
    }
  }
  for (const exercise of unit.exercises || []) {
    if (exercise.vocabId) exercise.vocabId = oldIds.get(exercise.vocabId) || exercise.vocabId;
  }
  return {
    kind: "curriculum_unit", language: "it", level: "A1",
    context: { previousVocabIds: [], knownVocabIds: [] },
    unit: ensureExerciseCoverage(unit)
  };
}

test("validates multiple units and accumulates prior vocabulary context", () => {
  const first = proposal(41);
  const second = proposal(42);
  second.unit.lessons[0].reviewVocabIds = [first.unit.vocab[0].id];
  const result = validateCurriculumBatch({
    kind: "bs_ads_curriculum_batch", language: "it", level: "A1",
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
    kind: "bs_ads_curriculum_batch", language: "it", level: "A1",
    proposals: [first, second]
  });
  assert.equal(result.status, "needs_repair");
  assert.ok(result.issues.some(item => item.code === "BATCH_UNIT_ID_DUPLICATE"));
  assert.ok(result.issues.some(item => item.code === "BATCH_UNIT_NUMBER_DUPLICATE"));
  assert.ok(result.issues.some(item => item.code === "BATCH_VOCAB_ID_DUPLICATE"));
});

test("flags repeated normalized lemmas for editorial review without treating them as certain errors", () => {
  const result = validateCurriculumBatch({
    kind: "bs_ads_curriculum_batch", language: "it", level: "A1",
    proposals: [proposal(41, "Scuola di Roma"), proposal(42, " scuola   di roma ")]
  });
  assert.ok(result.issues.some(item => item.code === "BATCH_LEMMA_REUSED" && item.severity === "warning"));
  assert.equal(result.issues.filter(item => item.severity === "error").length, 0);
});

test("rejects batches outside the bounded contract and mixed language/level", () => {
  assert.equal(validateCurriculumBatch({ kind: "bs_ads_curriculum_batch", proposals: [] }).status, "needs_repair");
  const mixed = proposal(41);
  mixed.level = "B1";
  const result = validateCurriculumBatch({
    kind: "bs_ads_curriculum_batch", language: "it", level: "A1",
    proposals: [mixed]
  });
  assert.ok(result.issues.some(item => item.code === "BATCH_SCOPE_MISMATCH"));
});

test("allows review of prior-batch vocabulary but rejects forward references", () => {
  const first = proposal(41);
  const second = proposal(42);
  second.unit.lessons[0].reviewVocabIds = [first.unit.vocab[0].id];
  const valid = validateCurriculumBatch({
    kind: "bs_ads_curriculum_batch", language: "it", level: "A1",
    proposals: [first, second]
  });
  assert.equal(valid.unitReports[1].summary.errors, 0);

  const forwardFirst = proposal(41);
  const forwardSecond = proposal(42);
  forwardFirst.unit.lessons[0].reviewVocabIds = [forwardSecond.unit.vocab[0].id];
  const invalid = validateCurriculumBatch({
    kind: "bs_ads_curriculum_batch", language: "it", level: "A1",
    proposals: [forwardFirst, forwardSecond]
  });
  assert.ok(invalid.unitReports[0].issues.some(item => item.code === "REVIEW_VOCAB_NOT_PREVIOUS"));
});

test("rejects vocabulary from later units declared as previous or known", () => {
  const first = proposal(41);
  const second = proposal(42);
  const futureId = second.unit.vocab[0].id;
  first.context.previousVocabIds = [futureId];
  first.context.knownVocabIds = [futureId];
  const result = validateCurriculumBatch({
    kind: "bs_ads_curriculum_batch", language: "it", level: "A1",
    proposals: [first, second]
  });
  assert.equal(result.status, "needs_repair");
  assert.ok(result.issues.some(item =>
    item.code === "BATCH_FUTURE_VOCAB_CONTEXT" &&
    item.path === "proposals[0].context.previousVocabIds[0]"
  ));
  assert.ok(result.issues.some(item =>
    item.code === "BATCH_FUTURE_VOCAB_CONTEXT" &&
    item.path === "proposals[0].context.knownVocabIds[0]"
  ));
});

test("requires batch proposals to remain in strictly increasing unit-number order", () => {
  const result = validateCurriculumBatch({
    kind: "bs_ads_curriculum_batch", language: "it", level: "A1",
    proposals: [proposal(42), proposal(41)]
  });
  assert.equal(result.status, "needs_repair");
  assert.ok(result.issues.some(item => item.code === "BATCH_UNIT_ORDER_INVALID"));
});
