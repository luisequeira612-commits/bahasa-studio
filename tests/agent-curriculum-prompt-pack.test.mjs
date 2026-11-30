import test from "node:test";
import assert from "node:assert/strict";
import { buildAgentCurriculumPromptPack } from "../autonomous/curriculum/agent-curriculum-prompt-pack.mjs";

function workflow() {
  return {
    kind: "bs_ads_curriculum_workflow",
    status: "ready_for_agent_execution",
    scope: { language: "it", level: "A1", unitCount: 2 },
    tasks: [
      { unitNumber: 4, unitId: "it-a1-u04", draftPrompt: "DRAFT PROMPT 4", independentReviewPrompt: "REVIEW PROMPT 4" },
      { unitNumber: 5, unitId: "it-a1-u05", draftPrompt: "DRAFT PROMPT 5", independentReviewPrompt: "REVIEW PROMPT 5" }
    ]
  };
}

test("creates a README and one standalone draft/review text file per unit", () => {
  const pack = buildAgentCurriculumPromptPack({ workflow: workflow() });
  assert.equal(pack.kind, "bs_ads_curriculum_prompt_pack");
  assert.equal(pack.status, "ready_for_mobile_copy");
  assert.equal(pack.summary.unitCount, 2);
  assert.equal(pack.summary.fileCount, 5);
  assert.deepEqual(pack.files.map(file => file.fileName), [
    "README.txt",
    "unit-004-draft.txt",
    "unit-004-independent-review.txt",
    "unit-005-draft.txt",
    "unit-005-independent-review.txt"
  ]);
  assert.equal(pack.files[1].content, "DRAFT PROMPT 4\n");
  assert.equal(pack.files[2].content, "REVIEW PROMPT 4\n");
  assert.match(pack.files[0].content, /revisor distinto/);
  assert.equal(pack.certification, "not_certified");
});

test("rejects malformed, unordered, duplicate or incomplete workflow tasks", () => {
  assert.throws(() => buildAgentCurriculumPromptPack({ workflow: null }), /ready bs_ads_curriculum_workflow/);
  const duplicate = workflow();
  duplicate.tasks[1].unitNumber = 4;
  assert.throws(() => buildAgentCurriculumPromptPack({ workflow: duplicate }), /incomplete or out of order|unique/);
  const missing = workflow();
  missing.tasks[0].draftPrompt = " ";
  assert.throws(() => buildAgentCurriculumPromptPack({ workflow: missing }), /incomplete or out of order/);
});

test("does not mutate workflow input and returns a deeply immutable pack", () => {
  const input = workflow();
  const before = JSON.stringify(input);
  const pack = buildAgentCurriculumPromptPack({ workflow: input });
  assert.equal(JSON.stringify(input), before);
  assert.ok(Object.isFrozen(pack));
  assert.ok(Object.isFrozen(pack.files));
  assert.ok(Object.isFrozen(pack.files[1]));
});
