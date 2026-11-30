import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { AGENT_CURRICULUM_REVIEW_CRITERIA } from "../autonomous/curriculum/agent-curriculum-workflow.mjs";
import { validateCurriculumReviewBatch } from "../autonomous/verification/curriculum-review-batch-validator.mjs";
import { runAgentCurriculumReviewBatchValidationCli } from "../scripts/validate-agent-curriculum-review-batch.mjs";

function proposal(unitNumber) {
  return {
    kind: "curriculum_unit", language: "fr", level: "B1",
    unit: { id: "fr-b1-u" + unitNumber, unitNumber, title: "Unit " + unitNumber, vocab: [], lessons: [], exercises: [] },
    context: { previousVocabIds: [], knownVocabIds: [] }
  };
}
function reviewFor(unit) {
  return {
    kind: "bs_ads_curriculum_review",
    proposalSha256: createHash("sha256").update(JSON.stringify(unit), "utf8").digest("hex"),
    unitId: unit.unit.id, language: unit.language, level: unit.level,
    overallStatus: "ready_for_deterministic_validation",
    criteria: AGENT_CURRICULUM_REVIEW_CRITERIA.map(id => ({
      id, status: "pass", findings: [],
      evidence: [{ url: "https://example.org/review", accessedAt: "2026-11-30", supports: "Reviewed criterion" }]
    })),
    blockingIssues: [], unresolvedQuestions: [], conciseReviewerSummary: "Reviewed."
  };
}
function makeBatch() {
  const proposals = [proposal(49), proposal(50)];
  return {
    batch: { kind: "bs_ads_curriculum_batch", language: "fr", level: "B1", proposals },
    reviews: proposals.map(reviewFor)
  };
}

test("passes a batch only when every review matches its exact proposal in order", () => {
  const { batch, reviews } = makeBatch();
  const result = validateCurriculumReviewBatch({ batch, reviews });
  assert.equal(result.status, "passed");
  assert.equal(result.gate, "ready_for_deterministic_validation");
  assert.deepEqual(result.summary, { passed: 2, revisionRequired: 0, humanReviewRequired: 0, failed: 0, batchIssues: 0 });
  assert.equal(result.certification, "not_certified");
});
test("rejects missing reviews and review/proposal order mismatches", () => {
  const { batch, reviews } = makeBatch();
  const missing = validateCurriculumReviewBatch({ batch, reviews: reviews.slice(0, 1) });
  assert.ok(missing.issues.some(item => item.code === "REVIEW_COUNT_MISMATCH"));
  const swapped = validateCurriculumReviewBatch({ batch, reviews: [...reviews].reverse() });
  assert.equal(swapped.status, "failed");
  assert.ok(swapped.unitReports.every(item => item.issues.some(issue => issue.code === "PROPOSAL_HASH_MISMATCH")));
});
test("rejects duplicate unit identities and mixed batch scope", () => {
  const { batch, reviews } = makeBatch();
  batch.proposals[1].unit.id = batch.proposals[0].unit.id;
  batch.proposals[1].unit.unitNumber = batch.proposals[0].unit.unitNumber;
  const result = validateCurriculumReviewBatch({ batch, reviews });
  assert.ok(result.issues.some(item => item.code === "UNIT_ID_DUPLICATE"));
  assert.ok(result.issues.some(item => item.code === "UNIT_NUMBER_DUPLICATE"));
  const mixed = makeBatch();
  mixed.batch.proposals[1].level = "A2";
  const mixedResult = validateCurriculumReviewBatch(mixed);
  assert.ok(mixedResult.issues.some(item => item.code === "BATCH_SCOPE_MISMATCH"));
});
test("keeps revision and human-review states distinct across a batch", () => {
  const revision = makeBatch();
  revision.reviews[0].criteria[0].status = "needs_revision";
  revision.reviews[0].criteria[0].findings = [{
    severity: "error", path: "unit.vocab[0]", explanation: "Incorrect form", suggestedFix: "Recheck the form"
  }];
  revision.reviews[0].overallStatus = "revision_required";
  assert.equal(validateCurriculumReviewBatch(revision).gate, "revision_required");
  const uncertain = makeBatch();
  uncertain.reviews[1].criteria[0].status = "unverified";
  uncertain.reviews[1].reviews = [];
  uncertain.reviews[1].overallStatus = "human_review_required";
  assert.equal(validateCurriculumReviewBatch(uncertain).gate, "human_review_required");
});
test("CLI writes the batch report only inside the review artifact directory", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-review-batch-"));
  const { batch, reviews } = makeBatch();
  try {
    await mkdir(join(root, "inputs"), { recursive: true });
    await writeFile(join(root, "inputs/batch.json"), JSON.stringify(batch), "utf8");
    await writeFile(join(root, "inputs/reviews.json"), JSON.stringify(reviews), "utf8");
    const result = await runAgentCurriculumReviewBatchValidationCli([
      "--batch", "inputs/batch.json", "--reviews", "inputs/reviews.json"
    ], root);
    assert.equal(result.status, "passed");
    const report = JSON.parse(await readFile(join(root, result.output), "utf8"));
    assert.equal(report.unitReports.length, 2);
    await assert.rejects(runAgentCurriculumReviewBatchValidationCli([
      "--batch", "inputs/batch.json", "--reviews", "inputs/reviews.json", "--output", "docs/report.json"
    ], root), /inside artifacts\/autonomous\/reviews/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
