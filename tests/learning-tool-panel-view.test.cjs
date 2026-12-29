'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
function load(panel, panels, buttons) {
    const context = { window: {}, Object };
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'learning-tool-panel-view.js'), 'utf8'), context);
    return { api: context.window.LearningToolPanelView, document: {
        getElementById: id => id === 'target' ? panel : null,
        querySelectorAll: selector => selector === '.learning-tool-panel' ? panels : buttons
    } };
}
test('opens the requested tool and closes other panels', () => {
    const target = { open: false };
    const other = { open: true };
    const button = { dataset: { toolTarget: 'target' }, values: [], setAttribute(name, value) { this.values.push([name, value]); } };
    const { api, document } = load(target, [target, other], [button]);
    api.toggle(document, 'target');
    assert.equal(target.open, true);
    assert.equal(other.open, false);
    assert.deepEqual(button.values, [['aria-expanded', 'true']]);
});
test('closes the selected panel and collapses every tool button', () => {
    const target = { open: true };
    const button = { dataset: { toolTarget: 'target' }, value: null, setAttribute(name, value) { this.value = value; } };
    const { api, document } = load(target, [target], [button]);
    api.toggle(document, 'target');
    assert.equal(target.open, false);
    assert.equal(button.value, 'false');
});
test('missing panel is a no-op and API is immutable', () => {
    const { api, document } = load(null, [], []);
    assert.doesNotThrow(() => api.toggle(document, 'missing'));
    assert.equal(Object.isFrozen(api), true);
});
