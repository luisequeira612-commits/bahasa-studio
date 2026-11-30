#!/usr/bin/env node
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createAgentRun, getReadyAgentTasks } from "../autonomous/orchestration/agent-orchestrator.mjs";
import { resolveRegularJsonInput } from "../autonomous/verification/regular-json-input.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function parseArgs(args) {
  const result = {};
  for (let index = 0; index < args.length; index += 1) {
    const key = args[index];
    if (!["--input", "--output", "--run-id"].includes(key)) throw new Error("Unknown argument: " + key);
    const value = args[index + 1];
    if (!value || value.startsWith("--")) throw new Error("Missing value for " + key);
    result[key.slice(2)] = value;
    index += 1;
  }
  return result;
}

function repoPath(path, label) {
  const absolute = resolve(ROOT, path);
  const allowed = resolve(ROOT, "artifacts", "autonomous");
  const rel = relative(allowed, absolute);
  if (!rel || rel === ".." || rel.startsWith(".." + sep)) {
    throw new Error(label + " must be inside artifacts/autonomous");
  }
  return absolute;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.input) throw new Error("--input is required");
  const policy = JSON.parse(await readFile(resolve(ROOT, "autonomous/policy.json"), "utf8"));
  const planPath = await resolveRegularJsonInput(repoPath(args.input, "Input"), "Plan input");
  const plan = JSON.parse(await readFile(planPath, "utf8"));
  const runId = args["run-id"] ?? "run-" + new Date().toISOString().replace(/[^0-9]/g, "").slice(0, 14);
  const run = createAgentRun({ plan, policy, runId });
  const outputPath = repoPath(args.output ?? "artifacts/autonomous/agent-run.json", "Output");
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, JSON.stringify(run, null, 2) + "\n", "utf8");
  process.stdout.write(JSON.stringify({
    system: run.system,
    runId: run.runId,
    status: run.status,
    mode: run.mode,
    taskCount: run.tasks.length,
    readyTasks: getReadyAgentTasks(run),
    output: relative(ROOT, outputPath)
  }) + "\n");
}

main().catch((error) => {
  process.stderr.write(error.message + "\n");
  process.exitCode = 1;
});
