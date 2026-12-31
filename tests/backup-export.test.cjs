'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

function loadBackupExport() {
    const window = {};
    const source = fs.readFileSync(path.join(root, 'backup-export.js'), 'utf8');
    vm.runInNewContext(source, { window });
    return window.BackupExport;
}

test('backup export creates the exact v3 payload and preserves the supplied state references', () => {
    const backupExport = loadBackupExport();
    const completedUnits = ['pt_a1_u1', 'pt_a1_u2'];
    const completedLessons = ['pt_a1_u1_l1'];
    const studyActivity = { dailyGoal: 15, sessions: [] };
    const srs = [{ key: 'word-1', val: { attempts: 2, correct: 2 } }];
    const input = {
        language: 'pt-BR',
        xp: 125,
        completedUnits,
        completedLessons,
        studyActivity,
        srs,
        exportedAt: '2026-12-29T08:00:00.000Z'
    };

    const payload = backupExport.createBackupPayload(input);
    assert.deepEqual(Object.keys(payload), [
        'version', 'language', 'customUnits', 'syllabusPos', 'xp',
        'completedUnits', 'completedLessons', 'studyActivity', 'srs', 'exportedAt'
    ]);
    assert.equal(payload.version, 3);
    assert.equal(payload.language, 'pt-BR');
    assert.equal(payload.customUnits.length, 0);
    assert.equal(payload.syllabusPos, 0);
    assert.equal(payload.xp, 125);
    assert.equal(payload.completedUnits, completedUnits);
    assert.equal(payload.completedLessons, completedLessons);
    assert.equal(payload.studyActivity, studyActivity);
    assert.equal(payload.srs, srs);
    assert.equal(payload.exportedAt, input.exportedAt);
    assert.equal(Object.isFrozen(backupExport), true);
});

test('backup export is deterministic for the same input and does not mutate caller state', () => {
    const backupExport = loadBackupExport();
    const completedUnits = Object.freeze(['a1_u1']);
    const completedLessons = Object.freeze(['a1_u1_l1']);
    const srs = Object.freeze([{ key: 'word-1', val: Object.freeze({ attempts: 1, correct: 1 }) }]);
    const input = Object.freeze({
        language: 'it',
        xp: 7,
        completedUnits,
        completedLessons,
        studyActivity: Object.freeze({ sessions: [] }),
        srs,
        exportedAt: '2026-12-29T08:00:00.000Z'
    });
    const first = backupExport.createBackupPayload(input);
    const second = backupExport.createBackupPayload(input);
    assert.deepEqual(first, second);
    assert.equal(input.completedUnits.length, 1);
    assert.equal(input.completedLessons.length, 1);
    assert.equal(input.srs.length, 1);
});

test('App keeps exportProgress as the browser download facade over the TypeScript payload builder', () => {
    assert.match(html, /<script src="\.\/backup-export\.js"><\/script>/);
    assert.match(html, /window\\.BackupExportActions\\.exportProgress\\(\\{/);
    assert.match(html, /createBackupPayload: input => window\\.BackupExport\\.createBackupPayload\\(input\\)/);
    const actions = fs.readFileSync(path.join(root, 'backup-export-actions.js'), 'utf8');
    assert.match(actions, /await input\\.getSrs\\(\\)/);
    assert.match(actions, /input\\.download\\(payload\\)/);
    assert.match(html, /srs: await DB\.getAll\('srs'\)/);
    assert.match(html, /exportedAt: new Date\(\)\.toISOString\(\)/);
    assert.match(html, /JSON\.stringify\(data, null, 2\)/);
    assert.match(html, /a\.download = `guardi-backup\.json`/);
});
