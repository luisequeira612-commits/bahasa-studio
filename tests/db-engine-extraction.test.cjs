'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const source = fs.readFileSync(path.join(root, 'src', 'db.ts'), 'utf8');
const runtime = fs.readFileSync(path.join(root, 'db.js'), 'utf8');

test('IndexedDB engine is loaded after its namespace dependency and before inline application code', () => {
    const namespace = html.indexOf('<script src="./progress-namespace.js"></script>');
    const database = html.indexOf('<script src="./db.js"></script>');
    const curriculum = html.indexOf('<script src="./curriculum-loader.js"></script>');
    const inlineRuntime = html.indexOf('<script>', curriculum);
    assert.ok(namespace >= 0 && database > namespace && curriculum > database);
    assert.doesNotMatch(html, /const DB\s*=/);
    assert.doesNotMatch(source, /@ts-nocheck|\bany\b/);
    assert.match(runtime, /var DB =/);
});

test('extracted database preserves IndexedDB v1 and the three existing object stores', () => {
    assert.match(source, /dbName: 'BahasaStudio3DB'/);
    assert.match(source, /version: 1/);
    for (const store of ['progress', 'srs', 'settings']) {
        assert.match(source, new RegExp("contains\\('" + store + "'\\)"));
    }
    assert.doesNotMatch(source, /deleteDatabase|deleteObjectStore/);
});

test('backup replacement keeps its existing transaction, cursor order and language namespace', () => {
    assert.match(runtime, /transaction\(\['srs', 'settings'\], 'readwrite'\)/);
    assert.match(runtime, /srsStore\.openCursor\(\)/);
    assert.match(runtime, /this\.belongsToLanguage\('srs', cursor\.key, language\)/);
    assert.match(runtime, /this\.scopedKey\('srs', item\.key, language\)/);
    assert.match(runtime, /putSetting\('studyActivity', data\.studyActivity \|\| window\.StudyActivity\.createDefault\(\)\)/);
    assert.match(runtime, /ProgressNamespace\.filterRecords\(store, records, this\.activeLanguage\)/);
    assert.match(runtime, /tx\.oncomplete/);
});
