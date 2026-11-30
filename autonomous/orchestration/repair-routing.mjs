const ALLOWED_ROLES = new Set(["coordinator", "researcher", "implementer", "verifier"]);
const ALLOWED_VALIDATORS = new Set([
  "curriculum-structure",
  "unit-contract",
  "repository-tests",
  "typecheck",
  "offline-quality"
]);

function specialistFor(validatorId, taskKind) {
  if (!ALLOWED_VALIDATORS.has(validatorId)) {
    throw new TypeError("Repair packet contains an unsupported validator: " + validatorId);
  }
  const kind = String(taskKind ?? "").toLowerCase();
  if (validatorId === "offline-quality" && /research|audit|analysis|compliance/.test(kind)) {
    return "researcher";
  }
  // Content/contract failures and failed tests or type checks need a proposal author
  // to make the bounded correction; an independent verifier checks it afterward.
  return "implementer";
}

/**
 * Route a trusted orchestrator-owned repair packet to the narrowest repair specialist.
 * This only selects a proposal role; all agent capabilities remain read-only.
 */
export function routeVerifiedRepair({ task, packet } = {}) {
  if (!task || typeof task.id !== "string" || !task.id.trim() ||
      !packet || packet.kind !== "bs-ads-verified-repair-packet" ||
      packet.authority !== "trusted_deterministic_failure" ||
      packet.taskId !== task.id ||
      !["repair_required", "human_review_required"].includes(packet.status) ||
      !Array.isArray(packet.failedCriteria) || packet.failedCriteria.length < 1) {
    throw new TypeError("A valid repair packet for the exact task is required");
  }

  const specialists = [];
  for (const failed of packet.failedCriteria) {
    const role = specialistFor(failed?.validatorId, task.kind);
    if (!specialists.includes(role)) specialists.push(role);
  }
  const counts = specialists.map((role) => ({
    role,
    count: packet.failedCriteria.filter((failed) => specialistFor(failed.validatorId, task.kind) === role).length
  }));
  // Stable tie-break: first specialist encountered in the packet.
  counts.sort((a, b) => b.count - a.count || specialists.indexOf(a.role) - specialists.indexOf(b.role));
  const recommendedRole = counts[0].role;
  return Object.freeze({
    recommendedRole,
    specialists: Object.freeze(specialists),
    verificationRole: "verifier",
    rationale: recommendedRole === "researcher"
      ? "The failed offline-quality check belongs to a research or audit task; revisit source coverage and evidence before revising the proposal."
      : "The failed deterministic contract, quality, test, or type check requires a bounded proposal correction; an independent verifier must re-run the checks."
  });
}
