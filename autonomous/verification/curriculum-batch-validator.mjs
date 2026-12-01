import { validateUnitContract } from "./unit-contract-validator.mjs";

const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);
const normalize = value => typeof value === "string"
  ? value.normalize("NFC").trim().replace(/\s+/g, " ").toLocaleLowerCase()
  : "";

function issue(severity, code, path, message) {
  return { severity, code, path, message };
}

export function validateCurriculumBatch(batch) {
  const issues = [];
  if (!isRecord(batch) || batch.kind !== "bs_ads_curriculum_batch" ||
      !Array.isArray(batch.proposals) || batch.proposals.length < 1 ||
      batch.proposals.length > 20) {
    return report(null, null, [], [issue("error", "BATCH_INVALID", "batch",
      "El lote debe contener entre 1 y 20 propuestas curriculum_unit.")]);
  }

  const language = batch.language;
  const level = batch.level;
  if (typeof language !== "string" || !/^[a-z]{2,3}(?:-[A-Za-z0-9]{2,8})?$/.test(language)) {
    issues.push(issue("error", "BATCH_LANGUAGE_INVALID", "language", "Código de idioma inválido."));
  }
  if (!["A1", "A2", "B1", "B2"].includes(level)) {
    issues.push(issue("error", "BATCH_LEVEL_INVALID", "level", "Nivel MCER inválido."));
  }

  const unitIds = new Map();
  const unitNumbers = new Map();
  const vocabIds = new Map();
  const vocabUnitIndexes = new Map();
  const lemmas = new Map();
  const previousByIndex = [];
  let priorIds = new Set();
  let priorUnitNumber = null;

  for (const [index, proposal] of batch.proposals.entries()) {
    const path = "proposals[" + index + "]";
    if (!isRecord(proposal) || proposal.kind !== "curriculum_unit") {
      issues.push(issue("error", "BATCH_PROPOSAL_INVALID", path,
        "Cada elemento debe ser una propuesta curriculum_unit."));
      previousByIndex.push(new Set(priorIds));
      continue;
    }
    if (proposal.language !== language || proposal.level !== level) {
      issues.push(issue("error", "BATCH_SCOPE_MISMATCH", path,
        "Todas las propuestas deben pertenecer al idioma y nivel declarados por el lote."));
    }
    const unit = proposal.unit;
    if (!isRecord(unit)) {
      issues.push(issue("error", "BATCH_UNIT_INVALID", path + ".unit", "Falta unit."));
      previousByIndex.push(new Set(priorIds));
      continue;
    }
    if (typeof unit.id === "string" && unit.id.trim()) {
      if (unitIds.has(unit.id)) {
        issues.push(issue("error", "BATCH_UNIT_ID_DUPLICATE", path + ".unit.id",
          "El ID de unidad también aparece en proposals[" + unitIds.get(unit.id) + "]."));
      } else unitIds.set(unit.id, index);
    }
    if (Number.isInteger(unit.unitNumber)) {
      if (unitNumbers.has(unit.unitNumber)) {
        issues.push(issue("error", "BATCH_UNIT_NUMBER_DUPLICATE", path + ".unit.unitNumber",
          "El número de unidad también aparece en proposals[" + unitNumbers.get(unit.unitNumber) + "]."));
      } else unitNumbers.set(unit.unitNumber, index);
      if (priorUnitNumber !== null && unit.unitNumber <= priorUnitNumber) {
        issues.push(issue("error", "BATCH_UNIT_ORDER_INVALID", path + ".unit.unitNumber",
          "Las unidades del lote deben aparecer en orden estrictamente creciente."));
      }
      priorUnitNumber = unit.unitNumber;
    }
    previousByIndex.push(new Set(priorIds));
    for (const word of Array.isArray(unit.vocab) ? unit.vocab : []) {
      if (!isRecord(word)) continue;
      if (typeof word.id === "string" && word.id.trim()) {
        if (vocabIds.has(word.id)) {
          issues.push(issue("error", "BATCH_VOCAB_ID_DUPLICATE", path + ".unit.vocab",
            "El ID de vocabulario también aparece en proposals[" + vocabIds.get(word.id) + "]."));
        } else vocabIds.set(word.id, index);
        if (!vocabUnitIndexes.has(word.id)) vocabUnitIndexes.set(word.id, index);
        priorIds.add(word.id);
      }
      const lemma = normalize(word.target);
      if (lemma) {
        if (lemmas.has(lemma)) {
          issues.push(issue("warning", "BATCH_LEMMA_REUSED", path + ".unit.vocab",
            "La forma léxica «" + word.target + "» ya aparece en proposals[" + lemmas.get(lemma) +
            "]; revisa duplicación, polisemia y necesidad pedagógica."));
        } else lemmas.set(lemma, index);
      }
    }
  }

  for (const [index, proposal] of batch.proposals.entries()) {
    if (!isRecord(proposal) || !isRecord(proposal.context)) continue;
    for (const field of ["previousVocabIds", "knownVocabIds"]) {
      const values = proposal.context[field];
      if (!Array.isArray(values)) continue;
      for (const [valueIndex, id] of values.entries()) {
        const introducedAt = vocabUnitIndexes.get(id);
        if (introducedAt !== undefined && introducedAt === index) {
          issues.push(issue("error", "BATCH_CURRENT_VOCAB_CONTEXT",
            "proposals[" + index + "].context." + field + "[" + valueIndex + "]",
            "El vocabulario " + id + " se introduce en esta misma unidad y no puede figurar como conocimiento previo."));
        } else if (introducedAt !== undefined && introducedAt > index) {
          issues.push(issue("error", "BATCH_FUTURE_VOCAB_CONTEXT",
            "proposals[" + index + "].context." + field + "[" + valueIndex + "]",
            "El vocabulario " + id + " se introduce en una unidad posterior del lote y no puede figurar como conocido aquí."));
        }
      }
    }
  }

  const unitReports = batch.proposals.map((proposal, index) => {
    if (!isRecord(proposal) || !isRecord(proposal.unit)) return {
      index, status: "needs_repair",
      summary: { errors: 1, warnings: 0, total: 1 },
      issues: [issue("error", "BATCH_PROPOSAL_INVALID", "proposals[" + index + "]",
        "No se pudo validar la unidad porque la propuesta o unit no es un objeto.")]
    };
    const original = isRecord(proposal.context) ? proposal.context : {};
    const prior = new Set([
      ...(Array.isArray(original.previousVocabIds) ? original.previousVocabIds : []),
      ...previousByIndex[index]
    ]);
    const known = new Set([
      ...(Array.isArray(original.knownVocabIds) ? original.knownVocabIds : []),
      ...prior
    ]);
    const context = {
      ...original,
      previousVocabIds: [...prior],
      knownVocabIds: [...known]
    };
    const result = validateUnitContract({ ...proposal, context });
    return { index, ...result };
  });

  const errors = issues.filter(item => item.severity === "error").length +
    unitReports.reduce((sum, item) => sum + item.summary.errors, 0);
  const warnings = issues.filter(item => item.severity === "warning").length +
    unitReports.reduce((sum, item) => sum + item.summary.warnings, 0);
  return {
    schemaVersion: 1,
    kind: "bs_ads_curriculum_batch_report",
    mode: "batch_authoring",
    subject: { language: typeof language === "string" ? language : null,
      level: typeof level === "string" ? level : null, proposalCount: batch.proposals.length },
    status: errors === 0 ? "valid" : "needs_repair",
    issues,
    unitReports,
    summary: { errors, warnings, total: errors + warnings },
    repairAttempts: 0
  };
}

function report(language, level, unitReports, issues) {
  const errors = issues.filter(item => item.severity === "error").length;
  const warnings = issues.filter(item => item.severity === "warning").length;
  return { schemaVersion: 1, kind: "bs_ads_curriculum_batch_report", mode: "batch_authoring",
    subject: { language, level, proposalCount: unitReports.length }, status: "needs_repair",
    issues, unitReports, summary: { errors, warnings, total: errors + warnings }, repairAttempts: 0 };
}
