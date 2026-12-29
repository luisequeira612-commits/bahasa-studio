'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function loadView(innerHeight = 800) {
    const window = { innerHeight, document: null };
    vm.runInNewContext(
        fs.readFileSync(path.join(__dirname, '..', 'current-unit-jump-view.js'), 'utf8'),
        { window }
    );
    return window.CurrentUnitJumpView;
}


function makeSelectDocument(previousValue = '') {
    const select = {
        _value: previousValue,
        options: [],
        get value() { return this._value; },
        set value(value) {
            this._value = this.options.some(option => option.value === value) ? value : '';
        },
        replaceChildren() {
            this.options = [];
            this._value = '';
        },
        appendChild(option) {
            this.options.push(option);
        }
    };
    const document = {
        getElementById(id) {
            return id === 'emergencyUnitSelect' ? select : null;
        },
        createElement(tag) {
            assert.equal(tag, 'option');
            return { value: '', textContent: '', disabled: false };
        }
    };
    return { document, select };
}

function makeDocument({ button = true, route = true, active = true, current = true, rect = { top: 900, bottom: 960 } } = {}) {
    const jumpButton = button ? { hidden: false } : null;
    const routeElement = route ? { classList: { contains: value => value === 'active' && active } } : null;
    const currentNode = current ? { getBoundingClientRect: () => rect } : null;
    return {
        jumpButton,
        getElementById(id) {
            if (id === 'jumpToCurrentUnitBtn') return jumpButton;
            if (id === 'view-route') return routeElement;
            return null;
        },
        querySelector(selector) {
            assert.equal(selector, '#courseContainer .learning-unit-node[data-path-state="current"]');
            return currentNode;
        }
    };
}

test('hides the jump button when its button, route, active route, or current node is unavailable', () => {
    const view = loadView();
    for (const options of [
        { button: false },
        { route: false },
        { active: false },
        { current: false }
    ]) {
        const doc = makeDocument(options);
        assert.doesNotThrow(() => view.updateVisibility(doc));
        if (doc.jumpButton) assert.equal(doc.jumpButton.hidden, true);
    }
    assert.doesNotThrow(() => view.updateVisibility(null));
});

test('shows the jump button only when the current node is not fully inside the viewport', () => {
    const view = loadView(800);
    const visible = makeDocument({ rect: { top: 100, bottom: 160 } });
    view.updateVisibility(visible);
    assert.equal(visible.jumpButton.hidden, true);

    for (const rect of [
        { top: -20, bottom: 40 },
        { top: 760, bottom: 820 },
        { top: 900, bottom: 960 }
    ]) {
        const outside = makeDocument({ rect });
        view.updateVisibility(outside);
        assert.equal(outside.jumpButton.hidden, false);
    }
});

test('App keeps its public method and delegates only visibility presentation', () => {
    const root = path.join(__dirname, '..');
    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    const moduleSource = fs.readFileSync(path.join(root, 'current-unit-jump-view.js'), 'utf8');
    assert.match(html, /<script src="\.\/current-unit-jump-view\.js"><\/script>/);
    assert.match(html, /updateJumpToCurrentVisibility\(\)\s*\{\s*return window\.CurrentUnitJumpView\.updateVisibility\(document\);\s*\}/);
    assert.match(html, /scrollToCurrentUnit\(smooth = true\)/);
    assert.doesNotMatch(moduleSource, /App\.|switchView|scrollTo|localStorage|innerHTML/);
});


test('populates emergency unit options, preserves the selection and keeps unreleased levels disabled', () => {
    const view = loadView();
    const levels = [
        { id: 'A1', units: [{ id: 'a1_u1', title: 'Saludos' }, { id: 'a1_u2', title: 'Presentaciones' }] },
        { id: 'A2', units: [{ id: 'a2_u1', title: 'Viajes' }] },
        { id: 'B2', units: Array.from({ length: 8 }, (_, index) => ({ id: 'b2_u' + (index + 1), title: 'Avanzado ' + (index + 1) })) }
    ];
    const { document, select } = makeSelectDocument('a1_u2');
    view.populateSelect(document, levels, false);
    assert.equal(select.options.length, 9, 'placeholder + two A1 + one A2 + first five B2 units');
    assert.equal(select.options[0].value, '');
    assert.equal(select.options[0].textContent, 'Selecciona una unidad');
    assert.equal(select.options[2].textContent, 'A1 · Unidad 2 — Presentaciones');
    assert.equal(select.options[3].disabled, true, 'A2 remains disabled before release');
    assert.equal(select.options[4].disabled, true, 'B2 remains disabled');
    assert.equal(select.options[8].value, 'b2_u5', 'only the first five B2 units are offered');
    assert.equal(select.value, 'a1_u2', 'an existing valid selection is preserved');
});

test('enables A2 only when released and safely handles a missing select', () => {
    const view = loadView();
    const levels = [{ id: 'A2', units: [{ id: 'a2_u1', title: 'Viajes' }] }];
    const { document, select } = makeSelectDocument('a2_u1');
    view.populateSelect(document, levels, true);
    assert.equal(select.options[1].disabled, false);
    assert.doesNotThrow(() => view.populateSelect({ getElementById: () => null, createElement: () => ({}) }, levels, true));
    assert.doesNotThrow(() => view.populateSelect(null, levels, true));
});

test('App delegates emergency unit select population to the shared view', () => {
    const root = path.join(__dirname, '..');
    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    assert.match(html, /populateEmergencyUnitSelect\(\)\s*\{\s*return window\.CurrentUnitJumpView\.populateSelect\(document, CourseData\.levels, A2_RELEASE_ENABLED\);/);
});
