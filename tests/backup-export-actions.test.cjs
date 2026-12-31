'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const root = path.join(__dirname, '..');

function load() {
    const window = {};
    vm.runInNewContext(fs.readFileSync(path.join(root, 'backup-export-actions.js'), 'utf8'), { window, Object });
    return window.BackupExportActions;
}

test('export waits for SRS records, builds the v3 payload and downloads it in order', async () => {
    const actions = load();
    const calls = [];
    const state = {
        language: 'pt-BR',
        xp: 125,
        completedUnits: ['u1'],
        completedLessons: ['u1l1'],
        studyActivity: { dailyGoal: 15 },
        exportedAt: '2026-12-30T12:00:00.000Z'
    };
    const srs = [{ key: 'word-1' }];
    const payload = { version: 3, ...state, srs };
    await actions.exportProgress({
        getState: () => { calls.push('state'); return state; },
        getSrs: async () => { calls.push('srs'); return srs; },
        createBackupPayload: input => { calls.push('payload'); assert.equal(input.srs, srs); assert.equal(input.language, 'pt-BR'); return payload; },
        download: value => { calls.push('download'); assert.equal(value, payload); }
    });
    assert.deepEqual(calls, ['state', 'srs', 'payload', 'download']);
});

test('export does not download if SRS retrieval fails', async () => {
    const actions = load();
    let downloaded = false;
    await assert.rejects(actions.exportProgress({
        getState: () => ({ language: 'it', xp: 0, completedUnits: [], completedLessons: [], studyActivity: {}, exportedAt: 'now' }),
        getSrs: async () => { throw new Error('database unavailable'); },
        createBackupPayload: () => { throw new Error('must not build'); },
        download: () => { downloaded = true; }
    }), /database unavailable/);
    assert.equal(downloaded, false);
});

test('public API is frozen and App delegates export while retaining browser download behavior', () => {
    const actions = load();
    assert.equal(Object.isFrozen(actions), true);
    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    assert.match(html, /<script src="\.\/backup-export-actions\.js"><\/script>/);
    assert.match(html, /window\.BackupExportActions\.exportProgress\(/);
    assert.match(html, /anchor\.download = 'guardi-backup\.json'/);
});
