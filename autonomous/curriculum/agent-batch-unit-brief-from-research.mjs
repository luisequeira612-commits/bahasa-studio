import { buildAgentUnitBriefFromResearch } from "./agent-unit-brief-from-research.mjs";
import { buildAgentBatchUnitBrief } from "./agent-batch-unit-brief.mjs";

const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);
const MAX_UNITS = 20;
const MAX_SERIALIZED_LENGTH = 2000000;

/**
 * Converts one completed research result per task in a batch research brief
 * into the existing batch-authoring contract. Results are paired by exact
 * order and unit identity; evidence remains unverified.
 */
export function buildAgentBatchUnitBriefFromResearch({ batchResearchBrief, researchResults } = {}) {
  if (!isRecord(batchResearchBrief) ||
      batchResearchBrief.kind !== "bs_ads_agent_batch_research_brief" ||
      batchResearchBrief.status !== "ready_for_batch_research" ||
      !isRecord(batchResearchBrief.scope) ||
      !Array.isArray(batchResearchBrief.unitResearchBriefs) ||
      batchResearchBrief.unitResearchBriefs.length < 1 ||
      batchResearchBrief.unitResearchBriefs.length > MAX_UNITS ||
      !Number.isInteger(batchResearchBrief.scope.unitCount) ||
      batchResearchBrief.scope.unitCount !== batchResearchBrief.unitResearchBriefs.length ||
      batchResearchBrief.scope.firstUnitNumber !== batchResearchBrief.unitResearchBriefs[0]?.unitNumber ||
      batchResearchBrief.scope.lastUnitNumber !== batchResearchBrief.unitResearchBriefs.at(-1)?.unitNumber ||
      !/^[a-z]{2,3}(?:-[A-Za-z0-9]{2,8})*$/.test(batchResearchBrief.scope.language ?? "") ||
      typeof batchResearchBrief.scope.variant !== "string" ||
      !batchResearchBrief.scope.variant.trim() ||
      !["A1", "A2", "B1", "B2"].includes(batchResearchBrief.scope.level)) {
    throw new TypeError("A complete, internally consistent bs_ads_agent_batch_research_brief is required");
  }
  if (!Array.isArray(researchResults) ||
      researchResults.length !== batchResearchBrief.unitResearchBriefs.length) {
    throw new TypeError("Exactly one research result per batch research task is required");
  }
  let serialized;
  try {
    serialized = JSON.stringify({ batchResearchBrief, researchResults });
  } catch {
    throw new TypeError("Batch research input must be JSON-serializable");
  }
  if (serialized.length > MAX_SERIALIZED_LENGTH) {
    throw new RangeError("Batch research input exceeds the 2000000-character safety limit");
  }

  const { language, variant, level } = batchResearchBrief.scope;
  const unitBriefs = batchResearchBrief.unitResearchBriefs.map((task, index) => {
    if (!isRecord(task) || !isRecord(task.researchBrief)) {
      throw new TypeError("Batch research task " + index + " is incomplete");
    }
    const result = researchResults[index];
    if (!isRecord(result) || !isRecord(result.unit)) {
      throw new TypeError("Research result " + index + " must include a unit object");
    }
    if (result.language !== language || result.variant !== variant || result.level !== level ||
        result.unit.unitNumber !== task.unitNumber ||
        result.unit.id !== task.unitId ||
        result.unit.title !== task.title ||
        result.unit.objective !== task.objective) {
      throw new TypeError("Research result " + index + " does not match its ordered batch task identity and scope");
    }
    return buildAgentUnitBriefFromResearch({
      researchBrief: task.researchBrief,
      researchResult: result
    });
  });

  const batchBrief = buildAgentBatchUnitBrief({ unitBriefs });
  const evidenceCount = unitBriefs.reduce(
    (sum, brief) => sum + brief.sourceResearch.evidenceCount, 0
  );
  return Object.freeze({
    ...batchBrief,
    sourceResearch: Object.freeze({
      resultKind: batchResearchBrief.kind,
      unitCount: unitBriefs.length,
      evidenceCount,
      certification: "not_certified",
      ingestionAllowed: false,
      publicationAllowed: false
    })
  });
}
