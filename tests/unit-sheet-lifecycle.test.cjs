'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function load(reducedMotion = false) {
    const context = { window: { matchMedia: () => ({ matches: reducedMotion }) }, Object };
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'unit-sheet-lifecycle.js'), 'utf8'), context);
    return context.window.GuardiUnitSheetLifecycle;
}
function fixture(hidden = false) {
    const classes = new Set(['is-closing']);
    const overlay = { hidden, classList: {
        add: name => classes.add(name),
        remove: name => classes.delete(name)
    } };
    const bodyClasses = new Set(['unit-sheet-open']);
    return {
        overlay, classes, bodyClasses,
        document: { body: { classList: { remove: name => bodyClasses.delete(name) } },
            getElementById: id => id === 'unitSheetOverlay' ? overlay : null }
    };
}

test('finishes closing, clears body state and restores focus when the trigger remains visible', () => {
    const api = load(), f = fixture();
    let focused = 0;
    const trigger = { isConnected: true, getClientRects: () => [1], focus: () => focused++ };
    api.finishClose(f.document, trigger);
    assert.equal(f.overlay.hidden, true);
    assert.equal(f.classes.has('is-closing'), false);
    assert.equal(f.bodyClasses.has('unit-sheet-open'), false);
    assert.equal(focused, 1);
});

test('does not restore focus to a detached or invisible trigger', () => {
    const api = load(), f = fixture();
    let focused = 0;
    api.finishClose(f.document, { isConnected: false, getClientRects: () => [1], focus: () => focused++ });
    assert.equal(focused, 0);
});

test('uses the closing animation unless reduced motion is requested', () => {
    const f = fixture();
    let finished = 0;
    load().close(f.document, null, () => finished++);
    assert.equal(f.classes.has('is-closing'), true);
    assert.equal(finished, 0);
    load(true).close(f.document, null, () => finished++);
    assert.equal(finished, 1);
});

test('removes stale body state when the sheet is already absent or hidden', () => {
    const f = fixture(true);
    load().close(f.document, null, () => assert.fail('should not finish an already hidden sheet'));
    assert.equal(f.bodyClasses.has('unit-sheet-open'), false);
});

test('closes only when the backdrop itself is the event target', () => {
    let closed = 0;
    const api = load();
    api.handleBackdrop({ target: { id: 'inside-content' } }, () => closed++);
    api.handleBackdrop({ target: { id: 'unitSheetOverlay' } }, () => closed++);
    assert.equal(closed, 1);
});

test('publishes an immutable API', () => assert.equal(Object.isFrozen(load()), true));
