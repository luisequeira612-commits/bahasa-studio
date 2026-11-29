#!/usr/bin/env node
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { planLinguisticSourceQuery } from "../autonomous/sources/source-query-contract.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const LANGUAGE_LABELS = Object.freeze({
  "pt-BR": "Brazilian Portuguese",
  en: "English",
  it: "Italian",
  fr: "French",
  de: "German",
  nl: "Dutch",
  ru: "Russian",
  ko: "Korean",
  ja: "Japanese",
  zh: "Mandarin Chinese",
  "zh-CN": "Simplified Mandarin Chinese",
  "zh-TW": "Traditional Mandarin Chinese"
});

export function buildLinguisticSourceResearchPacket({ registry, language, resourceTypes = [] } = {}) {
  const plan = planLinguisticSourceQuery({ registry, language, resourceTypes });
  const label = LANGUAGE_LABELS[language] ?? language;
  return {
    schemaVersion: 1,
    kind: "linguistic_source_research_packet",
    mode: "research_guidance_only",
    language,
    languageLabel: label,
    sourcePlan: plan,
    suggestedSearchQueries: [
      label + " dictionary headwords pronunciation usage examples",
      label + " grammar reference morphology syntax official",
      label + " word frequency corpus dataset license",
      label + " parallel sentence corpus examples license",
      label + " learner dictionary CEFR vocabulary list"
    ],
    requiredEvidence: [
      "Record the exact page or dataset URL actually consulted; never cite only a provider homepage when a specific resource exists.",
      "Record the real access date, language variety, lemma, and the claim each source supports.",
      "Use at least two genuinely independent secondary sources before proposing cross_checked; do not infer independence from different URLs alone.",
      "Check the exact dataset version, item-level attribution, license, and redistribution terms separately.",
      "Write original glosses and examples; do not copy dictionary definitions, corpus sentences, or audio."
    ],
    coverageWarning: "A source marked mul is only a multilingual research lead. It does not prove coverage, quality, variant support, or permission for this language.",
    safety: {
      networkRequests: 0,
      ingestionAuthorized: false,
      publicationAllowed: false,
      sourceTextCopyAllowed: false,
      verification: "not_checked"
    }
  };
}

function parseArgs(args) {
  const parsed = {};
  for (let index = 0; index < args.length; index += 1) {
    const key = args[index];
    if (!["--language", "--resource-types", "--output"].includes(key)) {
      throw new Error("Unknown argument: " + key);
    }
    const value = args[index + 1];
    if (!value || value.startsWith("--")) throw new Error("Missing value for " + key);
    parsed[key.slice(2)] = value;
    index += 1;
  }
  if (!parsed.language) throw new Error("--language is required");
  return parsed;
}

function outputPath(value, language) {
  const allowed = resolve(ROOT, "artifacts", "autonomous", "sources");
  const absolute = resolve(ROOT, value ?? ("artifacts/autonomous/sources/" + language + "-research-packet.json"));
  const rel = relative(allowed, absolute);
  if (!rel || rel === ".." || rel.startsWith(".." + sep)) {
    throw new Error("Output must be inside artifacts/autonomous/sources");
  }
  return absolute;
}

export async function runLinguisticSourceResearchPacketCli(args = process.argv.slice(2)) {
  const options = parseArgs(args);
  const registry = JSON.parse(await readFile(resolve(ROOT, "data/linguistic-source-registry.json"), "utf8"));
  const resourceTypes = options["resource-types"]
    ? options["resource-types"].split(",").map(value => value.trim()).filter(Boolean)
    : [];
  const packet = buildLinguisticSourceResearchPacket({
    registry,
    language: options.language,
    resourceTypes
  });
  const destination = outputPath(options.output, options.language);
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, JSON.stringify(packet, null, 2) + "\n", "utf8");
  return {
    kind: packet.kind,
    language: packet.language,
    sourceCount: packet.sourcePlan.sources.length,
    networkRequests: packet.safety.networkRequests,
    ingestionAuthorized: packet.safety.ingestionAuthorized,
    output: relative(ROOT, destination)
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  runLinguisticSourceResearchPacketCli().then(result => {
    process.stdout.write(JSON.stringify(result) + "\n");
  }).catch(error => {
    process.stderr.write(error.message + "\n");
    process.exitCode = 1;
  });
}
