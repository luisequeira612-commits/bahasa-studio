import test from "node:test";
import assert from "node:assert/strict";
import { buildAgentBatchUnitBrief } from "../autonomous/curriculum/agent-batch-unit-brief.mjs";

function unitBrief(unitNumber, overrides = {}) {
  const lemma = overrides.lemma ?? "parola-" + unitNumber;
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
      objective: "Objetivo " + unitNumber
    },
    authoringContext: {
      previousVocabIds: unitNumber > 1 ? ["it-a1-u1-v01"] : [],
      knownVocabIds: unitNumber > 1 ? ["it-a1-u1-v01"] : []
    },
    vocabularyCandidates: [{
      lemma,
      gloss: "Glosa original",
      status: "candidate_unverified",
      verification: "not_checked",
      evidence: [{
        sourceId: "dictionary-primary",
        pageUrl: "https://example.org/lemma",
        accessedAt: "2026-11-30",
        sourceRole: overrides.sourceRole ?? "primary",
        licenseStatus: "unknown",
        supports: ["meaning"]
      }]
    }],
    ...overrides.brief
  };
}

test("accepts corpus documentation evidence in batch unit briefs", () => {
  const result = buildAgentBatchUnitBrief({
    unitBriefs: [unitBrief(1, { sourceRole: "corpus_documentation" })]
  });
  assert.equal(result.unitBriefs[0].vocabularyCandidates[0].evidence[0].sourceRole, "corpus_documentation");
});

test("builds one bounded batch contract from ordered unit briefs", () => {
  const result = buildAgentBatchUnitBrief({
    unitBriefs: [unitBrief(4), unitBrief(5), unitBrief(6)]
  });
  assert.equal(result.kind, "bs_ads_agent_batch_unit_brief");
  assert.equal(result.status, "ready_for_batch_drafting");
  assert.deepEqual(result.scope, {
    language: "it",
    variant: "Italiano estándar",
    level: "A1",
    unitCount: 3,
    firstUnitNumber: 4,
    lastUnitNumber: 6
  });
  assert.equal(result.outputContract.batchKind, "bs_ads_curriculum_batch");
  assert.equal(result.outputContract.proposalCount, 3);
  assert.match(result.agentInstructions.join(" "), /exactly one bs_ads_curriculum_batch/);
  assert.equal(result.validation.repositoryWritesAllowed, false);
  assert.equal(result.validation.courseWritesAllowed, false);
  assert.equal(result.validation.publicationAllowed, false);
  assert.equal(result.certification, "not_certified");
});

test("preserves brief data without mutating inputs and deeply freezes the result", () => {
  const input = [unitBrief(1), unitBrief(2)];
  const result = buildAgentBatchUnitBrief({ unitBriefs: input });
  input[0].unit.title = "Changed after build";
  assert.equal(result.unitBriefs[0].unit.title, "Unidad 1");
  assert.ok(Object.isFrozen(result));
  assert.ok(Object.isFrozen(result.unitBriefs));
  assert.ok(Object.isFrozen(result.unitBriefs[0].unit));
  assert.throws(() => { result.unitBriefs[0].unit.title = "tamper"; }, TypeError);
});

test("warns about repeated candidate lemmas across units without rejecting the batch", () => {
  const result = buildAgentBatchUnitBrief({
    unitBriefs: [unitBrief(1, { lemma: "casa" }), unitBrief(2, { lemma: " Casa " })]
  });
  assert.equal(result.warnings.length, 1);
  assert.equal(result.warnings[0].code, "BATCH_CANDIDATE_LEMMA_REUSED");
  assert.equal(result.warnings[0].firstUnitNumber, 1);
  assert.equal(result.warnings[0].repeatedUnitNumber, 2);
});

test("rejects empty, oversized and non-serializable input", () => {
  assert.throws(() => buildAgentBatchUnitBrief({ unitBriefs: [] }), /between 1 and 20/);
  assert.throws(() => buildAgentBatchUnitBrief({ unitBriefs: Array.from({ length: 21 }, (_, i) => unitBrief(i + 1)) }), /between 1 and 20/);
  const cyclic = unitBrief(1);
  cyclic.self = cyclic;
  assert.throws(() => buildAgentBatchUnitBrief({ unitBriefs: [cyclic] }), /JSON-serializable/);
  const oversized = unitBrief(1);
  oversized.unit.objective = "x".repeat(250001);
  assert.throws(() => buildAgentBatchUnitBrief({ unitBriefs: [oversized] }), /250000-character/);
});

test("rejects mixed language, variant or level", () => {
  assert.throws(() => buildAgentBatchUnitBrief({
    unitBriefs: [unitBrief(1), { ...unitBrief(2), language: "fr" }]
  }), /same language, variant and CEFR level/);
  assert.throws(() => buildAgentBatchUnitBrief({
    unitBriefs: [unitBrief(1), { ...unitBrief(2), variant: "Italiano regional" }]
  }), /same language, variant and CEFR level/);
  assert.throws(() => buildAgentBatchUnitBrief({
    unitBriefs: [unitBrief(1), { ...unitBrief(2), level: "A2" }]
  }), /same language, variant and CEFR level/);
});

test("rejects duplicate unit identity and non-increasing unit order", () => {
  assert.throws(() => buildAgentBatchUnitBrief({
    unitBriefs: [unitBrief(1), { ...unitBrief(2), unit: { ...unitBrief(2).unit, id: "it-a1-u1" } }]
  }), /Duplicate unit ID/);
  assert.throws(() => buildAgentBatchUnitBrief({
    unitBriefs: [unitBrief(1), unitBrief(1)]
  }), /Duplicate unit ID|Duplicate unit number/);
  assert.throws(() => buildAgentBatchUnitBrief({
    unitBriefs: [unitBrief(2), unitBrief(1)]
  }), /strictly increasing unitNumber/);
});

test("rejects malformed candidate evidence and open licenses without an identifier", () => {
  const invalidEvidence = unitBrief(1);
  invalidEvidence.vocabularyCandidates[0].evidence[0].pageUrl = "javascript:alert(1)";
  assert.throws(() => buildAgentBatchUnitBrief({ unitBriefs: [invalidEvidence] }), /incomplete or invalid/);

  const openWithoutLicense = unitBrief(1);
  openWithoutLicense.vocabularyCandidates[0].evidence[0].licenseStatus = "open";
  assert.throws(() => buildAgentBatchUnitBrief({ unitBriefs: [openWithoutLicense] }), /incomplete or invalid/);

  const openWithLicense = unitBrief(1);
  openWithLicense.vocabularyCandidates[0].evidence[0].licenseStatus = "open";
  openWithLicense.vocabularyCandidates[0].evidence[0].licenseName = "CC BY 4.0";
  assert.doesNotThrow(() => buildAgentBatchUnitBrief({ unitBriefs: [openWithLicense] }));
});


import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";

test("batch brief CLI reads bounded JSON and writes only its artifact", async () => {
  const root = process.cwd();
  const directory = resolve(root, "artifacts/autonomous");
  const suffix = process.pid + "-" + Date.now();
  const input = "artifacts/autonomous/.batch-brief-input-" + suffix + ".json";
  const output = "artifacts/autonomous/.batch-brief-output-" + suffix + ".json";
  await mkdir(directory, { recursive: true });
  try {
    await writeFile(resolve(root, input), JSON.stringify({
      unitBriefs: [unitBrief(1), unitBrief(2)]
    }), "utf8");
    const result = spawnSync(process.execPath, [
      resolve(root, "scripts/build-agent-batch-unit-brief.mjs"),
      "--input", input, "--output", output
    ], { cwd: root, encoding: "utf8" });
    assert.equal(result.status, 0, result.stderr);
    const summary = JSON.parse(result.stdout);
    assert.equal(summary.kind, "bs_ads_agent_batch_unit_brief");
    assert.equal(summary.unitCount, 2);
    const generated = JSON.parse(await readFile(resolve(root, output), "utf8"));
    assert.equal(generated.unitBriefs.length, 2);
    assert.equal(generated.validation.courseWritesAllowed, false);
  } finally {
    await rm(resolve(root, input), { force: true });
    await rm(resolve(root, output), { force: true });
  }
});
