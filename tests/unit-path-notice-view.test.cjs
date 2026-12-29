'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
function load(element) {
    const context = { window: {}, Object };
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'unit-path-notice-view.js'), 'utf8'), context);
    return { api: context.window.UnitPathNoticeView, document: { getElementById: id => id === 'unitPathNotice' ? element : null } };
}
test('renders and hides the unit path notice without changing its message', () => {
    const element = { textContent: '', hidden: true };
    const { api, document } = load(element);
    api.render(document, 'Selecciona una unidad primero.');
    assert.equal(element.textContent, 'Selecciona una unidad primero.');
    assert.equal(element.hidden, false);
    api.hide(document);
    assert.equal(element.hidden, true);
    assert.equal(element.textContent, 'Selecciona una unidad primero.');
});
test('missing notice element is safe', () => {
    const { api, document } = load(null);
    assert.doesNotThrow(() => api.render(document, 'Aviso'));
    assert.doesNotThrow(() => api.hide(document));
});
test('exposes an immutable API', () => {
    const { api } = load(null);
    assert.equal(Object.isFrozen(api), true);
});
