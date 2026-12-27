import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { performance } from 'node:perf_hooks';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import init, { evaluate_exercise } from '../web/pkg/guardi_wasm.js';
import { fixtures, referenceStatus } from './exercise-parity.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const wasmBytes = await readFile(join(here, '../web/pkg/guardi_wasm_bg.wasm'));
await init({ module_or_path: wasmBytes });

const cases = fixtures.map(fixture => ({
  exercise: fixture.exercise,
  response: fixture.response,
  expected: fixture.expected,
  exerciseJson: JSON.stringify(fixture.exercise),
  responseJson: JSON.stringify(fixture.response)
}));
for (const item of cases) {
  assert.equal(referenceStatus(item.exercise, item.response), item.expected);
  assert.equal(JSON.parse(evaluate_exercise(item.exerciseJson, item.responseJson)).status, item.expected);
}

const iterations = 2_000;
const samples = 5;
function measure(name, operation) {
  for (let i = 0; i < 200; i++) for (const item of cases) operation(item);
  const timings = [];
  for (let sample = 0; sample < samples; sample++) {
    const start = performance.now();
    for (let i = 0; i < iterations; i++) {
      for (const item of cases) operation(item);
    }
    timings.push((performance.now() - start) * 1_000 /
      (iterations * cases.length));
  }
  timings.sort((a, b) => a - b);
  return {
    runtime: name,
    workload: 'exercise-evaluation',
    fixture_count: cases.length,
    iterations_per_fixture_per_sample: iterations,
    median_us_per_evaluation: Number(timings[2].toFixed(6))
  };
}

console.log(JSON.stringify(measure('JavaScript production-reference', item =>
  referenceStatus(item.exercise, item.response))));
console.log(JSON.stringify(measure('Rust WASM + JSON boundary', item =>
  evaluate_exercise(item.exerciseJson, item.responseJson))));
