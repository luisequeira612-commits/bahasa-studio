import test from 'node:test';
import assert from 'node:assert/strict';
import {
  assertAuthoredLessonCompliance,
  buildAuthoredLessonInventory,
  findAuthoredLessonViolations,
  loadAuthoredLessonLevels,
} from '../scripts/audit-authored-lesson-inventory.mjs';

test('lesson inventory counts authored lesson arrays only and flags units outside the 5–6 standard', () => {
  const report = buildAuthoredLessonInventory([
    { id: 'A1', units: [{ id: 'a1_u1' }, { id: 'a1_u2', lessons: [{}, {}, {}, {}, {}] }] },
    { id: 'B2', units: [{ id: 'b2_u1', lessons: [{}, {}, {}, {}, {}, {}, {}] }] },
  ]);
  assert.equal(report[0].units[0].authoredLessonCount, 0);
  assert.equal(report[0].units[0].compliant, false);
  assert.equal(report[0].units[1].compliant, true);
  assert.equal(report[1].aboveMaximum.length, 1);
  assert.equal(report[1].aboveMaximum[0].id, 'b2_u1');
});

test('strict gate passes only when every implemented unit has 5–6 explicit lessons', () => {
  const compliant = buildAuthoredLessonInventory([
    { id: 'A1', units: [{ id: 'a1_u1', lessons: [{}, {}, {}, {}, {}] }, { id: 'a1_u2', lessons: [{}, {}, {}, {}, {}, {}] }] },
  ]);
  assert.equal(assertAuthoredLessonCompliance(compliant), true);
  assert.deepEqual(findAuthoredLessonViolations(compliant), []);

  const nonCompliant = buildAuthoredLessonInventory([
    { id: 'B1', units: [{ id: 'b1_u1', lessons: [{}, {}] }, { id: 'b1_u2', lessons: Array(7).fill({}) }] },
  ]);
  assert.deepEqual(findAuthoredLessonViolations(nonCompliant), [
    { level: 'B1', id: 'b1_u1', count: 2, reason: 'below-minimum' },
    { level: 'B1', id: 'b1_u2', count: 7, reason: 'above-maximum' },
  ]);
  assert.throws(() => assertAuthoredLessonCompliance(nonCompliant), /2 unit\(s\) violate the explicit 5–6 authored lesson standard/);
});

test('repository inventory baseline uses the retained Portuguese curriculum', async () => {
  const levels = await loadAuthoredLessonLevels();
  assert.deepEqual(levels.map((level) => level.id), ['A1', 'A2', 'B1', 'B2']);
  assert.deepEqual(levels.map((level) => level.units.length), [24, 30, 36, 40]);
  const report = buildAuthoredLessonInventory(levels);
  assert.equal(report.length, 4);
  assert.equal(report.reduce((sum, level) => sum + level.unitCount, 0), 130);
  for (const level of levels) {
    assert.ok(level.units.every((unit) => Array.isArray(unit.lessons) && unit.lessons.length > 0), level.id);
  }
});
