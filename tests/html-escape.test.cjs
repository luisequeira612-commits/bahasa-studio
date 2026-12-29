'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '..', 'html-escape.js'), 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox);
const api = sandbox.window.HtmlEscape;

test('escapes HTML metacharacters without changing ordinary text', () => {
    assert.equal(api.escapeHtml('<script>alert("x")</script>'), '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;');
    assert.equal(api.escapeHtml("Tom & Jerry's"), 'Tom &amp; Jerry&#039;s');
    assert.equal(api.escapeHtml('Bahasa Studio 2026'), 'Bahasa Studio 2026');
});
test('normalizes nullish values and stringifies other primitives safely', () => {
    assert.equal(api.escapeHtml(null), '');
    assert.equal(api.escapeHtml(undefined), '');
    assert.equal(api.escapeHtml(42), '42');
    assert.equal(api.escapeHtml(false), 'false');
});
test('does not double-escape existing entities and freezes the public API', () => {
    assert.equal(api.escapeHtml('&amp;'), '&amp;amp;');
    assert.equal(Object.isFrozen(api), true);
});
