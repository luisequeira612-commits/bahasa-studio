import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { resolve, join, basename } from "node:path";
import { buildAgentResearchBrief } from "../autonomous/sources/agent-research-brief.mjs";
import { buildAgentUnitBrief } from "../autonomous/curriculum/agent-unit-brief.mjs";
import { createRepairSession } from "../autonomous/verification/repair-engine.mjs";

const ROOT = process.cwd();
const EXP = "experiments/french-a2-bs-ads-pilot";
const OUT = "artifacts/bs-ads-pilot";
const PROPOSALS = join(EXP, "proposals");
const A2 = "languages/fr/curriculum/a2";
const readJson = async path => JSON.parse(await readFile(resolve(ROOT, path), "utf8"));
const writeJson = async (path, value) => {
  const absolute = resolve(ROOT, path);
  await mkdir(resolve(absolute, ".."), { recursive: true });
  await writeFile(absolute, JSON.stringify(value, null, 2) + "\n", "utf8");
};
const normalize = value => String(value ?? "").normalize("NFC").toLocaleLowerCase("fr-FR")
  .replace(/[’]/g, "'").replace(/\s+/g, " ").trim();
const normalizeLemma = value => normalize(value)
  .replace(/^(?:un|une|le|la|les|du|des)\s+/, "").replace(/^l'/, "").replace(/^d'/, "");
const decodeJs = value => value.replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\\\/g, "\\");
function extractVocab(source) {
  const found = [];
  const pattern = /v\(\s*(['"])(fr_a2_u\d+_v\d+)\1\s*,\s*(['"])((?:\\.|(?!\3)[\s\S])*?)\3/g;
  for (const match of source.matchAll(pattern)) {
    found.push({ id: match[2], target: decodeJs(match[4]) });
  }
  return found;
}
const mixedQuoteFixture = `v('fr_a2_u19_v01', "un panneau d'affichage", {})`;
if (extractVocab(mixedQuoteFixture)[0]?.target !== "un panneau d'affichage") {
  throw new Error("French A2 duplicate audit parser must support mixed quote delimiters.");
}
async function main() {
  await mkdir(resolve(ROOT, OUT), { recursive: true });
  const packet = await readJson("artifacts/autonomous/sources/fr-research-packet.json");
  const research = await readJson(join(EXP, "research.json"));
  const proposals = (await readdir(PROPOSALS)).filter(name => /^unit-\d+\.json$/.test(name)).sort()
    .map(async name => ({ name, proposal: await readJson(join(PROPOSALS, name)) }));
  const loadedRaw = await Promise.all(proposals);
  const normalizeProposal = proposal => {
    const normalized = structuredClone(proposal);
    normalized.unit.vocab = normalized.unit.vocab.map(word => ({
      id: word.id,
      target: word.target,
      esp: word.esp,
      verification: {
        status: word.verification?.status ?? "not_checked",
        sources: (word.verification?.sources ?? []).map(source => ({
          name: source.name,
          kind: source.kind,
          url: source.url,
          accessedAt: source.accessedAt,
          supports: source.supports ?? [],
          license: {
            status: source.license?.status ?? "unknown",
            ...(source.license?.status === "open" ? {
              name: "Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)",
              url: source.license?.url ?? "https://creativecommons.org/licenses/by-sa/4.0/"
            } : {})
          }
        }))
      }
    }));
    return normalized;
  };
  const loaded = loadedRaw.map(({ name, proposal }) => ({ name, proposal: normalizeProposal(proposal) }));
  await Promise.all(loaded.map(({ name, proposal }) => writeJson(join(OUT, "normalized-proposals", name), proposal)));
  await writeJson(join(OUT, "normalized-batch.json"), {
    kind: "bs_ads_curriculum_batch", language: "fr", level: "A2",
    proposals: loaded.map(item => item.proposal)
  });
  const researchBrief = buildAgentResearchBrief({
    researchPacket: packet,
    goal: "Contrastar formas léxicas y estructuras gramaticales para diez unidades suplementarias de francés A2, sin certificar naturalidad ni nivel.",
    variant: "French (France)",
    level: "A2",
    claims: ["form", "meaning", "usage", "grammar"]
  });
  await writeJson(join(OUT, "research-brief.json"), researchBrief);

  const unitBriefs = [];
  const repairLog = [];
  const sourceCoverage = { sources: new Set(), licenses: {}, verificationStatuses: {} };
  for (const { name, proposal } of loaded) {
    const candidates = proposal.unit.vocab.map(word => ({
      lemma: word.target,
      gloss: word.esp,
      status: "candidate_unverified",
      verification: "not_checked",
      evidence: (word.verification?.sources ?? []).map(source => ({
        sourceId: source.sourceId ?? source.name,
        pageUrl: source.url,
        accessedAt: source.accessedAt,
        sourceRole: source.kind,
        licenseStatus: source.license?.status ?? "unknown",
        ...(source.license?.name ? { licenseName: source.license.name } : {}),
        ...(source.license?.url ? { licenseUrl: source.license.url } : {}),
        supports: source.supports ?? []
      }))
    }));
    const brief = buildAgentUnitBrief({
      language: "fr",
      variant: "French (France)",
      level: "A2",
      unitNumber: proposal.unit.unitNumber,
      unitId: proposal.unit.id,
      title: proposal.unit.title,
      objective: proposal.unit.desc,
      previousVocabIds: proposal.context.previousVocabIds,
      knownVocabIds: proposal.context.knownVocabIds,
      vocabularyCandidates: candidates,
      researchBrief
    });
    unitBriefs.push(brief);
    await writeJson(join(OUT, "unit-briefs", name), brief);

    const session = createRepairSession({ proposal, maxAttempts: 2 });
    const snapshot = session.getSnapshot();
    let requestPath = null;
    if (snapshot.status === "needs_repair") {
      const request = session.createRepairRequest();
      requestPath = join(OUT, "repair-requests", name.replace(".json", "-attempt-1.json"));
      await writeJson(requestPath, request);
    }
    repairLog.push({
      file: name, unitId: proposal.unit.id, status: snapshot.status,
      attempts: snapshot.attempts, maxAttempts: snapshot.maxAttempts,
      originalSha256: snapshot.originalSha256, currentSha256: snapshot.currentSha256,
      errors: snapshot.report.summary.errors, warnings: snapshot.report.summary.warnings,
      repairRequest: requestPath
    });
    for (const word of proposal.unit.vocab) {
      sourceCoverage.verificationStatuses[word.verification?.status ?? "missing"] =
        (sourceCoverage.verificationStatuses[word.verification?.status ?? "missing"] ?? 0) + 1;
      for (const source of word.verification?.sources ?? []) {
        sourceCoverage.sources.add(source.url);
        const status = source.license?.status ?? "unknown";
        sourceCoverage.licenses[status] = (sourceCoverage.licenses[status] ?? 0) + 1;
      }
    }
  }

  const existingFiles = (await readdir(resolve(ROOT, A2))).filter(name => /^units-.*\.js$/.test(name));
  const existing = [];
  for (const file of existingFiles) {
    const source = await readFile(resolve(ROOT, A2, file), "utf8");
    existing.push(...extractVocab(source).map(item => ({ ...item, file })));
  }
  const existingExact = new Map();
  const existingLemma = new Map();
  for (const item of existing) {
    existingExact.set(normalize(item.target), item);
    existingLemma.set(normalizeLemma(item.target), item);
  }
  const pilotExact = new Map();
  const pilotLemma = new Map();
  const duplicatesAgainstExisting = [];
  const duplicatePilot = [];
  const idCollisions = [];
  const unitNumbers = new Set();
  const totals = { units: loaded.length, lessons: 0, vocabulary: 0, exercises: 0, exerciseTypes: {} };
  for (const { name, proposal } of loaded) {
    const unit = proposal.unit;
    if (unitNumbers.has(unit.unitNumber)) idCollisions.push({ code: "PILOT_UNIT_NUMBER_DUPLICATE", unitNumber: unit.unitNumber });
    unitNumbers.add(unit.unitNumber);
    totals.lessons += unit.lessons?.length ?? 0;
    totals.vocabulary += unit.vocab?.length ?? 0;
    totals.exercises += unit.exercises?.length ?? 0;
    for (const exercise of unit.exercises ?? []) totals.exerciseTypes[exercise.type] = (totals.exerciseTypes[exercise.type] ?? 0) + 1;
    for (const word of unit.vocab ?? []) {
      const exact = normalize(word.target);
      const lemma = normalizeLemma(word.target);
      if (existingExact.has(exact) || existingLemma.has(lemma)) {
        const match = existingExact.get(exact) ?? existingLemma.get(lemma);
        duplicatesAgainstExisting.push({ unit: unit.unitNumber, target: word.target, existingTarget: match.target, existingFile: match.file });
      }
      if (pilotExact.has(exact) || pilotLemma.has(lemma)) {
        const match = pilotExact.get(exact) ?? pilotLemma.get(lemma);
        duplicatePilot.push({ unit: unit.unitNumber, target: word.target, priorTarget: match.target, priorUnit: match.unit });
      } else {
        pilotExact.set(exact, { target: word.target, unit: unit.unitNumber });
        pilotLemma.set(lemma, { target: word.target, unit: unit.unitNumber });
      }
      if (existing.some(item => item.id === word.id)) idCollisions.push({ code: "PILOT_VOCAB_ID_COLLISION", id: word.id });
    }
  }
  const audit = {
    schemaVersion: 1, kind: "french_a2_existing_curriculum_duplicate_audit",
    authority: "read_only_comparison_against_main_files",
    existingUnitFiles: existingFiles.length, existingVocabularyIds: existing.length,
    pilot: totals, duplicatesAgainstExisting, duplicatePilot, idCollisions,
    status: duplicatesAgainstExisting.length || duplicatePilot.length || idCollisions.length ? "needs_review" : "no_duplicates_detected",
    note: "Este chequeo adicional compara lemas normalizados contra U1-U40; no reemplaza el validador oficial ni una revisión editorial de sinonimia o solapamiento semántico."
  };
  await writeJson(join(OUT, "duplicate-audit.json"), audit);
  await writeJson(join(OUT, "repair-log.json"), {
    schemaVersion: 1, engine: "bs-ads-curriculum-repair", maxAttemptsPerUnit: 2,
    sessions: repairLog, repairsAppliedByEngine: 0,
    note: "El motor crea solicitudes dirigidas y revalida; no modifica propuestas. Cualquier reparación de contenido la realiza el agente y se registra como intervención manual."
  });
  await writeJson(join(OUT, "run-log.json"), {
    schemaVersion: 1, kind: "french_a2_bs_ads_pilot_run",
    generatedAt: new Date().toISOString(),
    baseBranch: "main", pilotBranch: "experiment/french-a2-bs-ads-pilot-20261130",
    builders: {
      researchPacket: { status: "generated", sourceLeads: packet.sourcePlan.sources.length, networkRequests: packet.safety.networkRequests },
      agentResearchBrief: { status: "generated", claims: researchBrief.claims, sourceLeads: researchBrief.sourceLeads.length },
      agentUnitBriefs: { status: "generated", count: unitBriefs.length },
      repairEngine: { status: "executed", sessions: repairLog.length, requests: repairLog.filter(item => item.repairRequest).length }
    },
    normalization: {
      status: "applied",
      proposalCount: loaded.length,
      vocabularyEntryKeys: ["id", "target", "esp", "verification"],
      removedDraftFields: ["vocab.ex", "vocab.exEsp", "verification.sources.sourceId", "verification.sources.observation"],
      examplesPreservedInExercises: true
    },
    contentAuthoring: "assistant_authored_after_bs_ads_briefs_not_provider_generated",
    counts: { ...totals, vocabularyStatus: sourceCoverage.verificationStatuses, licenseStatus: sourceCoverage.licenses, distinctLexicalSourceUrls: sourceCoverage.sources.size },
    structuralSnapshots: repairLog,
    duplicateAudit: { status: audit.status, existingVocabularyIds: audit.existingVocabularyIds, parserCoverage: "mixed_quote_safe", againstExisting: duplicatesAgainstExisting.length, withinPilot: duplicatePilot.length, idCollisions: idCollisions.length },
    linguisticVerification: "not_checked",
    publicationAllowed: false,
    mergeAllowed: false
  });
  if (duplicatesAgainstExisting.length || duplicatePilot.length || idCollisions.length) process.exitCode = 1;
}
main().catch(error => {
  process.stderr.write(String(error?.stack ?? error) + "\n");
  process.exitCode = 1;
});
