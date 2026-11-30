import { validateCurriculumReviewBatch } from "../verification/curriculum-review-batch-validator.mjs";
import { validateReviewedCurriculumBatch } from "../verification/reviewed-curriculum-batch-validator.mjs";
const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);
const issue = (code, fileName, unitId, message) => ({ code, fileName, unitId, message });

/** Pairs review JSON files by unitId, restores batch order, then runs existing gates. */
export function assembleReviewedCurriculumBatchFromReviewFiles({ batch, reviewFiles } = {}) {
  if (!isRecord(batch) || batch.kind !== "bs_ads_curriculum_batch" ||
      !Array.isArray(batch.proposals) || batch.proposals.length < 1 || batch.proposals.length > 20) {
    throw new TypeError("A bs_ads_curriculum_batch with 1-20 proposals is required");
  }
  if (!Array.isArray(reviewFiles) || reviewFiles.length > 20) {
    throw new TypeError("reviewFiles must be an array with no more than 20 JSON review files");
  }
  const proposalIds = new Set();
  for (const [index, proposal] of batch.proposals.entries()) {
    if (!isRecord(proposal) || proposal.kind !== "curriculum_unit" ||
        !isRecord(proposal.unit) || typeof proposal.unit.id !== "string" ||
        !proposal.unit.id.trim()) {
      throw new TypeError("Batch proposal " + index + " must be a curriculum_unit with a unit ID");
    }
    if (proposalIds.has(proposal.unit.id)) throw new TypeError("Batch proposals must have unique unit IDs");
    proposalIds.add(proposal.unit.id);
  }

  const assemblyIssues = [];
  const byUnitId = new Map();
  for (const [index, item] of reviewFiles.entries()) {
    const fileName = typeof item?.fileName === "string" ? item.fileName : "review-" + (index + 1);
    const review = item?.review;
    if (!isRecord(review)) {
      assemblyIssues.push(issue("REVIEW_FILE_INVALID", fileName, null, "Review file must contain one bs_ads_curriculum_review JSON object."));
      continue;
    }
    if (typeof review.unitId !== "string" || !review.unitId.trim()) {
      assemblyIssues.push(issue("REVIEW_UNIT_ID_MISSING", fileName, null, "Review JSON must identify its unit with unitId."));
      continue;
    }
    if (!proposalIds.has(review.unitId)) {
      assemblyIssues.push(issue("REVIEW_UNIT_UNKNOWN", fileName, review.unitId, "Review unitId does not exist in the supplied batch."));
      continue;
    }
    if (byUnitId.has(review.unitId)) {
      assemblyIssues.push(issue("REVIEW_UNIT_DUPLICATE", fileName, review.unitId, "More than one review file targets the same proposal."));
      byUnitId.delete(review.unitId);
      continue;
    }
    byUnitId.set(review.unitId, { fileName, review });
  }

  const orderedReviews = batch.proposals.map(proposal => {
    const match = byUnitId.get(proposal.unit.id);
    if (!match) {
      assemblyIssues.push(issue("REVIEW_FILE_MISSING", null, proposal.unit.id, "No unique review JSON file was supplied for this proposal."));
      return null;
    }
    return match.review;
  });
  if (reviewFiles.length !== batch.proposals.length) {
    assemblyIssues.push(issue("REVIEW_FILE_COUNT_MISMATCH", null, null, "The number of review files must equal the number of proposals."));
  }

  const reviewValidation = validateCurriculumReviewBatch({ batch, reviews: orderedReviews });
  const reviewedInput = { batch, reviews: orderedReviews };
  if (assemblyIssues.length > 0) {
    return {
      schemaVersion: 1,
      kind: "bs_ads_reviewed_curriculum_batch_assembly",
      status: "blocked",
      gate: "review_file_assembly_blocked",
      assembly: {
        status: "blocked",
        proposalCount: batch.proposals.length,
        reviewFileCount: reviewFiles.length,
        matchedReviewCount: byUnitId.size,
        orderedUnitIds: batch.proposals.map(proposal => proposal.unit.id)
      },
      assemblyIssues,
      reviewedInput,
      reviewValidation,
      deterministicValidation: null,
      certification: "not_certified",
      limitations: [
        "Review files are paired by unitId and placed in exact batch proposal order.",
        "No deterministic curriculum validation runs when review-file assembly is ambiguous or incomplete.",
        "Hashes bind reviews to serialized proposals but do not prove reviewer independence or linguistic truth."
      ]
    };
  }

  const validation = validateReviewedCurriculumBatch(reviewedInput);
  return {
    schemaVersion: 1,
    kind: "bs_ads_reviewed_curriculum_batch_assembly",
    status: validation.status,
    gate: validation.gate,
    assembly: {
      status: "passed",
      proposalCount: batch.proposals.length,
      reviewFileCount: reviewFiles.length,
      matchedReviewCount: byUnitId.size,
      orderedUnitIds: batch.proposals.map(proposal => proposal.unit.id)
    },
    assemblyIssues: [],
    reviewedInput,
    reviewValidation: validation.reviewValidation,
    deterministicValidation: validation.deterministicValidation,
    summary: validation.summary,
    certification: "not_certified",
    limitations: [
      "Review files are paired by unitId and placed in exact batch proposal order.",
      "The existing editorial gate prevents deterministic curriculum validation unless every review passes and matches the exact proposal hash.",
      "Passing hashes and structural checks do not prove reviewer independence, linguistic truth, CEFR suitability, source accuracy or license rights."
    ]
  };
}
