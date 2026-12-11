'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { test } = require('node:test');

const root = path.join(__dirname, '..');

test('the checked-in Piper manifest is generated from LanguageManager', () => {
    const result = spawnSync(process.execPath, [path.join(root, 'scripts', 'export-audio-voices.mjs'), '--check'], {
        cwd: root,
        encoding: 'utf8'
    });
    assert.equal(result.status, 0, result.stderr || result.stdout);
});

test('all registered languages have complete Piper metadata and generated paths', () => {
    const managerSource = fs.readFileSync(path.join(root, 'language-manager.js'), 'utf8');
    const sandbox = { window: {} };
    require('node:vm').runInNewContext(managerSource, sandbox);
    const languages = Array.from(sandbox.window.LanguageManager.list());
    const manifest = JSON.parse(fs.readFileSync(path.join(root, 'tools', 'audio-voices.json'), 'utf8'));
    assert.equal(languages.length, 9);
    assert.equal(Object.prototype.hasOwnProperty.call(manifest, 'id'), false);
    for (const language of languages) {
        assert.ok(language.piper.model, language.code + ' model');
        assert.ok(language.piper.modelPath, language.code + ' modelPath');
        assert.equal(language.piperVoice, language.piper.model);
        assert.equal(manifest[language.code].model, language.piper.model);
        assert.equal(manifest[language.code].audio_path, language.audioPath);
        assert.ok(['latin', 'cyrillic', 'japanese', 'hangul'].includes(language.writingSystem));
        assert.ok(['none', 'optional'].includes(language.readingAid));
        assert.ok(['recorded', 'device_speech', 'planned', 'none'].includes(language.audioPolicy));
    }
    assert.equal(sandbox.window.LanguageManager.getLanguage('ru').writingSystem, 'cyrillic');
    assert.equal(sandbox.window.LanguageManager.getLanguage('ja').writingSystem, 'japanese');
    assert.equal(sandbox.window.LanguageManager.getLanguage('ko').writingSystem, 'hangul');
});
