'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function loadApi() {
    const context = { window: {}, Number, String, Object };
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'srs-review-prioritization.js'), 'utf8'), context);
    return context.window.SrsReviewPrioritization;
}

function history(overrides = {}) {
    return { attempts: 4, incorrect: 1, repetition: 0, savedForReview: false, lastReviewed: 10, lastQuality: null, ...overrides };
}

test('ranking preserves saved-for-review, error-rate, repetition and review-date priority', () => {
    const api = loadApi();
    const entries = [
        ['low', history({ incorrect: 1, attempts: 10 })],
        ['saved', history({ savedForReview: true, incorrect: 0 })],
        ['high', history({ incorrect: 3, attempts: 4 })],
        ['mastered', history({ incorrect: 4, repetition: 4 })]
    ];
    assert.deepEqual(Array.from(api.rankSrsWordHistory(entries), entry => entry[0]), ['saved', 'high', 'low']);
    assert.deepEqual(entries.map(entry => entry[0]), ['low', 'saved', 'high', 'mastered']);
});

test('weak and isolated lists keep their distinct quality thresholds and vocabulary mapping', () => {
    const api = loadApi();
    const vocab = [
        { id: 'a', text: 'hola' },
        { id: 'b', text: 'gracias' },
        { id: 'c', text: 'adios' }
    ];
    const result = api.buildSrsReviewWordLists([
        ['hola', history({ incorrect: 2, attempts: 3, lastQuality: null })],
        ['gracias', history({ incorrect: 1, lastQuality: 2 })],
        ['adios', history({ incorrect: 2, lastQuality: 4 })],
        ['missing', history({ savedForReview: true, incorrect: 0 })]
    ], vocab);
    assert.deepEqual(Array.from(result.weakWords, word => word.id), ['a']);
    assert.deepEqual(Array.from(result.isolatedWords, word => word.id), ['b']);
});

test('each recommendation list is capped at five and the namespace is frozen', () => {
    const api = loadApi();
    const entries = Array.from({ length: 7 }, (_, index) => [
        'word' + index,
        history({ incorrect: 2, attempts: 2, lastReviewed: index })
    ]);
    const vocab = entries.map(([term]) => ({ id: term, text: term }));
    const result = api.buildSrsReviewWordLists(entries, vocab);
    assert.equal(result.weakWords.length, 5);
    assert.equal(result.isolatedWords.length, 0);
    assert.equal(Object.isFrozen(api), true);
});
