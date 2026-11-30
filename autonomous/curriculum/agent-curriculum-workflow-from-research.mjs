import { buildAgentBatchUnitBriefFromResearch } from "./agent-batch-unit-brief-from-research.mjs";
import { buildAgentCurriculumWorkflow } from "./agent-curriculum-workflow.mjs";

function deepFreeze(value) {
  if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
  for (const child of Object.values(value)) deepFreeze(child);
  return Object.freeze(value);
}

/**
 * Runs the offline research-result bridge and prompt builder as one operation.
 * It produces authoring/review prompts, but never calls a provider or writes courses.
 */
export function buildAgentCurriculumWorkflowFromResearch({
  batchResearchBrief,
  researchResults,
  maxPromptCharacters
} = {}) {
  const batchBrief = buildAgentBatchUnitBriefFromResearch({
    batchResearchBrief,
    researchResults
  });
  const workflow = buildAgentCurriculumWorkflow({
    batchBrief,
    ...(maxPromptCharacters === undefined ? {} : { maxPromptCharacters })
  });
  return deepFreeze({
    ...workflow,
    sourceResearch: Object.freeze({
      ...batchBrief.sourceResearch,
      resultKind: batchResearchBrief.kind,
      certification: "not_certified",
      ingestionAllowed: false,
      publicationAllowed: false
    }),
    pipeline: Object.freeze({
      stages: Object.freeze([
        "batch_research_result_validation",
        "unit_brief_normalization",
        "batch_authoring_brief_validation",
        "draft_and_independent_review_prompt_generation"
      ]),
      intermediateBatchBriefIncluded: false,
      humanReviewRequired: true
    })
  });
}
