import { createHash } from "node:crypto";
import { validateCurriculumUnits } from "../../scripts/validate-curriculum.mjs";
import { validateVocabularyResearchEvidence } from "../../scripts/vocabulary-research-contract.mjs";

const LEVELS = new Set(["A1", "A2", "B1", "B2"]);
const LANGUAGE_CODE = /^[a-z]{2,3}(?:-[A-Za-z0-9]{2,8})?$/;

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function addIssue(issues, severity, code, path, message) {
  issues.push({ severity, code, path, message });
}

function stableJson(value) {
  if (Array.isArray(value)) {
    return "[" + value.map(stableJson).join(",") + "]";
  }
  if (isRecord(value)) {
    return "{" + Object.keys(value).sort()
      .filter((key) => value[key] !== undefined)
      .map((key) => JSON.stringify(key) + ":" + stableJson(value[key]))
      .join(",") + "}";
  }
  return JSON.stringify(value);
}

const REQUIRED_EXERCISE_CATEGORIES = Object.freeze({
  mc: "multiple_choice",
  translate_es_target: "translation",
  order: "ordering",
});

function collectUnitExerciseEntries(unit) {
  const entries = [];
  for (const [index, exercise] of (Array.isArray(unit.exercises) ? unit.exercises : []).entries()) {
    entries.push({ exercise, path: `unit.exercises[${index}]` });
  }
  for (const [lessonIndex, lesson] of (Array.isArray(unit.lessons) ? unit.lessons : []).entries()) {
    if (!isRecord(lesson) || !Array.isArray(lesson.exercises)) continue;
    for (const [exerciseIndex, exercise] of lesson.exercises.entries()) {
      entries.push({ exercise, path: `unit.lessons[${lessonIndex}].exercises[${exerciseIndex}]` });
    }
  }
  return entries;
}

function collectUnitExercises(unit) {
  return collectUnitExerciseEntries(unit).map(({ exercise }) => exercise);
}

function exerciseCategory(exercise) {
  if (!isRecord(exercise)) return null;
  if (exercise.type === "listen") {
    const hasAudioText = typeof exercise.audioText === "string" && exercise.audioText.trim();
    const hasAnswer = typeof exercise.answer === "string" && exercise.answer.trim();
    return hasAudioText && hasAnswer ? "listening" : null;
  }
  if (Object.hasOwn(REQUIRED_EXERCISE_CATEGORIES, exercise.type)) {
    return REQUIRED_EXERCISE_CATEGORIES[exercise.type];
  }
  if (["write", "writing", "production", "produce"].includes(exercise.type)) return "writing";
  return null;
}

function estimatedExerciseAnswer(exercise) {
  if (Array.isArray(exercise.correctOrder)) return exercise.correctOrder.join(" ");
  if (typeof exercise.modelAnswer === "string") return exercise.modelAnswer;
  if (typeof exercise.answer === "string") return exercise.answer;
  if (Number.isInteger(exercise.answer) && Array.isArray(exercise.options)) {
    return String(exercise.options[exercise.answer] ?? "");
  }
  return "";
}

function isEstimatedFullSentence(exercise) {
  const answer = estimatedExerciseAnswer(exercise).trim();
  return answer.length > 0 && answer.split(/\s+/).filter(Boolean).length >= 2;
}

function validIdList(value, label, issues) {
  if (!Array.isArray(value)) {
    addIssue(issues, "error", "AUTHORING_CONTEXT_INVALID", "context." + label,
      label + " debe ser un array de IDs de vocabulario.");
    return [];
  }
  const result = [];
  const seen = new Set();
  value.forEach((id, index) => {
    if (typeof id !== "string" || !id.trim()) {
      addIssue(issues, "error", "AUTHORING_CONTEXT_INVALID",
        "context." + label + "[" + index + "]", "Cada ID debe ser texto no vacío.");
      return;
    }
    if (seen.has(id)) {
      addIssue(issues, "error", "AUTHORING_CONTEXT_DUPLICATE",
        "context." + label + "[" + index + "]", "El ID está duplicado en el contexto.");
      return;
    }
    seen.add(id);
    result.push(id);
  });
  return result;
}

/**
 * Validates one normalized draft unit without changing the input or applying
 * publication-manifest requirements. The proposal shape is shared by all
 * ChatGPT/GitHub contributors:
 * { kind: "curriculum_unit", language, level, unit, context? }
 */
export function validateUnitContract(proposal) {
  const issues = [];
  const isProposal = isRecord(proposal);
  if (!isProposal) {
    addIssue(issues, "error", "PROPOSAL_INVALID", "proposal",
      "La propuesta debe ser un objeto.");
  }

  const language = isProposal ? proposal.language : undefined;
  const level = isProposal ? proposal.level : undefined;
  const unit = isProposal ? proposal.unit : undefined;
  const context = isProposal && proposal.context !== undefined ? proposal.context : {};

  if (isProposal && proposal.kind !== "curriculum_unit") {
    addIssue(issues, "error", "PROPOSAL_KIND_INVALID", "kind",
      'kind debe ser "curriculum_unit".');
  }
  if (typeof language !== "string" || !LANGUAGE_CODE.test(language)) {
    addIssue(issues, "error", "LANGUAGE_CODE_INVALID", "language",
      "language debe ser un código de idioma válido.");
  }
  if (!LEVELS.has(level)) {
    addIssue(issues, "error", "CEFR_LEVEL_INVALID", "level",
      "level debe ser A1, A2, B1 o B2.");
  }
  if (!isRecord(unit)) {
    addIssue(issues, "error", "UNIT_INVALID", "unit",
      "unit debe ser un objeto normalizado.");
  }
  if (!isRecord(context)) {
    addIssue(issues, "error", "AUTHORING_CONTEXT_INVALID", "context",
      "context debe ser un objeto.");
  }

  if (!isRecord(unit) || !isRecord(context) ||
      typeof language !== "string" || !LANGUAGE_CODE.test(language) ||
      !LEVELS.has(level)) {
    return createReport(language, level, unit, issues);
  }

  const previousVocabIds = validIdList(context.previousVocabIds, "previousVocabIds", issues);
  const knownVocabIds = validIdList(context.knownVocabIds, "knownVocabIds", issues);
  const previous = new Set(previousVocabIds);
  const known = new Set(knownVocabIds);
  for (const id of previous) {
    if (!known.has(id)) {
      addIssue(issues, "error", "AUTHORING_CONTEXT_INCOMPLETE", "context.knownVocabIds",
        "knownVocabIds debe incluir todo el vocabulario introducido previamente: " + id);
    }
  }
  const current = new Set(
    Array.isArray(unit.vocab)
      ? unit.vocab.filter((item) => isRecord(item) && typeof item.id === "string").map((item) => item.id)
      : []
  );

  for (const id of current) {
    if (previous.has(id)) {
      addIssue(issues, "error", "VOCAB_ID_COLLISION", "unit.vocab",
        "El ID de vocabulario ya existe en una unidad anterior: " + id);
    }
  }

  const base = validateCurriculumUnits([unit], {
    language,
    level,
    path: language + "/" + level + "/unit-" + String(unit.unitNumber ?? "unknown")
  });
  issues.push(...base.issues);

  for (const [index, word] of (Array.isArray(unit.vocab) ? unit.vocab : []).entries()) {
    const at = "unit.vocab[" + index + "].verification";
    if (!isRecord(word) || !isRecord(word.verification)) {
      addIssue(issues, "warning", "VOCAB_RESEARCH_PENDING", at,
        "La entrada no tiene evidencia de investigación externa; debe investigarse antes de aprobar el vocabulario.");
    } else {
      issues.push(...validateVocabularyResearchEvidence(word.verification, at, { includeVerificationContract: false }));
    }
  }

  const lessonCount = Array.isArray(unit.lessons) ? unit.lessons.length : 0;
  if (lessonCount < 5 || lessonCount > 6) {
    addIssue(issues, "error", "LESSON_COUNT_OUT_OF_RANGE", "unit.lessons",
      "Cada unidad nueva debe contener entre 5 y 6 lecciones explícitas; se encontraron " + lessonCount + ".");
  }

  const unitExercises = collectUnitExercises(unit);
  const unitLevelExerciseCount = Array.isArray(unit.exercises) ? unit.exercises.length : 0;
  const lessonExerciseCounts = (Array.isArray(unit.lessons) ? unit.lessons : [])
    .map(lesson => Array.isArray(lesson && lesson.exercises) ? lesson.exercises.length : 0);
  const usesLessonFocusedExerciseStandard = lessonCount >= 5 && lessonCount <= 6 &&
    unitLevelExerciseCount >= 12 && unitLevelExerciseCount <= 14 &&
    lessonExerciseCounts.every(count => count >= 12 && count <= 14);
  if (!usesLessonFocusedExerciseStandard && (unitExercises.length < 14 || unitExercises.length > 22)) {
    addIssue(issues, "error", "UNIT_EXERCISE_COUNT_OUT_OF_RANGE", "unit.exercises",
      "Cada unidad debe cumplir el contrato clásico de 14–22 ejercicios totales o el contrato didáctico de 12–14 ejercicios a nivel de unidad y 12–14 en cada una de sus 5–6 lecciones; se encontraron " + unitExercises.length + ".");
  }
  for (const { exercise, path } of collectUnitExerciseEntries(unit)) {
    if (isRecord(exercise) && exercise.type === "listen") {
      const hasAudioText = typeof exercise.audioText === "string" && exercise.audioText.trim();
      const hasAnswer = typeof exercise.answer === "string" && exercise.answer.trim();
      if (!hasAudioText || !hasAnswer) {
        addIssue(issues, "error", "UNIT_LISTEN_EXERCISE_AUDIO_INVALID", path,
          "Cada ejercicio listen debe incluir audioText y answer no vacíos para que pueda reproducirse y evaluarse.");
      }
    }
  }
  const exerciseCategories = new Set(unitExercises
    .map(exerciseCategory)
    .filter(Boolean));
  if (exerciseCategories.size < 4) {
    addIssue(issues, "error", "UNIT_EXERCISE_TYPE_DIVERSITY_LOW", "unit.exercises",
      "Cada unidad nueva debe cubrir al menos cuatro modalidades: opción múltiple, traducción, ordenación, escucha o escritura; se detectaron " + exerciseCategories.size + ".");
  }
  const sentenceEstimate = unitExercises.filter(exercise =>
    isRecord(exercise) && isEstimatedFullSentence(exercise)
  ).length;
  if (sentenceEstimate < 5) {
    addIssue(issues, "warning", "UNIT_FULL_SENTENCE_ESTIMATE_LOW", "unit.exercises",
      "La estimación estructural detectó menos de cinco respuestas de dos o más palabras (" + sentenceEstimate + "); revisa manualmente las frases completas.");
  }
  const guidedProduction = unitExercises.some(exercise =>
    isRecord(exercise) && ["write", "writing", "production", "produce"].includes(exercise.type) &&
    typeof exercise.hint === "string" && exercise.hint.trim()
  );
  if (!guidedProduction) {
    addIssue(issues, "warning", "UNIT_GUIDED_PRODUCTION_MISSING", "unit.exercises",
      "No se detectó una actividad de producción escrita con una pista hint; comprueba si existe producción original guiada.");
  }

  const lessonTitles = new Set();
  const lessonObjectives = new Set();
  const unitExerciseFingerprints = new Set();
  for (const [index, exercise] of (Array.isArray(unit.exercises) ? unit.exercises : []).entries()) {
    if (!isRecord(exercise)) continue;
    const fingerprint = stableJson(exercise);
    if (unitExerciseFingerprints.has(fingerprint)) {
      addIssue(issues, "warning", "UNIT_EXERCISE_DUPLICATE",
        "unit.exercises[" + index + "]",
        "El ejercicio repite exactamente otro ejercicio de la lista de unidad; comprueba si la repetición es intencional.");
    } else {
      unitExerciseFingerprints.add(fingerprint);
    }
  }
  for (const [index, lesson] of (Array.isArray(unit.lessons) ? unit.lessons : []).entries()) {
    if (!isRecord(lesson)) continue;

    if (typeof lesson.title === "string" && lesson.title.trim()) {
      const title = lesson.title.normalize("NFC").trim().replace(/\s+/g, " ").toLocaleLowerCase();
      if (lessonTitles.has(title)) {
        addIssue(issues, "warning", "LESSON_TITLE_DUPLICATE", "unit.lessons[" + index + "].title",
          "El título de la lección se repite; comprueba que no sean lecciones redundantes.");
      }
      lessonTitles.add(title);
    }

    if (typeof lesson.objective === "string" && lesson.objective.trim()) {
      const objective = lesson.objective.normalize("NFC").trim().replace(/\s+/g, " ").toLocaleLowerCase();
      if (lessonObjectives.has(objective)) {
        addIssue(issues, "warning", "LESSON_OBJECTIVE_DUPLICATE", "unit.lessons[" + index + "].objective",
          "El objetivo de aprendizaje se repite; comprueba que las lecciones desarrollen resultados distintos.");
      }
      lessonObjectives.add(objective);
    }

    if (!Array.isArray(lesson.exercises) || lesson.exercises.length === 0) {
      addIssue(issues, "error", "LESSON_EXERCISES_MISSING", "unit.lessons[" + index + "].exercises",
        "Cada lección debe incluir al menos un ejercicio propio; no basta con alcanzar el total de ejercicios a nivel de unidad.");
    }

    const lessonExercises = Array.isArray(lesson.exercises) ? lesson.exercises : [];
    if (lessonExercises.length === 1) {
      addIssue(issues, "warning", "LESSON_EXERCISE_COUNT_LOW",
        "unit.lessons[" + index + "].exercises",
        "La lección solo contiene un ejercicio propio; revisa si necesita más práctica para reforzar su objetivo.");
    }

    const lessonCategories = new Set(lessonExercises.map(exerciseCategory).filter(Boolean));
    if (lessonExercises.length >= 2 && lessonCategories.size === 1) {
      addIssue(issues, "warning", "LESSON_EXERCISE_TYPE_DIVERSITY_LOW",
        "unit.lessons[" + index + "].exercises",
        "La lección contiene varios ejercicios, pero todos usan la misma modalidad; considera variar la práctica cuando sea pedagógicamente apropiado.");
    }

    const lessonExerciseFingerprints = new Set();
    for (const [exerciseIndex, exercise] of (Array.isArray(lesson.exercises) ? lesson.exercises : []).entries()) {
      if (!isRecord(exercise)) continue;
      const fingerprint = stableJson(exercise);
      if (unitExerciseFingerprints.has(fingerprint)) {
        addIssue(issues, "warning", "UNIT_EXERCISE_DUPLICATE_ACROSS_SCOPES",
          "unit.lessons[" + index + "].exercises[" + exerciseIndex + "]",
          "El ejercicio es idéntico a uno de la lista de unidad; comprueba si se está contabilizando dos veces.");
      }
      if (lessonExerciseFingerprints.has(fingerprint)) {
        addIssue(issues, "warning", "LESSON_EXERCISE_DUPLICATE",
          "unit.lessons[" + index + "].exercises[" + exerciseIndex + "]",
          "El ejercicio repite exactamente otro ejercicio de esta misma lección; comprueba si la repetición es intencional.");
      } else {
        lessonExerciseFingerprints.add(fingerprint);
      }
    }

    if (lesson.reviewVocabIds !== undefined && !Array.isArray(lesson.reviewVocabIds)) {
      addIssue(issues, "error", "REVIEW_VOCAB_IDS_INVALID",
        "unit.lessons[" + index + "].reviewVocabIds",
        "reviewVocabIds debe ser un array de IDs de vocabulario anterior.");
    }
    for (const [referenceIndex, id] of (Array.isArray(lesson.reviewVocabIds) ? lesson.reviewVocabIds : []).entries()) {
      if (typeof id !== "string" || !id.trim()) {
        addIssue(issues, "error", "REVIEW_VOCAB_REFERENCE_INVALID",
          "unit.lessons[" + index + "].reviewVocabIds[" + referenceIndex + "]",
          "Cada referencia de repaso debe ser un ID de vocabulario no vacío.");
      } else if (!previous.has(id)) {
        addIssue(issues, "error", "REVIEW_VOCAB_NOT_PREVIOUS",
          "unit.lessons[" + index + "].reviewVocabIds[" + referenceIndex + "]",
          "El vocabulario de repaso debe haberse introducido en una unidad anterior: " + id);
      }
    }
  }

  const available = new Set([...previous, ...knownVocabIds, ...current]);
  for (const reference of base.references) {
    if (!available.has(reference.id)) {
      addIssue(issues, "error", "VOCAB_REFERENCE_UNRESOLVED",
        reference.path, "No existe una entrada conocida para el ID de vocabulario: " + reference.id);
    }
  }

  return createReport(language, level, unit, issues);
}

function createReport(language, level, unit, issues) {
  const errors = issues.filter((item) => item.severity === "error").length;
  const warnings = issues.filter((item) => item.severity === "warning").length;
  const unitNumber = Number.isInteger(unit?.unitNumber) ? unit.unitNumber : null;
  return {
    schemaVersion: 1,
    mode: "authoring",
    subject: {
      language: typeof language === "string" ? language : null,
      level: typeof level === "string" ? level : null,
      unitNumber
    },
    status: errors === 0 ? "valid" : "needs_repair",
    issues,
    summary: { errors, warnings, total: issues.length },
    repairAttempts: 0
  };
}

function sha256(value) {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

/**
 * Adapter used by the default BS-ADS Verification Engine.
 * AutonomousLoop hashes JSON.stringify(proposal); this adapter independently
 * recomputes that digest before returning subject-bound verification evidence.
 */
export function createUnitContractValidator() {
  return async ({ context } = {}) => {
    const subject = context?.proposal;
    const proposal = subject?.proposal;
    if (!subject || typeof subject !== "object" || Array.isArray(subject) ||
        !proposal || typeof proposal !== "object" || Array.isArray(proposal)) {
      const evidence = JSON.stringify({
        schemaVersion: 1, status: "failed",
        reason: "The verification context does not contain a curriculum proposal."
      });
      return { passed: false, evidence };
    }
    const subjectSha256 = sha256(JSON.stringify(subject));
    if (typeof context.proposalSha256 !== "string" ||
        !/^[a-f0-9]{64}$/i.test(context.proposalSha256) ||
        context.proposalSha256 !== subjectSha256) {
      const evidence = JSON.stringify({
        schemaVersion: 1, status: "failed",
        reason: "The proposal hash does not match the exact curriculum proposal."
      });
      return { passed: false, evidence, subjectSha256 };
    }
    const report = validateUnitContract(proposal);
    return {
      passed: report.summary.errors === 0,
      evidence: JSON.stringify(report),
      subjectSha256
    };
  };
}
