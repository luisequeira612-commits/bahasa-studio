'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const config = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'audio', 'tts-config.json'), 'utf8'));

test('selected engine and voice are configured per language', () => {
    assert.deepEqual(Object.fromEntries(Object.entries(config.languages).map(([code, value]) => [code, [value.engine, value.voice]])),
        { en: ['kokoro', 'af_heart'], it: ['piper', 'it_IT-paola-medium'], fr: ['kokoro', 'ff_siwis'], de: ['piper', 'de_DE-thorsten_cc0-medium'] });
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
    assert.equal(config.languages.de.repository, 'Thorsten-Voice/Piper-Thorsten-CC0');
    assert.equal(config.languages.de.dataset_license, 'CC0 1.0');
    assert.equal(config.languages.de.model_license, 'CC0 1.0 Universal');
    assert.equal(config.languages.de.revision, '9beb8542b91ec176ad58adbf9f6085f96b6caa17');
    assert.equal(config.languages.de.onnx_sha256, '3fb6d89734bba7b995e398955722a1aae8ccd237bf64ed67f5256f79300fb62f');
    assert.match(config.languages.fr.attribution_text, /Yamagishi/);
    const docs = fs.readFileSync(path.join(__dirname, '..', 'docs', 'AUDIO.md'), 'utf8');
    assert.match(docs, /Kokoro se distribuye bajo Apache 2\.0/);
    assert.match(docs, /af_heart/);
    assert.match(docs, /ff_siwis/);
});

test('settings screen shows the three voice credits', () => {
    const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    for (const value of ['Créditos y procedencia de las voces','af_heart','it_IT-paola-medium','ff_siwis','de_DE-thorsten_cc0-medium','CC0 1.0 Universal','Cori Samuel','SIWIS','CC BY 4.0']) assert.ok(html.includes(value), value);
});


test('German A1 initial access uses the pinned CC0 voice and verified audio inventory', () => {
    const source = fs.readFileSync(path.join(__dirname, '..', 'language-manager.js'), 'utf8');
    const sandbox = { window: {} };
    vm.runInNewContext(source, sandbox);
    const de = sandbox.window.LanguageManager.getLanguage('de');
    assert.equal(de.available, true);
    assert.equal(de.audioPolicy, 'recorded');
    assert.equal(de.audioMode, 'recorded');
    assert.deepEqual(Object.keys(de.curriculum), ['A1']);
    assert.equal(de.piper.model, 'de_DE-thorsten_cc0-medium');
    const inventory = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'audio', 'de', 'manifest.json'), 'utf8'));
    assert.equal(inventory.length, 1028);
    assert.equal(new Set(inventory.map(entry => entry.id)).size, 1028);

    const generator = fs.readFileSync(path.join(__dirname, '..', 'tools', 'generar_audio.py'), 'utf8');
    const exporter = fs.readFileSync(path.join(__dirname, '..', 'scripts', 'export-audio-manifest.mjs'), 'utf8');
    assert.match(generator, /code not in \{"en", "it", "fr", "de"\}/);
    assert.ok(generator.includes('https://huggingface.co/{repository}/resolve/'));
    assert.match(exporter, /OPUS_LANGUAGES = new Set\(\['en', 'it', 'fr', 'de'\]\)/);
});

test('Italian and French curricula remain available in the app and exported for audio', () => {
    const source = fs.readFileSync(path.join(__dirname, '..', 'language-manager.js'), 'utf8');
    const sandbox = { window: {} };
    vm.runInNewContext(source, sandbox);
    const manager = sandbox.window.LanguageManager;
    for (const code of ['it', 'fr']) {
        const language = manager.getLanguage(code);
        assert.equal(language.available, true, code + ' must be selectable in the app');
        assert.deepEqual(Object.keys(language.curriculum).sort(), ['A1', 'A2', 'B1', 'B2']);
        for (const relativePath of Object.values(language.curriculum)) {
            const absolutePath = path.join(__dirname, '..', relativePath.replace(/^\.\//, ''));
            assert.ok(fs.existsSync(absolutePath), relativePath + ' must exist for audio export');
        }
    }
});
