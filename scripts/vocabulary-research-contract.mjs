import { validateVerificationContract } from "./verification-contract.mjs";

const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);
const nonEmpty = value => typeof value === "string" && value.trim().length > 0;
const CLAIMS = new Set([
  "form", "meaning", "usage", "register", "frequency",
  "grammar", "regional_variant", "pronunciation", "spelling"
]);
const LICENSE_STATUSES = new Set(["open", "permission_required", "unknown", "not_applicable"]);
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function isRealIsoDate(value) {
  if (typeof value !== "string" || !ISO_DATE.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day;
}

function add(issues, severity, code, path, message) {
  issues.push({ severity, code, path, message });
}

function validHttpUrl(value) {
  if (!nonEmpty(value)) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

/**
 * Validates research provenance for a newly authored vocabulary entry.
 * This checks declared evidence metadata; it does not fetch URLs or certify
 * that sources are independent, accurate, licensed, or linguistically sound.
 */
export function validateVocabularyResearchEvidence(verification, basePath = "verification", options = {}) {
  const issues = options.includeVerificationContract === false
    ? []
    : validateVerificationContract(verification, basePath);
  if (!isRecord(verification)) return issues;

  const status = verification.status;
  const sources = Array.isArray(verification.sources) ? verification.sources : [];
  if (status === "cross_checked") {
    const independentSecondarySources = sources.filter(source =>
      isRecord(source) && source.kind === "secondary" && source.independent === true
    );
    if (independentSecondarySources.length < 2) {
      add(issues, "error", "VOCAB_CROSS_CHECK_SOURCES_INSUFFICIENT", basePath + ".sources",
        "cross_checked requiere al menos dos fuentes secundarias declaradas como independientes.");
    }
  }
  if (status === "not_checked") {
    add(issues, "warning", "VOCAB_RESEARCH_PENDING", basePath,
      "La entrada todavía no tiene verificación lingüística externa; no debe presentarse como investigada o aprobada.");
  }

  sources.forEach((source, index) => {
    if (!isRecord(source)) return; // Legacy references remain readable.
    const at = basePath + ".sources[" + index + "]";
    const strict = status === "cross_checked" || status === "verified_primary";
    if (!strict && source.accessedAt === undefined && source.supports === undefined && source.license === undefined) return;

    if (!validHttpUrl(source.url) && !nonEmpty(source.reference)) {
      add(issues, strict ? "error" : "warning", "VOCAB_SOURCE_LOCATOR_INVALID", at,
        "Cada fuente nueva debe conservar una URL HTTP(S) o una referencia bibliográfica precisa.");
    }
    if (source.url !== undefined && !validHttpUrl(source.url)) {
      add(issues, strict ? "error" : "warning", "VOCAB_SOURCE_URL_INVALID", at + ".url",
        "La URL de la fuente debe usar HTTP o HTTPS y ser válida.");
    }
    if (!isRealIsoDate(source.accessedAt)) {
      add(issues, strict ? "error" : "warning", "VOCAB_SOURCE_ACCESS_DATE_REQUIRED", at + ".accessedAt",
        "Registra la fecha real de consulta en formato YYYY-MM-DD.");
    }
    if (!Array.isArray(source.supports) || source.supports.length === 0 ||
        source.supports.some(claim => typeof claim !== "string" || !CLAIMS.has(claim))) {
      add(issues, strict ? "error" : "warning", "VOCAB_SOURCE_SCOPE_REQUIRED", at + ".supports",
        "Declara qué respalda la fuente: form, meaning, usage, register, frequency, grammar, regional_variant, pronunciation o spelling.");
    }
    if (!isRecord(source.license) || !LICENSE_STATUSES.has(source.license.status)) {
      add(issues, strict ? "error" : "warning", "VOCAB_SOURCE_LICENSE_REQUIRED", at + ".license",
        "Registra el estado de licencia: open, permission_required, unknown o not_applicable.");
    } else if (source.license.url !== undefined && !validHttpUrl(source.license.url)) {
      add(issues, strict ? "error" : "warning", "VOCAB_SOURCE_LICENSE_URL_INVALID", at + ".license.url",
        "La URL de la licencia debe ser HTTP(S).");
    } else if (source.license.status === "open" && !nonEmpty(source.license.name) && !validHttpUrl(source.license.url)) {
      add(issues, strict ? "error" : "warning", "VOCAB_SOURCE_OPEN_LICENSE_UNSPECIFIED", at + ".license",
        "Una licencia abierta debe identificar el nombre o la URL de la licencia.");
    }
  });

  return issues;
}
