'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function load(options = {}) {
    const timers = [];
    const context = {
        window: {
            setTimeout(callback, delay) { timers.push({ callback, delay }); return timers.length; },
            matchMedia: options.matchMedia || (() => ({ matches: false }))
        },
        Object
    };
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'learning-action-sheets.js'), 'utf8'), context);
    return { api: context.window.GuardiLearningActionSheets, timers };
}
function fixture(hidden = false) {
    const classes = new Set();
    const closeButton = { focused: false, focus() { this.focused = true; } };
    const sheet = { querySelector: selector => selector === '.learning-sheet-close' ? closeButton : null };
    const overlay = {
        id: 'learningToolsSheetOverlay', hidden,
        classList: { add: value => classes.add(value), remove: value => classes.delete(value) },
        querySelector: selector => selector === '.learning-action-sheet' ? sheet : null,
        classes, closeButton
    };
    const bodyClasses = new Set();
    const document = {
        body: { classList: { add: value => bodyClasses.add(value), remove: value => bodyClasses.delete(value) } },
        getElementById: id => id === overlay.id ? overlay : null
    };
    return { document, overlay, bodyClasses };
}
function state(initial = null) {
    return { value: initial, getReturnFocus() { return this.value; }, setReturnFocus(value) { this.value = value; } };
}

test('opens a sheet, removes closing state, locks body and focuses its close button', () => {
    const { api } = load();
    const f = fixture(true);
    f.overlay.classes.add('is-closing');
    api.open(f.document, f.overlay.id);
    assert.equal(f.overlay.hidden, false);
    assert.equal(f.overlay.classes.has('is-closing'), false);
    assert.equal(f.bodyClasses.has('learning-action-sheet-open'), true);
    assert.equal(f.overlay.closeButton.focused, true);
});

test('opening a missing sheet is a no-op', () => {
    const { api } = load();
    const f = fixture();
    f.document.getElementById = () => null;
    assert.doesNotThrow(() => api.open(f.document, 'missing'));
});

test('close respects reduced motion and restores focus immediately', () => {
    const { api } = load({ matchMedia: () => ({ matches: true }) });
    const f = fixture();
    const trigger = { focused: false, focus() { this.focused = true; } };
    const focus = state(trigger);
    api.close(f.document, f.overlay.id, focus);
    assert.equal(f.overlay.hidden, true);
    assert.equal(f.bodyClasses.has('learning-action-sheet-open'), false);
    assert.equal(focus.value, null);
    assert.equal(trigger.focused, true);
});

test('close schedules the existing 180ms transition when motion is allowed', () => {
    const { api, timers } = load();
    const f = fixture();
    const focus = state(null);
    api.close(f.document, f.overlay.id, focus);
    assert.equal(f.overlay.classes.has('is-closing'), true);
    assert.equal(f.overlay.hidden, false);
    assert.equal(timers.length, 1);
    assert.equal(timers[0].delay, 180);
    timers[0].callback();
    assert.equal(f.overlay.hidden, true);
    assert.equal(f.bodyClasses.has('learning-action-sheet-open'), false);
});

test('closing an absent or hidden overlay restores the remembered focus target', () => {
    const { api } = load();
    const f = fixture(true);
    const trigger = { focused: false, focus() { this.focused = true; } };
    api.close(f.document, f.overlay.id, state(trigger));
    assert.equal(trigger.focused, true);
    assert.equal(f.overlay.hidden, true);
});

test('tools-sheet opener stops propagation, remembers its trigger and opens the tools sheet', () => {
    const { api } = load();
    const trigger = {};
    const focus = state(null);
    let stopped = false;
    let opened = '';
    api.openToolsSheet({}, { currentTarget: trigger, stopPropagation() { stopped = true; } }, focus, id => { opened = id; });
    assert.equal(stopped, true);
    assert.equal(focus.value, trigger);
    assert.equal(opened, 'learningToolsSheetOverlay');
});

test('tool selection closes the sheet then toggles the selected tool asynchronously', () => {
    const { api, timers } = load();
    const calls = [];
    api.openToolFromSheet('dictionaryPanel', id => calls.push(['close', id]), id => calls.push(['toggle', id]));
    assert.deepEqual(calls, [['close', 'learningToolsSheetOverlay']]);
    assert.equal(timers[0].delay, 0);
    timers[0].callback();
    assert.deepEqual(calls, [['close', 'learningToolsSheetOverlay'], ['toggle', 'dictionaryPanel']]);
});

test('backdrop closes only when the event target is the overlay', () => {
    const { api } = load();
    const calls = [];
    api.handleBackdrop({ target: { classList: { contains: value => value === 'learning-action-sheet-overlay' } }, currentTarget: { id: 'learningToolsSheetOverlay' } }, id => calls.push(id));
    api.handleBackdrop({ target: { classList: { contains: () => false } }, currentTarget: { id: 'learningToolsSheetOverlay' } }, id => calls.push(id));
    assert.deepEqual(calls, ['learningToolsSheetOverlay']);
});

test('API is frozen and App retains its compatibility facades', () => {
    const { api } = load();
    assert.equal(Object.isFrozen(api), true);
    const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    assert.match(html, /openLearningActionSheet\(overlayId\)\s*\{\s*return window\.GuardiLearningActionSheets\.open\(document, overlayId\);/);
    assert.match(html, /closeLearningActionSheet\(overlayId\)\s*\{\s*return window\.GuardiLearningActionSheets\.close\(document, overlayId, this\);/);
    assert.match(html, /handleLearningSheetBackdrop\(event\)\s*\{\s*return window\.GuardiLearningActionSheets\.handleBackdrop\(event, id => this\.closeLearningActionSheet\(id\)\);/);
    assert.match(html, /<script src="\.\/learning-action-sheets\.js"><\/script>/);
});
