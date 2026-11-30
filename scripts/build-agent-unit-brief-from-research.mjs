#!/usr/bin/env node
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, relative, resolve, sep, isAbsolute } from "node:path";
import { fileURLToPath } from "node:url";
import { buildAgentUnitBriefFromResearch } from "../autonomous/curriculum/agent-unit-brief-from-research.mjs";
import { resolveRegularJsonInput } from "../autonomous/verification/regular-json-input.mjs";
import { resolveRegularJsonInput } from "../autonomous/verification/regular-json-input.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const MAX_INPUT_LENGTH = 250000;

function parseArgs(argv) {
  const args = {};
  for (let i=0;i<argv.length;i+=1) {
    const key = argv[i];
    if (!["--input","--output"].includes(key)) throw new Error("Unknown argument: " + key);
    const value = argv[i+1];
    if (!value || value.startsWith("--")) throw new Error("Missing value for " + key);
    args[key.slice(2)] = value; i += 1;
  }
  return args;
}
function inside(root, candidate, allowedPrefix=".") {
  const rel = relative(resolve(root,allowedPrefix),candidate);
  return rel && rel !== ".." && !rel.startsWith(".." + sep) && !isAbsolute(rel);
}
async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.input) throw new Error("--input is required");
  if (isAbsolute(args.input)) throw new TypeError("Input must be a relative repository path");
  const inputPath = resolve(ROOT,args.input);
  if (!inside(ROOT,inputPath)) throw new Error("Input must be inside the repository");
  const actualInput = await resolveRegularJsonInput(inputPath, "Input file");
  const source = await readFile(actualInput,"utf8");
  if (source.length > MAX_INPUT_LENGTH) throw new RangeError("Input exceeds 250000 characters");
  let input; try { input = JSON.parse(source); } catch(error) { throw new Error("Invalid JSON: " + error.message); }
  const outputRelative = args.output ?? "artifacts/autonomous/research/unit-brief.json";
  const outputPath = resolve(ROOT,outputRelative);
  if (!inside(ROOT,outputPath,"artifacts/autonomous")) throw new Error("Output must be inside artifacts/autonomous");
  const brief = buildAgentUnitBriefFromResearch(input);
  await mkdir(dirname(outputPath),{recursive:true});
  await writeFile(outputPath,JSON.stringify(brief,null,2)+"\n","utf8");
  process.stdout.write(JSON.stringify({
    system:"BS-ADS", kind:brief.kind, status:brief.status, language:brief.language,
    level:brief.level, unitNumber:brief.unit.unitNumber,
    evidenceCount:brief.sourceResearch.evidenceCount, certification:brief.certification,
    output:relative(ROOT,outputPath)
  })+"\n");
}
main().catch(error => {
  process.stderr.write(JSON.stringify({status:"failed",error:String(error?.message ?? error)})+"\n");
  process.exitCode=1;
});
