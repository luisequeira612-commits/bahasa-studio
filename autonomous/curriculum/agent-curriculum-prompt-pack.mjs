function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function deepFreeze(value) {
  if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
  for (const child of Object.values(value)) deepFreeze(child);
  return Object.freeze(value);
}
/** Exports standalone text prompts for mobile copy/paste. */
export function buildAgentCurriculumPromptPack({ workflow } = {}) {
  if (!isRecord(workflow) || workflow.kind !== "bs_ads_curriculum_workflow" ||
      workflow.status !== "ready_for_agent_execution" || !isRecord(workflow.scope) ||
      !Array.isArray(workflow.tasks) || workflow.tasks.length < 1 ||
      workflow.tasks.length > 20 || workflow.scope.unitCount !== workflow.tasks.length) {
    throw new TypeError("A ready bs_ads_curriculum_workflow with 1-20 tasks is required");
  }
  const seen = new Set();
  const files = [];
  const lines = [
    "BS-ADS — PAQUETE DE PROMPTS CURRICULARES", "",
    "Idioma: " + workflow.scope.language,
    "Nivel: " + workflow.scope.level,
    "Unidades: " + workflow.tasks.length, "",
    "CÓMO USAR",
    "1. Abre el archivo -draft.txt de una unidad y envíalo al agente autor.",
    "2. Guarda la propuesta JSON completa que devuelva el autor.",
    "3. Abre el archivo -independent-review.txt de esa misma unidad.",
    "4. Sustituye {{CURRICULUM_UNIT_JSON}} por la propuesta JSON y envíala a un revisor distinto.",
    "5. No marques vocabulario como verificado por haber generado estos prompts.",
    "6. Conserva el orden y ejecuta los gates BS-ADS antes de incorporar unidades.", "",
    "ARCHIVOS POR UNIDAD"
  ];
  let previousUnitNumber = 0;
  for (const [index, task] of workflow.tasks.entries()) {
    if (!isRecord(task) || !Number.isInteger(task.unitNumber) || task.unitNumber < 1 ||
        task.unitNumber <= previousUnitNumber || typeof task.unitId !== "string" ||
        !task.unitId.trim() || typeof task.draftPrompt !== "string" ||
        !task.draftPrompt.trim() || typeof task.independentReviewPrompt !== "string" ||
        !task.independentReviewPrompt.trim()) {
      throw new TypeError("Workflow task " + index + " is incomplete or out of order");
    }
    if (seen.has(task.unitNumber)) throw new TypeError("Workflow unit numbers must be unique");
    seen.add(task.unitNumber);
    previousUnitNumber = task.unitNumber;
    const number = String(task.unitNumber).padStart(3, "0");
    const draftFile = "unit-" + number + "-draft.txt";
    const reviewFile = "unit-" + number + "-independent-review.txt";
    lines.push("- Unidad " + task.unitNumber + ": " + draftFile + " | " + reviewFile);
    files.push({
      fileName: draftFile, unitNumber: task.unitNumber, kind: "draft_prompt",
      content: task.draftPrompt.endsWith("\n") ? task.draftPrompt : task.draftPrompt + "\n"
    });
    files.push({
      fileName: reviewFile, unitNumber: task.unitNumber, kind: "independent_review_prompt",
      content: task.independentReviewPrompt.endsWith("\n")
        ? task.independentReviewPrompt : task.independentReviewPrompt + "\n"
    });
  }
  files.unshift({
    fileName: "README.txt", unitNumber: null, kind: "readme",
    content: lines.join("\n") + "\n"
  });
  return deepFreeze({
    schemaVersion: 1,
    kind: "bs_ads_curriculum_prompt_pack",
    status: "ready_for_mobile_copy",
    scope: { ...workflow.scope },
    summary: {
      unitCount: workflow.tasks.length,
      draftPromptCount: workflow.tasks.length,
      independentReviewPromptCount: workflow.tasks.length,
      fileCount: files.length
    },
    certification: "not_certified",
    files
  });
}
