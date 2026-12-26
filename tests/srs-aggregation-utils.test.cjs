'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function loadUtils() {
    const sandbox = { window: {} };
    const source = fs.readFileSync(path.join(__dirname, '..', 'srs-aggregation-utils.js'), 'utf8');
    vm.runInNewContext(source, sandbox);
    return sandbox.window.SrsAggregationUtils;
}

test('SRS counts accept only non-negative safe integers without coercion', () => {
    const { normalizeSrsCount } = loadUtils();
    for (const value of [-1, 2.5, '3', null, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1]) {
        assert.equal(normalizeSrsCount(value), 0);
    }
    assert.equal(normalizeSrsCount(0), 0);
    assert.equal(normalizeSrsCount(7), 7);
});

test('earliest SRS timestamp keeps the oldest valid non-negative safe integer', () => {
    const { earliestValidTimestamp } = loadUtils();
    assert.equal(earliestValidTimestamp(null, 200), 200);
    assert.equal(earliestValidTimestamp(200, 100), 100);
    assert.equal(earliestValidTimestamp(100, '50'), 100);
    assert.equal(earliestValidTimestamp(-1, 300), 300);
    assert.equal(earliestValidTimestamp('bad', NaN), null);
    assert.equal(earliestValidTimestamp(0, 0), 0);
});

test('latest SRS quality ignores older records and accepts equal or newer timestamps', () => {
    const { updateLatestSrsQuality } = loadUtils();
    const aggregate = { lastQuality: null, lastQualityReviewedAt: null };
    assert.equal(updateLatestSrsQuality(aggregate, { lastReviewed: 200, lastQuality: 3 }), aggregate);
    updateLatestSrsQuality(aggregate, { lastReviewed: 100, lastQuality: 1 });
    assert.equal(aggregate.lastQuality, 3);
    assert.equal(aggregate.lastQualityReviewedAt, 200);
    updateLatestSrsQuality(aggregate, { lastReviewed: 200, lastQuality: 4 });
    assert.equal(aggregate.lastQuality, 4);
    updateLatestSrsQuality(aggregate, { lastReviewed: 300, lastQuality: 9 });
    assert.equal(aggregate.lastQuality, null);
    assert.equal(aggregate.lastQualityReviewedAt, 300);
});

test('invalid SRS review timestamps leave the aggregate untouched', () => {
    const { updateLatestSrsQuality } = loadUtils();
    const aggregate = { lastQuality: 2, lastQualityReviewedAt: 100 };
    const before = { ...aggregate };
    assert.equal(updateLatestSrsQuality(aggregate, { lastReviewed: '200', lastQuality: 5 }), aggregate);
    assert.deepEqual(aggregate, before);
    assert.equal(updateLatestSrsQuality(null, { lastReviewed: 200, lastQuality: 5 }), null);
    assert.equal(updateLatestSrsQuality(aggregate, null), aggregate);
});

test('SRS aggregation utilities expose a frozen namespace', () => {
    const utils = loadUtils();
    assert.equal(Object.isFrozen(utils), true);
    assert.deepEqual(Object.keys(utils).sort(), [
        'earliestValidTimestamp', 'normalizeSrsCount', 'updateLatestSrsQuality'
    ]);
});


test('array inputs are rejected without mutation', () => {
    const { updateLatestSrsQuality } = loadUtils();
    const aggregate = [];
    const before = JSON.stringify(aggregate);
    assert.equal(updateLatestSrsQuality(aggregate, { lastReviewed: 10, lastQuality: 4 }), aggregate);
    assert.equal(JSON.stringify(aggregate), before);
    const validAggregate = { lastQuality: 2, lastQualityReviewedAt: 5 };
    assert.equal(updateLatestSrsQuality(validAggregate, []), validAggregate);
    assert.deepEqual(validAggregate, { lastQuality: 2, lastQualityReviewedAt: 5 });
});
