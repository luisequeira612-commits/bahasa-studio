'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const root = path.join(__dirname, '..');

function load() {
    const window = {};
    vm.runInNewContext(fs.readFileSync(path.join(root, 'unit-jump-actions.js'), 'utf8'), { window, Object });
    return window.UnitJumpActions;
}

function fixture(overrides = {}) {
    const calls = [];
    const unit = { id: 'a1_u3', title: 'En el restaurante' };
    const level = { id: 'A1' };
    const input = {
        unitId: unit.id,
        findCourseUnit: id => { calls.push(['find', id]); return { level, unit }; },
        a2ReleaseEnabled: false,
        showNotice: message => calls.push(['notice', message]),
        confirm: message => { calls.push(['confirm', message]); return true; },
        saveSkipId: id => calls.push(['save', id]),
        setSelectedLevel: id => calls.push(['level', id]),
        switchToRoute: () => calls.push(['route']),
        renderCourseRoute: () => calls.push(['render']),
        findReturnTrigger: id => { calls.push(['trigger', id]); return 'node'; },
        openUnitSheet: (id, trigger) => calls.push(['open', id, trigger]),
        ...overrides
    };
    return { actions: load(), calls, input, unit, level };
}

test('valid jump confirms, persists local skip, navigates and opens the selected unit', () => {
    const f = fixture();
    f.actions.confirmUnitJump(f.input);
    assert.deepEqual(f.calls.map(call => call[0]), ['find', 'confirm', 'save', 'level', 'route', 'render', 'trigger', 'open']);
    assert.equal(f.calls[2][1], 'a1_u3');
    assert.equal(f.calls[7][2], 'node');
    assert.match(f.calls[1][1], /no marca la unidad como completada ni aprobada/);
});

test('missing selection, B2 and unreleased A2 are blocked with their existing notices', () => {
    for (const [overrides, expected] of [
        [{ unitId: null }, 'Selecciona una unidad primero.'],
        [{ unitId: 'a1_u3', findCourseUnit: () => ({ level: { id: 'B2' }, unit: { id: 'b2_u1', title: 'B2' } }) }, 'No se puede saltar a las unidades de B2 desde este selector.'],
        [{ unitId: 'a1_u3', findCourseUnit: () => ({ level: { id: 'A2' }, unit: { id: 'a2_u1', title: 'A2' } }), a2ReleaseEnabled: false }, 'Este nivel todavía no está abierto.']
    ]) {
        const f = fixture(overrides);
        f.actions.confirmUnitJump(f.input);
        const expectedCalls = overrides.unitId === null ? ['notice'] : ['find', 'notice'];
        assert.deepEqual(f.calls.map(call => call[0]), expectedCalls);
        assert.equal(f.calls.at(-1)[1], expected);
    }
});

test('cancelled confirmation does not persist a skip or navigate', () => {
    const f = fixture({ confirm: () => false });
    f.actions.confirmUnitJump(f.input);
    assert.equal(f.calls.some(call => call[0] === 'save' || call[0] === 'route'), false);
});

test('storage failures show the existing notice and do not navigate', () => {
    const f = fixture({ saveSkipId: () => { throw new Error('storage unavailable'); } });
    f.actions.confirmUnitJump(f.input);
    assert.equal(f.calls.at(-1)[0], 'notice');
    assert.equal(f.calls.at(-1)[1], 'No se pudo guardar el salto en este dispositivo.');
    assert.equal(f.calls.some(call => call[0] === 'route'), false);
});

test('public API is frozen and App delegates the emergency unit jump', () => {
    const actions = load();
    assert.equal(Object.isFrozen(actions), true);
    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    assert.match(html, /<script src="\.\/unit-jump-actions\.js"><\/script>/);
    assert.match(html, /window\.UnitJumpActions\.confirmUnitJump\(/);
    assert.match(html, /bahasaStudioUnitSkipId/);
});
