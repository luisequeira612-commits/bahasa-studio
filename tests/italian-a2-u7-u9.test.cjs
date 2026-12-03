'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadItalianA2() {
  const sandbox = { window: {}, globalThis: {} };
  for (const file of ['units-01-03.js', 'units-04-06.js', 'units-07-09.js']) {
    const source = fs.readFileSync(
      path.join(__dirname, '..', 'languages', 'it', 'curriculum', 'a2', file),
      'utf8'
    );
    vm.runInNewContext(source, sandbox, { timeout: 5000 });
  }
  const blocks = sandbox.window.GUARDI_CURRICULUM_BLOCKS.it.A2;
  return {
    previous: [...blocks['01-03'].units, ...blocks['04-06'].units],
    units: [...blocks['07-09'].units]
  };
}

test('Italian A2 U7-U9 introduce new vocabulary in sequence and retrieve prior items', () => {
  const { previous, units } = loadItalianA2();
  assert.deepEqual(units.map(unit => unit.unitNumber), [7, 8, 9]);
  const previouslyIntroduced = new Set(previous.flatMap(unit => unit.vocab.map(word => word.id)));
  const priorTargets = new Set(previous.flatMap(unit => unit.vocab.map(word => word.target.toLocaleLowerCase('it'))));
  const newTargets = new Set();

  for (const unit of units) {
    assert.equal(unit.lessons.length, 5, unit.id + ' must have five explicit lessons');
    assert.equal(unit.vocab.length, 12, unit.id + ' must have 12 vocabulary entries');
    assert.equal(unit.exercises.length, 15, unit.id + ' must have 15 unit exercises');
    assert.ok(unit.vocab.every(word => word.verification.status === 'not_checked'),
      unit.id + ' vocabulary must remain honestly unverified');
    const vocabIds = new Set(unit.vocab.map(word => word.id));
    assert.equal(vocabIds.size, unit.vocab.length, unit.id + ' must not duplicate vocabulary IDs');
    const introduced = new Set();

    for (const word of unit.vocab) {
      const normalized = word.target.toLocaleLowerCase('it');
      assert.ok(!priorTargets.has(normalized), unit.id + ' reintroduces prior A2 vocabulary: ' + word.target);
      assert.ok(!newTargets.has(normalized), 'new vocabulary repeated across U7-U9: ' + word.target);
      newTargets.add(normalized);
    }

    for (const [index, currentLesson] of unit.lessons.entries()) {
      assert.ok(currentLesson.title && currentLesson.objective && currentLesson.grammar);
      assert.equal(currentLesson.exercises.length, 12,
        unit.id + ' lesson ' + (index + 1) + ' must have exactly 12 exercises');
      const promptKeys = currentLesson.exercises.map(exercise => String(exercise.prompt || '').trim().toLocaleLowerCase('it'));
      assert.equal(new Set(promptKeys).size, promptKeys.length,
        unit.id + ' lesson ' + (index + 1) + ' must not repeat exercise prompts');
      assert.deepEqual(
        [...new Set(currentLesson.exercises.map(exercise => exercise.type))].sort(),
        ['fill', 'mc', 'order', 'translate_es_target'],
        unit.id + ' lesson ' + (index + 1) + ' must use four practice types'
      );
      for (const id of currentLesson.vocabIds || []) {
        assert.ok(vocabIds.has(id), unit.id + ' introduces unknown vocabulary ' + id);
        assert.ok(!introduced.has(id), unit.id + ' introduces vocabulary more than once: ' + id);
      }
      for (const id of currentLesson.reviewVocabIds || []) {
        assert.ok(previouslyIntroduced.has(id) || introduced.has(id),
          unit.id + ' reviews vocabulary before introduction: ' + id);
      }
      const available = new Set([...previouslyIntroduced, ...introduced, ...(currentLesson.vocabIds || [])]);
      for (const exercise of currentLesson.exercises) {
        assert.ok(available.has(exercise.vocabId),
          unit.id + ' lesson ' + (index + 1) + ' exercises vocabulary before introduction: ' + exercise.vocabId);
      }
      const exercised = new Set(currentLesson.exercises.map(exercise => exercise.vocabId));
      for (const id of currentLesson.reviewVocabIds || []) {
        assert.ok(exercised.has(id),
          unit.id + ' lesson ' + currentLesson.title + ' must actively retrieve reviewed vocabulary: ' + id);
      }
      for (const id of currentLesson.vocabIds || []) introduced.add(id);
    }

    assert.deepEqual([...introduced], Array.from(unit.vocab, word => word.id),
      unit.id + ' must introduce every vocabulary item exactly once and in order');
    assert.deepEqual(
      [...new Set(unit.exercises.map(exercise => exercise.type))].sort(),
      ['fill', 'mc', 'order', 'translate_es_target'],
      unit.id + ' must use four distinct practice types'
    );
    for (const exercise of unit.exercises) {
      assert.ok(vocabIds.has(exercise.vocabId) || previouslyIntroduced.has(exercise.vocabId),
        unit.id + ' unit exercise references unknown vocabulary: ' + exercise.vocabId);
    }
    for (const id of introduced) previouslyIntroduced.add(id);
  }
});
