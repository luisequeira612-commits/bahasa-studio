import { buildLinguisticSourceResearchPacket } from "../scripts/linguistic-source-research-packet.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { validateVocabularyResearchEvidence, auditVocabularyResearchEvidence } from "../scripts/vocabulary-research-contract.mjs";
import { validateLinguisticSourceRegistry } from "../scripts/linguistic-source-registry.mjs";
import {
  planLinguisticSourceQuery,
  createLinguisticCandidate
} from "../autonomous/sources/source-query-contract.mjs";
import { readFileSync } from "node:fs";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  ALLOWED_VALIDATOR_IDS, VERIFICATION_ENGINE_ID, createDefaultVerificationEngine, createVerificationEngine
} from "../autonomous/verification/verification-engine.mjs";

const criterionA = "El resultado tiene evidencia local";
const criterionB = "No se modificó el runtime educativo";
const task = (risk = "low") => ({
  id: "audit-01", risk, acceptanceCriteria: [criterionA, criterionB],
  verificationPlan: [
    { criterion: criterionA, validatorId: "repository-tests" },
    { criterion: criterionB, validatorId: "curriculum-structure" }
  ]
});
const validators = {
  "repository-tests": async () => ({ passed: true, evidence: "node --test: 12 tests passed" }),
  "curriculum-structure": async () => ({ passed: true, evidence: "Diff allowlist: no runtime paths changed" })
};

test("runs only allowlisted local validators and hashes their evidence", async () => {
  const engine = createVerificationEngine({ validators, clock: () => new Date("2026-11-29T12:00:00.000Z") });
  const result = await engine.verifyTask({ task: task(), context: { source: "local" } });
  assert.equal(result.engine, VERIFICATION_ENGINE_ID);
  assert.equal(result.authority, "deterministic");
  assert.equal(result.status, "passed");
  assert.equal(result.completionEligible, true);
  assert.equal(result.summary.passed, 2);
  for (const check of result.checks) {
    assert.match(check.evidenceSha256, /^[a-f0-9]{64}$/);
    assert.equal(check.evidenceSha256, createHash("sha256").update(check.evidence).digest("hex"));
  }
});

test("does not allow an agent-supplied validator or an unregistered validator to certify a task", async () => {
  assert.throws(() => createVerificationEngine({ validators: { "agent-claimed": () => ({ passed: true, evidence: "trust me" }) } }), /not allowlisted/);
  const engine = createVerificationEngine({ validators: {} });
  const result = await engine.verifyTask({ task: task() });
  assert.equal(result.status, "failed");
  assert.equal(result.completionEligible, false);
  assert.equal(result.summary.failed, 2);
});

test("requires exactly one registered verification plan entry per acceptance criterion", async () => {
  const engine = createVerificationEngine({ validators });
  await assert.rejects(() => engine.verifyTask({ task: { ...task(), verificationPlan: [] } }), /exactly one/);
  await assert.rejects(() => engine.verifyTask({ task: { ...task(), verificationPlan: [
    { criterion: criterionA, validatorId: "repository-tests" },
    { criterion: criterionA, validatorId: "curriculum-structure" }
  ] } }), /unknown or duplicate/);
});

test("validator exceptions and missing evidence fail closed", async () => {
  const engine = createVerificationEngine({ validators: {
    "repository-tests": async () => { throw new Error("test process failed"); },
    "curriculum-structure": async () => ({ passed: true, evidence: "" })
  } });
  const result = await engine.verifyTask({ task: task() });
  assert.equal(result.status, "failed");
  assert.equal(result.checks.every((check) => check.status === "failed"), true);
});

test("medium, high and critical changes require human approval even when checks pass", async () => {
  const engine = createVerificationEngine({ validators });
  for (const risk of ["medium", "high", "critical"]) {
    const result = await engine.verifyTask({ task: task(risk) });
    assert.equal(result.status, "passed");
    assert.equal(result.humanApprovalRequired, true);
    assert.equal(result.completionEligible, false);
  }
});

test("exports a closed allowlist of deterministic validator identifiers", () => {
  assert.deepEqual([...ALLOWED_VALIDATOR_IDS], [
    "curriculum-structure", "unit-contract", "repository-tests", "typecheck", "offline-quality"
  ]);
});

test("default registry executes the existing curriculum validator read-only and fails closed", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-verification-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const engine = createDefaultVerificationEngine({ root });
  const result = await engine.verifyTask({
    task: {
      id: "curriculum-audit-01", risk: "low",
      acceptanceCriteria: ["El validador curricular no detecta errores"],
      verificationPlan: [{ criterion: "El validador curricular no detecta errores", validatorId: "curriculum-structure" }]
    }
  });
  assert.equal(result.status, "failed");
  assert.match(result.checks[0].evidence, /LANGUAGE_MANAGER_LOAD_FAILED/);
  assert.equal(result.checks[0].validatorId, "curriculum-structure");
});

function authoringUnit(lessonCount = 5) {
  const exercise = (index) => {
    const common = { prompt: "Práctica " + index, vocabId: "v1" };
    switch (index % 4) {
      case 0:
        return { ...common, type: "mc", options: ["Eu moro em Managua", "Outra resposta"], answer: 0 };
      case 1:
        return { ...common, type: "translate_es_target", answer: "Eu moro em Managua" };
      case 2:
        return { ...common, type: "order", words: ["Eu", "moro", "em", "Managua"], correctOrder: ["Eu", "moro", "em", "Managua"] };
      default:
        return { ...common, type: "write", modelAnswer: "Eu moro em Managua", hint: "Escreve uma frase sobre onde moras." };
    }
  };
  return {
    id: "a1_u1", unitNumber: 1,
    vocab: [{ id: "v1", target: "olá", esp: "hola" }],
    lessons: Array.from({ length: lessonCount }, (_, index) => ({
      title: "Lección " + (index + 1),
      objective: "Objetivo " + (index + 1),
      grammar: "Explicación " + (index + 1),
      exercises: [{ type: "mc", prompt: "¿Qué significa olá?", options: ["hola", "adiós"], answer: 0, vocabId: "v1" }]
    })),
    exercises: Array.from({ length: 14 }, (_, index) => exercise(index))
  };
}

function authoringProposal(overrides = {}) {
  return {
    kind: "curriculum_unit", language: "pt-BR", level: "A1",
    unit: authoringUnit(),
    context: { previousVocabIds: [], knownVocabIds: [] },
    ...overrides
  };
}

test("unit-contract accepts five or six lessons and rejects out-of-range lesson counts", async () => {
  const { validateUnitContract } = await import("../autonomous/verification/unit-contract-validator.mjs");
  for (const count of [5, 6]) {
    assert.equal(validateUnitContract(authoringProposal({ unit: authoringUnit(count) })).status, "valid");
  }
  for (const count of [0, 4, 7]) {
    const report = validateUnitContract(authoringProposal({ unit: authoringUnit(count) }));
    assert.ok(report.issues.some((item) => item.code === "LESSON_COUNT_OUT_OF_RANGE"));
  }
});

test("unit-contract rejects lessons without their own exercises even when the unit total is sufficient", async () => {
  const { validateUnitContract } = await import("../autonomous/verification/unit-contract-validator.mjs");
  const candidate = authoringUnit();
  candidate.lessons[2].exercises = [];
  const report = validateUnitContract(authoringProposal({ unit: candidate }));
  const missing = report.issues.filter(item => item.code === "LESSON_EXERCISES_MISSING");
  assert.equal(report.status, "needs_repair");
  assert.equal(missing.length, 1);
  assert.equal(missing[0].path, "unit.lessons[2].exercises");

  const missingArray = authoringUnit();
  delete missingArray.lessons[1].exercises;
  const missingArrayReport = validateUnitContract(authoringProposal({ unit: missingArray }));
  assert.equal(missingArrayReport.issues.some(item => item.code === "LESSON_EXERCISES_MISSING" &&
    item.path === "unit.lessons[1].exercises"), true);
});

test("unit-contract accepts twelve to fourteen exercises at unit and lesson level", async () => {
  const { validateUnitContract } = await import("../autonomous/verification/unit-contract-validator.mjs");
  const candidate = authoringUnit();
  const exercise = (index, scope) => {
    const common = { prompt: scope + " " + index, vocabId: "v1" };
    switch (index % 4) {
      case 0:
        return { ...common, type: "mc", options: ["Eu moro em Managua", "Outra resposta"], answer: 0 };
      case 1:
        return { ...common, type: "translate_es_target", answer: "Eu moro em Managua" };
      case 2:
        return { ...common, type: "order", words: ["Eu", "moro", "em", "Managua"], correctOrder: ["Eu", "moro", "em", "Managua"] };
      default:
        return { ...common, type: "write", modelAnswer: "Eu moro em Managua", hint: "Escreve uma frase sobre onde moras." };
    }
  };
  candidate.exercises = Array.from({ length: 12 }, (_, index) => exercise(index, "Unidad"));
  candidate.lessons = candidate.lessons.map((lesson, lessonIndex) => ({
    ...lesson,
    exercises: Array.from({ length: 12 }, (_, index) => exercise(index, "Lección " + (lessonIndex + 1)))
  }));
  const report = validateUnitContract(authoringProposal({ unit: candidate }));
  assert.equal(report.status, "valid", JSON.stringify(report.issues, null, 2));
  assert.equal(report.issues.some(item => item.code === "UNIT_EXERCISE_COUNT_OUT_OF_RANGE"), false);
});

test("unit-contract enforces 14-22 exercises across unit and lesson activities", async () => {
  const { validateUnitContract } = await import("../autonomous/verification/unit-contract-validator.mjs");
  const tooFew = authoringUnit();
  tooFew.exercises = tooFew.exercises.slice(0, 8);
  const fewReport = validateUnitContract(authoringProposal({ unit: tooFew }));
  assert.ok(fewReport.issues.some(item => item.code === "UNIT_EXERCISE_COUNT_OUT_OF_RANGE"));
  const tooMany = authoringUnit();
  tooMany.exercises = Array.from({ length: 18 }, (_, index) => ({
    type: "mc", prompt: "Pregunta " + index, options: ["respuesta correcta", "otra"], answer: 0, vocabId: "v1"
  }));
  const manyReport = validateUnitContract(authoringProposal({ unit: tooMany }));
  assert.ok(manyReport.issues.some(item => item.code === "UNIT_EXERCISE_COUNT_OUT_OF_RANGE"));
});

test("unit-contract requires four distinct curriculum exercise modalities", async () => {
  const { validateUnitContract } = await import("../autonomous/verification/unit-contract-validator.mjs");
  const candidate = authoringUnit();
  candidate.exercises = candidate.exercises.map(exercise => ({ ...exercise, type: "mc" }));
  candidate.lessons = candidate.lessons.map(lesson => ({
    ...lesson, exercises: lesson.exercises.map(exercise => ({ ...exercise, type: "mc" }))
  }));
  const report = validateUnitContract(authoringProposal({ unit: candidate }));
  assert.ok(report.issues.some(item => item.code === "UNIT_EXERCISE_TYPE_DIVERSITY_LOW"));
  assert.equal(report.summary.errors > 0, true);
});

test("unit-contract counts listening only when playable text and transcript answer are present", async () => {
  const { validateUnitContract } = await import("../autonomous/verification/unit-contract-validator.mjs");
  const candidateWithListen = listenExercise => {
    const candidate = authoringUnit();
    candidate.exercises = candidate.exercises.map((exercise, index) => {
      if (index === 0 || index === 1 || index === 2) return exercise;
      if (index === 3) return { type: "listen", prompt: "Escucha y transcribe", ...listenExercise, vocabId: "v1" };
      return { ...exercise, type: "fill" };
    });
    return candidate;
  };
  const valid = candidateWithListen({
    audioText: "Saya tinggal di Managua.", answer: "Saya tinggal di Managua."
  });
  const validReport = validateUnitContract(authoringProposal({ unit: valid }));
  assert.ok(!validReport.issues.some(item => item.code === "UNIT_LISTEN_EXERCISE_AUDIO_INVALID"));
  assert.ok(!validReport.issues.some(item => item.code === "UNIT_EXERCISE_TYPE_DIVERSITY_LOW"));

  for (const incomplete of [
    { audioText: "Saya tinggal di Managua.", answer: "" },
    { audioText: " ", answer: "Saya tinggal di Managua." }
  ]) {
    const candidate = candidateWithListen(incomplete);
    const report = validateUnitContract(authoringProposal({ unit: candidate }));
    assert.ok(report.issues.some(item => item.code === "UNIT_LISTEN_EXERCISE_AUDIO_INVALID" && item.severity === "error"));
    assert.ok(report.issues.some(item => item.code === "UNIT_EXERCISE_TYPE_DIVERSITY_LOW"));
  }
});

test("unit-contract reports the exact location of invalid listen exercises in lessons", async () => {
  const { validateUnitContract } = await import("../autonomous/verification/unit-contract-validator.mjs");
  const candidate = authoringUnit();
  candidate.exercises = candidate.exercises.filter(exercise => exercise.type !== "listen");
  candidate.lessons[2].exercises.push({
    type: "listen", prompt: "Escucha y transcribe", audioText: " ", answer: ""
  });
  const report = validateUnitContract(authoringProposal({ unit: candidate }));
  const issue = report.issues.find(item => item.code === "UNIT_LISTEN_EXERCISE_AUDIO_INVALID");
  assert.ok(issue);
  assert.equal(issue.path, "unit.lessons[2].exercises[1]");
});

test("unit-contract flags uncertain sentence-count and guided-production heuristics as warnings", async () => {
  const { validateUnitContract } = await import("../autonomous/verification/unit-contract-validator.mjs");
  const candidate = authoringUnit();
  candidate.exercises = Array.from({ length: 14 }, (_, index) => ({
    type: "mc", prompt: "Pregunta " + index, options: ["hola", "adiós"], answer: 0, vocabId: "v1"
  }));
  const report = validateUnitContract(authoringProposal({ unit: candidate }));
  assert.ok(report.issues.some(item => item.code === "UNIT_FULL_SENTENCE_ESTIMATE_LOW" && item.severity === "warning"));
  assert.ok(report.issues.some(item => item.code === "UNIT_GUIDED_PRODUCTION_MISSING" && item.severity === "warning"));
});

test("unit-contract warns on duplicate lesson objectives after Unicode and whitespace normalization", async () => {
  const { validateUnitContract } = await import("../autonomous/verification/unit-contract-validator.mjs");
  const candidate = authoringUnit();
  candidate.lessons[0].objective = "Objetivo 1 café";
  candidate.lessons[1].objective = "OBJETIVO   1 cafe\u0301";
  const report = validateUnitContract(authoringProposal({ unit: candidate }));
  const duplicates = report.issues.filter((item) => item.code === "LESSON_OBJECTIVE_DUPLICATE");
  assert.equal(report.summary.errors, 0, JSON.stringify(report.issues));
  assert.equal(report.status, "valid");
  assert.equal(duplicates.length, 1);
  assert.equal(duplicates[0].path, "unit.lessons[1].objective");

  const distinct = authoringUnit();
  distinct.lessons[1].objective = "Practicar saludos cotidianos";
  const distinctReport = validateUnitContract(authoringProposal({ unit: distinct }));
  assert.equal(distinctReport.issues.some((item) => item.code === "LESSON_OBJECTIVE_DUPLICATE"), false);
});

test("unit-contract detects duplicate exercises regardless of object key order", async () => {
  const { validateUnitContract } = await import("../autonomous/verification/unit-contract-validator.mjs");
  const candidate = authoringUnit();
  const original = candidate.lessons[0].exercises[0];
  candidate.lessons[0].exercises.push(
    Object.fromEntries(Object.entries(original).reverse())
  );
  const report = validateUnitContract(authoringProposal({ unit: candidate }));
  const duplicates = report.issues.filter((item) => item.code === "LESSON_EXERCISE_DUPLICATE");
  assert.equal(duplicates.length, 1);
  assert.equal(duplicates[0].path, "unit.lessons[0].exercises[1]");
});

test("unit-contract warns only on exact duplicate exercises within the same lesson", async () => {
  const { validateUnitContract } = await import("../autonomous/verification/unit-contract-validator.mjs");
  const candidate = authoringUnit();
  candidate.lessons[0].exercises.push(structuredClone(candidate.lessons[0].exercises[0]));
  const report = validateUnitContract(authoringProposal({ unit: candidate }));
  const duplicates = report.issues.filter((item) => item.code === "LESSON_EXERCISE_DUPLICATE");
  assert.equal(report.summary.errors, 0, JSON.stringify(report.issues));
  assert.equal(duplicates.length, 1);
  assert.equal(duplicates[0].path, "unit.lessons[0].exercises[1]");

  const distinct = authoringUnit();
  distinct.lessons[0].exercises.push({
    ...structuredClone(distinct.lessons[0].exercises[0]),
    prompt: "Selecciona la traducción correcta"
  });
  const distinctReport = validateUnitContract(authoringProposal({ unit: distinct }));
  assert.equal(distinctReport.issues.some((item) => item.code === "LESSON_EXERCISE_DUPLICATE"), false);

  const acrossLessons = authoringUnit();
  acrossLessons.lessons[1].exercises = structuredClone(acrossLessons.lessons[0].exercises);
  const acrossReport = validateUnitContract(authoringProposal({ unit: acrossLessons }));
  assert.equal(acrossReport.issues.some((item) => item.code === "LESSON_EXERCISE_DUPLICATE"), false);
});

test("unit-contract warns on exact duplicate exercises within the unit scope and across unit/lesson scopes", async () => {
  const { validateUnitContract } = await import("../autonomous/verification/unit-contract-validator.mjs");
  const candidate = authoringUnit();
  candidate.exercises.push(structuredClone(candidate.exercises[0]));
  candidate.lessons[0].exercises.push(structuredClone(candidate.exercises[1]));
  const report = validateUnitContract(authoringProposal({ unit: candidate }));
  const unitDuplicates = report.issues.filter(item => item.code === "UNIT_EXERCISE_DUPLICATE");
  const crossScopeDuplicates = report.issues.filter(item => item.code === "UNIT_EXERCISE_DUPLICATE_ACROSS_SCOPES");
  assert.equal(report.summary.errors, 0, JSON.stringify(report.issues));
  assert.equal(unitDuplicates.length, 1);
  assert.equal(unitDuplicates[0].path, "unit.exercises[14]");
  assert.equal(crossScopeDuplicates.length, 1);
  assert.equal(crossScopeDuplicates[0].path, "unit.lessons[0].exercises[1]");

  const repeatedAcrossLessons = authoringUnit();
  repeatedAcrossLessons.lessons[1].exercises = structuredClone(repeatedAcrossLessons.lessons[0].exercises);
  const repeatedReport = validateUnitContract(authoringProposal({ unit: repeatedAcrossLessons }));
  assert.equal(repeatedReport.issues.some(item => item.code === "UNIT_EXERCISE_DUPLICATE_ACROSS_SCOPES"), false);
});

test("unit-contract ignores missing or blank lesson objectives instead of inventing duplicates", async () => {
  const { validateUnitContract } = await import("../autonomous/verification/unit-contract-validator.mjs");
  const candidate = authoringUnit();
  candidate.lessons[0].objective = "";
  candidate.lessons[1].objective = null;
  delete candidate.lessons[2].objective;
  const report = validateUnitContract(authoringProposal({ unit: candidate }));
  assert.equal(report.issues.some((item) => item.code === "LESSON_OBJECTIVE_DUPLICATE"), false);
});

test("unit-contract checks vocabulary chronology, duplicate IDs and unresolved references", async () => {
  const { validateUnitContract } = await import("../autonomous/verification/unit-contract-validator.mjs");
  const candidate = authoringUnit();
  candidate.lessons[0].reviewVocabIds = ["old-word"];
  candidate.lessons[0].vocabIds = ["v1"];
  const missingPrior = validateUnitContract(authoringProposal({ unit: candidate }));
  assert.ok(missingPrior.issues.some((item) => item.code === "REVIEW_VOCAB_NOT_PREVIOUS"));

  const acceptedPrior = validateUnitContract(authoringProposal({
    unit: candidate,
    context: { previousVocabIds: ["old-word"], knownVocabIds: ["old-word"] }
  }));
  assert.ok(!acceptedPrior.issues.some((item) => item.code === "VOCAB_REFERENCE_UNRESOLVED"));

  const collision = validateUnitContract(authoringProposal({
    context: { previousVocabIds: ["v1"], knownVocabIds: ["v1"] }
  }));
  assert.ok(collision.issues.some((item) => item.code === "VOCAB_ID_COLLISION"));
});

test("unit-contract rejects incomplete vocabulary context and malformed review vocabulary references", async () => {
  const { validateUnitContract } = await import("../autonomous/verification/unit-contract-validator.mjs");

  const incomplete = validateUnitContract(authoringProposal({
    context: { previousVocabIds: ["old-word"], knownVocabIds: [] }
  }));
  assert.ok(incomplete.issues.some((item) => item.code === "AUTHORING_CONTEXT_INCOMPLETE"));

  const malformedType = authoringUnit();
  malformedType.lessons[0].reviewVocabIds = "old-word";
  const typeReport = validateUnitContract(authoringProposal({ unit: malformedType }));
  assert.ok(typeReport.issues.some((item) => item.code === "REVIEW_VOCAB_IDS_INVALID"));

  const malformedEntry = authoringUnit();
  malformedEntry.lessons[0].reviewVocabIds = ["", null];
  const entryReport = validateUnitContract(authoringProposal({ unit: malformedEntry }));
  assert.equal(entryReport.issues.filter((item) => item.code === "REVIEW_VOCAB_REFERENCE_INVALID").length, 2);
});

test("default Verification Engine registers unit-contract and binds it to the proposal hash", async () => {
  const candidate = {
    summary: "Propuesta estructurada",
    evidence: ["unidad normalizada"],
    trust: "unverified_agent_output",
    proposal: authoringProposal()
  };
  const proposalSha256 = createHash("sha256").update(JSON.stringify(candidate), "utf8").digest("hex");
  const criterion = "La unidad cumple el contrato de autoría";
  const engine = createDefaultVerificationEngine();
  const result = await engine.verifyTask({
    task: {
      id: "author-unit-01", risk: "low",
      acceptanceCriteria: [criterion],
      verificationPlan: [{ criterion, validatorId: "unit-contract" }]
    },
    context: { proposal: candidate, proposalSha256 }
  });
  assert.equal(result.status, "passed");
  assert.equal(result.checks[0].subjectSha256, proposalSha256);

  const mismatch = await engine.verifyTask({
    task: {
      id: "author-unit-02", risk: "low",
      acceptanceCriteria: [criterion],
      verificationPlan: [{ criterion, validatorId: "unit-contract" }]
    },
    context: { proposal: candidate, proposalSha256: "0".repeat(64) }
  });
  assert.equal(mismatch.status, "failed");
});


test("repair engine creates targeted issue requests and accepts a corrected unit on revalidation", async () => {
  const { createRepairSession } = await import("../autonomous/verification/repair-engine.mjs");
  const broken = authoringProposal({ unit: authoringUnit(4) });
  const before = JSON.stringify(broken);
  const session = createRepairSession({ proposal: broken });
  const initial = session.getSnapshot();
  assert.equal(initial.status, "needs_repair");
  assert.equal(initial.attempts, 0);
  const request = session.createRepairRequest();
  assert.equal(request.kind, "curriculum_repair_request");
  assert.ok(request.issues.some((item) => item.code === "LESSON_COUNT_OUT_OF_RANGE"));
  assert.equal(JSON.stringify(broken), before);

  const corrected = JSON.parse(JSON.stringify(request.currentProposal));
  corrected.unit.lessons.push({
    title: "Lección 5", objective: "Objetivo 5", grammar: "Explicación 5",
    exercises: [{ type: "mc", prompt: "¿Qué significa olá?", options: ["hola", "adiós"], answer: 0, vocabId: "v1" }]
  });
  const result = session.submitRepair({ proposal: corrected });
  assert.equal(result.status, "valid");
  assert.equal(result.attempts, 1);
  assert.equal(result.report.summary.errors, 0);
  assert.equal(JSON.stringify(broken), before);
});

test("repair engine stops after two unsuccessful attempts and refuses identity changes", async () => {
  const { createRepairSession } = await import("../autonomous/verification/repair-engine.mjs");
  const session = createRepairSession({ proposal: authoringProposal({ unit: authoringUnit(4) }) });
  const request = session.createRepairRequest();
  const changedIdentity = JSON.parse(JSON.stringify(request.currentProposal));
  changedIdentity.language = "fr";
  assert.throws(() => session.submitRepair({ proposal: changedIdentity }), /preserve language/);
  const changedContext = JSON.parse(JSON.stringify(request.currentProposal));
  changedContext.context.previousVocabIds.push("invented-old-word");
  assert.throws(() => session.submitRepair({ proposal: changedContext }), /preserve language/);
  assert.equal(session.getSnapshot().attempts, 0);

  const stillBroken = JSON.parse(JSON.stringify(request.currentProposal));
  const first = session.submitRepair({ proposal: stillBroken });
  assert.equal(first.status, "needs_repair");
  const secondRequest = session.createRepairRequest();
  const second = session.submitRepair({ proposal: secondRequest.currentProposal });
  assert.equal(second.status, "blocked");
  assert.equal(second.attempts, 2);
  assert.throws(() => session.createRepairRequest(), /No repair attempt/);
  assert.throws(() => session.submitRepair({ proposal: stillBroken }), /not accepting/);
});

test("repair engine enforces immutable bounded JSON proposals and configurable zero attempts", async () => {
  const { createRepairSession } = await import("../autonomous/verification/repair-engine.mjs");
  const proposal = authoringProposal({ unit: authoringUnit(4) });
  const zero = createRepairSession({ proposal, maxAttempts: 0 });
  assert.equal(zero.getSnapshot().status, "blocked");
  assert.throws(() => zero.createRepairRequest(), /No repair attempt/);
  assert.throws(() => createRepairSession({ proposal, maxAttempts: 3 }), /between 0 and 2/);
  assert.throws(() => createRepairSession({ proposal: { ...proposal, payload: "x".repeat(250001) } }), /250000/);
});


test("proposal validation CLI reads repository-local JSON and returns a structured report without writing", async (t) => {
  const { validateProposalFile } = await import("../scripts/validate-curriculum-proposal.mjs");
  const root = await mkdtemp(join(tmpdir(), "bs-ads-proposal-cli-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const proposal = authoringProposal();
  await writeFile(join(root, "proposal.json"), JSON.stringify(proposal), "utf8");
  const report = await validateProposalFile("proposal.json", root);
  assert.equal(report.status, "valid");
  assert.equal(report.subject.language, "pt-BR");
  await assert.rejects(() => validateProposalFile("../outside.json", root), /dentro del repositorio/);
  await assert.rejects(() => validateProposalFile("/tmp/outside.json", root), /ruta relativa/);
});


test("requires explicit previous and known vocabulary inventories even when empty", async () => {
  const { validateUnitContract } = await import("../autonomous/verification/unit-contract-validator.mjs");
  const report = validateUnitContract({
    kind: "curriculum_unit",
    language: "it",
    level: "A1",
    unit: authoringUnit()
  });
  assert.ok(report.issues.some((item) => item.code === "AUTHORING_CONTEXT_INVALID" && item.path === "context.previousVocabIds"));
  assert.ok(report.issues.some((item) => item.code === "AUTHORING_CONTEXT_INVALID" && item.path === "context.knownVocabIds"));
});


test("cross_checked requires at least two independent secondary sources", () => {
  const issues = validateVocabularyResearchEvidence({
    status: "cross_checked",
    sources: [{
      kind: "secondary",
      name: "Single dictionary",
      independent: true,
      url: "https://example.org/entry",
      accessedAt: "2026-11-29",
      supports: ["meaning"],
      license: { status: "open", name: "CC0" }
    }]
  });
  assert.ok(issues.some(item =>
    item.code === "VOCAB_CROSS_CHECK_SOURCES_INSUFFICIENT" && item.severity === "error"
  ));

  const noSources = validateVocabularyResearchEvidence({ status: "cross_checked", sources: [] });
  assert.ok(noSources.some(item => item.code === "VOCAB_CROSS_CHECK_SOURCES_INSUFFICIENT"));
});

test("new vocabulary research evidence records source scope, access date and license", () => {
  const source = {
    kind: "secondary",
    name: "Open learner dictionary",
    url: "https://example.org/entry",
    independent: true,
    accessedAt: "2026-11-29",
    supports: ["form", "meaning", "usage"],
    license: { status: "open", name: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" }
  };
  const issues = validateVocabularyResearchEvidence({
    status: "cross_checked",
    sources: [source, { ...source, name: "Independent corpus", url: "https://corpus.example.net/entry" }]
  });
  assert.deepEqual(issues, []);
});

test("cross_checked new research evidence rejects missing access dates, scope and license", () => {
  const source = { kind: "secondary", name: "Dictionary", url: "https://example.org/entry", independent: true };
  const issues = validateVocabularyResearchEvidence({
    status: "cross_checked",
    sources: [source, { ...source, name: "Second source", url: "https://example.net/entry" }]
  });
  assert.ok(issues.some(item => item.code === "VOCAB_SOURCE_ACCESS_DATE_REQUIRED" && item.severity === "error"));
  assert.ok(issues.some(item => item.code === "VOCAB_SOURCE_SCOPE_REQUIRED" && item.severity === "error"));
  assert.ok(issues.some(item => item.code === "VOCAB_SOURCE_LICENSE_REQUIRED" && item.severity === "error"));
});

test("not_checked vocabulary remains authorable but is visibly pending external research", () => {
  const issues = validateVocabularyResearchEvidence({ status: "not_checked", sources: [] });
  assert.ok(issues.some(item => item.code === "VOCAB_RESEARCH_PENDING" && item.severity === "warning"));
});

test("source metadata rejects unsafe URL schemes and invalid license URLs", () => {
  const issues = validateVocabularyResearchEvidence({
    status: "cross_checked",
    sources: [
      { kind: "secondary", name: "A", url: "javascript:alert(1)", independent: true, accessedAt: "2026-11-29", supports: ["meaning"], license: { status: "open", name: "CC0", url: "javascript:alert(1)" } },
      { kind: "secondary", name: "B", url: "https://example.net", independent: true, accessedAt: "2026-11-29", supports: ["meaning"], license: { status: "unknown" } }
    ]
  });
  assert.ok(issues.some(item => item.code === "VOCAB_SOURCE_URL_INVALID"));
  assert.ok(issues.some(item => item.code === "VOCAB_SOURCE_LICENSE_URL_INVALID"));
});


test("research access dates must be real calendar dates, not normalized impossible dates", () => {
  const source = {
    kind: "secondary", name: "Dictionary", url: "https://example.org/entry", independent: true,
    accessedAt: "2026-02-31", supports: ["meaning"],
    license: { status: "open", name: "CC0" }
  };
  const issues = validateVocabularyResearchEvidence({
    status: "cross_checked",
    sources: [source, { ...source, name: "Corpus", url: "https://example.net/entry" }]
  });
  assert.equal(issues.filter(item => item.code === "VOCAB_SOURCE_ACCESS_DATE_REQUIRED").length, 2);
});

test("research evidence preserves the legacy verification contract", () => {
  const issues = validateVocabularyResearchEvidence({
    status: "cross_checked",
    sources: [
      { kind: "secondary", name: "A", url: "https://example.org", independent: true },
      { kind: "secondary", name: "B", url: "https://example.net", independent: true }
    ]
  });
  assert.ok(issues.some(item => item.code === "VOCAB_SOURCE_ACCESS_DATE_REQUIRED"));
  assert.ok(!issues.some(item => item.code === "VERIFICATION_EVIDENCE_INSUFFICIENT"));
});


test("linguistic source registry seed is structurally valid and keeps all imports disabled", () => {
  const registry = JSON.parse(readFileSync(new URL("../data/linguistic-source-registry.json", import.meta.url), "utf8"));
  assert.deepEqual(validateLinguisticSourceRegistry(registry), []);
  assert.ok(registry.sources.length >= 5);
  assert.equal(registry.sources.every(source => source.ingestionAllowed === false), true);
  assert.equal(registry.sources.some(source => source.approvalStatus === "approved_for_ingestion"), false);
});

test("linguistic source registry rejects duplicate IDs, unsafe URLs and invalid dates", () => {
  const base = {
    schemaVersion: 1,
    sources: [{
      sourceId: "test-source", provider: "Test", dataset: "Test dataset",
      resourceType: "dictionary", homepageUrl: "https://example.org",
      resourceUrl: "https://example.org/data", languages: ["pt-BR"],
      variants: ["Brazilian Portuguese"], accessMethod: "manual",
      license: { status: "unknown" }, redistribution: "unknown",
      termsReviewedAt: null, reviewedBy: null,
      approvalStatus: "pending_review", ingestionAllowed: false
    }]
  };
  const duplicate = structuredClone(base);
  duplicate.sources.push(structuredClone(duplicate.sources[0]));
  assert.ok(validateLinguisticSourceRegistry(duplicate).some(issue => issue.code === "SOURCE_ID_DUPLICATE"));

  const unsafe = structuredClone(base);
  unsafe.sources[0].resourceUrl = "javascript:alert(1)";
  unsafe.sources[0].termsReviewedAt = "2026-02-31";
  const issues = validateLinguisticSourceRegistry(unsafe);
  assert.ok(issues.some(issue => issue.code === "SOURCE_URL_INVALID"));
  assert.ok(issues.some(issue => issue.code === "SOURCE_TERMS_REVIEW_DATE_INVALID"));
});

test("linguistic source registry fails closed when ingestion is enabled without full approval", () => {
  const registry = {
    schemaVersion: 1,
    sources: [{
      sourceId: "unapproved", provider: "Test", dataset: "Test dataset",
      resourceType: "corpus", homepageUrl: "https://example.org",
      resourceUrl: "https://example.org/data", languages: ["en"],
      variants: ["en-US"], accessMethod: "official-download",
      license: { status: "unknown" }, redistribution: "unknown",
      approvalStatus: "pending_review", ingestionAllowed: true
    }]
  };
  const issues = validateLinguisticSourceRegistry(registry);
  assert.ok(issues.some(issue => issue.code === "SOURCE_INGESTION_APPROVAL_MISMATCH"));
  assert.ok(issues.some(issue => issue.code === "SOURCE_INGESTION_LICENSE_UNVERIFIED"));
  assert.ok(issues.some(issue => issue.code === "SOURCE_INGESTION_REDISTRIBUTION_NOT_ALLOWED"));
  assert.ok(issues.some(issue => issue.code === "SOURCE_INGESTION_REVIEW_INCOMPLETE"));
  assert.ok(issues.some(issue => issue.code === "SOURCE_INGESTION_VERSION_MISSING"));
  assert.ok(issues.some(issue => issue.code === "SOURCE_INGESTION_ATTRIBUTION_MISSING"));
});


test("source query planner selects matching research sources without network or ingestion", () => {
  const registry = JSON.parse(readFileSync(new URL("../data/linguistic-source-registry.json", import.meta.url), "utf8"));
  const plan = planLinguisticSourceQuery({ registry, language: "ja", resourceTypes: ["parallel-sentences"] });
  assert.equal(plan.mode, "local_research_plan");
  assert.equal(plan.networkRequests, 0);
  assert.equal(plan.ingestionAuthorized, false);
  assert.ok(plan.sources.some(source => source.sourceId === "tatoeba-sentences-general"));
  assert.ok(plan.sources.every(source => source.networkAccess === false && source.ingestionAllowed === false));
  assert.ok(!plan.sources.some(source => source.approvalStatus === "blocked"));
});

test("source query planner rejects invalid language and malformed registry", () => {
  const registry = { schemaVersion: 1, sources: [] };
  assert.throws(() => planLinguisticSourceQuery({ registry, language: "../ja" }), /language code/);
  assert.throws(() => planLinguisticSourceQuery({ registry: {}, language: "ja" }), /valid linguistic source registry/);
});

test("linguistic candidate requires traceable evidence and stays unverified", () => {
  const candidate = createLinguisticCandidate({
    language: "ja", variant: "Japanese standard", lemma: "水",
    gloss: "agua", sourceId: "dictionary-example",
    sourceUrl: "https://example.org/ja/mizu", accessedAt: "2026-11-29",
    supports: ["form", "meaning"]
  });
  assert.equal(candidate.status, "candidate_unverified");
  assert.equal(candidate.verification, "not_checked");
  assert.equal(candidate.ingestionAllowed, false);
  assert.equal(candidate.publicationAllowed, false);
  assert.equal(candidate.evidence.length, 1);
});

test("linguistic candidate rejects unsafe URLs, impossible dates and unsupported evidence claims", () => {
  const base = {
    language: "ko", variant: "Korean standard", lemma: "물", gloss: "agua",
    sourceId: "dictionary-example", sourceUrl: "https://example.org/ko/mul",
    accessedAt: "2026-11-29", supports: ["meaning"]
  };
  assert.throws(() => createLinguisticCandidate({ ...base, sourceUrl: "javascript:alert(1)" }), /safe source URL/);
  assert.throws(() => createLinguisticCandidate({ ...base, accessedAt: "2026-02-31" }), /real access date/);
  assert.throws(() => createLinguisticCandidate({ ...base, supports: ["made_up"] }), /recognized evidence categories/);
});


test("linguistic research packet gives shared search guidance without authorizing network or ingestion", () => {
  const registry = JSON.parse(readFileSync(new URL("../data/linguistic-source-registry.json", import.meta.url), "utf8"));
  const packet = buildLinguisticSourceResearchPacket({ registry, language: "ja" });
  assert.equal(packet.kind, "linguistic_source_research_packet");
  assert.equal(packet.languageLabel, "Japanese");
  assert.ok(packet.sourcePlan.sources.some(source => source.sourceId === "tatoeba-sentences-general"));
  assert.ok(packet.suggestedSearchQueries.some(query => query.includes("Japanese")));
  assert.ok(packet.requiredEvidence.some(item => item.includes("independent")));
  assert.deepEqual(packet.safety, {
    networkRequests: 0,
    ingestionAuthorized: false,
    publicationAllowed: false,
    sourceTextCopyAllowed: false,
    verification: "not_checked"
  });
});

test("linguistic research packet respects resource filters and rejects invalid languages", () => {
  const registry = JSON.parse(readFileSync(new URL("../data/linguistic-source-registry.json", import.meta.url), "utf8"));
  const packet = buildLinguisticSourceResearchPacket({
    registry, language: "ru", resourceTypes: ["dictionary"]
  });
  assert.ok(packet.sourcePlan.sources.length > 0);
  assert.ok(packet.sourcePlan.sources.every(source => source.resourceType === "dictionary"));
  assert.throws(() => buildLinguisticSourceResearchPacket({ registry, language: "../ru" }), /language code/);
});


test("Android research packet workflow is manual, read-only and uses no persisted checkout credentials", () => {
  const workflow = readFileSync(new URL("../.github/workflows/bs-ads-source-research-packet.yml", import.meta.url), "utf8");
  assert.ok(workflow.includes("workflow_dispatch:"));
  assert.ok(workflow.includes("permissions:\n  contents: read"));
  assert.ok(workflow.includes("persist-credentials: false"));
  assert.ok(workflow.includes("node scripts/linguistic-source-research-packet.mjs"));
  assert.ok(workflow.includes("actions/upload-artifact@v4"));
  assert.equal(workflow.includes("contents: write"), false);
  assert.equal(workflow.includes("pull-requests: write"), false);
  assert.equal(workflow.includes("secrets."), false);
});

test("offline evidence audit flags declared independent sources on the same host without claiming dependency", () => {
  const audit = auditVocabularyResearchEvidence({
    status: "cross_checked",
    sources: [
      { kind: "secondary", name: "Dictionary A", independent: true, url: "https://lex.example.org/a", supports: ["meaning"] },
      { kind: "secondary", name: "Dictionary B", independent: true, url: "https://lex.example.org/b", supports: ["meaning"] }
    ]
  }, { requiredClaims: ["meaning", "pronunciation"] });
  assert.equal(audit.status, "human_review_required");
  assert.equal(audit.independence, "not_provable_offline");
  assert.equal(audit.networkRequests, 0);
  const independenceFinding = audit.findings.find(item => item.code === "VOCAB_SOURCE_INDEPENDENCE_UNPROVEN");
  assert.ok(independenceFinding);
  assert.deepEqual(independenceFinding.sourceIndexes, [0, 1]);
  assert.ok(audit.findings.some(item => item.code === "VOCAB_EVIDENCE_CLAIM_NOT_COVERED"));
  assert.deepEqual(audit.missingRequiredClaims, ["pronunciation"]);
  assert.equal(audit.linguisticAccuracy, "not_checked");
});

test("vocabulary contract surfaces same-host independence concerns as non-blocking review warnings", () => {
  const source = {
    kind: "secondary", name: "Dictionary", independent: true,
    accessedAt: "2026-11-29", supports: ["meaning"],
    license: { status: "unknown" }
  };
  const issues = validateVocabularyResearchEvidence({
    status: "cross_checked",
    sources: [
      { ...source, url: "https://same.example.org/a" },
      { ...source, name: "Corpus", url: "https://same.example.org/b" }
    ]
  });
  assert.ok(issues.some(item =>
    item.code === "VOCAB_SOURCE_INDEPENDENCE_UNPROVEN" && item.severity === "warning"
  ));
  assert.ok(!issues.some(item => item.code === "VOCAB_SOURCE_INDEPENDENCE_UNPROVEN" && item.severity === "error"));
});


test("unit-contract warns when a multi-exercise lesson uses only one recognized modality", async () => {
  const { validateUnitContract } = await import("../autonomous/verification/unit-contract-validator.mjs");
  const candidate = authoringUnit();
  candidate.lessons[0].exercises = [
    { type: "mc", prompt: "Pregunta A", options: ["sí", "no"], answer: 0, vocabId: "v1" },
    { type: "mc", prompt: "Pregunta B", options: ["hola", "adiós"], answer: 0, vocabId: "v1" }
  ];
  candidate.lessons[1].exercises = [
    { type: "mc", prompt: "Pregunta C", options: ["uno", "dos"], answer: 0, vocabId: "v1" },
    { type: "translate_es_target", prompt: "Traduce", answer: "Eu moro aqui", vocabId: "v1" }
  ];

  const report = validateUnitContract(authoringProposal({ unit: candidate }));
  const diversity = report.issues.filter(item => item.code === "LESSON_EXERCISE_TYPE_DIVERSITY_LOW");
  assert.equal(report.status, "valid");
  assert.equal(diversity.length, 1);
  assert.equal(diversity[0].severity, "warning");
  assert.equal(diversity[0].path, "unit.lessons[0].exercises");
});


test("unit-contract warns when a lesson contains only one exercise", async () => {
  const { validateUnitContract } = await import("../autonomous/verification/unit-contract-validator.mjs");
  const candidate = authoringUnit();
  candidate.exercises = candidate.exercises.slice(0, 10);
  for (const [index, lesson] of candidate.lessons.entries()) {
    if (index !== 2) {
      lesson.exercises.push({
        type: "translate_es_target",
        prompt: "Práctica adicional " + index,
        answer: "Eu moro aqui " + index,
        vocabId: "v1"
      });
    }
  }
  candidate.lessons[2].exercises = candidate.lessons[2].exercises.slice(0, 1);

  const report = validateUnitContract(authoringProposal({ unit: candidate }));
  const coverage = report.issues.filter(item => item.code === "LESSON_EXERCISE_COUNT_LOW");
  assert.equal(report.status, "valid");
  assert.equal(coverage.length, 1);
  assert.equal(coverage[0].severity, "warning");
  assert.equal(coverage[0].path, "unit.lessons[2].exercises");
});
