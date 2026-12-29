'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function loadPolicy() {
    const sandbox = { window: {} };
    const source = fs.readFileSync(path.join(__dirname, '..', 'course-level-policy.js'), 'utf8');
    vm.runInNewContext(source, sandbox);
    return sandbox.window.CourseLevelPolicy;
}

test('level completion requires a published non-empty level and every unit', () => {
    const { isLevelComplete } = loadPolicy();
    const levels = [{ id: 'A1', units: [{ id: 'u1' }, { id: 'u2' }] }, { id: 'A2', units: [] }];
    assert.equal(isLevelComplete(levels, 'A1', ['u1', 'u2']), true);
    assert.equal(isLevelComplete(levels, 'A1', ['u1']), false);
    assert.equal(isLevelComplete(levels, 'A2', []), false);
    assert.equal(isLevelComplete(levels, 'B1', ['u1']), false);
    assert.equal(isLevelComplete(levels, 'A1', null), false);
});

test('B2 publication keeps the existing explicit unit number and legacy id rules', () => {
    const { isPublishedB2Unit } = loadPolicy();
    const level = { id: 'B2', units: [], totalUnits: 40 };
    assert.equal(isPublishedB2Unit({ id: 'b2_u1', unitNumber: 1 }, level), true);
    assert.equal(isPublishedB2Unit({ id: 'b2_u41', unitNumber: 41 }, level), false);
    assert.equal(isPublishedB2Unit({ id: 'ptbr_b2_u60' }, { ...level, totalUnits: 60 }), true);
    assert.equal(isPublishedB2Unit({ id: 'b2_u0' }, level), false);
    assert.equal(isPublishedB2Unit({ id: 'custom_unit' }, level), false);
});

test('learning levels preserve A2 gate and return only published B2 units', () => {
    const { getLearningLevels } = loadPolicy();
    const levels = [
        { id: 'A1', units: [{ id: 'a1_u1' }] },
        { id: 'A2', units: [{ id: 'a2_u1' }] },
        { id: 'B2', totalUnits: 2, units: [{ id: 'b2_u1', unitNumber: 1 }, { id: 'b2_u3', unitNumber: 3 }] }
    ];
    const closed = getLearningLevels(levels, false);
    assert.deepEqual(closed.map(level => level.id), ['A1', 'B2']);
    assert.deepEqual(closed[1].units.map(unit => unit.id), ['b2_u1']);
    const open = getLearningLevels(levels, true);
    assert.deepEqual(open.map(level => level.id), ['A1', 'A2', 'B2']);
    assert.equal(levels[2].units.length, 2, 'source curriculum remains unchanged');
});

test('policy API is frozen', () => {
    assert.equal(Object.isFrozen(loadPolicy()), true);
});


test('visible learning units preserve existing level limits without mutating curriculum', () => {
    const { getVisibleLearningUnits } = loadPolicy();
    const a1Units = [{ id: 'a1_u1' }, { id: 'a1_u2' }];
    assert.equal(getVisibleLearningUnits({ id: 'A1', units: a1Units }), a1Units);
    const b2Units = Array.from({ length: 65 }, (_, index) => ({ id: 'b2_u' + (index + 1) }));
    const visibleB2 = getVisibleLearningUnits({ id: 'B2', units: b2Units });
    assert.equal(visibleB2.length, 60);
    assert.equal(b2Units.length, 65);
    assert.equal(getVisibleLearningUnits(null).length, 0);
});

test('learning level progress keeps the rounded completion percentage and empty-state behavior', () => {
    const { getLearningLevelProgress } = loadPolicy();
    const level = { id: 'A1', units: [{ id: 'u1' }, { id: 'u2' }, { id: 'u3' }] };
    const progress = getLearningLevelProgress(level, (_level, unit) => ({ completed: unit.id !== 'u2' }));
    assert.equal(progress.total, 3);
    assert.equal(progress.completed, 2);
    assert.equal(progress.percent, 67);
    const b2 = { id: 'B2', units: Array.from({ length: 65 }, (_, index) => ({ id: 'b2_u' + (index + 1) })) };
    const b2Progress = getLearningLevelProgress(b2, () => ({ completed: true }));
    assert.equal(b2Progress.total, 60);
    assert.equal(b2Progress.completed, 60);
    assert.equal(b2Progress.percent, 100);
    const empty = getLearningLevelProgress(null, () => {
        throw new Error('progress callback must not run without a level');
    });
    assert.equal(empty.total, 0);
    assert.equal(empty.completed, 0);
    assert.equal(empty.percent, 0);
});

test('unit unlock messages preserve same-level, cross-level and B2 wording', () => {
    const { getUnitUnlockMessage } = loadPolicy();
    const a1 = { id: 'A1', units: [{ id: 'a1_u1' }, { id: 'a1_u2' }] };
    const a2 = { id: 'A2', units: [{ id: 'a2_u1' }] };
    const b2 = { id: 'B2', units: [{ id: 'b2_u1' }] };
    const levels = [a1, a2, b2];
    assert.equal(getUnitUnlockMessage(a1, a1.units[1], levels), 'Completa la Unidad 1 para desbloquear esta');
    assert.equal(getUnitUnlockMessage(a2, a2.units[0], levels), 'Completa la Unidad 2 para desbloquear esta');
    assert.equal(getUnitUnlockMessage(b2, b2.units[0], levels), 'B2 continúa en desarrollo.');
    assert.equal(getUnitUnlockMessage(a1, a1.units[0], levels), 'Esta unidad todavía está bloqueada.');
    const emptyPrevious = { id: 'A1', units: [] };
    const next = { id: 'A2', units: [{ id: 'a2_u1' }] };
    assert.equal(getUnitUnlockMessage(next, next.units[0], [emptyPrevious, next]),
        'Esta unidad todavía está bloqueada.');
});

test('App keeps compatibility methods while delegating level models to CourseLevelPolicy', () => {
    const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    assert.match(html, /getVisibleLearningUnits\(level\)\s*\{\s*return CourseLevelPolicy\.getVisibleLearningUnits\(level\);/);
    assert.match(html, /getLearningLevelProgress\(level\)\s*\{\s*return CourseLevelPolicy\.getLearningLevelProgress\(level, getUnitProgressState\);/);
    assert.match(html, /getUnitUnlockMessage\(level, unit\)\s*\{\s*return CourseLevelPolicy\.getUnitUnlockMessage\(level, unit, CourseData\.levels\);/);
});


test('course unit lookup returns the first matching unit and preserves curriculum references', () => {
    const { findCourseUnit } = loadPolicy();
    const firstUnit = { id: 'pt_a1_u1' };
    const firstLevel = { id: 'A1', units: [firstUnit] };
    const duplicateUnit = { id: 'pt_a1_u1' };
    const secondLevel = { id: 'A2', units: [duplicateUnit] };
    const found = findCourseUnit([firstLevel, secondLevel], 'pt_a1_u1');
    assert.equal(found.level, firstLevel);
    assert.equal(found.unit, firstUnit);
    assert.equal(findCourseUnit([firstLevel, secondLevel], 'missing'), null);
});

test('App keeps findCourseUnit as a compatibility facade over CourseLevelPolicy', () => {
    const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    assert.match(html, /findCourseUnit\(unitId\)\s*\{\s*return CourseLevelPolicy\.findCourseUnit\(CourseData\.levels, unitId\);/);
});
