'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

const source = fs.readFileSync(path.join(__dirname, '..', 'course-route-view.js'), 'utf8');

function setup({ levels = [], containerPresent = true } = {}) {
    const container = containerPresent ? {
        html: '',
        replaceChildrenCalled: false,
        replaceChildren() { this.replaceChildrenCalled = true; },
        set innerHTML(value) { this.html = value; },
        get innerHTML() { return this.html; }
    } : null;
    const document = {
        getElementById(id) {
            return id === 'courseContainer' ? container : null;
        }
    };
    const window = {};
    const context = {
        window,
        document,
        CourseData: { levels },
        A2_RELEASE_ENABLED: false,
        getCurrentLearningLevelId: () => 'A1',
        LanguageManager: {
            getActiveLanguage: () => 'de',
            getLanguage: () => ({ flag: '🇩🇪', name: 'Deutsch' })
        }
    };
    vm.runInNewContext(source, context);
    let populated = 0;
    const app = {
        selectedLearningLevel: 'A1',
        getVisibleLearningUnits(level) { return level.units; },
        populateEmergencyUnitSelect() { populated += 1; },
        updateJumpToCurrentVisibility() {}
    };
    return { app, container, render: window.renderCourseRouteView, getPopulated: () => populated };
}

test('course route renders the empty state when the selected level is missing', () => {
    const state = setup();
    state.render.call(state.app);

    assert.equal(state.container.replaceChildrenCalled, true);
    assert.match(state.container.innerHTML, /Próximamente/);
    assert.match(state.container.innerHTML, /todavía no tiene unidades disponibles/);
    assert.equal(state.getPopulated(), 1);
});

test('course route renders the empty state when a level has no units', () => {
    const state = setup({ levels: [{ id: 'A1', units: [] }] });
    state.render.call(state.app);

    assert.match(state.container.innerHTML, /Próximamente/);
    assert.equal(state.getPopulated(), 1);
});

test('course route safely exits when the course container is absent', () => {
    const state = setup({ levels: [{ id: 'A1', units: [] }], containerPresent: false });
    assert.doesNotThrow(() => state.render.call(state.app));
    assert.equal(state.getPopulated(), 0);
});
