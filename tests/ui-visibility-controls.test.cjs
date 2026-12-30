'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function load(storage = { setItem() {} }) {
    const context = { window: { localStorage: storage }, Object };
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'ui-visibility-controls.js'), 'utf8'), context);
    return context.window.GuardiUiVisibilityControls;
}

test('toggles the dark theme and persists its resulting state', () => {
    const classes = new Set();
    const writes = [];
    const document = { body: { classList: {
        toggle(name) { if (classes.has(name)) classes.delete(name); else classes.add(name); },
        contains(name) { return classes.has(name); }
    } } };
    const api = load({ setItem: (...args) => writes.push(args) });
    api.toggleTheme(document);
    assert.equal(classes.has('dark-mode'), true);
    api.toggleTheme(document);
    assert.equal(classes.has('dark-mode'), false);
    assert.deepEqual(writes, [['bs_dark', '1'], ['bs_dark', '0']]);
});

test('theme remains usable when local storage is unavailable', () => {
    const classes = new Set();
    const document = { body: { classList: {
        toggle(name) { classes.add(name); },
        contains(name) { return classes.has(name); }
    } } };
    assert.doesNotThrow(() => load({ setItem() { throw new Error('blocked'); } }).toggleTheme(document));
    assert.equal(classes.has('dark-mode'), true);
});

test('toggles grammar visibility and safely handles a missing panel', () => {
    const grammar = { hidden: true };
    const api = load();
    api.toggleUnitGrammar({ getElementById: id => id === 'unitSheetGrammar' ? grammar : null });
    assert.equal(grammar.hidden, false);
    api.toggleUnitGrammar({ getElementById: id => id === 'unitSheetGrammar' ? grammar : null });
    assert.equal(grammar.hidden, true);
    assert.doesNotThrow(() => api.toggleUnitGrammar({ getElementById: () => null }));
});

test('publishes an immutable API', () => {
    assert.equal(Object.isFrozen(load()), true);
});
