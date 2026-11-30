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
 * Performs a conservative, offline audit of declared vocabulary evidence.
 * It can expose metadata gaps and obvious same-host independence claims, but
 * cannot fetch sources, establish ownership, prove independence, or certify
 * linguistic accuracy or license rights.
 */
export function auditVocabularyResearchEvidence(verification, { requiredClaims = [] } = {}) {
  const sources = Array.isArray(verification?.sources) ? verification.sources : [];
  const records = sources.filter(isRecord);
  const findings = [];
  const addFinding = (severity, code, sourceIndexes, message) => {
    findings.push({ severity, code, sourceIndexes, message });
  };
  const validClaims = (Array.isArray(requiredClaims) ? requiredClaims : []).filter(claim => CLAIMS.has(claim));
  const coveredClaims = new Set(records.flatMap(source =>
    Array.isArray(source.supports) ? source.supports.filter(claim => CLAIMS.has(claim)) : []
  ));
  for (const claim of validClaims) {
    if (!coveredClaims.has(claim)) {
      addFinding("warning", "VOCAB_EVIDENCE_CLAIM_NOT_COVERED", [],
        "No hay una fuente declarada que respalde la afirmación requerida: " + claim + ".");
    }
  }
  const secondary = records.map((source, index) => ({ source, index }))
    .filter(({ source }) => source.kind === "secondary" && source.independent === true);
  const hostGroups = new Map();
  for (const item of secondary) {
    if (!validHttpUrl(item.source.url)) continue;
    try {
      const host = new URL(item.source.url).hostname.toLowerCase();
      const group = hostGroups.get(host) ?? [];
      group.push(item);
      hostGroups.set(host, group);
    } catch { /* Invalid URLs are reported by the structural contract. */ }
  }
  for (const [host, group] of hostGroups) {
    if (group.length > 1) {
      addFinding("warning", "VOCAB_SOURCE_INDEPENDENCE_UNPROVEN", group.map(item => item.index),
        "Varias fuentes declaradas independientes comparten el mismo host (" + host + "). Esto no demuestra dependencia, pero exige revisar propietario, autoría y procedencia común.");
    }
  }
  const uniqueLocators = new Set(records.map(source => {
    if (validHttpUrl(source.url)) {
      const url = new URL(source.url);
      return url.origin.toLowerCase() + url.pathname.replace(/\/+$/, "") + url.search + url.hash;
    }
    return nonEmpty(source.reference) ? source.reference.trim().normalize("NFC").toLowerCase() : null;
  }).filter(Boolean));
    return {
    schemaVersion: 1,
    status: "human_review_required",
    authority: "offline_metadata_audit",
    sourceCount: records.length,
    distinctLocatorCount: uniqueLocators.size,
    declaredIndependentSecondaryCount: secondary.length,
    coveredClaims: [...coveredClaims].sort(),
    missingRequiredClaims: validClaims.filter(claim => !coveredClaims.has(claim)),
    independence: "not_provable_offline",
    linguisticAccuracy: "not_checked",
    licenseRights: "declared_metadata_only",
    networkRequests: 0,
    findings
  };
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
  const evidenceAudit = auditVocabularyResearchEvidence(verification);
  for (const finding of evidenceAudit.findings) {
    add(issues, finding.severity, finding.code,
      basePath + ".sources", finding.message);
  }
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
      add(issues, "error", "VOCAB_SOURCE_OPEN_LICENSE_UNSPECIFIED", at + ".license",
        "Una licencia marcada como open debe identificar el nombre o la URL de la licencia; si no se puede identificar, usa unknown.");
    }
  });

  return issues;
}
