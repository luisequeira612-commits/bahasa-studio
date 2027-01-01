'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
function load() { const window = {}; vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'learning-level-selection.js'), 'utf8'), { window, Map, Object, Array, Error }); return window.LearningLevelSelection; }
function fixture(overrides = {}) {
    const calls = [], levels = [{ id: 'A1', units: [{ id: 'a1' }] }, { id: 'B1', totalUnits: 24 }], loads = new Map();
    let requestId = 0, selected = 'A1'; const status = { textContent: '' };
    const input = { levels, levelId: 'B1', a2ReleaseEnabled: true, loads, getRequestId: () => requestId, setRequestId: value => { requestId = value; },
        getActiveLanguage: () => 'pt-BR', loadCurriculum: async () => ({ id: 'B1', units: [{ id: 'b1' }] }),
        setLoadedLevel: (index, curriculum) => { levels[index] = curriculum; calls.push('loaded'); }, getStatusElement: () => status,
        renderSheet: () => calls.push('sheet'), setSelectedLevel: id => { selected = id; calls.push('selected'); },
        closeSheet: () => calls.push('close'), renderRoute: () => calls.push('route'), scrollToCurrentUnit: () => calls.push('scroll'), ...overrides };
    return { input, calls, status, levels, loads, get selected() { return selected; }, get requestId() { return requestId; } };
}
test('loads an unloaded level before selecting and refreshing the route', async () => {
    const f = fixture(); assert.equal(await load().select(f.input), true);
    assert.deepEqual(f.calls, ['sheet', 'loaded', 'selected', 'close', 'route', 'scroll']);
    assert.equal(f.selected, 'B1'); assert.equal(f.status.textContent, ''); assert.equal(f.levels[1].units.length, 1);
});
test('rejects unavailable levels and unreleased A2 without side effects', async () => {
    const missing = fixture({ levelId: 'B9' }); assert.equal(await load().select(missing.input), false); assert.deepEqual(missing.calls, []);
    const a2 = fixture({ levelId: 'A2', a2ReleaseEnabled: false }); assert.equal(await load().select(a2.input), false); assert.deepEqual(a2.calls, []);
});
test('immediate selection invalidates an older pending request', async () => {
    let resolveLoad; const f = fixture({ loadCurriculum: () => new Promise(resolve => { resolveLoad = resolve; }) });
    const pending = load().select(f.input); assert.equal(f.requestId, 1);
    const immediate = fixture({ levelId: 'A1' }); immediate.input.getRequestId = f.input.getRequestId; immediate.input.setRequestId = f.input.setRequestId;
    assert.equal(await load().select(immediate.input), true); assert.equal(f.requestId, 2);
    resolveLoad({ id: 'B1', units: [{ id: 'b1' }] }); assert.equal(await pending, false);
    assert.equal(f.calls.includes('selected'), false);
});
test('reports load failures and allows a later retry', async () => {
    const f = fixture({ loadCurriculum: async () => { throw new Error('offline'); } });
    assert.equal(await load().select(f.input), false); assert.equal(f.status.textContent, 'offline Puedes intentarlo de nuevo.');
    assert.deepEqual(f.calls, ['sheet', 'sheet']); assert.equal(f.loads.size, 0);
});
test('reuses an existing in-flight curriculum request', async () => {
    let resolveLoad, count = 0; const pending = new Promise(resolve => { resolveLoad = resolve; });
    const f = fixture({ loadCurriculum: () => { count++; return pending; } }); f.loads.set('B1', pending);
    const first = load().select(f.input); const second = load().select(f.input);
    resolveLoad({ id: 'B1', units: [{ id: 'b1' }] });
    assert.equal(await first, false); assert.equal(await second, true); assert.equal(count, 0);
});
test('public API is frozen and App delegates selection to the extracted module', () => {
    assert.equal(Object.isFrozen(load()), true); const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    assert.match(html, /window\.LearningLevelSelection\.select\(/);
});
