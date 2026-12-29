'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

const sandbox = { window: {} };
for (const file of ['srs-aggregation-utils.js', 'srs-dashboard-aggregation.js']) {
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), sandbox);
}
const api = sandbox.window.SrsDashboardAggregation;

test('aggregates valid SRS records by normalized vocabulary text', () => {
    const records = [
        { key: 'one', val: { attempts: 4, correct: 3, incorrect: 1, repetition: 2, lastReviewed: 200, lastQuality: 4 } },
        { key: 'two', val: { attempts: 2, correct: 2, incorrect: 0, repetition: 4, lastReviewed: 100, lastQuality: 3 } },
        { key: 'ignored', val: { attempts: 99 } },
        { key: 'empty', val: { attempts: 3 } }
    ];
    const validIds = new Set(['one', 'two', 'empty']);
    const vocabulary = new Map([
        ['one', { text: ' Casa ' }],
        ['two', { text: 'casa' }],
        ['empty', { text: '   ' }]
    ]);
    const result = api.aggregateSrsRecords(records, validIds, vocabulary);
    assert.equal(result.size, 1);
    const aggregate = result.get('casa');
    assert.equal(aggregate.attempts, 6);
    assert.equal(aggregate.correct, 5);
    assert.equal(aggregate.incorrect, 1);
    assert.equal(aggregate.repetition, 4);
    assert.equal(aggregate.lastReviewed, 100);
    assert.equal(aggregate.lastQuality, 4);
    assert.equal(aggregate.lastQualityReviewedAt, 200);
});

test('deduplicates identical states while retaining manual review flags', () => {
    const record = { key: 'word', val: { attempts: 3, correct: 2, incorrect: 1, repetition: 1, savedForReview: false, lastReviewed: 50, lastQuality: 2 } };
    const duplicate = { key: 'word', val: { ...record.val, savedForReview: true } };
    const result = api.aggregateSrsRecords([record, duplicate], new Set(['word']), new Map([['word', { text: 'word' }]]));
    const aggregate = result.get('word');
    assert.equal(aggregate.attempts, 3);
    assert.equal(aggregate.savedForReview, true);
    assert.equal(aggregate.seenStates.size, 1);
});

test('ignores malformed records and exposes a frozen API', () => {
    const result = api.aggregateSrsRecords([null, {}, { key: 'word', val: null }], new Set(['word']), new Map());
    assert.equal(result.size, 0);
    assert.equal(Object.isFrozen(api), true);
    assert.deepEqual(Object.keys(api), ['aggregateSrsRecords']);
});
