import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import vm from 'node:vm';
import { loadInlineB1Curriculum } from './load-inline-b1-curriculum.mjs';
import { loadInlineB2Curriculum } from './load-inline-b2-curriculum.mjs';

const root = process.cwd();
const aliasKeys = ['aliases', 'alias', 'synonyms', 'variants', 'forms'];
const canonicalVocabularyKeys = new Set([
  'id', 'idn', 'target', 'esp', 'translation', 'ex', 'example', 'exEsp',
  'exampleTranslation', ...aliasKeys
]);

function mergeMetadataValue(left, right) {
  const values = [...(Array.isArray(left) ? left : [left]), ...(Array.isArray(right) ? right : [right])];
  const unique = [];
  for (const value of values) {
    if (!unique.some(existing => JSON.stringify(existing) === JSON.stringify(value))) unique.push(value);
  }
  if (Array.isArray(left) || Array.isArray(right)) return unique;
  return unique.length === 1 ? unique[0] : unique;
}

function compactVocabulary(levels) {
  const records = new Map();
  for (const level of levels) {
    for (const unit of level.units || []) {
      for (const word of unit.vocab || []) {
        if (!word || typeof word.id !== 'string' || !word.id.trim()) {
          throw new Error('Indonesian vocabulary entries must have a stable non-empty ID.');
        }
        const record = {
          id: word.id,
          level: level.id,
          unitId: unit.id,
          unitNumber: unit.unitNumber,
          text: word.idn ?? word.target ?? '',
          translation: word.esp ?? word.translation ?? '',
          example: word.ex ?? word.example ?? '',
          exampleTranslation: word.exEsp ?? word.exampleTranslation ?? ''
        };
        for (const key of aliasKeys) {
          if (word[key] !== undefined) record[key] = word[key];
        }
        const metadata = Object.fromEntries(Object.entries(word)
          .filter(([key]) => !canonicalVocabularyKeys.has(key))
          .sort(([a], [b]) => a.localeCompare(b)));
        if (Object.keys(metadata).length) record.metadata = metadata;
        const previous = records.get(word.id);
        const reference = { level: level.id, unitId: unit.id, unitNumber: unit.unitNumber };
        if (previous) {
          previous.references ||= [{ level: previous.level, unitId: previous.unitId, unitNumber: previous.unitNumber }];
          if (!previous.references.some(item => item.level === reference.level && item.unitId === reference.unitId)) {
            previous.references.push(reference);
          }
          const normalizedText = value => String(value).normalize('NFC').toLocaleLowerCase('id');
          if (normalizedText(previous.text) !== normalizedText(record.text)) {
            throw new Error('Conflicting Indonesian vocabulary text for ID: ' + word.id);
          }
          if (previous.text !== record.text) {
            previous.textVariants ||= [{
              level: previous.level,
              unitId: previous.unitId,
              text: previous.text
            }];
            const variant = { level: level.id, unitId: unit.id, text: record.text };
            if (!previous.textVariants.some(item => JSON.stringify(item) === JSON.stringify(variant))) {
              previous.textVariants.push(variant);
            }
          }
          if (previous.translation !== record.translation) {
            previous.translations ||= [{
              level: previous.level,
              unitId: previous.unitId,
              translation: previous.translation
            }];
            const variant = {
              level: level.id,
              unitId: unit.id,
              translation: record.translation
            };
            if (!previous.translations.some(item => JSON.stringify(item) === JSON.stringify(variant))) {
              previous.translations.push(variant);
            }
          }
          if (previous.example !== record.example || previous.exampleTranslation !== record.exampleTranslation) {
            previous.examples ||= [{
              level: previous.level,
              unitId: previous.unitId,
              example: previous.example,
              exampleTranslation: previous.exampleTranslation
            }];
            const variant = {
              level: level.id,
              unitId: unit.id,
              example: record.example,
              exampleTranslation: record.exampleTranslation
            };
            if (!previous.examples.some(item => JSON.stringify(item) === JSON.stringify(variant))) {
              previous.examples.push(variant);
            }
          }
          for (const key of aliasKeys) {
            if (record[key] === undefined) continue;
            previous[key] = previous[key] === undefined
              ? record[key]
              : mergeMetadataValue(previous[key], record[key]);
          }
          if (record.metadata) {
            previous.metadata ||= {};
            for (const [key, value] of Object.entries(record.metadata)) {
              previous.metadata[key] = previous.metadata[key] === undefined
                ? value
                : mergeMetadataValue(previous.metadata[key], value);
            }
          }
          if (!previous.levels.includes(level.id)) previous.levels.push(level.id);
          continue;
        }
        records.set(word.id, { ...record, levels: [level.id], references: [reference] });
      }
    }
  }
  return [...records.values()].sort((a, b) => a.id.localeCompare(b.id));
}

function parseSpanishPrompt(prompt) {
  const text = String(prompt || '');
  const colon = text.match(/^(.+?:)\s*(?:[«“"'](.+?)[»”"']|(.+))$/u);
  if (colon) return (colon[2] || colon[3] || '').trim();
  const quoted = text.match(/^(.+?)\s*[«“"'](.+?)[»”"']\s*\??$/u);
  return quoted ? quoted[2].trim() : text.trim();
}

function collectTranslationCandidates(levels) {
  const candidates = [];
  for (const level of levels) {
    for (const unit of level.units || []) {
      const exercises = [
        ...(unit.exercises || []).map((exercise, index) => ({ exercise, lessonIndex: -1, exerciseIndex: index })),
        ...(unit.lessons || []).flatMap((lesson, lessonIndex) =>
          (lesson.exercises || []).map((exercise, exerciseIndex) => ({ exercise, lessonIndex, exerciseIndex })))
      ];
      for (const item of exercises) {
        const exercise = item.exercise;
        if (exercise?.type !== 'translate_es_id' || !exercise.prompt || !exercise.answer) continue;
        if (level.id === 'B2' && !/^b2_u(?:[1-9]|[1-5]\d|60)$/.test(String(unit.id || ''))) continue;
        const source = parseSpanishPrompt(exercise.prompt);
        if (!source) continue;
        candidates.push({
          source,
          target: String(exercise.answer),
          level: level.id,
          unitId: unit.id,
          unitNumber: unit.unitNumber,
          lessonIndex: item.lessonIndex,
          exerciseIndex: item.exerciseIndex
        });
      }
    }
  }
  return candidates.sort((a, b) =>
    a.level.localeCompare(b.level) || a.unitNumber - b.unitNumber ||
    a.lessonIndex - b.lessonIndex || a.exerciseIndex - b.exerciseIndex ||
    a.source.localeCompare(b.source) || a.target.localeCompare(b.target));
}

export function buildIndonesianMetadataIndex(levels) {
  if (!Array.isArray(levels) || !levels.length) throw new Error('At least one Indonesian level is required.');
  const vocabulary = compactVocabulary(levels);
  const translationCandidates = collectTranslationCandidates(levels);
  return {
    schemaVersion: 1,
    language: 'id',
    levels: levels.map(level => level.id),
    counts: {
      vocabulary: vocabulary.length,
      translationCandidates: translationCandidates.length
    },
    vocabulary,
    translationCandidates
  };
}


export function buildIndonesianMetadataAssets(index) {
  if (!index || index.schemaVersion !== 1 || index.language !== 'id' ||
      !Array.isArray(index.levels) || !Array.isArray(index.vocabulary) ||
      !Array.isArray(index.translationCandidates)) {
    throw new Error('A valid Indonesian metadata index v1 is required.');
  }
  const ids = index.vocabulary.map(record => {
    if (!record || typeof record.id !== 'string' || !record.id.trim()) {
      throw new Error('Metadata vocabulary IDs must be non-empty strings.');
    }
    return record.id;
  });
  if (new Set(ids).size !== ids.length) throw new Error('Metadata vocabulary IDs must be unique.');
  return {
    vocabularyIdsScript: 'window.INDONESIAN_VOCABULARY_IDS = Object.freeze(' + JSON.stringify(ids) + ');' + String.fromCharCode(10),
    vocabularyIndex: {
      schemaVersion: 1, language: 'id', levels: [...index.levels],
      counts: { vocabulary: index.vocabulary.length }, vocabulary: index.vocabulary
    },
    translationIndex: {
      schemaVersion: 1, language: 'id',
      counts: { translationCandidates: index.translationCandidates.length },
      translationCandidates: index.translationCandidates
    }
  };
}

async function loadLevelScript(path, globalName) {
  const source = await readFile(resolve(root, path), 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox, { filename: path, timeout: 5000 });
  const level = sandbox.window[globalName];
  if (!level || !Array.isArray(level.units)) throw new Error(path + ' did not publish a valid curriculum.');
  return level;
}

async function main() {
  const [indexSource, a1, a2] = await Promise.all([
    readFile(resolve(root, 'index.html'), 'utf8'),
    loadLevelScript('curriculum-a1.js', 'BAHASA_CURRICULUM_A1'),
    loadLevelScript('curriculum-a2.js', 'BAHASA_CURRICULUM_A2')
  ]);
  const b1 = loadInlineB1Curriculum(indexSource, a1, a2);
  const b2 = loadInlineB2Curriculum(indexSource, a1, a2);
  const index = buildIndonesianMetadataIndex([a1, a2, b1, b2]);
  if (process.argv[2] === '--split-dir') {
    const directory = resolve(root, process.argv[3] || 'artifacts/indonesian-metadata-assets');
    const assets = buildIndonesianMetadataAssets(index);
    await mkdir(directory, { recursive: true });
    const outputs = [
      ['indonesian-vocabulary-ids.js', assets.vocabularyIdsScript],
      ['indonesian-vocabulary-index.json', JSON.stringify(assets.vocabularyIndex)],
      ['indonesian-translation-candidates.json', JSON.stringify(assets.translationIndex)]
    ];
    for (const [name, content] of outputs) await writeFile(resolve(directory, name), content);
    process.stdout.write(JSON.stringify({
      directory: directory.slice(root.length + 1),
      files: outputs.map(([name, content]) => ({ name, bytes: Buffer.byteLength(content) })),
      vocabulary: index.counts.vocabulary,
      translationCandidates: index.counts.translationCandidates,
      levels: index.levels
    }) + String.fromCharCode(10));
    return;
  }
  const output = resolve(root, process.argv[2] || 'artifacts/indonesian-metadata-index.json');
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, JSON.stringify(index));
  process.stdout.write(JSON.stringify({
    output: output.slice(root.length + 1),
    bytes: Buffer.byteLength(JSON.stringify(index)),
    ...index.counts,
    levels: index.levels
  }) + '\\n');
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(root, 'scripts/build-indonesian-metadata-index.mjs')) {
  main().catch(error => {
    process.stderr.write(String(error?.stack || error) + '\n');
    process.exitCode = 1;
  });
}
