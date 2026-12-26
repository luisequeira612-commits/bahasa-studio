'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'tap-translation-text-utils.js'), 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox);
const utils = sandbox.window.TapTranslationTextUtils;

test('HTML escaping protects all markup-sensitive characters', () => {
    assert.equal(utils.escapeHtml(`<&>"'`), '&lt;&amp;&gt;&quot;&#39;');
    assert.equal(utils.escapeHtml(null), '');
    assert.equal(utils.escapeHtml(42), '42');
});

test('word tokenization preserves accented letters, combining marks and internal apostrophes', () => {
    const tokens = utils.wordTokens("Olá, l'été e ão!");
    assert.deepEqual(Array.from(tokens, token => token[0]), ['Olá', "l'été", 'e', 'ão']);
    assert.equal(tokens[1].index, 6);
});

test('token normalization applies Unicode compatibility normalization and locale casing', () => {
    assert.equal(utils.normToken('  CAFÉ! ', 'pt-BR'), 'café');
    assert.equal(utils.normToken('ＡＢＣ', 'en'), 'abc');
    assert.equal(utils.normToken('', 'en'), '');
});

test('utility API is frozen', () => assert.equal(Object.isFrozen(utils), true));
