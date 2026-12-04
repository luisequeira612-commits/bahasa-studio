'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const config = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'audio', 'tts-config.json'), 'utf8'));

test('selected engine and voice are configured per language', () => {
    assert.deepEqual(Object.fromEntries(Object.entries(config.languages).map(([code, value]) => [code, [value.engine, value.voice]])),
        { en: ['kokoro', 'af_heart'], it: ['piper', 'it_IT-paola-medium'], fr: ['kokoro', 'ff_siwis'] });
});

test('Brazilian Portuguese migrates to Opus while retaining legacy MP3 files during verification', () => {
    assert.equal(config.output_formats['pt-BR'], 'opus');
    assert.deepEqual(config.preserve_legacy_formats, ['pt-BR']);
});

test('audio generator selects configured formats and preserves legacy MP3 until cleanup is explicitly re-enabled', () => {
    const generator = fs.readFileSync(path.join(__dirname, '..', 'tools', 'generar_audio.py'), 'utf8');
    assert.match(generator, /tts_config\.get\("output_formats", \{\}\)\.get\(/);
    assert.match(generator, /keep_legacy_mp3 = preserve_legacy and output_formats\[code\] == "opus"/);
    assert.match(generator, /format_summary = ", "\.join\(f"\{code\}=\{output_formats\[code\]\}"/);
    assert.ok(!generator.includes('print(f"Audio Opus:'), 'format log must not claim Opus for every language');
});

test('only English and French retain Piper fallbacks', () => {
    assert.ok(config.languages.en.piper.model);
    assert.ok(config.languages.fr.piper.model);
    assert.equal(config.languages.it.piper, undefined);
    assert.equal(config.languages.it.model, 'it_IT-paola-medium');
    assert.match(config.languages.it.revision, /^[a-f0-9]{40}$/);
});

test('Paola provenance and attribution match the pinned source chain', () => {
    const it = config.languages.it;
    assert.equal(it.dataset_license, 'CC0');
    assert.equal(it.base_license, 'CC BY 4.0');
    assert.match(it.attribution_text, /Cori Samuel/);
    assert.match(it.attribution_text, /Bakhturina/);
    assert.match(it.attribution_text, /openslr.org\/109/);
    assert.match(it.attribution_text, /CC BY 4\.0/);
    assert.equal(it.revision, '6b9cfaacb4fb2e02a9621227e3c1a48bec9710c3');
    assert.equal(it.onnx_sha256, 'f9b8658aa8c01f8280aa88488f6e7643a639b6225a81514c40440a01f6364a20');
});

test('Kokoro gaps and SIWIS attribution remain documented', () => {
    assert.equal(config.languages.en.dataset_license, 'not_specified_per_voice');
    assert.equal(config.languages.en.attribution, 'unknown');
    assert.equal(config.languages.fr.dataset_license, 'CC BY 4.0');
    assert.match(config.languages.fr.attribution_text, /Yamagishi/);
    const docs = fs.readFileSync(path.join(__dirname, '..', 'docs', 'AUDIO.md'), 'utf8');
    assert.match(docs, /reader 92/);
    assert.match(docs, /af_heart/);
    assert.match(docs, /ff_siwis/);
});

test('settings screen shows the three voice credits', () => {
    const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    for (const value of ['Créditos y procedencia de las voces','af_heart','it_IT-paola-medium','ff_siwis','Cori Samuel','SIWIS','CC BY 4.0']) assert.ok(html.includes(value), value);
    assert.ok(!html.includes('Italiano (if_sara)'), 'stale Italian Kokoro voice credit must not return');
    assert.ok(html.includes('Italiano (it_IT-paola-medium)'), 'Italian credit must match the configured Piper voice');
});


test('Italian and French draft curricula are exported for audio without enabling either course', () => {
    const source = fs.readFileSync(path.join(__dirname, '..', 'language-manager.js'), 'utf8');
    const sandbox = { window: {} };
    vm.runInNewContext(source, sandbox);
    const manager = sandbox.window.LanguageManager;
    for (const code of ['it', 'fr']) {
        const language = manager.getLanguage(code);
        assert.equal(language.available, false, code + ' must remain unavailable in the app');
        assert.deepEqual(Object.keys(language.curriculum).sort(), ['A1', 'A2', 'B1', 'B2']);
        for (const relativePath of Object.values(language.curriculum)) {
            const absolutePath = path.join(__dirname, '..', relativePath.replace(/^\.\//, ''));
            assert.ok(fs.existsSync(absolutePath), relativePath + ' must exist for audio export');
        }
    }
});
