#!/usr/bin/env node
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { buildProjectMemory } from "../autonomous/memory/project-memory.mjs";
import { resolveRegularJsonInput } from "../autonomous/verification/regular-json-input.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function parseArgs(args) {
  const result = {};
  for (let index = 0; index < args.length; index += 1) {
    const key = args[index];
    if (!["--output", "--branch", "--commit-sha", "--github-snapshot"].includes(key)) {
      throw new Error("Unknown argument: " + key);
    }
    const value = args[index + 1];
    if (!value || value.startsWith("--")) throw new Error("Missing value for " + key);
    result[key.slice(2)] = value;
    index += 1;
  }
  return result;
}

function repoPath(path, label, allowedRoot = ROOT) {
  const absolute = resolve(ROOT, path);
  const rel = relative(allowedRoot, absolute);
  if (!rel || rel === ".." || rel.startsWith(".." + sep)) {
    throw new Error(label + " must be inside " + relative(ROOT, allowedRoot));
  }
  return absolute;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const githubSnapshot = args["github-snapshot"]
    ? JSON.parse(await readFile(await resolveRegularJsonInput(repoPath(args["github-snapshot"], "GitHub snapshot"), "GitHub snapshot file"), "utf8"))
    : null;
  const memory = await buildProjectMemory({
    root: ROOT,
    branch: args.branch ?? null,
    commitSha: args["commit-sha"] ?? null,
    githubSnapshot
  });
  const outputPath = repoPath(
    args.output ?? "artifacts/autonomous/project-memory.json",
    "Output",
    resolve(ROOT, "artifacts/autonomous")
  );
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, JSON.stringify(memory, null, 2) + "\n", "utf8");
  process.stdout.write(JSON.stringify({
    system: memory.system,
    integrity: memory.integrity.status,
    sourceCount: memory.integrity.sourceCount,
    missingSources: memory.integrity.missingSources,
    availableLanguages: memory.facts.languageCatalog.available,
    conflicts: memory.conflicts.length,
    output: relative(ROOT, outputPath)
  }) + "\n");
}

main().catch((error) => {
  process.stderr.write(error.message + "\n");
  process.exitCode = 1;
});
