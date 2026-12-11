import test from 'node:test';
import assert from 'node:assert/strict';
import { buildIndonesianMetadataIndex } from '../scripts/build-indonesian-metadata-index.mjs';

test('builds a compact index preserving vocabulary IDs, examples, aliases and level references', () => {
  const levels = [
    { id: 'B1', units: [{ id: 'b1_u1', unitNumber: 1, vocab: [
      { id: 'v1', idn: 'rumah', esp: 'casa', ex: 'Ini rumah.', exEsp: 'Esta es una casa.', aliases: ['rumahku'] }
    ] }] },
    { id: 'B2', units: [{ id: 'b2_u1', unitNumber: 1, vocab: [
      { id: 'v1', idn: 'rumah', esp: 'casa', ex: 'Ini rumah.', exEsp: 'Esta es una casa.', aliases: ['rumahku'] }
    ] }] }
  ];
  const index = buildIndonesianMetadataIndex(levels);
  assert.equal(index.schemaVersion, 1);
  assert.equal(index.language, 'id');
  assert.equal(index.counts.vocabulary, 1);
  assert.deepEqual(index.vocabulary[0].levels, ['B1', 'B2']);
  assert.deepEqual(index.vocabulary[0].aliases, ['rumahku']);
  assert.equal(index.vocabulary[0].exampleTranslation, 'Esta es una casa.');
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
  ]), /Conflicting Indonesian vocabulary metadata/);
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
