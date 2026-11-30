import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { runAgentCurriculumReviewValidationCli } from "../scripts/validate-agent-curriculum-review.mjs";
import { AGENT_CURRICULUM_REVIEW_CRITERIA } from "../autonomous/curriculum/agent-curriculum-workflow.mjs";

const proposal = { kind: "curriculum_unit", language: "fr", level: "B1", unit: { id: "fr-b1-u49" } };
const proposalSha256 = createHash("sha256").update(JSON.stringify(proposal), "utf8").digest("hex");
const review = {
  kind: "bs_ads_curriculum_review", proposalSha256, unitId: proposal.unit.id,
  language: proposal.language, level: proposal.level, overallStatus: "ready_for_deterministic_validation",
  criteria: AGENT_CURRICULUM_REVIEW_CRITERIA.map(id => ({
    id, status: "pass", findings: [], evidence: [{ url: "https://example.org/source", accessedAt: "2026-11-30", supports: "Reviewed claim" }]
  })),
  blockingIssues: [], unresolvedQuestions: [], conciseReviewerSummary: "Complete."
};
test("CLI writes a validation report inside the allowed artifact directory", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-review-"));
  try {
    await mkdir(join(root, "inputs"), { recursive: true });
    await writeFile(join(root, "inputs/proposal.json"), JSON.stringify(proposal));
    await writeFile(join(root, "inputs/review.json"), JSON.stringify(review));
    const result = await runAgentCurriculumReviewValidationCli(["--proposal", "inputs/proposal.json", "--review", "inputs/review.json"], root);
    assert.equal(result.status, "passed");
    const report = JSON.parse(await readFile(join(root, result.output), "utf8"));
    assert.equal(report.gate, "ready_for_deterministic_validation");
  } finally { await rm(root, { recursive: true, force: true }); }
});
test("CLI rejects output paths outside the review artifact directory", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-review-"));
  try {
    await mkdir(join(root, "inputs"), { recursive: true });
    await writeFile(join(root, "inputs/proposal.json"), JSON.stringify(proposal));
    await writeFile(join(root, "inputs/review.json"), JSON.stringify(review));
    await assert.rejects(runAgentCurriculumReviewValidationCli([
      "--proposal", "inputs/proposal.json", "--review", "inputs/review.json", "--output", "docs/report.json"
    ], root), error => error.message.includes("inside artifacts/autonomous/reviews"));
  } finally { await rm(root, { recursive: true, force: true }); }
});
