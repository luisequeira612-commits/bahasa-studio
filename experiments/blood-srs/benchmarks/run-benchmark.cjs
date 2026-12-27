'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const zlib = require('node:zlib');
const { performance } = require('node:perf_hooks');
const { loadBloodSrs } = require('../web/bridge.cjs');

const root = path.resolve(__dirname, '..', '..', '..');
const base = path.resolve(__dirname, '..');
const fixtures = JSON.parse(fs.readFileSync(path.join(base, 'fixtures/srs-parity.json'), 'utf8'));
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const recordsSource = fs.readFileSync(path.join(root, 'srs-records.js'), 'utf8');
const aggregateSource = fs.readFileSync(path.join(root, 'srs-aggregation-utils.js'), 'utf8');
const bridgeSource = fs.readFileSync(path.join(base, 'web/bridge.cjs'));

function extractBody(source, marker) {
  const start = source.indexOf(marker);
  if (start < 0) throw new Error('Missing source method: ' + marker);
  const open = source.indexOf('{', start + marker.length - 1);
  let depth = 1, quote = null, escaped = false;
  for (let i = open + 1; i < source.length; i++) {
    const ch = source[i];
    if (quote) {
      if (escaped) { escaped = false; continue; }
      if (ch === '\\') { escaped = true; continue; }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') { quote = ch; continue; }
    if (ch === '{') depth++;
    if (ch === '}' && --depth === 0) return source.slice(open + 1, i);
  }
  throw new Error('Unclosed method: ' + marker);
}

const sandbox = { window: {} };
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(recordsSource, sandbox);
vm.runInContext(aggregateSource, sandbox);
const Records = sandbox.window.SRSRecords || sandbox.SRSRecords;
const Aggregates = sandbox.SrsAggregationUtils || sandbox.window.SrsAggregationUtils;
const attemptBody = extractBody(html, 'async recordAttempt(wordId, quality) {');
const markBody = extractBody(html, 'async markForReview(wordId) {');
const dueStart = html.indexOf('const due = all.filter(');
const dueEnd = html.indexOf('const seenWords = new Set()', dueStart);
const dueBody = html.slice(dueStart, dueEnd);

let clockValues = [], currentItem = null, savedItem = null;
const clock = { now() { return clockValues.shift(); } };
const attemptFn = vm.runInNewContext('(async function(wordId, quality) {' + attemptBody + '\n})', { Date: clock, Math });
const attemptEngine = {
  getMergedSrsItem: async () => currentItem === null ? null : JSON.parse(JSON.stringify(currentItem)),
  saveAttemptForDuplicateWords: async (_id, value) => { savedItem = JSON.parse(JSON.stringify(value)); }
};
async function jsAttempt(input) {
  currentItem = input.item;
  clockValues = input.item ? [input.now, input.nextReviewNow] : [input.initialNextReview, input.now, input.nextReviewNow];
  savedItem = null;
  await attemptFn.call(attemptEngine, input.item?.wordId || 'new-word', input.quality);
  return savedItem;
}

let markItem = null, markWordId = '';
const markFn = vm.runInNewContext('(async function(wordId) {' + markBody + '\n})', {
  Date: clock,
  getLearningLevels: () => [{ units: [{ vocab: [{ id: markWordId }] }] }]
});
const markEngine = {
  getMergedSrsItem: async () => markItem === null ? null : JSON.parse(JSON.stringify(markItem)),
  saveAttemptForDuplicateWords: async (_id, value) => { savedItem = JSON.parse(JSON.stringify(value)); }
};
async function jsMark(input) {
  markItem = input.item;
  markWordId = input.wordId;
  clockValues = [input.markedAt];
  savedItem = null;
  await markFn.call(markEngine, input.wordId);
  return savedItem;
}

const dueFn = vm.runInNewContext('(function(all, vocabIds, now) {' + dueBody + '\nreturn due;})', { Number });
const jsDue = input => dueFn(input.records, new Set(input.allowedIds), input.now);
const median = values => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];

function measure(fn, iterations = 1200, samples = 7) {
  for (let i = 0; i < 100; i++) fn();
  const values = [];
  for (let s = 0; s < samples; s++) {
    const start = performance.now();
    for (let i = 0; i < iterations; i++) fn();
    values.push((performance.now() - start) * 1e6 / iterations);
  }
  return { median_ns_per_op: Math.round(median(values)), samples_ns_per_op: values.map(Math.round), iterations, samples };
}

async function measureAsync(fn, iterations = 250, samples = 5) {
  for (let i = 0; i < 25; i++) await fn();
  const values = [];
  for (let s = 0; s < samples; s++) {
    const start = performance.now();
    for (let i = 0; i < iterations; i++) await fn();
    values.push((performance.now() - start) * 1e6 / iterations);
  }
  return { median_ns_per_op: Math.round(median(values)), samples_ns_per_op: values.map(Math.round), iterations, samples };
}

async function main() {
  const start = performance.now();
  const blood = await loadBloodSrs(path.join(base, 'out/srs.wasm'));
  const startupMs = performance.now() - start;
  const merge = fixtures.merge, attempt = fixtures.attempts[0], mark = fixtures.markForReview, due = fixtures.due;
  const aggregate = { lastQuality: null, lastQualityReviewedAt: null };
  const record = { lastReviewed: 200, lastQuality: 4 };

  const benchmarks = {
    merge: {
      javascript: measure(() => Records.merge(merge.records, merge.wordId)),
      blood_wasm_bridge: measure(() => blood.call({ op: 'merge', ...merge }))
    },
    normalize_count: {
      javascript: measure(() => Aggregates.normalizeSrsCount(42)),
      blood_wasm_bridge: measure(() => blood.call({ op: 'normalize', value: 42 }))
    },
    earliest_timestamp: {
      javascript: measure(() => Aggregates.earliestValidTimestamp(500, 100)),
      blood_wasm_bridge: measure(() => blood.call({ op: 'earliest', current: 500, candidate: 100 }))
    },
    update_latest_quality: {
      javascript: measure(() => Aggregates.updateLatestSrsQuality({ ...aggregate }, record)),
      blood_wasm_bridge: measure(() => blood.call({ op: 'updateQuality', aggregate, record }))
    },
    record_attempt: {
      javascript: await measureAsync(() => jsAttempt(attempt)),
      blood_wasm_bridge: measure(() => blood.call({
        op: 'recordAttempt', item: attempt.item, quality: attempt.quality,
        initialNextReview: attempt.initialNextReview, now: attempt.now, nextReviewNow: attempt.nextReviewNow
      }))
    },
    mark_for_review: {
      javascript: await measureAsync(() => jsMark(mark)),
      blood_wasm_bridge: measure(() => blood.call({ op: 'markForReview', ...mark }))
    },
    due_items: {
      javascript: measure(() => jsDue(due)),
      blood_wasm_bridge: measure(() => blood.call({ op: 'dueItems', ...due }))
    }
  };

  if (global.gc) global.gc();
  const heapBefore = process.memoryUsage().heapUsed;
  for (let i = 0; i < 10000; i++) blood.call({ op: 'merge', ...merge });
  if (global.gc) global.gc();
  const heapAfter = process.memoryUsage().heapUsed;

  const wasm = fs.readFileSync(path.join(base, 'out/srs.wasm'));
  const jsLogic = Buffer.concat([
    Buffer.from(recordsSource), Buffer.from(aggregateSource),
    Buffer.from(attemptBody), Buffer.from(markBody), Buffer.from(dueBody)
  ]);
  const bloodBundle = Buffer.concat([wasm, bridgeSource]);
  const gzip = value => zlib.gzipSync(value, { level: 9 }).length;
  const result = {
    blood_version: '0.0.25',
    build: 'wasm32-unknown-unknown; cdylib; --opt 3; --export-memory',
    runtime: { node: process.version, platform: process.platform, arch: process.arch },
    startup_ms: Number(startupMs.toFixed(3)),
    size_bytes: {
      wasm_raw: wasm.length, wasm_gzip: gzip(wasm),
      javascript_srs_logic_raw: jsLogic.length, javascript_srs_logic_gzip: gzip(jsLogic),
      blood_wasm_plus_bridge_raw: bloodBundle.length, blood_wasm_plus_bridge_gzip: gzip(bloodBundle)
    },
    memory_snapshot_bytes: {
      node_heap_after_gc: heapAfter,
      node_heap_delta_after_10000_blood_calls: heapAfter - heapBefore,
      wasm_linear_memory_capacity: blood.exports.memory.buffer.byteLength,
      note: 'WASM linear-memory capacity is reserved memory, not live heap usage; Node heap is process-wide and not directly equivalent.'
    },
    benchmarks
  };
  const json = JSON.stringify(result, null, 2) + '\n';
  if (process.argv[2]) fs.writeFileSync(process.argv[2], json);
  process.stdout.write(json);
}

main().catch(error => {
  process.stderr.write((error && error.stack) || String(error));
  process.exitCode = 1;
});
