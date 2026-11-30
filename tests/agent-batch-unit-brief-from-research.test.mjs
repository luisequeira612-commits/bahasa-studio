import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { readFileSync } from "node:fs";
import { buildLinguisticSourceResearchPacket } from "../scripts/linguistic-source-research-packet.mjs";
import { buildAgentBatchResearchBrief } from "../autonomous/sources/agent-batch-research-brief.mjs";
import { buildAgentBatchUnitBriefFromResearch } from "../autonomous/curriculum/agent-batch-unit-brief-from-research.mjs";
import { buildAgentBatchUnitBriefFromResearchArtifact } from "../scripts/build-agent-batch-unit-brief-from-research.mjs";

const registry = JSON.parse(readFileSync(new URL("../data/linguistic-source-registry.json", import.meta.url), "utf8"));
const researchPacket = buildLinguisticSourceResearchPacket({ registry, language: "it" });
const units = [
  { unitNumber: 4, unitId: "it-a1-u04", title: "La casa", objective: "Describir espacios domésticos", researchGoal: "Investigar vocabulario frecuente de la casa y usos cotidianos.", claims: ["form", "meaning", "usage", "frequency"] },
  { unitNumber: 5, unitId: "it-a1-u05", title: "La rutina", objective: "Hablar de hábitos diarios", researchGoal: "Investigar verbos y expresiones de rutinas diarias.", claims: ["form", "meaning", "usage", "grammar"] }
];
const batchResearchBrief = buildAgentBatchResearchBrief({
  researchPacket, language: "it", variant: "Italiano estándar", level: "A1", units
});

function researchResult(task, index) {
  return {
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
    researchResults: batchResearchBrief.unitResearchBriefs.map(researchResult)
  };
}

test("converts ordered researched units into one batch authoring brief", () => {
  const input = fixture();
  const result = buildAgentBatchUnitBriefFromResearch(input);
  assert.equal(result.kind, "bs_ads_agent_batch_unit_brief");
  assert.equal(result.status, "ready_for_batch_drafting");
  assert.equal(result.scope.unitCount, 2);
  assert.deepEqual(result.unitBriefs.map(item => item.unit.unitNumber), [4, 5]);
  assert.deepEqual(result.unitBriefs.map(item => item.unit.id), ["it-a1-u04", "it-a1-u05"]);
  assert.equal(result.unitBriefs[0].vocabularyCandidates[0].verification, "not_checked");
  assert.equal(result.sourceResearch.evidenceCount, 2);
  assert.equal(result.sourceResearch.ingestionAllowed, false);
  assert.equal(result.certification, "not_certified");
});

test("rejects an internally inconsistent batch research scope", () => {
  const input = fixture();
  const altered = structuredClone(input.batchResearchBrief);
  altered.scope.unitCount = 3;
  assert.throws(() => buildAgentBatchUnitBriefFromResearch({
    ...input, batchResearchBrief: altered
  }), /internally consistent/);
});

test("rejects missing, extra, reordered and mismatched research results", () => {
  const input = fixture();
  assert.throws(() => buildAgentBatchUnitBriefFromResearch({ ...input, researchResults: input.researchResults.slice(0, 1) }), /Exactly one research result/);
  assert.throws(() => buildAgentBatchUnitBriefFromResearch({ ...input, researchResults: [...input.researchResults, input.researchResults[0]] }), /Exactly one research result/);
  assert.throws(() => buildAgentBatchUnitBriefFromResearch({ ...input, researchResults: [...input.researchResults].reverse() }), /does not match its ordered batch task identity/);
  const altered = structuredClone(input.researchResults);
  altered[0].unit.title = "Otra unidad";
  assert.throws(() => buildAgentBatchUnitBriefFromResearch({ ...input, researchResults: altered }), /does not match its ordered batch task identity/);
});

test("rejects unverified evidence upgrades and incomplete results", () => {
  const input = fixture();
  const altered = structuredClone(input.researchResults);
  altered[0].vocabularyCandidates[0].verification = "cross_checked";
  assert.throws(() => buildAgentBatchUnitBriefFromResearch({ ...input, researchResults: altered }), /candidate_unverified/);
  const missing = structuredClone(input.researchResults);
  missing[1].vocabularyCandidates = [];
  assert.throws(() => buildAgentBatchUnitBriefFromResearch({ ...input, researchResults: missing }), /complete bs_ads_agent_unit_research_result/);
});

test("does not mutate research briefs or results", () => {
  const input = fixture();
  const before = JSON.stringify(input);
  buildAgentBatchUnitBriefFromResearch(input);
  assert.equal(JSON.stringify(input), before);
});

test("CLI writes the combined artifact only beneath the research artifact directory", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-batch-research-bridge-"));
  const input = fixture();
  try {
    await mkdir(join(root, "input"), { recursive: true });
    await writeFile(join(root, "input/results.json"), JSON.stringify(input), "utf8");
    const result = await buildAgentBatchUnitBriefFromResearchArtifact({
      root, inputPath: "input/results.json"
    });
    assert.equal(result.kind, "bs_ads_agent_batch_unit_brief");
    assert.equal(result.unitCount, 2);
    assert.equal(result.evidenceCount, 2);
    const generated = JSON.parse(await readFile(join(root, result.output), "utf8"));
    assert.equal(generated.unitBriefs.length, 2);
    await assert.rejects(buildAgentBatchUnitBriefFromResearchArtifact({
      root, inputPath: "input/results.json", outputPath: "artifacts/autonomous/unsafe.json"
    }), /Output must be inside/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("CLI rejects path traversal and symlinked research inputs", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-batch-research-bridge-path-"));
  const outside = await mkdtemp(join(tmpdir(), "bs-ads-batch-research-bridge-outside-"));
  try {
    await writeFile(join(outside, "results.json"), JSON.stringify(fixture()), "utf8");
    await symlink(join(outside, "results.json"), join(root, "linked.json"));
    await assert.rejects(buildAgentBatchUnitBriefFromResearchArtifact({
      root, inputPath: "../results.json"
    }), /relative repository path|inside the repository/);
    await assert.rejects(buildAgentBatchUnitBriefFromResearchArtifact({
      root, inputPath: "linked.json"
    }), /regular file, not a symlink|resolve inside the repository/);
  } finally {
    await rm(root, { recursive: true, force: true });
    await rm(outside, { recursive: true, force: true });
  }
});

test("manual GitHub workflow is read-only, branch-aware and uploads only the brief artifact", async () => {
  const workflow = readFileSync(new URL("../.github/workflows/bs-ads-batch-research-to-authoring-brief.yml", import.meta.url), "utf8");
  assert.match(workflow, /workflow_dispatch:/);
  assert.match(workflow, /permissions:\s*\n\s+contents: read/);
  assert.match(workflow, /persist-credentials: false/);
  assert.ok(workflow.includes("ref: ${{ github.ref }}"));
  assert.match(workflow, /build-agent-batch-unit-brief-from-research\.mjs/);
  assert.match(workflow, /actions\/upload-artifact@v4/);
  assert.match(workflow, /retention-days: 14/);
  assert.doesNotMatch(workflow, /secrets\./);
  assert.doesNotMatch(workflow, /contents: write/);
});
