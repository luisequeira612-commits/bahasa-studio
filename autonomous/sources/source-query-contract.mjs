const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);
const nonEmpty = value => typeof value === "string" && value.trim().length > 0;
const ISO_DATE = /^\\d{4}-\\d{2}-\\d{2}$/;
const SUPPORTS = new Set([
  "form", "meaning", "usage", "register", "frequency", "grammar",
  "regional_variant", "pronunciation", "spelling"
]);

function isRealDate(value) {
  if (typeof value !== "string" || !ISO_DATE.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day;
}

function safeHttpUrl(value) {
  if (!nonEmpty(value)) return false;
  try {
    const url = new URL(value);
    return (url.protocol === "https:" || url.protocol === "http:") &&
      !url.username && !url.password;
  } catch {
    return false;
  }
}

/**
 * Builds a local, read-only research plan from the shared registry.
 * This function never performs network access or authorizes ingestion.
 */
export function planLinguisticSourceQuery({
  registry,
  language,
  resourceTypes = [],
  includeResearchOnly = true
}) {
  if (!isRecord(registry) || registry.schemaVersion !== 1 || !Array.isArray(registry.sources)) {
    throw new TypeError("A valid linguistic source registry is required");
  }
  if (!/^(?:[a-z]{2,3})(?:-[A-Za-z0-9]{2,8})*$/.test(language ?? "")) {
    throw new TypeError("A specific BCP-47-like language code is required");
  }
  if (!Array.isArray(resourceTypes) || resourceTypes.some(type => !nonEmpty(type))) {
    throw new TypeError("resourceTypes must be an array of non-empty strings");
  }

  const sources = registry.sources.filter(source => {
    if (!isRecord(source) || source.ingestionAllowed !== false) return false;
    if (source.approvalStatus === "blocked") return false;
    if (!includeResearchOnly && source.approvalStatus !== "pending_review") return false;
    if (!Array.isArray(source.languages) ||
        !(source.languages.includes(language) || source.languages.includes("mul"))) return false;
    if (resourceTypes.length && !resourceTypes.includes(source.resourceType)) return false;
    return safeHttpUrl(source.homepageUrl) && safeHttpUrl(source.resourceUrl);
  }).map(source => ({
    sourceId: source.sourceId,
    provider: source.provider,
    dataset: source.dataset,
    resourceType: source.resourceType,
    homepageUrl: source.homepageUrl,
    resourceUrl: source.resourceUrl,
    licenseStatus: source.license?.status ?? "unknown",
    approvalStatus: source.approvalStatus,
    networkAccess: false,
    ingestionAllowed: false
  }));

  return {
    schemaVersion: 1,
    mode: "local_research_plan",
    language,
    sources,
    networkRequests: 0,
    ingestionAuthorized: false
  };
}

/**
 * Converts a manually observed fact into a minimal traceable candidate.
 * No source text, dictionary definition, sentence, or audio is copied.
 */
export function createLinguisticCandidate({
  language,
  variant,
  lemma,
  gloss,
  sourceId,
  sourceUrl,
  accessedAt,
  supports
}) {
  if (!nonEmpty(language) || !nonEmpty(variant) || !nonEmpty(lemma) || !nonEmpty(gloss)) {
    throw new TypeError("language, variant, lemma and gloss are required");
  }
  if (!nonEmpty(sourceId) || !safeHttpUrl(sourceUrl) || !isRealDate(accessedAt)) {
    throw new TypeError("A source ID, safe source URL and real access date are required");
  }
  if (!Array.isArray(supports) || supports.length === 0 ||
      supports.some(item => !SUPPORTS.has(item)) || new Set(supports).size !== supports.length) {
    throw new TypeError("supports must contain unique recognized evidence categories");
  }
  return {
    schemaVersion: 1,
    status: "candidate_unverified",
    language,
    variant,
    lemma,
    gloss,
    evidence: [{ sourceId, sourceUrl, accessedAt, supports: [...supports] }],
    verification: "not_checked",
    ingestionAllowed: false,
    publicationAllowed: false
  };
}
