import { createHash } from "node:crypto";
import { validateReviewedCurriculumBatch } from "../verification/reviewed-curriculum-batch-validator.mjs";

const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);
const sha256 = value => createHash("sha256").update(value, "utf8").digest("hex");

function blocked(assemblyReport, issues) {
  return {
    schemaVersion: 1,
    kind: "bs_ads_curriculum_handoff_package",
    status: "blocked",
    gate: "human_integration_handoff_blocked",
    issues,
    candidate: null,
    gateReport: assemblyReport,
    certification: "not_certified",
    humanApprovalRequired: true,
    mergeAllowed: false,
    publicationAllowed: false
  };
}

/**
 * Creates a read-only, human-review handoff from a fully passed reviewed-batch report.
 * It never writes language curriculum files or authorizes merge/publication.
 */
export function buildCurriculumHumanIntegrationHandoff({ assemblyReport } = {}) {
  if (!isRecord(assemblyReport) ||
      assemblyReport.kind !== "bs_ads_reviewed_curriculum_batch_assembly") {
    throw new TypeError("A bs_ads_reviewed_curriculum_batch_assembly report is required");
  }
  const gateIssues = [];
  if (assemblyReport.status !== "passed" ||
      assemblyReport.gate !== "deterministic_validation_passed" ||
      assemblyReport.assembly?.status !== "passed") {
    gateIssues.push({
      code: "REVIEWED_BATCH_GATE_NOT_PASSED",
      message: "The reviewed batch must pass assembly, editorial review and deterministic validation."
    });
  }
  const input = assemblyReport.reviewedInput;
  const batch = input?.batch;
  const reviews = input?.reviews;
  const deterministic = assemblyReport.deterministicValidation;
  if (!isRecord(batch) || batch.kind !== "bs_ads_curriculum_batch" ||
      !Array.isArray(batch.proposals) || batch.proposals.length < 1 ||
      batch.proposals.length > 20 || !Array.isArray(reviews) ||
      reviews.length !== batch.proposals.length) {
    gateIssues.push({
      code: "REVIEWED_INPUT_INVALID",
      message: "The report must contain the complete ordered batch and exactly one review per proposal."
    });
  }
  if (!isRecord(deterministic) || deterministic.status !== "valid" ||
      deterministic.summary?.errors !== 0 ||
      assemblyReport.reviewValidation?.status !== "passed") {
    gateIssues.push({
      code: "QUALITY_REPORT_NOT_VALID",
      message: "Both editorial and deterministic reports must pass with zero deterministic errors."
    });
  }
  if (gateIssues.length > 0) return blocked(assemblyReport, gateIssues);

  const orderedIds = batch.proposals.map(proposal => proposal?.unit?.id ?? null);
  if (!Array.isArray(assemblyReport.assembly?.orderedUnitIds) ||
      JSON.stringify(assemblyReport.assembly.orderedUnitIds) !== JSON.stringify(orderedIds)) {
    return blocked(assemblyReport, [{
      code: "ASSEMBLY_ORDER_MISMATCH",
      message: "Assembly report order does not match the embedded batch proposal order."
    }]);
  }
  const revalidation = validateReviewedCurriculumBatch({ batch, reviews });
  if (revalidation.status !== "passed" ||
      revalidation.gate !== "deterministic_validation_passed" ||
      revalidation.deterministicValidation?.status !== "valid" ||
      revalidation.deterministicValidation.summary?.errors !== 0) {
    const detailedIssues = (revalidation.reviewValidation?.unitReports ?? [])
      .flatMap(report => (report.issues ?? []).map(item => ({
        code: item.code,
        unitId: report.unitId,
        message: item.message ?? item.code
      })));
    return blocked(assemblyReport, [{
      code: "HANDOFF_REVALIDATION_FAILED",
      message: "Re-running the editorial and deterministic gates did not pass."
    }, ...detailedIssues]);
  }
  const validatedReview = revalidation.reviewValidation;
  const validatedDeterministic = revalidation.deterministicValidation;
  const unitReports = Array.isArray(validatedDeterministic.unitReports) ? validatedDeterministic.unitReports : [];
  if (unitReports.length !== batch.proposals.length) {
    return blocked(assemblyReport, [{
      code: "DETERMINISTIC_UNIT_REPORT_COUNT_MISMATCH",
      message: "The deterministic report must contain one unit report per proposal."
    }]);
  }
  const manifestUnits = [];
  const files = [];
  const seenIds = new Set();
  const seenNumbers = new Set();
  for (let index = 0; index < batch.proposals.length; index += 1) {
    const proposal = batch.proposals[index];
    const review = reviews[index];
    const unit = proposal?.unit;
    const unitReport = unitReports[index];
    const reviewReport = validatedReview.unitReports?.[index];
    if (!isRecord(proposal) || proposal.kind !== "curriculum_unit" ||
        !isRecord(unit) || !Number.isInteger(unit.unitNumber) ||
        typeof unit.id !== "string" || !unit.id.trim() ||
        !isRecord(review) || review.unitId !== unit.id ||
        review.language !== proposal.language || review.level !== proposal.level ||
        !isRecord(unitReport) || unitReport.status !== "valid" ||
        unitReport.summary?.errors !== 0 ||
        !isRecord(reviewReport) || reviewReport.status !== "passed") {
      gateIssues.push({
        code: "UNIT_HANDOFF_GATE_MISMATCH",
        unitId: unit?.id ?? null,
        index,
        message: "Proposal, review and both gate reports must match in exact batch order."
      });
      continue;
    }
    if (seenIds.has(unit.id) || seenNumbers.has(unit.unitNumber)) {
      gateIssues.push({
        code: "UNIT_HANDOFF_IDENTITY_DUPLICATE",
        unitId: unit.id,
        index,
        message: "Unit IDs and numbers must be unique in the handoff package."
      });
      continue;
    }
    seenIds.add(unit.id);
    seenNumbers.add(unit.unitNumber);
    const proposalJson = JSON.stringify(proposal);
    const proposalSha256 = sha256(proposalJson);
    if (review.proposalSha256 !== proposalSha256 ||
        reviewReport.proposalSha256 !== proposalSha256) {
      gateIssues.push({
        code: "UNIT_PROPOSAL_HASH_MISMATCH",
        unitId: unit.id,
        index,
        message: "Review hash does not match the exact serialized proposal."
      });
      continue;
    }
    const fileName = "unit-" + String(unit.unitNumber).padStart(3, "0") + ".json";
    const reviewSha256 = sha256(JSON.stringify(review));
    manifestUnits.push({
      order: index + 1,
      unitNumber: unit.unitNumber,
      unitId: unit.id,
      title: unit.title,
      fileName,
      proposalSha256,
      reviewSha256,
      reviewStatus: review.overallStatus,
      deterministicStatus: unitReport.status,
      deterministicErrors: unitReport.summary.errors,
      deterministicWarnings: unitReport.summary.warnings
    });
    files.push({
      fileName,
      unitNumber: unit.unitNumber,
      content: JSON.stringify(proposal, null, 2) + "\n"
    });
  }
  if (gateIssues.length > 0 || manifestUnits.length !== batch.proposals.length) {
    return blocked(assemblyReport, gateIssues.length ? gateIssues : [{
      code: "UNIT_HANDOFF_COUNT_MISMATCH",
      message: "The number of handoff units does not match the validated batch."
    }]);
  }

  const manifest = {
    schemaVersion: 1,
    kind: "bs_ads_curriculum_handoff_manifest",
    status: "ready_for_human_integration_review",
    scope: { language: batch.language, level: batch.level },
    summary: {
      unitCount: manifestUnits.length,
      deterministicErrors: validatedDeterministic.summary.errors,
      deterministicWarnings: validatedDeterministic.summary.warnings
    },
    batchSha256: sha256(JSON.stringify(batch)),
    units: manifestUnits,
    certification: "not_certified",
    humanApprovalRequired: true,
    mergeAllowed: false,
    publicationAllowed: false,
    limitations: [
      "This package is a review handoff only; it does not modify curriculum source files.",
      "Passing automated gates does not certify linguistic correctness, CEFR suitability, reviewer independence, source truth or license rights.",
      "A human must review the manifest, unit JSON files, warnings, provenance and licensing before any separate repository change."
    ]
  };
  const readme = [
    "BS-ADS — PAQUETE DE INTEGRACIÓN CURRICULAR PARA REVISIÓN HUMANA",
    "",
    "Este paquete contiene propuestas que superaron el ensamblaje, la revisión editorial y la validación estructural determinista.",
    "NO es una publicación ni una aprobación automática.",
    "",
    "ANTES DE CUALQUIER CAMBIO AL CURSO:",
    "1. Revisa manifest.json y gate-report.json.",
    "2. Revisa cada archivo unit-NNN.json y sus fuentes/licencias.",
    "3. Resuelve todas las advertencias y dudas editoriales.",
    "4. Comprueba manualmente idioma, variante, MCER, naturalidad y adecuación pedagógica.",
    "5. Solo después prepara una PR manual con los cambios aprobados.",
    "",
    "No se han escrito archivos curriculares, creado commits ni publicado nada.",
    "Certificación: not_certified.",
    "Unidades: " + manifestUnits.length,
    "Advertencias deterministas: " + validatedDeterministic.summary.warnings
  ].join("\n") + "\n";
  files.unshift({ fileName: "README.txt", unitNumber: null, content: readme });
  files.unshift({ fileName: "manifest.json", unitNumber: null, content: JSON.stringify(manifest, null, 2) + "\n" });
  files.unshift({ fileName: "gate-report.json", unitNumber: null, content: JSON.stringify({ assemblyReport, revalidation }, null, 2) + "\n" });

  return {
    schemaVersion: 1,
    kind: "bs_ads_curriculum_handoff_package",
    status: "ready_for_human_integration_review",
    gate: "human_integration_review_required",
    manifest,
    files,
    gateReportSummary: {
      editorialStatus: validatedReview.status,
      deterministicStatus: validatedDeterministic.status,
      deterministicErrors: validatedDeterministic.summary.errors,
      deterministicWarnings: validatedDeterministic.summary.warnings
    },
    certification: "not_certified",
    humanApprovalRequired: true,
    mergeAllowed: false,
    publicationAllowed: false
  };
}
