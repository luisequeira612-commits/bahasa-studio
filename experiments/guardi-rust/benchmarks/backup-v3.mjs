import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { performance } from 'node:perf_hooks';

const here = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(join(here, '../fixtures/backup-v3.json'), 'utf8');

function validateBackup(data) {
  const uniqueIds = (values, max, maxLength) => Array.isArray(values) &&
    values.length <= max && new Set(values).size === values.length &&
    values.every(value => typeof value === 'string' &&
      value.length > 0 && value.length <= maxLength);
  let validLanguage = false;
  try { validLanguage = typeof data?.language === 'string' && Boolean(new Intl.Locale(data.language)); } catch {}
  if (!data || data.version !== 3 || !validLanguage ||
      data.language.toLowerCase() === 'id' ||
      !Number.isSafeInteger(data.xp) || data.xp < 0 || data.xp > 1_000_000_000 ||
      !Number.isSafeInteger(data.syllabusPos) || data.syllabusPos < 0 || data.syllabusPos > 1000 ||
      data.customUnits.length !== 0 ||
      !uniqueIds(data.completedUnits, 200, 100) ||
      !uniqueIds(data.completedLessons, 1000, 120) ||
      !Array.isArray(data.srs) || data.srs.length > 10_000) {
    throw new Error('Backup fixture failed the JS contract check');
  }
  const seen = new Set();
  for (const item of data.srs) {
    if (!item || typeof item.key !== 'string' || !item.key ||
        !item.val || typeof item.val !== 'object' || seen.has(item.key)) {
      throw new Error('Invalid SRS entry');
    }
    seen.add(item.key);
  }
}

const iterations = 1_000;
for (let i = 0; i < 100; i++) {
  const value = JSON.parse(source);
  validateBackup(value);
  JSON.stringify(value);
}
const samples = [];
for (let sample = 0; sample < 5; sample++) {
  const start = performance.now();
  for (let i = 0; i < iterations; i++) {
    const value = JSON.parse(source);
    validateBackup(value);
    JSON.stringify(value);
  }
  samples.push((performance.now() - start) / iterations);
}
samples.sort((a, b) => a - b);
console.log(JSON.stringify({
  runtime: 'Node.js',
  workload: 'backup-v3-parse-validate-serialize',
  iterations_per_sample: iterations,
  median_ms_per_operation: Number(samples[2].toFixed(6)),
  fixture_bytes: Buffer.byteLength(source)
}));
