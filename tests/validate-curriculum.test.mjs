import test from 'node:test';
import assert from 'node:assert/strict';
import { validateManifest, validateCurriculumUnits, validateVocabReferences, resolveCurriculumManifestPath } from '../scripts/validate-curriculum.mjs';

const validUnit = () => ({
  id: 'a1_u1',
  unitNumber: 1,
  vocab: [{ id: 'v1', target: 'olá', esp: 'hola' }],
  lessons: [{
    title: 'Saludos',
    objective: 'Reconocer saludos',
    grammar: 'Uso básico',
    vocabIds: ['v1'],
    exercises: [{ type: 'mc', prompt: '¿Qué significa olá?', options: ['hola', 'adiós'], answer: 0, vocabId: 'v1' }]
  }],
  exercises: [{ type: 'order', prompt: 'Ordena la frase', words: ['Eu', 'sou'], correctOrder: ['Eu', 'sou'], vocabId: 'v1' }]
});

test('accepts a structurally valid multilingual unit and returns its vocabulary references', () => {
  const result = validateCurriculumUnits([validUnit()], { language: 'pt-BR', level: 'A1' });
  assert.deepEqual(result.issues, []);
  assert.deepEqual(result.vocabIds.map(item => item.id), ['v1']);
  assert.deepEqual(result.references.map(item => item.id), ['v1', 'v1', 'v1']);
});

test('adds language-specific orthography findings as warnings, not structural errors', () => {
  const portuguese = validUnit();
  portuguese.vocab[0].target = 'voce';
  const ptResult = validateCurriculumUnits([portuguese], { language: 'pt-BR', level: 'A1' });
  assert.ok(ptResult.issues.some(item =>
    item.code === 'PT_BR_POSSIBLE_MISSING_DIACRITIC' && item.severity === 'warning'
  ));
  assert.ok(!ptResult.issues.some(item => item.severity === 'error'));

  const japanese = validUnit();
  japanese.vocab[0].target = 'ひらがな';
  const jaResult = validateCurriculumUnits([japanese], { language: 'ja', level: 'A1' });
  assert.deepEqual(jaResult.issues, []);
});


test('requires independent source evidence for cross_checked vocabulary without mutating records', () => {
  const unit = validUnit();
  unit.vocab[0].verification = {
    status: 'cross_checked',
    sources: [{ kind: 'secondary', name: 'One dictionary', url: 'https://example.org/a', independent: true }]
  };
  const result = validateCurriculumUnits([unit], { language: 'pt-BR', level: 'A1' });
  assert.ok(result.issues.some(item =>
    item.code === 'VERIFICATION_EVIDENCE_INSUFFICIENT' && item.severity === 'error'
  ));
  assert.equal(unit.vocab[0].verification.status, 'cross_checked');
});

test('rejects missing vocabulary fields, malformed lessons and blank prompts', () => {
  const unit = validUnit();
  unit.vocab[0].target = ' ';
  unit.lessons[0].grammar = '';
  unit.lessons[0].exercises[0].prompt = '';
  const result = validateCurriculumUnits([unit]);
  assert.ok(result.issues.some(item => item.code === 'TEXT_REQUIRED' && item.path.endsWith('.target')));
  assert.ok(result.issues.some(item => item.code === 'TEXT_REQUIRED' && item.path.endsWith('.grammar')));
  assert.ok(result.issues.some(item => item.code === 'TEXT_REQUIRED' && item.path.endsWith('.prompt')));
});

test('rejects invalid multiple-choice answer indexes and warns about duplicate options', () => {
  const unit = validUnit();
  unit.lessons[0].exercises[0].options = ['hola', ' HOLA '];
  unit.lessons[0].exercises[0].answer = 4;
  const result = validateCurriculumUnits([unit]);
  assert.ok(result.issues.some(item => item.code === 'MC_ANSWER_INVALID'));
  assert.ok(result.issues.some(item => item.code === 'MC_OPTION_DUPLICATE' && item.severity === 'warning'));
});

test('rejects order answers containing tokens that are not available', () => {
  const unit = validUnit();
  unit.exercises[0].correctOrder = ['Eu', 'tenho'];
  const result = validateCurriculumUnits([unit]);
  assert.ok(result.issues.some(item => item.code === 'ORDER_TOKEN_NOT_AVAILABLE'));
});

test('reports unresolved vocabulary references against the full language inventory', () => {
  const result = validateVocabReferences(
    [{ id: 'v1', path: 'A1.units[0].vocab[0].id' }],
    [
      { id: 'missing', path: 'B1.units[0].lessons[0].reviewVocabIds[0]' },
      { id: 'v1', path: 'A1.units[0].lessons[0].vocabIds[0]' }
    ],
    'pt-BR'
  );
  assert.equal(result.length, 1);
  assert.equal(result[0].code, 'VOCAB_REFERENCE_UNRESOLVED');
  assert.equal(result[0].path, 'B1.units[0].lessons[0].reviewVocabIds[0]');
});

test('validates manifest coverage, duplicate units and unsafe block paths', () => {
  const manifest = {
    title: 'A1',
    totalUnits: 2,
    publishedUnits: [1, 1, 3],
    blocks: [
      { id: 'same', path: './languages/xx/a1/units.js', units: [1] },
      { id: 'same', path: './languages/xx/../outside.js', units: [1, 2] }
    ]
  };
  const result = validateManifest(manifest);
  assert.ok(result.some(item => item.code === 'PUBLISHED_UNIT_DUPLICATE'));
  assert.ok(result.some(item => item.code === 'PUBLISHED_UNIT_INVALID'));
  assert.ok(result.some(item => item.code === 'BLOCK_ID_DUPLICATE'));
  assert.ok(result.some(item => item.code === 'BLOCK_PATH_UNSAFE'));
  assert.ok(result.some(item => item.code === 'BLOCK_UNIT_OVERLAP'));
  assert.ok(result.some(item => item.code === 'PUBLISHED_UNIT_UNCOVERED'));
});

test('skips only the two known Indonesian legacy manifests and rejects unsafe paths', () => {
  assert.deepEqual(
    resolveCurriculumManifestPath('./curriculum-a1.js', 'id'),
    { legacy: true, file: null }
  );
  assert.deepEqual(
    resolveCurriculumManifestPath('./curriculum-a2.js', 'id'),
    { legacy: true, file: null }
  );
  const unsafe = resolveCurriculumManifestPath('../outside/index.js', 'pt-BR');
  assert.equal(unsafe.legacy, false);
  assert.equal(unsafe.file, null);
  const safe = resolveCurriculumManifestPath('./languages/pt-BR/curriculum/a1/index.js', 'pt-BR');
  assert.equal(safe.legacy, false);
  assert.ok(safe.file.endsWith('/languages/pt-BR/curriculum/a1/index.js'));
});


test('warns when a lesson repeats a vocabulary reference in the same list', () => {
  const unit = validUnit();
  unit.lessons[0].vocabIds = ['v1', 'v1'];
  unit.lessons[0].reviewVocabIds = ['v1', 'v1'];
  const result = validateCurriculumUnits([unit], { language: 'pt-BR', level: 'A1' });
  const duplicates = result.issues.filter(item => item.code === 'LESSON_VOCAB_REFERENCE_DUPLICATE');
  assert.equal(duplicates.length, 2);
  assert.ok(duplicates.every(item => item.severity === 'warning'));
  assert.ok(duplicates.some(item => item.path.endsWith('.vocabIds[1]')));
  assert.ok(duplicates.some(item => item.path.endsWith('.reviewVocabIds[1]')));
});

test('does not flag repeated vocabulary across different lessons as a duplicate list entry', () => {
  const unit = validUnit();
  unit.lessons.push({
    title: 'Repaso', objective: 'Practicar saludos', grammar: 'Uso básico',
    vocabIds: ['v1'], reviewVocabIds: ['v1'], exercises: []
  });
  const result = validateCurriculumUnits([unit], { language: 'pt-BR', level: 'A1' });
  assert.ok(!result.issues.some(item => item.code === 'LESSON_VOCAB_REFERENCE_DUPLICATE'));
});
