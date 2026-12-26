'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

class FakeElement {
    constructor(tagName = 'div') {
        this.tagName = tagName;
        this.children = [];
        this.attributes = {};
        this.events = {};
        this.style = {};
        this.textContent = '';
        this.hidden = false;
        this.className = '';
    }
    setAttribute(name, value) { this.attributes[name] = String(value); }
    append(...nodes) { this.children.push(...nodes); }
    appendChild(node) { this.children.push(node); return node; }
    replaceChildren(...nodes) { this.children = [...nodes]; }
    addEventListener(name, callback) { this.events[name] = callback; }
}

function loadModule() {
    const ids = [
        'studyLanguageCurrentFlag', 'studyLanguageCurrentName', 'studyLanguageCurrentProgress',
        'studyLanguageCurrentProgressBar', 'studyLanguageAvailableSection',
        'studyLanguageAvailableList', 'studyLanguageUpcomingList', 'studyLanguageSheetStatus'
    ];
    const elements = Object.fromEntries(ids.map(id => [id, new FakeElement()]));
    const document = {
        getElementById: id => elements[id] || null,
        createElement: tagName => new FakeElement(tagName)
    };
    const window = {};
    vm.runInNewContext(
        fs.readFileSync(path.join(__dirname, '..', 'study-language-sheet.js'), 'utf8'),
        { window, document }
    );
    return { render: window.renderStudyLanguageSheetView, elements };
}

test('renders current, available and upcoming languages without changing selection state', () => {
    const { render, elements } = loadModule();
    const selected = [];
    const languages = [
        { code: 'id', name: 'Indonesio', flag: '🇮🇩', available: true },
        { code: 'pt-BR', name: 'Portugués brasileño', flag: '🇧🇷', available: true },
        { code: 'de', name: 'Alemán', flag: '🇩🇪', available: false }
    ];

    assert.equal(render({
        languages,
        active: languages[0],
        level: { id: 'B1' },
        progress: { total: 30, completed: 12, percent: 40 },
        onSelect: code => selected.push(code)
    }), true);

    assert.equal(elements.studyLanguageCurrentFlag.textContent, '🇮🇩');
    assert.equal(elements.studyLanguageCurrentName.textContent, 'Indonesio');
    assert.equal(elements.studyLanguageCurrentProgress.textContent, 'B1 · 40% completado · 12/30 unidades');
    assert.equal(elements.studyLanguageCurrentProgressBar.style.width, '40%');
    assert.equal(elements.studyLanguageAvailableSection.hidden, false);
    assert.equal(elements.studyLanguageAvailableList.children.length, 2);
    assert.equal(elements.studyLanguageUpcomingList.children.length, 1);

    const [current, other] = elements.studyLanguageAvailableList.children;
    assert.equal(current.tagName, 'button');
    assert.equal(current.attributes['aria-current'], 'true');
    assert.equal(current.attributes['aria-label'], 'Indonesio, idioma actual');
    assert.equal(other.attributes['aria-current'], 'false');
    assert.equal(other.attributes['aria-label'], 'Portugués brasileño, seleccionar idioma');
    other.events.click();
    assert.deepEqual(selected, ['pt-BR']);

    const upcoming = elements.studyLanguageUpcomingList.children[0];
    assert.equal(upcoming.attributes['aria-disabled'], 'true');
    assert.equal(upcoming.children[1].textContent, 'Pronto');
    assert.equal(elements.studyLanguageSheetStatus.textContent, '');
});

test('hides the available section when fewer than two languages are selectable', () => {
    const { render, elements } = loadModule();
    const language = { code: 'id', name: 'Indonesio', flag: '🇮🇩', available: true };
    assert.equal(render({
        languages: [language],
        active: language,
        level: null,
        progress: { total: 0, completed: 0, percent: 0 }
    }), true);
    assert.equal(elements.studyLanguageAvailableSection.hidden, true);
    assert.equal(elements.studyLanguageAvailableList.children.length, 1);
    assert.equal(elements.studyLanguageCurrentProgress.textContent, '— · 0% completado · 0/0 unidades');
});

test('does not mutate the sheet when required data or list containers are missing', () => {
    const { render } = loadModule();
    assert.equal(render({ languages: [], active: null }), false);
});


test('skips malformed language entries while preserving valid available and upcoming choices', () => {
    const { render, elements } = loadModule();
    const available = { code: 'id', name: 'Indonesio', flag: '🇮🇩', available: true };
    const upcoming = { code: 'de', name: 'Alemán', flag: '🇩🇪', available: false };

    assert.doesNotThrow(() => render({
        languages: [null, undefined, false, 'invalid', {}, available, upcoming],
        active: available,
        level: null,
        progress: { total: 0, completed: 0, percent: 0 }
    }));
    assert.equal(elements.studyLanguageAvailableList.children.length, 1);
    assert.equal(elements.studyLanguageAvailableList.children[0].children[1].textContent, 'Actual');
    assert.equal(elements.studyLanguageUpcomingList.children.length, 1);
    assert.equal(elements.studyLanguageUpcomingList.children[0].children[1].textContent, 'Pronto');
});


test('normalizes malformed progress values and clamps visual progress to valid bounds', () => {
    const { render, elements } = loadModule();
    const active = { code: 'id', name: 'Indonesio', flag: '🇮🇩', available: true };
    assert.equal(render({
        languages: [active],
        active,
        level: { id: 'A1' },
        progress: { total: 4, completed: 9, percent: 140 }
    }), true);
    assert.equal(elements.studyLanguageCurrentProgress.textContent, 'A1 · 100% completado · 4/4 unidades');
    assert.equal(elements.studyLanguageCurrentProgressBar.style.width, '100%');

    assert.equal(render({
        languages: [active],
        active,
        level: { id: 'A1' },
        progress: { total: -1, completed: '3', percent: NaN }
    }), true);
    assert.equal(elements.studyLanguageCurrentProgress.textContent, 'A1 · 0% completado · 0/0 unidades');
    assert.equal(elements.studyLanguageCurrentProgressBar.style.width, '0%');
});
