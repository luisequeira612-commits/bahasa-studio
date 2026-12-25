import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFile, mkdtemp, rm, access } from 'node:fs/promises';
import { constants } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { buildAllLanguageManifest } from '../scripts/export-audio-manifest.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const script = path.join(root, 'scripts', 'export-audio-manifest.mjs');
const hashText = text => createHash('sha1').update(text.trim().replace(/\s+/g, ' ').toLowerCase(), 'utf8').digest('hex').slice(0, 12);

test('multilingual exporter contains only retained curricula and is deterministic', async () => {
  const temp = await mkdtemp(path.join(os.tmpdir(), 'guardi-audio-export-'));
  const first = path.join(temp, 'first.json');
  const second = path.join(temp, 'second.json');
  try {
    for (const output of [first, second]) {
      const result = spawnSync(process.execPath, [script, '--output', output], { cwd: root, encoding: 'utf8', timeout: 60000 });
      assert.equal(result.status, 0, result.stderr || result.stdout);
    }
    const [firstText, secondText] = await Promise.all([readFile(first, 'utf8'), readFile(second, 'utf8')]);
    assert.equal(firstText, secondText);
    const entries = JSON.parse(firstText).entries;
    const detailedEntries = await buildAllLanguageManifest();
    assert.equal(detailedEntries.length, entries.length);
    const languages = new Set(entries.map(entry => entry.language));
    assert.deepEqual([...languages].sort(), ['de', 'en', 'fr', 'it', 'pt-BR'].sort());
    assert.ok(entries.every(entry => entry.id === hashText(entry.text)));
    assert.ok(entries.every(entry => entry.language && entry.locale && entry.text && entry.file));
    assert.ok(detailedEntries.every(entry => entry.sources.length > 0 && entry.levels.length > 0));
    assert.ok(entries.every(entry => entry.file.startsWith('./audio/' + entry.language + '/')));
    const recordedFormats = { 'pt-BR': 'mp3', it: 'opus', fr: 'opus', de: 'opus' };
    for (const entry of entries.filter(item => Object.prototype.hasOwnProperty.call(recordedFormats, item.language))) {
      assert.equal(path.extname(entry.file), '.' + recordedFormats[entry.language], entry.language + ':' + entry.id);
      assert.equal(path.basename(entry.file), entry.id + '.' + recordedFormats[entry.language], entry.language + ':' + entry.id);
    }
    assert.ok(entries.every(entry => !entry.language.includes('id')));
    assert.equal(new Set(entries.map(entry => entry.language + ':' + entry.id)).size, entries.length);
    const published = JSON.parse(await readFile(path.join(root, 'audio', 'manifest-multilingual.json'), 'utf8')).entries;
    const publishedLanguages = new Set(published.map(entry => entry.language));
    const germanInventory = JSON.parse(await readFile(path.join(root, 'audio', 'de', 'manifest.json'), 'utf8'));
    const expectedPublishedLanguages = ['en', 'fr', 'it', 'pt-BR'];
    if (germanInventory.length > 0) expectedPublishedLanguages.push('de');
    assert.deepEqual([...publishedLanguages].sort(), expectedPublishedLanguages.sort());
    assert.deepEqual(
      published.filter(entry => entry.language === 'de').map(entry => entry.id).sort(),
      germanInventory.map(entry => entry.id).sort()
    );
    assert.ok(published.every(entry => entry.id && entry.locale && entry.text && entry.file));
    // The runtime manifest is a published audio snapshot; curriculum-text drift is audited separately.
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});

test('exporter keeps levels and sources when --include-sources is requested', async () => {
  const temp = await mkdtemp(path.join(os.tmpdir(), 'guardi-audio-export-sources-'));
  const output = path.join(temp, 'with-sources.json');
  try {
    const result = spawnSync(
      process.execPath,
      [script, '--all-languages', '--include-planned', '--include-sources', '--output', output],
      { cwd: root, encoding: 'utf8', timeout: 60000 }
    );
    assert.equal(result.status, 0, result.stderr || result.stdout);
    const entries = JSON.parse(await readFile(output, 'utf8')).entries;
    const german = entries.filter(entry => entry.language === 'de');
    assert.ok(german.length > 0, 'expected planned German A1 entries');
    assert.ok(entries.every(entry => Array.isArray(entry.sources) && entry.sources.length > 0));
    assert.ok(entries.every(entry => Array.isArray(entry.levels) && entry.levels.length > 0));
    assert.ok(german.every(entry => entry.sources.some(source => source.level === 'A1')));
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});

test('published runtime manifest is compact and excludes every Indonesian audio entry and legacy inventory', async () => {
  const current = JSON.parse(await readFile(path.join(root, 'audio', 'manifest-multilingual.json'), 'utf8'));
  const voices = JSON.parse(await readFile(path.join(root, 'tools', 'audio-voices.json'), 'utf8'));
  const entries = current.entries || [];
  assert.equal(entries.some(entry => entry.language === 'id'), false);
  assert.ok(entries.every(entry => entry.id && entry.language && entry.locale && entry.text && entry.file));
  assert.ok(entries.every(entry => !('sources' in entry) && !('levels' in entry)));
  assert.equal(Object.hasOwn(voices, 'id'), false);
  assert.equal(Object.hasOwn(current.voice_configs || {}, 'id'), false);
  assert.equal(Object.hasOwn(current.languages || {}, 'id'), false);
  for (const retiredPath of ['audio/id', 'audio/voices/id', 'audio/index.json', 'audio/manifest.json', 'audio/metadata.json']) {
    await assert.rejects(access(path.join(root, retiredPath), constants.F_OK));
  }
});

test('all registered voice metadata remains aligned with the retained language catalog', async () => {
  const voices = JSON.parse(await readFile(path.join(root, 'tools', 'audio-voices.json'), 'utf8'));
  const languageSource = await readFile(path.join(root, 'language-manager.js'), 'utf8');
  const sandbox = { window: {} };
  const vm = await import('node:vm');
  vm.runInNewContext(languageSource, sandbox);
  const languages = sandbox.window.LanguageManager.list();
  assert.equal(languages.length, 9);
  assert.equal(Object.keys(voices).length, 9);
  assert.equal(sandbox.window.LanguageManager.isSupported('id'), false);
  for (const language of languages) {
    assert.ok(voices[language.code], language.code + ' voice metadata');
    assert.equal(voices[language.code].model, language.piper.model);
    assert.equal(voices[language.code].audio_path, language.audioPath);
  }
});
