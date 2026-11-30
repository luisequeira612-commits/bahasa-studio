#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { checkLanguageTarget } from './language-rules/index.mjs';
import { validateVerificationContract } from './verification-contract.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const nonEmpty = value => typeof value === 'string' && value.trim().length > 0;
const normalize = value => value.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase();

function issue(issues, severity, code, at, message) {
  issues.push({ severity, code, path: at, message });
}
function requireText(record, field, at, issues) {
  if (!nonEmpty(record?.[field])) {
    issue(issues, 'error', 'TEXT_REQUIRED', at + '.' + field, 'Debe ser un texto no vacío.');
    return false;
  }
  if (record[field] !== record[field].trim()) {
    issue(issues, 'error', 'TEXT_WHITESPACE', at + '.' + field, 'No debe contener espacios al inicio o al final.');
  }
  return true;
}

export function validateManifest(manifest, at = 'manifest') {
  const issues = [];
  if (!isRecord(manifest)) {
    issue(issues, 'error', 'MANIFEST_INVALID', at, 'El manifiesto debe ser un objeto.');
    return issues;
  }
  requireText(manifest, 'title', at, issues);
  if (!Number.isInteger(manifest.totalUnits) || manifest.totalUnits < 1) {
    issue(issues, 'error', 'MANIFEST_TOTAL_INVALID', at + '.totalUnits', 'totalUnits debe ser un entero positivo.');
  }
  if (!Array.isArray(manifest.publishedUnits) || manifest.publishedUnits.length === 0) {
    issue(issues, 'error', 'MANIFEST_PUBLISHED_REQUIRED', at + '.publishedUnits', 'Debe declarar al menos una unidad publicada.');
  }
  if (!Array.isArray(manifest.blocks) || manifest.blocks.length === 0) {
    issue(issues, 'error', 'MANIFEST_BLOCKS_REQUIRED', at + '.blocks', 'Debe declarar al menos un bloque.');
  }
  const published = new Set();
  for (const [i, number] of (Array.isArray(manifest.publishedUnits) ? manifest.publishedUnits : []).entries()) {
    if (!Number.isInteger(number) || number < 1 || number > manifest.totalUnits) {
      issue(issues, 'error', 'PUBLISHED_UNIT_INVALID', at + '.publishedUnits[' + i + ']', 'La unidad publicada debe estar dentro del total declarado.');
    }
    if (published.has(number)) issue(issues, 'error', 'PUBLISHED_UNIT_DUPLICATE', at + '.publishedUnits[' + i + ']', 'La unidad publicada está duplicada.');
    published.add(number);
  }
  const blockIds = new Set();
  const covered = new Set();
  for (const [i, block] of (Array.isArray(manifest.blocks) ? manifest.blocks : []).entries()) {
    const bp = at + '.blocks[' + i + ']';
    if (!isRecord(block)) {
      issue(issues, 'error', 'BLOCK_INVALID', bp, 'El bloque debe ser un objeto.');
      continue;
    }
    requireText(block, 'id', bp, issues);
    if (blockIds.has(block.id)) issue(issues, 'error', 'BLOCK_ID_DUPLICATE', bp + '.id', 'El identificador del bloque está duplicado.');
    blockIds.add(block.id);
    if (typeof block.path !== 'string' || !block.path.startsWith('./languages/') ||
        block.path.includes('..') || block.path.includes('\\') || path.isAbsolute(block.path)) {
      issue(issues, 'error', 'BLOCK_PATH_UNSAFE', bp + '.path', 'La ruta debe ser relativa y permanecer dentro de languages/.');
    }
    if (!Array.isArray(block.units) || block.units.length === 0) {
      issue(issues, 'error', 'BLOCK_UNITS_REQUIRED', bp + '.units', 'El bloque debe declarar unidades.');
      continue;
    }
    const local = new Set();
    for (const [j, number] of block.units.entries()) {
      if (!Number.isInteger(number) || number < 1 || number > manifest.totalUnits) {
        issue(issues, 'error', 'BLOCK_UNIT_INVALID', bp + '.units[' + j + ']', 'La unidad debe estar dentro del total declarado.');
      }
      if (local.has(number)) issue(issues, 'error', 'BLOCK_UNIT_DUPLICATE', bp + '.units[' + j + ']', 'La unidad se repite dentro del bloque.');
      if (covered.has(number)) issue(issues, 'error', 'BLOCK_UNIT_OVERLAP', bp + '.units[' + j + ']', 'La unidad ya está asignada a otro bloque.');
      local.add(number);
      covered.add(number);
    }
  }
  for (const number of published) {
    if (!covered.has(number)) issue(issues, 'error', 'PUBLISHED_UNIT_UNCOVERED', at + '.publishedUnits', 'La unidad ' + number + ' no está cubierta por ningún bloque.');
  }
  return issues;
}

export function validateCurriculumUnits(units, context = {}) {
  const issues = [];
  const references = [];
  const vocabIds = [];
  const language = context.language || 'unknown';
  const level = context.level || 'unknown';
  const base = context.path || language + '/' + level;
  if (!Array.isArray(units)) {
    issue(issues, 'error', 'UNITS_INVALID', base + '.units', 'El bloque debe publicar units como array.');
    return { issues, references, vocabIds };
  }
  const unitNumbers = new Set();
  for (const [ui, unit] of units.entries()) {
    const up = base + '.units[' + ui + ']';
    if (!isRecord(unit)) {
      issue(issues, 'error', 'UNIT_INVALID', up, 'La unidad debe ser un objeto.');
      continue;
    }
    requireText(unit, 'id', up, issues);
    if (!Number.isInteger(unit.unitNumber) || unit.unitNumber < 1) {
      issue(issues, 'error', 'UNIT_NUMBER_INVALID', up + '.unitNumber', 'unitNumber debe ser un entero positivo.');
    } else if (unitNumbers.has(unit.unitNumber)) {
      issue(issues, 'error', 'UNIT_NUMBER_DUPLICATE', up + '.unitNumber', 'El número de unidad está duplicado en el bloque.');
    }
    unitNumbers.add(unit.unitNumber);
    for (const field of ['vocab', 'lessons', 'exercises']) {
      if (!Array.isArray(unit[field])) issue(issues, 'error', 'UNIT_ARRAY_REQUIRED', up + '.' + field, field + ' debe ser un array.');
    }
    const localIds = new Set();
    for (const [vi, word] of (Array.isArray(unit.vocab) ? unit.vocab : []).entries()) {
      const vp = up + '.vocab[' + vi + ']';
      if (!isRecord(word)) {
        issue(issues, 'error', 'VOCAB_INVALID', vp, 'La entrada de vocabulario debe ser un objeto.');
        continue;
      }
      requireText(word, 'id', vp, issues);
      requireText(word, 'target', vp, issues);
      if (nonEmpty(word.target)) {
        for (const finding of checkLanguageTarget(language, word.target)) {
          issue(issues, 'warning', finding.code, vp + '.target', finding.message);
        }
      }
      requireText(word, 'esp', vp, issues);
      if (localIds.has(word.id)) issue(issues, 'error', 'VOCAB_ID_DUPLICATE_IN_UNIT', vp + '.id', 'El ID de vocabulario se repite en la unidad.');
      localIds.add(word.id);
      if (nonEmpty(word.id)) vocabIds.push({ id: word.id, path: vp + '.id' });
      if (word.verification !== undefined) {
        issues.push(...validateVerificationContract(word.verification, vp + '.verification'));
      }
    }
    const inspectExercise = (exercise, ep) => {
      if (!isRecord(exercise)) {
        issue(issues, 'error', 'EXERCISE_INVALID', ep, 'El ejercicio debe ser un objeto.');
        return;
      }
      requireText(exercise, 'type', ep, issues);
      requireText(exercise, 'prompt', ep, issues);
      if (exercise.vocabId !== undefined) {
        if (!nonEmpty(exercise.vocabId)) issue(issues, 'error', 'VOCAB_REFERENCE_INVALID', ep + '.vocabId', 'vocabId debe ser texto no vacío.');
        else references.push({ id: exercise.vocabId, path: ep + '.vocabId' });
      }
      for (const field of ['vocabIds']) {
        if (exercise[field] !== undefined) {
          if (!Array.isArray(exercise[field])) issue(issues, 'error', 'VOCAB_REFERENCES_INVALID', ep + '.' + field, field + ' debe ser un array.');
          else exercise[field].forEach((id, i) => {
            if (!nonEmpty(id)) issue(issues, 'error', 'VOCAB_REFERENCE_INVALID', ep + '.' + field + '[' + i + ']', 'La referencia debe ser texto no vacío.');
            else references.push({ id, path: ep + '.' + field + '[' + i + ']' });
          });
        }
      }
      if (exercise.type === 'mc') {
        if (!Array.isArray(exercise.options) || exercise.options.length < 2) {
          issue(issues, 'error', 'MC_OPTIONS_INVALID', ep + '.options', 'Un ejercicio mc requiere al menos dos opciones.');
        } else {
          const seen = new Set();
          exercise.options.forEach((option, i) => {
            if (!nonEmpty(option)) issue(issues, 'error', 'MC_OPTION_INVALID', ep + '.options[' + i + ']', 'Cada opción debe ser texto no vacío.');
            else {
              const key = normalize(option);
              if (seen.has(key)) issue(issues, 'warning', 'MC_OPTION_DUPLICATE', ep + '.options[' + i + ']', 'La opción repite otra alternativa tras normalizar Unicode y espacios.');
              seen.add(key);
            }
          });
        }
        if (!Number.isInteger(exercise.answer) || !Array.isArray(exercise.options) ||
            exercise.answer < 0 || exercise.answer >= exercise.options.length) {
          issue(issues, 'error', 'MC_ANSWER_INVALID', ep + '.answer', 'answer debe ser el índice de una opción existente.');
        }
      }
      if (exercise.type === 'order') {
        if (!Array.isArray(exercise.words) || exercise.words.length === 0) {
          issue(issues, 'error', 'ORDER_WORDS_INVALID', ep + '.words', 'Un ejercicio order requiere palabras como array no vacío.');
        }
        if (!Array.isArray(exercise.correctOrder) || exercise.correctOrder.length === 0) {
          issue(issues, 'error', 'ORDER_ANSWER_INVALID', ep + '.correctOrder', 'Un ejercicio order requiere correctOrder como array no vacío.');
        } else if (Array.isArray(exercise.words)) {
          const available = new Map();
          exercise.words.forEach(word => {
            if (nonEmpty(word)) available.set(normalize(word), (available.get(normalize(word)) || 0) + 1);
          });
          exercise.correctOrder.forEach((word, i) => {
            const key = typeof word === 'string' ? normalize(word) : '';
            const count = available.get(key) || 0;
            if (!key || count < 1) issue(issues, 'error', 'ORDER_TOKEN_NOT_AVAILABLE', ep + '.correctOrder[' + i + ']', 'Cada token correcto debe existir en words.');
            else available.set(key, count - 1);
          });
        }
      }
      if (exercise.acceptedAnswers !== undefined) {
        if (!Array.isArray(exercise.acceptedAnswers) || exercise.acceptedAnswers.length === 0) {
          issue(issues, 'error', 'ACCEPTED_ANSWERS_INVALID', ep + '.acceptedAnswers', 'acceptedAnswers debe ser un array no vacío.');
        } else {
          const seen = new Set();
          exercise.acceptedAnswers.forEach((item, i) => {
            const answer = typeof item === 'string' ? item : (isRecord(item) ? item.text : '');
            if (!nonEmpty(answer)) issue(issues, 'error', 'ACCEPTED_ANSWER_INVALID', ep + '.acceptedAnswers[' + i + ']', 'Cada respuesta aceptada debe contener texto no vacío.');
            else if (seen.has(normalize(answer))) issue(issues, 'warning', 'ACCEPTED_ANSWER_DUPLICATE', ep + '.acceptedAnswers[' + i + ']', 'La respuesta aceptada está duplicada.');
            else seen.add(normalize(answer));
          });
        }
      }
    };
    (Array.isArray(unit.exercises) ? unit.exercises : []).forEach((exercise, ei) => inspectExercise(exercise, up + '.exercises[' + ei + ']'));
    for (const [li, lesson] of (Array.isArray(unit.lessons) ? unit.lessons : []).entries()) {
      const lp = up + '.lessons[' + li + ']';
      if (!isRecord(lesson)) {
        issue(issues, 'error', 'LESSON_INVALID', lp, 'La lección debe ser un objeto.');
        continue;
      }
      for (const field of ['title', 'objective', 'grammar']) requireText(lesson, field, lp, issues);
      if (!Array.isArray(lesson.exercises)) {
        issue(issues, 'error', 'LESSON_EXERCISES_INVALID', lp + '.exercises', 'Cada lección requiere exercises como array.');
      } else lesson.exercises.forEach((exercise, ei) => inspectExercise(exercise, lp + '.exercises[' + ei + ']'));
      for (const field of ['vocabIds', 'reviewVocabIds']) {
        if (lesson[field] !== undefined) {
          if (!Array.isArray(lesson[field])) issue(issues, 'error', 'LESSON_VOCAB_REFERENCES_INVALID', lp + '.' + field, field + ' debe ser un array.');
          else {
            const seenReferences = new Set();
            lesson[field].forEach((id, i) => {
              if (!nonEmpty(id)) {
                issue(issues, 'error', 'VOCAB_REFERENCE_INVALID', lp + '.' + field + '[' + i + ']', 'La referencia debe ser texto no vacío.');
              } else {
                if (seenReferences.has(id)) {
                  issue(issues, 'warning', 'LESSON_VOCAB_REFERENCE_DUPLICATE', lp + '.' + field + '[' + i + ']',
                    'La misma referencia de vocabulario aparece más de una vez en esta lista de la lección.');
                }
                seenReferences.add(id);
                references.push({ id, path: lp + '.' + field + '[' + i + ']' });
              }
            });
          }
        }
      }
    }
  }
  return { issues, references, vocabIds };
}

function evaluateFile(file, sandbox) {
  const source = fs.readFileSync(file, 'utf8');
  vm.runInNewContext(source, sandbox, { filename: path.relative(ROOT, file), timeout: 5000 });
}
function insideLanguages(relativePath, root = ROOT) {
  if (typeof relativePath !== 'string' || !relativePath.startsWith('./languages/') ||
      relativePath.includes('..') || relativePath.includes('\\')) return null;
  const resolved = path.resolve(root, relativePath.slice(2));
  const base = path.resolve(root, 'languages') + path.sep;
  return resolved.startsWith(base) ? resolved : null;
}

export function resolveCurriculumManifestPath(relativePath, language, root = ROOT) {
  // Only the two known Indonesian legacy manifests live outside languages/.
  if (language === 'id' &&
      (relativePath === './curriculum-a1.js' || relativePath === './curriculum-a2.js')) {
    return { legacy: true, file: null };
  }
  return { legacy: false, file: insideLanguages(relativePath, root) };
}

export function validateVocabReferences(vocabEntries, references, language = 'unknown') {
  const issues = [];
  const known = new Set();
  for (const entry of vocabEntries || []) {
    if (known.has(entry.id)) {
      issue(issues, 'warning', 'VOCAB_ID_REUSED', entry.path, 'El ID ya aparece en otro bloque/nivel del mismo idioma: ' + entry.id);
    }
    known.add(entry.id);
  }
  for (const reference of references || []) {
    if (!known.has(reference.id)) {
      issue(issues, 'error', 'VOCAB_REFERENCE_UNRESOLVED', reference.path,
        'No existe una entrada de vocabulario con ID ' + reference.id + ' en ' + language + '.');
    }
  }
  return issues;
}

export function validateRepository(root = ROOT) {
  const issues = [];
  const sandbox = { window: {}, Object, Array, Map, Set, Number, String, Error, Promise, RegExp };
  try {
    evaluateFile(path.join(root, 'language-manager.js'), sandbox);
  } catch (error) {
    issue(issues, 'error', 'LANGUAGE_MANAGER_LOAD_FAILED', 'language-manager.js', error.message);
    return { issues, levels: [], summary: { languages: 0, levels: 0, units: 0, vocab: 0 } };
  }
  const manager = sandbox.window.LanguageManager;
  if (!manager || typeof manager.list !== 'function') {
    issue(issues, 'error', 'LANGUAGE_MANAGER_INVALID', 'language-manager.js', 'No se pudo leer LanguageManager.list().');
    return { issues, levels: [], summary: { languages: 0, levels: 0, units: 0, vocab: 0 } };
  }
  const languageData = [];
  const levelReports = [];
  for (const config of manager.list()) {
    const language = config.code;
    for (const [level, manifestPath] of Object.entries(config.curriculum || {})) {
      const resolvedManifest = resolveCurriculumManifestPath(manifestPath, language, root);
      if (resolvedManifest.legacy) continue; // Indonesian legacy files are audited separately.
      const manifestFile = resolvedManifest.file;
      if (!manifestFile) {
        issue(issues, 'error', 'MANIFEST_PATH_UNSAFE', language + '/' + level,
          'La ruta del manifiesto debe permanecer dentro de languages/: ' + String(manifestPath));
        continue;
      }
      const manifestAt = language + '/' + level + '/manifest';
      if (!fs.existsSync(manifestFile)) {
        issue(issues, 'error', 'MANIFEST_FILE_MISSING', manifestAt, 'No existe el archivo de manifiesto: ' + manifestPath);
        continue;
      }
      try {
        evaluateFile(manifestFile, sandbox);
      } catch (error) {
        issue(issues, 'error', 'MANIFEST_LOAD_FAILED', manifestAt, error.message);
        continue;
      }
      const manifest = sandbox.window.GUARDI_CURRICULUM_MANIFESTS?.[language]?.[level];
      const manifestIssues = validateManifest(manifest, manifestAt);
      issues.push(...manifestIssues);
      if (!isRecord(manifest)) continue;
      const allUnits = [];
      for (const [bi, block] of (Array.isArray(manifest.blocks) ? manifest.blocks : []).entries()) {
        const blockAt = manifestAt + '.blocks[' + bi + ']';
        const blockFile = insideLanguages(block?.path);
        if (!blockFile) continue;
        if (!fs.existsSync(blockFile)) {
          issue(issues, 'error', 'BLOCK_FILE_MISSING', blockAt + '.path', 'No existe el bloque: ' + block.path);
          continue;
        }
        try {
          evaluateFile(blockFile, sandbox);
        } catch (error) {
          issue(issues, 'error', 'BLOCK_LOAD_FAILED', blockAt, error.message);
          continue;
        }
        const entry = sandbox.window.GUARDI_CURRICULUM_BLOCKS?.[language]?.[level]?.[block.id];
        if (!isRecord(entry) || !Array.isArray(entry.units)) {
          issue(issues, 'error', 'BLOCK_EXPORT_MISSING', blockAt, 'El archivo no publicó el bloque declarado.');
          continue;
        }
        const declared = new Set(Array.isArray(block.units) ? block.units : []);
        const actual = new Set(entry.units.map(unit => unit?.unitNumber));
        for (const number of declared) if (!actual.has(number)) issue(issues, 'error', 'BLOCK_UNIT_MISSING', blockAt, 'El bloque no contiene la unidad declarada ' + number + '.');
        for (const number of actual) if (!declared.has(number)) issue(issues, 'error', 'BLOCK_UNIT_UNDECLARED', blockAt, 'El bloque contiene la unidad no declarada ' + number + '.');
        allUnits.push(...entry.units);
      }
      const unitResult = validateCurriculumUnits(allUnits, { language, level, path: language + '/' + level });
      issues.push(...unitResult.issues);
      languageData.push({ language, level, ...unitResult });
      levelReports.push({ language, level, units: allUnits.length, published: Array.isArray(manifest.publishedUnits) ? manifest.publishedUnits.length : 0 });
    }
  }
  const byLanguage = new Map();
  for (const item of languageData) {
    if (!byLanguage.has(item.language)) byLanguage.set(item.language, { vocabIds: [], references: [] });
    const group = byLanguage.get(item.language);
    group.vocabIds.push(...item.vocabIds);
    group.references.push(...item.references);
  }
  for (const [language, group] of byLanguage) {
    issues.push(...validateVocabReferences(group.vocabIds, group.references, language));
  }
  const summary = {
    languages: new Set(levelReports.map(item => item.language)).size,
    levels: levelReports.length,
    units: levelReports.reduce((sum, item) => sum + item.units, 0),
    vocab: languageData.reduce((sum, item) => sum + item.vocabIds.length, 0),
    errors: issues.filter(item => item.severity === 'error').length,
    warnings: issues.filter(item => item.severity === 'warning').length
  };
  return { issues, levels: levelReports, summary };
}

function main(args) {
  const strict = args.includes('--strict');
  const jsonIndex = args.indexOf('--json');
  const report = validateRepository();
  process.stdout.write('Curriculum validation: ' + report.summary.languages + ' idiomas, ' +
    report.summary.levels + ' niveles, ' + report.summary.units + ' unidades, ' +
    report.summary.vocab + ' entradas; ' + report.summary.errors + ' errores y ' +
    report.summary.warnings + ' advertencias.' + String.fromCharCode(10));
  if (report.issues.length) {
    for (const item of report.issues.slice(0, 80)) {
      process.stdout.write(item.severity.toUpperCase() + ' ' + item.code + ' ' + item.path + ': ' + item.message + String.fromCharCode(10));
    }
    if (report.issues.length > 80) process.stdout.write('... ' + (report.issues.length - 80) + ' incidencias adicionales.' + String.fromCharCode(10));
  }
  if (jsonIndex >= 0 && args[jsonIndex + 1]) {
    const destination = path.resolve(process.cwd(), args[jsonIndex + 1]);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.writeFileSync(destination, JSON.stringify(report, null, 2) + String.fromCharCode(10));
  }
  if (strict && report.summary.errors > 0) process.exitCode = 1;
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : '';
if (invokedPath === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
