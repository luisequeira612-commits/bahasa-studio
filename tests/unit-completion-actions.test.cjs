'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
function load() { const sandbox = { window: {}, Object }; vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'unit-completion-actions.js'), 'utf8'), sandbox); return sandbox.window.UnitCompletionActions; }
function fixture(overrides = {}) {
    const calls = [], completedUnits = overrides.completedUnits || [], levels = overrides.levels || [{ id: 'A1', units: [{ id: 'u1' }] }];
    const input = { unitId: 'u1', completedUnits, levels, selectedLevelId: 'A1', persist: async ids => calls.push(['persist', [...ids]]),
        findCourseUnit: id => ({ level: { id: id === 'u1' ? 'A1' : 'B2' } }), clearSkipId: (...args) => calls.push(['clear-skip', ...args]),
        addXp: amount => calls.push(['xp', amount]), isUnitUnlocked: () => true,
        getUnitProgressState: (_level, unit) => ({ completed: completedUnits.includes(unit.id) }), getCurrentLevelId: () => 'A2',
        setSelectedLevelId: id => calls.push(['select-level', id]), setRecentlyCompletedUnitId: id => calls.push(['recent', id]),
        renderCourseRoute: () => calls.push(['render']), ...overrides };
    return { calls, input, completedUnits };
}
test('completes a unit in order and preserves the 20 XP reward', async () => {
    const { calls, input, completedUnits } = fixture(); await load().complete(input);
    assert.deepEqual(completedUnits, ['u1']); assert.deepEqual(calls.map(call => call[0]), ['persist', 'clear-skip', 'xp', 'select-level', 'recent', 'render']);
    assert.deepEqual(calls[1], ['clear-skip', 'u1', 'A1']); assert.deepEqual(calls[2], ['xp', 20]); assert.deepEqual(calls[3], ['select-level', 'A2']);
});
test('does not repeat side effects for an already completed unit', async () => {
    const { calls, input, completedUnits } = fixture({ completedUnits: ['u1'] }); await load().complete(input);
    assert.deepEqual(completedUnits, ['u1']); assert.deepEqual(calls, []);
});
test('does not auto-switch B2 or a level with an unlocked incomplete unit', async () => {
    const b2 = fixture({ selectedLevelId: 'B2', levels: [{ id: 'B2', units: [{ id: 'u1' }] }] }); await load().complete(b2.input);
    assert.equal(b2.calls.some(call => call[0] === 'select-level'), false);
    const remaining = fixture({ levels: [{ id: 'A1', units: [{ id: 'u1' }, { id: 'u2' }] }], getUnitProgressState: () => ({ completed: false }) }); await load().complete(remaining.input);
    assert.equal(remaining.calls.some(call => call[0] === 'select-level'), false);
});
test('stops before rewards and rendering when persistence fails', async () => {
    const failure = new Error('storage unavailable'), { calls, input, completedUnits } = fixture({ persist: async () => { throw failure; } });
    await assert.rejects(load().complete(input), error => error === failure); assert.deepEqual(completedUnits, ['u1']); assert.deepEqual(calls, []);
});
test('public API is frozen and App delegates completion to the extracted module', () => {
    assert.equal(Object.isFrozen(load()), true); const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    assert.match(html, /window\.UnitCompletionActions\.complete\(/);
});
