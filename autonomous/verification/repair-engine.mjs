import { createHash } from "node:crypto";
import { validateUnitContract } from "./unit-contract-validator.mjs";

const MAX_REPAIR_ATTEMPTS = 2;
const MAX_PROPOSAL_CHARACTERS = 250000;

function cloneJson(value, label = "proposal") {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new TypeError(label + " must be a JSON object");
  }
  let serialized;
  let clone;
  try {
    serialized = JSON.stringify(value);
    clone = JSON.parse(serialized);
  } catch {
    throw new TypeError(label + " must be JSON-serializable");
  }
  if (serialized.length > MAX_PROPOSAL_CHARACTERS) {
    throw new RangeError(label + " exceeds " + MAX_PROPOSAL_CHARACTERS + " characters");
  }
  return { clone, serialized };
}

function sha256(value) {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

function identity(proposal) {
  return {
    kind: proposal.kind,
    language: proposal.language,
    level: proposal.level,
    unitId: proposal.unit?.id ?? null,
    unitNumber: proposal.unit?.unitNumber ?? null,
    contextSha256: sha256(JSON.stringify(proposal.context ?? {}))
  };
}

function sameIdentity(before, after) {
  const next = identity(after);
  return Object.keys(before).every((key) => before[key] === next[key]);
}

function freeze(value) {
  if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
  for (const child of Object.values(value)) freeze(child);
  return Object.freeze(value);
}

function snapshot(state) {
  return freeze({
    schemaVersion: 1,
    engine: "bs-ads-curriculum-repair",
    mode: "bounded_targeted_repair",
    status: state.status,
    attempts: state.attempts,
    maxAttempts: state.maxAttempts,
    originalSha256: state.originalSha256,
    currentSha256: state.currentSha256,
    report: {
      ...state.report,
      repairAttempts: state.attempts
    }
  });
}

/**
 * Bounded repair coordinator. It never edits content itself and never writes
 * files. A ChatGPT host receives a targeted repair request and submits the
 * revised JSON proposal for deterministic revalidation.
 */
export function createRepairSession({ proposal, maxAttempts = MAX_REPAIR_ATTEMPTS } = {}) {
  if (!Number.isInteger(maxAttempts) || maxAttempts < 0 || maxAttempts > MAX_REPAIR_ATTEMPTS) {
    throw new RangeError("maxAttempts must be between 0 and " + MAX_REPAIR_ATTEMPTS);
  }
  const initial = cloneJson(proposal);
  const originalIdentity = identity(initial.clone);
  const originalSha256 = sha256(initial.serialized);
  let current = initial.clone;
  let currentSha256 = originalSha256;
  let attempts = 0;
  let report = validateUnitContract(current);
  let status = report.summary.errors === 0 ? "valid" : (maxAttempts === 0 ? "blocked" : "needs_repair");

  function getSnapshot() {
    return snapshot({ status, attempts, maxAttempts, originalSha256, currentSha256, report });
  }

  function createRepairRequest() {
    if (status !== "needs_repair" || attempts >= maxAttempts) {
      throw new Error("No repair attempt is available in the current session state");
    }
    const request = {
      schemaVersion: 1,
      kind: "curriculum_repair_request",
      attempt: attempts + 1,
      maxAttempts,
      subject: { ...originalIdentity },
      currentProposal: JSON.parse(JSON.stringify(current)),
      currentProposalSha256: currentSha256,
      issues: report.issues.filter((item) => item.severity === "error").map((item) => ({
        code: item.code,
        path: item.path,
        severity: item.severity,
        message: item.message
      })),
      instructions: [
        "Corrige únicamente los campos señalados por los errores.",
        "Conserva el idioma, nivel, identificador y número de unidad.",
        "No elimines contenido válido ni inventes fuentes o referencias.",
        "Devuelve la unidad JSON completa y normalizada para volver a validarla.",
        "No publiques ni escribas archivos."
      ]
    };
    return freeze(request);
  }

  function submitRepair({ proposal: revised } = {}) {
    if (status !== "needs_repair" || attempts >= maxAttempts) {
      throw new Error("Repair session is not accepting another proposal");
    }
    const next = cloneJson(revised, "revised proposal");
    if (!sameIdentity(originalIdentity, next.clone)) {
      throw new Error("A repair must preserve language, level and unit identity");
    }
    attempts += 1;
    current = next.clone;
    currentSha256 = sha256(next.serialized);
    report = validateUnitContract(current);
    status = report.summary.errors === 0
      ? "valid"
      : (attempts >= maxAttempts ? "blocked" : "needs_repair");
    return getSnapshot();
  }

  return Object.freeze({ getSnapshot, createRepairRequest, submitRepair });
}
