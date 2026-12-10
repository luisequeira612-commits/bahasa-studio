'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '..', 'storage-status-view.js'), 'utf8');
function loadView() { const sandbox = {}; vm.runInNewContext(source, sandbox); return sandbox.StorageStatusView; }
function host() { return { textContent: '', title: '' }; }
test('storage status renders the singular label for one local lesson', () => {
    const local = host();
    assert.equal(loadView().render({ getElementById: id => id === 'localLessonsStatus' ? local : null }, 1), true);
    assert.equal(local.textContent, '1 lección guardada');
    assert.equal(local.title, 'Lecciones generadas guardadas en este dispositivo; no indica el estado de la conexión.');
});
test('storage status renders plural labels for zero and multiple lessons', () => {
    const view = loadView(), local = host(), doc = { getElementById: () => local };
    view.render(doc, 0); assert.equal(local.textContent, '0 lecciones guardadas');
    view.render(doc, 3); assert.equal(local.textContent, '3 lecciones guardadas');
});
test('storage status safely handles a missing host', () => {
    assert.equal(loadView().render({ getElementById: () => null }, 2), false);
});
test('App retains its wrapper and delegates the local lesson count', () => {
    const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    assert.match(html, /<script src="\.\/storage-status-view\.js"><\/script>/);
    assert.match(html, /updateStorageStatus\(\)\s*\{\s*return window\.StorageStatusView\.render\(document, CustomLessons\.units\.length\);\s*\}/);
});
