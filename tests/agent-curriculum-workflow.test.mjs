import test from "node:test";
import assert from "node:assert/strict";
import {
  buildAgentCurriculumWorkflow,
  AGENT_CURRICULUM_REVIEW_CRITERIA
} from "../autonomous/curriculum/agent-curriculum-workflow.mjs";

function unitBrief(unitNumber, overrides = {}) {
  return {
    schemaVersion: 1,
    kind: "bs_ads_agent_unit_brief",
    status: "ready_for_unit_drafting",
    language: "it",
    variant: "Italiano estándar",
    level: "A1",
    unit: {
      unitNumber,
      id: "it-a1-u" + unitNumber,
      title: "Unidad " + unitNumber,
      objective: "Objetivo comunicativo " + unitNumber
    },
    authoringContext: {
      previousVocabIds: unitNumber > 1 ? ["it-a1-u1-v01"] : [],
      knownVocabIds: unitNumber > 1 ? ["it-a1-u1-v01"] : []
    },
    vocabularyCandidates: [{
      lemma: "parola-" + unitNumber,
      gloss: "Glosa original",
      status: "candidate_unverified",
      verification: "not_checked",
      evidence: [{
        sourceId: "dictionary-primary",
        pageUrl: "https://example.org/lemma",
        accessedAt: "2026-11-30",
        sourceRole: "primary",
        licenseStatus: "unknown",
        supports: ["meaning"]
      }]
    }],
    ...overrides
  };
}

function batchBrief(unitBriefs) {
  return {
    schemaVersion: 1,
    kind: "bs_ads_agent_batch_unit_brief",
    status: "ready_for_batch_drafting",
    scope: {
      language: "it",
      variant: "Italiano estándar",
      level: "A1",
      unitCount: unitBriefs.length,
      firstUnitNumber: unitBriefs[0].unit.unitNumber,
      lastUnitNumber: unitBriefs.at(-1).unit.unitNumber
    },
    unitBriefs
  };
}

test("builds one drafting prompt and one independent review prompt per unit", () => {
  const result = buildAgentCurriculumWorkflow({
    batchBrief: batchBrief([unitBrief(4), unitBrief(5), unitBrief(6)])
  });
  assert.equal(result.kind, "bs_ads_curriculum_workflow");
  assert.equal(result.status, "ready_for_agent_execution");
  assert.deepEqual(result.tasks.map(task => task.unitNumber), [4, 5, 6]);
  assert.equal(result.metrics.draftPromptCount, 3);
  assert.equal(result.metrics.independentReviewPromptCount, 3);
  assert.match(result.tasks[0].draftPrompt, /5 o 6 lecciones explícitas/);
  assert.match(result.tasks[0].draftPrompt, /14 y 22 ejercicios/);
  assert.match(result.tasks[0].independentReviewPrompt, /revisor distinto del autor/);
  assert.match(result.tasks[0].independentReviewPrompt, /meaning_and_translation/);
  assert.match(result.tasks[0].independentReviewPrompt, /\{\{CURRICULUM_UNIT_JSON\}\}/);
  assert.match(result.tasks[0].independentReviewPrompt, /proposalSha256/);
  assert.match(result.tasks[0].independentReviewPrompt, /\{\{PROPOSAL_SHA256\}\}/);
  assert.match(result.tasks[0].independentReviewPrompt, /accessedAt/);
  assert.equal(result.assemblyContract.publicationAllowed, false);
  assert.equal(result.assemblyContract.mergeAllowed, false);
  assert.equal(result.safety.providerCalls, 0);
  assert.equal(result.safety.networkRequests, 0);
  assert.equal(result.safety.externalPromptTransmission, false);
  assert.equal(result.certification, "not_certified");
});

test("keeps prompts tied to the matching unit brief and preserves previous vocabulary context", () => {
  const result = buildAgentCurriculumWorkflow({
    batchBrief: batchBrief([unitBrief(1), unitBrief(2)])
  });
  assert.match(result.tasks[0].draftPrompt, /it-a1-u1/);
  assert.match(result.tasks[1].draftPrompt, /it-a1-u2/);
  assert.match(result.tasks[1].draftPrompt, /it-a1-u1-v01/);
  assert.equal(result.tasks[1].unitId, "it-a1-u2");
});

test("requires the declared batch scope and unique, increasing unit identities", () => {
  const valid = batchBrief([unitBrief(1), unitBrief(2)]);
  const wrongScope = structuredClone(valid);
  wrongScope.scope.unitCount = 3;
  assert.throws(() => buildAgentCurriculumWorkflow({ batchBrief: wrongScope }), /scope is incomplete/);

  const duplicate = batchBrief([unitBrief(1), unitBrief(1)]);
  assert.throws(() => buildAgentCurriculumWorkflow({ batchBrief: duplicate }), /unique/);

  const wrongLanguage = batchBrief([unitBrief(1)]);
  wrongLanguage.unitBriefs[0].language = "fr";
  assert.throws(() => buildAgentCurriculumWorkflow({ batchBrief: wrongLanguage }), /match the declared batch scope/);
});

test("normalizes the declared variant boundary and rejects incorrect unit-number boundaries", () => {
  const normalizedVariant = unitBrief(1, { variant: " Italiano estándar " });
  const valid = batchBrief([normalizedVariant]);
  valid.scope.variant = "Italiano estándar";
  assert.equal(buildAgentCurriculumWorkflow({ batchBrief: valid }).scope.variant, "Italiano estándar");

  const invalidBoundary = batchBrief([unitBrief(1), unitBrief(2)]);
  invalidBoundary.scope.lastUnitNumber = 3;
  assert.throws(() => buildAgentCurriculumWorkflow({ batchBrief: invalidBoundary }), /boundaries do not match/);
});

test("rejects oversized prompts and invalid prompt budgets before returning a partial workflow", () => {
  assert.throws(() => buildAgentCurriculumWorkflow({
    batchBrief: batchBrief([unitBrief(1)]),
    maxPromptCharacters: 999
  }), /between 1000 and 100000/);
  const huge = unitBrief(1, { unit: {
    unitNumber: 1, id: "it-a1-u1", title: "Unidad", objective: "x".repeat(40000)
  }});
  assert.throws(() => buildAgentCurriculumWorkflow({
    batchBrief: batchBrief([huge]),
    maxPromptCharacters: 1000
  }), /exceeds the configured character limit/);
});

test("returns an immutable workflow and a stable independent-review rubric", () => {
  const result = buildAgentCurriculumWorkflow({
    batchBrief: batchBrief([unitBrief(1)])
  });
  assert.ok(Object.isFrozen(result));
  assert.ok(Object.isFrozen(result.tasks));
  assert.ok(Object.isFrozen(result.tasks[0]));
  assert.equal(AGENT_CURRICULUM_REVIEW_CRITERIA.length, 10);
  assert.throws(() => { result.tasks[0].unitId = "tampered"; }, TypeError);
});


test("rejects malformed nested vocabulary evidence before creating prompts", () => {
  const malformed = unitBrief(1);
  malformed.vocabularyCandidates[0].evidence[0].pageUrl = "javascript:alert(1)";
  assert.throws(() => buildAgentCurriculumWorkflow({
    batchBrief: batchBrief([malformed])
  }), /incomplete or invalid/);
});

test("rejects invalid authoring context even when the outer batch scope looks valid", () => {
  const malformed = unitBrief(1);
  malformed.authoringContext.previousVocabIds = ["prior-id", "prior-id"];
  malformed.authoringContext.knownVocabIds = ["prior-id"];
  assert.throws(() => buildAgentCurriculumWorkflow({
    batchBrief: batchBrief([malformed])
  }), /invalid previous\/known vocabulary context/);
});
