import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import "../languages/it/curriculum/a1/units-01-03.js";
import { AGENT_CURRICULUM_REVIEW_CRITERIA } from "../autonomous/curriculum/agent-curriculum-workflow.mjs";
import { validateReviewedCurriculumBatch } from "../autonomous/verification/reviewed-curriculum-batch-validator.mjs";
import { runReviewedCurriculumBatchValidationCli } from "../scripts/validate-reviewed-curriculum-batch.mjs";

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
function proposal(unitNumber = 41) {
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
    context: { previousVocabIds: [], knownVocabIds: [] }, unit: ensureExerciseCoverage(unit)
  };
}

function reviewFor(item) {
  return {
    kind: "bs_ads_curriculum_review",
    proposalSha256: createHash("sha256").update(JSON.stringify(item), "utf8").digest("hex"),
    unitId: item.unit.id, language: item.language, level: item.level,
    overallStatus: "ready_for_deterministic_validation",
    criteria: AGENT_CURRICULUM_REVIEW_CRITERIA.map(id => ({
      id, status: "pass", findings: [],
      evidence: [{ url: "https://example.org/review", accessedAt: "2026-11-30", supports: "Reviewed criterion" }]
    })),
    blockingIssues: [], unresolvedQuestions: [], conciseReviewerSummary: "Reviewed."
  };
}

function fixture() {
  const item = proposal();
  const batch = { kind: "bs_ads_curriculum_batch", language: "it", level: "A1", proposals: [item] };
  return { batch, reviews: [reviewFor(item)] };
}

test("runs deterministic batch validation only after every exact proposal review passes", () => {
  const input = fixture();
  const result = validateReviewedCurriculumBatch(input);
  assert.equal(result.status, "passed");
  assert.equal(result.gate, "deterministic_validation_passed");
  assert.equal(result.reviewValidation.status, "passed");
  assert.equal(result.deterministicValidation.status, "valid");
  assert.equal(result.certification, "not_certified");
});

test("blocks deterministic validation when the review hash does not match", () => {
  const input = fixture();
  input.batch.proposals[0].unit.title += " changed after review";
  const result = validateReviewedCurriculumBatch(input);
  assert.equal(result.status, "blocked");
  assert.equal(result.deterministicValidation, null);
  assert.ok(result.reviewValidation.unitReports[0].issues.some(item => item.code === "PROPOSAL_HASH_MISMATCH"));
});

test("requires repair when a reviewed proposal fails deterministic structure checks", () => {
  const input = fixture();
  input.batch.proposals[0].unit.lessons = [];
  input.reviews = [reviewFor(input.batch.proposals[0])];
  const result = validateReviewedCurriculumBatch(input);
  assert.equal(result.reviewValidation.status, "passed");
  assert.equal(result.status, "needs_repair");
  assert.equal(result.gate, "deterministic_repair_required");
  assert.ok(result.summary.deterministicErrors > 0);
});

test("does not mutate the input batch or reviews", () => {
  const input = fixture();
  const before = JSON.stringify(input);
  validateReviewedCurriculumBatch(input);
  assert.equal(JSON.stringify(input), before);
});

test("CLI writes a combined report only inside the review artifact directory", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-reviewed-batch-"));
  const input = fixture();
  try {
    await mkdir(join(root, "input"), { recursive: true });
    await writeFile(join(root, "input/batch.json"), JSON.stringify(input.batch), "utf8");
    await writeFile(join(root, "input/reviews.json"), JSON.stringify(input.reviews), "utf8");
    const result = await runReviewedCurriculumBatchValidationCli([
      "--batch", "input/batch.json", "--reviews", "input/reviews.json"
    ], root);
    assert.equal(result.status, "passed");
    const report = JSON.parse(await readFile(join(root, result.output), "utf8"));
    assert.equal(report.deterministicValidation.summary.errors, 0);
    await assert.rejects(runReviewedCurriculumBatchValidationCli([
      "--batch", "input/batch.json", "--reviews", "input/reviews.json", "--output", "docs/report.json"
    ], root), /artifacts\/autonomous\/reviews/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
