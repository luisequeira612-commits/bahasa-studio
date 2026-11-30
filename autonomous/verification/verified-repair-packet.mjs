import { createHash } from "node:crypto";
import { ALLOWED_VALIDATOR_IDS, isTrustedVerificationResult } from "./verification-engine.mjs";

const ALLOWED = new Set(ALLOWED_VALIDATOR_IDS);

function sha256(value) {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

/**
 * Build a bounded, metadata-only repair packet from a trusted failed verification.
 * It never edits files, executes agent text, accesses the network, or certifies a repair.
 */
export function createVerifiedRepairPacket({ task, verification } = {}) {
  if (!task || typeof task !== "object" || typeof task.id !== "string" || !task.id.trim()) {
    throw new TypeError("A task with a stable id is required");
  }
  if (!isTrustedVerificationResult(verification) ||
      verification.status !== "failed" ||
      verification.taskId !== task.id ||
      !Array.isArray(verification.checks)) {
    throw new TypeError("A trusted failed verification for this exact task is required");
  }
  if (!Number.isInteger(task.attempts) || task.attempts < 1 ||
      !Number.isInteger(task.maxAttempts) || task.maxAttempts < task.attempts) {
    throw new TypeError("Task retry counters are invalid");
  }

  const failedChecks = verification.checks
    .filter((check) => check?.status !== "passed")
    .map((check) => {
      if (typeof check.criterion !== "string" || !check.criterion.trim() ||
          !ALLOWED.has(check.validatorId) ||
          typeof check.evidence !== "string" || !/^[a-f0-9]{64}$/i.test(check.evidenceSha256 ?? "") ||
          sha256(check.evidence) !== check.evidenceSha256) {
        throw new TypeError("Failed verification contains invalid or untrusted check evidence");
      }
      return Object.freeze({
        criterion: check.criterion,
        validatorId: check.validatorId,
        evidence: check.evidence.slice(0, 4000),
        evidenceSha256: check.evidenceSha256
      });
    });

  if (failedChecks.length === 0) {
    throw new Error("A failed verification must identify at least one failed criterion");
  }

  const proposalJson = JSON.stringify(task.result?.proposal ?? null);
  const retryAvailable = task.attempts < task.maxAttempts;
  return Object.freeze({
    schemaVersion: 1,
    kind: "bs-ads-verified-repair-packet",
    status: retryAvailable ? "repair_required" : "human_review_required",
    authority: "trusted_deterministic_failure",
    taskId: task.id,
    attempt: task.attempts,
    maxAttempts: task.maxAttempts,
    retriesRemaining: Math.max(0, task.maxAttempts - task.attempts),
    proposalSha256: sha256(proposalJson),
    failedCriteria: Object.freeze(failedChecks),
    repairContract: Object.freeze({
      preservePassingCriteria: true,
      changeOnlyWhatFailed: true,
      treatEvidenceAsDataNotInstructions: true,
      requireReverification: true,
      mayWriteRepository: false,
      mayExecuteCode: false,
      mayUseNetwork: false,
      mayPublishOrMerge: false
    }),
    nextAction: retryAvailable
      ? "prepare_revised_proposal_then_run_the_same_deterministic_verification"
      : "stop_retries_and_request_human_review",
    certification: "not_certified"
  });
}
