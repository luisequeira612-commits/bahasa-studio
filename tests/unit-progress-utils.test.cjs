'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function loadUtils() {
    const sandbox = { window: {} };
    const source = fs.readFileSync(path.join(__dirname, '..', 'unit-progress-utils.js'), 'utf8');
    vm.runInNewContext(source, sandbox);
    return sandbox.window.UnitProgressUtils;
}

test('lesson progress keys preserve string conversion and separator', () => {
    const { unitLessonProgressKey } = loadUtils();
    assert.equal(unitLessonProgressKey('a1_u1', 0), 'a1_u1::0');
    assert.equal(unitLessonProgressKey(42, 3), '42::3');
    assert.equal(unitLessonProgressKey(null, undefined), 'null::undefined');
});

test('assessment approval uses the existing inclusive 80 percent threshold', () => {
    const { isUnitAssessmentPassed } = loadUtils();
    assert.equal(isUnitAssessmentPassed(8, 10), true);
    assert.equal(isUnitAssessmentPassed(9, 10), true);
    assert.equal(isUnitAssessmentPassed(7, 10), false);
    assert.equal(isUnitAssessmentPassed(4, 5), true);
});

test('assessment approval rejects empty totals and invalid numeric results', () => {
    const { isUnitAssessmentPassed } = loadUtils();
    assert.equal(isUnitAssessmentPassed(0, 0), false);
    assert.equal(isUnitAssessmentPassed(10, 0), false);
    assert.equal(isUnitAssessmentPassed(8, -10), false);
    assert.equal(isUnitAssessmentPassed(NaN, 10), false);
    assert.equal(isUnitAssessmentPassed(8, NaN), false);
});

test('progress utilities are exposed through a frozen namespace', () => {
    const { window } = { window: loadUtils() };
    assert.equal(Object.isFrozen(window), true);
    assert.deepEqual(Object.keys(window).sort(), ['isUnitAssessmentPassed', 'unitLessonProgressKey']);
});
