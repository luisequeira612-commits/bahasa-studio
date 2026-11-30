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
import { buildCurriculumHumanIntegrationHandoff } from "../autonomous/curriculum/agent-curriculum-human-integration-handoff.mjs";
import { buildCurriculumHumanIntegrationHandoffArtifact } from "../scripts/build-curriculum-human-integration-handoff.mjs";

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
  return { kind: "curriculum_unit", language: "it", level: "A1",
    context: { previousVocabIds: [], knownVocabIds: [] }, unit: ensureExerciseCoverage(unit) };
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
function assemblyReport() {
  const batch = { kind: "bs_ads_curriculum_batch", language: "it", level: "A1",
    proposals: [proposal(41), proposal(42)] };
  const reviewFiles = batch.proposals.map(item => ({ fileName: item.unit.id + ".json", review: reviewFor(item) }));
  return assembleReviewedCurriculumBatchFromReviewFiles({ batch, reviewFiles });
}

test("creates a human-only handoff when both gates pass and every hash matches", () => {
  const source = assemblyReport();
  const handoff = buildCurriculumHumanIntegrationHandoff({ assemblyReport: source });
  assert.equal(handoff.status, "ready_for_human_integration_review");
  assert.equal(handoff.manifest.summary.unitCount, 2);
  assert.equal(handoff.manifest.units[0].fileName, "unit-041.json");
  assert.equal(handoff.files.filter(file => /^unit-\d{3}\.json$/.test(file.fileName)).length, 2);
  assert.equal(handoff.humanApprovalRequired, true);
  assert.equal(handoff.mergeAllowed, false);
  assert.equal(handoff.publicationAllowed, false);
  assert.equal(handoff.certification, "not_certified");
  const expected = createHash("sha256").update(JSON.stringify(source.reviewedInput.batch.proposals[0]), "utf8").digest("hex");
  assert.equal(handoff.manifest.units[0].proposalSha256, expected);
});

test("blocks non-passed gates and malformed reports without candidate files", () => {
  const source = assemblyReport();
  const blocked = buildCurriculumHumanIntegrationHandoff({
    assemblyReport: { ...source, status: "blocked", gate: "editorial_review_blocked" }
  });
  assert.equal(blocked.status, "blocked");
  assert.equal(blocked.candidate, null);
  const invalid = buildCurriculumHumanIntegrationHandoff({
    assemblyReport: { ...source, deterministicValidation: { status: "needs_repair", summary: { errors: 1 } } }
  });
  assert.equal(invalid.status, "blocked");
  assert.equal(invalid.candidate, null);
});

test("rechecks exact proposal and review hashes before creating the handoff", () => {
  const source = assemblyReport();
  source.reviewedInput.reviews[0].proposalSha256 = "0".repeat(64);
  const handoff = buildCurriculumHumanIntegrationHandoff({ assemblyReport: source });
  assert.equal(handoff.status, "blocked");
  assert.ok(handoff.issues.some(item => item.code === "HANDOFF_REVALIDATION_FAILED"));
  assert.ok(handoff.issues.some(item => item.code === "PROPOSAL_HASH_MISMATCH"));
});

test("does not mutate the gate report", () => {
  const source = assemblyReport();
  const before = JSON.stringify(source);
  buildCurriculumHumanIntegrationHandoff({ assemblyReport: source });
  assert.equal(JSON.stringify(source), before);
});

test("CLI writes manifest, gate report and unit files only under releases artifacts", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-human-handoff-"));
  try {
    await mkdir(join(root, "input"), { recursive: true });
    await writeFile(join(root, "input/assembly.json"), JSON.stringify(assemblyReport()), "utf8");
    const result = await buildCurriculumHumanIntegrationHandoffArtifact({
      root, assemblyReportPath: "input/assembly.json", runId: "123456789"
    });
    assert.equal(result.status, "ready_for_human_integration_review");
    assert.equal(result.unitCount, 2);
    const candidate = join(root, result.candidateDirectory);
    const manifest = JSON.parse(await readFile(join(candidate, "manifest.json"), "utf8"));
    const unit = JSON.parse(await readFile(join(candidate, "unit-041.json"), "utf8"));
    const gate = JSON.parse(await readFile(join(candidate, "gate-report.json"), "utf8"));
    assert.equal(manifest.units.length, 2);
    assert.equal(unit.unit.id, "it_a1_u41");
    assert.equal(gate.assemblyReport.status, "passed");
    assert.equal(gate.revalidation.status, "passed");
    assert.equal(await readFile(join(candidate, "README.txt"), "utf8").then(v => v.includes("NO es una publicación")), true);
    await assert.rejects(buildCurriculumHumanIntegrationHandoffArtifact({
      root, assemblyReportPath: "input/assembly.json", outputPath: "docs/report.json"
    }), /Output must be inside/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("CLI returns a blocked report and no candidate when gates fail", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-human-handoff-blocked-"));
  try {
    await mkdir(join(root, "input"), { recursive: true });
    const source = assemblyReport();
    source.status = "blocked";
    source.gate = "editorial_review_blocked";
    await writeFile(join(root, "input/assembly.json"), JSON.stringify(source), "utf8");
    const result = await buildCurriculumHumanIntegrationHandoffArtifact({
      root, assemblyReportPath: "input/assembly.json", runId: "123456789"
    });
    assert.equal(result.status, "blocked");
    assert.equal(result.candidateDirectory, null);
    const report = JSON.parse(await readFile(join(root, result.output), "utf8"));
    assert.equal(report.candidate, null);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("CLI rejects traversal and symlinked candidate directories", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-human-handoff-path-"));
  const outside = await mkdtemp(join(tmpdir(), "bs-ads-human-handoff-outside-"));
  try {
    await mkdir(join(root, "input"), { recursive: true });
    await writeFile(join(root, "input/assembly.json"), JSON.stringify(assemblyReport()), "utf8");
    await assert.rejects(buildCurriculumHumanIntegrationHandoffArtifact({
      root, assemblyReportPath: "../assembly.json"
    }), /relative repository path|inside the repository/);
    await mkdir(join(root, "artifacts/autonomous/releases/candidate"), { recursive: true });
    await symlink(outside, join(root, "artifacts/autonomous/releases/candidate/123456789"));
    await assert.rejects(buildCurriculumHumanIntegrationHandoffArtifact({
      root, assemblyReportPath: "input/assembly.json", runId: "123456789"
    }), /Candidate directory/);
  } finally {
    await rm(root, { recursive: true, force: true });
    await rm(outside, { recursive: true, force: true });
  }
});

test("manual workflow is read-only, branch-aware and uploads report plus candidate files", async () => {
  const source = readFileSync(new URL("../.github/workflows/bs-ads-curriculum-human-integration-handoff.yml", import.meta.url), "utf8");
  assert.match(source, /workflow_dispatch:/);
  assert.match(source, /permissions:\s*\n\s+contents: read/);
  assert.match(source, /persist-credentials: false/);
  assert.ok(source.includes("ref: " + "$" + "{{ github.ref }}"));
  assert.match(source, /build-curriculum-human-integration-handoff\.mjs/);
  assert.match(source, /actions\/upload-artifact@v4/);
  assert.match(source, /if: always\(\)/);
  assert.match(source, /steps\.handoff\.outcome == 'failure'/);
  assert.doesNotMatch(source, /contents: write/);
  assert.doesNotMatch(source, /secrets\./);
});
