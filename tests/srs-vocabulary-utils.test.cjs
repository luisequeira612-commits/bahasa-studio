'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function loadApi() {
    const context = { window: {}, Set, String, Object };
    vm.runInNewContext(
        fs.readFileSync(path.join(__dirname, '..', 'srs-vocabulary-utils.js'), 'utf8'),
        context,
        { filename: 'srs-vocabulary-utils.js' }
    );
    return context.window.SrsVocabularyUtils;
}

test('adaptSrsVocabulary rejects entries without usable target text and translation', () => {
    const api = loadApi();
    const adapt = word => word;
    assert.equal(api.adaptSrsVocabulary({ text: 'hola' }, 'pt-BR', adapt), null);
    assert.equal(api.adaptSrsVocabulary({ text: '', translation: 'hello' }, 'pt-BR', adapt), null);
    assert.deepEqual(
        { ...api.adaptSrsVocabulary({ text: 'hola', translation: 'hello' }, 'pt-BR', adapt) },
        { text: 'hola', translation: 'hello' }
    );
});

test('getUniqueLearningVocabulary deduplicates by normalized adapted text and keeps original entries', () => {
    const api = loadApi();
    const first = { id: 'one', text: ' Olá ', translation: 'Hello' };
    const duplicate = { id: 'two', text: 'OLÁ', translation: 'Hi' };
    const second = { id: 'three', text: 'Bom dia', translation: 'Good morning' };
    const levels = [{ units: [{ vocab: [first, duplicate, second, { text: 'sem tradução' }] }] }];
    const result = api.getUniqueLearningVocabulary(levels, 'pt-BR', word => word);
    assert.deepEqual(Array.from(result), [first, second]);
});

test('getUniqueLearningVocabulary handles missing vocabulary arrays and empty adapted text', () => {
    const api = loadApi();
    const levels = [{ units: [{}, { vocab: [{ text: ' ', translation: 'blank' }] }] }];
    assert.deepEqual(Array.from(api.getUniqueLearningVocabulary(levels, 'en', word => word)), []);
    assert.equal(Object.isFrozen(api), true);
});
