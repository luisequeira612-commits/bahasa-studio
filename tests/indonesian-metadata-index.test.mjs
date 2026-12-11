import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { loadInlineB1Curriculum } from '../scripts/load-inline-b1-curriculum.mjs';
import { loadInlineB2Curriculum } from '../scripts/load-inline-b2-curriculum.mjs';
import { buildIndonesianMetadataIndex, buildIndonesianMetadataAssets } from '../scripts/build-indonesian-metadata-index.mjs';

test('builds a compact index preserving vocabulary IDs, examples, aliases and level references', () => {
  const levels = [
    { id: 'B1', units: [{ id: 'b1_u1', unitNumber: 1, vocab: [
      { id: 'v1', idn: 'rumah', esp: 'casa', ex: 'Ini rumah.', exEsp: 'Esta es una casa.', aliases: ['rumahku'], partOfSpeech: 'noun' }
    ] }] },
    { id: 'B2', units: [{ id: 'b2_u1', unitNumber: 1, vocab: [
      { id: 'v1', idn: 'rumah', esp: 'casa', ex: 'Rumah itu besar.', exEsp: 'Esa casa es grande.', aliases: ['rumahku'] }
    ] }] }
  ];
  const index = buildIndonesianMetadataIndex(levels);
  assert.equal(index.schemaVersion, 1);
  assert.equal(index.language, 'id');
  assert.equal(index.counts.vocabulary, 1);
  assert.deepEqual(index.vocabulary[0].levels, ['B1', 'B2']);
  assert.deepEqual(index.vocabulary[0].aliases, ['rumahku']);
  assert.deepEqual(index.vocabulary[0].metadata, { partOfSpeech: 'noun' });
  assert.equal(index.vocabulary[0].exampleTranslation, 'Esta es una casa.');
  assert.deepEqual(index.vocabulary[0].examples, [
    { level: 'B1', unitId: 'b1_u1', example: 'Ini rumah.', exampleTranslation: 'Esta es una casa.' },
    { level: 'B2', unitId: 'b2_u1', example: 'Rumah itu besar.', exampleTranslation: 'Esa casa es grande.' }
  ]);
});

test('retains every level and unit reference for repeated vocabulary IDs', () => {
  const index = buildIndonesianMetadataIndex([
    { id: 'A2', units: [{ id: 'a2_u20', unitNumber: 20, vocab: [
      { id: 'shared', idn: 'rumah', esp: 'casa' }
    ] }] },
    { id: 'B1', units: [{ id: 'b1_u12', unitNumber: 12, vocab: [
      { id: 'shared', idn: 'rumah', esp: 'vivienda' }
    ] }] },
    { id: 'B2', units: [{ id: 'b2_u8', unitNumber: 8, vocab: [
      { id: 'shared', idn: 'rumah', esp: 'casa' }
    ] }] }
  ]);
  assert.deepEqual(index.vocabulary[0].references, [
    { level: 'A2', unitId: 'a2_u20', unitNumber: 20 },
    { level: 'B1', unitId: 'b1_u12', unitNumber: 12 },
    { level: 'B2', unitId: 'b2_u8', unitNumber: 8 }
  ]);
});

test('preserves capitalization variants for shared Indonesian vocabulary IDs', () => {
  const index = buildIndonesianMetadataIndex([
    { id: 'A2', units: [{ id: 'a2_u20', unitNumber: 20, vocab: [
      { id: 'a2u20_kebersihan', idn: 'kebersihan', esp: 'Limpieza' }
    ] }] },
    { id: 'B1', units: [{ id: 'b1_u12', unitNumber: 12, vocab: [
      { id: 'a2u20_kebersihan', idn: 'Kebersihan', esp: 'Limpieza' }
    ] }] }
  ]);
  assert.equal(index.vocabulary[0].text, 'kebersihan');
  assert.deepEqual(index.vocabulary[0].textVariants, [
    { level: 'A2', unitId: 'a2_u20', text: 'kebersihan' },
    { level: 'B1', unitId: 'b1_u12', text: 'Kebersihan' }
  ]);
});

test('preserves level-specific Spanish translation variants for shared Indonesian vocabulary IDs', () => {
  const index = buildIndonesianMetadataIndex([
    { id: 'A1', units: [{ id: 'a1_u1', unitNumber: 1, vocab: [
      { id: 'v1002', idn: 'Baik', esp: 'Bien', ex: 'Saya baik.' }
    ] }] },
    { id: 'B1', units: [{ id: 'b1_u1', unitNumber: 1, vocab: [
      { id: 'v1002', idn: 'Baik', esp: 'Bueno/a; bien', ex: 'Teman saya baik.' }
    ] }] }
  ]);
  assert.equal(index.vocabulary[0].translation, 'Bien');
  assert.deepEqual(index.vocabulary[0].translations, [
    { level: 'A1', unitId: 'a1_u1', translation: 'Bien' },
    { level: 'B1', unitId: 'b1_u1', translation: 'Bueno/a; bien' }
  ]);
});

test('indexes Indonesian-to-Spanish exercise phrases from unit and lesson exercise collections', () => {
  const index = buildIndonesianMetadataIndex([{ id: 'B2', units: [{
    id: 'b2_u1', unitNumber: 1,
    exercises: [{ type: 'translate_es_id', prompt: 'Traduce al indonesio: «Buenos días»', answer: 'Selamat pagi' }],
    lessons: [{ exercises: [
      { type: 'translate_es_id', prompt: 'Traduce al indonesio: ¿Cómo estás?', answer: 'Apa kabar?' },
      { type: 'mc', prompt: 'No incluir', answer: 'x' }
    ] }]
  }] }]);
  assert.deepEqual(index.translationCandidates.map(item => [item.source, item.target]), [
    ['Buenos días', 'Selamat pagi'],
    ['¿Cómo estás?', 'Apa kabar?']
  ]);
});

test('rejects conflicting canonical vocabulary records that reuse an ID', () => {
  assert.throws(() => buildIndonesianMetadataIndex([
    { id: 'B1', units: [{ id: 'b1_u1', unitNumber: 1, vocab: [{ id: 'v1', idn: 'rumah', esp: 'casa' }] }] },
    { id: 'B2', units: [{ id: 'b2_u1', unitNumber: 1, vocab: [{ id: 'v1', idn: 'gedung', esp: 'edificio' }] }] }
  ]), /Conflicting Indonesian vocabulary text/);
});

test('matches the runtime Indonesian B2 fallback boundary at U60', () => {
  const index = buildIndonesianMetadataIndex([{ id: 'B2', units: [
    { id: 'b2_u60', unitNumber: 60, exercises: [
      { type: 'translate_es_id', prompt: 'Traduce: hasta luego', answer: 'Sampai jumpa' }
    ] },
    { id: 'b2_u61', unitNumber: 61, exercises: [
      { type: 'translate_es_id', prompt: 'Traduce: mañana', answer: 'Besok' }
    ] }
  ] }]);
  assert.deepEqual(index.translationCandidates.map(item => item.target), ['Sampai jumpa']);
});

test('builds metadata from the complete canonical Indonesian A1-B2 curricula', async () => {
  async function loadStandalone(path, globalName) {
    const source = await readFile(new URL(path, import.meta.url), 'utf8');
    const sandbox = { window: {} };
    vm.runInNewContext(source, sandbox, { filename: path, timeout: 5000 });
    const level = sandbox.window[globalName];
    assert.ok(level && Array.isArray(level.units), globalName + ' must load');
    return level;
  }
  const [a1, a2, indexSource] = await Promise.all([
    loadStandalone('../curriculum-a1.js', 'BAHASA_CURRICULUM_A1'),
    loadStandalone('../curriculum-a2.js', 'BAHASA_CURRICULUM_A2'),
    readFile(new URL('../index.html', import.meta.url), 'utf8')
  ]);
  const b1 = loadInlineB1Curriculum(indexSource, a1, a2);
  const b2 = loadInlineB2Curriculum(indexSource, a1, a2);
  const index = buildIndonesianMetadataIndex([a1, a2, b1, b2]);
  assert.deepEqual(index.levels, ['A1', 'A2', 'B1', 'B2']);
  assert.ok(index.counts.vocabulary > 0, 'canonical vocabulary must be indexed');
  assert.ok(index.counts.translationCandidates > 0, 'authored phrase fallbacks must be indexed');
  assert.equal(index.vocabulary.length, new Set(index.vocabulary.map(word => word.id)).size);
  const generatedIds = buildIndonesianMetadataAssets(index).vocabularyIdsScript;
  const committedIds = await readFile(new URL('../indonesian-vocabulary-ids.js', import.meta.url), 'utf8');
  assert.equal(committedIds, generatedIds, 'the synchronous runtime registry must match canonical A1-B2 metadata');
});


test('splits metadata into synchronous ID and lazy vocabulary/translation assets', () => {
  const index = buildIndonesianMetadataIndex([
    { id: 'A1', units: [{ id: 'a1_u1', unitNumber: 1, vocab: [
      { id: 'v1', idn: 'rumah', esp: 'casa', ex: 'Ini rumah.', exEsp: 'Esta es una casa.', aliases: ['rumahku'] }
    ], exercises: [
      { type: 'translate_es_id', prompt: 'Traduce: casa', answer: 'rumah' }
    ] }] },
    { id: 'B1', units: [{ id: 'b1_u1', unitNumber: 1, vocab: [
      { id: 'v2', idn: 'makan', esp: 'comer' }
    ] }] }
  ]);
  const assets = buildIndonesianMetadataAssets(index);
  assert.ok(assets.vocabularyIdsScript.startsWith('window.INDONESIAN_VOCABULARY_IDS = Object.freeze('));
  const sandbox = { window: {} };
  vm.runInNewContext(assets.vocabularyIdsScript, sandbox);
  assert.deepEqual(Array.from(sandbox.window.INDONESIAN_VOCABULARY_IDS), ['v1', 'v2']);
  assert.deepEqual(assets.vocabularyIndex.vocabulary.map(word => word.id), ['v1', 'v2']);
  assert.deepEqual(assets.vocabularyIndex.vocabulary[0].aliases, ['rumahku']);
  assert.deepEqual(assets.translationIndex.translationCandidates.map(item => [item.source, item.target]), [['casa', 'rumah']]);
  assert.equal(assets.vocabularyIndex.counts.vocabulary, 2);
  assert.equal(assets.translationIndex.counts.translationCandidates, 1);
});

test('rejects malformed or duplicate IDs when splitting metadata assets', () => {
  assert.throws(() => buildIndonesianMetadataAssets({
    schemaVersion: 1, language: 'id', levels: ['A1'],
    vocabulary: [{ id: 'same' }, { id: 'same' }], translationCandidates: []
  }), /must be unique/);
  assert.throws(() => buildIndonesianMetadataAssets({
    schemaVersion: 1, language: 'id', levels: ['A1'],
    vocabulary: [{ id: '' }], translationCandidates: []
  }), /non-empty strings/);
});
