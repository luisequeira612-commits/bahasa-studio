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
    assert.deepEqual(Array.from(closed, level => level.id), ['A1', 'B2']);
    assert.deepEqual(Array.from(closed[1].units, unit => unit.id), ['b2_u1']);
    const open = getLearningLevels(levels, true);
    assert.deepEqual(Array.from(open, level => level.id), ['A1', 'A2', 'B2']);
    assert.equal(levels[2].units.length, 2, 'source curriculum remains unchanged');
});

test('policy API is frozen', () => {
    assert.equal(Object.isFrozen(loadPolicy()), true);
});
