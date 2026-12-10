import test from 'node:test';
import assert from 'node:assert/strict';
import { loadInlineB1Curriculum } from '../scripts/load-inline-b1-curriculum.mjs';
import { loadIndonesianCurriculum } from '../scripts/load-indonesian-curriculum.mjs';

test('loads all 50 current B1 units from the external manifest and blocks', () => {
  const b1 = loadInlineB1Curriculum();
  assert.equal(b1.id, 'B1');
  assert.equal(b1.totalUnits, 50);
  assert.equal(b1.units.length, 50);
  assert.equal(b1.units[0].id, 'b1_u1');
  assert.equal(b1.units[49].id, 'b1_u50');
});

test('does not reintroduce historical displaced B1 U4-U6 content', () => {
  const b1 = loadIndonesianCurriculum('B1');
  const activeIds = b1.units.map(unit => unit.id);
  assert.deepEqual(activeIds.slice(3, 6), ['b1_u4', 'b1_u5', 'b1_u6']);
  assert.ok(b1.units[3].lessons.length > 0, 'the current replacement U4 is active');
});

test('rejects unsupported levels rather than falling back to inline CourseData', () => {
  assert.throws(() => loadIndonesianCurriculum('C1'), /Only Indonesian B1\/B2/);
});
