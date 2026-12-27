'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { loadBloodSrs } = require('../web/bridge.cjs');

const root = path.resolve(__dirname, '..', '..', '..');
const experimentRoot = path.resolve(__dirname, '..');
const fixtures = JSON.parse(fs.readFileSync(path.join(experimentRoot, 'fixtures/srs-parity.json'), 'utf8'));
const wasmPath = path.join(experimentRoot, 'out/srs.wasm');
const recordsSource = fs.readFileSync(path.join(root, 'srs-records.js'), 'utf8');
const aggregationSource = fs.readFileSync(path.join(root, 'srs-aggregation-utils.js'), 'utf8');
const htmlSource = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

function clone(value) {
  return value === undefined ? undefined : JSON.parse(JSON.stringify(value));
}

function extractMethodBody(source, marker) {
  const start = source.indexOf(marker);
  assert.notEqual(start, -1, 'source method found: ' + marker);
  const open = source.indexOf('{', start + marker.length - 1);
  assert.notEqual(open, -1, 'method body opened: ' + marker);
  let depth = 1;
  let quote = null;
  let escaped = false;
  let lineComment = false;
  let blockComment = false;
  for (let i = open + 1; i < source.length; i++) {
    const ch = source[i];
    const next = source[i + 1];
    if (lineComment) {
      if (ch === '\n') lineComment = false;
      continue;
    }
    if (blockComment) {
      if (ch === '*' && next === '/') { blockComment = false; i++; }
      continue;
    }
    if (quote) {
      if (escaped) { escaped = false; continue; }
      if (ch === '\\') { escaped = true; continue; }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '/' && next === '/') { lineComment = true; i++; continue; }
    if (ch === '/' && next === '*') { blockComment = true; i++; continue; }
    if (ch === "'" || ch === '"' || ch === '`') { quote = ch; continue; }
    if (ch === '{') depth++;
    if (ch === '}' && --depth === 0) return source.slice(open + 1, i);
  }
  throw new Error('Unclosed method body: ' + marker);
}

const browserSandbox = { window: {} };
browserSandbox.globalThis = browserSandbox;
vm.createContext(browserSandbox);
vm.runInContext(recordsSource, browserSandbox, { filename: 'srs-records.js' });
vm.runInContext(aggregationSource, browserSandbox, { filename: 'srs-aggregation-utils.js' });
const SRSRecords = browserSandbox.window.SRSRecords;
const SrsAggregationUtils = browserSandbox.SrsAggregationUtils;

const recordAttemptBody = extractMethodBody(htmlSource, 'async recordAttempt(wordId, quality) {');
const markForReviewBody = extractMethodBody(htmlSource, 'async markForReview(wordId) {');
const dueStart = htmlSource.indexOf('const due = all.filter(');
const dueEnd = htmlSource.indexOf('const seenWords = new Set()', dueStart);
assert.ok(dueStart >= 0 && dueEnd > dueStart, 'the current due filtering and sorting block is present');
const dueSource = htmlSource.slice(dueStart, dueEnd);

function makeClock(timestamps) {
  const values = [...timestamps];
  return {
    now() {
      if (values.length === 0) throw new Error('Original SRS method requested an unexpected Date.now()');
      return values.shift();
    }
  };
}

async function runOriginalRecordAttempt(item, quality, timestamps) {
  let saved;
  const method = vm.runInNewContext(
    '(async function(wordId, quality) {' + recordAttemptBody + '\n})',
    { Date: makeClock(timestamps), Math }
  );
  const engine = {
    getMergedSrsItem: async () => clone(item),
    saveAttemptForDuplicateWords: async (_wordId, value) => { saved = clone(value); }
  };
  await method.call(engine, item && item.wordId ? item.wordId : 'fixture-word', quality);
  return saved;
}

async function runOriginalMarkForReview(item, wordId, timestamps) {
  let saved;
  const method = vm.runInNewContext(
    '(async function(wordId) {' + markForReviewBody + '\n})',
    {
      Date: makeClock(timestamps),
      getLearningLevels: () => [{ units: [{ vocab: [{ id: wordId }] }] }]
    }
  );
  const engine = {
    getMergedSrsItem: async () => clone(item),
    saveAttemptForDuplicateWords: async (_wordId, value) => { saved = clone(value); }
  };
  const accepted = await method.call(engine, wordId);
  assert.equal(accepted, true);
  return saved;
}

function runOriginalDue(records, allowedIds, now) {
  return vm.runInNewContext(
    '(() => {' + dueSource + '\nreturn due; })()',
    { all: clone(records), vocabIds: new Set(allowedIds), now, Number }
  );
}

let blood;
test('Blood WASM module loads and exposes the documented ABI', async () => {
  blood = await loadBloodSrs(wasmPath);
  assert.equal(typeof blood.exports.srs_run, 'function');
  assert.ok(blood.exports.memory instanceof WebAssembly.Memory);
});

test('SRS record merge matches the existing JavaScript implementation', async () => {
  const input = fixtures.merge;
  const expected = SRSRecords.merge(clone(input.records), input.wordId);
  const actual = blood.call({ op: 'merge', records: input.records, wordId: input.wordId });
  assert.deepEqual(actual, JSON.parse(JSON.stringify(expected)));
});

test('SRS count normalization matches JavaScript for valid and invalid values', () => {
  for (const value of [0, 5, -1, 1.5, Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER + 1, '5', null, true]) {
    assert.deepEqual(
      blood.call({ op: 'normalize', value }),
      SrsAggregationUtils.normalizeSrsCount(value)
    );
  }
});

test('earliest valid timestamp matches JavaScript at boundary and invalid inputs', () => {
  for (const [current, candidate] of [
    [100, 50], [null, 10], [-1, 4], [1.5, 2],
    [Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER - 1], ['12', 3], [null, null]
  ]) {
    assert.deepEqual(
      blood.call({ op: 'earliest', current, candidate }),
      SrsAggregationUtils.earliestValidTimestamp(current, candidate)
    );
  }
});

test('latest duplicate quality aggregation matches JavaScript', () => {
  const cases = [
    [{ lastQuality: null, lastQualityReviewedAt: null }, { lastReviewed: 200, lastQuality: 3 }],
    [{ lastQuality: 4, lastQualityReviewedAt: 200 }, { lastReviewed: 100, lastQuality: 1 }],
    [{ lastQuality: 3, lastQualityReviewedAt: 200 }, { lastReviewed: 200, lastQuality: 9 }],
    [{ lastQuality: 1, lastQualityReviewedAt: -1 }, { lastReviewed: Number.MAX_SAFE_INTEGER, lastQuality: 5 }]
  ];
  for (const [aggregate, record] of cases) {
    const expectedAggregate = clone(aggregate);
    SrsAggregationUtils.updateLatestSrsQuality(expectedAggregate, clone(record));
    const actual = blood.call({ op: 'updateQuality', aggregate, record });
    assert.deepEqual(actual, expectedAggregate);
  }
});

test('SM-2 attempt outputs match the original method and its Date.now call sequence', async () => {
  for (const item of fixtures.attempts) {
    const timestamps = item.item
      ? [item.now, item.nextReviewNow]
      : [item.initialNextReview, item.now, item.nextReviewNow];
    const expected = await runOriginalRecordAttempt(item.item, item.quality, timestamps);
    const actual = blood.call({
      op: 'recordAttempt',
      item: item.item,
      wordId: item.item ? item.item.wordId : 'new-word',
      quality: item.quality,
      initialNextReview: item.initialNextReview,
      now: item.now,
      nextReviewNow: item.nextReviewNow
    });
    assert.deepEqual(actual, expected, item.name);
  }
});

test('manual review transformation matches the original method for a known word', async () => {
  const input = fixtures.markForReview;
  const expected = await runOriginalMarkForReview(input.item, input.wordId, [input.markedAt]);
  const actual = blood.call({ op: 'markForReview', ...input });
  assert.deepEqual(actual, expected);
});

test('due eligibility and priority ordering match the original JavaScript block', () => {
  const input = fixtures.due;
  const expected = runOriginalDue(input.records, input.allowedIds, input.now);
  const actual = blood.call({ op: 'dueItems', ...input });
  assert.deepEqual(actual, expected);
});
