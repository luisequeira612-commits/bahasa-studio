#!/usr/bin/env node
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createPlan } from "../autonomous/core/planner.mjs";
import { buildTaskPrompt } from "../autonomous/core/prompt-factory.mjs";
import { resolveRegularJsonInput } from "../autonomous/verification/regular-json-input.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const POLICY_PATH = resolve(ROOT, "autonomous/policy.json");

function parseArgs(args) {
  const result = {};
  for (let index = 0; index < args.length; index += 1) {
    const key = args[index];
    if (!["--objective", "--input", "--output", "--project-memory"].includes(key)) throw new Error("Unknown argument: " + key);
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
  const policy = JSON.parse(await readFile(POLICY_PATH, "utf8"));
  const input = args.input
    ? JSON.parse(await readFile(await resolveRegularJsonInput(repoPath(args.input, "Input"), "Input file"), "utf8"))
    : { objective: args.objective };
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new TypeError("Plan input must be an object");
  }
  if (args["project-memory"]) {
    const memoryPath = await resolveRegularJsonInput(repoPath(args["project-memory"], "Project Memory"), "Project Memory file");
    const memoryText = await readFile(memoryPath, "utf8");
    if (memoryText.length > 250000) {
      throw new RangeError("Project Memory exceeds the 250000-character safety limit");
    }
    if (!input.context || typeof input.context !== "object" || Array.isArray(input.context)) {
      input.context = {};
    }
    if (input.context.projectMemory !== undefined) {
      throw new Error("Project Memory was supplied both in --input and --project-memory");
    }
    input.context.projectMemory = JSON.parse(memoryText);
    input.context.projectMemoryTrust = "untrusted_reference_data";
  }
  const plan = createPlan(input, { maxTasks: policy.limits.maxTasksPerPlan });
  plan.context = input.context && typeof input.context === "object" && !Array.isArray(input.context)
    ? { ...input.context } : {};
  if (plan.projectMemoryContext) {
    delete plan.context.projectMemory;
    delete plan.context.projectMemoryTrust;
  }
  plan.tasks = plan.tasks.map((task) => ({ ...task, prompt: buildTaskPrompt({ plan, task, policy }) }));
  const outputPath = repoPath(
    args.output ?? "artifacts/autonomous/plan.json",
    "Output",
    resolve(ROOT, "artifacts/autonomous")
  );
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, JSON.stringify(plan, null, 2) + "\n", "utf8");
  process.stdout.write(JSON.stringify({
    system: plan.system, objective: plan.objective, taskCount: plan.taskCount,
    executionMode: plan.executionMode, output: relative(ROOT, outputPath)
  }) + "\n");
}

main().catch((error) => {
  process.stderr.write(error.message + "\n");
  process.exitCode = 1;
});
