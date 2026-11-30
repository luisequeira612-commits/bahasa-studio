import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { readFileSync } from "node:fs";
import { buildLinguisticSourceResearchPacket } from "../scripts/linguistic-source-research-packet.mjs";
import { buildAgentBatchResearchBrief } from "../autonomous/sources/agent-batch-research-brief.mjs";
import { buildAgentCurriculumWorkflowFromResearch } from "../autonomous/curriculum/agent-curriculum-workflow-from-research.mjs";
import { buildAgentCurriculumWorkflowFromResearchArtifact } from "../scripts/build-agent-curriculum-workflow-from-research.mjs";

const registry = JSON.parse(readFileSync(new URL("../data/linguistic-source-registry.json", import.meta.url), "utf8"));
const researchPacket = buildLinguisticSourceResearchPacket({ registry, language: "it" });
const units = [
  { unitNumber: 4, unitId: "it-a1-u04", title: "La casa", objective: "Describir espacios domésticos", researchGoal: "Investigar vocabulario frecuente de la casa y usos cotidianos.", claims: ["form", "meaning", "usage", "frequency"] },
  { unitNumber: 5, unitId: "it-a1-u05", title: "La rutina", objective: "Hablar de hábitos diarios", researchGoal: "Investigar verbos y expresiones de rutinas diarias.", claims: ["form", "meaning", "usage", "grammar"] }
];
const batchResearchBrief = buildAgentBatchResearchBrief({
  researchPacket, language: "it", variant: "Italiano estándar", level: "A1", units
});

function result(task, index) {
  return {
    kind: "bs_ads_agent_unit_research_result",
    status: "ready_for_unit_authoring",
    language: "it",
    variant: "Italiano estándar",
    level: "A1",
    unit: { unitNumber: task.unitNumber, id: task.unitId, title: task.title, objective: task.objective },
    authoringContext: { previousVocabIds: [], knownVocabIds: [] },
    vocabularyCandidates: [{
      lemma: index === 0 ? "casa" : "giorno",
      gloss: index === 0 ? "vivienda o espacio donde se habita" : "periodo de veinticuatro horas",
      status: "candidate_unverified",
      verification: "not_checked",
      evidence: [{
        sourceId: "dictionary-" + index,
        pageUrl: "https://example.org/entry/" + index,
        accessedAt: "2026-11-30",
        sourceRole: "primary",
        supports: ["form", "meaning"],
        observation: "La página consultada documenta la forma y el sentido propuesto.",
        independenceBasis: "Referencia primaria consultada directamente.",
        licenseStatus: "unknown"
      }]
    }]
  };
}
function fixture() {
  return {
    batchResearchBrief,
    researchResults: batchResearchBrief.unitResearchBriefs.map(result)
  };
}

test("builds authoring and independent-review prompts directly from batch research", () => {
  const workflow = buildAgentCurriculumWorkflowFromResearch(fixture());
  assert.equal(workflow.kind, "bs_ads_curriculum_workflow");
  assert.equal(workflow.status, "ready_for_agent_execution");
  assert.equal(workflow.metrics.unitCount, 2);
  assert.equal(workflow.metrics.draftPromptCount, 2);
  assert.equal(workflow.metrics.independentReviewPromptCount, 2);
  assert.equal(workflow.tasks[0].unitId, "it-a1-u04");
  assert.match(workflow.tasks[0].draftPrompt, /candidate_unverified/);
  assert.match(workflow.tasks[0].draftPrompt, /not_checked/);
  assert.match(workflow.tasks[0].independentReviewPrompt, /revisor distinto del autor/);
  assert.equal(workflow.sourceResearch.evidenceCount, 2);
  assert.equal(workflow.sourceResearch.ingestionAllowed, false);
  assert.equal(workflow.safety.providerCalls, 0);
  assert.equal(workflow.safety.networkRequests, 0);
  assert.equal(workflow.certification, "not_certified");
});

test("preserves ordered unit identity in the authoring and review tasks", () => {
  const workflow = buildAgentCurriculumWorkflowFromResearch(fixture());
  assert.deepEqual(workflow.tasks.map(task => task.unitNumber), [4, 5]);
  assert.deepEqual(workflow.tasks.map(task => task.unitId), ["it-a1-u04", "it-a1-u05"]);
  assert.equal(workflow.assemblyContract.proposalCount, 2);
  assert.equal(workflow.assemblyContract.publicationAllowed, false);
  assert.equal(workflow.assemblyContract.mergeAllowed, false);
});

test("rejects missing, reordered or mismatched research results before prompt generation", () => {
  const input = fixture();
  assert.throws(() => buildAgentCurriculumWorkflowFromResearch({
    ...input, researchResults: input.researchResults.slice(0, 1)
  }), /Exactly one research result/);
  assert.throws(() => buildAgentCurriculumWorkflowFromResearch({
    ...input, researchResults: [...input.researchResults].reverse()
  }), /does not match its ordered batch task identity/);
});

test("rejects invalid prompt limits and keeps source claims uncertified", () => {
  assert.throws(() => buildAgentCurriculumWorkflowFromResearch({
    ...fixture(), maxPromptCharacters: 999
  }), /between 1000 and 100000/);
  const workflow = buildAgentCurriculumWorkflowFromResearch(fixture());
  assert.equal(workflow.sourceResearch.certification, "not_certified");
  assert.equal(workflow.sourceResearch.publicationAllowed, false);
});

test("does not mutate research input and returns an immutable workflow", () => {
  const input = fixture();
  const before = JSON.stringify(input);
  const workflow = buildAgentCurriculumWorkflowFromResearch(input);
  assert.equal(JSON.stringify(input), before);
  assert.ok(Object.isFrozen(workflow));
  assert.ok(Object.isFrozen(workflow.tasks));
  assert.ok(Object.isFrozen(workflow.pipeline.stages));
});

test("CLI writes a workflow artifact only beneath the workflow artifact directory", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-research-workflow-"));
  try {
    await mkdir(join(root, "input"), { recursive: true });
    await writeFile(join(root, "input/research.json"), JSON.stringify(fixture()), "utf8");
    const result = await buildAgentCurriculumWorkflowFromResearchArtifact({
      root, inputPath: "input/research.json", runId: "123456789"
    });
    assert.equal(result.kind, "bs_ads_curriculum_workflow");
    assert.equal(result.unitCount, 2);
    assert.equal(result.draftPromptCount, 2);
    assert.equal(result.promptFileCount, 5);
    const output = JSON.parse(await readFile(join(root, result.output), "utf8"));
    assert.equal(output.tasks.length, 2);
    const promptRoot = join(root, result.promptDirectory);
    const readme = await readFile(join(promptRoot, "README.txt"), "utf8");
    const draft = await readFile(join(promptRoot, "unit-004-draft.txt"), "utf8");
    const review = await readFile(join(promptRoot, "unit-004-independent-review.txt"), "utf8");
    assert.match(readme, /Sustituye/);
    assert.equal(draft.trimEnd(), output.tasks[0].draftPrompt);
    assert.equal(review.trimEnd(), output.tasks[0].independentReviewPrompt);
    await assert.rejects(buildAgentCurriculumWorkflowFromResearchArtifact({
      root, inputPath: "input/research.json", outputPath: "artifacts/autonomous/research/out.json"
    }), /Output must be inside/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("CLI rejects path traversal and symlinked research inputs", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-research-workflow-path-"));
  const outside = await mkdtemp(join(tmpdir(), "bs-ads-research-workflow-outside-"));
  try {
    await writeFile(join(outside, "research.json"), JSON.stringify(fixture()), "utf8");
    await symlink(join(outside, "research.json"), join(root, "linked.json"));
    await assert.rejects(buildAgentCurriculumWorkflowFromResearchArtifact({
      root, inputPath: "../research.json"
    }), /relative repository path|inside the repository/);
    await assert.rejects(buildAgentCurriculumWorkflowFromResearchArtifact({
      root, inputPath: "linked.json"
    }), /regular file, not a symlink|resolve inside the repository/);
  } finally {
    await rm(root, { recursive: true, force: true });
    await rm(outside, { recursive: true, force: true });
  }
});

test("CLI rejects a prompt-pack directory symlink that escapes the workflow artifacts", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-research-workflow-pack-link-"));
  const outside = await mkdtemp(join(tmpdir(), "bs-ads-research-workflow-pack-outside-"));
  try {
    await mkdir(join(root, "input"), { recursive: true });
    await writeFile(join(root, "input/research.json"), JSON.stringify(fixture()), "utf8");
    await mkdir(join(root, "artifacts/autonomous/workflows/prompt-pack"), { recursive: true });
    await symlink(outside, join(root, "artifacts/autonomous/workflows/prompt-pack/123456789"));
    await assert.rejects(buildAgentCurriculumWorkflowFromResearchArtifact({
      root, inputPath: "input/research.json", runId: "123456789"
    }), /Prompt pack directory|Prompt pack parent/);
  } finally {
    await rm(root, { recursive: true, force: true });
    await rm(outside, { recursive: true, force: true });
  }
});

test("manual GitHub workflow is read-only, branch-aware and uploads JSON plus mobile prompt files", async () => {
  const workflow = readFileSync(new URL("../.github/workflows/bs-ads-research-to-curriculum-workflow.yml", import.meta.url), "utf8");
  assert.match(workflow, /workflow_dispatch:/);
  assert.match(workflow, /permissions:\s*\n\s+contents: read/);
  assert.match(workflow, /persist-credentials: false/);
  assert.ok(workflow.includes("ref: ${{ github.ref }}"));
  assert.match(workflow, /build-agent-curriculum-workflow-from-research\.mjs/);
  assert.match(workflow, /actions\/upload-artifact@v4/);
  assert.ok(workflow.includes("run-id"));
  assert.ok(workflow.includes("prompt-pack/" + "$" + "{{ github.run_id }}/"));
  assert.match(workflow, /retention-days: 14/);
  assert.doesNotMatch(workflow, /secrets\./);
  assert.doesNotMatch(workflow, /contents: write/);
});
