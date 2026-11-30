import { validateCurriculumBatch } from "./curriculum-batch-validator.mjs";
import { validateCurriculumReviewBatch } from "./curriculum-review-batch-validator.mjs";

/**
 * Runs deterministic curriculum validation only after every review in the batch
 * has passed and is bound to the exact proposal snapshot.
 */
export function validateReviewedCurriculumBatch({ batch, reviews } = {}) {
  const reviewValidation = validateCurriculumReviewBatch({ batch, reviews });
  if (reviewValidation.status !== "passed") {
    return Object.freeze({
      schemaVersion: 1,
      kind: "bs_ads_reviewed_curriculum_batch_validation",
      status: "blocked",
      gate: reviewValidation.gate,
      subject: reviewValidation.subject,
      reviewValidation,
      deterministicValidation: null,
      summary: {
        reviewPassed: reviewValidation.summary.passed,
        reviewFailed: reviewValidation.summary.failed,
        deterministicErrors: null,
        deterministicWarnings: null
      },
      certification: "not_certified",
      limitations: [
        "Deterministic curriculum validation is not run unless every editorial review passes for its exact proposal.",
        "Passing structural validation does not prove reviewer independence, linguistic correctness, naturalness, CEFR suitability, source truth or license rights."
      ]
    });
  }

  const deterministicValidation = validateCurriculumBatch(batch);
  const passed = deterministicValidation.summary.errors === 0;
  return Object.freeze({
    schemaVersion: 1,
    kind: "bs_ads_reviewed_curriculum_batch_validation",
    status: passed ? "passed" : "needs_repair",
    gate: passed ? "deterministic_validation_passed" : "deterministic_repair_required",
    subject: reviewValidation.subject,
    reviewValidation,
    deterministicValidation,
    summary: {
      reviewPassed: reviewValidation.summary.passed,
      reviewFailed: 0,
      deterministicErrors: deterministicValidation.summary.errors,
      deterministicWarnings: deterministicValidation.summary.warnings
    },
    certification: "not_certified",
    limitations: [
      "This report combines proposal-bound editorial review with deterministic structural validation only.",
      "It does not prove reviewer independence, linguistic correctness, naturalness, CEFR suitability, source truth or license rights."
    ]
  });
}
