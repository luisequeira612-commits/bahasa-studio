'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function load() {
    const sandbox = { window: {}, Object };
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'app-navigation-actions.js'), 'utf8'), sandbox);
    return sandbox.window.AppNavigationActions;
}

function fixture(viewIds, navGroups) {
    const makeElement = (dataset = {}) => ({
        dataset, classes: new Set(), attributes: {},
        classList: {
            add(name) { this.owner.classes.add(name); },
            remove(name) { this.owner.classes.delete(name); },
            toggle(name, force) {
                const enabled = force === undefined ? !this.owner.classes.has(name) : force;
                if (enabled) this.owner.classes.add(name); else this.owner.classes.delete(name);
                return enabled;
            },
            owner: null
        },
        setAttribute(name, value) { this.attributes[name] = value; },
        removeAttribute(name) { delete this.attributes[name]; }
    });
    const views = new Map(viewIds.map(id => ['view-' + id, makeElement()]));
    const nav = navGroups.map(group => makeElement({ navGroup: group }));
    const body = makeElement();
    const documentRef = {
        body,
        getElementById(id) { return views.get(id) || null; },
        querySelectorAll(selector) { return selector === '.app-view' ? [...views.values()] : selector === '.nav-btn' ? nav : []; }
    };
    for (const element of [...views.values(), ...nav, body]) element.classList.owner = element;
    return { documentRef, views, nav, body };
}

function callbacks(calls) {
    return {
        syncNavigationPills() { calls.push('pills'); },
        updateSrsView() { calls.push('srs'); },
        renderCourseRoute() { calls.push('route'); },
        scrollToCurrentUnit(smooth) { calls.push('scroll:' + smooth); }
    };
}

test('switches views and marks the matching navigation group', () => {
    const api = load();
    const { documentRef, views, nav, body } = fixture(['route', 'lesson'], ['learn', 'review']);
    const calls = [];
    api.switchView(documentRef, 'lesson', callbacks(calls));
    assert.equal(views.get('view-lesson').classes.has('active'), true);
    assert.equal(views.get('view-route').classes.has('active'), false);
    assert.equal(body.classes.has('lesson-active'), true);
    assert.equal(nav[0].attributes['aria-current'], 'page');
    assert.equal(nav[1].attributes['aria-current'], undefined);
    assert.deepEqual(calls, ['pills']);
});

test('route view refreshes SRS, renders the course route and scrolls to current unit', () => {
    const { documentRef } = fixture(['route'], ['learn']);
    const calls = [];
    load().switchView(documentRef, 'route', callbacks(calls));
    assert.deepEqual(calls, ['pills', 'srs', 'route', 'scroll:true']);
});

test('profile and SRS refresh their dashboard; missing view is a no-op', () => {
    const { documentRef } = fixture(['profile', 'srs'], ['profile', 'review']);
    const profileCalls = [];
    load().switchView(documentRef, 'profile', callbacks(profileCalls));
    assert.deepEqual(profileCalls, ['pills', 'srs']);
    const missingCalls = [];
    load().switchView(documentRef, 'missing', callbacks(missingCalls));
    assert.deepEqual(missingCalls, []);
});

test('navigation action API is frozen and App retains its compatibility facade', () => {
    assert.equal(Object.isFrozen(load()), true);
    const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    assert.match(html, /switchView\(viewId, btn\)\s*\{\s*return window\.AppNavigationActions\.switchView\(document, viewId, \{/);
    assert.match(html, /<script src="\.\/app-navigation-actions\.js"><\/script>/);
});
