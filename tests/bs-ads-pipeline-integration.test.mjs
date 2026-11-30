import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

import { buildLinguisticSourceResearchPacket } from "../scripts/linguistic-source-research-packet.mjs";
import { buildAgentBatchResearchBrief } from "../autonomous/sources/agent-batch-research-brief.mjs";
import { buildAgentCurriculumWorkflowFromResearch } from "../autonomous/curriculum/agent-curriculum-workflow-from-research.mjs";
import { assembleAgentAuthoredCurriculumBatch } from "../autonomous/curriculum/agent-authored-curriculum-batch-assembler.mjs";
import { buildAgentCurriculumReviewPacket } from "../autonomous/curriculum/agent-curriculum-review-packet.mjs";
import { AGENT_CURRICULUM_REVIEW_CRITERIA } from "../autonomous/curriculum/agent-curriculum-workflow.mjs";
import { assembleReviewedCurriculumBatchFromReviewFiles } from "../autonomous/curriculum/agent-reviewed-curriculum-batch-assembler.mjs";
import { buildCurriculumHumanIntegrationHandoff } from "../autonomous/curriculum/agent-curriculum-human-integration-handoff.mjs";

const registry = JSON.parse(readFileSync(
  new URL("../data/linguistic-source-registry.json", import.meta.url), "utf8"
));

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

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
}function curriculumUnitFixture() {
  const source = readFileSync(
    new URL("../languages/it/curriculum/a1/units-01-03.js", import.meta.url), "utf8"
  );
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox, { timeout: 5000 });
  const unit = structuredClone(sandbox.window.GUARDI_CURRICULUM_BLOCKS.it.A1["01-03"].units[0]);
  // The validator treats reviewVocabIds as vocabulary introduced in prior units.
  // This one-unit fixture therefore keeps active lesson practice but has no prior-unit review IDs.
  unit.lessons = unit.lessons.map(lesson => ({ ...lesson, reviewVocabIds: [] }));
  return ensureExerciseCoverage(unit);
}

function pipelineFixture() {
  const unit = curriculumUnitFixture();
  const task = {
    unitNumber: unit.unitNumber,
    unitId: unit.id,
    title: unit.title,
    objective: "Saludar y presentarse en un primer intercambio.",
    researchGoal: "Investigar la forma, el significado y el uso cotidiano de un saludo italiano.",
    claims: ["form", "meaning", "usage"]
  };
  const researchPacket = buildLinguisticSourceResearchPacket({ registry, language: "it" });
  const batchResearchBrief = buildAgentBatchResearchBrief({
    researchPacket,
    language: "it",
    variant: "Italiano estándar",
    level: "A1",
    units: [task]
  });
  const researchResults = [{
    kind: "bs_ads_agent_unit_research_result",
    status: "ready_for_unit_authoring",
    language: "it",
    variant: "Italiano estándar",
    level: "A1",
    unit: {
      unitNumber: task.unitNumber,
      id: task.unitId,
      title: task.title,
      objective: task.objective
    },
    authoringContext: { previousVocabIds: [], knownVocabIds: [] },
    vocabularyCandidates: [{
      lemma: "ciao",
      gloss: "saludo informal que también puede servir como despedida",
      status: "candidate_unverified",
      verification: "not_checked",
      evidence: [{
        sourceId: "synthetic-test-dictionary",
        pageUrl: "https://example.org/it/ciao",
        accessedAt: "2026-11-30",
        sourceRole: "primary",
        supports: ["form", "meaning"],
        observation: "Registro sintético de prueba; no representa una consulta lingüística real.",
        independenceBasis: "Fixture sintético aislado para probar el contrato.",
        licenseStatus: "unknown"
      }]
    }]
  }];
  const workflow = buildAgentCurriculumWorkflowFromResearch({ batchResearchBrief, researchResults });
  const proposal = {
    kind: "curriculum_unit",
    language: "it",
    level: "A1",
    unit,
    context: { previousVocabIds: [], knownVocabIds: [] }
  };
  const authoredAssembly = assembleAgentAuthoredCurriculumBatch({
    workflow,
    proposalFiles: [{ fileName: "unit-draft.json", proposal }]
  });
  const reviewPacket = buildAgentCurriculumReviewPacket({
    workflow,
    batch: authoredAssembly.batch
  });
  const review = {
    kind: "bs_ads_curriculum_review",
    proposalSha256: reviewPacket.tasks[0].proposalSha256,
    unitId: proposal.unit.id,
    language: proposal.language,
    level: proposal.level,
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
    conciseReviewerSummary: "Revisión sintética usada solo para verificar la integración entre etapas."
  };
  const reviewFiles = [{ fileName: "unit-review.json", review }];
  return {
    workflow,
    proposal,
    authoredAssembly,
    reviewPacket,
    reviewFiles,
    reviewedAssembly: assembleReviewedCurriculumBatchFromReviewFiles({
      batch: authoredAssembly.batch,
      reviewFiles
    })
  };
}

test("connects research, authoring assembly, hash-bound review, gates and human handoff", () => {
  const fixture = pipelineFixture();
  assert.equal(fixture.workflow.status, "ready_for_agent_execution");
  assert.equal(fixture.workflow.safety.providerCalls, 0);
  assert.equal(fixture.workflow.safety.networkRequests, 0);
  assert.equal(fixture.authoredAssembly.status, "ready_for_independent_review");
  assert.deepEqual(fixture.authoredAssembly.orderedUnitIds, [fixture.proposal.unit.id]);
  assert.equal(fixture.reviewPacket.status, "ready_for_independent_review");
  assert.equal(
    fixture.reviewPacket.tasks[0].proposalSha256,
    createHash("sha256").update(JSON.stringify(fixture.proposal), "utf8").digest("hex")
  );
  assert.equal(fixture.reviewedAssembly.status, "passed");
  assert.equal(fixture.reviewedAssembly.gate, "deterministic_validation_passed");
  assert.equal(fixture.reviewedAssembly.reviewValidation.status, "passed");
  assert.equal(fixture.reviewedAssembly.deterministicValidation.status, "valid");

  const handoff = buildCurriculumHumanIntegrationHandoff({
    assemblyReport: fixture.reviewedAssembly
  });
  assert.equal(handoff.status, "ready_for_human_integration_review");
  assert.equal(handoff.manifest.summary.unitCount, 1);
  assert.deepEqual(
    handoff.files.filter(file => /^unit-\d{3}\.json$/.test(file.fileName)).map(file => file.fileName),
    ["unit-001.json"]
  );
  assert.equal(handoff.humanApprovalRequired, true);
  assert.equal(handoff.mergeAllowed, false);
  assert.equal(handoff.publicationAllowed, false);
  assert.equal(handoff.certification, "not_certified");
});

test("proposal changes after hash-bound review stop the pipeline before deterministic validation and handoff", () => {
  const fixture = pipelineFixture();
  const tamperedBatch = structuredClone(fixture.authoredAssembly.batch);
  tamperedBatch.proposals[0].unit.title += " (modificada después de la revisión)";
  const blocked = assembleReviewedCurriculumBatchFromReviewFiles({
    batch: tamperedBatch,
    reviewFiles: fixture.reviewFiles
  });
  assert.equal(blocked.status, "blocked");
  assert.equal(blocked.deterministicValidation, null);
  assert.ok(blocked.reviewValidation.unitReports[0].issues.some(
    issue => issue.code === "PROPOSAL_HASH_MISMATCH"
  ));
  const handoff = buildCurriculumHumanIntegrationHandoff({ assemblyReport: blocked });
  assert.equal(handoff.status, "blocked");
  assert.equal(handoff.candidate, null);
  assert.equal(handoff.mergeAllowed, false);
  assert.equal(handoff.publicationAllowed, false);
});


test("one-shot authoring and review CLIs create the batch, hash-bound packet and TXT prompts", async () => {
  const runId = String(process.pid) + String(Date.now());
  const artifactRoot = join(ROOT, "artifacts/autonomous");
  await mkdir(artifactRoot, { recursive: true });
  const inputDirectory = await mkdtemp(join(artifactRoot, "bs-ads-one-shot-input-"));
  const authoredOutput = join(ROOT, "artifacts/autonomous/workflows/authored-batch", runId);
  const reviewOutput = join(ROOT, "artifacts/autonomous/reviews/authored-batch", runId);
  const promptOutput = join(ROOT, "artifacts/autonomous/reviews/prompt-pack", runId);
  try {
    const fixture = pipelineFixture();
    const proposalDirectory = join(inputDirectory, "proposals");
    await mkdir(proposalDirectory, { recursive: true });
    const workflowPath = join(inputDirectory, "workflow.json");
    await writeFile(workflowPath, JSON.stringify(fixture.workflow), "utf8");
    await writeFile(join(proposalDirectory, "unit-draft.json"), JSON.stringify(fixture.proposal), "utf8");

    const assemble = spawnSync(process.execPath, [
      join(ROOT, "scripts/assemble-agent-authored-curriculum-batch.mjs"),
      "--workflow", relative(ROOT, workflowPath),
      "--proposals-dir", relative(ROOT, proposalDirectory),
      "--run-id", runId
    ], { cwd: ROOT, encoding: "utf8" });
    assert.equal(assemble.status, 0, assemble.stderr);
    const assemblyResult = JSON.parse(assemble.stdout);
    assert.equal(assemblyResult.status, "ready_for_independent_review");
    const batchPath = assemblyResult.batch;
    const batch = JSON.parse(await readFile(join(ROOT, batchPath), "utf8"));
    assert.deepEqual(batch.proposals.map(item => item.unit.id), [fixture.proposal.unit.id]);

    const packetPath = "artifacts/autonomous/reviews/authored-batch/" + runId + "/review-packet.json";
    const review = spawnSync(process.execPath, [
      join(ROOT, "scripts/build-agent-curriculum-review-packet.mjs"),
      "--workflow", relative(ROOT, workflowPath),
      "--batch", batchPath,
      "--run-id", runId,
      "--output", packetPath
    ], { cwd: ROOT, encoding: "utf8" });
    assert.equal(review.status, 0, review.stderr);
    const reviewResult = JSON.parse(review.stdout);
    const packet = JSON.parse(await readFile(join(ROOT, reviewResult.output), "utf8"));
    const expectedHash = createHash("sha256").update(JSON.stringify(fixture.proposal), "utf8").digest("hex");
    assert.equal(packet.status, "ready_for_independent_review");
    assert.equal(packet.tasks[0].proposalSha256, expectedHash);
    assert.equal(reviewResult.promptFileCount, 2);
    const prompt = await readFile(join(ROOT, reviewResult.promptDirectory, "unit-001-independent-review.txt"), "utf8");
    assert.equal(prompt.trimEnd(), packet.tasks[0].reviewPrompt);
    assert.ok(prompt.includes(expectedHash));
    assert.equal(packet.certification, "not_certified");
  } finally {
    await rm(inputDirectory, { recursive: true, force: true });
    await rm(authoredOutput, { recursive: true, force: true });
    await rm(reviewOutput, { recursive: true, force: true });
    await rm(promptOutput, { recursive: true, force: true });
  }
});

test("one-shot authoring CLI preserves a blocked report and emits no batch when a proposal is missing", async () => {
  const runId = String(process.pid) + String(Date.now()) + "1";
  const artifactRoot = join(ROOT, "artifacts/autonomous");
  await mkdir(artifactRoot, { recursive: true });
  const inputDirectory = await mkdtemp(join(artifactRoot, "bs-ads-one-shot-blocked-"));
  const authoredOutput = join(ROOT, "artifacts/autonomous/workflows/authored-batch", runId);
  try {
    const fixture = pipelineFixture();
    const proposalDirectory = join(inputDirectory, "proposals");
    await mkdir(proposalDirectory, { recursive: true });
    const workflowPath = join(inputDirectory, "workflow.json");
    await writeFile(workflowPath, JSON.stringify(fixture.workflow), "utf8");
    const assemble = spawnSync(process.execPath, [
      join(ROOT, "scripts/assemble-agent-authored-curriculum-batch.mjs"),
      "--workflow", relative(ROOT, workflowPath),
      "--proposals-dir", relative(ROOT, proposalDirectory),
      "--run-id", runId
    ], { cwd: ROOT, encoding: "utf8" });
    assert.equal(assemble.status, 1);
    const result = JSON.parse(assemble.stdout);
    assert.equal(result.status, "blocked");
    assert.equal(result.batch, null);
    const report = JSON.parse(await readFile(join(ROOT, result.report), "utf8"));
    assert.equal(report.status, "blocked");
    await assert.rejects(readFile(join(ROOT, "artifacts/autonomous/workflows/authored-batch", runId, "curriculum-batch.json")));
  } finally {
    await rm(inputDirectory, { recursive: true, force: true });
    await rm(authoredOutput, { recursive: true, force: true });
  }
});


test("executes the complete authoring-to-human-handoff CLI pipeline with a synthetic independent review", async () => {
  const runId = String(process.pid) + String(Date.now());
  const artifactRoot = join(ROOT, "artifacts/autonomous");
  await mkdir(artifactRoot, { recursive: true });
  const inputDirectory = await mkdtemp(join(artifactRoot, "bs-ads-full-cli-pipeline-"));
  const proposalDirectory = join(inputDirectory, "proposals");
  const reviewsDirectory = join(inputDirectory, "reviews");
  const workflowPath = join(inputDirectory, "workflow.json");
  const authoredOutput = join(ROOT, "artifacts/autonomous/workflows/authored-batch", runId);
  const reviewOutput = join(ROOT, "artifacts/autonomous/reviews/authored-batch", runId);
  const promptOutput = join(ROOT, "artifacts/autonomous/reviews/prompt-pack", runId);
  const assemblyOutput = join(ROOT, "artifacts/autonomous/reviews/reviewed-batches", runId, "reviewed-curriculum-batch-assembly.json");
  const handoffOutput = join(ROOT, "artifacts/autonomous/releases/handoff", runId, "handoff-report.json");
  const candidateDirectory = join(ROOT, "artifacts/autonomous/releases/candidate", runId);

  try {
    const fixture = pipelineFixture();
    await mkdir(proposalDirectory, { recursive: true });
    await mkdir(reviewsDirectory, { recursive: true });
    await writeFile(workflowPath, JSON.stringify(fixture.workflow), "utf8");
    await writeFile(join(proposalDirectory, "unit-draft.json"), JSON.stringify(fixture.proposal), "utf8");

    const assemble = spawnSync(process.execPath, [
      "scripts/assemble-agent-authored-curriculum-batch.mjs",
      "--workflow", relative(ROOT, workflowPath),
      "--proposals-dir", relative(ROOT, proposalDirectory),
      "--run-id", runId
    ], { cwd: ROOT, encoding: "utf8" });
    assert.equal(assemble.status, 0, assemble.stderr);
    const authored = JSON.parse(assemble.stdout);
    assert.equal(authored.status, "ready_for_independent_review");

    const packetPath = "artifacts/autonomous/reviews/authored-batch/" + runId + "/review-packet.json";
    const packetBuild = spawnSync(process.execPath, [
      "scripts/build-agent-curriculum-review-packet.mjs",
      "--workflow", relative(ROOT, workflowPath),
      "--batch", authored.batch,
      "--run-id", runId,
      "--output", packetPath
    ], { cwd: ROOT, encoding: "utf8" });
    assert.equal(packetBuild.status, 0, packetBuild.stderr);
    const packetResult = JSON.parse(packetBuild.stdout);
    const packet = JSON.parse(await readFile(join(ROOT, packetResult.output), "utf8"));
    assert.equal(packet.status, "ready_for_independent_review");
    assert.equal(packet.tasks.length, 1);
    assert.equal(packet.tasks[0].proposalSha256, createHash("sha256")
      .update(JSON.stringify(fixture.proposal), "utf8").digest("hex"));

    const review = {
      kind: "bs_ads_curriculum_review",
      proposalSha256: packet.tasks[0].proposalSha256,
      unitId: fixture.proposal.unit.id,
      language: fixture.proposal.language,
      level: fixture.proposal.level,
      overallStatus: "ready_for_deterministic_validation",
      criteria: AGENT_CURRICULUM_REVIEW_CRITERIA.map(id => ({
        id,
        status: "pass",
        findings: [],
        evidence: [{
          url: "https://example.org/synthetic-full-pipeline-review",
          accessedAt: "2026-11-30",
          supports: "Revisión sintética; no acredita calidad lingüística ni independencia real."
        }]
      })),
      blockingIssues: [],
      unresolvedQuestions: [],
      conciseReviewerSummary: "Fixture sintético para verificar el encadenamiento de los CLIs."
    };
    await writeFile(join(reviewsDirectory, "unit-review.json"), JSON.stringify(review), "utf8");

    const finalize = spawnSync(process.execPath, [
      "scripts/finalize-reviewed-curriculum-batch.mjs",
      "--batch", authored.batch,
      "--reviews-dir", relative(ROOT, reviewsDirectory),
      "--run-id", runId
    ], { cwd: ROOT, encoding: "utf8" });
    assert.equal(finalize.status, 0, finalize.stderr);
    const finalized = JSON.parse(finalize.stdout);
    assert.equal(finalized.status, "ready_for_human_integration_review");
    assert.equal(finalized.assembly.status, "passed");
    assert.equal(finalized.handoff.status, "ready_for_human_integration_review");

    const handoff = JSON.parse(await readFile(handoffOutput, "utf8"));
    assert.equal(handoff.humanApprovalRequired, true);
    assert.equal(handoff.mergeAllowed, false);
    assert.equal(handoff.publicationAllowed, false);
    assert.equal(handoff.certification, "not_certified");
    const candidate = JSON.parse(await readFile(join(candidateDirectory, "unit-001.json"), "utf8"));
    assert.equal(candidate.unit.id, fixture.proposal.unit.id);
  } finally {
    await rm(inputDirectory, { recursive: true, force: true });
    await rm(authoredOutput, { recursive: true, force: true });
    await rm(reviewOutput, { recursive: true, force: true });
    await rm(promptOutput, { recursive: true, force: true });
    await rm(assemblyOutput, { force: true });
    await rm(handoffOutput, { force: true });
    await rm(candidateDirectory, { recursive: true, force: true });
  }
});
