import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const workflow = readFileSync(new URL("../.github/workflows/bs-ads-authoring-to-review-packet.yml", import.meta.url), "utf8");
const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

test("one-shot authoring workflow assembles proposals before generating hash-bound review prompts", () => {
  const assemble = workflow.indexOf("id: assemble");
  const review = workflow.indexOf("id: review");
  const upload = workflow.indexOf("Upload assembly report, batch and hash-bound review prompts");
  assert.ok(assemble >= 0 && review > assemble && upload > review);
  assert.match(workflow, /steps\.assemble\.outcome == 'success'/);
  assert.match(workflow, /assemble-agent-authored-curriculum-batch\.mjs/);
  assert.match(workflow, /build-agent-curriculum-review-packet\.mjs/);
  assert.match(workflow, /--output artifacts\/autonomous\/reviews\/authored-batch/);
});

test("one-shot workflow is manual, branch-aware, read-only and preserves blocked reports", () => {
  assert.match(workflow, /workflow_dispatch:/);
  assert.ok(workflow.includes("group: bs-ads-authoring-to-review-${{ github.run_id }}"));
  assert.match(workflow, /cancel-in-progress: false/);
  assert.match(workflow, /ref: \$\{\{ github\.ref \}\}/);
  assert.match(workflow, /permissions:\s*\n\s+contents: read/);
  assert.match(workflow, /persist-credentials: false/);
  assert.match(workflow, /if: always\(\)/);
  assert.match(workflow, /if-no-files-found: warn/);
  assert.match(workflow, /steps\.assemble\.outcome == 'failure' \|\| steps\.review\.outcome == 'failure'/);
  assert.doesNotMatch(workflow, /contents: write/);
  assert.doesNotMatch(workflow, /secrets\./);
  assert.match(workflow, /retention-days: 14/);
});

test("one-shot workflow test is included in the blocking quality suite", () => {
  assert.ok(packageJson.scripts["quality:tests"].includes("tests/bs-ads-authoring-to-review-packet.test.mjs"));
});
