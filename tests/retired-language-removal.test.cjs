'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const exists = file => fs.existsSync(path.join(root, file));

function loadLanguages() {
    const sandbox = { window: {} };
    vm.runInNewContext(read('language-manager.js'), sandbox, { filename: 'language-manager.js', timeout: 5000 });
    return sandbox.window.LanguageManager;
}

test('the runtime catalog contains the retained nine languages and defaults to Brazilian Portuguese', () => {
    const manager = loadLanguages();
    assert.deepEqual(Array.from(manager.list(), language => language.code), ['pt-BR', 'en', 'it', 'fr', 'de', 'nl', 'ru', 'ja', 'ko']);
    assert.equal(manager.isSupported('id'), false);
    assert.equal(manager.isAvailable('id'), false);
    assert.equal(manager.getActiveLanguage(), 'pt-BR');
});

test('the app shell no longer embeds or loads Indonesian curriculum or practice modules', () => {
    const index = read('index.html');
    assert.ok(Buffer.byteLength(index, 'utf8') < 300_000, 'index.html should stay below 300 KB after curriculum extraction');
    assert.doesNotMatch(index, /AIGen|aiGeneratorDrawer|SYLLABUS|aiTopic|aiPreview|aiGenBtn/);
    assert.doesNotMatch(index, /localLessonsStatus|StorageStatusView|updateStorageStatus|storage-status-view/);
    assert.equal(exists('storage-status-view.js'), false);
    assert.equal(exists('curriculum-a1.js'), false);
    assert.equal(exists('curriculum-a2.js'), false);
    assert.equal(exists('tests/a1-curriculum-progression.test.cjs'), false);
    assert.equal(exists('tests/a2-curriculum.test.cjs'), false);
    assert.doesNotMatch(read('course-route-view.js'), /CustomLessons/);
    assert.doesNotMatch(read('study-activity.js'), /translate_es_id/);
    assert.doesNotMatch(index, /0\/32 unidades|0\/40 unidades/);
    assert.doesNotMatch(index, /word\.idn|\bidn\b|translate_es_id|translate_id_es|Selamat pagi|tidak makan|bukan air/);
    const backupExport = read('backup-export.js');
    assert.match(backupExport, /customUnits:\s*\[\]/);
    assert.match(backupExport, /syllabusPos:\s*0/);
    for (const retiredMarker of [
        'Indonesio', 'Bahasa Indonesia', 'id-ID', './audio/id/', 'curriculum-a1.js',
        'curriculum-a2.js', 'conversation-engine.js', 'ConversationEngine',
        'assessment.html', 'assessment-engine.js', 'view-assessment', 'view-conversations'
    ]) assert.equal(index.includes(retiredMarker), false, retiredMarker);
});

test('the service worker no longer precaches retired curriculum, audio, conversation or assessment assets', () => {
    const worker = read('service-worker.js');
    assert.doesNotMatch(worker, /storage-status-view\.js/);
    for (const retiredMarker of [
        './audio/id/', './audio/index.json', './audio/manifest.json', './audio/metadata.json',
        './curriculum-a1.js', './curriculum-a2.js', 'conversation-engine.js',
        'assessment-engine.js', 'assessment.html'
    ]) assert.equal(worker.includes(retiredMarker), false, retiredMarker);
});

test('published voice and runtime audio manifests contain no Indonesian entries', () => {
    const voices = JSON.parse(read('tools/audio-voices.json'));
    const manifest = JSON.parse(read('audio/manifest-multilingual.json'));
    assert.equal(Object.hasOwn(voices, 'id'), false);
    assert.equal(Object.hasOwn(manifest.voice_configs || {}, 'id'), false);
    assert.equal(Object.hasOwn(manifest.languages || {}, 'id'), false);
    assert.equal(manifest.entries.some(entry => entry.language === 'id'), false);
    assert.ok(manifest.entries.every(entry => entry.file && !entry.file.includes('/id/')));
    assert.equal(exists('audio/id'), false);
    assert.equal(exists('audio/voices/id'), false);
    assert.equal(exists('audio/index.json'), false);
    assert.equal(exists('audio/manifest.json'), false);
    assert.equal(exists('audio/metadata.json'), false);
});

test('the retired Indonesian-only conversation and standalone assessment files are absent', () => {
    for (const file of ['conversation-engine.js', 'assessment.html', 'assessment-engine.js']) {
        assert.equal(exists(file), false, file);
    }
});

test('backup validation refuses legacy Indonesian backups and audio never falls back to Indonesian', () => {
    const srsEngine = read('srs-engine.js');
    assert.match(srsEngine, /\(current\.direction \|\| ''\)\.startsWith\('es-'\)/);
    assert.doesNotMatch(srsEngine, /current\.direction === 'es-id'/);
    assert.match(read('backup-validation.js'), /El curso de indonesio fue retirado/);
    assert.doesNotMatch(read('audio-engine.js'), /id-ID/);
    assert.doesNotMatch(read('pronunciation-engine.js'), /id-ID/);
    assert.doesNotMatch(read('adaptive-learning.js'), /conversation|translate_es_id/);
    assert.doesNotMatch(read('tap-translation.js'), /activeLanguage === 'id'|translate_es_id|Indonesian/);
    assert.doesNotMatch(read('writing-practice.js'), /Bahasa Indonesia|Saya |Hari ini|indonesio/);
});
