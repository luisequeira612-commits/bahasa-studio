import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
export const fixtures = JSON.parse(readFileSync(join(here, '../fixtures/exercise-parity.json'), 'utf8'));

// Pure comparison logic copied from src/written-response.ts. The fixture runner
// keeps the production reference behavior independent from the Rust evaluator.
function normalize(value) {
  let text = String(value ?? '').normalize('NFKC').toLowerCase();
  text = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');
  text = text.replace(/[‘’‛ʼ＇\x60]/g, "'").replace(/[“”„‟«»"]/g, ' ');
  text = text.replace(/[.,!?¿¡;:…()[\]{}]/g, ' ').replace(/\s+/g, ' ').trim();
  return text.replace(/'/g, '');
}
function oneCharacterApart(a, b) {
  if (a === b || Math.abs(a.length - b.length) > 1 || Math.min(a.length, b.length) < 5) return false;
  let i = 0, j = 0, edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (b.length > a.length) j++;
    else { i++; j++; }
  }
  if (i < a.length || j < b.length) edits++;
  return edits === 1;
}
function optionalVariants(answer, words) {
  let variants = [answer];
  for (const optional of (Array.isArray(words) ? words : []).map(normalize).filter(Boolean)) {
    const expanded = [];
    for (const value of variants) {
      expanded.push(value);
      const without = value.split(' ').filter(token => token !== optional).join(' ');
      if (without !== value) expanded.push(without);
    }
    variants = [...new Set(expanded)];
  }
  return variants;
}
export function referenceStatus(exercise, response) {
  if (exercise.type === 'mc') return exercise.answer === response ? 'correct' : 'incorrect';
  if (exercise.type === 'order') return JSON.stringify(exercise.correctOrder) === JSON.stringify(response) ? 'correct' : 'incorrect';
  if (!['fill', 'translate_es_id', 'translate_es_target', 'translate_target_es'].includes(exercise.type)) return 'unsupported';

  const normalizedInput = normalize(response);
  const acceptedAnswers = Array.isArray(exercise.acceptedAnswers) ? exercise.acceptedAnswers : [];
  const alternatives = acceptedAnswers
    .filter(item => typeof item === 'string' || (!!item && typeof item.text === 'string' && (!item.status || item.status === 'approved')))
    .map(item => typeof item === 'string' ? item : item.text);
  const candidates = [typeof exercise.answer === 'string' ? exercise.answer : '', ...alternatives]
    .flatMap(answer => optionalVariants(normalize(answer), exercise.optionalWords)).filter(Boolean);
  if (candidates.includes(normalizedInput)) return 'correct';
  const inputWords = normalizedInput.split(' ').filter(Boolean);
  for (const candidate of candidates) {
    const expectedWords = candidate.split(' ').filter(Boolean);
    if (inputWords.length !== expectedWords.length) continue;
    let changed = -1;
    for (let i = 0; i < inputWords.length; i++) {
      if (inputWords[i] === expectedWords[i]) continue;
      if (changed !== -1 || !oneCharacterApart(inputWords[i], expectedWords[i])) { changed = -2; break; }
      changed = i;
    }
    if (changed >= 0) return 'typo';
  }
  return 'incorrect';
}
for (const fixture of fixtures) {
  assert.equal(referenceStatus(fixture.exercise, fixture.response), fixture.expected, fixture.id);
}
console.log(JSON.stringify({ runtime: 'Node.js production-reference', fixture_count: fixtures.length, result: 'passed' }));
