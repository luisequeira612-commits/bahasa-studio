'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const source = fs.readFileSync(path.join(__dirname, '..', 'pronunciation-engine.js'), 'utf8');

function createHarness(options = {}) {
    const instances = [];
    class MockRecognition {
        constructor() {
            this.started = false;
            this.aborted = false;
            instances.push(this);
        }
        start() { this.started = true; }
        abort() { this.aborted = true; }
    }
    const language = options.language || { code: 'fr', locale: 'fr-FR', name: 'francés' };
    const window = {
        LanguageManager: {
            getActiveLanguage: () => language.code,
            getLanguage: () => language
        },
        PronunciationTextUtils: {
            normalizeRecognizedSpeech(value, locale) {
                assert.equal(locale, language.locale);
                return String(value || '').toLocaleLowerCase(locale).replace(/[.!?,]/g, '').trim();
            }
        }
    };
    if (options.supported !== false) window.SpeechRecognition = MockRecognition;
    const sandbox = { window };
    vm.runInNewContext(source, sandbox);
    const status = { textContent: '', isConnected: true };
    const button = { disabled: false, isConnected: true };
    return { engine: window.PronunciationEngine, instances, status, button, window };
}

test('starts recognition with the selected course locale and temporary mic UI state', () => {
    const h = createHarness();
    h.engine.start('Bonjour', h.status, h.button);
    const recognition = h.instances[0];
    assert.ok(recognition);
    assert.equal(recognition.lang, 'fr-FR');
    assert.equal(recognition.continuous, false);
    assert.equal(recognition.interimResults, true);
    assert.equal(recognition.maxAlternatives, 3);
    assert.equal(recognition.started, true);
    assert.equal(h.button.disabled, true);
    assert.match(h.status.textContent, /Escuchando/);
});

test('compares final recognition alternatives against normalized target without scoring pronunciation', () => {
    const h = createHarness();
    h.engine.start('Bonjour, monde!', h.status, h.button);
    const recognition = h.instances[0];
    recognition.onresult({
        results: [
            { isFinal: true, 0: { transcript: 'Bonjour' }, length: 1, [Symbol.iterator]: function* () { yield this[0]; } },
            { isFinal: true, 0: { transcript: 'monde!' }, length: 1, [Symbol.iterator]: function* () { yield this[0]; } }
        ]
    });
    assert.match(h.status.textContent, /coincide/);
    assert.match(h.status.textContent, /orientativa/);
});

test('reports an approximate mismatch and exposes only the recognized text in the status', () => {
    const h = createHarness();
    h.engine.start('Bonjour', h.status, h.button);
    const recognition = h.instances[0];
    const final = [{ transcript: 'Bonsoir' }];
    recognition.onresult({ results: [{ isFinal: true, ...final }] });
    assert.match(h.status.textContent, /Bonsoir/);
    assert.match(h.status.textContent, /No coincide exactamente/);
});

test('handles unavailable recognition and permission errors without failing the lesson', () => {
    const unsupported = createHarness({ supported: false });
    unsupported.engine.start('Bonjour', unsupported.status, unsupported.button);
    assert.match(unsupported.status.textContent, /no ofrece reconocimiento/);
    const h = createHarness();
    h.engine.start('Bonjour', h.status, h.button);
    h.instances[0].onerror({ error: 'not-allowed' });
    assert.match(h.status.textContent, /No se concedió permiso/);
});

test('stops the active recognizer and restores the button when recognition ends', () => {
    const h = createHarness();
    h.engine.start('Bonjour', h.status, h.button);
    const recognition = h.instances[0];
    h.engine.stop();
    assert.equal(recognition.aborted, true);
    recognition.onend();
    assert.equal(h.engine.activeRecognition, null);
    assert.equal(h.button.disabled, false);
});

test('ignores empty targets and does not start a recognizer', () => {
    const h = createHarness();
    h.engine.start('', h.status, h.button);
    h.engine.start('Bonjour', null, h.button);
    assert.equal(h.instances.length, 0);
});
