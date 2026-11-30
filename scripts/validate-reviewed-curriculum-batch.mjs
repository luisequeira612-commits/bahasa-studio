#!/usr/bin/env node
import { mkdir, readFile, realpath, writeFile } from "node:fs/promises";
import { dirname, isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { validateReviewedCurriculumBatch } from "../autonomous/verification/reviewed-curriculum-batch-validator.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUTPUT_ROOT = "artifacts/autonomous/reviews";
const MAX_INPUT_LENGTH = 2000000;

function parseArgs(argv) {
  const args = {};
  for (let index = 0; index < argv.length; index += 1) {
    const key = argv[index];
    if (key === "--help" || key === "-h") { args.help = true; continue; }
    if (!["--batch", "--reviews", "--output"].includes(key)) throw new Error("Argumento desconocido: " + key);
    const value = argv[index + 1];
    if (!value || value.startsWith("--")) throw new Error("Falta valor para " + key);
    args[key.slice(2)] = value;
    index += 1;
  }
  if (!args.help && (!args.batch || !args.reviews)) throw new Error("--batch y --reviews son obligatorios");
  return args;
}

function assertInside(root, candidate, allowedRoot, label, allowEqual = false) {
  const rel = relative(resolve(root, allowedRoot), candidate);
  if ((!rel && !allowEqual) || rel === ".." || rel.startsWith(".." + sep) || isAbsolute(rel)) {
    throw new Error(label + " debe permanecer dentro de " + allowedRoot);
  }
}

async function readJson(root, relativePath, label) {
  if (isAbsolute(relativePath)) throw new Error(label + " debe ser una ruta relativa al repositorio");
  const unresolved = resolve(root, relativePath);
  const lexical = relative(root, unresolved);
  if (!lexical || lexical === ".." || lexical.startsWith(".." + sep) || isAbsolute(lexical)) {
    throw new Error(label + " debe permanecer dentro del repositorio");
  }
  const actual = await realpath(unresolved);
  assertInside(root, actual, ".", label);
  const source = await readFile(actual, "utf8");
  if (source.length > MAX_INPUT_LENGTH) throw new RangeError(label + " supera 2000000 caracteres");
  try { return JSON.parse(source); }
  catch (error) { throw new Error(label + " contiene JSON inválido: " + error.message); }
}

export async function runReviewedCurriculumBatchValidationCli(argv = process.argv.slice(2), root = ROOT) {
  const args = parseArgs(argv);
  if (args.help) return { help: "Uso: npm run autonomous:reviewed-batch-validate -- --batch <ruta.json> --reviews <ruta.json>" };
  const repositoryRoot = await realpath(root);
  const [batch, reviews] = await Promise.all([
    readJson(repositoryRoot, args.batch, "Batch"),
    readJson(repositoryRoot, args.reviews, "Reviews")
  ]);
  const report = validateReviewedCurriculumBatch({ batch, reviews });
  const outputPath = resolve(repositoryRoot, args.output ?? OUTPUT_ROOT + "/reviewed-batch-validation-report.json");
  assertInside(repositoryRoot, outputPath, OUTPUT_ROOT, "Output");
  await mkdir(dirname(outputPath), { recursive: true });
  const outputDirectory = await realpath(dirname(outputPath));
  assertInside(repositoryRoot, outputDirectory, OUTPUT_ROOT, "Output directory", true);
  try {
    const existingOutput = await realpath(outputPath);
    assertInside(repositoryRoot, existingOutput, OUTPUT_ROOT, "Output");
  } catch (error) {
    if (error?.code !== "ENOENT") throw error;
  }
  await writeFile(outputPath, JSON.stringify(report, null, 2) + "\n", "utf8");
  return {
    kind: report.kind,
    status: report.status,
    gate: report.gate,
    summary: report.summary,
    output: relative(repositoryRoot, outputPath)
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  runReviewedCurriculumBatchValidationCli().then(result => {
    process.stdout.write(JSON.stringify(result) + "\n");
    if (result.status && result.status !== "passed") process.exitCode = 1;
  }).catch(error => {
    process.stderr.write(JSON.stringify({ status: "failed", error: String(error?.message ?? error) }) + "\n");
    process.exitCode = 2;
  });
}
