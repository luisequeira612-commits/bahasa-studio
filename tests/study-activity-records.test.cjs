'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const source = fs.readFileSync(path.join(__dirname, '..', 'study-activity-records.js'), 'utf8');
const sandbox = { window: {}, Date, Number, String, Math, Boolean, Array, Object, Error };
vm.runInNewContext(source, sandbox);
const records = sandbox.window.StudyActivityRecords;

test('date keys use local calendar dates and reject invalid timestamps', () => {
    assert.equal(records.dateKey(new Date(2026, 11, 25, 12)), '2026-12-25');
    assert.throws(() => records.dateKey('not-a-date'), /Fecha de actividad no válida/);
});

test('date key validation rejects impossible dates and malformed values', () => {
    assert.equal(records.isDateKey('2024-02-29'), true);
    assert.equal(records.isDateKey('2026-02-29'), false);
    assert.equal(records.isDateKey('2026-13-01'), false);
    assert.equal(records.isDateKey('2026-1-01'), false);
    assert.equal(records.isDateKey(new Date()), false);
});

test('previous date follows local calendar boundaries including month and year changes', () => {
    assert.equal(records.previousDateKey(new Date(2026, 0, 1, 12)), '2025-12-31');
    assert.equal(records.previousDateKey(new Date(2024, 2, 1, 12)), '2024-02-29');
});

test('safe counters preserve the one-billion inclusive storage limit', () => {
    assert.equal(records.safeCount(0), true);
    assert.equal(records.safeCount(1000000000), true);
    for (const value of [-1, 1.5, NaN, Infinity, '1', 1000000001]) {
        assert.equal(records.safeCount(value), false);
    }
});

test('object guard excludes null and arrays', () => {
    assert.equal(records.isObject({}), true);
    assert.equal(records.isObject(null), false);
    assert.equal(records.isObject([]), false);
});

test('default skill statistics include every stable skill with zero counters', () => {
    const stats = records.defaultSkillStats();
    assert.deepEqual(Array.from(records.skillKeys), [
        'recognition', 'translation', 'listening', 'sentenceBuilding', 'writing', 'conversation'
    ]);
    for (const skill of records.skillKeys) {
        assert.deepEqual(JSON.parse(JSON.stringify(stats[skill])), {
            attempts: 0, correct: 0, incorrect: 0, sessions: 0
        });
    }
});

test('skill statistics normalize invalid entries and keep attempts at least equal to results', () => {
    const normalized = records.normalizeSkillStats({
        listening: { attempts: 1, correct: 2, incorrect: 1, sessions: 3 },
        writing: { attempts: -1, correct: 1, incorrect: 0, sessions: 1 },
        conversation: { attempts: 4, correct: 1, incorrect: 1, sessions: 1000000001 },
        unknown: { attempts: 99 }
    });
    assert.deepEqual(JSON.parse(JSON.stringify(normalized.listening)), {
        attempts: 3, correct: 2, incorrect: 1, sessions: 3
    });
    assert.deepEqual(JSON.parse(JSON.stringify(normalized.writing)), {
        attempts: 1, correct: 1, incorrect: 0, sessions: 1
    });
    assert.deepEqual(JSON.parse(JSON.stringify(normalized.conversation)), {
        attempts: 4, correct: 1, incorrect: 1, sessions: 0
    });
    assert.equal(Object.hasOwn(normalized, 'unknown'), false);
});

test('skill normalization does not mutate the supplied record', () => {
    const input = { listening: { attempts: 2, correct: 1, incorrect: 1, sessions: 0 } };
    const before = JSON.stringify(input);
    records.normalizeSkillStats(input);
    assert.equal(JSON.stringify(input), before);
});

test('public record utilities object is frozen', () => {
    assert.equal(Object.isFrozen(records), true);
});
