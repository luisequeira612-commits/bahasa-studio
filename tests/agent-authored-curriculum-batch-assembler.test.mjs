import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { readFileSync } from "node:fs";
import "../languages/it/curriculum/a1/units-01-03.js";
import { assembleAgentAuthoredCurriculumBatch } from "../autonomous/curriculum/agent-authored-curriculum-batch-assembler.mjs";
import { assembleAgentAuthoredCurriculumBatchArtifact } from "../scripts/assemble-agent-authored-curriculum-batch.mjs";

function proposals() {
  const sourceUnits = globalThis.GUARDI_CURRICULUM_BLOCKS.it.A1["01-03"].units;
  return [41, 42].map(unitNumber => {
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
      context: { previousVocabIds: [], knownVocabIds: [] }, unit };
  });
}
function workflow() {
  const items = proposals();
  return {
    kind: "bs_ads_curriculum_workflow",
    status: "ready_for_agent_execution",
    scope: { language: "it", variant: "Italiano estándar", level: "A1", unitCount: 2 },
    tasks: items.map(proposal => ({
      unitNumber: proposal.unit.unitNumber,
      unitId: proposal.unit.id,
      title: proposal.unit.title,
      draftPrompt: "Draft " + proposal.unit.id,
      independentReviewPrompt: "Review " + proposal.unit.id
    }))
  };
}
function proposalFiles() {
  return proposals().map(proposal => ({ fileName: proposal.unit.id + ".json", proposal }));
}

test("pairs authored proposal files by unitId and restores workflow order", () => {
  const result = assembleAgentAuthoredCurriculumBatch({ workflow: workflow(), proposalFiles: proposalFiles().reverse() });
  assert.equal(result.status, "ready_for_independent_review");
  assert.equal(result.gate, "authored_batch_assembled");
  assert.deepEqual(result.batch.proposals.map(proposal => proposal.unit.id), ["it_a1_u41", "it_a1_u42"]);
  assert.equal(result.batch.kind, "bs_ads_curriculum_batch");
  assert.equal(result.deterministicValidation, null);
  assert.equal(result.certification, "not_certified");
});

test("blocks missing, duplicate, unknown, malformed and mismatched proposals", () => {
  const all = proposalFiles();
  const missing = assembleAgentAuthoredCurriculumBatch({ workflow: workflow(), proposalFiles: all.slice(0, 1) });
  assert.equal(missing.status, "blocked");
  assert.equal(missing.batch, null);
  assert.ok(missing.issues.some(item => item.code === "PROPOSAL_FILE_MISSING"));
  const duplicate = assembleAgentAuthoredCurriculumBatch({ workflow: workflow(), proposalFiles: [all[0], all[0], all[1]] });
  assert.ok(duplicate.issues.some(item => item.code === "PROPOSAL_UNIT_DUPLICATE"));
  const unknown = assembleAgentAuthoredCurriculumBatch({
    workflow: workflow(), proposalFiles: [{ ...all[0], proposal: { ...all[0].proposal, unit: { ...all[0].proposal.unit, id: "unknown" } } }, all[1]]
  });
  assert.ok(unknown.issues.some(item => item.code === "PROPOSAL_UNIT_UNKNOWN"));
  const malformed = assembleAgentAuthoredCurriculumBatch({
    workflow: workflow(), proposalFiles: [{ fileName: "broken.json", proposal: null }, all[1]]
  });
  assert.ok(malformed.issues.some(item => item.code === "PROPOSAL_FILE_INVALID"));
  const mismatch = assembleAgentAuthoredCurriculumBatch({
    workflow: workflow(), proposalFiles: [{ ...all[0], proposal: { ...all[0].proposal, unit: { ...all[0].proposal.unit, title: "Otro título" } } }, all[1]]
  });
  assert.ok(mismatch.issues.some(item => item.code === "PROPOSAL_IDENTITY_MISMATCH"));
});

test("does not mutate workflow or proposal file inputs", () => {
  const input = { workflow: workflow(), proposalFiles: proposalFiles() };
  const before = JSON.stringify(input);
  assembleAgentAuthoredCurriculumBatch(input);
  assert.equal(JSON.stringify(input), before);
});

test("CLI writes ordered report and batch JSON under a unique workflow artifact directory", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-authored-batch-"));
  try {
    await mkdir(join(root, "input/proposals"), { recursive: true });
    await writeFile(join(root, "input/workflow.json"), JSON.stringify(workflow()), "utf8");
    for (const item of proposalFiles().reverse()) {
      await writeFile(join(root, "input/proposals", item.fileName), JSON.stringify(item.proposal), "utf8");
    }
    const result = await assembleAgentAuthoredCurriculumBatchArtifact({
      root, workflowPath: "input/workflow.json", proposalsDirectory: "input/proposals", runId: "123456789"
    });
    assert.equal(result.status, "ready_for_independent_review");
    const report = JSON.parse(await readFile(join(root, result.report), "utf8"));
    const batch = JSON.parse(await readFile(join(root, result.batch), "utf8"));
    assert.equal(report.status, "ready_for_independent_review");
    assert.deepEqual(batch.proposals.map(proposal => proposal.unit.id), ["it_a1_u41", "it_a1_u42"]);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("CLI writes a blocked report but no batch when proposal files are incomplete", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-authored-batch-blocked-"));
  try {
    await mkdir(join(root, "input/proposals"), { recursive: true });
    await writeFile(join(root, "input/workflow.json"), JSON.stringify(workflow()), "utf8");
    await writeFile(join(root, "input/proposals/one.json"), JSON.stringify(proposals()[0]), "utf8");
    const result = await assembleAgentAuthoredCurriculumBatchArtifact({
      root, workflowPath: "input/workflow.json", proposalsDirectory: "input/proposals", runId: "123456789"
    });
    assert.equal(result.status, "blocked");
    assert.equal(result.batch, null);
    const report = JSON.parse(await readFile(join(root, result.report), "utf8"));
    assert.equal(report.batch, null);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("CLI rejects traversal and symlinked proposal directories/files", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-authored-batch-path-"));
  const outside = await mkdtemp(join(tmpdir(), "bs-ads-authored-batch-outside-"));
  try {
    await mkdir(join(root, "input"), { recursive: true });
    await writeFile(join(root, "input/workflow.json"), JSON.stringify(workflow()), "utf8");
    await mkdir(join(root, "input/proposals"), { recursive: true });
    await symlink(join(root, "input/workflow.json"), join(root, "input/workflow-link.json"));
    await assert.rejects(assembleAgentAuthoredCurriculumBatchArtifact({
      root, workflowPath: "input/workflow-link.json", proposalsDirectory: "input/proposals"
    }), /regular file, not a symlink/);
    await writeFile(join(outside, "proposal.json"), JSON.stringify(proposals()[0]), "utf8");
    await symlink(outside, join(root, "linked-dir"));
    await assert.rejects(assembleAgentAuthoredCurriculumBatchArtifact({
      root, workflowPath: "input/workflow.json", proposalsDirectory: "linked-dir"
    }), /real directory, not a symlink/);
    await mkdir(join(root, "input/proposals"), { recursive: true });
    await symlink(join(outside, "proposal.json"), join(root, "input/proposals/link.json"));
    await assert.rejects(assembleAgentAuthoredCurriculumBatchArtifact({
      root, workflowPath: "input/workflow.json", proposalsDirectory: "input/proposals"
    }), /regular file, not a symlink/);
    await assert.rejects(assembleAgentAuthoredCurriculumBatchArtifact({
      root, workflowPath: "../workflow.json", proposalsDirectory: "input/proposals"
    }), /relative repository path|inside the repository/);
  } finally {
    await rm(root, { recursive: true, force: true });
    await rm(outside, { recursive: true, force: true });
  }
});

test("manual workflow is read-only, branch-aware and uploads report plus batch JSON", async () => {
  const source = readFileSync(new URL("../.github/workflows/bs-ads-assemble-authored-curriculum-batch.yml", import.meta.url), "utf8");
  assert.match(source, /workflow_dispatch:/);
  assert.match(source, /permissions:\s*\n\s+contents: read/);
  assert.match(source, /persist-credentials: false/);
  assert.ok(source.includes("ref: " + "$" + "{{ github.ref }}"));
  assert.match(source, /assemble-agent-authored-curriculum-batch\.mjs/);
  assert.match(source, /actions\/upload-artifact@v4/);
  assert.match(source, /if: always\(\)/);
  assert.match(source, /steps\.assemble\.outcome == 'failure'/);
  assert.doesNotMatch(source, /contents: write/);
  assert.doesNotMatch(source, /secrets\./);
});
