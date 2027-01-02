'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function load() {
    const sandbox = { window: {}, Object };
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'storage-persistence-actions.js'), 'utf8'), sandbox);
    return sandbox.window.StoragePersistenceActions;
}

function fixture(present = true) {
    return { getElementById(id) { return present && id === 'storagePersistenceStatus' ? {} : null; } };
}

test('reports unsupported storage when the persistence API is unavailable', async () => {
    const states = [];
    await load().update(fixture(), undefined, { render(_document, state) { states.push(state); } });
    assert.deepEqual(states, ['unsupported']);
});

test('reports persisted and not-persisted states from the browser API', async () => {
    for (const [result, expected] of [[true, 'persisted'], [false, 'not-persisted']]) {
        const states = [];
        await load().update(fixture(), { async persisted() { return result; } }, {
            render(_document, state) { states.push(state); }
        });
        assert.deepEqual(states, [expected]);
    }
});

test('reports unknown when the browser persistence query rejects', async () => {
    const states = [];
    await load().update(fixture(), { async persisted() { throw new Error('unavailable'); } }, {
        render(_document, state) { states.push(state); }
    });
    assert.deepEqual(states, ['unknown']);
});

test('does not query storage or render when the status element is absent', async () => {
    let queried = false;
    let rendered = false;
    await load().update(fixture(false), { async persisted() { queried = true; return true; } }, {
        render() { rendered = true; }
    });
    assert.equal(queried, false);
    assert.equal(rendered, false);
});

test('exposes a frozen API and App retains its compatibility facade', () => {
    assert.equal(Object.isFrozen(load()), true);
    const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    assert.match(html, /updateStoragePersistenceStatus\(\)\s*\{\s*return window\.StoragePersistenceActions\.update\(document, navigator\.storage, window\.StoragePersistenceView\);/);
    assert.match(html, /<script src="\.\/storage-persistence-actions\.js"><\/script>/);
});
