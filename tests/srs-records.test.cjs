'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '..', 'srs-records.js'), 'utf8');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const srsEngine = fs.readFileSync(path.join(__dirname, '..', 'srs-engine.js'), 'utf8');
function load() { const sandbox = { window: {} }; vm.runInNewContext(source, sandbox); return sandbox.window.SRSRecords; }

test('empty and invalid collections return null', () => {
    const api = load();
    assert.equal(api.merge([], 'word-1'), null);
    assert.equal(api.merge(null, 'word-1'), null);
});
test('mirrored snapshots count once and use the canonical word id', () => {
    const api = load();
    const snapshot = { attempts: 4, correct: 3, incorrect: 1, lastReviewed: 100, interval: 6, repetition: 2, efactor: 2.4, nextReview: 200, savedForReview: false, markedAt: 100, lastQuality: 3 };
    const merged = api.merge([snapshot, { ...snapshot }], 'canonical');
    assert.equal(merged.wordId, 'canonical');
    assert.equal(merged.attempts, 4);
    assert.equal(merged.correct, 3);
    assert.equal(merged.incorrect, 1);
    assert.equal(merged.interval, 6);
});
test('distinct histories add counters and latest review supplies scheduling fields', () => {
    const merged = load().merge([
        { attempts: 2, correct: 1, incorrect: 1, lastReviewed: 100, interval: 1, repetition: 1, efactor: 2.1, nextReview: 150 },
        { attempts: 3, correct: 3, incorrect: 0, lastReviewed: 300, interval: 12, repetition: 4, efactor: 2.7, nextReview: 500 }
    ], 'word-2');
    assert.equal(merged.attempts, 5);
    assert.equal(merged.correct, 4);
    assert.equal(merged.incorrect, 1);
    assert.equal(merged.lastReviewed, 300);
    assert.equal(merged.interval, 12);
    assert.equal(merged.nextReview, 500);
});
test('latest mark status wins independently of the scheduling snapshot', () => {
    const merged = load().merge([
        { attempts: 1, lastReviewed: 500, markedAt: 500, savedForReview: false, lastQuality: 5 },
        { attempts: 1, lastReviewed: 300, markedAt: 700, savedForReview: true, lastQuality: 1 }
    ], 'word-3');
    assert.equal(merged.lastReviewed, 500);
    assert.equal(merged.savedForReview, true);
    assert.equal(merged.lastQuality, 1);
});
test('legacy status timestamps fall back to lastReviewed', () => {
    const merged = load().merge([
        { attempts: 1, lastReviewed: 200, savedForReview: true, lastQuality: 1 },
        { attempts: 1, lastReviewed: 400, savedForReview: false, lastQuality: 5 }
    ], 'word-4');
    assert.equal(merged.savedForReview, false);
    assert.equal(merged.lastQuality, 5);
});
test('merge does not mutate persisted snapshots', () => {
    const api = load(), record = { attempts: 1, correct: 1, incorrect: 0, lastReviewed: 100 };
    const before = JSON.stringify(record);
    api.merge([record], 'word-5');
    assert.equal(JSON.stringify(record), before);
});
test('app loads extracted SRS module before inline engine and delegates merge', () => {
    const recordsTag = html.indexOf('<script src="./srs-records.js"></script>');
    const moduleTag = html.indexOf('<script src="./srs-engine.js"></script>');
    const inlineEngine = html.indexOf('<script>', moduleTag);
    assert.ok(recordsTag >= 0, 'SRS records module is included');
    assert.ok(moduleTag > recordsTag, 'SRS engine loads after the record merger');
    assert.ok(inlineEngine > moduleTag, 'SRS engine loads before the inline runtime');
    assert.match(srsEngine, /window\.SRSRecords\.merge\(records, wordId\)/);
    assert.doesNotMatch(html, /function mergeSrsRecords\s*\(/);
});


test('malformed SRS entries are ignored and an all-malformed collection returns null', () => {
    const api = load();
    assert.equal(api.merge([null, undefined, 7, 'bad', []], 'word-invalid'), null);
    const merged = api.merge([
        null,
        7,
        [],
        { attempts: 2, correct: 1, incorrect: 1, lastReviewed: 100, interval: 3, repetition: 1 },
        undefined
    ], 'word-valid');
    assert.equal(merged.wordId, 'word-valid');
    assert.equal(merged.attempts, 2);
    assert.equal(merged.correct, 1);
    assert.equal(merged.incorrect, 1);
});
