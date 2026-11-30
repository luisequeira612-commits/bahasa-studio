import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { resolveRegularJsonInput } from "../autonomous/verification/regular-json-input.mjs";

test("regular JSON input guard accepts regular files and rejects symlinks and directories", async () => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-regular-json-"));
  try {
    const regular = join(root, "input.json");
    const linked = join(root, "linked.json");
    const directory = join(root, "directory");
    await writeFile(regular, "{}\n", "utf8");
    await mkdir(directory);
    await symlink(regular, linked);
    assert.equal(await resolveRegularJsonInput(regular), regular);
    await assert.rejects(resolveRegularJsonInput(linked, "Input file"), /regular file, not a symlink/);
    await assert.rejects(resolveRegularJsonInput(directory, "Input file"), /regular file, not a symlink/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
