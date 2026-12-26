'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'tap-translation-prompt.js'), 'utf8'), sandbox);
const parser = sandbox.window.TapTranslationPromptParser;

test('translation prompt parser handles colon and quoted phrase formats', () => {
    assert.deepEqual(JSON.parse(JSON.stringify(parser.parseTranslationPrompt('Traduce: «good morning»', 'es'))),
        { label: 'Traduce:', phrase: 'good morning' });
    assert.deepEqual(JSON.parse(JSON.stringify(parser.parseTranslationPrompt('Translate «buenos días»?', 'en'))),
        { label: 'Translate', phrase: 'buenos días' });
});

test('translation prompt parser preserves its language-specific fallback', () => {
    assert.deepEqual(JSON.parse(JSON.stringify(parser.parseTranslationPrompt('Guten Morgen', 'es'))),
        { label: 'Traduce al idioma objetivo:', phrase: 'Guten Morgen' });
    assert.deepEqual(JSON.parse(JSON.stringify(parser.parseTranslationPrompt('Guten Morgen', 'de'))),
        { label: 'Guten Morgen', phrase: 'Guten Morgen' });
});

test('meaning prompt parser recognizes Spanish prompts and rejects unrelated text', () => {
    assert.deepEqual(JSON.parse(JSON.stringify(parser.parseMeaningPrompt('¿Qué significa «Auf Wiedersehen»?'))),
        { label: '¿Qué significa:', phrase: 'Auf Wiedersehen' });
    assert.equal(parser.parseMeaningPrompt('Translate this sentence'), null);
});

test('prompt parser API is frozen', () => assert.equal(Object.isFrozen(parser), true));
