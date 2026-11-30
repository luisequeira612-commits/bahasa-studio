import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildAgentCurriculumWorkflowArtifact } from "../scripts/build-agent-curriculum-workflow.mjs";

function unitBrief(unitNumber) {
  return {
    schemaVersion: 1,
    kind: "bs_ads_agent_unit_brief",
    status: "ready_for_unit_drafting",
    language: "it",
    variant: "Italiano estándar",
    level: "A1",
    unit: {
      unitNumber,
      id: "it-a1-u" + unitNumber,
      title: "Unidad " + unitNumber,
      objective: "Objetivo comunicativo " + unitNumber
    },
    authoringContext: {
      previousVocabIds: unitNumber > 1 ? ["it-a1-u1-v01"] : [],
      knownVocabIds: unitNumber > 1 ? ["it-a1-u1-v01"] : []
    },
    vocabularyCandidates: [{
      lemma: "parola-" + unitNumber,
      gloss: "Glosa original",
      status: "candidate_unverified",
      verification: "not_checked",
      evidence: [{
        sourceId: "dictionary-primary",
        pageUrl: "https://example.org/lemma",
        accessedAt: "2026-11-30",
        sourceRole: "primary",
        licenseStatus: "unknown",
        supports: ["meaning"]
      }]
    }]
  };
}

function batchBrief() {
  return {
    schemaVersion: 1,
    kind: "bs_ads_agent_batch_unit_brief",
    status: "ready_for_batch_drafting",
    scope: {
      language: "it",
      variant: "Italiano estándar",
      level: "A1",
      unitCount: 2,
      firstUnitNumber: 1,
      lastUnitNumber: 2
    },
    unitBriefs: [unitBrief(1), unitBrief(2)]
  };
}

test("creates a downloadable workflow artifact without provider or network calls", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-workflow-"));
  try {
    await writeFile(join(root, "batch.json"), JSON.stringify(batchBrief()));
    const result = await buildAgentCurriculumWorkflowArtifact({
      root,
      inputPath: "batch.json"
    });
    assert.equal(result.kind, "bs_ads_curriculum_workflow");
    assert.equal(result.status, "ready_for_agent_execution");
    assert.equal(result.unitCount, 2);
    assert.equal(result.draftPromptCount, 2);
    assert.equal(result.independentReviewPromptCount, 2);
    assert.equal(result.providerCalls, 0);
    assert.equal(result.networkRequests, 0);
    const artifact = JSON.parse(await readFile(join(root, result.output), "utf8"));
    assert.equal(artifact.tasks[0].unitId, "it-a1-u1");
    assert.equal(artifact.tasks[1].unitId, "it-a1-u2");
    assert.equal(artifact.assemblyContract.publicationAllowed, false);
    assert.equal(artifact.certification, "not_certified");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("rejects input and output paths that escape their allowed roots", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-workflow-path-"));
  try {
    await writeFile(join(root, "batch.json"), JSON.stringify(batchBrief()));
    await assert.rejects(
      buildAgentCurriculumWorkflowArtifact({ root, inputPath: "../batch.json" }),
      /Input must be inside/
    );
    await assert.rejects(
      buildAgentCurriculumWorkflowArtifact({
        root,
        inputPath: "batch.json",
        outputPath: "artifacts/elsewhere/out.json"
      }),
      /Output must be inside/
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("rejects symlinked input paths that resolve outside the repository", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-workflow-symlink-"));
  const outside = await mkdtemp(join(tmpdir(), "bs-ads-workflow-outside-"));
  try {
    await writeFile(join(outside, "batch.json"), JSON.stringify(batchBrief()));
    await symlink(join(outside, "batch.json"), join(root, "linked-batch.json"));
    await assert.rejects(
      buildAgentCurriculumWorkflowArtifact({ root, inputPath: "linked-batch.json" }),
      /regular file, not a symlink|Input must resolve inside/
    );
  } finally {
    await rm(root, { recursive: true, force: true });
    await rm(outside, { recursive: true, force: true });
  }
});

test("rejects malformed JSON and malformed batch briefs without producing an artifact", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-workflow-invalid-"));
  try {
    await writeFile(join(root, "invalid.json"), "{");
    await assert.rejects(
      buildAgentCurriculumWorkflowArtifact({ root, inputPath: "invalid.json" }),
      /Invalid JSON/
    );
    await writeFile(join(root, "wrong.json"), JSON.stringify({
      kind: "bs_ads_agent_batch_unit_brief",
      status: "ready_for_batch_drafting",
      scope: {
        language: "it",
        variant: "Italiano estándar",
        level: "A1",
        unitCount: 0,
        firstUnitNumber: 1,
        lastUnitNumber: 0
      },
      unitBriefs: []
    }));
    await assert.rejects(
      buildAgentCurriculumWorkflowArtifact({ root, inputPath: "wrong.json" }),
      /1-20 unit briefs/
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("manual GitHub workflow is read-only, branch-aware and uploads only the generated artifact", async () => {
  const workflow = await readFile(
    new URL("../.github/workflows/bs-ads-curriculum-authoring-workflow.yml", import.meta.url),
    "utf8"
  );
  assert.match(workflow, /workflow_dispatch:/);
  assert.match(workflow, /permissions:\s*\n\s+contents: read/);
  assert.match(workflow, /persist-credentials: false/);
  assert.match(workflow, /ref: \$\{\{ github\.ref \}\}/);
  assert.match(workflow, /build-agent-curriculum-workflow\.mjs/);
  assert.match(workflow, /actions\/upload-artifact@v4/);
  assert.match(workflow, /retention-days: 14/);
  assert.doesNotMatch(workflow, /secrets\./);
  assert.doesNotMatch(workflow, /contents: write/);
});
