'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const source = fs.readFileSync(path.join(__dirname, '..', 'pronunciation-engine.js'), 'utf8');

function finalResult(transcripts) {
    const result = transcripts.map(transcript => ({ transcript }));
    result.isFinal = true;
    return result;
}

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
            finalResult(['Bonjour']),
            finalResult(['monde!'])
        ]
    });
    assert.match(h.status.textContent, /coincide/);
    assert.match(h.status.textContent, /orientativa/);
});

test('reports an approximate mismatch and exposes only the recognized text in the status', () => {
    const h = createHarness();
    h.engine.start('Bonjour', h.status, h.button);
    const recognition = h.instances[0];
    recognition.onresult({ results: [finalResult(['Bonsoir'])] });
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


test('uses the WebKit-prefixed recognition API when the standard API is absent', () => {
    const h = createHarness({ supported: false });
    h.window.webkitSpeechRecognition = class {
        constructor() { this.lang = ''; h.instances.push(this); }
        start() { this.started = true; }
        abort() {}
    };
    h.engine.start('Bonjour', h.status, h.button);
    assert.equal(h.instances.length, 1);
    assert.equal(h.status.textContent.startsWith('Escuchando'), true);
    assert.equal(h.instances[0].lang, 'fr-FR');
});

test('updates live interim text and reports when recognition ends before a final result', () => {
    const h = createHarness();
    h.engine.start('Bonjour', h.status, h.button);
    const recognition = h.instances[0];
    const interim = [{ isFinal: false, 0: { transcript: 'Bon' } }];
    recognition.onresult({ results: interim });
    assert.match(h.status.textContent, /Te escucho: “Bon”/);
    recognition.onend();
    assert.match(h.status.textContent, /terminó antes de confirmar/);
    assert.equal(h.button.disabled, false);
});

test('handles no-speech and audio-capture errors with actionable Spanish messages', () => {
    const h = createHarness();
    h.engine.start('Bonjour', h.status, h.button);
    h.instances[0].onerror({ error: 'no-speech' });
    assert.match(h.status.textContent, /No se detectó voz/);
    h.engine.start('Bonjour', h.status, h.button);
    h.instances[1].onerror({ error: 'audio-capture' });
    assert.match(h.status.textContent, /No se encontró un micrófono/);
});

test('restores the microphone button when the browser throws during start', () => {
    const h = createHarness();
    h.instances.length = 0;
    h.window.SpeechRecognition = class {
        start() { throw new Error('not-allowed'); }
        abort() {}
    };
    h.engine.start('Bonjour', h.status, h.button);
    assert.equal(h.engine.activeRecognition, null);
    assert.equal(h.button.disabled, false);
    assert.match(h.status.textContent, /No se pudo iniciar el micrófono/);
});

test('ignores late end events from a recognizer that has already been replaced', () => {
    const h = createHarness();
    h.engine.start('Bonjour', h.status, h.button);
    const first = h.instances[0];
    h.engine.start('Bonsoir', h.status, h.button);
    const second = h.instances[1];
    first.onend();
    assert.equal(h.engine.activeRecognition, second);
});


test('keeps the active microphone disabled when a replaced recognizer ends late', () => {
    const h = createHarness();
    h.engine.start('Bonjour', h.status, h.button);
    const first = h.instances[0];
    h.engine.start('Bonsoir', h.status, h.button);
    const second = h.instances[1];

    assert.equal(first.aborted, true);
    assert.equal(h.engine.activeRecognition, second);
    assert.equal(h.button.disabled, true);

    first.onend();
    assert.equal(h.engine.activeRecognition, second);
    assert.equal(h.button.disabled, true);
    assert.match(h.status.textContent, /Escuchando/);

    second.onend();
    assert.equal(h.engine.activeRecognition, null);
    assert.equal(h.button.disabled, false);
});


test('ignores late result and error events from a recognizer replaced by a newer session', () => {
    const h = createHarness();
    h.engine.start('Bonjour', h.status, h.button);
    const previous = h.instances[0];

    h.engine.start('Bonsoir', h.status, h.button);
    const current = h.instances[1];
    const activeStatus = h.status.textContent;

    previous.onresult({ results: [finalResult(['Bonjour'])] });
    previous.onerror({ error: 'not-allowed' });

    assert.equal(h.engine.activeRecognition, current);
    assert.equal(h.button.disabled, true);
    assert.equal(h.status.textContent, activeStatus);
    assert.match(h.status.textContent, /Escuchando/);
});
