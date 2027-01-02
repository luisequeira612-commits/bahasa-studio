'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

class FakeClassList {
    constructor(values = []) { this.values = new Set(values); }
    contains(value) { return this.values.has(value); }
    add(value) { this.values.add(value); }
    remove(value) { this.values.delete(value); }
}

class FakeElement {
    constructor(tagName = 'div', classes = []) {
        this.tagName = tagName;
        this.children = [];
        this.parentNode = null;
        this.style = {};
        this.attributes = {};
        this.className = '';
        this.classList = new FakeClassList(classes);
        this.textContent = '';
    }
    get firstChild() { return this.children[0] || null; }
    appendChild(child) {
        if (child.parentNode) {
            const siblings = child.parentNode.children;
            const index = siblings.indexOf(child);
            if (index >= 0) siblings.splice(index, 1);
        }
        child.parentNode = this;
        this.children.push(child);
        return child;
    }
    querySelector(selector) {
        const matches = node => selector === '.nav-pill-content'
            ? node.className === 'nav-pill-content'
            : selector === 'svg'
                ? node.tagName === 'svg'
                : selector === 'span' && node.tagName === 'span';
        const visit = node => {
            for (const child of node.children) {
                if (matches(child)) return child;
                const nested = visit(child);
                if (nested) return nested;
            }
            return null;
        };
        return visit(this);
    }
}

function setup(buttons) {
    const document = {
        createElement(tagName) { return new FakeElement(tagName); },
        querySelectorAll(selector) {
            assert.equal(selector, '.nav-bottom .nav-btn');
            return buttons;
        }
    };
    const window = { document };
    vm.runInNewContext(
        fs.readFileSync(path.join(__dirname, '..', 'navigation-pills-view.js'), 'utf8'),
        { window }
    );
    return { view: window.NavigationPillsView, document };
}

function makeButton(active = false, includeIcon = true, includeLabel = true) {
    const button = new FakeElement('button', active ? ['active'] : []);
    if (includeIcon) button.appendChild(new FakeElement('svg'));
    if (includeLabel) button.appendChild(new FakeElement('span'));
    return button;
}

test('navigation pills wrap children once and preserve active and inactive presentation', () => {
    const active = makeButton(true);
    const inactive = makeButton(false);
    const { view, document } = setup([active, inactive]);

    view.render(document);
    const activePill = active.children[0];
    const inactivePill = inactive.children[0];
    assert.equal(activePill.className, 'nav-pill-content');
    assert.equal(inactivePill.className, 'nav-pill-content');
    assert.equal(activePill.style.background, '#E6F1FB');
    assert.equal(activePill.style.color, '#004A91');
    assert.equal(inactivePill.style.background, 'transparent');
    assert.equal(inactivePill.style.color, '');
    assert.equal(active.style.minHeight, '44px');
    assert.equal(activePill.style.minHeight, '48px');
    assert.equal(activePill.children[0].style.width, '21px');
    assert.equal(activePill.children[0].style.stroke, 'currentColor');
    assert.equal(activePill.children[1].style.lineHeight, '1.1');

    view.render(document);
    assert.equal(active.children.length, 1, 'the wrapper must not be duplicated');
    assert.equal(active.children[0], activePill, 'the same wrapper must be reused');
});

test('navigation pills re-read active state on each render without changing navigation semantics', () => {
    const button = makeButton(false);
    button.attributes['aria-current'] = 'page';
    const { view, document } = setup([button]);

    view.render(document);
    assert.equal(button.children[0].style.background, 'transparent');
    button.classList.add('active');
    view.render(document);
    assert.equal(button.children[0].style.background, '#E6F1FB');
    assert.equal(button.attributes['aria-current'], 'page', 'ARIA ownership remains outside the view module');
});

test('navigation pills tolerate missing optional icon, label, or navigation container', () => {
    const button = makeButton(false, false, false);
    const { view, document } = setup([button]);
    assert.doesNotThrow(() => view.render(document));
    assert.equal(button.children[0].className, 'nav-pill-content');
    const { view: emptyView } = setup([]);
    assert.doesNotThrow(() => emptyView.render({ querySelectorAll: () => [] }));
    assert.doesNotThrow(() => emptyView.render(null));
});

test('App retains navigation state and delegates only pill presentation', () => {
    const root = path.join(__dirname, '..');
    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    const view = fs.readFileSync(path.join(root, 'navigation-pills-view.js'), 'utf8');
    const actions = fs.readFileSync(path.join(root, 'app-navigation-actions.js'), 'utf8');
    assert.match(html, /<script src="\.\/navigation-pills-view\.js"><\/script>[\s\S]*?<script src="\.\/written-response\.js"><\/script>[\s\S]*?<script src="\.\/srs-records\.js"><\/script>[\s\S]*?<script src="\.\/exercise-shuffle\.js"><\/script>[\s\S]*?<script src="\.\/unit-progress-utils\.js"><\/script>[\s\S]*?<script src="\.\/course-progression\.js"><\/script>[\s\S]*?<script src="\.\/srs-engine\.js"><\/script>[\s\S]*?<script src="\.\/lesson-engine\.js"><\/script>/);
    assert.match(html, /syncNavigationPills\(\)\s*\{\s*return window\.NavigationPillsView\.render\(document\);\s*\}/);
    assert.match(actions, /element\.classList\.toggle\('active', active\)/);
    assert.match(actions, /element\.setAttribute\('aria-current', 'page'\)/);
    assert.doesNotMatch(view, /App\.|aria-current|switchView|innerHTML/);
});

test('navigation pills skip malformed entries and continue rendering valid buttons', () => {
    const valid = makeButton(true);
    const { view, document } = setup([null, { style: {} }, valid]);
    assert.doesNotThrow(() => view.render(document));
    assert.equal(valid.children[0].className, 'nav-pill-content');
    assert.equal(valid.children[0].style.background, '#E6F1FB');
});
