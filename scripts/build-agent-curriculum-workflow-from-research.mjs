#!/usr/bin/env node
import { createHash } from "node:crypto";
import { lstat, mkdir, readFile, realpath, writeFile } from "node:fs/promises";
import { dirname, isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { buildAgentCurriculumWorkflowFromResearch } from "../autonomous/curriculum/agent-curriculum-workflow-from-research.mjs";
import { resolveRegularJsonInput } from "../autonomous/verification/regular-json-input.mjs";
import { buildAgentCurriculumPromptPack } from "../autonomous/curriculum/agent-curriculum-prompt-pack.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUTPUT_ROOT = "artifacts/autonomous/workflows";
const MAX_INPUT_LENGTH = 2000000;
function parseArgs(argv) {
  const args = {};
  for (let index = 0; index < argv.length; index += 1) {
    const key = argv[index];
    if (!["--input", "--output", "--run-id"].includes(key)) throw new Error("Unknown argument: " + key);
    const value = argv[index + 1];
    if (!value || value.startsWith("--")) throw new Error("Missing value for " + key);
    args[key.slice(2)] = value;
    index += 1;
  }
  if (!args.input) throw new Error("--input is required");
  if (args["run-id"] && !/^\d{1,30}$/.test(args["run-id"])) {
    throw new TypeError("--run-id must contain 1-30 decimal digits");
  }
  return args;
}
function isInside(root, candidate) {
  const rel = relative(root, candidate);
  return rel !== "" && rel !== ".." && !rel.startsWith(".." + sep) && !isAbsolute(rel);
}
async function rejectSymlinkOrEscape(targetPath, allowedRoot, label) {
  try {
    const info = await lstat(targetPath);
    if (info.isSymbolicLink()) throw new Error(label + " must not be a symbolic link");
    const actual = await realpath(targetPath);
    if (!isInside(allowedRoot, actual)) throw new Error(label + " must resolve inside the allowed directory");
    return actual;
  } catch (error) {
    if (error?.code === "ENOENT") return null;
    throw error;
  }
}
export async function buildAgentCurriculumWorkflowFromResearchArtifact({
  root = ROOT,
  inputPath,
  outputPath = OUTPUT_ROOT + "/curriculum-workflow-from-research.json",
  runId
} = {}) {
  if (typeof inputPath !== "string" || !inputPath.trim() || isAbsolute(inputPath)) {
    throw new TypeError("Input must be a relative repository path");
  }
  if (typeof outputPath !== "string" || !outputPath.trim() || isAbsolute(outputPath)) {
    throw new TypeError("Output must be a relative repository path");
  }
  if (runId !== undefined && (typeof runId !== "string" || !/^\d{1,30}$/.test(runId))) {
    throw new TypeError("runId must contain 1-30 decimal digits");
  }
  const realRoot = await realpath(root);
  const absoluteInput = resolve(realRoot, inputPath);
  if (!isInside(realRoot, absoluteInput)) throw new Error("Input must be inside the repository");
  const realInput = await resolveRegularJsonInput(absoluteInput, "Input file");
  if (!isInside(realRoot, realInput)) throw new Error("Input must resolve inside the repository");
  const source = await readFile(realInput, "utf8");
  if (source.length > MAX_INPUT_LENGTH) throw new RangeError("Input exceeds 2000000 characters");
  let input;
  try { input = JSON.parse(source); }
  catch (error) { throw new Error("Invalid JSON: " + error.message); }

  const allowedRoot = resolve(realRoot, OUTPUT_ROOT);
  const absoluteOutput = resolve(realRoot, outputPath);
  if (!isInside(allowedRoot, absoluteOutput)) throw new Error("Output must be inside " + OUTPUT_ROOT);
  await mkdir(dirname(absoluteOutput), { recursive: true });
  const realAllowedRoot = await realpath(allowedRoot);
  if (!isInside(realRoot, realAllowedRoot)) throw new Error("Output root must resolve inside the repository");
  const realOutputDirectory = await realpath(dirname(absoluteOutput));
  if (realOutputDirectory !== realAllowedRoot && !isInside(realAllowedRoot, realOutputDirectory)) {
    throw new Error("Output directory must resolve inside " + OUTPUT_ROOT);
  }
  if (realInput === absoluteOutput) throw new Error("Input and output paths must be different");
  await rejectSymlinkOrEscape(absoluteOutput, realAllowedRoot, "Output file");

  const workflow = buildAgentCurriculumWorkflowFromResearch(input);
  const promptPack = buildAgentCurriculumPromptPack({ workflow });
  const packId = runId ?? createHash("sha256").update(JSON.stringify(workflow)).digest("hex").slice(0, 16);
  const promptDirectoryRelative = OUTPUT_ROOT + "/prompt-pack/" + packId;
  const absolutePromptDirectory = resolve(realRoot, promptDirectoryRelative);
  if (!isInside(allowedRoot, absolutePromptDirectory)) throw new Error("Prompt pack directory must be inside " + OUTPUT_ROOT);
  await mkdir(dirname(absolutePromptDirectory), { recursive: true });
  await rejectSymlinkOrEscape(dirname(absolutePromptDirectory), realAllowedRoot, "Prompt pack parent");
  await mkdir(absolutePromptDirectory, { recursive: true });
  const realPromptDirectory = await realpath(absolutePromptDirectory);
  if (!isInside(realAllowedRoot, realPromptDirectory)) throw new Error("Prompt pack directory must resolve inside " + OUTPUT_ROOT);

  for (const file of promptPack.files) {
    if (!/^(README|unit-\d{3}-(draft|independent-review))\.txt$/.test(file.fileName)) {
      throw new TypeError("Unsafe prompt pack filename");
    }
    const target = resolve(realPromptDirectory, file.fileName);
    await rejectSymlinkOrEscape(target, realPromptDirectory, "Prompt file");
    await writeFile(target, file.content, "utf8");
  }
  await writeFile(absoluteOutput, JSON.stringify(workflow, null, 2) + "\n", "utf8");
  return {
    kind: workflow.kind,
    status: workflow.status,
    language: workflow.scope.language,
    level: workflow.scope.level,
    unitCount: workflow.metrics.unitCount,
    draftPromptCount: workflow.metrics.draftPromptCount,
    independentReviewPromptCount: workflow.metrics.independentReviewPromptCount,
    promptFileCount: promptPack.summary.fileCount,
    promptDirectory: relative(realRoot, realPromptDirectory),
    evidenceCount: workflow.sourceResearch.evidenceCount,
    certification: workflow.certification,
    output: relative(realRoot, absoluteOutput)
  };
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const args = parseArgs(process.argv.slice(2));
  buildAgentCurriculumWorkflowFromResearchArtifact({
    inputPath: args.input, outputPath: args.output, runId: args["run-id"]
  }).then(result => process.stdout.write(JSON.stringify(result) + "\n"))
    .catch(error => {
      process.stderr.write(JSON.stringify({ status: "failed", error: String(error?.message ?? error) }) + "\n");
      process.exitCode = 1;
    });
}
