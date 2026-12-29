'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'srs-dashboard-summary.js'), 'utf8'), sandbox);
const api = sandbox.window.SrsDashboardSummary;

test('builds SRS dashboard totals and percentages from aggregated records', () => {
    const summary = api.buildSummary([
        { attempts: 5, correct: 4, incorrect: 1, repetition: 4, savedForReview: false },
        { attempts: 3, correct: 2, incorrect: 1, repetition: 2, savedForReview: true },
        { attempts: 0, correct: 0, incorrect: 0, repetition: 0, savedForReview: true }
    ], 10);
    assert.deepEqual(summary, {
        totalVocab: 10,
        trackedVocab: 3,
        mastered: 1,
        masteredPercent: 10,
        attempts: 8,
        correct: 6,
        accuracyLabel: '75%',
        needsPractice: 2,
        savedForReview: 2
    });
});

test('handles empty records and invalid vocabulary totals without division errors', () => {
    assert.deepEqual(api.buildSummary([], 0), {
        totalVocab: 0, trackedVocab: 0, mastered: 0, masteredPercent: 0,
        attempts: 0, correct: 0, accuracyLabel: '—', needsPractice: 0, savedForReview: 0
    });
    assert.equal(api.buildSummary([], -4).totalVocab, 0);
    assert.equal(api.buildSummary([], 2.5).masteredPercent, 0);
});

test('exposes a frozen summary API', () => {
    assert.equal(Object.isFrozen(api), true);
    assert.deepEqual(Object.keys(api), ['buildSummary']);
});
