import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateCurriculumUnits, validateVocabReferences } from '../scripts/validate-curriculum.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const languages = [
  { code: 'it', levels: ['A1', 'A2', 'B1', 'B2'] },
  { code: 'fr', levels: ['A1', 'A2', 'B1', 'B2'] }
];

async function readSource(relativePath) {
  return readFile(path.join(root, relativePath), 'utf8');
}

async function loadLevel(language, level) {
  const context = { window: {}, globalThis: {} };
  const indexPath = `languages/${language}/curriculum/${level.toLowerCase()}/index.js`;
  vm.runInNewContext(await readSource(indexPath), context, { timeout: 10000, filename: indexPath });
  const manifest = context.window.GUARDI_CURRICULUM_MANIFESTS?.[language]?.[level];
  assert.ok(manifest, language + ' ' + level + ' manifest must load');
  for (const block of manifest.blocks) {
    const relativePath = block.path.replace(/^\.\//, '');
    vm.runInNewContext(await readSource(relativePath), context, { timeout: 10000, filename: relativePath });
  }
  const blocks = context.window.GUARDI_CURRICULUM_BLOCKS?.[language]?.[level];
  assert.ok(blocks, language + ' ' + level + ' blocks must load');
  const units = manifest.blocks.flatMap(block => {
    const loaded = blocks[block.id]?.units;
    assert.ok(Array.isArray(loaded), language + ' ' + level + ' block ' + block.id + ' must load');
    return Array.from(loaded);
  });
  return { manifest, units };
}

function normalizeOrderToken(value) {
  return typeof value === 'string'
    ? value.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase()
    : '';
}

function distribution(values) {
  const result = {};
  for (const value of values) result[value] = (result[value] || 0) + 1;
  return Object.fromEntries(Object.entries(result).sort((a, b) => Number(a[0]) - Number(b[0])));
}

test('audits effective authored lesson exercises across Italian and French A1-B2', async () => {
  const report = {};
  let totalUnits = 0;
  let totalLessons = 0;
  let belowStandard = 0;

  for (const language of languages) {
    report[language.code] = {};
    const languageVocabEntries = [];
    const languageReferences = [];
    for (const level of language.levels) {
      const { manifest, units } = await loadLevel(language.code, level);
      assert.equal(units.length, manifest.totalUnits, language.code + ' ' + level + ' unit count');
      const validation = validateCurriculumUnits(units, { language: language.code, level });
      const blockingIssues = validation.issues.filter(item => item.severity === 'error');
      assert.deepEqual(blockingIssues, [], language.code + ' ' + level + ' must have no blocking curriculum validation errors');
      languageVocabEntries.push(...units.flatMap(unit => unit.vocab || []));
      languageReferences.push(...validation.references);
      for (const unit of units) {
        assert.ok(Array.isArray(unit.lessons), language.code + ' ' + level + ' ' + unit.id + ' must define explicit lessons');
        assert.ok(unit.lessons.length >= 5 && unit.lessons.length <= 6,
          language.code + ' ' + level + ' ' + unit.id + ' must have 5–6 explicit lessons; got ' + unit.lessons.length);
        const orderExercises = [
          ...(Array.isArray(unit.exercises) ? unit.exercises : []),
          ...unit.lessons.flatMap(lesson => Array.isArray(lesson.exercises) ? lesson.exercises : [])
        ].filter(exercise => exercise.type === 'order');
        for (const exercise of orderExercises) {
          const available = new Map();
          for (const token of Array.isArray(exercise.words) ? exercise.words : []) {
            const key = normalizeOrderToken(token);
            if (key) available.set(key, (available.get(key) || 0) + 1);
          }
          for (const token of Array.isArray(exercise.correctOrder) ? exercise.correctOrder : []) {
            const key = normalizeOrderToken(token);
            const count = available.get(key) || 0;
            assert.ok(key && count > 0,
              language.code + ' ' + level + ' ' + unit.id + ' order exercise has an unavailable or empty answer token: ' + String(token));
            available.set(key, count - 1);
          }
        }
      }
      if (language.code === 'fr' && level === 'A1') {
        for (const unit of units) {
          const availableVocab = new Set(unit.vocab.map(word => word.id));
          for (const lesson of unit.lessons) {
            assert.equal(lesson.exercises.length, 12, unit.id + ' ' + lesson.title + ' lesson exercise count');
            assert.equal(new Set(lesson.exercises.map(exercise => exercise.prompt)).size, 12,
              unit.id + ' ' + lesson.title + ' unique prompts');
            assert.deepEqual(
              [...new Set(lesson.exercises.map(exercise => exercise.type))].sort(),
              ['fill', 'mc', 'order', 'translate_es_target'],
              unit.id + ' ' + lesson.title + ' exercise modalities'
            );
            for (const exercise of lesson.exercises) {
              assert.ok(availableVocab.has(exercise.vocabId),
                unit.id + ' ' + lesson.title + ' exercise references unknown vocabulary: ' + exercise.vocabId);
            }
          }
        }
      }

      // French B1: enforce 12 distinct, vocabulary-linked exercises per authored lesson. Syntax checked after removing duplicate generator fragments.
      if (language.code === 'fr' && level === 'B1') {
        for (const unit of units) {
          const availableVocab = new Set(unit.vocab.map(word => word.id));
          for (const lesson of unit.lessons) {
            assert.equal(lesson.exercises.length, 12, unit.id + ' ' + lesson.title + ' lesson exercise count');
            assert.equal(new Set(lesson.exercises.map(exercise => exercise.prompt)).size, 12,
              unit.id + ' ' + lesson.title + ' unique prompts');
            assert.deepEqual(
              [...new Set(lesson.exercises.map(exercise => exercise.type))].sort(),
              ['mc', 'order', 'translate_es_target', 'write'],
              unit.id + ' ' + lesson.title + ' exercise modalities'
            );
            for (const exercise of lesson.exercises) {
              assert.ok(availableVocab.has(exercise.vocabId),
                unit.id + ' ' + lesson.title + ' exercise references unknown vocabulary: ' + exercise.vocabId);
            }
            const exercisedVocab = new Set(lesson.exercises.map(exercise => exercise.vocabId));
            for (const vocabId of [...lesson.vocabIds, ...lesson.reviewVocabIds]) {
              assert.ok(exercisedVocab.has(vocabId),
                unit.id + ' ' + lesson.title + ' does not actively practice vocabulary: ' + vocabId);
            }
          }
        }
      }

      if (language.code === 'fr' && level === 'B2') {
        for (const unit of units) {
          const availableVocab = new Set(unit.vocab.map(word => word.id));
          for (const lesson of unit.lessons) {
            assert.equal(lesson.exercises.length, 12, unit.id + ' ' + lesson.title + ' lesson exercise count');
            assert.equal(new Set(lesson.exercises.map(exercise => exercise.prompt)).size, 12,
              unit.id + ' ' + lesson.title + ' unique prompts');
            assert.deepEqual(
              [...new Set(lesson.exercises.map(exercise => exercise.type))].sort(),
              ['mc', 'order', 'translate_es_target', 'write'],
              unit.id + ' ' + lesson.title + ' exercise modalities'
            );
            for (const exercise of lesson.exercises) {
              assert.ok(availableVocab.has(exercise.vocabId),
                unit.id + ' ' + lesson.title + ' exercise references unknown vocabulary: ' + exercise.vocabId);
            }
            const exercisedVocab = new Set(lesson.exercises.map(exercise => exercise.vocabId));
            for (const vocabId of [...lesson.vocabIds, ...lesson.reviewVocabIds]) {
              assert.ok(exercisedVocab.has(vocabId),
                unit.id + ' ' + lesson.title + ' does not actively practice vocabulary: ' + vocabId);
            }
          }
        }
      }

      if (language.code === 'fr' && level === 'A2') {
        for (const unit of units) {
          const availableVocab = new Set(unit.vocab.map(word => word.id));
          for (const lesson of unit.lessons) {
            assert.equal(lesson.exercises.length, 12, unit.id + ' ' + lesson.title + ' lesson exercise count');
            assert.equal(new Set(lesson.exercises.map(exercise => exercise.prompt)).size, 12,
              unit.id + ' ' + lesson.title + ' unique prompts');
            assert.deepEqual(
              [...new Set(lesson.exercises.map(exercise => exercise.type))].sort(),
              ['fill', 'mc', 'order', 'translate_es_target'],
              unit.id + ' ' + lesson.title + ' exercise modalities'
            );
            for (const exercise of lesson.exercises) {
              assert.ok(availableVocab.has(exercise.vocabId),
                unit.id + ' ' + lesson.title + ' exercise references unknown vocabulary: ' + exercise.vocabId);
            }
          }
        }
      }

      const lessonCounts = units.flatMap(unit =>
        (Array.isArray(unit.lessons) ? unit.lessons : [])
          .map(lesson => Array.isArray(lesson.exercises) ? lesson.exercises.length : 0)
      );
      const unitExerciseCounts = units.map(unit =>
        Array.isArray(unit.exercises) ? unit.exercises.length : 0
      );
      const missingLessons = units.filter(unit => !Array.isArray(unit.lessons) || unit.lessons.length === 0).length;
      const under12 = lessonCounts.filter(count => count < 12).length;
      const within12to14 = lessonCounts.filter(count => count >= 12 && count <= 14).length;
      const over14 = lessonCounts.filter(count => count > 14).length;
      report[language.code][level] = {
        units: units.length,
        lessons: lessonCounts.length,
        lessonExerciseCounts: distribution(lessonCounts),
        lessonsBelow12: under12,
        lessonsWithin12to14: within12to14,
        lessonsAbove14: over14,
        unitExerciseCounts: distribution(unitExerciseCounts),
        unitsMissingLessons: missingLessons
      };
      totalUnits += units.length;
      totalLessons += lessonCounts.length;
      belowStandard += under12;
    }
    const unresolvedReferences = validateVocabReferences(
      languageVocabEntries,
      languageReferences,
      language.code
    ).filter(item => item.severity === 'error');
    assert.deepEqual(unresolvedReferences, [], language.code + ' A1-B2 must have no unresolved vocabulary references');
  }

  assert.equal(report.fr.A1.lessons, 120);
  assert.equal(report.fr.A1.lessonsWithin12to14, 120);
  assert.equal(report.fr.A1.lessonsBelow12, 0);
  assert.equal(report.fr.A1.lessonsAbove14, 0);
  assert.equal(report.fr.A2.lessons, 200);
  assert.equal(report.fr.A2.lessonsWithin12to14, 200);
  assert.equal(report.fr.A2.lessonsBelow12, 0);
  assert.equal(report.fr.A2.lessonsAbove14, 0);
  assert.equal(report.fr.B1.lessons, 250);
  assert.equal(report.fr.B1.lessonsWithin12to14, 250);
  assert.equal(report.fr.B1.lessonsBelow12, 0);
  assert.equal(report.fr.B1.lessonsAbove14, 0);
  assert.equal(report.fr.B2.lessons, 250);
  assert.equal(report.fr.B2.lessonsWithin12to14, 250);
  assert.equal(report.fr.B2.lessonsBelow12, 0);
  assert.equal(report.fr.B2.lessonsAbove14, 0);
  assert.equal(report.it.A1.lessonsWithin12to14, 120);
  assert.equal(report.it.A1.lessonsBelow12, 0);
  assert.equal(report.it.A2.lessonsWithin12to14, 120);
  assert.equal(report.it.A2.lessonsBelow12, 0);
  assert.equal(report.it.B1.lessons, 250);
  assert.equal(report.it.B1.lessonsWithin12to14, 250);
  assert.equal(report.it.B1.lessonsBelow12, 0);
  assert.equal(report.it.B1.lessonsAbove14, 0);
  assert.equal(report.it.B2.lessons, 250);
  assert.equal(report.it.B2.lessonsWithin12to14, 250);
  assert.equal(report.it.B2.lessonsBelow12, 0);
  assert.equal(report.it.B2.lessonsAbove14, 0);
  report.totals = { units: totalUnits, lessons: totalLessons, lessonsBelow12: belowStandard };
  console.log('ITALIAN_FRENCH_LESSON_EXERCISE_AUDIT=' + JSON.stringify(report));
  assert.equal(totalUnits, 312, 'Italian and French A1-B2 should contain 312 units');
  assert.equal(totalLessons, 1560, 'Italian and French A1-B2 should contain 1,560 lessons');
});
