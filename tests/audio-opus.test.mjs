import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { spawn } from 'node:child_process';
import { mkdtemp, open, readdir, rm, stat } from 'node:fs/promises';
import os from 'node:os';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFile(path.join(root, file), 'utf8');

async function runManifestExport(output, temp, timeoutMs = 120000) {
  const stdoutPath = path.join(temp, 'manifest-export.stdout.log');
  const stderrPath = path.join(temp, 'manifest-export.stderr.log');
  const stdout = await open(stdoutPath, 'w');
  const stderr = await open(stderrPath, 'w');
  let timedOut = false;
  let timer;

  try {
    const child = spawn(process.execPath, [
      path.join(root, 'scripts', 'export-audio-manifest.mjs'),
      '--all-languages',
      '--output',
      output
    ], {
      cwd: root,
      detached: true,
      stdio: ['ignore', stdout.fd, stderr.fd]
    });

    const result = await new Promise((resolve, reject) => {
      child.once('error', (error) => {
        clearTimeout(timer);
        reject(error);
      });
      child.once('close', (code, signal) => {
        clearTimeout(timer);
        resolve({ code, signal });
      });
      timer = setTimeout(() => {
        timedOut = true;
        try {
          process.kill(-child.pid, 'SIGKILL');
        } catch (error) {
          if (error.code !== 'ESRCH') child.kill('SIGKILL');
        }
      }, timeoutMs);
    });

    await stdout.close();
    await stderr.close();
    const [stdoutText, stderrText] = await Promise.all([
      readFile(stdoutPath, 'utf8'),
      readFile(stderrPath, 'utf8')
    ]);
    const tail = (value) => value.split(/\r?\n/).slice(-50).join('\n').trim();
    if (timedOut || result.code !== 0) {
      throw new Error([
        timedOut ? `Manifest export timed out after ${timeoutMs} ms; process group was killed.` : `Manifest export exited with code ${result.code} (signal: ${result.signal || 'none'}).`,
        'Last 50 stdout lines:',
        tail(stdoutText) || '(empty)',
        'Last 50 stderr lines:',
        tail(stderrText) || '(empty)'
      ].join('\n'));
    }
  } finally {
    await stdout.close().catch(() => {});
    await stderr.close().catch(() => {});
  }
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
    await runManifestExport(output, temp);

    const generated = JSON.parse(await readFile(output, 'utf8'));
    const committed = JSON.parse(await read('audio/manifest-multilingual.json')).entries;
    const project = (entries) => entries.map((entry) => ({
      key: entry.language + ':' + entry.id,
      locale: entry.locale,
      text: entry.text,
      levels: entry.levels,
      sources: entry.sources
    })).sort((a, b) => a.key.localeCompare(b.key));

    const committedByKey = new Map(project(committed).map((entry) => [entry.key, entry]));
    const generatedByKey = new Map(project(generated).map((entry) => [entry.key, entry]));
    const missing = [...generatedByKey.keys()].filter((key) => !committedByKey.has(key));
    const extra = [...committedByKey.keys()].filter((key) => !generatedByKey.has(key));
    const changed = [...generatedByKey.keys()].flatMap((key) => {
      const previous = committedByKey.get(key);
      const current = generatedByKey.get(key);
      if (!previous) return [];
      const fields = ['locale', 'text', 'levels', 'sources']
        .filter((field) => JSON.stringify(previous[field]) !== JSON.stringify(current[field]));
      return fields.length ? [{ key, fields }] : [];
    });
    const countsByLanguage = (keys) => Object.fromEntries(
      [...new Set(keys.map((key) => key.split(':', 1)[0]))].sort().map((language) => [
        language,
        keys.filter((key) => key.startsWith(language + ':')).length
      ])
    );
    const changedByField = Object.fromEntries(
      ['locale', 'text', 'levels', 'sources'].map((field) => [
        field,
        changed.filter((entry) => entry.fields.includes(field)).length
      ])
    );
    const sample = (items) => items.slice(0, 8).join(', ') || 'none';
    assert.equal(
      missing.length + extra.length + changed.length,
      0,
      [
        'The committed multilingual manifest differs from the current curriculum.',
        `committed=${committed.length}; generated=${generated.length}`,
        `missing=${missing.length} by language ${JSON.stringify(countsByLanguage(missing))}; sample: ${sample(missing)}`,
        `extra=${extra.length} by language ${JSON.stringify(countsByLanguage(extra))}; sample: ${sample(extra)}`,
        `changed=${changed.length} by language ${JSON.stringify(countsByLanguage(changed.map((entry) => entry.key)))}`,
        `changed fields=${JSON.stringify(changedByField)}; sample: ${sample(changed.slice(0, 8).map((entry) => entry.key + '[' + entry.fields.join('+') + ']'))}`
      ].join('\\n')
    );
    for (const language of ['id', 'pt-BR', 'en', 'it', 'fr']) {
      assert.ok(generated.some((entry) => entry.language === language),
        language + ' curriculum texts must be present in the multilingual audio manifest');
    }
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});
