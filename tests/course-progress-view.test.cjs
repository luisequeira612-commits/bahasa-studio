'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function load() {
    const sandbox = { window: {}, Object };
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'course-progress-view.js'), 'utf8'), sandbox);
    return sandbox.window.CourseProgressView;
}

function fixture() {
    const elements = new Map();
    function element() {
        const attributes = {};
        return {
            innerText: '', textContent: '', style: {}, attributes,
            parentElement: { setAttribute: (name, value) => { attributes[name] = value; } }
        };
    }
    for (const id of ['totalExpBadge', 'courseProgressFill', 'courseProgressText', 'a2CourseProgressFill', 'a2CourseProgressText']) {
        elements.set(id, element());
    }
    return { elements, document: { getElementById: id => elements.get(id) || null } };
}

test('renders XP and rounded A1/A2 progress without mutating course data', () => {
    const api = load();
    const f = fixture();
    const levels = [
        { id: 'A1', units: [{ id: 'a1-1' }, { id: 'a1-2' }, { id: 'a1-3' }] },
        { id: 'A2', units: [{ id: 'a2-1' }, { id: 'a2-2' }] }
    ];
    api.render(f.document, levels, ['a1-1', 'a1-2', 'a2-2'], 125);
    assert.equal(f.elements.get('totalExpBadge').innerText, '125 XP');
    assert.equal(f.elements.get('courseProgressFill').style.width, '67%');
    assert.equal(f.elements.get('courseProgressText').textContent, '67% · 2/3 unidades');
    assert.equal(f.elements.get('courseProgressFill').attributes['aria-valuenow'], '67');
    assert.equal(f.elements.get('a2CourseProgressFill').style.width, '50%');
    assert.equal(f.elements.get('a2CourseProgressText').textContent, '50% · 1/2 unidades');
    assert.equal(levels[0].units.length, 3);
});

test('missing levels and missing UI elements are safe and render zero progress when present', () => {
    const f = fixture();
    load().render(f.document, [], [], 0);
    assert.equal(f.elements.get('totalExpBadge').innerText, '0 XP');
    assert.equal(f.elements.get('courseProgressFill').style.width, '0%');
    assert.equal(f.elements.get('courseProgressText').textContent, '0% · 0/0 unidades');
    assert.doesNotThrow(() => load().render({ getElementById: () => null }, [], [], 0));
});

test('public API is frozen and App delegates updateUI rendering to the module', () => {
    assert.equal(Object.isFrozen(load()), true);
    const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    assert.match(html, /CourseProgressView\.render\(document, CourseData\.levels, this\.completedUnits, this\.xp\)/);
});
