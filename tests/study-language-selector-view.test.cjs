'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const root = path.join(__dirname, '..');

function load() {
    const sandbox = { window: {}, Object };
    vm.runInNewContext(fs.readFileSync(path.join(root, 'study-language-selector-view.js'), 'utf8'), sandbox);
    return sandbox.window.StudyLanguageSelectorView;
}

test('renders the active language flag, name and accessible trigger labels', () => {
    const elements = new Map();
    for (const id of ['studyLanguageTrigger', 'studyLanguageFlag', 'studyLanguageName']) {
        elements.set(id, { textContent: '', attributes: {}, setAttribute(key, value) { this.attributes[key] = value; } });
    }
    const documentRef = { getElementById: id => elements.get(id) || null };
    load().render(documentRef, { flag: '🇫🇷', name: 'Francés' });
    assert.equal(elements.get('studyLanguageFlag').textContent, '🇫🇷');
    assert.equal(elements.get('studyLanguageName').textContent, 'Francés');
    assert.equal(elements.get('studyLanguageTrigger').attributes['aria-label'], 'Cambiar idioma de estudio. Francés actual');
    assert.equal(elements.get('studyLanguageTrigger').attributes.title, 'Cambiar idioma de estudio. Francés actual');
});

test('missing active language and missing elements are safe; API is frozen', () => {
    const api = load();
    assert.equal(Object.isFrozen(api), true);
    assert.doesNotThrow(() => api.render({ getElementById: () => null }, null));
    assert.doesNotThrow(() => api.render({ getElementById: () => null }, { flag: '🇮🇹', name: 'Italiano' }));
});

test('App delegates the selector rendering to the extracted module', () => {
    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    assert.match(html, /StudyLanguageSelectorView\.render\(document, LanguageManager\.getLanguage\(LanguageManager\.getActiveLanguage\(\)\)\)/);
    assert.match(html, /<script src="\.\/study-language-selector-view\.js"><\/script>/);
});
