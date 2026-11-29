import test from "node:test";
import assert from "node:assert/strict";
import { createGitHubController } from "../autonomous/github/github-controller.mjs";

const SHA = "1356053cd52ab9c10293afbf43b26619430ca96a";
const controller = createGitHubController();

test("dry-run returns a deterministic review manifest without writing", () => {
  const input = {
    baseRef: "main",
    baseSha: SHA,
    observedMainSha: SHA,
    changes: [
      { path: "tests/example.test.mjs", action: "add", content: "assert.equal(1, 1);" },
      { path: "autonomous/github/README.md", action: "add", content: "# Controller" }
    ]
  };
  const first = controller.dryRun(input);
  const second = controller.dryRun(input);
  assert.equal(first.status, "ready_for_human_review");
  assert.equal(first.mode, "dry-run");
  assert.equal(first.writesPerformed, false);
  assert.equal(first.diffSha256, second.diffSha256);
  assert.equal(first.changes.length, 2);
  assert.equal(Object.isFrozen(first), true);
  assert.equal(Object.isFrozen(first.changes), true);
});

test("dry-run rejects stale base SHA", () => {
  const result = controller.dryRun({
    baseRef: "main",
    baseSha: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    observedMainSha: SHA,
    changes: [{ path: "tests/example.test.mjs", action: "add", content: "x" }]
  });
  assert.equal(result.status, "stale_base");
  assert.equal(result.diffSha256, null);
  assert.equal(result.writesPerformed, false);
});

test("controller rejects protected application and curriculum paths", () => {
  for (const path of ["src/app.js", "curriculum/it/a1.json", "public/sw.js", "package.json", "../tests/x.mjs"]) {
    assert.throws(() => controller.dryRun({
      baseRef: "main", baseSha: SHA, observedMainSha: SHA,
      changes: [{ path, action: "add", content: "x" }]
    }));
  }
});

test("controller only allows GitHub-controller and test proposal directories", () => {
  for (const path of [
    "autonomous/policy.json",
    "autonomous/orchestration/runner.mjs",
    "autonomous/verification/engine.mjs",
    "autonomous/README.md",
    "autonomous/github/../../policy.json"
  ]) {
    assert.throws(() => controller.dryRun({
      baseRef: "main", baseSha: SHA, observedMainSha: SHA,
      changes: [{ path, action: "add", content: "x" }]
    }), undefined, path);
  }
  assert.equal(controller.dryRun({
    baseRef: "main", baseSha: SHA, observedMainSha: SHA,
    changes: [{ path: "autonomous/github/controller.test.mjs", action: "add", content: "x" }]
  }).status, "ready_for_human_review");
});

test("controller rejects non-main bases, invalid actions, duplicate paths and oversized plans", () => {
  assert.throws(() => controller.dryRun({
    baseRef: "develop", baseSha: SHA, observedMainSha: SHA,
    changes: [{ path: "tests/a.mjs", action: "add", content: "x" }]
  }));
  assert.throws(() => controller.dryRun({
    baseRef: "main", baseSha: SHA, observedMainSha: SHA,
    changes: [{ path: "tests/a.mjs", action: "merge", content: "x" }]
  }));
  assert.throws(() => controller.dryRun({
    baseRef: "main", baseSha: SHA, observedMainSha: SHA,
    changes: [
      { path: "tests/a.mjs", action: "add", content: "x" },
      { path: "tests/a.mjs", action: "modify", content: "y" }
    ]
  }));
  assert.throws(() => controller.dryRun({
    baseRef: "main", baseSha: SHA, observedMainSha: SHA,
    changes: Array.from({ length: 13 }, (_, i) => ({
      path: `tests/${i}.mjs`, action: "add", content: "x"
    }))
  }));
});

test("delete proposals cannot carry content and add/modify require text", () => {
  assert.throws(() => controller.dryRun({
    baseRef: "main", baseSha: SHA, observedMainSha: SHA,
    changes: [{ path: "tests/a.mjs", action: "delete", content: "x" }]
  }));
  assert.throws(() => controller.dryRun({
    baseRef: "main", baseSha: SHA, observedMainSha: SHA,
    changes: [{ path: "tests/a.mjs", action: "add" }]
  }));
});
