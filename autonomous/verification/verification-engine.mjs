import { createRepositoryValidators } from "./repository-validators.mjs";

import { createHash } from "node:crypto";

export const VERIFICATION_ENGINE_ID = "bs-ads-verification-engine";
export const ALLOWED_VALIDATOR_IDS = Object.freeze([
  "curriculum-structure",
  "unit-contract",
  "repository-tests",
  "typecheck",
  "offline-quality"
]);

const ALLOWED = new Set(ALLOWED_VALIDATOR_IDS);
const VALID_RISKS = new Set(["low", "medium", "high", "critical"]);
const TRUSTED_RESULTS = new WeakSet();

function deepFreeze(value) {
  if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
  for (const child of Object.values(value)) deepFreeze(child);
  return Object.freeze(value);
}

export function isTrustedVerificationResult(value) {
  return Boolean(value && typeof value === "object" && TRUSTED_RESULTS.has(value));
}

function requireText(value, label, max = 2000) {
  if (typeof value !== "string" || !value.trim() || value.length > max) {
    throw new TypeError(label + " must be a non-empty string of at most " + max + " characters");
  }
  return value.trim();
}

function sha256(value) {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

function safeSnapshot(value) {
  return JSON.parse(JSON.stringify(value));
}

export function createVerificationEngine({ validators, clock = () => new Date() } = {}) {
  if (!validators || typeof validators !== "object" || Array.isArray(validators)) {
    throw new TypeError("A trusted local validator registry is required");
  }
  const registry = new Map();
  for (const [id, run] of Object.entries(validators)) {
    if (!ALLOWED.has(id)) throw new Error("Validator is not allowlisted: " + id);
    if (typeof run !== "function") throw new TypeError("Validator must be a function: " + id);
    registry.set(id, run);
  }

  return Object.freeze({
    async verifyTask({ task, context = {} } = {}) {
      if (!task || typeof task !== "object") throw new TypeError("A task is required");
      if (!Array.isArray(task.acceptanceCriteria) || task.acceptanceCriteria.length < 1) {
        throw new TypeError("Task acceptance criteria are required");
      }
      if (!Array.isArray(task.verificationPlan) || task.verificationPlan.length !== task.acceptanceCriteria.length) {
        throw new Error("Every acceptance criterion needs exactly one verification plan entry");
      }
      const risk = task.risk ?? "medium";
      if (!VALID_RISKS.has(risk)) throw new TypeError("Invalid task risk");
      const criteria = new Set(task.acceptanceCriteria);
      const seen = new Set();
      const checks = [];

      for (const item of task.verificationPlan) {
        if (!item || !criteria.has(item.criterion) || seen.has(item.criterion)) {
          throw new Error("Verification plan contains an unknown or duplicate criterion");
        }
        seen.add(item.criterion);
        if (!ALLOWED.has(item.validatorId)) throw new Error("Validator is not allowlisted: " + item.validatorId);
        const validator = registry.get(item.validatorId);
        if (!validator) {
          checks.push({
            criterion: item.criterion, validatorId: item.validatorId,
            status: "failed", evidence: "Validator is not registered in this run",
            evidenceSha256: sha256("Validator is not registered in this run")
          });
          continue;
        }
        const validatorContext = safeSnapshot(context);
        const expectedSubjectSha256 = typeof validatorContext.proposalSha256 === "string"
          ? validatorContext.proposalSha256 : null;
        if (expectedSubjectSha256 !== null && !/^[a-f0-9]{64}$/i.test(expectedSubjectSha256)) {
          throw new TypeError("context.proposalSha256 must be a SHA-256 digest");
        }
        let result;
        try {
          result = await validator(Object.freeze({
            task: safeSnapshot(task),
            context: validatorContext
          }));
        } catch (error) {
          result = { passed: false, evidence: "Validator error: " + String(error?.message ?? "unknown error") };
        }
        const subjectBound = expectedSubjectSha256 === null ||
          result?.subjectSha256 === expectedSubjectSha256;
        const passed = result?.passed === true && subjectBound &&
          typeof result.evidence === "string" && result.evidence.trim().length > 0;
        const evidence = typeof result?.evidence === "string" && result.evidence.trim()
          ? result.evidence.trim().slice(0, 4000)
          : "Validator returned no usable evidence";
        checks.push({
          criterion: item.criterion,
          validatorId: item.validatorId,
          status: passed ? "passed" : "failed",
          evidence,
          evidenceSha256: sha256(evidence),
          ...(expectedSubjectSha256 === null ? {} : {
            subjectSha256: typeof result?.subjectSha256 === "string" ? result.subjectSha256 : null
          })
        });
      }

      const allPassed = checks.length === task.acceptanceCriteria.length &&
        task.acceptanceCriteria.every((criterion) => checks.some((check) => check.criterion === criterion && check.status === "passed"));
      const humanApprovalRequired = risk !== "low";
      const verification = {
        schemaVersion: 1,
        engine: VERIFICATION_ENGINE_ID,
        authority: "deterministic",
        status: allPassed ? "passed" : "failed",
        generatedAt: clock().toISOString(),
        taskId: requireText(task.id, "task.id", 120),
        ...(typeof context.proposalSha256 === "string" ? { subjectSha256: context.proposalSha256 } : {}),
        risk,
        checks,
        summary: { total: checks.length, passed: checks.filter((check) => check.status === "passed").length, failed: checks.filter((check) => check.status !== "passed").length },
        humanApprovalRequired,
        completionEligible: allPassed && !humanApprovalRequired
      };
      deepFreeze(verification);
      TRUSTED_RESULTS.add(verification);
      return verification;
    }
  });
}

export function createDefaultVerificationEngine({ root, clock } = {}) {
  return createVerificationEngine({
    validators: createRepositoryValidators({ root }),
    ...(clock ? { clock } : {})
  });
}
