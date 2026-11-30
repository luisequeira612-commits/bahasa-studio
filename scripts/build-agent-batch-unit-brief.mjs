#!/usr/bin/env node
import { mkdir, readFile, realpath, writeFile } from "node:fs/promises";
import { resolveRegularJsonInput } from "../autonomous/verification/regular-json-input.mjs";
import { dirname, relative, resolve, sep, isAbsolute } from "node:path";
import { fileURLToPath } from "node:url";
import { buildAgentBatchUnitBrief } from "../autonomous/curriculum/agent-batch-unit-brief.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const MAX_INPUT_LENGTH = 250000;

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
  return args;
}

async function resolveInside(root, path, label, allowedPrefix) {
  if (typeof path !== "string" || !path.trim() || isAbsolute(path)) {
    throw new TypeError(label + " must be a relative repository path");
  }
  const absolute = resolve(root, path);
  const lexical = relative(resolve(root, allowedPrefix), absolute);
  if (!lexical || lexical === ".." || lexical.startsWith(".." + sep) || isAbsolute(lexical)) {
    throw new Error(label + " must be inside " + allowedPrefix);
  }
  return absolute;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.input) throw new Error("--input is required");
  const inputPath = await resolveInside(ROOT, args.input, "Input", ".");
  const realRoot = await realpath(ROOT);
  const realInput = await resolveRegularJsonInput(inputPath, "Input file");
  const resolvedInput = relative(realRoot, realInput);
  if (!resolvedInput || resolvedInput === ".." || resolvedInput.startsWith(".." + sep) || isAbsolute(resolvedInput)) {
    throw new Error("Input must resolve inside the repository");
  }
  const source = await readFile(realInput, "utf8");
  if (source.length > MAX_INPUT_LENGTH) throw new RangeError("Input exceeds 250000 characters");
  let input;
  try { input = JSON.parse(source); }
  catch (error) { throw new Error("Invalid JSON: " + error.message); }
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new TypeError("Input must be an object with unitBriefs");
  }

  const brief = buildAgentBatchUnitBrief({ unitBriefs: input.unitBriefs });
  const outputRelative = args.output ?? "artifacts/autonomous/batch-unit-brief.json";
  const outputPath = await resolveInside(ROOT, outputRelative, "Output", "artifacts/autonomous");
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, JSON.stringify(brief, null, 2) + "\n", "utf8");
  process.stdout.write(JSON.stringify({
    system: "BS-ADS",
    kind: brief.kind,
    status: brief.status,
    language: brief.scope.language,
    level: brief.scope.level,
    unitCount: brief.scope.unitCount,
    warnings: brief.warnings.length,
    output: relative(ROOT, outputPath)
  }) + "\n");
}

main().catch(error => {
  process.stderr.write(JSON.stringify({ status: "failed", error: String(error?.message ?? error) }) + "\n");
  process.exitCode = 1;
});
