#!/usr/bin/env node
import { mkdir, readFile, realpath, writeFile } from "node:fs/promises";
import { dirname, isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { validateCurriculumReview } from "../autonomous/verification/curriculum-review-validator.mjs";
import { resolveRegularJsonInput } from "../autonomous/verification/regular-json-input.mjs";
import { resolveRegularJsonInput } from "../autonomous/verification/regular-json-input.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUTPUT_ROOT = "artifacts/autonomous/reviews";
const MAX_INPUT_LENGTH = 250000;
function parseArgs(argv) {
  const args = {};
  for (let index = 0; index < argv.length; index += 1) {
    const key = argv[index];
    if (!["--proposal", "--review", "--output"].includes(key)) throw new Error("Unknown argument: " + key);
    const value = argv[index + 1];
    if (!value || value.startsWith("--")) throw new Error("Missing value for " + key);
    args[key.slice(2)] = value; index += 1;
  }
  if (!args.proposal || !args.review) throw new Error("--proposal and --review are required");
  return args;
}
function assertInside(root, candidate, allowedRoot, label, allowEqual = false) {
  const rel = relative(resolve(root, allowedRoot), candidate);
  if ((!rel && !allowEqual) || rel === ".." || rel.startsWith(".." + sep) || isAbsolute(rel)) {
    throw new Error(label + " must be inside " + allowedRoot);
  }
}
async function readJson(root, relativePath, label) {
  if (isAbsolute(relativePath)) throw new Error(label + " must be a relative repository path");
  const actual = await resolveRegularJsonInput(resolve(root, relativePath), label);
  assertInside(root, actual, ".", label);
  const source = await readFile(actual, "utf8");
  if (source.length > MAX_INPUT_LENGTH) throw new RangeError(label + " exceeds 250000 characters");
  try { return JSON.parse(source); } catch (error) { throw new Error(label + " contains invalid JSON: " + error.message); }
}
export async function runAgentCurriculumReviewValidationCli(argv = process.argv.slice(2), root = ROOT) {
  const args = parseArgs(argv); const repositoryRoot = await realpath(root);
  const [proposal, review] = await Promise.all([
    readJson(repositoryRoot, args.proposal, "Proposal"), readJson(repositoryRoot, args.review, "Review")
  ]);
  const report = validateCurriculumReview({ proposal, review });
  const outputPath = resolve(repositoryRoot, args.output ?? OUTPUT_ROOT + "/validation-report.json");
  assertInside(repositoryRoot, outputPath, OUTPUT_ROOT, "Output");
  await mkdir(dirname(outputPath), { recursive: true });
  const outputDirectory = await realpath(dirname(outputPath));
  assertInside(repositoryRoot, outputDirectory, OUTPUT_ROOT, "Output directory", true);
  await writeFile(outputPath, JSON.stringify(report, null, 2) + "\n", "utf8");
  return { kind: report.kind, status: report.status, gate: report.gate, issueCount: report.issueCount,
    proposalSha256: report.proposalSha256, output: relative(repositoryRoot, outputPath) };
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  runAgentCurriculumReviewValidationCli().then(result => {
    process.stdout.write(JSON.stringify(result) + "\n");
    if (result.status !== "passed") process.exitCode = 1;
  }).catch(error => {
    process.stderr.write(JSON.stringify({ status: "failed", error: String(error?.message ?? error) }) + "\n");
    process.exitCode = 1;
  });
}
