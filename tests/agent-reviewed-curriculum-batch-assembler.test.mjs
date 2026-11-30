import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtemp, mkdir, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { readFileSync } from "node:fs";
import "../languages/it/curriculum/a1/units-01-03.js";
import { AGENT_CURRICULUM_REVIEW_CRITERIA } from "../autonomous/curriculum/agent-curriculum-workflow.mjs";
import { assembleReviewedCurriculumBatchFromReviewFiles } from "../autonomous/curriculum/agent-reviewed-curriculum-batch-assembler.mjs";
import { assembleReviewedCurriculumBatchArtifact } from "../scripts/assemble-reviewed-curriculum-batch.mjs";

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
}function proposal(unitNumber) {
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
function batch() {
  return {
    kind: "bs_ads_curriculum_batch", language: "it", level: "A1",
    proposals: [proposal(41), proposal(42)]
  };
}
function reviewFiles() {
  return batch().proposals.map(item => ({ fileName: item.unit.id + ".json", review: reviewFor(item) }));
}

test("pairs unordered review files by unitId and restores exact batch order before both gates", () => {
  const result = assembleReviewedCurriculumBatchFromReviewFiles({ batch: batch(), reviewFiles: reviewFiles().reverse() });
  assert.equal(result.status, "passed");
  assert.equal(result.gate, "deterministic_validation_passed");
  assert.deepEqual(result.reviewedInput.reviews.map(review => review.unitId), ["it_a1_u41", "it_a1_u42"]);
  assert.equal(result.reviewValidation.status, "passed");
  assert.equal(result.deterministicValidation.status, "valid");
  assert.equal(result.certification, "not_certified");
});

test("blocks missing, duplicate, unknown and malformed review files without deterministic validation", () => {
  const all = reviewFiles();
  const missing = assembleReviewedCurriculumBatchFromReviewFiles({ batch: batch(), reviewFiles: all.slice(0, 1) });
  assert.equal(missing.status, "blocked");
  assert.equal(missing.deterministicValidation, null);
  assert.ok(missing.assemblyIssues.some(item => item.code === "REVIEW_FILE_MISSING"));
  const duplicate = assembleReviewedCurriculumBatchFromReviewFiles({ batch: batch(), reviewFiles: [all[0], all[0], all[1]] });
  assert.equal(duplicate.status, "blocked");
  assert.ok(duplicate.assemblyIssues.some(item => item.code === "REVIEW_UNIT_DUPLICATE"));
  const unknown = assembleReviewedCurriculumBatchFromReviewFiles({
    batch: batch(), reviewFiles: [{ ...all[0], review: { ...all[0].review, unitId: "unknown-unit" } }, all[1]]
  });
  assert.ok(unknown.assemblyIssues.some(item => item.code === "REVIEW_UNIT_UNKNOWN"));
  const malformed = assembleReviewedCurriculumBatchFromReviewFiles({
    batch: batch(), reviewFiles: [{ fileName: "broken.json", review: null }, all[1]]
  });
  assert.ok(malformed.assemblyIssues.some(item => item.code === "REVIEW_FILE_INVALID"));
});

test("keeps hash mismatch blocked before deterministic validation", () => {
  const files = reviewFiles();
  files[0].review.proposalSha256 = "0".repeat(64);
  const result = assembleReviewedCurriculumBatchFromReviewFiles({ batch: batch(), reviewFiles: files });
  assert.equal(result.status, "blocked");
  assert.equal(result.deterministicValidation, null);
  assert.ok(result.reviewValidation.unitReports[0].issues.some(item => item.code === "PROPOSAL_HASH_MISMATCH"));
});

test("does not mutate batch or review file objects", () => {
  const input = { batch: batch(), reviewFiles: reviewFiles() };
  const before = JSON.stringify(input);
  assembleReviewedCurriculumBatchFromReviewFiles(input);
  assert.equal(JSON.stringify(input), before);
});

test("CLI assembles review files from a directory and writes the combined report", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-reviewed-assembly-"));
  try {
    await mkdir(join(root, "input/reviews"), { recursive: true });
    await writeFile(join(root, "input/batch.json"), JSON.stringify(batch()), "utf8");
    for (const item of reviewFiles()) await writeFile(join(root, "input/reviews", item.fileName), JSON.stringify(item.review), "utf8");
    const result = await assembleReviewedCurriculumBatchArtifact({ root, batchPath: "input/batch.json", reviewsDirectory: "input/reviews" });
    assert.equal(result.status, "passed");
    assert.equal(result.reviewFileCount, 2);
    const report = JSON.parse(await readFile(join(root, result.output), "utf8"));
    assert.equal(report.reviewedInput.reviews.length, 2);
    assert.equal(report.deterministicValidation.status, "valid");
    await assert.rejects(assembleReviewedCurriculumBatchArtifact({
      root, batchPath: "input/batch.json", reviewsDirectory: "input/reviews", outputPath: "docs/out.json"
    }), /Output must be inside/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("CLI rejects traversal and symlinked review directories/files", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-reviewed-assembly-path-"));
  const outside = await mkdtemp(join(tmpdir(), "bs-ads-reviewed-assembly-outside-"));
  try {
    await mkdir(join(root, "input"), { recursive: true });
    await writeFile(join(root, "input/batch.json"), JSON.stringify(batch()), "utf8");
    await mkdir(join(root, "input/reviews"), { recursive: true });
    await symlink(join(root, "input/batch.json"), join(root, "input/batch-link.json"));
    await assert.rejects(assembleReviewedCurriculumBatchArtifact({
      root, batchPath: "input/batch-link.json", reviewsDirectory: "input/reviews"
    }), /regular file, not a symlink/);
    await writeFile(join(outside, "review.json"), JSON.stringify(reviewFiles()[0].review), "utf8");
    await symlink(outside, join(root, "linked-dir"));
    await assert.rejects(assembleReviewedCurriculumBatchArtifact({
      root, batchPath: "input/batch.json", reviewsDirectory: "linked-dir"
    }), /real directory, not a symlink/);
    await mkdir(join(root, "input/reviews"), { recursive: true });
    await symlink(join(outside, "review.json"), join(root, "input/reviews/link.json"));
    await assert.rejects(assembleReviewedCurriculumBatchArtifact({
      root, batchPath: "input/batch.json", reviewsDirectory: "input/reviews"
    }), /regular file, not a symlink/);
  } finally {
    await rm(root, { recursive: true, force: true });
    await rm(outside, { recursive: true, force: true });
  }
});

test("manual workflow is read-only, branch-aware and uploads the gate report even on rejection", async () => {
  const source = readFileSync(new URL("../.github/workflows/bs-ads-reviewed-batch-assembly.yml", import.meta.url), "utf8");
  assert.match(source, /workflow_dispatch:/);
  assert.match(source, /permissions:\s*\n\s+contents: read/);
  assert.match(source, /persist-credentials: false/);
  assert.ok(source.includes("ref: " + "$" + "{{ github.ref }}"));
  assert.match(source, /assemble-reviewed-curriculum-batch\.mjs/);
  assert.match(source, /actions\/upload-artifact@v4/);
  assert.match(source, /if: always\(\)/);
  assert.match(source, /steps\.assemble\.outcome == 'failure'/);
  assert.doesNotMatch(source, /contents: write/);
  assert.doesNotMatch(source, /secrets\./);
});
