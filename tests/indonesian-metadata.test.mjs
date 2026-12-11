import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

async function loadApi() {
  const source = await readFile(new URL('../indonesian-metadata.js', import.meta.url), 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox, { filename: 'indonesian-metadata.js', timeout: 5000 });
  return sandbox.window.IndonesianMetadata;
}

test('resolves vocabulary IDs synchronously with level and unit-specific variants', async () => {
  const api = await loadApi();
  const lookup = api.create({
    schemaVersion: 1,
    language: 'id',
    vocabulary: [{
      id: 'shared',
      level: 'A2',
      unitId: 'a2_u20',
      unitNumber: 20,
      text: 'rumah',
      translation: 'casa',
      levels: ['A2', 'B1'],
      references: [
        { level: 'A2', unitId: 'a2_u20', unitNumber: 20 },
        { level: 'B1', unitId: 'b1_u12', unitNumber: 12 }
      ],
      translations: [
        { level: 'A2', unitId: 'a2_u20', translation: 'casa' },
        { level: 'B1', unitId: 'b1_u12', translation: 'vivienda' }
      ]
    }],
    translationCandidates: []
  });
  assert.equal(lookup.hasVocabularyId('shared'), true);
  assert.equal(lookup.hasVocabularyId('missing'), false);
  assert.equal(lookup.getVocabulary('shared', { level: 'B1', unitId: 'b1_u12' }).translation, 'vivienda');
  assert.equal(JSON.stringify(lookup.getVocabularyIds({ level: 'B1', unitId: 'b1_u12' })), JSON.stringify(['shared']));
  assert.equal(JSON.stringify(lookup.getVocabularyIds({ level: 'B2' })), JSON.stringify([]));
  assert.equal(lookup.getVocabulary('missing'), null);
  // Unknown contexts retain canonical fields and never borrow another context's variant.
  assert.equal(lookup.getVocabulary('shared', { level: 'B2' }).translation, 'casa');
  assert.equal(lookup.getVocabulary('shared', { level: 'B1', unitId: 'b1_u99' }).translation, 'casa');
});

test('filters authored phrase-translation candidates by level, unit and normalized Spanish prompt', async () => {
  const api = await loadApi();
  const lookup = api.create({
    schemaVersion: 1,
    language: 'id',
    vocabulary: [],
    translationCandidates: [
      { source: 'Buenos días', target: 'Selamat pagi', level: 'B1', unitId: 'b1_u1', unitNumber: 1 },
      { source: 'Hasta luego', target: 'Sampai jumpa', level: 'B2', unitId: 'b2_u60', unitNumber: 60 }
    ]
  });
  assert.equal(JSON.stringify(lookup.findTranslationCandidates('  BUENOS DÍAS ', { level: 'B1' }).map(item => item.target)), JSON.stringify(['Selamat pagi']));
  assert.equal(JSON.stringify(lookup.getTranslationCandidates({ level: 'B2', unitId: 'b2_u60' }).map(item => item.target)), JSON.stringify(['Sampai jumpa']));
});

test('rejects malformed indexes and duplicate vocabulary IDs', async () => {
  const api = await loadApi();
  assert.throws(() => api.create({ schemaVersion: 2, language: 'id', vocabulary: [], translationCandidates: [] }), /Invalid Indonesian metadata index/);
  assert.throws(() => api.create({
    schemaVersion: 1, language: 'id',
    vocabulary: [{ id: 'same', levels: [] }, { id: 'same', levels: [] }],
    translationCandidates: []
  }), /unique and non-empty/);
});
