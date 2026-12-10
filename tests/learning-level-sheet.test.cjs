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
