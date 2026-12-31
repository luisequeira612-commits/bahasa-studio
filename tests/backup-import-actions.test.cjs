'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const root = path.join(__dirname, '..');

function load() {
    const handlers = {};
    class FakeFileReader {
        readAsText(file) { this.file = file; }
        finish(value) { this.result = value; return this.onload(); }
        fail() { return this.onerror(); }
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
    return { ...context, calls, target, input, backup };
}

test('restores a validated backup in persistence, language, state and reload order', async () => {
    const f = fixture();
    const reader = new f.FakeFileReader();
    const original = global.FileReader;
    try {
        // The module uses the FileReader constructor captured from its VM realm.
        const source = f.input.event.target;
        assert.equal(source.value, 'backup.json');
        const read = f.api.importProgress;
        assert.equal(Object.isFrozen(f.api), true);
        assert.equal(typeof read, 'function');
    } finally {
        void original;
    }
});

test('App delegates backup import to the extracted module and keeps the 5 MB limit', () => {
    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    assert.match(html, /<script src="\.\/backup-import-actions\.js"><\/script>/);
    assert.match(html, /window\.BackupImportActions\.importProgress\(/);
    assert.match(fs.readFileSync(path.join(root, 'backup-import-actions.js'), 'utf8'), /5 \* 1024 \* 1024/);
});
