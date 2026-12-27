'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { loadBloodSrs } = require('../web/bridge.cjs');

const root = path.resolve(__dirname, '..', '..', '..');
const base = path.resolve(__dirname, '..');
const fixtures = JSON.parse(fs.readFileSync(path.join(base, 'fixtures/srs-parity.json'), 'utf8'));
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

function clone(value) {
  return value === undefined ? undefined : JSON.parse(JSON.stringify(value));
}

function extractBody(source, marker) {
  const start = source.indexOf(marker);
  assert.notEqual(start, -1, 'method found: ' + marker);
  const open = source.indexOf('{', start + marker.length - 1);
  let depth = 1, quote = null, escaped = false, line = false, block = false;
  for (let i = open + 1; i < source.length; i++) {
    const ch = source[i], next = source[i + 1];
    if (line) { if (ch === '\n') line = false; continue; }
    if (block) { if (ch === '*' && next === '/') { block = false; i++; } continue; }
    if (quote) {
      if (escaped) { escaped = false; continue; }
      if (ch === '\\') { escaped = true; continue; }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '/' && next === '/') { line = true; i++; continue; }
    if (ch === '/' && next === '*') { block = true; i++; continue; }
    if (ch === "'" || ch === '"' || ch === '`') { quote = ch; continue; }
    if (ch === '{') depth++;
    if (ch === '}' && --depth === 0) return source.slice(open + 1, i);
  }
  throw new Error('Unclosed method: ' + marker);
}

const sandbox = { window: {} };
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(root, 'srs-records.js'), 'utf8'), sandbox);
vm.runInContext(fs.readFileSync(path.join(root, 'srs-aggregation-utils.js'), 'utf8'), sandbox);
const recordsApi = sandbox.window.SRSRecords || sandbox.SRSRecords;
const aggregateApi = sandbox.SrsAggregationUtils || sandbox.window.SrsAggregationUtils;
assert.ok(recordsApi && aggregateApi, 'original JavaScript SRS modules load');

const attemptBody = extractBody(html, 'async recordAttempt(wordId, quality) {');
const markBody = extractBody(html, 'async markForReview(wordId) {');
const dueStart = html.indexOf('const due = all.filter(');
const dueEnd = html.indexOf('const seenWords = new Set()', dueStart);
assert.ok(dueStart >= 0 && dueEnd > dueStart, 'original due-item filtering and sort block exists');
const dueBody = html.slice(dueStart, dueEnd);

function clockFor(values) {
  const queue = [...values];
  return { now() {
    if (!queue.length) throw new Error('Unexpected Date.now() in source oracle');
    return queue.shift();
  } };
}

async function originalAttempt(item, quality, timestamps) {
  let saved;
  const method = vm.runInNewContext('(async function(wordId, quality) {' + attemptBody + '\n})', {
    Date: clockFor(timestamps), Math
  });
  const engine = {
    getMergedSrsItem: async () => clone(item),
    saveAttemptForDuplicateWords: async (_id, value) => { saved = clone(value); }
  };
  await method.call(engine, item?.wordId || 'new-word', quality);
  return saved;
}

async function originalMark(item, wordId, timestamps) {
  let saved;
  const method = vm.runInNewContext('(async function(wordId) {' + markBody + '\n})', {
    Date: clockFor(timestamps),
    getLearningLevels: () => [{ units: [{ vocab: [{ id: wordId }] }] }]
  });
  const engine = {
    getMergedSrsItem: async () => clone(item),
    saveAttemptForDuplicateWords: async (_id, value) => { saved = clone(value); }
  };
  assert.equal(await method.call(engine, wordId), true);
  return saved;
}

function originalDue(records, allowedIds, now) {
  const fn = vm.runInNewContext('(function(all, vocabIds, now) {' + dueBody + '\nreturn due;})', { Number });
  return fn(clone(records), new Set(allowedIds), now);
}

let blood;
test('Blood WASM loads with memory, allocator, and SRS export', async () => {
  blood = await loadBloodSrs(path.join(base, 'out/srs.wasm'));
  for (const name of ['memory', 'blood_alloc', 'blood_free', 'srs_run']) {
    assert.ok(name in blood.exports, 'export ' + name);
  }
});

test('merge matches the original SRSRecords.merge implementation', () => {
  const input = fixtures.merge;
  const expected = recordsApi.merge(clone(input.records), input.wordId);
  assert.deepEqual(blood.call({ op: 'merge', ...input }), clone(expected));
});

test('aggregation helpers match JavaScript for boundaries and invalid inputs', () => {
  for (const value of [0, 5, -1, 1.5, Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER + 1, '5', null, true]) {
    assert.deepEqual(blood.call({ op: 'normalize', value }), aggregateApi.normalizeSrsCount(value));
  }
  for (const [current, candidate] of [[100, 50], [null, 10], [-1, 4], [1.5, 2], [Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER - 1], ['12', 3], [null, null]]) {
    assert.deepEqual(blood.call({ op: 'earliest', current, candidate }), aggregateApi.earliestValidTimestamp(current, candidate));
  }
});

test('latest quality aggregation matches JavaScript', () => {
  const cases = [
    [{ lastQuality: null, lastQualityReviewedAt: null }, { lastReviewed: 200, lastQuality: 3 }],
    [{ lastQuality: 4, lastQualityReviewedAt: 200 }, { lastReviewed: 100, lastQuality: 1 }],
    [{ lastQuality: 3, lastQualityReviewedAt: 200 }, { lastReviewed: 200, lastQuality: 9 }],
    [{ lastQuality: 1, lastQualityReviewedAt: -1 }, { lastReviewed: Number.MAX_SAFE_INTEGER, lastQuality: 5 }]
  ];
  for (const [aggregate, record] of cases) {
    const expected = clone(aggregate);
    aggregateApi.updateLatestSrsQuality(expected, clone(record));
    assert.deepEqual(blood.call({ op: 'updateQuality', aggregate, record }), expected);
  }
});

test('recordAttempt matches original code, including its Date.now reads', async () => {
  const edgeCases = [
    {
      name: 'exactly-twelve-hour-boundary',
      item: { wordId: 'boundary', interval: 1, repetition: 1, efactor: 2.5, attempts: 1, correct: 1, incorrect: 0, lastReviewed: 0 },
      quality: 3, initialNextReview: 900, now: 43200000, nextReviewNow: 43200100
    },
    {
      name: 'clock-moved-backwards',
      item: { wordId: 'backwards', interval: 1, repetition: 1, efactor: 2.5, attempts: 1, correct: 1, incorrect: 0, lastReviewed: 200 },
      quality: 3, initialNextReview: 900, now: 100, nextReviewNow: 110
    },
    {
      name: 'missing-repetition-field',
      item: { wordId: 'missing-repetition', interval: 2, efactor: 2.5, attempts: 1, correct: 0, incorrect: 0, lastReviewed: 500 },
      quality: 3, initialNextReview: 900, now: 1000, nextReviewNow: 1100
    },
    {
      name: 'non-numeric-quality',
      item: { wordId: 'invalid-quality', interval: 6, repetition: 2, efactor: 2.4, attempts: 3, correct: 2, incorrect: 1, lastReviewed: 500 },
      quality: 'not-a-number', initialNextReview: 900, now: 1000, nextReviewNow: 1100
    }
  ];
  for (const input of [...fixtures.attempts, ...edgeCases]) {
    const times = input.item
      ? [input.now, input.nextReviewNow]
      : [input.initialNextReview, input.now, input.nextReviewNow];
    const expected = await originalAttempt(input.item, input.quality, times);
    const actual = blood.call({
      op: 'recordAttempt', item: input.item, wordId: input.item?.wordId || 'new-word',
      quality: input.quality, initialNextReview: input.initialNextReview,
      now: input.now, nextReviewNow: input.nextReviewNow
    });
    assert.deepEqual(actual, expected, input.name);
  }
});

test('markForReview transformation matches the original method for a known word', async () => {
  const input = fixtures.markForReview;
  const expected = await originalMark(input.item, input.wordId, [input.markedAt]);
  assert.deepEqual(blood.call({ op: 'markForReview', ...input }), expected);
});

test('due-item eligibility and ordering match the original filter and comparator', () => {
  const input = fixtures.due;
  assert.deepEqual(
    blood.call({ op: 'dueItems', ...input }),
    originalDue(input.records, input.allowedIds, input.now)
  );
});
