const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);
const nonEmpty = value => typeof value === "string" && value.trim().length > 0;
const LICENSE_STATUSES = new Set(["open", "permission_required", "unknown", "not_applicable"]);
const REDISTRIBUTION = new Set(["allowed", "restricted", "prohibited", "unknown"]);
const APPROVAL = new Set(["pending_review", "research_only", "approved_for_ingestion", "blocked"]);
const ISO_DATE = /^\\d{4}-\\d{2}-\\d{2}$/;

function isRealIsoDate(value) {
  if (typeof value !== "string" || !ISO_DATE.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day;
}

function isHttpUrl(value) {
  if (!nonEmpty(value)) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

/**
 * Validates a dataset-level source registry. It never fetches resources and
 * never grants permission: approval and ingestion remain explicit human gates.
 */
export function validateLinguisticSourceRegistry(registry) {
  const issues = [];
  const add = (code, path, message) => issues.push({ code, path, message });

  if (!isRecord(registry)) {
    add("SOURCE_REGISTRY_INVALID", "$", "El registro debe ser un objeto JSON.");
    return issues;
  }
  if (registry.schemaVersion !== 1) {
    add("SOURCE_REGISTRY_SCHEMA_UNSUPPORTED", "schemaVersion", "schemaVersion debe ser 1.");
  }
  if (!Array.isArray(registry.sources)) {
    add("SOURCE_REGISTRY_SOURCES_REQUIRED", "sources", "sources debe ser una lista.");
    return issues;
  }

  const ids = new Set();
  registry.sources.forEach((source, index) => {
    const at = "sources[" + index + "]";
    if (!isRecord(source)) {
      add("SOURCE_RECORD_INVALID", at, "Cada fuente debe ser un objeto.");
      return;
    }

    if (!nonEmpty(source.sourceId)) {
      add("SOURCE_ID_REQUIRED", at + ".sourceId", "sourceId es obligatorio.");
    } else if (ids.has(source.sourceId)) {
      add("SOURCE_ID_DUPLICATE", at + ".sourceId", "sourceId debe ser único.");
    } else {
      ids.add(source.sourceId);
    }

    for (const field of ["provider", "dataset", "resourceType", "accessMethod"]) {
      if (!nonEmpty(source[field])) add("SOURCE_FIELD_REQUIRED", at + "." + field, field + " es obligatorio.");
    }
    for (const field of ["homepageUrl", "resourceUrl"]) {
      if (source[field] !== undefined && source[field] !== null && !isHttpUrl(source[field])) {
        add("SOURCE_URL_INVALID", at + "." + field, field + " debe ser una URL HTTP(S) válida.");
      }
    }
    if (!Array.isArray(source.languages) || source.languages.length === 0 ||
        source.languages.some(language => typeof language !== "string" || !/^(?:[a-z]{2,3}|mul|und)(?:-[A-Za-z0-9]{2,8})*$/.test(language))) {
      add("SOURCE_LANGUAGES_INVALID", at + ".languages", "Declara al menos un código de idioma válido.");
    }
    if (!Array.isArray(source.variants) || source.variants.length === 0 ||
        source.variants.some(variant => !nonEmpty(variant))) {
      add("SOURCE_VARIANTS_REQUIRED", at + ".variants", "Declara variantes o el alcance lingüístico del recurso.");
    }
    if (!isRecord(source.license) || !LICENSE_STATUSES.has(source.license.status)) {
      add("SOURCE_LICENSE_STATUS_INVALID", at + ".license", "Declara un estado de licencia reconocido.");
    } else if (source.license.url !== undefined && source.license.url !== null && !isHttpUrl(source.license.url)) {
      add("SOURCE_LICENSE_URL_INVALID", at + ".license.url", "license.url debe ser HTTP(S).");
    } else if (source.license.status === "open" && !nonEmpty(source.license.name) && !isHttpUrl(source.license.url)) {
      add("SOURCE_OPEN_LICENSE_UNSPECIFIED", at + ".license", "Una licencia abierta debe identificar nombre o URL.");
    }
    if (!REDISTRIBUTION.has(source.redistribution)) {
      add("SOURCE_REDISTRIBUTION_INVALID", at + ".redistribution", "redistribution debe ser allowed, restricted, prohibited o unknown.");
    }
    if (!APPROVAL.has(source.approvalStatus)) {
      add("SOURCE_APPROVAL_INVALID", at + ".approvalStatus", "approvalStatus no está reconocido.");
    }
    if (typeof source.ingestionAllowed !== "boolean") {
      add("SOURCE_INGESTION_FLAG_REQUIRED", at + ".ingestionAllowed", "ingestionAllowed debe ser booleano.");
    }

    if (source.termsReviewedAt !== null && source.termsReviewedAt !== undefined &&
        !isRealIsoDate(source.termsReviewedAt)) {
      add("SOURCE_TERMS_REVIEW_DATE_INVALID", at + ".termsReviewedAt", "termsReviewedAt debe ser una fecha real YYYY-MM-DD.");
    }

    if (source.ingestionAllowed === true || source.approvalStatus === "approved_for_ingestion") {
      if (source.ingestionAllowed !== true || source.approvalStatus !== "approved_for_ingestion") {
        add("SOURCE_INGESTION_APPROVAL_MISMATCH", at, "La aprobación y el permiso de ingestión deben coincidir.");
      }
      if (source.license?.status !== "open" || !nonEmpty(source.license?.name) && !isHttpUrl(source.license?.url)) {
        add("SOURCE_INGESTION_LICENSE_UNVERIFIED", at + ".license", "La ingestión exige licencia abierta identificada.");
      }
      if (source.redistribution !== "allowed") {
        add("SOURCE_INGESTION_REDISTRIBUTION_NOT_ALLOWED", at + ".redistribution", "La ingestión exige redistribución autorizada.");
      }
      if (!isRealIsoDate(source.termsReviewedAt) || !nonEmpty(source.reviewedBy)) {
        add("SOURCE_INGESTION_REVIEW_INCOMPLETE", at, "La aprobación exige fecha de revisión y responsable humano.");
      }
      if (!nonEmpty(source.version) && !isRealIsoDate(source.retrievedAt)) {
        add("SOURCE_INGESTION_VERSION_MISSING", at, "La ingestión exige versión o fecha real de recuperación.");
      }
      if (!nonEmpty(source.attribution)) {
        add("SOURCE_INGESTION_ATTRIBUTION_MISSING", at + ".attribution", "La ingestión exige instrucciones de atribución.");
      }
    } else if (source.ingestionAllowed === true) {
      add("SOURCE_INGESTION_NOT_APPROVED", at + ".ingestionAllowed", "No se puede activar ingestión sin aprobación explícita.");
    }
  });

  return issues;
}
