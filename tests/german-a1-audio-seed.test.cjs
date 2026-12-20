const test = require('node:test');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { mkdtemp, mkdir, readFile, writeFile, access, rm } = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');


const writeJson = async (file, value) => {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, JSON.stringify(value, null, 2));
};
const hash = (value) => createHash('sha256').update(value).digest('hex');

test('seeds only verified German A1 U1-U20 Opus and preserves other runtime languages', async () => {
  const { seedGermanA1Audio } = await import('../scripts/seed-german-a1-audio.mjs');
  const root = await mkdtemp(path.join(os.tmpdir(), 'guardi-german-a1-seed-'));
  const sourceRoot = path.join(root, 'source');
  const targetRoot = path.join(root, 'target');
  const entries = [];
  const hashes = {};
  const runtimeEntries = [];
  try {
    for (let unit = 1; unit <= 20; unit += 1) {
      const id = `a1-${String(unit).padStart(2, '0')}`;
      const bytes = Buffer.from(`OggS-german-a1-${unit}`);
      const file = `./audio/de/${id}.opus`;
      await mkdir(path.join(sourceRoot, 'audio/de'), { recursive: true });
      await writeFile(path.join(sourceRoot, file), bytes);
      hashes[id] = hash(bytes);
      entries.push({
        id, language: 'de', locale: 'de-DE', text: `A1 unit ${unit}`, file,
        sources: [
          { level: 'A1', unit: `de_a1_u${unit}`, kind: 'vocabulary' },
          { level: 'B2', unit: 'de_b2_u31', kind: 'exercise-answer' }
        ],
        voice_signature: {
          engine: 'piper', voice: 'de_DE-thorsten_cc0-medium',
          repository: 'Thorsten-Voice/Piper-Thorsten-CC0',
          revision: '9beb8542b91ec176ad58adbf9f6085f96b6caa17'
        },
        levels: ['A1', 'B2']
      });
      runtimeEntries.push({ id, language: 'de', locale: 'de-DE', text: `A1 unit ${unit}`, file });
    }
    const b2Bytes = Buffer.from('OggS-b2-only');
    await writeFile(path.join(sourceRoot, 'audio/de/b2-only.opus'), b2Bytes);
    hashes['b2-only'] = hash(b2Bytes);
    entries.push({
      id: 'b2-only', language: 'de', locale: 'de-DE', text: 'B2 only',
      file: './audio/de/b2-only.opus',
      sources: [{ level: 'B2', unit: 'de_b2_u31', kind: 'vocabulary' }],
      voice_signature: {
        engine: 'piper', voice: 'de_DE-thorsten_cc0-medium',
        repository: 'Thorsten-Voice/Piper-Thorsten-CC0',
        revision: '9beb8542b91ec176ad58adbf9f6085f96b6caa17'
      },
      levels: ['B2']
    });
    runtimeEntries.push({ id: 'b2-only', language: 'de', locale: 'de-DE', text: 'B2 only', file: './audio/de/b2-only.opus' });

    await writeJson(path.join(sourceRoot, 'audio/de/manifest.json'), entries);
    await writeJson(path.join(sourceRoot, 'audio/de/metadata.json'), {
      engine: 'piper', model: 'de_DE-thorsten_cc0-medium',
      revision: '9beb8542b91ec176ad58adbf9f6085f96b6caa17',
      formats: ['opus'], audio_hashes: hashes
    });
    await writeJson(path.join(sourceRoot, 'audio/manifest-multilingual.json'), {
      voice_revisions: { de: '9beb8542b91ec176ad58adbf9f6085f96b6caa17' },
      voice_configs: { de: { engine: 'piper', voice: 'de_DE-thorsten-medium', repository: 'rhasspy/piper-voices', revision: 'legacy-revision' } },
      languages: { de: { locale: 'de-DE', name: 'Alemán', model: 'de_DE-thorsten-medium' } },
      entries: runtimeEntries
    });
    await writeJson(path.join(targetRoot, 'audio/de/manifest.json'), []);
    await writeJson(path.join(targetRoot, 'audio/de/metadata.json'), { formats: [], audio_hashes: {} });
    await writeJson(path.join(targetRoot, 'audio/manifest-multilingual.json'), {
      voice_revisions: { en: 'english-rev' },
      voice_configs: { en: { engine: 'kokoro', voice: 'af_heart' } },
      languages: { en: { locale: 'en-US', name: 'Inglés' } },
      entries: [{ id: 'en-1', language: 'en', locale: 'en-US', text: 'hello', file: './audio/en/en-1.opus' }]
    });

    const result = await seedGermanA1Audio({ sourceRoot, targetRoot });
    assert.equal(result.seeded, true);
    assert.equal(result.entries, 20);
    assert.deepEqual(result.units, Array.from({ length: 20 }, (_, index) => index + 1));

    const seeded = JSON.parse(await readFile(path.join(targetRoot, 'audio/de/manifest.json'), 'utf8'));
    assert.equal(seeded.length, 20);
    assert.ok(seeded.every((entry) => entry.levels.length === 1 && entry.levels[0] === 'A1'));
    assert.ok(seeded.every((entry) => entry.sources.every((source) => source.level === 'A1')));
    const metadata = JSON.parse(await readFile(path.join(targetRoot, 'audio/de/metadata.json'), 'utf8'));
    assert.equal(Object.keys(metadata.audio_hashes).length, 20);
    assert.equal(metadata.audio_hashes['b2-only'], undefined);
    await assert.rejects(access(path.join(targetRoot, 'audio/de/b2-only.opus')));

    const runtime = JSON.parse(await readFile(path.join(targetRoot, 'audio/manifest-multilingual.json'), 'utf8'));
    assert.equal(runtime.voice_revisions.de, '9beb8542b91ec176ad58adbf9f6085f96b6caa17');
    assert.equal(runtime.voice_configs.de.voice, 'de_DE-thorsten_cc0-medium');
    assert.equal(runtime.voice_configs.de.repository, 'Thorsten-Voice/Piper-Thorsten-CC0');
    assert.equal(runtime.voice_configs.de.revision, '9beb8542b91ec176ad58adbf9f6085f96b6caa17');
    assert.equal(runtime.languages.de.model, 'de_DE-thorsten_cc0-medium');
    assert.equal(runtime.languages.de.repository, 'Thorsten-Voice/Piper-Thorsten-CC0');
    assert.equal(runtime.languages.de.attribution, 'Thorsten-Voice CC0 1.0; Piper-Thorsten-CC0 model');
    assert.ok(runtime.entries.some((entry) => entry.language === 'en'));
    assert.equal(runtime.entries.filter((entry) => entry.language === 'de').length, 20);
    assert.ok(!runtime.entries.some((entry) => entry.id === 'b2-only'));

    const again = await seedGermanA1Audio({ sourceRoot, targetRoot });
    assert.deepEqual(again, { seeded: false, existingEntries: 20 });
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
