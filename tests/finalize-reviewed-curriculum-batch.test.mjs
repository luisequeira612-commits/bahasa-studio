import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { finalizeReviewedCurriculumBatch } from "../scripts/finalize-reviewed-curriculum-batch.mjs";
import { AGENT_CURRICULUM_REVIEW_CRITERIA } from "../autonomous/curriculum/agent-curriculum-workflow.mjs";

function proposal() {
  const source = readFileSync(new URL("../languages/it/curriculum/a1/units-01-03.js", import.meta.url), "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox, { timeout: 5000 });
  const unit = structuredClone(sandbox.window.GUARDI_CURRICULUM_BLOCKS.it.A1["01-03"].units[0]);
  unit.lessons = unit.lessons.map(lesson => ({ ...lesson, reviewVocabIds: [] }));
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

test("does not create a handoff when review assembly is blocked", async () => {
  const { root, unitId } = await fixtureRoot();
  try {
    await rm(join(root, "input/reviews", unitId + ".json"));
    const result = await finalizeReviewedCurriculumBatch({
      root,
      batchPath: "input/batch.json",
      reviewsDirectory: "input/reviews"
    });
    assert.equal(result.status, "blocked");
    assert.equal(result.stage, "reviewed_batch_assembly");
    assert.equal(result.handoff, null);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});


test("one-shot manual workflow runs review assembly and human handoff with read-only permissions", () => {
  const source = readFileSync(new URL("../.github/workflows/bs-ads-finalize-reviewed-human-handoff.yml", import.meta.url), "utf8");
  assert.match(source, /workflow_dispatch:/);
  assert.match(source, /permissions:\\s*\\n\\s+contents: read/);
  assert.match(source, /persist-credentials: false/);
  assert.ok(source.includes("ref: " + "$" + "{{ github.ref }}"));
  assert.match(source, /finalize-reviewed-curriculum-batch\\.mjs/);
  assert.match(source, /--batch "\\$BATCH_PATH"/);
  assert.match(source, /--reviews-dir "\\$REVIEWS_DIRECTORY"/);
  assert.match(source, /--run-id "\\$FINALIZE_RUN_ID"/);
  assert.match(source, /reviewed-curriculum-batch-assembly\\.json/);
  assert.match(source, /handoff-report\\.json/);
  assert.match(source, /candidate\\/\\$\\{\\{ github\\.run_id \\}\\}\\//);
  assert.match(source, /if: always\\(\\)/);
  assert.match(source, /steps\\.finalize\\.outcome == 'failure'/);
  assert.match(source, /retention-days: 14/);
  assert.doesNotMatch(source, /contents: write/);
  assert.doesNotMatch(source, /secrets\\./);
});
