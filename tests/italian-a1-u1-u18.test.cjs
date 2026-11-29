'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadBlock(filename, blockId) {
  const source = fs.readFileSync(path.join(__dirname, '..', 'languages', 'it', 'curriculum', 'a1', filename), 'utf8');
  const sandbox = { window: {}, globalThis: {} };
  vm.runInNewContext(source, sandbox, { timeout: 5000 });
  return Array.from(sandbox.window.GUARDI_CURRICULUM_BLOCKS.it.A1[blockId].units);
}

test('Italian A1 U1-U18 have five explicit lessons, ordered vocabulary and four practice types', () => {
  const units = [
    ...loadBlock('units-01-03.js', '01-03'),
    ...loadBlock('units-04-06.js', '04-06'),
    ...loadBlock('units-07-09.js', '07-09'),
    ...loadBlock('units-10-12.js', '10-12'),
    ...loadBlock('units-13-15.js', '13-15'),
    ...loadBlock('units-16-18.js', '16-18')
  ];
  assert.deepEqual(units.map(unit => unit.unitNumber), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]);

  const previouslyIntroduced = new Set();
  const globalVocabIds = new Set();

  for (const unit of units) {
    assert.equal(unit.lessons.length, 5, unit.id + ' must have five explicit lessons');
    assert.ok(unit.exercises.length >= 14 && unit.exercises.length <= 22,
      unit.id + ' must have 14-22 unit exercises');

    const vocabIds = new Set(unit.vocab.map(word => word.id));
    assert.equal(vocabIds.size, unit.vocab.length, unit.id + ' must not duplicate vocabulary IDs');

    for (const word of unit.vocab) {
      assert.ok(!globalVocabIds.has(word.id), 'vocabulary ID must be unique across U1-U18: ' + word.id);
      globalVocabIds.add(word.id);
      assert.equal(word.verification.status, 'not_checked', word.id + ' must remain unverified');
    }

    const introduced = new Set();
    for (const [index, lesson] of unit.lessons.entries()) {
      assert.ok(lesson.title && lesson.objective && lesson.grammar);
      assert.ok(Array.isArray(lesson.exercises) && lesson.exercises.length >= 3,
        unit.id + ' lesson ' + (index + 1) + ' needs active practice');

      for (const id of lesson.vocabIds || []) {
        assert.ok(vocabIds.has(id), unit.id + ' introduces unknown vocabulary ' + id);
        assert.ok(!introduced.has(id), unit.id + ' introduces vocabulary more than once: ' + id);
      }

      for (const id of lesson.reviewVocabIds || []) {
        assert.ok(previouslyIntroduced.has(id) || introduced.has(id), unit.id + ' reviews vocabulary before it was introduced: ' + id);
      }

      const available = new Set([...previouslyIntroduced, ...introduced, ...(lesson.vocabIds || [])]);
      for (const exercise of lesson.exercises) {
        assert.ok(available.has(exercise.vocabId),
          unit.id + ' lesson ' + (index + 1) + ' exercises vocabulary before introduction: ' + exercise.vocabId);
      }

      const exercised = new Set(lesson.exercises.map(exercise => exercise.vocabId));
      for (const id of lesson.reviewVocabIds || []) {
        assert.ok(exercised.has(id), unit.id + ' lesson ' + lesson.title + ' must actively retrieve reviewed vocabulary: ' + id);
      }

      for (const id of lesson.vocabIds || []) introduced.add(id);
    }

    assert.deepEqual(
      [...introduced],
      Array.from(unit.vocab, word => word.id),
      unit.id + ' must introduce every unit vocabulary item exactly once and in order'
    );

    for (const id of introduced) previouslyIntroduced.add(id);
    assert.deepEqual(
      [...new Set(unit.exercises.map(exercise => exercise.type))].sort(),
      ['fill', 'mc', 'order', 'translate_es_target'],
      unit.id + ' must use four distinct practice types'
    );
  }
});
