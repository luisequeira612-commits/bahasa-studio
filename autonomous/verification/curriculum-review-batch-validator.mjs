import { validateCurriculumReview } from "./curriculum-review-validator.mjs";

const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);
const issue = (code, path, message) => ({ code, path, message });

/**
 * Validates a set of proposal-bound reviews in the exact order of a curriculum batch.
 * This checks structure and identity only; it cannot establish reviewer independence
 * or the truth of linguistic, pedagogical, CEFR or licensing claims.
 */
export function validateCurriculumReviewBatch({ batch, reviews } = {}) {
  const issues = [];
  if (!isRecord(batch) || batch.kind !== "bs_ads_curriculum_batch" ||
      !Array.isArray(batch.proposals) || batch.proposals.length < 1 || batch.proposals.length > 20) {
    return report(null, [], [issue("BATCH_INVALID", "batch",
      "El lote debe contener entre 1 y 20 propuestas curriculum_unit.")]);
  }
  if (!Array.isArray(reviews) || reviews.length !== batch.proposals.length) {
    return report(batch, [], [issue("REVIEW_COUNT_MISMATCH", "reviews",
      "Debe existir exactamente una revisión por cada propuesta y en el mismo orden.")]);
  }

  const seenIds = new Map();
  const seenNumbers = new Map();
  for (const [index, proposal] of batch.proposals.entries()) {
    const path = "proposals[" + index + "]";
    if (!isRecord(proposal) || proposal.kind !== "curriculum_unit" || !isRecord(proposal.unit)) {
      issues.push(issue("PROPOSAL_INVALID", path, "Cada propuesta debe contener una unidad curriculum_unit."));
      continue;
    }
    if (proposal.language !== batch.language || proposal.level !== batch.level) {
      issues.push(issue("BATCH_SCOPE_MISMATCH", path,
        "La propuesta debe coincidir con el idioma y nivel declarados por el lote."));
    }
    const id = proposal.unit.id;
    const number = proposal.unit.unitNumber;
    if (typeof id === "string" && id.trim()) {
      if (seenIds.has(id)) issues.push(issue("UNIT_ID_DUPLICATE", path + ".unit.id",
        "El ID de unidad también aparece en proposals[" + seenIds.get(id) + "]."));
      else seenIds.set(id, index);
    } else issues.push(issue("UNIT_ID_MISSING", path + ".unit.id", "La unidad necesita un ID."));
    if (Number.isInteger(number)) {
      if (seenNumbers.has(number)) issues.push(issue("UNIT_NUMBER_DUPLICATE", path + ".unit.unitNumber",
        "El número de unidad también aparece en proposals[" + seenNumbers.get(number) + "]."));
      else seenNumbers.set(number, index);
    } else issues.push(issue("UNIT_NUMBER_INVALID", path + ".unit.unitNumber",
      "La unidad necesita un número entero."));
  }

  const unitReports = batch.proposals.map((proposal, index) => {
    try {
      const result = validateCurriculumReview({ proposal, review: reviews[index] });
      return {
        index,
        unitId: proposal?.unit?.id ?? null,
        proposalSha256: result.proposalSha256,
        status: result.status,
        gate: result.gate,
        issueCount: result.issueCount,
        issues: result.issues
      };
    } catch (error) {
      return {
        index,
        unitId: proposal?.unit?.id ?? null,
        proposalSha256: null,
        status: "failed",
        gate: "human_review_required",
        issueCount: 1,
        issues: [issue("REVIEW_INPUT_INVALID", "reviews[" + index + "]",
          String(error?.message ?? error))]
      };
    }
  });

  const passedCount = unitReports.filter(item => item.status === "passed").length;
  const revisionCount = unitReports.filter(item => item.gate === "revision_required").length;
  const failedCount = unitReports.length - passedCount;
  const gate = issues.length > 0 ? "human_review_required" :
    (revisionCount > 0 ? "revision_required" :
      (failedCount > 0 ? "human_review_required" : "ready_for_deterministic_validation"));
  const passed = issues.length === 0 && failedCount === 0;
  return Object.freeze({
    schemaVersion: 1,
    kind: "bs_ads_curriculum_review_batch_validation",
    status: passed ? "passed" : "failed",
    gate,
    subject: {
      language: typeof batch.language === "string" ? batch.language : null,
      level: typeof batch.level === "string" ? batch.level : null,
      proposalCount: batch.proposals.length
    },
    summary: {
      passed: passedCount,
      revisionRequired: revisionCount,
      humanReviewRequired: unitReports.filter(item => item.gate === "human_review_required").length,
      failed: failedCount,
      batchIssues: issues.length
    },
    issues,
    unitReports,
    certification: "not_certified",
    limitations: [
      "This gate validates proposal/review pairing, review structure and batch identity only.",
      "It cannot prove reviewer independence, linguistic correctness, naturalness, CEFR suitability, source truth or license rights."
    ]
  });
}

function report(batch, unitReports, issues) {
  return {
    schemaVersion: 1,
    kind: "bs_ads_curriculum_review_batch_validation",
    status: "failed",
    gate: "human_review_required",
    subject: {
      language: typeof batch?.language === "string" ? batch.language : null,
      level: typeof batch?.level === "string" ? batch.level : null,
      proposalCount: Array.isArray(batch?.proposals) ? batch.proposals.length : 0
    },
    summary: { passed: 0, revisionRequired: 0, humanReviewRequired: 0,
      failed: 0, batchIssues: issues.length },
    issues,
    unitReports,
    certification: "not_certified",
    limitations: [
      "This gate validates proposal/review pairing, review structure and batch identity only.",
      "It cannot prove reviewer independence, linguistic correctness, naturalness, CEFR suitability, source truth or license rights."
    ]
  };
}
