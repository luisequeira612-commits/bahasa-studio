'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const config = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'audio', 'tts-config.json'), 'utf8'));

test('English, Italian and French select Kokoro female voices independently', () => {
    assert.equal(config.version, 1);
    assert.equal(config.model.license, 'Apache-2.0');
    assert.match(config.model.revision, /^[a-f0-9]{40}$/);
    assert.deepEqual(Object.fromEntries(Object.entries(config.languages).map(([code, value]) => [code, [value.engine, value.voice]])),
        { en: ['kokoro', 'af_heart'], it: ['kokoro', 'if_sara'], fr: ['kokoro', 'ff_siwis'] });
});

test('each language has a pinned Piper fallback', () => {
    for (const [code, language] of Object.entries(config.languages)) {
        assert.ok(['en', 'it', 'fr'].includes(code));
        assert.ok(language.piper.model && language.piper.repository && language.piper.model_path);
        assert.match(language.piper.revision, /^[a-f0-9]{40}$/);
    }
});

test('voice provenance is not overstated and SIWIS attribution is present', () => {
    assert.equal(config.languages.en.dataset_license, 'not_specified_per_voice');
    assert.equal(config.languages.it.dataset_license, 'not_specified_per_voice');
    assert.equal(config.languages.en.attribution, 'unknown');
    assert.equal(config.languages.it.attribution, 'unknown');
    assert.equal(config.languages.fr.dataset_license, 'CC BY 4.0');
    assert.equal(config.languages.fr.attribution, 'required');
    assert.match(config.languages.fr.attribution_text, /Yamagishi/);
    assert.match(config.languages.fr.attribution_text, /creativecommons\.org\/licenses\/by\/4\.0/);
});

test('the mobile settings screen exposes the audio provenance notice', () => {
    const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    for (const value of ['Créditos y procedencia del audio','af_heart','if_sara','ff_siwis','SIWIS','CC BY 4.0','Junichi','Pierre-Edouard','DOI 10.7488/ds/1705']) assert.ok(html.includes(value), value);
    const docs = fs.readFileSync(path.join(__dirname, '..', 'docs', 'AUDIO.md'), 'utf8');
    assert.match(docs, /VOICES\.md/);
    assert.match(docs, /hexgrad\/Kokoro-82M/);
    assert.match(docs, /CC BY 4\.0/);
});
