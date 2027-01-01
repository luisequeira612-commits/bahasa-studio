'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const root = path.join(__dirname, '..');

function load() {
    class FakeFileReader {
        constructor() { FakeFileReader.last = this; this.result = null; }
        readAsText(file) { this.file = file; }
    }
    const sandbox = { window: {}, FileReader: FakeFileReader, Object, Error, JSON, String };
    vm.runInNewContext(fs.readFileSync(path.join(root, 'backup-import-actions.js'), 'utf8'), sandbox);
    return { api: sandbox.window.BackupImportActions, FakeFileReader };
}

function fixture(overrides = {}) {
    const calls = [];
    const target = { files: [{ size: 12 }], value: 'backup.json' };
    const backup = { language: 'pt-BR', xp: 20, completedUnits: ['u1'], completedLessons: [], studyActivity: {} };
    const context = load();
    const input = {
        event: { target },
        validateBackup: parsed => { calls.push(['validate', parsed]); return backup; },
        confirmRestore: () => { calls.push(['confirm']); return true; },
        replaceBackupData: async value => { calls.push(['persist', value]); },
        setActiveLanguage: async language => { calls.push(['language', language]); },
        applyBackup: value => calls.push(['apply', value]),
        alert: message => calls.push(['alert', message]),
        reload: () => calls.push(['reload']),
        ...overrides
    };
    context.api.importProgress(input);
    return { ...context, calls, target, input, backup, reader: context.FakeFileReader.last };
}

test('restores a validated backup in persistence, language, state and reload order', async () => {
    const f = fixture();
    f.reader.result = '{"safe":true}';
    await f.reader.onload();
    assert.deepEqual(f.calls.map(call => call[0]), ['validate', 'confirm', 'persist', 'language', 'apply', 'alert', 'reload']);
    assert.equal(f.calls[0][0], 'validate');
    assert.equal(f.calls[0][1].safe, true);
    assert.equal(f.calls[3][1], 'pt-BR');
    assert.equal(f.calls[5][1], 'Progreso restaurado con éxito.');
    assert.equal(f.target.value, '');
});

test('cancelled confirmation leaves stored progress unchanged', async () => {
    let confirmationRequested = false;
    const f = fixture({ confirmRestore: () => { confirmationRequested = true; return false; } });
    f.reader.result = '{}';
    await f.reader.onload();
    assert.deepEqual(f.calls.map(call => call[0]), ['validate']);
    assert.equal(confirmationRequested, true);
    assert.equal(f.target.value, '');
});

test('rejects oversized files before parsing and clears the input', async () => {
    const f = fixture();
    f.reader.file.size = 5 * 1024 * 1024 + 1;
    f.reader.result = '{}';
    await f.reader.onload();
    assert.equal(f.calls[0][0], 'alert');
    assert.match(f.calls[0][1], /supera el límite de 5 MB/);
    assert.equal(f.target.value, '');
});

test('reports persistence failures without applying backup state or reloading', async () => {
    const f = fixture({ replaceBackupData: async () => { throw new Error('storage unavailable'); } });
    f.reader.result = '{}';
    await f.reader.onload();
    assert.equal(f.calls.at(-1)[0], 'alert');
    assert.match(f.calls.at(-1)[1], /storage unavailable/);
    assert.equal(f.calls.some(call => call[0] === 'apply' || call[0] === 'reload'), false);
    assert.equal(f.target.value, '');
});

test('reader errors are reported and clear the file input', () => {
    const f = fixture();
    f.reader.onerror();
    assert.deepEqual(f.calls, [['alert', 'No se pudo leer el archivo de respaldo.']]);
    assert.equal(f.target.value, '');
});

test('public API is frozen and App delegates backup import to the extracted module', () => {
    const f = load();
    assert.equal(Object.isFrozen(f.api), true);
    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    assert.match(html, /<script src="\.\/backup-import-actions\.js"><\/script>/);
    assert.match(html, /window\.BackupImportActions\.importProgress\(/);
});
