import test from 'node:test';
import assert from 'node:assert/strict';
import { buildUnitContractRows, collectExercises, getLessonStructure } from '../scripts/unit-contract-report.mjs';

test('counts B1 direct and lesson exercises together for the unit contract', () => {
  const levels = [{
    id: 'B1',
    units: [{
      id: 'b1_u1',
      title: 'Unidad de prueba',
      vocab: [{ id: 'b1v1', target: 'comer', esp: 'comer' }],
      reviewVocabIds: ['b1v0'],
      exercises: [
        { type: 'mc', prompt: 'Elige', options: ['Eu como.'], answer: 0 },
        { type: 'fill', prompt: 'Traduce', answer: 'Eu como.' },
        { type: 'order', prompt: 'Ordena', correctOrder: ['Eu', 'comer.'] },
        { type: 'write', prompt: 'Escribe', hint: 'Usa comer', modelAnswer: 'Eu como.' },
      ],
      lessons: [{
        reviewVocabIds: ['b1v0'],
        exercises: [{ type: 'listen', prompt: 'Escucha', answer: 'Eu como.' }],
      }],
    }],
  }];
  const rows = buildUnitContractRows(levels);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].level, 'B1');
  assert.equal(rows[0].count, 5);
  assert.deepEqual(rows[0].types, ['fill', 'listen', 'mc', 'order', 'write']);
  assert.equal(rows[0].full, 5);
  assert.equal(rows[0].own, 1);
  assert.equal(rows[0].review, true);
  assert.equal(rows[0].reviewVocab, 2);
  assert.equal(collectExercises(levels[0].units[0]).length, 5);
});


test('three authored B2 lessons remain three; retired automatic recall padding is not counted', () => {
  const result = getLessonStructure({ vocab: [{ id: 'a' }], lessons: [{}, {}, {}] }, 'B2');
  assert.deepEqual(result, {
    authoredLessons: 3,
    derivedLessons: 0,
    activeRecallPadding: 0,
    runtimeLessons: 3,
    meetsAuthoredTarget: false,
  });
});

test('five or six explicit lessons satisfy the authored lesson-count requirement', () => {
  for (const count of [5, 6]) {
    const result = getLessonStructure({ vocab: [], lessons: Array.from({ length: count }, () => ({})) }, 'B2');
    assert.equal(result.authoredLessons, count);
    assert.equal(result.meetsAuthoredTarget, true);
    assert.equal(result.activeRecallPadding, 0);
  }
});

test('A1 units without authored lessons use the neutral single-lesson fallback', () => {
  const result = getLessonStructure({ vocab: Array.from({ length: 12 }, (_, i) => ({ id: String(i) })) }, 'A1');
  assert.equal(result.authoredLessons, 0);
  assert.equal(result.derivedLessons, 0);
  assert.equal(result.activeRecallPadding, 0);
  assert.equal(result.runtimeLessons, 1);
  assert.equal(result.meetsAuthoredTarget, false);
});
