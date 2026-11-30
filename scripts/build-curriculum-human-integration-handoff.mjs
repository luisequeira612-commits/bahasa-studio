#!/usr/bin/env node
import { createHash } from "node:crypto";
import { lstat, mkdir, readFile, realpath, writeFile } from "node:fs/promises";
import { dirname, isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { buildCurriculumHumanIntegrationHandoff } from "../autonomous/curriculum/agent-curriculum-human-integration-handoff.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUTPUT_ROOT = "artifacts/autonomous/releases";
const MAX_INPUT_LENGTH = 5000000;

function parseArgs(argv) {
  const args = {};
  for (let index = 0; index < argv.length; index += 1) {
    const key = argv[index];
    if (!["--assembly-report", "--run-id"].includes(key)) throw new Error("Unknown argument: " + key);
    const value = argv[index + 1];
    if (!value || value.startsWith("--")) throw new Error("Missing value for " + key);
    args[key.slice(2)] = value;
    index += 1;
  }
  if (!args["assembly-report"]) throw new Error("--assembly-report is required");
  if (args["run-id"] && !/^\d{1,30}$/.test(args["run-id"])) throw new TypeError("--run-id must contain 1-30 decimal digits");
  return args;
}
function isInside(root, candidate) {
  const rel = relative(root, candidate);
  return rel !== "" && rel !== ".." && !rel.startsWith(".." + sep) && !isAbsolute(rel);
}
async function readJson(root, relativePath) {
  if (typeof relativePath !== "string" || !relativePath.trim() || isAbsolute(relativePath)) {
    throw new TypeError("Assembly report must be a relative repository path");
  }
  const absolute = resolve(root, relativePath);
  if (!isInside(root, absolute)) throw new Error("Assembly report must be inside the repository");
  const info = await lstat(absolute);
  if (info.isSymbolicLink() || !info.isFile()) throw new Error("Assembly report must be a regular file, not a symlink");
  const actual = await realpath(absolute);
  if (!isInside(root, actual)) throw new Error("Assembly report must resolve inside the repository");
  const source = await readFile(actual, "utf8");
  if (source.length > MAX_INPUT_LENGTH) throw new RangeError("Assembly report exceeds 5000000 characters");
  try { return JSON.parse(source); }
  catch (error) { throw new Error("Assembly report contains invalid JSON: " + error.message); }
}
async function rejectSymlinkOrEscape(target, allowedRoot, label) {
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

export async function buildCurriculumHumanIntegrationHandoffArtifact({
  root = ROOT,
  assemblyReportPath,
  runId,
  outputPath = OUTPUT_ROOT + "/handoff-report.json"
} = {}) {
  if (runId !== undefined && (typeof runId !== "string" || !/^\d{1,30}$/.test(runId))) {
    throw new TypeError("runId must contain 1-30 decimal digits");
  }
  const realRoot = await realpath(root);
  const assemblyReport = await readJson(realRoot, assemblyReportPath);
  const realAssemblyPath = await realpath(resolve(realRoot, assemblyReportPath));
  const handoff = buildCurriculumHumanIntegrationHandoff({ assemblyReport });
  const allowedRoot = resolve(realRoot, OUTPUT_ROOT);
  const absoluteOutput = resolve(realRoot, outputPath);
  if (!isInside(allowedRoot, absoluteOutput)) throw new Error("Output must be inside " + OUTPUT_ROOT);
  if (absoluteOutput === realAssemblyPath) throw new Error("Output path must be different from the assembly report input");
  await mkdir(dirname(absoluteOutput), { recursive: true });
  const realAllowedRoot = await realpath(allowedRoot);
  if (!isInside(realRoot, realAllowedRoot)) throw new Error("Handoff artifact root must resolve inside the repository");
  const realOutputDirectory = await realpath(dirname(absoluteOutput));
  if (realOutputDirectory !== realAllowedRoot && !isInside(realAllowedRoot, realOutputDirectory)) {
    throw new Error("Output directory must resolve inside " + OUTPUT_ROOT);
  }
  await rejectSymlinkOrEscape(absoluteOutput, realAllowedRoot, "Output file");

  let candidateDirectory = null;
  if (handoff.candidate || handoff.files) {
    const id = runId ?? createHash("sha256").update(JSON.stringify(handoff.manifest)).digest("hex").slice(0, 16);
    const relativeCandidate = OUTPUT_ROOT + "/candidate/" + id;
    const absoluteCandidate = resolve(realRoot, relativeCandidate);
    if (!isInside(allowedRoot, absoluteCandidate)) throw new Error("Candidate directory must be inside " + OUTPUT_ROOT);
    await mkdir(dirname(absoluteCandidate), { recursive: true });
    await rejectSymlinkOrEscape(dirname(absoluteCandidate), realAllowedRoot, "Candidate parent");
    await mkdir(absoluteCandidate, { recursive: true });
    const realCandidate = await realpath(absoluteCandidate);
    if (!isInside(realAllowedRoot, realCandidate)) throw new Error("Candidate directory must resolve inside " + OUTPUT_ROOT);
    for (const file of handoff.files) {
      if (!/^(manifest|README|gate-report)\.json$/.test(file.fileName) &&
          !/^unit-\d{3}\.json$/.test(file.fileName) &&
          file.fileName !== "README.txt") throw new TypeError("Unsafe handoff filename");
      const target = resolve(realCandidate, file.fileName);
      await rejectSymlinkOrEscape(target, realCandidate, "Candidate file");
      await writeFile(target, file.content, "utf8");
    }
    candidateDirectory = relative(realRoot, realCandidate);
  }
  const { files: _files, ...handoffReport } = handoff;
  await writeFile(absoluteOutput, JSON.stringify(handoffReport, null, 2) + "\n", "utf8");
  return {
    kind: handoff.kind,
    status: handoff.status,
    gate: handoff.gate,
    unitCount: handoff.manifest?.summary.unitCount ?? 0,
    deterministicErrors: handoff.manifest?.summary.deterministicErrors ?? null,
    deterministicWarnings: handoff.manifest?.summary.deterministicWarnings ?? null,
    candidateDirectory,
    output: relative(realRoot, absoluteOutput),
    certification: handoff.certification,
    humanApprovalRequired: handoff.humanApprovalRequired
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const args = parseArgs(process.argv.slice(2));
  buildCurriculumHumanIntegrationHandoffArtifact({
    assemblyReportPath: args["assembly-report"],
    runId: args["run-id"]
  }).then(result => {
    process.stdout.write(JSON.stringify(result) + "\n");
    if (result.status !== "ready_for_human_integration_review") process.exitCode = 1;
  }).catch(error => {
    process.stderr.write(JSON.stringify({ status: "failed", error: String(error?.message ?? error) }) + "\n");
    process.exitCode = 1;
  });
}
