'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function fixture({ unlocked = true, completed = false, assessment = false } = {}) {
    const calls = [];
    const closeButton = { focused: false, focus() { this.focused = true; } };
    const reviewButton = { dataset: { lessonIndex: '1' }, handler: null, addEventListener(name, handler) { this.handler = handler; } };
    const content = {
        innerHTML: '',
        querySelectorAll(selector) {
            if (selector === '.unit-sheet-review-option') return [reviewButton];
            if (selector === '.eyebrow, .unit-sheet-description') return [{ style: {} }];
            return [];
        },
        querySelector() { return { style: {} }; }
    };
    const sheet = { style: {} };
    const overlay = {
        hidden: true,
        classList: { removed: [], remove(name) { this.removed.push(name); } },
        querySelector: () => closeButton
    };
    const body = { classList: { added: [], add(name) { this.added.push(name); }, remove() {} } };
    const trigger = { isConnected: true };
    const document = {
        getElementById(id) { return ({ unitSheetContent: content, unitBottomSheet: sheet, unitSheetOverlay: overlay })[id] || null; },
        activeElement: trigger,
        body
    };
    const level = { title: 'A1' };
    const unit = { id: 'u1', title: 'Casa', desc: '<desc>', grammar: '<grammar>' };
    const progress = {
        lessons: [{ index: 0, title: 'One' }, { index: 1, title: 'Two' }],
        completedLessonCount: completed ? 2 : 1,
        allLessonsComplete: assessment,
        requiresAssessment: assessment,
        completed
    };
    const dependencies = {
        findCourseUnit: id => id === 'u1' ? { level, unit } : null,
        isUnitUnlocked: () => unlocked,
        getUnitProgress: () => progress,
        unitLessonProgressKey: (id, index) => id + ':' + index,
        getUnlockMessage: () => 'Locked',
        showNotice: message => calls.push(['notice', message]),
        escapeHtml: value => String(value).replace(/</g, '&lt;').replace(/>/g, '&gt;'),
        closeSheet: () => calls.push(['close']),
        startAssessment: id => calls.push(['assessment', id]),
        startLesson: (id, index) => calls.push(['lesson', id, index])
    };
    const app = { completedLessons: ['u1:0'], unitSheetReturnFocus: null };
    return { calls, closeButton, reviewButton, content, sheet, overlay, body, trigger, document, progress, dependencies, app };
}
function load() {
    const window = {};
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'unit-sheet-actions.js'), 'utf8'), { window });
    return window.UnitSheetActions;
}

test('opens an unlocked unit sheet with progress, escaped content, styles and focus restoration', () => {
    const f = fixture();
    load().open(f.document, f.app, 'u1', f.trigger, f.dependencies);
    assert.match(f.content.innerHTML, /Casa/);
    assert.match(f.content.innerHTML, /&lt;desc&gt;/);
    assert.match(f.content.innerHTML, /Empezar lección 2/);
    assert.match(f.content.innerHTML, /aria-valuenow="1"/);
    assert.equal(f.app.unitSheetReturnFocus, f.trigger);
    assert.equal(f.overlay.hidden, false);
    assert.equal(f.body.classList.added.includes('unit-sheet-open'), true);
    assert.equal(f.closeButton.focused, true);
    assert.equal(f.sheet.style.backgroundColor, '#ffffff');
});
test('blocks locked units and reports the unlock reason', () => {
    const f = fixture({ unlocked: false });
    load().open(f.document, f.app, 'u1', f.trigger, f.dependencies);
    assert.deepEqual(f.calls, [['notice', 'Locked']]);
    assert.equal(f.content.innerHTML, '');
});
test('routes the primary action to assessment when all lessons are complete but assessment is pending', () => {
    const f = fixture({ assessment: true });
    load().start(f.app, 'u1', f.dependencies);
    assert.deepEqual(f.calls, [['close'], ['assessment', 'u1']]);
});
test('starts the next unfinished lesson when no assessment is pending', () => {
    const f = fixture();
    load().start(f.app, 'u1', f.dependencies);
    assert.deepEqual(f.calls, [['close'], ['lesson', 'u1', 1]]);
});
test('validates completed-unit review lesson selection before closing', () => {
    const f = fixture({ completed: true });
    const api = load();
    api.startLesson(f.app, 'u1', 1, f.dependencies);
    assert.deepEqual(f.calls, [['close'], ['lesson', 'u1', 1]]);
    f.calls.length = 0;
    api.startLesson(f.app, 'u1', -1, f.dependencies);
    assert.equal(f.calls.length, 0);
});
test('review buttons invoke the validated lesson action', () => {
    const f = fixture({ completed: true });
    load().open(f.document, f.app, 'u1', f.trigger, f.dependencies);
    f.reviewButton.handler();
    assert.deepEqual(f.calls, [['close'], ['lesson', 'u1', 1]]);
});
test('exposes an immutable API', () => {
    assert.equal(Object.isFrozen(load()), true);
});
