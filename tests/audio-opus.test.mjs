import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { spawn } from 'node:child_process';
import { mkdtemp, readdir, rm, stat } from 'node:fs/promises';
import os from 'node:os';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const read = (file) => readFile(path.join(root, file), 'utf8');

function runAudioManifestExporter(output, timeoutMs = 110000) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [
      path.join(root, 'scripts', 'export-audio-manifest.mjs'),
      '--all-languages',
      '--include-german-draft',
      '--output',
      output
    ], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] });
    let stdout = '';
    let stderr = '';
    let timedOut = false;
    let forceKillTimer;
    const timer = setTimeout(() => {
      timedOut = true;
      child.kill('SIGTERM');
      forceKillTimer = setTimeout(() => child.kill('SIGKILL'), 5000);
    }, timeoutMs);
    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');
    child.stdout.on('data', (chunk) => {
      stdout += chunk;
      process.stdout.write(chunk);
    });
    child.stderr.on('data', (chunk) => {
      stderr += chunk;
      process.stderr.write(chunk);
    });
    child.once('error', (error) => {
      clearTimeout(timer);
      clearTimeout(forceKillTimer);
      reject(new Error('Audio manifest exporter failed to start: ' + error.message + '\n' + stderr + stdout));
    });
    child.once('close', (status, signal) => {
      clearTimeout(timer);
      clearTimeout(forceKillTimer);
      if (timedOut) {
        reject(new Error('Audio manifest export exceeded ' + timeoutMs + ' ms; last output:\n' + stdout + stderr));
        return;
      }
      resolve({ status, signal, stdout, stderr });
    });
  });
}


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
  assert.match(generator, /"-f", "ogg"/);
  assert.match(generator, /\*codec_args, str\(destination\)/);
  assert.ok(generator.includes('relative = f"audio/{code}/{digest}.{extension}"'));
  assert.ok(generator.includes('"formats":[output_formats[code]]'));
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



test('Brazilian Portuguese MP3 inventory matches every current curriculum text and SHA-256 fingerprint', async () => {
  const multilingual = JSON.parse(await read('audio/manifest-multilingual.json'));
  const manifest = JSON.parse(await read('audio/pt-BR/manifest.json'));
  const metadata = JSON.parse(await read('audio/pt-BR/metadata.json'));
  const expected = multilingual.entries.filter(entry => entry.language === 'pt-BR');
  const ids = manifest.map(entry => entry.id);
  assert.equal(new Set(ids).size, ids.length, 'pt-BR manifest IDs must be unique');
  assert.deepEqual(Object.keys(metadata.audio_hashes).sort(), [...ids].sort(),
    'pt-BR metadata hashes must match the manifest exactly');
  assert.equal(manifest.length, expected.length,
    'pt-BR MP3 manifest must cover every current Portuguese curriculum text');
  const names = (await readdir(path.join(root, 'audio', 'pt-BR')))
    .filter(name => name.endsWith('.mp3')).sort();
  assert.deepEqual(names, ids.map(id => id + '.mp3').sort(),
    'pt-BR must have exactly one MP3 file per manifest entry');
  for (const entry of manifest) {
    const filePath = path.join(root, 'audio', 'pt-BR', entry.id + '.mp3');
    assert.ok((await stat(filePath)).size > 0, entry.id + ' MP3 must not be empty');
    const digest = createHash('sha256').update(await readFile(filePath)).digest('hex');
    assert.equal(digest, metadata.audio_hashes[entry.id], entry.id + ' SHA-256 mismatch');
  }
});


test('multilingual audio manifest stores voice provenance once per language', async () => {
  const manifest = JSON.parse(await read('audio/manifest-multilingual.json'));
  assert.ok(manifest.voice_configs && manifest.voice_configs.de,
    'German voice provenance must remain in the per-language voice configuration');
  assert.equal(manifest.voice_configs.de.voice, 'de_DE-thorsten_cc0-medium');
  assert.ok(manifest.entries.length > 0);
  assert.ok(manifest.entries.every(entry => !Object.hasOwn(entry, 'voice_signature')),
    'per-entry voice signatures must not duplicate the language-level voice configuration');
});

test('multilingual audio manifest exactly covers every current curriculum text', async () => {
  const temp = await mkdtemp(path.join(os.tmpdir(), 'guardi-audio-coverage-'));
  const output = path.join(temp, 'manifest.json');
  try {
    const result = await runAudioManifestExporter(output);
    assert.equal(result.status, 0, result.stderr || result.stdout || ('signal=' + result.signal));

    const generated = JSON.parse(await readFile(output, 'utf8'));
    const committed = JSON.parse(await read('audio/manifest-multilingual.json')).entries;
    const indexByKey = (entries, label) => {
      const indexed = new Map();
      for (const entry of entries) {
        const key = entry.language + ':' + entry.id;
        assert.ok(!indexed.has(key), label + ' manifest must not contain duplicate key ' + key);
        indexed.set(key, entry);
      }
      return indexed;
    };
    const committedByKey = indexByKey(committed, 'committed');
    const generatedByKey = indexByKey(generated, 'generated');
    const committedOnly = [...committedByKey.keys()].filter((key) => !generatedByKey.has(key));
    const generatedOnly = [...generatedByKey.keys()].filter((key) => !committedByKey.has(key));
    assert.equal(committedByKey.size, generatedByKey.size,
      'the committed multilingual manifest must contain exactly the generated curriculum text inventory; ' +
      'committed-only keys: ' + committedOnly.join(', ') + '; generated-only keys: ' + generatedOnly.join(', '));
    for (const [key, actual] of generatedByKey) {
      const expected = committedByKey.get(key);
      assert.ok(expected, 'committed multilingual manifest is missing ' + key);
      assert.equal(actual.locale, expected.locale, key + ' locale must match');
      assert.equal(actual.text, expected.text, key + ' text must match');
      assert.deepEqual(actual.levels, expected.levels, key + ' levels must match');
      assert.deepEqual(actual.sources, expected.sources, key + ' sources must match');
    }
    for (const language of ['id', 'pt-BR', 'en', 'it', 'fr']) {
      assert.ok(generated.some((entry) => entry.language === language),
        language + ' curriculum texts must be present in the multilingual audio manifest');
    }
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});
