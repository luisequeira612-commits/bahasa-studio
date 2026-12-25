'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

test('manual offline audio download UI and manager are absent', () => {
  const html = read('index.html');
  const worker = read('service-worker.js');
  const workflow = read('.github/workflows/regression.yml');
  for (const marker of ['offlineAudioPreparation','data-offline-audio-level','offlineAudioCancel','offlineAudioRetry','offlineAudioStatus','offlineAudioProgress','offline-audio-manager.js']) {
    assert.equal(html.includes(marker), false, marker);
  }
  assert.equal(worker.includes('offline-audio-manager.js'), false);
  assert.equal(worker.includes('x-offline-audio-preparation'), false);
  assert.equal(workflow.includes('offline-audio-manager.test.cjs'), false);
  assert.equal(fs.existsSync(path.join(root, 'offline-audio-manager.js')), false);
  assert.equal(fs.existsSync(path.join(root, 'tests/offline-audio-manager.test.cjs')), false);
  assert.match(html, /Créditos y procedencia del audio/);
});

test('on-demand audio playback and its limited cache remain available', () => {
  const engine = read('audio-engine.js');
  const worker = read('service-worker.js');
  const opusTests = read('tests/audio-opus.test.mjs');
  assert.doesNotMatch(engine, /loadAudioManifest|audioManifestLoaded|audioManifest|manifest-multilingual/);
  assert.match(engine, /audioFormat/);
  assert.match(engine, /language\.audioPath \+ id \+ '\.' \+ format/);
  assert.ok(engine.includes('new Audio('));
  assert.match(engine, /speakWithDeviceVoice/);
  assert.match(worker, /const AUDIO_CACHE_NAME = 'guardi-audio-v2'/);
  assert.match(worker, /function audioLanguageFromRequest/);
  assert.match(worker, /function createRangeResponse/);
  assert.match(opusTests, /service worker routes MP3 and Opus/);
});
