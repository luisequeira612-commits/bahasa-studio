import test from "node:test";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";
import { access, mkdtemp, mkdir, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { finalizeReviewedCurriculumBatch } from "../scripts/finalize-reviewed-curriculum-batch.mjs";
import { buildCurriculumHumanIntegrationHandoffArtifact } from "../scripts/build-curriculum-human-integration-handoff.mjs";
import { AGENT_CURRICULUM_REVIEW_CRITERIA } from "../autonomous/curriculum/agent-curriculum-workflow.mjs";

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
function proposal() {
  const source = readFileSync(new URL("../languages/it/curriculum/a1/units-01-03.js", import.meta.url), "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox, { timeout: 5000 });
  const unit = structuredClone(sandbox.window.GUARDI_CURRICULUM_BLOCKS.it.A1["01-03"].units[0]);
  unit.lessons = unit.lessons.map(lesson => ({ ...lesson, reviewVocabIds: [] }));
  ensureExerciseCoverage(unit);
  return {
    kind: "curriculum_unit",
    language: "it",
    level: "A1",
    context: { previousVocabIds: [], knownVocabIds: [] },
    unit
  };
}

function batch() {
  return {
    kind: "bs_ads_curriculum_batch",
    language: "it",
    level: "A1",
    proposals: [proposal()]
  };
}

function reviewFor(item) {
  return {
    kind: "bs_ads_curriculum_review",
    proposalSha256: createHash("sha256").update(JSON.stringify(item), "utf8").digest("hex"),
    unitId: item.unit.id,
    language: item.language,
    level: item.level,
    overallStatus: "ready_for_deterministic_validation",
    criteria: AGENT_CURRICULUM_REVIEW_CRITERIA.map(id => ({
      id,
      status: "pass",
      findings: [],
      evidence: [{
        url: "https://example.org/synthetic-review",
        accessedAt: "2026-11-30",
        supports: "Fixture sintético; prueba el contrato, no la calidad lingüística."
      }]
    })),
    blockingIssues: [],
    unresolvedQuestions: [],
    conciseReviewerSummary: "Revisión sintética usada solo para verificar el finalizador."
  };
}

async function fixtureRoot() {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-one-shot-"));
  await mkdir(join(root, "input/reviews"), { recursive: true });
  const input = batch();
  await writeFile(join(root, "input/batch.json"), JSON.stringify(input), "utf8");
  const item = input.proposals[0];
  await writeFile(
    join(root, "input/reviews", item.unit.id + ".json"),
    JSON.stringify(reviewFor(item)),
    "utf8"
  );
  return { root, unitId: item.unit.id };
}

test("finalizes reviewed batch and handoff in one invocation", async () => {
  const { root } = await fixtureRoot();
  try {
    const result = await finalizeReviewedCurriculumBatch({
      root,
      batchPath: "input/batch.json",
      reviewsDirectory: "input/reviews",
      runId: "12345"
    });
    assert.equal(result.status, "ready_for_human_integration_review");
    assert.equal(result.assembly.status, "passed");
    assert.equal(result.handoff.status, "ready_for_human_integration_review");
    const handoff = JSON.parse(await readFile(join(root, result.handoff.output), "utf8"));
    assert.equal(handoff.humanApprovalRequired, true);
    assert.equal(handoff.mergeAllowed, false);
    assert.equal(handoff.publicationAllowed, false);
    assert.equal(handoff.certification, "not_certified");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});



test("isolates concurrent finalization artifacts by run ID", async () => {
  const { root } = await fixtureRoot();
  try {
    const [first, second] = await Promise.all([
      finalizeReviewedCurriculumBatch({ root, batchPath: "input/batch.json", reviewsDirectory: "input/reviews", runId: "11111" }),
      finalizeReviewedCurriculumBatch({ root, batchPath: "input/batch.json", reviewsDirectory: "input/reviews", runId: "22222" })
    ]);
    assert.equal(first.status, "ready_for_human_integration_review");
    assert.equal(second.status, "ready_for_human_integration_review");
    assert.notEqual(first.assembly.output, second.assembly.output);
    assert.notEqual(first.handoff.output, second.handoff.output);
    const [firstAssembly, secondAssembly, firstHandoff, secondHandoff] = await Promise.all([
      readFile(join(root, first.assembly.output), "utf8"),
      readFile(join(root, second.assembly.output), "utf8"),
      readFile(join(root, first.handoff.output), "utf8"),
      readFile(join(root, second.handoff.output), "utf8")
    ]);
    assert.equal(JSON.parse(firstAssembly).status, "passed");
    assert.equal(JSON.parse(secondAssembly).status, "passed");
    assert.equal(JSON.parse(firstHandoff).humanApprovalRequired, true);
    assert.equal(JSON.parse(secondHandoff).humanApprovalRequired, true);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("generates separate numeric run IDs when concurrent callers omit runId", async () => {
  const { root } = await fixtureRoot();
  try {
    const [first, second] = await Promise.all([
      finalizeReviewedCurriculumBatch({ root, batchPath: "input/batch.json", reviewsDirectory: "input/reviews" }),
      finalizeReviewedCurriculumBatch({ root, batchPath: "input/batch.json", reviewsDirectory: "input/reviews" })
    ]);
    assert.equal(first.status, "ready_for_human_integration_review");
    assert.equal(second.status, "ready_for_human_integration_review");
    assert.match(first.assembly.output, /^artifacts\/autonomous\/reviews\/reviewed-batches\/\d+\/reviewed-curriculum-batch-assembly\.json$/);
    assert.match(second.assembly.output, /^artifacts\/autonomous\/reviews\/reviewed-batches\/\d+\/reviewed-curriculum-batch-assembly\.json$/);
    assert.match(first.handoff.output, /^artifacts\/autonomous\/releases\/handoff\/\d+\/handoff-report\.json$/);
    assert.match(second.handoff.output, /^artifacts\/autonomous\/releases\/handoff\/\d+\/handoff-report\.json$/);
    assert.notEqual(first.assembly.output, second.assembly.output);
    assert.notEqual(first.handoff.output, second.handoff.output);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("rejects unsafe run IDs before creating any artifact directory", async () => {
  const { root } = await fixtureRoot();
  try {
    for (const runId of ["../escape", "1".repeat(31), ""]) {
      await assert.rejects(
        finalizeReviewedCurriculumBatch({ root, batchPath: "input/batch.json", reviewsDirectory: "input/reviews", runId }),
        /runId must contain 1-30 decimal digits/
      );
    }
    await assert.rejects(access(join(root, "artifacts/autonomous")));
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("does not create a handoff when review assembly is blocked", async () => {
  const { root, unitId } = await fixtureRoot();
  try {
    await rm(join(root, "input/reviews", unitId + ".json"));
    const result = await finalizeReviewedCurriculumBatch({
      root,
      batchPath: "input/batch.json",
      reviewsDirectory: "input/reviews",
      runId: "12346"
    });
    assert.equal(result.status, "blocked");
    assert.equal(result.stage, "reviewed_batch_assembly");
    assert.equal(result.handoff, null);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});


test("finalizer rejects an in-repository symlinked batch JSON input", async () => {
  const { root } = await fixtureRoot();
  try {
    await symlink(join(root, "input/batch.json"), join(root, "input/batch-link.json"));
    await assert.rejects(finalizeReviewedCurriculumBatch({
      root,
      batchPath: "input/batch-link.json",
      reviewsDirectory: "input/reviews",
      runId: "12347"
    }), /regular file, not a symlink/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("human handoff rejects an in-repository symlinked assembly report", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-handoff-symlink-"));
  try {
    await mkdir(join(root, "input"), { recursive: true });
    await writeFile(join(root, "input/assembly.json"), JSON.stringify({ kind: "bs_ads_reviewed_curriculum_batch_assembly", status: "passed" }), "utf8");
    await symlink(join(root, "input/assembly.json"), join(root, "input/assembly-link.json"));
    await assert.rejects(buildCurriculumHumanIntegrationHandoffArtifact({
      root,
      assemblyReportPath: "input/assembly-link.json",
      runId: "12348"
    }), /regular file, not a symlink/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("one-shot manual workflow runs review assembly and human handoff with read-only permissions", () => {
  const source = readFileSync(new URL("../.github/workflows/bs-ads-finalize-reviewed-human-handoff.yml", import.meta.url), "utf8");
  assert.match(source, /workflow_dispatch:/);
  assert.match(source, /permissions:\s*\n\s+contents: read/);
  assert.match(source, /persist-credentials: false/);
  assert.ok(source.includes("ref: " + "$" + "{{ github.ref }}"));
  assert.match(source, /finalize-reviewed-curriculum-batch\.mjs/);
  assert.match(source, /--batch "\$BATCH_PATH"/);
  assert.match(source, /--reviews-dir "\$REVIEWS_DIRECTORY"/);
  assert.match(source, /--run-id "\$FINALIZE_RUN_ID"/);
  assert.ok(source.includes("reviewed-batches/${{ github.run_id }}/reviewed-curriculum-batch-assembly.json"));
  assert.ok(source.includes("releases/handoff/${{ github.run_id }}/handoff-report.json"));
  assert.ok(source.includes("group: bs-ads-finalize-reviewed-handoff-${{ github.run_id }}"));
  assert.ok(source.includes("cancel-in-progress: false"));
  assert.match(source, /candidate\/\$\{\{ github\.run_id \}\}\//);
  assert.match(source, /if: always\(\)/);
  assert.match(source, /steps\.finalize\.outcome == 'failure'/);
  assert.match(source, /retention-days: 14/);
  assert.doesNotMatch(source, /contents: write/);
  assert.doesNotMatch(source, /secrets\./);
});


test("finalizer CLI writes a verified human handoff from real batch and review JSON files", async () => {
  const root = process.cwd();
  const runId = String(process.pid) + String(Date.now());
  const inputDirectory = await mkdtemp(join(root, "artifacts/autonomous/cli-finalize-"));
  const reviewsDirectory = join(inputDirectory, "reviews");
  const batchPath = join(inputDirectory, "batch.json");
  const assemblyOutput = join(root, "artifacts/autonomous/reviews/reviewed-batches", runId, "reviewed-curriculum-batch-assembly.json");
  const handoffOutput = join(root, "artifacts/autonomous/releases/handoff", runId, "handoff-report.json");
  const candidateDirectory = join(root, "artifacts/autonomous/releases/candidate", runId);
  try {
    await mkdir(reviewsDirectory, { recursive: true });
    const input = batch();
    const item = input.proposals[0];
    await writeFile(batchPath, JSON.stringify(input), "utf8");
    await writeFile(join(reviewsDirectory, item.unit.id + ".json"), JSON.stringify(reviewFor(item)), "utf8");

    const result = spawnSync(process.execPath, [
      "scripts/finalize-reviewed-curriculum-batch.mjs",
      "--batch", batchPath.slice(root.length + 1),
      "--reviews-dir", reviewsDirectory.slice(root.length + 1),
      "--run-id", runId
    ], { cwd: root, encoding: "utf8" });

    assert.equal(result.status, 0, result.stderr);
    const report = JSON.parse(result.stdout);
    assert.equal(report.status, "ready_for_human_integration_review");
    assert.equal(report.assembly.status, "passed");
    assert.equal(report.handoff.status, "ready_for_human_integration_review");
    assert.equal(report.handoff.candidateDirectory, "artifacts/autonomous/releases/candidate/" + runId);
    const handoff = JSON.parse(await readFile(handoffOutput, "utf8"));
    assert.equal(handoff.humanApprovalRequired, true);
    assert.equal(handoff.mergeAllowed, false);
    assert.equal(handoff.publicationAllowed, false);
    assert.equal(handoff.certification, "not_certified");
    const candidate = JSON.parse(await readFile(join(candidateDirectory, "unit-001.json"), "utf8"));
    assert.equal(candidate.unit.id, item.unit.id);
  } finally {
    await rm(inputDirectory, { recursive: true, force: true });
    await rm(assemblyOutput, { force: true });
    await rm(handoffOutput, { force: true });
    await rm(candidateDirectory, { recursive: true, force: true });
  }
});

test("finalizer CLI exits blocked and does not emit a handoff when a review is missing", async () => {
  const root = process.cwd();
  const runId = String(process.pid) + String(Date.now()) + "2";
  const inputDirectory = await mkdtemp(join(root, "artifacts/autonomous/cli-finalize-blocked-"));
  const reviewsDirectory = join(inputDirectory, "reviews");
  const batchPath = join(inputDirectory, "batch.json");
  const assemblyOutput = join(root, "artifacts/autonomous/reviews/reviewed-batches", runId, "reviewed-curriculum-batch-assembly.json");
  const handoffOutput = join(root, "artifacts/autonomous/releases/handoff", runId, "handoff-report.json");
  try {
    await mkdir(reviewsDirectory, { recursive: true });
    await writeFile(batchPath, JSON.stringify(batch()), "utf8");
    await rm(handoffOutput, { force: true });
    const result = spawnSync(process.execPath, [
      "scripts/finalize-reviewed-curriculum-batch.mjs",
      "--batch", batchPath.slice(root.length + 1),
      "--reviews-dir", reviewsDirectory.slice(root.length + 1),
      "--run-id", runId
    ], { cwd: root, encoding: "utf8" });

    assert.equal(result.status, 1);
    const report = JSON.parse(result.stdout);
    assert.equal(report.status, "blocked");
    assert.equal(report.stage, "reviewed_batch_assembly");
    assert.equal(report.handoff, null);
    const assembly = JSON.parse(await readFile(join(root, report.assembly.output), "utf8"));
    assert.equal(assembly.status, "blocked");
    await assert.rejects(readFile(handoffOutput, "utf8"));
  } finally {
    await rm(inputDirectory, { recursive: true, force: true });
    await rm(assemblyOutput, { force: true });
    await rm(handoffOutput, { force: true });
  }
});
