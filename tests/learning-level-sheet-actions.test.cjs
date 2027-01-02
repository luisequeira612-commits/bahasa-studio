'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function fixture({ overlay = true, loading = [] } = {}) {
    const calls = [];
    const elements = {
        learningLevelLanguageLabel: { textContent: '', attrs: {}, setAttribute(name, value) { this.attrs[name] = value; } },
        learningLevelSheetOverlay: overlay ? {} : null,
        learningLevelTrigger: { id: 'learningLevelTrigger' },
        learningLevelSheetStatus: { textContent: 'stale' },
        learningLevelSheetContent: { id: 'learningLevelSheetContent' }
    };
    const document = { getElementById: id => elements[id] || null };
    const app = { selectedLearningLevel: 'A1', learningLevelLoads: new Set(loading), learningSheetReturnFocus: null };
    const dependencies = {
        studyLanguageLabel: 'Inglés',
        getLevels: () => [
            { id: 'A1', units: [{ id: 'u1' }], totalUnits: 10 },
            { id: 'A2', units: [{ id: 'u2' }] },
            { id: 'B1', units: [], totalUnits: 12 }
        ],
        getProgress: level => ({ total: 10, completed: 4, percent: 40 }),
        a2ReleaseEnabled: false,
        renderView: input => calls.push(['view', input]),
        getOverlay: () => elements.learningLevelSheetOverlay,
        getTrigger: () => elements.learningLevelTrigger,
        getStatus: () => elements.learningLevelSheetStatus,
        getContent: () => elements.learningLevelSheetContent,
        setReturnFocus: value => calls.push(['focus', value]),
        openSheet: id => calls.push(['open', id]),
        selectLevel: id => calls.push(['select', id])
    };
    return { calls, elements, document, app, dependencies };
}
function load() {
    const window = {};
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'learning-level-sheet-actions.js'), 'utf8'), { window });
    return window.LearningLevelSheetActions;
}

test('renders level progress, selection, release and loading states', () => {
    const f = fixture({ loading: ['B1'] });
    load().render(f.document, f.app, f.dependencies);
    const input = f.calls.find(call => call[0] === 'view')[1];
    assert.equal(input.levels[0].selected, true);
    assert.equal(input.levels[0].completed, 4);
    assert.equal(input.levels[1].disabled, true);
    assert.equal(input.levels[2].total, 12);
    assert.equal(input.levels[2].disabled, true);
    assert.equal(f.elements.learningLevelLanguageLabel.textContent, 'Inglés');
    assert.equal(f.elements.learningLevelLanguageLabel.attrs['aria-label'], 'Idioma: Inglés');
    input.onSelect('A2');
    assert.deepEqual(f.calls.find(call => call[0] === 'select'), ['select', 'A2']);
});
test('opens only when overlay exists and clears status only when no level is loading', () => {
    const f = fixture();
    assert.equal(load().open(f.document, f.app, f.dependencies), true);
    assert.equal(f.app.learningSheetReturnFocus, f.elements.learningLevelTrigger);
    assert.equal(f.elements.learningLevelSheetStatus.textContent, '');
    assert.equal(f.calls.find(call => call[0] === 'open')[1], 'learningLevelSheetOverlay');
    const missing = fixture({ overlay: false });
    assert.equal(load().open(missing.document, missing.app, missing.dependencies), false);
    assert.equal(missing.calls.length, 0);
});
test('preserves an in-progress status and exposes a frozen API', () => {
    const f = fixture({ loading: ['A1'] });
    load().open(f.document, f.app, f.dependencies);
    assert.equal(f.elements.learningLevelSheetStatus.textContent, 'stale');
    assert.equal(Object.isFrozen(load()), true);
});
