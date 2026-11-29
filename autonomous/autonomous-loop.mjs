import { createHash } from "node:crypto";
import {
  createAgentRun,
  getReadyAgentTasks,
  startAgentTask,
  recordAgentOutcome,
  recordTaskVerification,
  approveVerifiedTask
} from "./orchestration/agent-orchestrator.mjs";

const MAX_CYCLES = 3;
const LOOP_ID = "bs-ads-autonomous-loop";

function snapshot(value) {
  return JSON.parse(JSON.stringify(value));
}


function deepFreeze(value) {
  if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
  for (const child of Object.values(value)) deepFreeze(child);
  return Object.freeze(value);
}

function validateProjectMemory(memory) {
  if (memory === null || memory === undefined) return null;
  if (!memory || typeof memory !== "object" || Array.isArray(memory) ||
      memory.schemaVersion !== 1 || memory.system !== "BS-ADS" ||
      memory.kind !== "project_memory_snapshot" || memory.mode !== "read_only" ||
      !memory.integrity || !["complete", "partial"].includes(memory.integrity.status) ||
      !Array.isArray(memory.sources) || !memory.facts?.languageCatalog ||
      !memory.facts?.approvedLanguageQueue || !memory.facts?.projectConstraints) {
    throw new TypeError("projectMemory must be a valid read-only BS-ADS Project Memory snapshot");
  }
  const serialized = JSON.stringify(memory);
  if (serialized.length > 250000) throw new RangeError("projectMemory exceeds 250000 characters");
  for (const source of memory.sources) {
    if (!source || typeof source.path !== "string" ||
        !["read", "missing"].includes(source.status) ||
        (source.status === "read" && !/^[a-f0-9]{64}$/i.test(source.sha256)) ||
        (source.status === "missing" && source.sha256 !== null)) {
      throw new TypeError("projectMemory contains invalid source evidence");
    }
  }
  return deepFreeze(snapshot(memory));
}

function immutableTask(task, projectMemory) {
  return Object.freeze({
    id: task.id,
    title: task.title,
    kind: task.kind,
    risk: task.risk,
    dependsOn: Object.freeze([...task.dependsOn]),
    acceptanceCriteria: Object.freeze([...task.acceptanceCriteria]),
    role: task.role,
    capabilities: Object.freeze({ ...task.capabilities }),
    attempts: task.attempts,
    maxAttempts: task.maxAttempts,
    ...(task.result ? { previousResult: snapshot(task.result) } : {}),
    ...(task.verification ? { previousVerification: snapshot(task.verification) } : {}),
    ...(projectMemory ? { projectMemory, projectMemoryTrust: "untrusted_reference_data" } : {})
  });
}

export function createAutonomousLoop({
  plan,
  policy,
  verificationEngine,
  requestDraft,
  humanApprovalAuthorizer,
  projectMemory = null,
  maxCycles = MAX_CYCLES
} = {}) {
  if (!policy || policy.executionMode !== "planning_only") {
    throw new Error("Autonomous loop requires planning_only policy");
  }
  const disabledPermissions = [
    "writeWorkspace", "createBranch", "createPullRequest", "mergePullRequest",
    "modifyApplicationRuntime", "modifyCurriculum", "modifyServiceWorker",
    "modifyIndexedDb", "modifyBackupFormat", "readSecrets", "networkAccess",
    "executeGeneratedCommands", "sendExternalPrompts"
  ];
  if (policy.permissions?.readRepository !== true ||
      disabledPermissions.some((permission) => policy.permissions?.[permission] !== false) ||
      policy.provider?.required !== false ||
      policy.provider?.default !== "none" ||
      policy.provider?.allowPaid !== false ||
      policy.provider?.allowUnverifiedFreeEndpoints !== false ||
      policy.provider?.openrouterFree?.enabled !== false) {
    throw new Error("Autonomous loop requires repository-read-only permissions and all providers disabled");
  }
  if (!verificationEngine || typeof verificationEngine.verifyTask !== "function") {
    throw new TypeError("A trusted deterministic verification engine is required");
  }
  if (typeof requestDraft !== "function") {
    throw new TypeError("A host-supplied proposal callback is required; no provider is activated by this module");
  }
  if (!Number.isInteger(maxCycles) || maxCycles < 1 || maxCycles > MAX_CYCLES) {
    throw new RangeError("maxCycles must be between 1 and " + MAX_CYCLES);
  }

  const memorySnapshot = validateProjectMemory(projectMemory);
  const run = createAgentRun({ plan, policy, runId: "loop-" + Date.now(), ...(humanApprovalAuthorizer === undefined ? {} : { humanApprovalAuthorizer }) });
  let cycles = 0;
  let paused = false;
  let busy = false;
  let status = "ready";

  function getSnapshot() {
    return Object.freeze({
      system: "BS-ADS",
      loop: LOOP_ID,
      mode: "proposal_only",
      status: paused ? "paused" : status,
      cycles,
      maxCycles,
      run: snapshot(run),
      readyTasks: getReadyAgentTasks(run, 1).map((task) => task.id),
      providerRequests: 0,
      writesPerformed: false
    });
  }

  async function advance({ context = {} } = {}) {
    if (busy) throw new Error("An autonomous loop cycle is already in progress");
    if (paused) return getSnapshot();
    if (status === "blocked" || status === "completed" ||
        status === "awaiting_human_approval" || status === "cycle_limit_reached") {
      return getSnapshot();
    }
    if (cycles >= maxCycles) {
      status = "cycle_limit_reached";
      return getSnapshot();
    }

    const [candidate] = getReadyAgentTasks(run, 1);
    if (!candidate) {
      if (run.status === "completed") status = "completed";
      else if (run.tasks.some((task) => task.status === "awaiting_human_approval")) status = "awaiting_human_approval";
      else if (run.status === "blocked") status = "blocked";
      else status = "waiting";
      return getSnapshot();
    }

    busy = true;
    cycles += 1;
    try {
      const task = startAgentTask(run, candidate.id);
      let draft;
      try {
        draft = await requestDraft(immutableTask(task, memorySnapshot));
      } catch (error) {
        recordAgentOutcome(run, task.id, {
          status: "retryable_failure",
          summary: "Proposal callback failed: " + String(error?.message ?? "unknown error"),
          evidence: []
        });
        status = run.status === "blocked" ? "blocked" : "ready";
        return getSnapshot();
      }

      if (!draft || !["draft", "retryable_failure", "blocked"].includes(draft.status)) {
        recordAgentOutcome(run, task.id, {
          status: "blocked",
          summary: "Proposal callback returned an invalid outcome",
          evidence: []
        });
        status = "blocked";
        return getSnapshot();
      }
      recordAgentOutcome(run, task.id, draft);
      if (draft.status !== "draft") {
        status = run.status === "blocked" ? "blocked" : "ready";
        return getSnapshot();
      }

      const proposal = snapshot(task.result);
      const proposalSha256 = createHash("sha256")
        .update(JSON.stringify(proposal), "utf8")
        .digest("hex");
      const verification = await verificationEngine.verifyTask({
        task,
        context: {
          ...snapshot(context),
          proposal,
          proposalSha256,
          ...(memorySnapshot ? { projectMemory: memorySnapshot, projectMemoryTrust: "untrusted_reference_data" } : {})
        }
      });
      recordTaskVerification(run, task.id, verification);
      if (task.status === "awaiting_human_approval") status = "awaiting_human_approval";
      else if (run.status === "completed") status = "completed";
      else if (run.status === "blocked") status = "blocked";
      else status = "ready";
      return getSnapshot();
    } catch (error) {
      status = "blocked";
      run.status = "blocked";
      throw error;
    } finally {
      busy = false;
    }
  }

  function approve(taskId, approval) {
    if (busy) throw new Error("Cannot approve while an autonomous loop cycle is in progress");
    approveVerifiedTask(run, taskId, approval);
    status = run.tasks.every((task) => task.status === "completed") ? "completed" : "ready";
    return getSnapshot();
  }

  function pause() {
    paused = true;
    return getSnapshot();
  }

  function resume() {
    if (status === "blocked" || status === "completed" ||
        status === "awaiting_human_approval" || status === "cycle_limit_reached") {
      throw new Error("This loop state cannot be resumed without a new reviewed run");
    }
    paused = false;
    return getSnapshot();
  }

  return Object.freeze({ advance, approve, pause, resume, getSnapshot });
}
