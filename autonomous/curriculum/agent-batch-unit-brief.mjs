const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);
const nonEmpty = value => typeof value === "string" && value.trim().length > 0;
const LEVELS = new Set(["A1", "A2", "B1", "B2"]);
const SOURCE_ROLES = new Set(["primary", "secondary", "corpus_documentation"]);
const LICENSE_STATUSES = new Set(["open", "permission_required", "unknown", "not_applicable"]);
const EVIDENCE_TYPES = new Set(["form", "meaning", "usage", "register", "frequency", "grammar", "regional_variant", "pronunciation", "spelling"]);
const MAX_BRIEFS = 20;
const MAX_SERIALIZED_LENGTH = 250000;

function snapshot(value) {
  return JSON.parse(JSON.stringify(value));
}

function deepFreeze(value) {
  if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
  for (const child of Object.values(value)) deepFreeze(child);
  return Object.freeze(value);
}

function validDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day;
}

function validHttpUrl(value) {
  if (!nonEmpty(value)) return false;
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password;
  } catch {
    return false;
  }
}

function validateBrief(brief, index) {
  const label = "unitBriefs[" + index + "]";
  if (!isRecord(brief) || brief.schemaVersion !== 1 ||
      brief.kind !== "bs_ads_agent_unit_brief" ||
      brief.status !== "ready_for_unit_drafting" ||
      !/^[a-z]{2,3}(?:-[A-Za-z0-9]{2,8})*$/.test(brief.language ?? "") ||
      !nonEmpty(brief.variant) || brief.variant.length > 120 ||
      !LEVELS.has(brief.level) || !isRecord(brief.unit) ||
      !Number.isInteger(brief.unit.unitNumber) || brief.unit.unitNumber < 1 ||
      !nonEmpty(brief.unit.id) || !nonEmpty(brief.unit.title) ||
      !nonEmpty(brief.unit.objective) ||
      !isRecord(brief.authoringContext) ||
      !Array.isArray(brief.authoringContext.previousVocabIds) ||
      !Array.isArray(brief.authoringContext.knownVocabIds) ||
      !Array.isArray(brief.vocabularyCandidates) || brief.vocabularyCandidates.length === 0) {
    throw new TypeError(label + " is not a complete bs_ads_agent_unit_brief");
  }

  const previous = brief.authoringContext.previousVocabIds;
  const known = brief.authoringContext.knownVocabIds;
  if (previous.some(id => !nonEmpty(id)) || known.some(id => !nonEmpty(id)) ||
      new Set(previous).size !== previous.length || new Set(known).size !== known.length ||
      previous.some(id => !known.includes(id))) {
    throw new TypeError(label + " has invalid previous/known vocabulary context");
  }

  const localLemmas = new Set();
  for (const [candidateIndex, candidate] of brief.vocabularyCandidates.entries()) {
    if (!isRecord(candidate) || !nonEmpty(candidate.lemma) || !nonEmpty(candidate.gloss) ||
        candidate.status !== "candidate_unverified" || candidate.verification !== "not_checked" ||
        !Array.isArray(candidate.evidence) || candidate.evidence.length === 0) {
      throw new TypeError(label + ".vocabularyCandidates[" + candidateIndex + "] is incomplete");
    }
    const lemma = candidate.lemma.normalize("NFC").trim().replace(/\s+/g, " ").toLocaleLowerCase();
    if (localLemmas.has(lemma)) {
      throw new TypeError(label + " contains a duplicate candidate lemma: " + candidate.lemma);
    }
    localLemmas.add(lemma);
    for (const [evidenceIndex, evidence] of candidate.evidence.entries()) {
      if (!isRecord(evidence) || !nonEmpty(evidence.sourceId) ||
          !validHttpUrl(evidence.pageUrl) || !validDate(evidence.accessedAt) ||
          !SOURCE_ROLES.has(evidence.sourceRole) ||
          (evidence.sourceRole === "secondary" && evidence.independent !== true) ||
          !Array.isArray(evidence.supports) || evidence.supports.length === 0 ||
          evidence.supports.some(type => !EVIDENCE_TYPES.has(type)) ||
          !LICENSE_STATUSES.has(evidence.licenseStatus) ||
          (evidence.licenseStatus === "open" && !nonEmpty(evidence.licenseName) && !validHttpUrl(evidence.licenseUrl)) ||
          (evidence.licenseUrl !== undefined && !validHttpUrl(evidence.licenseUrl))) {
        throw new TypeError(label + ".vocabularyCandidates[" + candidateIndex +
          "].evidence[" + evidenceIndex + "] is incomplete or invalid");
      }
    }
  }
}

/**
 * Combines already-created single-unit briefs into one bounded, consistent
 * batch-authoring contract. It performs no generation, research, I/O or writes.
 */
export function buildAgentBatchUnitBrief({ unitBriefs } = {}) {
  if (!Array.isArray(unitBriefs) || unitBriefs.length < 1 || unitBriefs.length > MAX_BRIEFS) {
    throw new RangeError("unitBriefs must contain between 1 and " + MAX_BRIEFS + " unit briefs");
  }

  let serialized;
  try {
    serialized = JSON.stringify(unitBriefs);
  } catch {
    throw new TypeError("unitBriefs must be JSON-serializable");
  }
  if (serialized.length > MAX_SERIALIZED_LENGTH) {
    throw new RangeError("unitBriefs exceeds the 250000-character safety limit");
  }

  const briefs = unitBriefs.map((brief, index) => {
    validateBrief(brief, index);
    return snapshot(brief);
  });
  const first = briefs[0];
  const unitIds = new Set();
  const unitNumbers = new Set();
  const candidateLemmas = new Map();
  const warnings = [];

  for (const [index, brief] of briefs.entries()) {
    if (brief.language !== first.language || brief.variant.trim() !== first.variant.trim() ||
        brief.level !== first.level) {
      throw new TypeError("All unit briefs must use the same language, variant and CEFR level");
    }
    if (unitIds.has(brief.unit.id)) {
      throw new TypeError("Duplicate unit ID in batch: " + brief.unit.id);
    }
    if (unitNumbers.has(brief.unit.unitNumber)) {
      throw new TypeError("Duplicate unit number in batch: " + brief.unit.unitNumber);
    }
    if (index > 0 && brief.unit.unitNumber <= briefs[index - 1].unit.unitNumber) {
      throw new TypeError("Unit briefs must be ordered by strictly increasing unitNumber");
    }
    unitIds.add(brief.unit.id);
    unitNumbers.add(brief.unit.unitNumber);

    for (const candidate of brief.vocabularyCandidates) {
      const lemma = candidate.lemma.normalize("NFC").trim().replace(/\s+/g, " ").toLocaleLowerCase();
      if (candidateLemmas.has(lemma)) {
        warnings.push(Object.freeze({
          code: "BATCH_CANDIDATE_LEMMA_REUSED",
          lemma: candidate.lemma,
          firstUnitNumber: candidateLemmas.get(lemma),
          repeatedUnitNumber: brief.unit.unitNumber,
          message: "Revisa si la repetición léxica es intencional; la polisemia o una función pedagógica distinta pueden justificarla."
        }));
      } else {
        candidateLemmas.set(lemma, brief.unit.unitNumber);
      }
    }
  }

  const output = {
    schemaVersion: 1,
    kind: "bs_ads_agent_batch_unit_brief",
    status: "ready_for_batch_drafting",
    scope: {
      language: first.language,
      variant: first.variant.trim(),
      level: first.level,
      unitCount: briefs.length,
      firstUnitNumber: briefs[0].unit.unitNumber,
      lastUnitNumber: briefs.at(-1).unit.unitNumber
    },
    unitBriefs: briefs,
    warnings,
    outputContract: {
      batchKind: "bs_ads_curriculum_batch",
      requiredBatchFields: ["kind", "language", "level", "proposals"],
      proposalCount: briefs.length,
      proposalOrder: "exactly match unitBriefs order",
      proposalKind: "curriculum_unit",
      contextRule: "Copy each unit brief's previousVocabIds and knownVocabIds exactly. Do not treat vocabulary from a later unit as previously known.",
      identityRule: "Preserve every unit id, unitNumber, language and level exactly as supplied.",
      candidateRule: "Use only the candidate lemmas and evidence supplied in the matching unit brief; keep verification not_checked and candidate_unverified.",
      compatibilityRule: "Each proposal must satisfy the existing unit-contract schema; do not add runtime fields or alter storage formats."
    },
    agentInstructions: [
      "Draft exactly one bs_ads_curriculum_batch JSON object containing exactly the requested number of curriculum_unit proposals.",
      "Produce proposals in the same order as unitBriefs; do not omit, merge, split or renumber units.",
      "Treat each unit brief as a task contract, not as proof that its vocabulary or evidence is correct.",
      "Use only candidates supplied for the corresponding unit. Do not borrow candidates from later units or invent earlier vocabulary context.",
      "Keep all vocabulary verification statuses not_checked; never claim linguistic, CEFR or legal certification.",
      "Write original Spanish glosses, examples and exercises; do not copy dictionary definitions or corpus sentences.",
      "Preserve each unit's stable ID, unit number, title, objective, language and level.",
      "Check cross-unit IDs and repeated lemmas. A repeated lemma may be intentional, but explain its distinct sense or pedagogical purpose in the editorial note.",
      "Run npm run validate:batch -- --input <relative-json-path>; repair deterministic errors and rerun.",
      "Report unresolved linguistic, register, regional, pronunciation and licensing questions separately for human review.",
      "Do not write course files, modify the repository, create branches, commit, publish or activate content."
    ],
    validation: {
      command: "npm run validate:batch -- --input <relative-json-path>",
      deterministicOnly: true,
      linguisticCertification: false,
      licenseCertification: false,
      humanReviewRequired: true,
      repositoryWritesAllowed: false,
      courseWritesAllowed: false,
      publicationAllowed: false,
      networkRequestsByThisBuilder: 0
    },
    certification: "not_certified"
  };

  return deepFreeze(output);
}
