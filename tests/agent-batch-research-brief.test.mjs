import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { readFileSync } from "node:fs";
import { buildLinguisticSourceResearchPacket } from "../scripts/linguistic-source-research-packet.mjs";
import { buildAgentBatchResearchBrief } from "../autonomous/sources/agent-batch-research-brief.mjs";
import { buildAgentBatchResearchBriefArtifact } from "../scripts/build-agent-batch-research-brief.mjs";

const registry = JSON.parse(readFileSync(new URL("../data/linguistic-source-registry.json", import.meta.url), "utf8"));
const packet = buildLinguisticSourceResearchPacket({ registry, language: "it" });
const units = [
  { unitNumber: 4, unitId: "it-a1-u04", title: "La casa", objective: "Describir espacios domésticos", researchGoal: "Investigar vocabulario frecuente de la casa y usos cotidianos.", claims: ["form", "meaning", "usage", "frequency"] },
  { unitNumber: 5, unitId: "it-a1-u05", title: "La rutina", objective: "Hablar de hábitos diarios", researchGoal: "Investigar verbos y expresiones de rutinas diarias.", claims: ["form", "meaning", "usage", "grammar"] }
];
const base = { researchPacket: packet, language: "it", variant: "Italiano estándar", level: "A1", units };

test("builds an ordered batch research contract with one separate brief per unit", () => {
  const result = buildAgentBatchResearchBrief(base);
  assert.equal(result.kind, "bs_ads_agent_batch_research_brief");
  assert.equal(result.status, "ready_for_batch_research");
  assert.deepEqual(result.scope, {
    language: "it", variant: "Italiano estándar", level: "A1",
    unitCount: 2, firstUnitNumber: 4, lastUnitNumber: 5
  });
  assert.deepEqual(result.unitResearchBriefs.map(item => item.unitId), ["it-a1-u04", "it-a1-u05"]);
  assert.equal(result.unitResearchBriefs[0].researchBrief.goal, units[0].researchGoal);
  assert.notDeepEqual(result.unitResearchBriefs[0].researchBrief.claims, result.unitResearchBriefs[1].researchBrief.claims);
  assert.equal(result.outputContract.kind, "bs_ads_agent_batch_unit_brief");
  assert.equal(result.outputContract.unitBriefCount, 2);
  assert.equal(result.certification, "not_certified");
});

test("preserves safety gates and deeply freezes a detached result", () => {
  const inputUnits = structuredClone(units);
  const result = buildAgentBatchResearchBrief({ ...base, units: inputUnits });
  inputUnits[0].title = "tampered";
  assert.equal(result.unitResearchBriefs[0].title, "La casa");
  assert.ok(Object.isFrozen(result));
  assert.ok(Object.isFrozen(result.unitResearchBriefs[0].researchBrief));
  assert.equal(result.safety.providerCalls, 0);
  assert.equal(result.safety.networkRequestsByBuilder, 0);
  assert.equal(result.safety.repositoryWritesAllowed, false);
  assert.equal(result.safety.courseWritesAllowed, false);
  assert.equal(result.safety.ingestionAllowed, false);
  assert.equal(result.safety.publicationAllowed, false);
});

test("rejects invalid scope, malformed units, duplicate identities and ordering", () => {
  assert.throws(() => buildAgentBatchResearchBrief({ ...base, language: "fr" }), /matching linguistic source research packet/);
  assert.throws(() => buildAgentBatchResearchBrief({ ...base, level: "C1" }), /CEFR level/);
  assert.throws(() => buildAgentBatchResearchBrief({ ...base, units: [] }), /between 1 and 20/);
  assert.throws(() => buildAgentBatchResearchBrief({ ...base, units: Array.from({ length: 21 }, (_, i) => ({ ...units[0], unitNumber: i + 1, unitId: "u" + i })) }), /between 1 and 20/);
  assert.throws(() => buildAgentBatchResearchBrief({ ...base, units: [units[0], { ...units[1], unitId: units[0].unitId }] }), /Duplicate unit ID/);
  assert.throws(() => buildAgentBatchResearchBrief({ ...base, units: [units[0], { ...units[1], unitNumber: 4 }] }), /Duplicate unit number/);
  assert.throws(() => buildAgentBatchResearchBrief({ ...base, units: [...units].reverse() }), /strictly increasing/);
  assert.throws(() => buildAgentBatchResearchBrief({ ...base, units: [{ ...units[0], claims: ["invented"] }] }), /unique supported/);
  assert.throws(() => buildAgentBatchResearchBrief({ ...base, units: [{ ...units[0], researchGoal: "" }] }), /researchGoal/);
});

test("rejects non-serializable and oversized research input", () => {
  const cyclic = structuredClone(units[0]);
  cyclic.loop = cyclic;
  assert.throws(() => buildAgentBatchResearchBrief({ ...base, units: [cyclic] }), /JSON-serializable/);
  assert.throws(() => buildAgentBatchResearchBrief({ ...base, units: [{ ...units[0], objective: "x".repeat(250001) }] }), /250000-character/);
});

test("CLI writes only a bounded artifact beneath the allowed research directory", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-batch-research-"));
  try {
    await mkdir(join(root, "input"), { recursive: true });
    await writeFile(join(root, "input", "brief.json"), JSON.stringify(base));
    const result = await buildAgentBatchResearchBriefArtifact({
      root, inputPath: "input/brief.json"
    });
    assert.equal(result.kind, "bs_ads_agent_batch_research_brief");
    assert.equal(result.unitCount, 2);
    assert.equal(result.providerCalls, 0);
    const generated = JSON.parse(await readFile(join(root, result.output), "utf8"));
    assert.equal(generated.unitResearchBriefs.length, 2);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("CLI rejects path traversal, external symlinks, malformed JSON and unsafe output paths", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-batch-research-path-"));
  const outside = await mkdtemp(join(tmpdir(), "bs-ads-batch-research-outside-"));
  try {
    await writeFile(join(outside, "brief.json"), JSON.stringify(base));
    await symlink(join(outside, "brief.json"), join(root, "linked.json"));
    await assert.rejects(buildAgentBatchResearchBriefArtifact({ root, inputPath: "../brief.json" }), /relative repository path|inside the repository/);
    await assert.rejects(buildAgentBatchResearchBriefArtifact({ root, inputPath: "linked.json" }), /regular file, not a symlink|resolve inside the repository/);
    await writeFile(join(root, "bad.json"), "{");
    await assert.rejects(buildAgentBatchResearchBriefArtifact({ root, inputPath: "bad.json" }), /Invalid JSON/);
    await writeFile(join(root, "brief.json"), JSON.stringify(base));
    await assert.rejects(buildAgentBatchResearchBriefArtifact({
      root, inputPath: "brief.json", outputPath: "artifacts/autonomous/other/out.json"
    }), /Output must be inside/);
  } finally {
    await rm(root, { recursive: true, force: true });
    await rm(outside, { recursive: true, force: true });
  }
});

test("manual GitHub workflow is read-only, branch-aware and uploads only the brief artifact", async () => {
  const workflow = readFileSync(new URL("../.github/workflows/bs-ads-batch-research-brief.yml", import.meta.url), "utf8");
  assert.match(workflow, /workflow_dispatch:/);
  assert.match(workflow, /permissions:\s*\n\s+contents: read/);
  assert.match(workflow, /persist-credentials: false/);
  assert.match(workflow, /ref: \$\{\{ github\.ref \}\}/);
  assert.match(workflow, /build-agent-batch-research-brief\.mjs/);
  assert.match(workflow, /actions\/upload-artifact@v4/);
  assert.match(workflow, /retention-days: 14/);
  assert.doesNotMatch(workflow, /secrets\./);
  assert.doesNotMatch(workflow, /contents: write/);
});

test("CLI rejects an output-root symlink that escapes the repository", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-batch-research-output-link-"));
  const outside = await mkdtemp(join(tmpdir(), "bs-ads-batch-research-output-outside-"));
  try {
    await mkdir(join(root, "input"), { recursive: true });
    await writeFile(join(root, "input", "brief.json"), JSON.stringify(base));
    await mkdir(join(root, "artifacts", "autonomous"), { recursive: true });
    await symlink(outside, join(root, "artifacts", "autonomous", "research"));
    await assert.rejects(
      buildAgentBatchResearchBriefArtifact({ root, inputPath: "input/brief.json" }),
      /Output root must resolve inside the repository/
    );
  } finally {
    await rm(root, { recursive: true, force: true });
    await rm(outside, { recursive: true, force: true });
  }
});
