import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { AGENT_CURRICULUM_REVIEW_CRITERIA } from "../autonomous/curriculum/agent-curriculum-workflow.mjs";
import { validateCurriculumReview } from "../autonomous/verification/curriculum-review-validator.mjs";

const proposal = {
  kind: "curriculum_unit", language: "fr", level: "B1",
  unit: { id: "fr-b1-u49", unitNumber: 49, title: "Test", vocab: [], lessons: [], exercises: [] },
  context: { previousVocabIds: [], knownVocabIds: [] }
};
const hash = () => createHash("sha256").update(JSON.stringify(proposal), "utf8").digest("hex");
function makeReview() {
  return {
    kind: "bs_ads_curriculum_review", proposalSha256: hash(), unitId: proposal.unit.id,
    language: proposal.language, level: proposal.level,
    overallStatus: "ready_for_deterministic_validation",
    criteria: AGENT_CURRICULUM_REVIEW_CRITERIA.map(id => ({
      id, status: "pass", findings: [],
      evidence: [{ url: "https://example.org/grammar", accessedAt: "2026-11-30", supports: "The reviewed grammar claim" }]
    })),
    blockingIssues: [], unresolvedQuestions: [], conciseReviewerSummary: "All criteria were reviewed."
  };
}

test("accepts a complete review bound to the exact proposal", () => {
  const result = validateCurriculumReview({ review: makeReview(), proposal });
  assert.equal(result.status, "passed");
  assert.equal(result.gate, "ready_for_deterministic_validation");
  assert.equal(result.certification, "not_certified");
});
test("rejects a review for a different proposal hash", () => {
  const review = makeReview(); review.proposalSha256 = "0".repeat(64); review.overallStatus = "human_review_required";
  const result = validateCurriculumReview({ review, proposal });
  assert.equal(result.status, "failed");
  assert.ok(result.issues.some(item => item.code === "PROPOSAL_HASH_MISMATCH"));
  assert.equal(result.gate, "human_review_required");
});
test("requires every review criterion exactly once", () => {
  const review = makeReview(); review.criteria.pop(); review.overallStatus = "human_review_required";
  const result = validateCurriculumReview({ review, proposal });
  assert.ok(result.issues.some(item => item.code === "CRITERION_MISSING"));
});
test("rejects pass claims without evidence and malformed evidence", () => {
  const review = makeReview(); review.criteria[0].evidence = []; review.criteria[1].evidence[0].url = "javascript:alert(1)";
  review.overallStatus = "human_review_required";
  const result = validateCurriculumReview({ review, proposal });
  assert.ok(result.issues.some(item => item.code === "PASS_WITHOUT_EVIDENCE"));
  assert.ok(result.issues.some(item => item.code === "EVIDENCE_ITEM_INVALID"));
});
test("routes revision findings to revision_required", () => {
  const review = makeReview(); review.criteria[0].status = "needs_revision";
  review.criteria[0].findings = [{ severity: "error", path: "unit.vocab[0]", explanation: "Wrong form", suggestedFix: "Check the form" }];
  review.overallStatus = "revision_required";
  const result = validateCurriculumReview({ review, proposal });
  assert.equal(result.gate, "revision_required");
  assert.equal(result.status, "failed");
});
test("keeps unverified criteria and warning findings out of the ready gate", () => {
  const review = makeReview(); review.criteria[0].status = "unverified"; review.criteria[0].evidence = [];
  review.criteria[1].findings = [{ severity: "warning", path: "unit.lessons[0]", explanation: "Register uncertain", suggestedFix: "Ask a qualified reviewer" }];
  review.overallStatus = "human_review_required";
  const result = validateCurriculumReview({ review, proposal });
  assert.equal(result.gate, "human_review_required");
  assert.equal(result.status, "failed");
});
test("does not mutate the review or proposal", () => {
  const review = makeReview(); const beforeReview = JSON.stringify(review); const beforeProposal = JSON.stringify(proposal);
  validateCurriculumReview({ review, proposal });
  assert.equal(JSON.stringify(review), beforeReview);
  assert.equal(JSON.stringify(proposal), beforeProposal);
});
