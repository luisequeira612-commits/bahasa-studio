'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const source = fs.readFileSync(path.join(__dirname, '..', 'language-validation.js'), 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox);
const api = sandbox.window.LanguageValidation;
const valid = {
 code: 'pt-BR', locale: 'pt-BR', name: 'Portugués', flag: '🇧🇷',
 writingSystem: 'latin', readingAid: 'none', audioPolicy: 'recorded',
 piper: { engine: 'piper', model: 'voice', repository: 'voices/repo', modelPath: 'pt/model', revision: 'abc123', attribution: 'Voice credit' },
 piperVoice: 'voice', voiceStatus: 'configured', audioMode: 'recorded', audioFormat: 'mp3',
 audioPath: './audio/pt-BR/', curriculum: { A1: './languages/pt-BR/curriculum/a1/index.js' }, available: true
};
test('accepts a valid partial language configuration', () => assert.equal(api.validateLanguageConfig(valid).valid, true));
test('rejects malformed language records and unsafe paths', () => {
 for (const value of [null, [], {}, { ...valid, code: '../pt' }, { ...valid, audioPath: '/audio/' }, { ...valid, piper: { ...valid.piper, modelPath: '../voice' } }, { ...valid, curriculum: { A1: '../index.js' } }]) {
  assert.equal(api.validateLanguageConfig(value).valid, false);
 }
});
test('allows partial curriculum while rejecting invalid levels and availability mismatch', () => {
 assert.equal(api.validateLanguageConfig({ ...valid, curriculum: { A1: valid.curriculum.A1, A2: './a2.js' } }).valid, true);
 assert.equal(api.validateLanguageConfig({ ...valid, curriculum: { C1: './c1.js' } }).valid, false);
 assert.equal(api.validateLanguageConfig({ ...valid, curriculum: {}, available: true }).valid, false);
});
test('validates initial levels and explicit voice fallbacks', () => {
 assert.equal(api.validateLanguageConfig({ ...valid, initialLevels: ['A1', 'A2'], curriculum: { A1: './a1.js', A2: './a2.js' }, voiceFallbackLocales: ['pt-PT'] }).valid, true);
 assert.equal(api.validateLanguageConfig({ ...valid, initialLevels: ['A1', 'A1'] }).valid, false);
 assert.equal(api.validateLanguageConfig({ ...valid, voiceFallbackLocales: ['../en'] }).valid, false);
});
test('catalog validation detects duplicate codes and empty input', () => {
 assert.equal(api.validateLanguageCatalog([valid]).valid, true);
 assert.equal(api.validateLanguageCatalog([valid, valid]).errors.includes('code_duplicate:pt-BR'), true);
 assert.equal(api.validateLanguageCatalog([]).valid, false);
 assert.equal(api.validateLanguageCatalog(null).valid, false);
});
test('validation API and error arrays are immutable', () => {
 const result = api.validateLanguageConfig({});
 assert.equal(Object.isFrozen(api), true);
 assert.equal(Object.isFrozen(result), true);
 assert.equal(Object.isFrozen(result.errors), true);
});
