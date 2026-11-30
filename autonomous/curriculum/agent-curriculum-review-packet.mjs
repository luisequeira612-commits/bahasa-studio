import { createHash } from "node:crypto";
function isRecord(value) { return value !== null && typeof value === "object" && !Array.isArray(value); }
function deepFreeze(value) {
  if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
  for (const child of Object.values(value)) deepFreeze(child);
  return Object.freeze(value);
}
function sha256(value) { return createHash("sha256").update(value, "utf8").digest("hex"); }

/** Binds review prompts to exact compact JSON proposals using the validator's SHA-256 method. */
export function buildAgentCurriculumReviewPacket({ workflow, batch } = {}) {
  if (!isRecord(workflow) || workflow.kind !== "bs_ads_curriculum_workflow" ||
      workflow.status !== "ready_for_agent_execution" || !isRecord(workflow.scope) ||
      !Array.isArray(workflow.tasks) || workflow.tasks.length < 1 ||
      workflow.tasks.length > 20 || workflow.scope.unitCount !== workflow.tasks.length) {
    throw new TypeError("A ready bs_ads_curriculum_workflow with 1-20 tasks is required");
  }
  if (!isRecord(batch) || batch.kind !== "bs_ads_curriculum_batch" ||
      !Array.isArray(batch.proposals) || batch.proposals.length !== workflow.tasks.length ||
      batch.language !== workflow.scope.language || batch.level !== workflow.scope.level) {
    throw new TypeError("A bs_ads_curriculum_batch matching the workflow scope and unit count is required");
  }
  const seenUnitIds = new Set();
  const seenUnitNumbers = new Set();
  let previousUnitNumber = 0;
  const tasks = workflow.tasks.map((task, index) => {
    const proposal = batch.proposals[index];
    if (!isRecord(task) || !isRecord(proposal) || proposal.kind !== "curriculum_unit" ||
        !isRecord(proposal.unit) || !Number.isInteger(task.unitNumber) ||
        task.unitNumber <= previousUnitNumber || typeof task.unitId !== "string" ||
        !task.unitId.trim() || typeof task.title !== "string" || !task.title.trim() ||
        task.unitNumber !== proposal.unit.unitNumber || task.unitId !== proposal.unit.id ||
        task.title !== proposal.unit.title ||
        proposal.language !== workflow.scope.language || proposal.level !== workflow.scope.level) {
      throw new TypeError("Proposal " + index + " does not match the ordered workflow unit identity and scope");
    }
    if (seenUnitIds.has(task.unitId) || seenUnitNumbers.has(task.unitNumber)) {
      throw new TypeError("Workflow unit IDs and numbers must be unique");
    }
    seenUnitIds.add(task.unitId);
    seenUnitNumbers.add(task.unitNumber);
    previousUnitNumber = task.unitNumber;
    if (typeof task.independentReviewPrompt !== "string" || !task.independentReviewPrompt.trim()) {
      throw new TypeError("Workflow task " + index + " has no independent-review prompt");
    }
    const hashMarker = "{{PROPOSAL_SHA256}}";
    const unitMarker = "{{CURRICULUM_UNIT_JSON}}";
    const hashMarkerCount = task.independentReviewPrompt.split(hashMarker).length - 1;
    const unitMarkerCount = task.independentReviewPrompt.split(unitMarker).length - 1;
    if (hashMarkerCount !== 2 || unitMarkerCount !== 1) {
      throw new TypeError("Workflow task " + index + " must contain two hash markers and one proposal marker");
    }
    const compactProposal = JSON.stringify(proposal);
    if (typeof compactProposal !== "string") throw new TypeError("Proposal " + index + " must be JSON-serializable");
    const proposalSha256 = sha256(compactProposal);
    const reviewPrompt = task.independentReviewPrompt
      .replaceAll(hashMarker, proposalSha256)
      .replace(unitMarker, JSON.stringify(proposal, null, 2));
    if (reviewPrompt.includes(hashMarker) || reviewPrompt.includes(unitMarker)) {
      throw new Error("Review prompt markers were not fully resolved");
    }
    return {
      order: index + 1, unitNumber: task.unitNumber, unitId: task.unitId,
      title: task.title, proposalSha256, reviewPrompt
    };
  });
  return deepFreeze({
    schemaVersion: 1,
    kind: "bs_ads_curriculum_review_packet",
    status: "ready_for_independent_review",
    scope: { ...workflow.scope },
    tasks,
    summary: { proposalCount: tasks.length, reviewPromptCount: tasks.length, hashesComputed: tasks.length },
    safety: { providerCalls: 0, networkRequests: 0, externalPromptTransmission: false, courseWrites: 0, publicationAllowed: false },
    certification: "not_certified",
    limitations: [
      "Hashes bind each review prompt to the exact compact JSON proposal supplied to this local builder.",
      "The hash does not prove authorship, reviewer independence, linguistic truth, CEFR suitability, source accuracy or license rights."
    ]
  });
}

/** Creates standalone TXT prompts for mobile use. */
export function buildAgentCurriculumReviewPromptPack({ packet } = {}) {
  if (!isRecord(packet) || packet.kind !== "bs_ads_curriculum_review_packet" ||
      packet.status !== "ready_for_independent_review" || !Array.isArray(packet.tasks) ||
      packet.tasks.length < 1 || packet.tasks.length > 20) {
    throw new TypeError("A ready bs_ads_curriculum_review_packet with 1-20 tasks is required");
  }
  const lines = [
    "BS-ADS — PROMPTS DE REVISIÓN EDITORIAL", "",
    "Idioma: " + packet.scope.language,
    "Nivel: " + packet.scope.level,
    "Unidades: " + packet.tasks.length, "",
    "Cada archivo contiene el hash SHA-256 ya ligado a la propuesta exacta.",
    "Envía cada prompt a un revisor distinto del autor.",
    "No cambies la propuesta después de generar el paquete; si cambia, vuelve a generarlo.",
    "No marques como pass aquello que no tenga evidencia; conserva las dudas como unverified.", "",
    "ARCHIVOS"
  ];
  let previousUnitNumber = 0;
  const seenUnitNumbers = new Set();
  const files = packet.tasks.map((task, index) => {
    if (!Number.isInteger(task.unitNumber) || task.unitNumber < 1 ||
        task.unitNumber <= previousUnitNumber ||
        typeof task.reviewPrompt !== "string" || !task.reviewPrompt.trim() ||
        !/^[a-f0-9]{64}$/.test(task.proposalSha256)) {
      throw new TypeError("Review packet task " + index + " is incomplete or out of order");
    }
    if (seenUnitNumbers.has(task.unitNumber)) throw new TypeError("Review packet unit numbers must be unique");
    seenUnitNumbers.add(task.unitNumber);
    previousUnitNumber = task.unitNumber;
    const fileName = "unit-" + String(task.unitNumber).padStart(3, "0") + "-independent-review.txt";
    lines.push("- Unidad " + task.unitNumber + ": " + fileName);
    return { fileName, unitNumber: task.unitNumber,
      content: task.reviewPrompt.endsWith("\n") ? task.reviewPrompt : task.reviewPrompt + "\n" };
  });
  files.unshift({ fileName: "README.txt", unitNumber: null, content: lines.join("\n") + "\n" });
  return deepFreeze({
    kind: "bs_ads_curriculum_review_prompt_pack",
    status: "ready_for_mobile_copy",
    summary: { unitCount: packet.tasks.length, fileCount: files.length },
    files
  });
}
