'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const root = path.join(__dirname, '..');

function load() {
    const window = {};
    vm.runInNewContext(fs.readFileSync(path.join(root, 'reset-data-actions.js'), 'utf8'), { window, Object });
    return window.ResetDataActions;
}

test('confirmed reset clears study history, deletes the database and reloads in order', () => {
    const actions = load();
    const calls = [];
    actions.resetAllData({
        confirmReset: () => { calls.push('confirm'); return true; },
        clearStudyHistory: () => calls.push('history'),
        deleteDatabase: () => { calls.push('database'); return {}; },
        reload: () => calls.push('reload')
    });
    assert.deepEqual(calls, ['confirm', 'history', 'database', 'reload']);
});

test('cancelled reset does not clear history, delete storage or reload', () => {
    const actions = load();
    const calls = [];
    actions.resetAllData({
        confirmReset: () => { calls.push('confirm'); return false; },
        clearStudyHistory: () => calls.push('history'),
        deleteDatabase: () => calls.push('database'),
        reload: () => calls.push('reload')
    });
    assert.deepEqual(calls, ['confirm']);
});

test('a history cleanup failure prevents database deletion and reload, matching the existing flow', () => {
    const actions = load();
    const calls = [];
    assert.throws(() => actions.resetAllData({
        confirmReset: () => true,
        clearStudyHistory: () => { calls.push('history'); throw new Error('cleanup failed'); },
        deleteDatabase: () => calls.push('database'),
        reload: () => calls.push('reload')
    }), /cleanup failed/);
    assert.deepEqual(calls, ['history']);
});

test('public API is frozen and App delegates reset while preserving database name', () => {
    const actions = load();
    assert.equal(Object.isFrozen(actions), true);
    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    assert.match(html, /<script src="\.\/reset-data-actions\.js"><\/script>/);
    assert.match(html, /window\.ResetDataActions\.resetAllData\(/);
    assert.match(html, /deleteDatabase\('BahasaStudio3DB'\)/);
});
