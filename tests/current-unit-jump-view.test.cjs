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
