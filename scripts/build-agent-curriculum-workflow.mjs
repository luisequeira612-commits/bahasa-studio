#!/usr/bin/env node
import { mkdir, readFile, realpath, writeFile } from "node:fs/promises";
import { dirname, isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { buildAgentCurriculumWorkflow } from "../autonomous/curriculum/agent-curriculum-workflow.mjs";
import { resolveRegularJsonInput } from "../autonomous/verification/regular-json-input.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const MAX_INPUT_LENGTH = 250000;
const OUTPUT_ROOT = "artifacts/autonomous/workflows";

function parseArgs(argv) {
  const args = {};
  for (let index = 0; index < argv.length; index += 1) {
    const key = argv[index];
    if (!["--input", "--output"].includes(key)) throw new Error("Unknown argument: " + key);
    const value = argv[index + 1];
    if (!value || value.startsWith("--")) throw new Error("Missing value for " + key);
    args[key.slice(2)] = value;
    index += 1;
  }
  if (!args.input) throw new Error("--input is required");
  return args;
}

function assertInside(root, absolutePath, allowedRoot, label, allowEqual = false) {
  const relativePath = relative(resolve(root, allowedRoot), absolutePath);
  if ((!relativePath && !allowEqual) || relativePath === ".." ||
      relativePath.startsWith(".." + sep) || isAbsolute(relativePath)) {
    throw new Error(label + " must be inside " + allowedRoot);
  }
}

export async function buildAgentCurriculumWorkflowArtifact({
  root = ROOT,
  inputPath,
  outputPath = OUTPUT_ROOT + "/curriculum-workflow.json"
} = {}) {
  if (typeof inputPath !== "string" || !inputPath.trim() || isAbsolute(inputPath)) {
    throw new TypeError("Input must be a relative repository path");
  }
  if (typeof outputPath !== "string" || !outputPath.trim() || isAbsolute(outputPath)) {
    throw new TypeError("Output must be a relative repository path");
  }

  const repositoryRoot = await realpath(root);
  const absoluteInput = resolve(repositoryRoot, inputPath);
  assertInside(repositoryRoot, absoluteInput, ".", "Input");
  const actualInput = await resolveRegularJsonInput(absoluteInput, "Input file");
  const inputRelative = relative(repositoryRoot, actualInput);
  if (!inputRelative || inputRelative === ".." || inputRelative.startsWith(".." + sep) ||
      isAbsolute(inputRelative)) {
    throw new Error("Input must resolve inside the repository");
  }

  const source = await readFile(actualInput, "utf8");
  if (source.length > MAX_INPUT_LENGTH) {
    throw new RangeError("Input exceeds 250000 characters");
  }
  let batchBrief;
  try {
    batchBrief = JSON.parse(source);
  } catch (error) {
    throw new Error("Invalid JSON: " + error.message);
  }
  if (!batchBrief || typeof batchBrief !== "object" || Array.isArray(batchBrief)) {
    throw new TypeError("Input must be a bs_ads_agent_batch_unit_brief JSON object");
  }

  const workflow = buildAgentCurriculumWorkflow({ batchBrief });
  const absoluteOutput = resolve(repositoryRoot, outputPath);
  assertInside(repositoryRoot, absoluteOutput, OUTPUT_ROOT, "Output");
  await mkdir(dirname(absoluteOutput), { recursive: true });
  const actualOutputDirectory = await realpath(dirname(absoluteOutput));
  assertInside(repositoryRoot, actualOutputDirectory, OUTPUT_ROOT, "Output directory", true);
  await writeFile(absoluteOutput, JSON.stringify(workflow, null, 2) + "\n", "utf8");

  return {
    kind: workflow.kind,
    status: workflow.status,
    language: workflow.scope.language,
    level: workflow.scope.level,
    unitCount: workflow.metrics.unitCount,
    draftPromptCount: workflow.metrics.draftPromptCount,
    independentReviewPromptCount: workflow.metrics.independentReviewPromptCount,
    providerCalls: workflow.safety.providerCalls,
    networkRequests: workflow.safety.networkRequests,
    output: relative(repositoryRoot, absoluteOutput)
  };
}

export async function runAgentCurriculumWorkflowCli(argv = process.argv.slice(2), root = ROOT) {
  const args = parseArgs(argv);
  return buildAgentCurriculumWorkflowArtifact({
    root,
    inputPath: args.input,
    outputPath: args.output ?? OUTPUT_ROOT + "/curriculum-workflow.json"
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  runAgentCurriculumWorkflowCli().then(result => {
    process.stdout.write(JSON.stringify(result) + "\n");
  }).catch(error => {
    process.stderr.write(JSON.stringify({
      status: "failed",
      error: String(error?.message ?? error)
    }) + "\n");
    process.exitCode = 1;
  });
}
