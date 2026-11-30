import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, rm, symlink, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";

test("remaining BS-ADS JSON CLIs reject internal symlink inputs", async () => {
  const root = process.cwd();
  const parent = resolve(root, "artifacts/autonomous");
  await mkdir(parent, { recursive: true });
  const directory = await mkdtemp(resolve(parent, ".symlink-cli-guard-"));
  const regular = resolve(directory, "regular.json");
  const linked = resolve(directory, "linked.json");
  const relative = (path) => path.slice(root.length + 1);
  await writeFile(regular, JSON.stringify({ objective: "synthetic test input" }), "utf8");
  await symlink(regular, linked);

  const cases = [
    ["scripts/build-agent-batch-unit-brief.mjs", ["--input", relative(linked)]],
    ["scripts/autonomous-plan.mjs", ["--input", relative(linked)]],
    ["scripts/autonomous-plan.mjs", ["--project-memory", relative(linked)]],
    ["scripts/autonomous-orchestrate.mjs", ["--input", relative(linked)]],
    ["scripts/autonomous-memory.mjs", ["--github-snapshot", relative(linked)]]
  ];

  try {
    for (const [script, args] of cases) {
      const result = spawnSync(process.execPath, [resolve(root, script), ...args], {
        cwd: root,
        encoding: "utf8"
      });
      assert.equal(result.status, 1, script + " should reject a symlink input");
      assert.match(result.stderr, /regular file, not a symlink/, script);
    }
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
