'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

class FakeElement {
    constructor(tagName = 'div') {
        this.tagName = tagName;
        this.children = [];
        this.style = {};
        this.attributes = {};
        this.dataset = {};
        this.listeners = {};
        this.className = '';
        this._textContent = '';
        this.type = '';
        this.ownerDocument = null;
    }
    get textContent() {
        return this._textContent + this.children.map(child => child.textContent || '').join('');
    }
    set textContent(value) {
        this._textContent = String(value);
        this.children = [];
    }
    appendChild(child) { this.children.push(child); return child; }
    replaceChildren(...children) { this.children = children; }
    setAttribute(name, value) { this.attributes[name] = String(value); }
    addEventListener(name, callback) { this.listeners[name] = callback; }
    click() { if (this.listeners.click) this.listeners.click(); }
}

function setup() {
    const document = {
        createElement(tagName) {
            const element = new FakeElement(tagName);
            element.ownerDocument = document;
            return element;
        },
        createElementNS(_namespace, tagName) {
            const element = new FakeElement(tagName);
            element.ownerDocument = document;
            return element;
        },
        createTextNode(text) { return { nodeType: 3, textContent: String(text) }; }
    };
    const container = document.createElement('div');
    const window = { document };
    vm.runInNewContext(
        fs.readFileSync(path.join(__dirname, '..', 'dictionary-view.js'), 'utf8'),
        { window }
    );
    return { view: window.DictionaryView, container };
}

function textContent(node) {
    if (!node) return '';
    return node.textContent || '';
}

test('dictionary renderer builds localized cards with translation and optional examples', () => {
    const { view, container } = setup();
    view.render({
        container,
        locale: 'pt-BR',
        entries: [
            { text: 'obrigado', translation: 'gracias', example: 'Muito obrigado', exampleTranslation: 'Muchas gracias' },
            { text: 'bom dia', translation: 'buenos días', exampleTranslation: 'Saludo de la mañana' },
            { text: 'boa noite', translation: 'buenas noches', example: 'Boa noite' }
        ]
    });

    assert.equal(container.children.length, 3);
    const [first, second, third] = container.children;
    assert.equal(first.className, 'card');
    assert.equal(first.style.marginBottom, '8px');
    assert.equal(first.children[0].children[0].textContent, 'obrigado');
    assert.equal(first.children[0].children[0].attributes.lang, 'pt-BR');
    assert.equal(first.children[1].textContent, 'gracias');
    assert.equal(textContent(first.children[2]), 'Ejemplo: Muito obrigado (Muchas gracias)');
    assert.equal(textContent(second.children[2]), 'Ejemplo: (Saludo de la mañana)');
    assert.equal(textContent(third.children[2]), 'Ejemplo: Boa noite');
});

test('dictionary renderer uses text nodes for untrusted vocabulary and exposes a speak callback', () => {
    const { view, container } = setup();
    const spoken = [];
    view.render({
        container,
        locale: 'en',
        onSpeak: word => spoken.push(word),
        entries: [{ text: '<img src=x onerror=alert(1)>', translation: '<script>bad()</script>' }]
    });

    const [card] = container.children;
    const [header, meaning] = card.children;
    const [term, button] = header.children;
    assert.equal(term.textContent, '<img src=x onerror=alert(1)>');
    assert.equal(meaning.textContent, '<script>bad()</script>');
    assert.equal(term.attributes.lang, 'en');
    assert.equal(button.type, 'button');
    assert.equal(button.dataset.word, '<img src=x onerror=alert(1)>');
    assert.equal(button.attributes['aria-label'], 'Escuchar <img src=x onerror=alert(1)>');
    assert.equal(button.attributes.onclick, undefined);
    button.click();
    assert.deepEqual(spoken, ['<img src=x onerror=alert(1)>']);
});

test('dictionary renderer clears old cards, skips incomplete entries and tolerates missing host', () => {
    const { view, container } = setup();
    view.render({ container, entries: [{ text: 'hola', translation: 'hello' }] });
    assert.equal(container.children.length, 1);
    view.render({
        container,
        entries: [
            { text: 'incompleta' },
            { translation: 'missing word' },
            null,
            { text: 'adiós', translation: 'goodbye' }
        ]
    });
    assert.equal(container.children.length, 1);
    assert.equal(container.children[0].children[0].children[0].textContent, 'adiós');
    assert.doesNotThrow(() => view.render({ container: null, entries: [] }));
});

test('dictionary integration delegates actions while preserving vocabulary adaptation and UI call sites', () => {
    const root = path.join(__dirname, '..');
    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    const moduleSource = fs.readFileSync(path.join(root, 'dictionary-view.js'), 'utf8');
    const actionsSource = fs.readFileSync(path.join(root, 'dictionary-actions.js'), 'utf8');
    const appRender = html.match(/renderDict\(\)\s*\{([\s\S]*?)\n\s{12}\},\n\s{12}filterDict\(\)/);
    assert.ok(appRender, 'App.renderDict remains present');
    assert.match(appRender[1], /window\.DictionaryActions\.render\(/);
    assert.match(actionsSource, /getActiveLanguage\(\)/);
    assert.match(actionsSource, /adaptVocabulary\(rawWord, language\)/);
    assert.match(actionsSource, /view\.render\(/);
    assert.doesNotMatch(actionsSource, /innerHTML\s*=/);
    assert.match(html, /<script src="\.\/dictionary-view\.js"><\/script>/);
    assert.match(html, /<script src="\.\/dictionary-actions\.js"><\/script>/);
    assert.match(html, /oninput="App\.filterDict\(\)"/);
    const appFilter = html.match(/filterDict\(\)\s*\{([\s\S]*?)\n\s{12}\},\n\s{12}escapeHtml\(/);
    assert.ok(appFilter, 'App.filterDict remains present');
    assert.match(appFilter[1], /window\.DictionaryActions\.filter\(search\.value/);
    assert.match(moduleSource, /querySelectorAll\('#dictContainer \.card'\)/);
    assert.equal((html.match(/this\.renderDict\(\)/g) || []).length, 1,
        'application initialization continues loading the dictionary');
});


test('dictionary renderer falls back when replaceChildren is unavailable and uses the root document', () => {
    const { view, container } = setup();
    container.children.push({ textContent: 'stale card' });
    container.replaceChildren = undefined;
    container.textContent = 'old content';

    assert.doesNotThrow(() => view.render({
        container,
        entries: [{ text: 'casa', translation: 'house' }]
    }));
    assert.equal(container.textContent, 'casahouse');
    assert.equal(container.children.length, 1);
    assert.equal(container.children[0].children[0].children[0].textContent, 'casa');

    const document = container.ownerDocument;
    container.ownerDocument = null;
    const fallbackContainer = {
        textContent: 'old',
        children: [],
        appendChild(child) { this.children.push(child); return child; },
        replaceChildren: undefined
    };
    const root = { document, DictionaryView: view };
    assert.doesNotThrow(() => {
        // Exercise the public renderer with the document supplied by its root.
        const source = require('node:fs').readFileSync(
            require('node:path').join(__dirname, '..', 'dictionary-view.js'), 'utf8'
        );
        require('node:vm').runInNewContext(source, { window: root });
        root.DictionaryView.render({
            container: fallbackContainer,
            entries: [{ text: 'sol', translation: 'sun' }]
        });
    });
    assert.equal(fallbackContainer.children.length, 1);
    assert.equal(fallbackContainer.children[0].children[0].children[0].textContent, 'sol');
});


test('dictionary filter view toggles cards case-insensitively and restores all cards for an empty query', () => {
    const { view } = setup();
    const cards = [
        { innerText: 'obrigado gracias', style: {} },
        { innerText: 'bom dia buenos días', style: {} },
        { innerText: 'obrigada gracias', style: {} }
    ];
    const document = {
        querySelectorAll(selector) {
            assert.equal(selector, '#dictContainer .card');
            return cards;
        }
    };
    view.filterCards(document, 'GRACIAS');
    assert.deepEqual(cards.map(card => card.style.display), ['block', 'none', 'block']);
    view.filterCards(document, '');
    assert.deepEqual(cards.map(card => card.style.display), ['block', 'block', 'block']);
    assert.doesNotThrow(() => view.filterCards(null, 'hola'));
});
