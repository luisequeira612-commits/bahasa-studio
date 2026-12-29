'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function loadHelper() {
    const sandbox = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'guided-writing-checklist.js'), 'utf8'), sandbox);
    return sandbox.window.GuidedWritingChecklist;
}

test('guided writing helper selects exact unit and prompt without rewriting curricular data', () => {
    const { getGuidedWritingChecklist } = loadHelper();
    const checklist = ['Criterio existente'];
    const data = { 'a1_u1|Prompt existente': checklist };
    assert.equal(getGuidedWritingChecklist(data, { prompt: 'Prompt existente' }, { id: 'a1_u1' }), checklist);
});

test('guided writing helper returns the established Spanish fallback for unknown prompts', () => {
    const { getGuidedWritingChecklist } = loadHelper();
    assert.deepEqual(
        Array.from(getGuidedWritingChecklist({}, { prompt: 'Sin ficha' }, { id: 'a1_u2' })),
        [
            '¿Respondí a la situación que plantea la consigna?',
            '¿Incluí el vocabulario o la estructura que sugiere la pista?',
            '¿Revisé el orden de las palabras y la escritura?'
        ]
    );
    assert.equal(getGuidedWritingChecklist({}, null, null).length, 3);
});

test('guided writing helper exposes a frozen API', () => {
    assert.equal(Object.isFrozen(loadHelper()), true);
});
