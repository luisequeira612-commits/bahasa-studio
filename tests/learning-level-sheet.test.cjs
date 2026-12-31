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
        this.className = '';
        this.disabled = false;
    }
    setAttribute(name, value) { this.attributes[name] = String(value); }
    append(...nodes) { this.children.push(...nodes); }
    appendChild(node) { this.children.push(node); return node; }
    replaceChildren(...nodes) { this.children = [...nodes]; }
    addEventListener(name, callback) { this.events[name] = callback; }
}

function loadModule() {
    const content = new FakeElement();
    const document = { createElement: tag => new FakeElement(tag) };
    const window = {};
    vm.runInNewContext(
        fs.readFileSync(path.join(__dirname, '..', 'learning-level-sheet.js'), 'utf8'),
        { window, document }
    );
    return { render: window.renderLearningLevelSheetView, content };
}

test('renders all levels with progress, selected state and accessible button semantics', () => {
    const { render, content } = loadModule();
    const selected = [];
    assert.equal(render({
        content,
        levels: [
            { id: 'A1', completed: 8, total: 24, selected: true },
            { id: 'A2', completed: 0, total: 40, selected: false },
            { id: 'B1', completed: 3, total: 36, selected: false },
            { id: 'B2', completed: 0, total: 40, selected: false }
        ],
        onSelect: id => selected.push(id)
    }), true);
    assert.equal(content.children.length, 4);
    const [a1, a2] = content.children;
    assert.equal(a1.tagName, 'button');
    assert.equal(a1.type, 'button');
    assert.equal(a1.className, 'learning-level-sheet-row selected');
    assert.equal(a1.attributes['aria-current'], 'true');
    assert.equal(a1.children[0].children[0].textContent, 'A1');
    assert.equal(a1.children[0].children[1].textContent, '8 de 24 unidades');
    assert.equal(a1.children[1].textContent, '✓');
    assert.equal(a2.attributes['aria-current'], 'false');
    a2.events.click();
    assert.deepEqual(selected, ['A2']);
});

test('keeps unreleased levels disabled and prevents their selection callback', () => {
    const { render, content } = loadModule();
    const selected = [];
    render({
        content,
        levels: [{ id: 'A2', completed: 0, total: 40, selected: false, disabled: true }],
        onSelect: id => selected.push(id)
    });
    assert.equal(content.children[0].disabled, true);
    content.children[0].events.click();
    assert.deepEqual(selected, []);
});

test('handles singular unit counts and missing containers without throwing', () => {
    const { render, content } = loadModule();
    render({ content, levels: [{ id: 'B1', completed: 1, total: 1, selected: true }] });
    assert.equal(content.children[0].children[0].children[1].textContent, '1 de 1 unidad');
    assert.equal(render({ content: null, levels: [] }), false);
    assert.equal(render({ content, levels: null }), false);
});


test('App loads an unloaded level before changing the selected route and ignores stale requests', () => {
    const indexSource = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    const selectionStart = indexSource.indexOf('async selectLearningLevel(levelId)');
    const selectionEnd = indexSource.indexOf('getVisibleLearningUnits(level)', selectionStart);
    assert.ok(selectionStart >= 0 && selectionEnd > selectionStart,
        'level selection must be an asynchronous App method');
    const selection = indexSource.slice(selectionStart, selectionEnd);
    assert.match(selection, /window\.LearningLevelSelection\.select\(/,
        'App must delegate level selection to the extracted TypeScript module');
    assert.match(selection, /loadCurriculum:\s*\(language, id\) => CurriculumLoader\.load\(language, id\)/,
        'the extracted selector must receive the shared curriculum loader');
    assert.match(selection, /getRequestId:.*learningLevelLoadRequest/s,
        'App must expose request version state to the extracted selector');

    const moduleSource = fs.readFileSync(path.join(__dirname, '..', 'learning-level-selection.js'), 'utf8');
    assert.match(moduleSource, /requestId !== input\.getRequestId\(\)/,
        'the extracted selector must reject stale curriculum responses');
    assert.ok(moduleSource.indexOf('await pending') < moduleSource.indexOf('input.setSelectedLevel(input.levelId)'),
        'the selected level changes only after its curriculum is available');
    assert.match(moduleSource, /Puedes intentarlo de nuevo/,
        'load failures must offer a recoverable retry');
    assert.match(indexSource, /id="learningLevelSheetStatus" role="status" aria-live="polite"/,
        'loading and error feedback must be announced accessibly');
});

test('learning level selector shows metadata for unloaded levels without calculating progress from missing units', () => {
    const indexSource = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    const renderStart = indexSource.indexOf('renderLearningLevelSheet() {');
    const renderEnd = indexSource.indexOf('openLearningLevelSheet() {', renderStart);
    assert.ok(renderStart >= 0 && renderEnd > renderStart);
    const render = indexSource.slice(renderStart, renderEnd);
    assert.match(render, /const hasUnits = Array\.isArray\(level\.units\) && level\.units\.length > 0/);
    assert.match(render, /Number\.isInteger\(level\.totalUnits\)/,
        'unloaded descriptors may expose their published unit count');
    assert.match(render, /this\.learningLevelLoads\.has\(level\.id\)/,
        'the level currently loading cannot be requested repeatedly from the sheet');
});
