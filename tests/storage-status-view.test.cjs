'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function loadView() {
    const window = {};
    vm.runInNewContext(
        fs.readFileSync(path.join(__dirname, '..', 'storage-status-view.js'), 'utf8'),
        { window }
    );
    return window.StorageStatusView;
}

test('renders singular and plural local lesson counts with the existing explanatory title', () => {
    const view = loadView();
    for (const [count, expected] of [
        [0, '0 lecciones guardadas'],
        [1, '1 lección guardada'],
        [2, '2 lecciones guardadas']
    ]) {
        const element = { textContent: '', title: '' };
        view.render(element, count);
        assert.equal(element.textContent, expected);
        assert.equal(element.title,
            'Lecciones generadas guardadas en este dispositivo; no indica el estado de la conexión.');
    }
});

test('does nothing when the status element is absent', () => {
    const view = loadView();
    assert.doesNotThrow(() => view.render(null, 4));
});
