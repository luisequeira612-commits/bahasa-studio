'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function fixture({ active = 'en', activeExists = true, reject = false } = {}) {
    const calls = [];
    const status = { textContent: '' };
    const trigger = { id: 'studyLanguageTrigger' };
    const view = input => calls.push(['view', input]);
    const deps = {
        getLanguages: () => ['en','pt-BR'],
        getActiveLanguage: () => active,
        getLanguage: code => activeExists && code === active ? { code } : null,
        getLevels: () => [{ id: 'A1' }, { id: 'A2' }],
        getProgress: level => ({ total: 10, completed: 4, percent: 40 }),
        renderView: view,
        getTrigger: () => trigger,
        setReturnFocus: element => calls.push(['focus', element]),
        openSheet: id => calls.push(['open', id]),
        getStatusElement: () => status,
        setActiveLanguage: async code => { calls.push(['set', code]); if (reject) throw new Error('No disponible'); },
        reload: () => calls.push(['reload']),
        renderSelector: () => calls.push(['selector']),
        renderSheet: () => calls.push(['render-sheet'])
    };
    const app = { selectedLearningLevel: 'A2', learningSheetReturnFocus: null };
    return { calls, status, trigger, deps, app };
}
function load() {
    const window = {};
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'study-language-sheet-actions.js'), 'utf8'), { window });
    return window.StudyLanguageSheetActions;
}

test('renders active language and selected-level progress through the existing view', () => {
    const f = fixture();
    load().render(f.app, f.deps);
    const input = f.calls.find(call => call[0] === 'view')[1];
    assert.equal(input.active.code, 'en');
    assert.equal(input.level.id, 'A2');
    assert.equal(input.progress.percent, 40);
    assert.deepEqual(Array.from(input.languages), ['en','pt-BR']);
});
test('skips rendering when active language is unavailable', () => {
    const f = fixture({ activeExists: false });
    load().render(f.app, f.deps);
    assert.equal(f.calls.length, 0);
});
test('opens the language sheet and preserves the trigger for focus restoration', () => {
    const f = fixture();
    load().open({}, f.app, f.deps);
    assert.equal(f.app.learningSheetReturnFocus, f.trigger);
    assert.equal(f.calls.find(call => call[0] === 'focus')[1], f.trigger);
    assert.equal(f.calls.find(call => call[0] === 'open')[1], 'studyLanguageSheetOverlay');
});
test('does not reload when the requested language is already active', async () => {
    const f = fixture();
    await load().setLanguage('en', f.deps);
    assert.equal(f.status.textContent, 'Este idioma ya está activo.');
    assert.equal(f.calls.some(call => call[0] === 'reload'), false);
});
test('persists and reloads after changing language', async () => {
    const f = fixture();
    await load().setLanguage('pt-BR', f.deps);
    assert.equal(f.calls.some(call => call[0] === 'set' && call[1] === 'pt-BR'), true);
    assert.equal(f.status.textContent, 'Cambiando de idioma…');
    assert.equal(f.calls.some(call => call[0] === 'reload'), true);
});
test('shows errors and refreshes both language views after a failed change', async () => {
    const f = fixture({ reject: true });
    await load().setLanguage('pt-BR', f.deps);
    assert.equal(f.status.textContent, 'No disponible');
    assert.equal(f.calls.some(call => call[0] === 'selector'), true);
    assert.equal(f.calls.some(call => call[0] === 'render-sheet'), true);
});
test('exposes an immutable API', () => {
    assert.equal(Object.isFrozen(load()), true);
});

test('routes the rendered language selection through the full change workflow', async () => {
    const f = fixture();
    load().render(f.app, f.deps);
    const input = f.calls.find(call => call[0] === 'view')[1];
    await input.onSelect('pt-BR');
    assert.equal(f.calls.some(call => call[0] === 'set' && call[1] === 'pt-BR'), true);
    assert.equal(f.status.textContent, 'Cambiando de idioma…');
    assert.equal(f.calls.some(call => call[0] === 'reload'), true);
});
