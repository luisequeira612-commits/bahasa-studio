#!/usr/bin/env node
import { createHash } from "node:crypto";
import { lstat, mkdir, readFile, realpath, writeFile } from "node:fs/promises";
import { dirname, isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { buildAgentCurriculumReviewPacket, buildAgentCurriculumReviewPromptPack } from "../autonomous/curriculum/agent-curriculum-review-packet.mjs";
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUTPUT_ROOT = "artifacts/autonomous/reviews";
const MAX_INPUT_LENGTH = 2000000;
function parseArgs(argv) {
  const args = {};
  for (let index = 0; index < argv.length; index += 1) {
    const key = argv[index];
    if (!["--workflow", "--batch", "--output", "--run-id"].includes(key)) throw new Error("Unknown argument: " + key);
    const value = argv[index + 1];
    if (!value || value.startsWith("--")) throw new Error("Missing value for " + key);
    args[key.slice(2)] = value;
    index += 1;
  }
  if (!args.workflow || !args.batch) throw new Error("--workflow and --batch are required");
  if (args["run-id"] && !/^\d{1,30}$/.test(args["run-id"])) throw new TypeError("--run-id must contain 1-30 decimal digits");
  return args;
}
function isInside(root, candidate) {
  const rel = relative(root, candidate);
  return rel !== "" && rel !== ".." && !rel.startsWith(".." + sep) && !isAbsolute(rel);
}
async function readJson(root, relativePath, label) {
  if (typeof relativePath !== "string" || !relativePath.trim() || isAbsolute(relativePath)) throw new TypeError(label + " must be a relative repository path");
  const absolute = resolve(root, relativePath);
  if (!isInside(root, absolute)) throw new Error(label + " must be inside the repository");
  const info = await lstat(absolute);
  if (info.isSymbolicLink() || !info.isFile()) throw new Error(label + " must be a regular file, not a symlink");
  const actual = await realpath(absolute);
  if (!isInside(root, actual)) throw new Error(label + " must resolve inside the repository");
  const source = await readFile(actual, "utf8");
  if (source.length > MAX_INPUT_LENGTH) throw new RangeError(label + " exceeds 2000000 characters");
  try { return JSON.parse(source); } catch (error) { throw new Error(label + " contains invalid JSON: " + error.message); }
}
async function rejectSymlinkOrEscape(target, allowedRoot, label) {
  try {
    const info = await lstat(target);
    if (info.isSymbolicLink()) throw new Error(label + " must not be a symbolic link");
    const actual = await realpath(target);
    if (!isInside(allowedRoot, actual)) throw new Error(label + " must resolve inside the allowed directory");
    return actual;
  } catch (error) {
    if (error?.code === "ENOENT") return null;
    throw error;
  }
}
export async function buildAgentCurriculumReviewPacketArtifact({
  root = ROOT, workflowPath, batchPath,
  outputPath = OUTPUT_ROOT + "/hash-bound-review-packet.json", runId
} = {}) {
  if (runId !== undefined && (typeof runId !== "string" || !/^\d{1,30}$/.test(runId))) throw new TypeError("runId must contain 1-30 decimal digits");
  const realRoot = await realpath(root);
  const [workflow, batch] = await Promise.all([
    readJson(realRoot, workflowPath, "Workflow"),
    readJson(realRoot, batchPath, "Batch")
  ]);
  const [realWorkflow, realBatch] = await Promise.all([
    realpath(resolve(realRoot, workflowPath)),
    realpath(resolve(realRoot, batchPath))
  ]);
  const allowedRoot = resolve(realRoot, OUTPUT_ROOT);
  const absoluteOutput = resolve(realRoot, outputPath);
  if (!isInside(allowedRoot, absoluteOutput)) throw new Error("Output must be inside " + OUTPUT_ROOT);
  await mkdir(dirname(absoluteOutput), { recursive: true });
  const realAllowedRoot = await realpath(allowedRoot);
  if (!isInside(realRoot, realAllowedRoot)) throw new Error("Review artifact root must resolve inside the repository");
  const realOutputDirectory = await realpath(dirname(absoluteOutput));
  if (realOutputDirectory !== realAllowedRoot && !isInside(realAllowedRoot, realOutputDirectory)) throw new Error("Output directory must resolve inside " + OUTPUT_ROOT);
  const realOutput = await rejectSymlinkOrEscape(absoluteOutput, realAllowedRoot, "Output file");
  if (realOutput && (realOutput === realWorkflow || realOutput === realBatch)) {
    throw new Error("Output path must be different from both input paths");
  }
  const packet = buildAgentCurriculumReviewPacket({ workflow, batch });
  const promptPack = buildAgentCurriculumReviewPromptPack({ packet });
  const packId = runId ?? createHash("sha256").update(JSON.stringify(packet)).digest("hex").slice(0, 16);
  const promptDirectoryRelative = OUTPUT_ROOT + "/prompt-pack/" + packId;
  const absolutePromptDirectory = resolve(realRoot, promptDirectoryRelative);
  if (!isInside(allowedRoot, absolutePromptDirectory)) throw new Error("Prompt pack directory must be inside " + OUTPUT_ROOT);
  await mkdir(dirname(absolutePromptDirectory), { recursive: true });
  await rejectSymlinkOrEscape(dirname(absolutePromptDirectory), realAllowedRoot, "Prompt pack parent");
  await mkdir(absolutePromptDirectory, { recursive: true });
  const realPromptDirectory = await realpath(absolutePromptDirectory);
  if (!isInside(realAllowedRoot, realPromptDirectory)) throw new Error("Prompt pack directory must resolve inside " + OUTPUT_ROOT);

  for (const file of promptPack.files) {
    if (!/^(README|unit-\d{3}-independent-review)\.txt$/.test(file.fileName)) throw new TypeError("Unsafe review prompt filename");
    const target = resolve(realPromptDirectory, file.fileName);
    await rejectSymlinkOrEscape(target, realPromptDirectory, "Prompt file");
    await writeFile(target, file.content, "utf8");
  }
  await writeFile(absoluteOutput, JSON.stringify(packet, null, 2) + "\n", "utf8");
  return {
    kind: packet.kind, status: packet.status,
    language: packet.scope.language, level: packet.scope.level,
    proposalCount: packet.summary.proposalCount,
    reviewPromptCount: packet.summary.reviewPromptCount,
    promptFileCount: promptPack.summary.fileCount,
    promptDirectory: relative(realRoot, realPromptDirectory),
    output: relative(realRoot, absoluteOutput),
    certification: packet.certification
  };
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const args = parseArgs(process.argv.slice(2));
  buildAgentCurriculumReviewPacketArtifact({
    workflowPath: args.workflow, batchPath: args.batch,
    outputPath: args.output, runId: args["run-id"]
  }).then(result => process.stdout.write(JSON.stringify(result) + "\n"))
    .catch(error => {
      process.stderr.write(JSON.stringify({ status: "failed", error: String(error?.message ?? error) }) + "\n");
      process.exitCode = 1;
    });
}
