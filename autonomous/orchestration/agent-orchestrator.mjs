import { createHash } from "node:crypto";
import { ALLOWED_VALIDATOR_IDS, VERIFICATION_ENGINE_ID, isTrustedVerificationResult } from "../verification/verification-engine.mjs";
import { createVerifiedRepairPacket } from "../verification/verified-repair-packet.mjs";
import { routeVerifiedRepair } from "./repair-routing.mjs";

const VALID_ROLES = new Set(["coordinator", "researcher", "implementer", "verifier"]);
const VALID_RISKS = new Set(["low", "medium", "high", "critical"]);
// Trusted composition-root callbacks are capabilities; task/agent data cannot create them.
const RUN_APPROVAL_AUTHORITIES = new WeakMap();

function requireText(value, label, max = 2000) {
  if (typeof value !== "string" || !value.trim() || value.length > max) {
    throw new TypeError(label + " must be a non-empty string of at most " + max + " characters");
  }
  return value.trim();
}

function roleFor(task) {
  const kind = String(task.kind ?? "").toLowerCase();
  if (/audit|research|investigat|analysis|read/.test(kind)) return "researcher";
  if (/test|verif|validat|review|quality/.test(kind)) return "verifier";
  if (/implement|code|fix|write|build/.test(kind)) return "implementer";
  return "coordinator";
}

function validateGraph(tasks) {
  if (!Array.isArray(tasks) || tasks.length < 1 || tasks.length > 12) {
    throw new RangeError("A run must contain between 1 and 12 tasks");
  }
  const byId = new Map();
  for (const task of tasks) {
    if (!task || typeof task.id !== "string" || !task.id.trim() || byId.has(task.id)) {
      throw new TypeError("Every task must have a unique non-empty id");
    }
    if (!VALID_RISKS.has(task.risk ?? "medium")) throw new TypeError("Invalid task risk: " + task.id);
    if (!Array.isArray(task.acceptanceCriteria) || task.acceptanceCriteria.length < 1) {
      throw new TypeError("Task needs acceptance criteria: " + task.id);
    }
    if (!Array.isArray(task.verificationPlan) ||
        task.verificationPlan.length !== task.acceptanceCriteria.length) {
      throw new TypeError("Task needs exactly one verification plan entry per acceptance criterion: " + task.id);
    }
    const mappedCriteria = new Set();
    for (const entry of task.verificationPlan) {
      if (!entry || !task.acceptanceCriteria.includes(entry.criterion) ||
          mappedCriteria.has(entry.criterion) || !ALLOWED_VALIDATOR_IDS.includes(entry.validatorId)) {
        throw new TypeError("Task has an invalid or duplicate verification plan entry: " + task.id);
      }
      mappedCriteria.add(entry.criterion);
    }
    byId.set(task.id, task);
  }
  for (const task of tasks) {
    for (const dependency of task.dependsOn ?? []) {
      if (!byId.has(dependency)) throw new Error("Unknown dependency " + dependency + " in " + task.id);
      if (dependency === task.id) throw new Error("Task cannot depend on itself: " + task.id);
    }
  }

  const visiting = new Set();
  const visited = new Set();
  function visit(id) {
    if (visiting.has(id)) throw new Error("Dependency cycle detected at " + id);
    if (visited.has(id)) return;
    visiting.add(id);
    for (const dependency of byId.get(id).dependsOn ?? []) visit(dependency);
    visiting.delete(id);
    visited.add(id);
  }
  for (const task of tasks) visit(task.id);
  return byId;
}

function orchestrationLimits(policy) {
  const limits = policy?.orchestration ?? {};
  const maxRetries = limits.maxRetriesPerTask ?? 2;
  const maxConcurrent = limits.maxConcurrentAgents ?? 1;
  if (!Number.isInteger(maxRetries) || maxRetries < 0 || maxRetries > 2) {
    throw new RangeError("maxRetriesPerTask must be between 0 and 2");
  }
  if (!Number.isInteger(maxConcurrent) || maxConcurrent !== 1) {
    throw new RangeError("This phase supports exactly one active agent at a time");
  }
  return { maxRetries, maxConcurrent };
}

export const AGENT_CAPABILITIES = Object.freeze({
  coordinator: Object.freeze({ canRead: true, canWrite: false, canExecute: false, canUseNetwork: false, canMerge: false }),
  researcher: Object.freeze({ canRead: true, canWrite: false, canExecute: false, canUseNetwork: false, canMerge: false }),
  implementer: Object.freeze({ canRead: true, canWrite: false, canExecute: false, canUseNetwork: false, canMerge: false }),
  verifier: Object.freeze({ canRead: true, canWrite: false, canExecute: false, canUseNetwork: false, canMerge: false })
});

export function createAgentRun({ plan, policy, runId, createdAt = new Date().toISOString(), humanApprovalAuthorizer } = {}) {
  requireText(runId, "runId", 100);
  if (!plan || plan.system !== "BS-ADS" || !Array.isArray(plan.tasks)) {
    throw new TypeError("A valid BS-ADS plan is required");
  }
  if (plan.executionMode !== "planning_only") {
    throw new Error("Orchestration currently accepts planning_only plans; provider dispatch is a separate opt-in");
  }
  if (Number.isNaN(Date.parse(createdAt))) throw new TypeError("createdAt must be a valid date");
  const { maxRetries, maxConcurrent } = orchestrationLimits(policy);
  const byId = validateGraph(plan.tasks);
  const tasks = plan.tasks.map((task, index) => {
    const role = roleFor(task);
    if (!VALID_ROLES.has(role)) throw new Error("Unsupported agent role");
    return {
      id: task.id,
      title: requireText(task.title, "task.title", 180),
      kind: task.kind ?? "implementation",
      risk: task.risk ?? "medium",
      dependsOn: [...(task.dependsOn ?? [])],
      acceptanceCriteria: [...task.acceptanceCriteria],
      verificationPlan: Array.isArray(task.verificationPlan) ? task.verificationPlan.map((item) => ({ ...item })) : [],
      role,
      capabilities: { ...AGENT_CAPABILITIES[role] },
      status: "queued",
      attempts: 0,
      maxAttempts: maxRetries + 1,
      order: index,
      result: null,
      verification: null
    };
  });
  for (const task of tasks) {
    for (const dependency of task.dependsOn) {
      if (!byId.has(dependency)) throw new Error("Unknown dependency " + dependency);
    }
  }
  const run = {
    schemaVersion: 1,
    system: "BS-ADS",
    runId,
    createdAt,
    status: "ready",
    mode: "proposal_only",
    objective: requireText(plan.objective, "plan.objective"),
    limits: { maxConcurrentAgents: maxConcurrent, maxRetriesPerTask: maxRetries },
    tasks
  };
  if (humanApprovalAuthorizer !== undefined) {
    if (typeof humanApprovalAuthorizer !== "function") {
      throw new TypeError("humanApprovalAuthorizer must be supplied by the trusted application host");
    }
    RUN_APPROVAL_AUTHORITIES.set(run, humanApprovalAuthorizer);
  }
  return run;
}

export function getReadyAgentTasks(run, limit = 1) {
  if (!run || !Array.isArray(run.tasks)) throw new TypeError("A valid agent run is required");
  if (!Number.isInteger(limit) || limit < 1 || limit > 12) throw new RangeError("limit must be between 1 and 12");
  const active = run.tasks.filter((task) => task.status === "running").length;
  const capacity = Math.max(0, run.limits.maxConcurrentAgents - active);
  if (!capacity || run.status === "blocked" || run.status === "completed") return [];
  return run.tasks
    .filter((task) => task.status === "queued" &&
      task.dependsOn.every((id) => run.tasks.find((candidate) => candidate.id === id)?.status === "completed"))
    .sort((a, b) => a.order - b.order)
    .slice(0, Math.min(limit, capacity))
    .map((task) => {
      const repairRouting = task.repairPacket
        ? routeVerifiedRepair({ task, packet: task.repairPacket }) : null;
      return {
        id: task.id,
        role: repairRouting?.recommendedRole ?? task.role,
        title: task.title,
        capabilities: { ...AGENT_CAPABILITIES[repairRouting?.recommendedRole ?? task.role] },
        repairContext: task.repairPacket ? {
          routing: repairRouting,
          packet: JSON.parse(JSON.stringify(task.repairPacket)),
          previousProposal: task.result?.proposal === undefined
            ? null : JSON.parse(JSON.stringify(task.result.proposal))
        } : null
      };
    });
}

export function startAgentTask(run, taskId) {
  const task = run?.tasks?.find((item) => item.id === taskId);
  if (!task) throw new Error("Unknown task: " + taskId);
  if (task.status !== "queued") throw new Error("Task is not queued: " + taskId);
  if (getReadyAgentTasks(run, 12).every((item) => item.id !== taskId)) {
    throw new Error("Task dependencies are incomplete or agent capacity is exhausted");
  }
  if (task.attempts >= task.maxAttempts) throw new Error("Task retry limit exhausted");
  task.attempts += 1;
  task.status = "running";
  run.status = "running";
  return task;
}

export function recordAgentOutcome(run, taskId, outcome) {
  const task = run?.tasks?.find((item) => item.id === taskId);
  if (!task || task.status !== "running") throw new Error("Task is not running: " + taskId);
  if (!outcome || !["draft", "retryable_failure", "blocked"].includes(outcome.status)) {
    throw new TypeError("Outcome status must be draft, retryable_failure or blocked");
  }
  const summary = requireText(outcome.summary, "outcome.summary", 4000);
  const evidence = Array.isArray(outcome.evidence) ? outcome.evidence.map((item) =>
    requireText(item, "evidence", 1000)) : [];
  if (outcome.status === "draft") {
    let proposal;
    if (outcome.proposal !== undefined) {
      if (!outcome.proposal || typeof outcome.proposal !== "object" || Array.isArray(outcome.proposal)) {
        throw new TypeError("outcome.proposal must be a JSON object");
      }
      let serialized;
      try {
        serialized = JSON.stringify(outcome.proposal);
        proposal = JSON.parse(serialized);
      } catch {
        throw new TypeError("outcome.proposal must be JSON-serializable");
      }
      if (serialized.length > 250000) {
        throw new RangeError("outcome.proposal exceeds 250000 characters");
      }
    }
    task.status = "awaiting_verification";
    task.result = {
      summary, evidence, trust: "unverified_agent_output",
      ...(proposal === undefined ? {} : { proposal })
    };
  } else if (outcome.status === "retryable_failure" && task.attempts < task.maxAttempts) {
    task.status = "queued";
    task.result = { summary, evidence, trust: "unverified_agent_output", retryScheduled: true };
  } else {
    task.status = "blocked";
    task.result = { summary, evidence, trust: "unverified_agent_output", retryScheduled: false };
  }
  run.status = run.tasks.some((item) => item.status === "blocked") ? "blocked" : "running";
  return task;
}

export function recordTaskVerification(run, taskId, verification) {
  const task = run?.tasks?.find((item) => item.id === taskId);
  if (!task || task.status !== "awaiting_verification") {
    throw new Error("Task is not awaiting verification: " + taskId);
  }
  if (!isTrustedVerificationResult(verification) || verification.engine !== VERIFICATION_ENGINE_ID ||
      verification.schemaVersion !== 1 || verification.authority !== "deterministic" ||
      verification.taskId !== task.id || verification.risk !== task.risk ||
      Number.isNaN(Date.parse(verification.generatedAt)) ||
      !["passed", "failed"].includes(verification.status) || !Array.isArray(verification.checks) ||
      verification.checks.length !== task.acceptanceCriteria.length) {
    throw new TypeError("Verification must be produced by the BS-ADS deterministic verification engine");
  }
  const checks = new Map(verification.checks.map((item) => [item.criterion, item]));
  const allowedValidators = new Set(ALLOWED_VALIDATOR_IDS);
  const expectedSubjectSha256 = verification.subjectSha256 === undefined
    ? null
    : createHash("sha256").update(JSON.stringify(task.result), "utf8").digest("hex");
  if (expectedSubjectSha256 !== null && verification.subjectSha256 !== expectedSubjectSha256) {
    throw new TypeError("Verification subject does not match the exact recorded agent proposal");
  }
  const allPassed = task.acceptanceCriteria.every((criterion) => {
    const check = checks.get(criterion);
    const actualHash = typeof check?.evidence === "string"
      ? createHash("sha256").update(check.evidence, "utf8").digest("hex") : "";
    return check?.status === "passed" &&
      allowedValidators.has(check.validatorId) &&
      typeof check.evidence === "string" && check.evidence.trim() &&
      check.evidenceSha256 === actualHash &&
      (expectedSubjectSha256 === null || check.subjectSha256 === expectedSubjectSha256);
  });
  const passed = allPassed && verification.status === "passed";
  task.verification = {
    schemaVersion: 1,
    engine: VERIFICATION_ENGINE_ID,
    authority: "deterministic",
    status: passed ? "passed" : "failed",
    generatedAt: verification.generatedAt,
    checks: verification.checks
  };
  if (!passed) {
    task.repairPacket = createVerifiedRepairPacket({ task, verification });
    task.status = task.attempts < task.maxAttempts ? "queued" : "blocked";
  } else {
    task.repairPacket = null;
  }
  if (passed && task.risk !== "low") {
    task.status = "awaiting_human_approval";
  } else if (passed) {
    task.status = "completed";
  }
  if (run.tasks.every((item) => item.status === "completed")) run.status = "completed";
  else if (run.tasks.some((item) => item.status === "blocked")) run.status = "blocked";
  else run.status = "running";
  return task;
}

export function approveVerifiedTask(run, taskId, approval) {
  const task = run?.tasks?.find((item) => item.id === taskId);
  if (!task || task.status !== "awaiting_human_approval" || task.verification?.status !== "passed") {
    throw new Error("Task is not awaiting human approval: " + taskId);
  }
  const authorize = RUN_APPROVAL_AUTHORITIES.get(run);
  if (typeof authorize !== "function") {
    throw new Error("Human approval is unavailable: no trusted host authorization capability was attached to this run");
  }
  if (!approval || approval.approved !== true ||
      typeof approval.rationale !== "string" || !approval.rationale.trim()) {
    throw new TypeError("Explicit human approval with a rationale is required");
  }
  const rationale = approval.rationale.trim().slice(0, 1000);
  const authorization = Object.freeze({
    taskId: task.id,
    runId: run.runId,
    risk: task.risk,
    verificationStatus: task.verification.status,
    rationale
  });
  if (authorize(authorization) !== true) {
    throw new Error("Trusted host did not authorize human approval");
  }
  task.humanApproval = {
    actor: "human",
    approved: true,
    rationale,
    approvedAt: new Date().toISOString()
  };
  task.status = "completed";
  if (run.tasks.every((item) => item.status === "completed")) run.status = "completed";
  else run.status = "running";
  return task;
}
