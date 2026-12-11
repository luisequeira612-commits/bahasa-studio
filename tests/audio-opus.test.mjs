import test from 'node:test';
import assert from 'node:assert/strict';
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
        isSupported: (code) => ['pt-BR', 'en', 'it', 'fr'].includes(code),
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
    manager.audioUrl(id, 'pt-BR'),
    'https://guardi.example/app/audio/pt-BR/' + id + '.mp3'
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
  const languages = ['pt-BR', 'en', 'it', 'fr'];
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
  assert.equal(context.audioLanguageFromRequest({ url: 'https://guardi.example/audio/pt-BR/' + id + '.mp3' }), 'pt-BR');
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

test('multilingual generator and Whisper review use 24 kbps Ogg Opus without retaining Indonesian audio', async () => {
  const generator = await read('tools/generar_audio.py');
  const whisper = await read('scripts/review_multilingual_audio_whisper.py');
  assert.match(generator, /"-c:a", "libopus", "-b:a", "24k"/);
  assert.match(generator, /"-f", "ogg", str\(destination\)/);
  assert.match(generator, /relative = f"audio\/\{code\}\/\{digest\}\.opus"/);
  assert.match(generator, /"formats":\["opus"\]/);
  assert.match(generator, /args\.language or \["en", "it", "fr"\]/);
  assert.match(generator, /selected = set\(args\.language or \[\"en\", \"it\", \"fr\"\]\)/);
  assert.match(whisper, /entry\.get\("file"\) or f"audio\/\{code\}\/\{entry\['id'\]\}\.opus"/);
});
