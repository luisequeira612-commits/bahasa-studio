import { buildAgentUnitBrief } from "./agent-unit-brief.mjs";

const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);
const nonEmpty = value => typeof value === "string" && value.trim().length > 0;
const CLAIMS = new Set(["form","meaning","usage","register","frequency","grammar","regional_variant","pronunciation","spelling"]);
const MAX_SERIALIZED_LENGTH = 250000;

function validHttpUrl(value) {
  if (!nonEmpty(value)) return false;
  try { const url = new URL(value); return ["http:","https:"].includes(url.protocol) && !url.username && !url.password; }
  catch { return false; }
}
function validDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y,m,d] = value.split("-").map(Number), date = new Date(Date.UTC(y,m-1,d));
  return date.getUTCFullYear()===y && date.getUTCMonth()===m-1 && date.getUTCDate()===d;
}
function validateResearchResult(result, researchBrief) {
  if (!isRecord(result) || result.kind !== "bs_ads_agent_unit_research_result" ||
      result.status !== "ready_for_unit_authoring" || !isRecord(result.unit) ||
      !isRecord(result.authoringContext) || !Array.isArray(result.vocabularyCandidates) ||
      result.vocabularyCandidates.length === 0) {
    throw new TypeError("A complete bs_ads_agent_unit_research_result is required");
  }
  if (!isRecord(researchBrief) || researchBrief.kind !== "bs_ads_agent_research_brief" ||
      researchBrief.status !== "ready_for_external_research") {
    throw new TypeError("A matching bs_ads_agent_research_brief is required");
  }
  if (result.language !== researchBrief.language || result.variant !== researchBrief.variant ||
      result.level !== researchBrief.level) {
    throw new TypeError("Research result and research brief must use the same language, variant and level");
  }
  const claims = new Set(researchBrief.claims ?? []);
  if (!Array.isArray(researchBrief.claims) || researchBrief.claims.some(claim => !CLAIMS.has(claim))) {
    throw new TypeError("Research brief contains unsupported claims");
  }
  const seenLemmas = new Set();
  for (const [ci,candidate] of result.vocabularyCandidates.entries()) {
    if (!isRecord(candidate) || !nonEmpty(candidate.lemma) || !nonEmpty(candidate.gloss) ||
        candidate.status !== "candidate_unverified" || candidate.verification !== "not_checked" ||
        !Array.isArray(candidate.evidence) || candidate.evidence.length === 0) {
      throw new TypeError("Research candidate " + ci + " must remain candidate_unverified/not_checked and include evidence");
    }
    const lemma = candidate.lemma.normalize("NFC").trim().replace(/\s+/g," ").toLocaleLowerCase();
    if (seenLemmas.has(lemma)) throw new TypeError("Duplicate candidate lemma: " + candidate.lemma);
    seenLemmas.add(lemma);
    const seenSources = new Set();
    for (const [ei,evidence] of candidate.evidence.entries()) {
      if (!isRecord(evidence) || !nonEmpty(evidence.sourceId) || !validHttpUrl(evidence.pageUrl) ||
          !validDate(evidence.accessedAt) ||
          !["primary","secondary","corpus_documentation"].includes(evidence.sourceRole) ||
          (evidence.sourceRole === "secondary" && evidence.independent !== true) ||
          !Array.isArray(evidence.supports) || evidence.supports.length === 0 ||
          evidence.supports.some(claim => !claims.has(claim)) || !nonEmpty(evidence.observation) ||
          !nonEmpty(evidence.independenceBasis) ||
          !["open","permission_required","unknown","not_applicable"].includes(evidence.licenseStatus) ||
          (evidence.licenseStatus === "open" && !nonEmpty(evidence.licenseName) && !validHttpUrl(evidence.licenseUrl)) ||
          (evidence.licenseUrl !== undefined && !validHttpUrl(evidence.licenseUrl))) {
        throw new TypeError("Research candidate " + ci + " evidence[" + ei + "] is incomplete or invalid");
      }
      const key = evidence.sourceId + "|" + evidence.pageUrl;
      if (seenSources.has(key)) throw new TypeError("Duplicate evidence source in candidate: " + candidate.lemma);
      seenSources.add(key);
    }
  }
}

/**
 * Normalizes an already-researched unit result into the existing unit-authoring
 * contract. No research, network access, generation, I/O or course writes.
 */
export function buildAgentUnitBriefFromResearch({ researchBrief, researchResult } = {}) {
  if (!isRecord(researchBrief) || !isRecord(researchResult)) {
    throw new TypeError("researchBrief and researchResult are required");
  }
  let serialized;
  try { serialized = JSON.stringify({ researchBrief, researchResult }); }
  catch { throw new TypeError("researchBrief and researchResult must be JSON-serializable"); }
  if (serialized.length > MAX_SERIALIZED_LENGTH) throw new RangeError("research input exceeds the 250000-character safety limit");
  validateResearchResult(researchResult, researchBrief);

  const vocabularyCandidates = researchResult.vocabularyCandidates.map(candidate => ({
    ...candidate,
    evidence: candidate.evidence.map(item => ({ ...item, supports: [...new Set(item.supports)] }))
  }));
  const unitBrief = buildAgentUnitBrief({
    language: researchResult.language,
    variant: researchResult.variant,
    level: researchResult.level,
    unitNumber: researchResult.unit.unitNumber,
    unitId: researchResult.unit.id,
    title: researchResult.unit.title,
    objective: researchResult.unit.objective,
    previousVocabIds: researchResult.authoringContext.previousVocabIds,
    knownVocabIds: researchResult.authoringContext.knownVocabIds,
    vocabularyCandidates,
    researchBrief
  });
  return Object.freeze({
    ...unitBrief,
    sourceResearch: Object.freeze({
      resultKind: researchResult.kind,
      evidenceCount: vocabularyCandidates.reduce((sum,candidate) => sum + candidate.evidence.length, 0),
      certification: "not_certified",
      ingestionAllowed: false
    })
  });
}
