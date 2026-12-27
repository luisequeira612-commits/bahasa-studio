'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const zlib = require('node:zlib');
const { performance } = require('node:perf_hooks');
const { loadBloodSrs } = require('../web/bridge.cjs');

const root = path.resolve(__dirname, '..', '..', '..');
const experimentRoot = path.resolve(__dirname, '..');
const fixtures = JSON.parse(fs.readFileSync(path.join(experimentRoot, 'fixtures/srs-parity.json'), 'utf8'));
const wasmPath = path.join(experimentRoot, 'out/srs.wasm');
const bridgeSource = fs.readFileSync(path.join(experimentRoot, 'web/bridge.cjs'));
const recordsSource = fs.readFileSync(path.join(root, 'srs-records.js'), 'utf8');
const aggregationSource = fs.readFileSync(path.join(root, 'srs-aggregation-utils.js'), 'utf8');
const htmlSource = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

function extractBody(source, marker) {
  const start = source.indexOf(marker);
  if (start < 0) throw new Error('Missing original source method: ' + marker);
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
  throw new Error('Unclosed method body: ' + marker);
}

const sandbox = { window: {} };
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(recordsSource, sandbox);
vm.runInContext(aggregationSource, sandbox);
const SRSRecords = sandbox.window.SRSRecords;
const SrsAggregationUtils = sandbox.SrsAggregationUtils || sandbox.window.SrsAggregationUtils;

const attemptBody = extractBody(htmlSource, 'async recordAttempt(wordId, quality) {');
const markBody = extractBody(htmlSource, 'async markForReview(wordId) {');
const dueStart = htmlSource.indexOf('const due = all.filter(');
const dueEnd = htmlSource.indexOf('const seenWords = new Set()', dueStart);
if (dueStart < 0 || dueEnd < 0) throw new Error('Original due-item filter block not found');
const dueBody = htmlSource.slice(dueStart, dueEnd);

let clockValues = [];
let currentItem = null;
let savedItem = null;
const clock = { now() {
  if (!clockValues.length) throw new Error('Unexpected Date.now() in benchmark oracle');
  return clockValues.shift();
} };
const attemptFn = vm.runInNewContext('(async function(wordId, quality) {' + attemptBody + '\n})', { Date: clock, Math });
const attemptEngine = {
  getMergedSrsItem: async () => currentItem === null ? null : JSON.parse(JSON.stringify(currentItem)),
  saveAttemptForDuplicateWords: async (_wordId, item) => { savedItem = JSON.parse(JSON.stringify(item)); }
};
async function jsAttempt(input) {
  currentItem = input.item;
  clockValues = input.item
    ? [input.now, input.nextReviewNow]
    : [input.initialNextReview, input.now, input.nextReviewNow];
  savedItem = null;
  await attemptFn.call(attemptEngine, input.item?.wordId || 'new-word', input.quality);
  return savedItem;
}

let markItem = null;
let markWordId = '';
const markClock = { now() {
  if (!clockValues.length) throw new Error('Unexpected Date.now() in mark benchmark oracle');
  return clockValues.shift();
} };
const markFn = vm.runInNewContext('(async function(wordId) {' + markBody + '\n})', {
  Date: markClock,
  getLearningLevels: () => [{ units: [{ vocab: [{ id: markWordId }] }] }]
});
const markEngine = {
  getMergedSrsItem: async () => markItem === null ? null : JSON.parse(JSON.stringify(markItem)),
  saveAttemptForDuplicateWords: async (_wordId, item) => { savedItem = JSON.parse(JSON.stringify(item)); }
};
async function jsMark(input) {
  markItem = input.item;
  markWordId = input.wordId;
  clockValues = input.item ? [input.markedAt] : [input.initialNextReview, input.markedAt];
  savedItem = null;
  await markFn.call(markEngine, input.wordId);
  return savedItem;
}

const dueFn = vm.runInNewContext('(function(all, vocabIds, now) {' + dueBody + '\nreturn due;})', { Number });
function jsDue(input) {
  return dueFn(input.records, new Set(input.allowedIds), input.now);
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

function measureSync(fn, iterations = 1500, samples = 7) {
  for (let i = 0; i < 100; i++) fn();
  const ns = [];
  for (let s = 0; s < samples; s++) {
    const start = performance.now();
    for (let i = 0; i < iterations; i++) fn();
    ns.push((performance.now() - start) * 1e6 / iterations);
  }
  return { median_ns_per_op: Math.round(median(ns)), samples_ns_per_op: ns.map(Math.round), iterations, samples };
}

async function measureAsync(fn, iterations = 300, samples = 5) {
  for (let i = 0; i < 30; i++) await fn();
  const ns = [];
  for (let s = 0; s < samples; s++) {
    const start = performance.now();
    for (let i = 0; i < iterations; i++) await fn();
    ns.push((performance.now() - start) * 1e6 / iterations);
  }
  return { median_ns_per_op: Math.round(median(ns)), samples_ns_per_op: ns.map(Math.round), iterations, samples };
}

async function main() {
  const startupStart = performance.now();
  const blood = await loadBloodSrs(wasmPath);
  const startupMs = performance.now() - startupStart;

  const mergeInput = fixtures.merge;
  const attemptInput = fixtures.attempts[0];
  const markInput = fixtures.markForReview;
  const dueInput = fixtures.due;
  const aggregate = { lastQuality: null, lastQualityReviewedAt: null };
  const qualityRecord = { lastReviewed: 200, lastQuality: 4 };

  const benchmarks = {
    merge: {
      javascript: measureSync(() => SRSRecords.merge(mergeInput.records, mergeInput.wordId)),
      blood_wasm_bridge: measureSync(() => blood.call({ op: 'merge', ...mergeInput }))
    },
    normalize: {
      javascript: measureSync(() => SrsAggregationUtils.normalizeSrsCount(42)),
      blood_wasm_bridge: measureSync(() => blood.call({ op: 'normalize', value: 42 }))
    },
    earliest_timestamp: {
      javascript: measureSync(() => SrsAggregationUtils.earliestValidTimestamp(500, 100)),
      blood_wasm_bridge: measureSync(() => blood.call({ op: 'earliest', current: 500, candidate: 100 }))
    },
    update_latest_quality: {
      javascript: measureSync(() => SrsAggregationUtils.updateLatestSrsQuality({ ...aggregate }, qualityRecord)),
      blood_wasm_bridge: measureSync(() => blood.call({ op: 'updateQuality', aggregate, record: qualityRecord }))
    },
    record_attempt: {
      javascript: await measureAsync(() => jsAttempt(attemptInput)),
      blood_wasm_bridge: await measureAsync(async () => blood.call({
        op: 'recordAttempt', item: attemptInput.item, quality: attemptInput.quality,
        initialNextReview: attemptInput.initialNextReview, now: attemptInput.now,
        nextReviewNow: attemptInput.nextReviewNow
      }))
    },
    mark_for_review: {
      javascript: await measureAsync(() => jsMark(markInput)),
      blood_wasm_bridge: await measureAsync(async () => blood.call({ op: 'markForReview', ...markInput }))
    },
    due_items: {
      javascript: measureSync(() => jsDue(dueInput)),
      blood_wasm_bridge: measureSync(() => blood.call({ op: 'dueItems', ...dueInput }))
    }
  };

  if (global.gc) global.gc();
  const heapBefore = process.memoryUsage().heapUsed;
  for (let i = 0; i < 10000; i++) blood.call({ op: 'merge', ...mergeInput });
  if (global.gc) global.gc();
  const heapAfter = process.memoryUsage().heapUsed;

  const wasmBytes = fs.readFileSync(wasmPath);
  const jsBaseline = Buffer.concat([
    Buffer.from(recordsSource),
    Buffer.from(aggregationSource),
    Buffer.from(attemptBody),
    Buffer.from(markBody),
    Buffer.from(dueBody)
  ]);
  const bloodBundle = Buffer.concat([wasmBytes, bridgeSource]);
  const gzipSize = bytes => zlib.gzipSync(bytes, { level: 9 }).length;

  const result = {
    blood_version: '0.0.25',
    build: 'wasm32-unknown-unknown; cdylib; --export-memory; Blood release build with --opt 3',
    runtime: { node: process.version, platform: process.platform, arch: process.arch },
    startup_ms: Number(startupMs.toFixed(3)),
    size_bytes: {
      wasm_raw: wasmBytes.length,
      wasm_gzip: gzipSize(wasmBytes),
      javascript_srs_raw: jsBaseline.length,
      javascript_srs_gzip: gzipSize(jsBaseline),
      blood_wasm_plus_bridge_raw: bloodBundle.length,
      blood_wasm_plus_bridge_gzip: gzipSize(bloodBundle)
    },
    memory_snapshot_bytes: {
      node_heap_after_gc: heapAfter,
      node_heap_delta_after_10000_blood_calls: heapAfter - heapBefore,
      blood_wasm_linear_memory_capacity: blood.exports.memory.buffer.byteLength,
      note: 'WASM linear-memory capacity is reserved memory, not live heap usage; Node heap is process-wide and not a directly equivalent metric.'
    },
    benchmarks
  };

  const output = process.argv[2];
  const json = JSON.stringify(result, null, 2) + '\n';
  if (output) fs.writeFileSync(output, json);
  process.stdout.write(json);
}

main().catch(error => {
  process.stderr.write((error && error.stack) || String(error));
  process.exitCode = 1;
});
