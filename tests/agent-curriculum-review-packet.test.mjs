import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtemp, mkdir, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { readFileSync } from "node:fs";
import {
  buildAgentCurriculumReviewPacket,
  buildAgentCurriculumReviewPromptPack
} from "../autonomous/curriculum/agent-curriculum-review-packet.mjs";
import { buildAgentCurriculumReviewPacketArtifact } from "../scripts/build-agent-curriculum-review-packet.mjs";

const proposals = [
  { kind: "curriculum_unit", language: "it", level: "A1", unit: { id: "it-a1-u04", unitNumber: 4, title: "La casa" }, context: {} },
  { kind: "curriculum_unit", language: "it", level: "A1", unit: { id: "it-a1-u05", unitNumber: 5, title: "La rutina" }, context: {} }
];
function workflow() {
  return {
    kind: "bs_ads_curriculum_workflow",
    status: "ready_for_agent_execution",
    scope: { language: "it", level: "A1", unitCount: 2 },
    tasks: proposals.map((proposal, index) => ({
      unitNumber: proposal.unit.unitNumber,
      unitId: proposal.unit.id,
      title: proposal.unit.title,
      independentReviewPrompt: [
        "Review " + index,
        "Copy hash marker {{PROPOSAL_SHA256}}",
        "Hash: {{PROPOSAL_SHA256}}",
        "Proposal: {{CURRICULUM_UNIT_JSON}}"
      ].join("\n")
    }))
  };
}
function batch() {
  return { kind: "bs_ads_curriculum_batch", language: "it", level: "A1", proposals: structuredClone(proposals) };
}

test("computes the exact compact proposal hash and replaces both review markers", () => {
  const packet = buildAgentCurriculumReviewPacket({ workflow: workflow(), batch: batch() });
  const expected = createHash("sha256").update(JSON.stringify(proposals[0]), "utf8").digest("hex");
  assert.equal(packet.kind, "bs_ads_curriculum_review_packet");
  assert.equal(packet.status, "ready_for_independent_review");
  assert.equal(packet.tasks.length, 2);
  assert.equal(packet.tasks[0].proposalSha256, expected);
  assert.ok(packet.tasks[0].reviewPrompt.includes(expected));
  assert.ok(packet.tasks[0].reviewPrompt.includes('"id": "it-a1-u04"'));
  assert.ok(!packet.tasks[0].reviewPrompt.includes("{{PROPOSAL_SHA256}}"));
  assert.ok(!packet.tasks[0].reviewPrompt.includes("{{CURRICULUM_UNIT_JSON}}"));
  assert.equal(packet.safety.networkRequests, 0);
  assert.equal(packet.certification, "not_certified");
});

test("rejects wrong count, order, identity, title and mixed scope", () => {
  assert.throws(() => buildAgentCurriculumReviewPacket({
    workflow: workflow(), batch: { ...batch(), proposals: [proposals[0]] }
  }), /matching the workflow scope and unit count/);
  const reordered = batch();
  reordered.proposals.reverse();
  assert.throws(() => buildAgentCurriculumReviewPacket({ workflow: workflow(), batch: reordered }), /does not match the ordered workflow unit/);
  const wrongTitle = batch();
  wrongTitle.proposals[0].unit.title = "Otro título";
  assert.throws(() => buildAgentCurriculumReviewPacket({ workflow: workflow(), batch: wrongTitle }), /does not match the ordered workflow unit/);
  const wrongScope = batch();
  wrongScope.language = "fr";
  assert.throws(() => buildAgentCurriculumReviewPacket({ workflow: workflow(), batch: wrongScope }), /matching the workflow scope/);
  const duplicate = workflow();
  duplicate.tasks[1] = { ...duplicate.tasks[0] };
  const duplicateBatch = batch();
  duplicateBatch.proposals[1] = structuredClone(duplicateBatch.proposals[0]);
  assert.throws(() => buildAgentCurriculumReviewPacket({ workflow: duplicate, batch: duplicateBatch }), /ordered workflow unit/);
});

test("rejects missing or duplicate review prompt markers", () => {
  const noHash = workflow();
  noHash.tasks[0].independentReviewPrompt = "Only {{CURRICULUM_UNIT_JSON}}";
  assert.throws(() => buildAgentCurriculumReviewPacket({ workflow: noHash, batch: batch() }), /two hash markers and one proposal marker/);
  const duplicate = workflow();
  duplicate.tasks[0].independentReviewPrompt += "\n{{PROPOSAL_SHA256}}";
  assert.throws(() => buildAgentCurriculumReviewPacket({ workflow: duplicate, batch: batch() }), /two hash markers and one proposal marker/);
});

test("builds a plain-text review prompt pack with stable unit filenames", () => {
  const packet = buildAgentCurriculumReviewPacket({ workflow: workflow(), batch: batch() });
  const pack = buildAgentCurriculumReviewPromptPack({ packet });
  assert.equal(pack.summary.fileCount, 3);
  assert.deepEqual(pack.files.map(file => file.fileName), [
    "README.txt", "unit-004-independent-review.txt", "unit-005-independent-review.txt"
  ]);
  assert.ok(pack.files[1].content.includes(packet.tasks[0].proposalSha256));
});

test("does not mutate workflow or batch inputs", () => {
  const input = { workflow: workflow(), batch: batch() };
  const before = JSON.stringify(input);
  buildAgentCurriculumReviewPacket(input);
  assert.equal(JSON.stringify(input), before);
});

test("CLI writes hash-bound JSON and TXT prompts inside the review artifact directory", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-review-packet-"));
  try {
    await mkdir(join(root, "input"), { recursive: true });
    await writeFile(join(root, "input/workflow.json"), JSON.stringify(workflow()), "utf8");
    await writeFile(join(root, "input/batch.json"), JSON.stringify(batch()), "utf8");
    const result = await buildAgentCurriculumReviewPacketArtifact({
      root, workflowPath: "input/workflow.json", batchPath: "input/batch.json", runId: "123456789"
    });
    assert.equal(result.proposalCount, 2);
    assert.equal(result.promptFileCount, 3);
    const packet = JSON.parse(await readFile(join(root, result.output), "utf8"));
    const review = await readFile(join(root, result.promptDirectory, "unit-004-independent-review.txt"), "utf8");
    assert.equal(review.trimEnd(), packet.tasks[0].reviewPrompt);
    await assert.rejects(buildAgentCurriculumReviewPacketArtifact({
      root, workflowPath: "input/workflow.json", batchPath: "input/batch.json",
      outputPath: "docs/out.json"
    }), /Output must be inside/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("CLI rejects repository path traversal and external symlinks", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-review-packet-path-"));
  const outside = await mkdtemp(join(tmpdir(), "bs-ads-review-packet-outside-"));
  try {
    await writeFile(join(outside, "batch.json"), JSON.stringify(batch()), "utf8");
    await writeFile(join(root, "workflow.json"), JSON.stringify(workflow()), "utf8");
    await writeFile(join(root, "batch.json"), JSON.stringify(batch()), "utf8");
    await symlink(join(root, "workflow.json"), join(root, "workflow-link.json"));
    await assert.rejects(buildAgentCurriculumReviewPacketArtifact({
      root, workflowPath: "workflow-link.json", batchPath: "batch.json"
    }), /regular file, not a symlink/);
    await symlink(join(outside, "batch.json"), join(root, "linked.json"));
    await assert.rejects(buildAgentCurriculumReviewPacketArtifact({
      root, workflowPath: "workflow.json", batchPath: "../batch.json"
    }), /relative repository path|inside the repository/);
    await assert.rejects(buildAgentCurriculumReviewPacketArtifact({
      root, workflowPath: "workflow.json", batchPath: "linked.json"
    }), /regular file, not a symlink|resolve inside the repository/);
  } finally {
    await rm(root, { recursive: true, force: true });
    await rm(outside, { recursive: true, force: true });
  }
});

test("CLI rejects a review prompt directory symlink that escapes the artifact root", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-review-packet-link-"));
  const outside = await mkdtemp(join(tmpdir(), "bs-ads-review-packet-outside-dir-"));
  try {
    await mkdir(join(root, "input"), { recursive: true });
    await writeFile(join(root, "input/workflow.json"), JSON.stringify(workflow()), "utf8");
    await writeFile(join(root, "input/batch.json"), JSON.stringify(batch()), "utf8");
    await mkdir(join(root, "artifacts/autonomous/reviews/prompt-pack"), { recursive: true });
    await symlink(outside, join(root, "artifacts/autonomous/reviews/prompt-pack/123456789"));
    await assert.rejects(buildAgentCurriculumReviewPacketArtifact({
      root, workflowPath: "input/workflow.json", batchPath: "input/batch.json", runId: "123456789"
    }), /Prompt pack directory/);
  } finally {
    await rm(root, { recursive: true, force: true });
    await rm(outside, { recursive: true, force: true });
  }
});

test("manual workflow is read-only, branch-aware and uploads packet JSON plus TXT prompts", async () => {
  const source = readFileSync(new URL("../.github/workflows/bs-ads-hash-bound-review-prompts.yml", import.meta.url), "utf8");
  assert.match(source, /workflow_dispatch:/);
  assert.match(source, /permissions:\s*\n\s+contents: read/);
  assert.match(source, /persist-credentials: false/);
  assert.ok(source.includes("ref: " + "$" + "{{ github.ref }}"));
  assert.ok(source.includes("prompt-pack/" + "$" + "{{ github.run_id }}/"));
  assert.match(source, /actions\/upload-artifact@v4/);
  assert.doesNotMatch(source, /contents: write/);
  assert.doesNotMatch(source, /secrets\./);
});
