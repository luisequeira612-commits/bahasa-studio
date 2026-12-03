import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { mkdtemp, readdir, rm, stat } from 'node:fs/promises';
import os from 'node:os';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFile(path.join(root, file), 'utf8');

test('offline audio manager resolves manifest Opus files and keeps MP3 fallback', async () => {
  const source = await read('offline-audio-manager.js');
  const context = {
    window: {
      LanguageManager: {
        isSupported: (code) => ['id', 'en', 'it', 'fr'].includes(code),
        getLanguage: (code) => ({ code, audioPath: './audio/' + code + '/' })
      }
    },
    document: {
      baseURI: 'https://guardi.example/app/',
      readyState: 'loading',
      addEventListener() {}
    },
    URL,
    console
  };
  vm.runInNewContext(source, context);
  const manager = context.window.OfflineAudioManager;
  const id = '0123456789ab';
  assert.equal(
    manager.audioUrl({ id, file: './audio/it/' + id + '.opus' }, 'it'),
    'https://guardi.example/app/audio/it/' + id + '.opus'
  );
  assert.equal(
    manager.audioUrl({ id, file: './audio/fr/' + id + '.opus' }, 'fr'),
    'https://guardi.example/app/audio/fr/' + id + '.opus'
  );
  assert.equal(
    manager.audioUrl(id, 'id'),
    'https://guardi.example/app/audio/id/' + id + '.mp3'
  );
  assert.equal(manager.audioContentType('https://guardi.example/app/audio/it/' + id + '.opus'), 'audio/ogg; codecs=opus');
  assert.equal(manager.audioContentType('https://guardi.example/app/audio/id/' + id + '.mp3'), 'audio/mpeg');
  const ids = manager.idsFromCacheKeys([
    'https://guardi.example/app/audio/it/' + id + '.opus',
    'https://guardi.example/app/audio/id/' + id + '.mp3'
  ], 'it');
  assert.deepEqual([...ids], [id]);
});

test('service worker routes MP3 and Opus and supplies the correct MIME type', async () => {
  const source = await read('service-worker.js');
  const languages = ['id', 'en', 'it', 'fr', 'pt-BR'];
  const context = {
    importScripts() {},
    LanguageManager: { list: () => languages.map((code) => ({ code, curriculum: {}, audioPath: './audio/' + code + '/' })) },
    self: {
      location: { origin: 'https://guardi.example', href: 'https://guardi.example/app/' },
      addEventListener() {},
      skipWaiting() {},
      clients: { claim: async () => {} }
    },
    URL,
    Headers,
    Request,
    Response,
    console
  };
  vm.createContext(context);
  vm.runInContext(source, context);
  const id = '0123456789ab';
  assert.equal(context.audioLanguageFromRequest({ url: 'https://guardi.example/audio/it/' + id + '.opus' }), 'it');
  assert.equal(context.audioLanguageFromRequest({ url: 'https://guardi.example/audio/id/' + id + '.mp3' }), 'id');
  assert.equal(context.audioLanguageFromRequest({ url: 'https://guardi.example/audio/it/' + id + '.wav' }), null);
  assert.equal(context.audioClipIdFromRequest({ url: 'https://guardi.example/audio/fr/' + id + '.opus' }), id);
  assert.equal(context.audioContentType({ url: 'https://guardi.example/audio/fr/' + id + '.opus' }), 'audio/ogg; codecs=opus');
  assert.equal(context.audioContentType({ url: 'https://guardi.example/audio/id/' + id + '.mp3' }), 'audio/mpeg');
  const normalized = await context.normalizeAudioResponse(
    new Response('opus bytes', { headers: { 'Content-Type': 'application/octet-stream' } }),
    new Request('https://guardi.example/audio/fr/' + id + '.opus')
  );
  assert.equal(normalized.headers.get('Content-Type'), 'audio/ogg; codecs=opus');

  const response = await context.createRangeResponse(
    new Response('0123456789', { headers: { 'Content-Type': 'application/octet-stream' } }),
    'bytes=0-2',
    new Request('https://guardi.example/audio/fr/' + id + '.opus')
  );
  assert.equal(response.status, 206);
  assert.equal(response.headers.get('Content-Type'), 'audio/ogg; codecs=opus');
  assert.equal(await response.text(), '012');
});

test('multilingual generator and Whisper review use 24 kbps Ogg Opus without changing Indonesian audio', async () => {
  const generator = await read('tools/generar_audio.py');
  const whisper = await read('scripts/review_multilingual_audio_whisper.py');
  assert.match(generator, /"-c:a", "libopus", "-b:a", "24k"/);
  assert.match(generator, /"-f", "ogg", str\(destination\)/);
  assert.match(generator, /relative = f"audio\/\{code\}\/\{digest\}\.opus"/);
  assert.match(generator, /"formats":\["opus"\]/);
  assert.match(generator, /args\.language or \["en", "it", "fr"\]/);
  assert.match(generator, /Preserve every non-selected language/);
  assert.match(whisper, /entry\.get\("file"\) or f"audio\/\{code\}\/\{entry\['id'\]\}\.opus"/);
});

test('Italian and French Opus manifests match every non-empty file and SHA-256 fingerprint', async () => {
  const multilingual = JSON.parse(await read('audio/manifest-multilingual.json'));
  for (const [language, phrase] of [['it', 'ciao'], ['fr', 'bonjour']]) {
    assert.ok(multilingual.entries.some(entry =>
      entry.language === language && entry.text.trim().toLocaleLowerCase(language) === phrase
    ), language + ' test phrase must be present in the runtime playback manifest');
    const manifest = JSON.parse(await read('audio/' + language + '/manifest.json'));
    const metadata = JSON.parse(await read('audio/' + language + '/metadata.json'));
    const ids = manifest.map(entry => entry.id);
    assert.equal(new Set(ids).size, ids.length, language + ' manifest IDs must be unique');
    assert.deepEqual(Object.keys(metadata.audio_hashes).sort(), [...ids].sort(),
      language + ' metadata hashes must match the manifest exactly');
    const names = (await readdir(path.join(root, 'audio', language)))
      .filter(name => name.endsWith('.opus')).sort();
    assert.deepEqual(names, ids.map(id => id + '.opus').sort(),
      language + ' must have exactly one Opus file per manifest entry');
    for (const entry of manifest) {
      const filename = entry.id + '.opus';
      assert.equal(entry.file, './audio/' + language + '/' + filename);
      const filePath = path.join(root, 'audio', language, filename);
      assert.ok((await stat(filePath)).size > 0, language + '/' + filename + ' must not be empty');
      const bytes = await readFile(filePath);
      assert.equal(bytes.subarray(0, 4).toString('ascii'), 'OggS', language + '/' + filename + ' must be an Ogg container');
      const digest = createHash('sha256').update(bytes).digest('hex');
      assert.equal(digest, metadata.audio_hashes[entry.id], language + '/' + filename + ' SHA-256 mismatch');
    }
  }
});


test('multilingual audio manifest exactly covers every current curriculum text', async () => {
  const temp = await mkdtemp(path.join(os.tmpdir(), 'guardi-audio-coverage-'));
  const output = path.join(temp, 'manifest.json');
  try {
    const result = spawnSync(process.execPath, [
      path.join(root, 'scripts', 'export-audio-manifest.mjs'),
      '--all-languages',
      '--output',
      output
    ], { cwd: root, encoding: 'utf8', timeout: 120000 });
    assert.equal(result.status, 0, result.stderr || result.stdout);

    const generated = JSON.parse(await readFile(output, 'utf8'));
    const committed = JSON.parse(await read('audio/manifest-multilingual.json')).entries;
    const project = (entries) => entries.map((entry) => ({
      key: entry.language + ':' + entry.id,
      locale: entry.locale,
      text: entry.text,
      levels: entry.levels,
      sources: entry.sources
    })).sort((a, b) => a.key.localeCompare(b.key));

    assert.deepEqual(project(committed), project(generated),
      'the committed multilingual manifest must cover every vocabulary, example and exercise answer in every published curriculum');
    for (const language of ['id', 'pt-BR', 'en', 'it', 'fr']) {
      assert.ok(generated.some((entry) => entry.language === language),
        language + ' curriculum texts must be present in the multilingual audio manifest');
    }
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});
