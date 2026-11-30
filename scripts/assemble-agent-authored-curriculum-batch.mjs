#!/usr/bin/env node
import { createHash } from "node:crypto";
import { lstat, mkdir, readFile, readdir, realpath, writeFile } from "node:fs/promises";
import { dirname, isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { assembleAgentAuthoredCurriculumBatch } from "../autonomous/curriculum/agent-authored-curriculum-batch-assembler.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUTPUT_ROOT = "artifacts/autonomous/workflows/authored-batch";
const MAX_FILE_LENGTH = 256000;
const MAX_TOTAL_LENGTH = 2000000;

function parseArgs(argv) {
  const args = {};
  for (let index = 0; index < argv.length; index += 1) {
    const key = argv[index];
    if (!["--workflow", "--proposals-dir", "--run-id"].includes(key)) throw new Error("Unknown argument: " + key);
    const value = argv[index + 1];
    if (!value || value.startsWith("--")) throw new Error("Missing value for " + key);
    args[key.slice(2)] = value;
    index += 1;
  }
  if (!args.workflow || !args["proposals-dir"]) throw new Error("--workflow and --proposals-dir are required");
  if (args["run-id"] && !/^\d{1,30}$/.test(args["run-id"])) throw new TypeError("--run-id must contain 1-30 decimal digits");
  return args;
}
function isInside(root, candidate) {
  const rel = relative(root, candidate);
  return rel !== "" && rel !== ".." && !rel.startsWith(".." + sep) && !isAbsolute(rel);
}
async function readJsonFile(root, relativePath, label, maxLength = MAX_FILE_LENGTH) {
  if (typeof relativePath !== "string" || !relativePath.trim() || isAbsolute(relativePath)) throw new TypeError(label + " must be a relative repository path");
  const absolute = resolve(root, relativePath);
  if (!isInside(root, absolute)) throw new Error(label + " must be inside the repository");
  const info = await lstat(absolute);
  if (info.isSymbolicLink() || !info.isFile()) throw new Error(label + " must be a regular file, not a symlink");
  const actual = await realpath(absolute);
  if (!isInside(root, actual)) throw new Error(label + " must resolve inside the repository");
  const source = await readFile(actual, "utf8");
  if (source.length > maxLength) throw new RangeError(label + " exceeds the allowed character limit");
  try { return JSON.parse(source); } catch (error) { throw new Error(label + " contains invalid JSON: " + error.message); }
}
async function readProposalDirectory(root, relativePath) {
  if (typeof relativePath !== "string" || !relativePath.trim() || isAbsolute(relativePath)) throw new TypeError("Proposals directory must be a relative repository path");
  const absolute = resolve(root, relativePath);
  if (!isInside(root, absolute)) throw new Error("Proposals directory must be inside the repository");
  const info = await lstat(absolute);
  if (info.isSymbolicLink() || !info.isDirectory()) throw new Error("Proposals directory must be a real directory, not a symlink");
  const actualDirectory = await realpath(absolute);
  if (!isInside(root, actualDirectory)) throw new Error("Proposals directory must resolve inside the repository");
  const entries = (await readdir(actualDirectory, { withFileTypes: true }))
    .filter(entry => entry.name.toLowerCase().endsWith(".json"))
    .sort((a, b) => a.name.localeCompare(b.name));
  if (entries.length > 20) throw new RangeError("At most 20 proposal JSON files are allowed");
  const proposalFiles = [];
  let totalLength = 0;
  for (const entry of entries) {
    const filePath = resolve(actualDirectory, entry.name);
    const fileInfo = await lstat(filePath);
    if (fileInfo.isSymbolicLink() || !fileInfo.isFile()) throw new Error("Proposal file " + entry.name + " must be a regular file, not a symlink");
    const source = await readFile(filePath, "utf8");
    if (source.length > MAX_FILE_LENGTH) throw new RangeError("Proposal file " + entry.name + " exceeds 256000 characters");
    totalLength += source.length;
    if (totalLength > MAX_TOTAL_LENGTH) throw new RangeError("Proposal files exceed 2000000 characters in total");
    let proposal;
    try { proposal = JSON.parse(source); } catch { proposal = null; }
    proposalFiles.push({ fileName: entry.name, proposal });
  }
  return { proposalFiles, actualDirectory };
}
async function rejectOutput(target, allowedRoot, label) {
  try {
    const info = await lstat(target);
    if (info.isSymbolicLink()) throw new Error(label + " must not be a symbolic link");
    const actual = await realpath(target);
    if (!isInside(allowedRoot, actual)) throw new Error(label + " must resolve inside the artifact directory");
  } catch (error) {
    if (error?.code !== "ENOENT") throw error;
  }
}

export async function assembleAgentAuthoredCurriculumBatchArtifact({
  root = ROOT, workflowPath, proposalsDirectory, runId
} = {}) {
  if (runId !== undefined && (typeof runId !== "string" || !/^\d{1,30}$/.test(runId))) throw new TypeError("runId must contain 1-30 decimal digits");
  const realRoot = await realpath(root);
  const [workflow, proposalData] = await Promise.all([
    readJsonFile(realRoot, workflowPath, "Workflow", MAX_TOTAL_LENGTH),
    readProposalDirectory(realRoot, proposalsDirectory)
  ]);
  const realWorkflowPath = await realpath(resolve(realRoot, workflowPath));
  if (isInside(proposalData.actualDirectory, realWorkflowPath)) throw new Error("Workflow input must be outside the proposal input directory");
  const assembly = assembleAgentAuthoredCurriculumBatch({ workflow, proposalFiles: proposalData.proposalFiles });
  const id = runId ?? createHash("sha256").update(JSON.stringify({ workflow, proposalFiles: proposalData.proposalFiles })).digest("hex").slice(0, 16);
  const allowedRoot = resolve(realRoot, OUTPUT_ROOT);
  const outputDirectory = resolve(realRoot, OUTPUT_ROOT + "/" + id);
  if (!isInside(allowedRoot, outputDirectory)) throw new Error("Output directory must be inside " + OUTPUT_ROOT);
  if (isInside(proposalData.actualDirectory, outputDirectory)) throw new Error("Output directory must be outside the proposal input directory");
  await mkdir(dirname(outputDirectory), { recursive: true });
  const realAllowedRoot = await realpath(allowedRoot);
  if (!isInside(realRoot, realAllowedRoot)) throw new Error("Output root must resolve inside the repository");
  await rejectOutput(dirname(outputDirectory), resolve(realRoot, "artifacts/autonomous/workflows"), "Output parent");
  await mkdir(outputDirectory, { recursive: true });
  await rejectOutput(outputDirectory, realAllowedRoot, "Output directory");
  const realOutputDirectory = await realpath(outputDirectory);
  if (!isInside(realAllowedRoot, realOutputDirectory)) throw new Error("Output directory must resolve inside " + OUTPUT_ROOT);
  const reportPath = resolve(realOutputDirectory, "assembly-report.json");
  const batchPath = resolve(realOutputDirectory, "curriculum-batch.json");
  await rejectOutput(reportPath, realOutputDirectory, "Report file");
  await rejectOutput(batchPath, realOutputDirectory, "Batch file");
  await writeFile(reportPath, JSON.stringify(assembly, null, 2) + "\n", "utf8");
  if (assembly.status === "ready_for_independent_review") {
    await writeFile(batchPath, JSON.stringify(assembly.batch, null, 2) + "\n", "utf8");
  }
  return {
    kind: assembly.kind,
    status: assembly.status,
    gate: assembly.gate,
    taskCount: assembly.summary.taskCount,
    proposalFileCount: assembly.summary.proposalFileCount,
    matchedProposalCount: assembly.summary.matchedProposalCount,
    outputDirectory: relative(realRoot, realOutputDirectory),
    report: relative(realRoot, reportPath),
    batch: assembly.status === "ready_for_independent_review" ? relative(realRoot, batchPath) : null,
    certification: assembly.certification
  };
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const args = parseArgs(process.argv.slice(2));
  assembleAgentAuthoredCurriculumBatchArtifact({
    workflowPath: args.workflow,
    proposalsDirectory: args["proposals-dir"],
    runId: args["run-id"]
  }).then(result => {
    process.stdout.write(JSON.stringify(result) + "\n");
    if (result.status !== "ready_for_independent_review") process.exitCode = 1;
  }).catch(error => {
    process.stderr.write(JSON.stringify({ status: "failed", error: String(error?.message ?? error) }) + "\n");
    process.exitCode = 1;
  });
}
