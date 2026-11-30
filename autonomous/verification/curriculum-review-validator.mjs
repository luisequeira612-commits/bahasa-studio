import { createHash } from "node:crypto";
import { AGENT_CURRICULUM_REVIEW_CRITERIA } from "../curriculum/agent-curriculum-workflow.mjs";

const EXPECTED = new Set(AGENT_CURRICULUM_REVIEW_CRITERIA);
const STATUSES = new Set(["pass", "needs_revision", "unverified"]);
const SEVERITIES = new Set(["error", "warning", "note"]);

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function nonEmpty(value) {
  return typeof value === "string" && value.trim().length > 0;
}
function sha256(value) {
  return createHash("sha256").update(value, "utf8").digest("hex");
}
function validDate(value) {
  if (!nonEmpty(value) || !/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z)?$/.test(value)) return false;
  const parsed = new Date(value.length === 10 ? value + "T00:00:00Z" : value);
  if (Number.isNaN(parsed.getTime())) return false;
  return value.length === 10
    ? parsed.toISOString().slice(0, 10) === value
    : parsed.toISOString().replace(/\.000Z$/, "Z") === value.replace(/\.0+Z$/, "Z");
}
function add(issues, code, path, message) {
  issues.push({ code, path, message });
}

/**
 * Checks the review contract and binds it to the exact proposal snapshot.
 * It cannot prove reviewer independence or the truth of linguistic claims.
 */
export function validateCurriculumReview({ review, proposal } = {}) {
  const issues = [];
  if (!isRecord(proposal) || proposal.kind !== "curriculum_unit" || !isRecord(proposal.unit)) {
    throw new TypeError("A curriculum_unit proposal with a unit object is required");
  }
  if (!isRecord(review)) throw new TypeError("A review object is required");

  const proposalSha256 = sha256(JSON.stringify(proposal));
  if (review.kind !== "bs_ads_curriculum_review") add(issues, "REVIEW_KIND_INVALID", "kind", "kind must be bs_ads_curriculum_review.");
  if (review.proposalSha256 !== proposalSha256) add(issues, "PROPOSAL_HASH_MISMATCH", "proposalSha256", "The review is not bound to the exact supplied proposal.");
  if (review.unitId !== proposal.unit.id) add(issues, "UNIT_ID_MISMATCH", "unitId", "Review unitId does not match the proposal.");
  if (review.language !== proposal.language) add(issues, "LANGUAGE_MISMATCH", "language", "Review language does not match the proposal.");
  if (review.level !== proposal.level) add(issues, "LEVEL_MISMATCH", "level", "Review level does not match the proposal.");

  const criteria = Array.isArray(review.criteria) ? review.criteria : [];
  if (!Array.isArray(review.criteria)) add(issues, "CRITERIA_INVALID", "criteria", "criteria must be an array.");
  const seen = new Set();
  const normalized = [];
  for (const [index, criterion] of criteria.entries()) {
    const path = "criteria[" + index + "]";
    if (!isRecord(criterion) || !nonEmpty(criterion.id) || !EXPECTED.has(criterion.id)) {
      add(issues, "CRITERION_INVALID", path, "Each criterion must use one of the required criterion IDs.");
      continue;
    }
    if (seen.has(criterion.id)) add(issues, "CRITERION_DUPLICATE", path + ".id", "A required criterion may appear only once.");
    seen.add(criterion.id);
    if (!STATUSES.has(criterion.status)) add(issues, "CRITERION_STATUS_INVALID", path + ".status", "status must be pass, needs_revision or unverified.");
    const findings = Array.isArray(criterion.findings) ? criterion.findings : null;
    const evidence = Array.isArray(criterion.evidence) ? criterion.evidence : null;
    if (!findings) add(issues, "FINDINGS_INVALID", path + ".findings", "findings must be an array.");
    if (!evidence) add(issues, "EVIDENCE_INVALID", path + ".evidence", "evidence must be an array.");
    if (criterion.status === "pass" && evidence?.length === 0) {
      add(issues, "PASS_WITHOUT_EVIDENCE", path + ".evidence", "A pass requires at least one recorded evidence item.");
    }
    for (const [evidenceIndex, item] of (evidence ?? []).entries()) {
      const evidencePath = path + ".evidence[" + evidenceIndex + "]";
      let url;
      try { url = new URL(item?.url); } catch { url = null; }
      if (!isRecord(item) || !url || !["http:", "https:"].includes(url.protocol) ||
          !validDate(item.accessedAt) || !nonEmpty(item.supports)) {
        add(issues, "EVIDENCE_ITEM_INVALID", evidencePath, "Evidence needs an exact HTTP(S) URL, a real ISO access date and the claim it supports.");
      }
    }
    for (const [findingIndex, finding] of (findings ?? []).entries()) {
      const findingPath = path + ".findings[" + findingIndex + "]";
      if (!isRecord(finding) || !SEVERITIES.has(finding.severity) ||
          !nonEmpty(finding.path) || !nonEmpty(finding.explanation) || !nonEmpty(finding.suggestedFix)) {
        add(issues, "FINDING_ITEM_INVALID", findingPath, "Each finding needs severity, path, explanation and suggestedFix.");
      }
    }
    normalized.push({ id: criterion.id, status: criterion.status, findings: findings ?? [], evidence: evidence ?? [] });
  }
  for (const id of EXPECTED) {
    if (!seen.has(id)) add(issues, "CRITERION_MISSING", "criteria", "Missing required criterion: " + id);
  }
  if (criteria.length !== EXPECTED.size) add(issues, "CRITERION_COUNT_INVALID", "criteria", "Exactly " + EXPECTED.size + " required criteria must be supplied.");

  for (const key of ["blockingIssues", "unresolvedQuestions"]) {
    if (!Array.isArray(review[key]) || review[key].some(item => !nonEmpty(item))) {
      add(issues, "REVIEW_LIST_INVALID", key, key + " must be an array of non-empty strings.");
    }
  }
  if (!nonEmpty(review.conciseReviewerSummary)) add(issues, "SUMMARY_MISSING", "conciseReviewerSummary", "A concise reviewer summary is required.");

  const findings = normalized.flatMap(item => item.findings);
  const hasErrors = findings.some(item => item?.severity === "error");
  const hasWarnings = findings.some(item => item?.severity === "warning");
  const hasNotes = findings.some(item => item?.severity === "note");
  const hasRevision = normalized.some(item => item.status === "needs_revision");
  const hasUnverified = normalized.some(item => item.status === "unverified");
  const blockers = Array.isArray(review.blockingIssues) ? review.blockingIssues.length > 0 : true;
  const questions = Array.isArray(review.unresolvedQuestions) ? review.unresolvedQuestions.length > 0 : true;
  const structuralFailure = issues.length > 0;

  let expectedOverallStatus = "ready_for_deterministic_validation";
  if (hasRevision || hasErrors) expectedOverallStatus = "revision_required";
  else if (hasUnverified || hasWarnings || hasNotes || blockers || questions || structuralFailure) expectedOverallStatus = "human_review_required";
  if (!["ready_for_deterministic_validation", "revision_required", "human_review_required"].includes(review.overallStatus)) {
    add(issues, "OVERALL_STATUS_INVALID", "overallStatus", "overallStatus is not an allowed review state.");
  } else if (review.overallStatus !== expectedOverallStatus) {
    add(issues, "OVERALL_STATUS_INCONSISTENT", "overallStatus", "overallStatus does not match the review findings and evidence state.");
  }

  const passed = issues.length === 0 && expectedOverallStatus === "ready_for_deterministic_validation";
  const result = {
    schemaVersion: 1,
    kind: "bs_ads_curriculum_review_validation",
    status: passed ? "passed" : "failed",
    gate: passed ? "ready_for_deterministic_validation" :
      (expectedOverallStatus === "revision_required" ? "revision_required" : "human_review_required"),
    proposalSha256,
    issueCount: issues.length,
    issues,
    certification: "not_certified",
    limitations: [
      "This validator checks structure and binds the review to the supplied proposal hash.",
      "It cannot prove reviewer independence, linguistic correctness, CEFR suitability, citation accuracy or license rights."
    ]
  };
  for (const issue of result.issues) Object.freeze(issue);
  Object.freeze(result.issues);
  Object.freeze(result.limitations);
  return Object.freeze(result);
}
