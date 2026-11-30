#!/usr/bin/env node
import { lstat, mkdir, readFile, readdir, realpath, writeFile } from "node:fs/promises";
import { dirname, isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { assembleReviewedCurriculumBatchFromReviewFiles } from "../autonomous/curriculum/agent-reviewed-curriculum-batch-assembler.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUTPUT_ROOT = "artifacts/autonomous/reviews";
const MAX_FILE_LENGTH = 256000;
const MAX_TOTAL_LENGTH = 2000000;

function parseArgs(argv) {
  const args = {};
  for (let index = 0; index < argv.length; index += 1) {
    const key = argv[index];
    if (!["--batch", "--reviews-dir", "--output"].includes(key)) throw new Error("Unknown argument: " + key);
    const value = argv[index + 1];
    if (!value || value.startsWith("--")) throw new Error("Missing value for " + key);
    args[key.slice(2)] = value;
    index += 1;
  }
  if (!args.batch || !args["reviews-dir"]) throw new Error("--batch and --reviews-dir are required");
  return args;
}
function isInside(root, candidate) {
  const rel = relative(root, candidate);
  return rel !== "" && rel !== ".." && !rel.startsWith(".." + sep) && !isAbsolute(rel);
}
async function readJsonFile(root, relativePath, label, maxLength = MAX_FILE_LENGTH) {
  if (typeof relativePath !== "string" || !relativePath.trim() || isAbsolute(relativePath)) {
    throw new TypeError(label + " must be a relative repository path");
  }
  const absolute = resolve(root, relativePath);
  if (!isInside(root, absolute)) throw new Error(label + " must be inside the repository");
  const info = await lstat(absolute);
  if (info.isSymbolicLink() || !info.isFile()) throw new Error(label + " must be a regular file, not a symlink");
  const actual = await realpath(absolute);
  if (!isInside(root, actual)) throw new Error(label + " must resolve inside the repository");
  const source = await readFile(actual, "utf8");
  if (source.length > maxLength) throw new RangeError(label + " exceeds the allowed character limit");
  try { return JSON.parse(source); }
  catch (error) { throw new Error(label + " contains invalid JSON: " + error.message); }
}
async function readReviewDirectory(root, relativePath) {
  if (typeof relativePath !== "string" || !relativePath.trim() || isAbsolute(relativePath)) {
    throw new TypeError("Reviews directory must be a relative repository path");
  }
  const absolute = resolve(root, relativePath);
  if (!isInside(root, absolute)) throw new Error("Reviews directory must be inside the repository");
  const info = await lstat(absolute);
  if (info.isSymbolicLink() || !info.isDirectory()) throw new Error("Reviews directory must be a real directory, not a symlink");
  const actualDirectory = await realpath(absolute);
  if (!isInside(root, actualDirectory)) throw new Error("Reviews directory must resolve inside the repository");
  const entries = await readdir(actualDirectory, { withFileTypes: true });
  const jsonEntries = entries.filter(entry => entry.name.toLowerCase().endsWith(".json")).sort((a, b) => a.name.localeCompare(b.name));
  if (jsonEntries.length > 20) throw new RangeError("At most 20 review JSON files are allowed");
  const reviewFiles = [];
  let totalLength = 0;
  for (const entry of jsonEntries) {
    const filePath = resolve(actualDirectory, entry.name);
    const fileInfo = await lstat(filePath);
    if (fileInfo.isSymbolicLink() || !fileInfo.isFile()) throw new Error("Review file " + entry.name + " must be a regular file, not a symlink");
    const source = await readFile(filePath, "utf8");
    if (source.length > MAX_FILE_LENGTH) throw new RangeError("Review file " + entry.name + " exceeds 256000 characters");
    totalLength += source.length;
    if (totalLength > MAX_TOTAL_LENGTH) throw new RangeError("Review files exceed 2000000 characters in total");
    let review;
    try { review = JSON.parse(source); } catch { review = null; }
    reviewFiles.push({ fileName: entry.name, review });
  }
  return { reviewFiles, actualDirectory };
}
async function rejectOutput(target, allowedRoot, label) {
  try {
    const info = await lstat(target);
    if (info.isSymbolicLink()) throw new Error(label + " must not be a symbolic link");
    const actual = await realpath(target);
    if (!isInside(allowedRoot, actual)) throw new Error(label + " must resolve inside the artifact directory");
    return actual;
  } catch (error) {
    if (error?.code === "ENOENT") return null;
    throw error;
  }
}

export async function assembleReviewedCurriculumBatchArtifact({
  root = ROOT, batchPath, reviewsDirectory,
  outputPath = OUTPUT_ROOT + "/reviewed-curriculum-batch-assembly.json"
} = {}) {
  const realRoot = await realpath(root);
  const [batch, reviewData] = await Promise.all([
    readJsonFile(realRoot, batchPath, "Batch", MAX_TOTAL_LENGTH),
    readReviewDirectory(realRoot, reviewsDirectory)
  ]);
  const realBatchPath = await realpath(resolve(realRoot, batchPath));
  const allowedRoot = resolve(realRoot, OUTPUT_ROOT);
  const absoluteOutput = resolve(realRoot, outputPath);
  if (!isInside(allowedRoot, absoluteOutput)) throw new Error("Output must be inside " + OUTPUT_ROOT);
  if (absoluteOutput === realBatchPath || isInside(reviewData.actualDirectory, absoluteOutput)) {
    throw new Error("Output path must be different from the batch and outside the review input directory");
  }
  await mkdir(dirname(absoluteOutput), { recursive: true });
  const realAllowedRoot = await realpath(allowedRoot);
  if (!isInside(realRoot, realAllowedRoot)) throw new Error("Review artifact root must resolve inside the repository");
  const realOutputDirectory = await realpath(dirname(absoluteOutput));
  if (realOutputDirectory !== realAllowedRoot && !isInside(realAllowedRoot, realOutputDirectory)) {
    throw new Error("Output directory must resolve inside " + OUTPUT_ROOT);
  }
  await rejectOutput(absoluteOutput, realAllowedRoot, "Output file");
  const report = assembleReviewedCurriculumBatchFromReviewFiles({ batch, reviewFiles: reviewData.reviewFiles });
  await writeFile(absoluteOutput, JSON.stringify(report, null, 2) + "\n", "utf8");
  return {
    kind: report.kind, status: report.status, gate: report.gate,
    proposalCount: report.assembly.proposalCount,
    reviewFileCount: report.assembly.reviewFileCount,
    matchedReviewCount: report.assembly.matchedReviewCount,
    deterministicValidation: report.deterministicValidation?.status ?? null,
    output: relative(realRoot, absoluteOutput),
    certification: report.certification
  };
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const args = parseArgs(process.argv.slice(2));
  assembleReviewedCurriculumBatchArtifact({
    batchPath: args.batch, reviewsDirectory: args["reviews-dir"], outputPath: args.output
  }).then(result => {
    process.stdout.write(JSON.stringify(result) + "\n");
    if (result.status !== "passed") process.exitCode = 1;
  }).catch(error => {
    process.stderr.write(JSON.stringify({ status: "failed", error: String(error?.message ?? error) }) + "\n");
    process.exitCode = 1;
  });
}
