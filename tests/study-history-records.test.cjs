'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function loadRecords() {
    const sandbox = { window: {}, Date, Number, String, Math };
    const source = fs.readFileSync(path.join(__dirname, '..', 'study-history-records.js'), 'utf8');
    vm.runInNewContext(source, sandbox);
    return sandbox.window.StudyHistoryRecords;
}

test('history date keys accept only real calendar dates in YYYY-MM-DD format', () => {
    const { validDateKey } = loadRecords();
    assert.equal(validDateKey('2026-12-25'), true);
    assert.equal(validDateKey('2024-02-29'), true);
    assert.equal(validDateKey('2000-02-29'), true);
    assert.equal(validDateKey('1900-02-29'), false);
    for (const value of ['2026-02-29', '2024-13-01', '2026-2-05', '2026-04-31', 20261225, null]) {
        assert.equal(validDateKey(value), false);
    }
});

test('history counters accept only bounded non-negative safe integers', () => {
    const { safeCount } = loadRecords();
    assert.equal(safeCount(0), true);
    assert.equal(safeCount(1000000000), true);
    for (const value of [-1, 1.5, '2', null, NaN, Infinity, 1000000001]) assert.equal(safeCount(value), false);
});

test('empty history days contain the stable complete counter shape', () => {
    const { emptyDay } = loadRecords();
    assert.deepEqual(JSON.parse(JSON.stringify(emptyDay('2026-12-25'))), {
        date: '2026-12-25', xp: 0, lessons: 0, reviews: 0, attempts: 0, correct: 0, sessions: 0
    });
});

test('history normalization rejects invalid dates, sanitizes counters and caps correct answers', () => {
    const { normalizeDay } = loadRecords();
    assert.equal(normalizeDay(null), null);
    assert.equal(normalizeDay({ date: '2026-02-30' }), null);
    assert.deepEqual(JSON.parse(JSON.stringify(normalizeDay({
        date: '2026-12-25', xp: -1, lessons: 2.5, reviews: 3, attempts: 4, correct: 9, sessions: '1', extra: true
    }))), {
        date: '2026-12-25', xp: 0, lessons: 0, reviews: 3, attempts: 4, correct: 4, sessions: 0
    });
});

test('study history record utilities expose a frozen namespace', () => {
    const records = loadRecords();
    assert.equal(Object.isFrozen(records), true);
    assert.deepEqual(Object.keys(records).sort(), ['emptyDay', 'normalizeDay', 'safeCount', 'validDateKey']);
});


test('history normalization rejects array-shaped records even when date properties are attached', () => {
    const { normalizeDay } = loadRecords();
    const malformed = Object.assign([], {
        date: '2026-12-25',
        xp: 10,
        lessons: 1,
        reviews: 0,
        attempts: 1,
        correct: 1,
        sessions: 0
    });
    assert.equal(normalizeDay(malformed), null);
});
