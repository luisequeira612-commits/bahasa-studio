import { validateCurriculumReviewBatch } from "./curriculum-review-batch-validator.mjs";
import { validateCurriculumBatch } from "./curriculum-batch-validator.mjs";

const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);

/**
 * Runs deterministic curriculum validation only after every proposal-bound
 * editorial review in the batch passes. Inputs are never mutated.
 */
export function validateReviewedCurriculumBatch({ batch, reviews } = {}) {
  const reviewValidation = validateCurriculumReviewBatch({ batch, reviews });
  const proposalCount = Array.isArray(batch?.proposals) ? batch.proposals.length : 0;
  if (reviewValidation.status !== "passed" ||
      reviewValidation.gate !== "ready_for_deterministic_validation") {
    return Object.freeze({
      schemaVersion: 1,
      kind: "bs_ads_reviewed_curriculum_batch_validation",
      status: "blocked",
      gate: "editorial_review_blocked",
      subject: reviewValidation.subject,
      summary: {
        proposalCount,
        editorialReviewsPassed: reviewValidation.summary?.passed ?? 0,
        deterministicErrors: 0,
        deterministicWarnings: 0
      },
      reviewValidation,
      deterministicValidation: null,
      certification: "not_certified",
      limitations: [
        "Deterministic curriculum validation is not executed unless every editorial review passes and matches its exact proposal hash.",
        "Passing hashes and structural checks cannot prove reviewer independence, linguistic correctness, naturalness, CEFR suitability, source truth or license rights."
      ]
    });
  }

  const deterministicValidation = validateCurriculumBatch(batch);
  const errors = deterministicValidation.summary?.errors ?? 1;
  const warnings = deterministicValidation.summary?.warnings ?? 0;
  const passed = errors === 0;
  return Object.freeze({
    schemaVersion: 1,
    kind: "bs_ads_reviewed_curriculum_batch_validation",
    status: passed ? "passed" : "needs_repair",
    gate: passed ? "deterministic_validation_passed" : "deterministic_repair_required",
    subject: reviewValidation.subject,
    summary: {
      proposalCount,
      editorialReviewsPassed: reviewValidation.summary.passed,
      deterministicErrors: errors,
      deterministicWarnings: warnings
    },
    reviewValidation,
    deterministicValidation,
    certification: "not_certified",
    limitations: [
      "This gate combines editorial review structure/hash matching with deterministic unit-contract and batch checks.",
      "It cannot prove reviewer independence, linguistic correctness, naturalness, CEFR suitability, source truth or license rights."
    ]
  });
}
