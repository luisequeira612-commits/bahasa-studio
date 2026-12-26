'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '..', 'pronunciation-text-utils.js'), 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox);
const normalize = sandbox.window.PronunciationTextUtils.normalizeRecognizedSpeech;
test('normalizes case, punctuation, whitespace and accents using the requested locale', () => {
 assert.equal(normalize('  Olá, MUNDO!  ', 'pt-BR'), 'ola mundo');
 assert.equal(normalize('CAFÉ déjà-vu', 'fr-FR'), 'cafe deja vu');
});
test('preserves letters and numbers across scripts while removing punctuation', () => {
 assert.equal(normalize('こんにちは、世界！ 2026', 'ja-JP'), 'こんにちは 世界 2026');
 assert.equal(normalize('مرحبا، بالعالم!', 'ar'), 'مرحبا بالعالم');
});
test('handles empty and non-string input without throwing', () => {
 assert.equal(normalize('', 'en-US'), '');
 assert.equal(normalize(null, 'en-US'), '');
 assert.equal(normalize(123, 'en-US'), '123');
});
test('utility API is frozen', () => assert.equal(Object.isFrozen(sandbox.window.PronunciationTextUtils), true));
