const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'topbar-ui.js'), 'utf8');

function createNode(text) {
    const attributes = {};
    const parent = {
        title: '',
        setAttribute(name, value) { attributes[name] = value; },
        attributes
    };
    return {
        textContent: text,
        dataset: {},
        parent,
        closest(selector) {
            assert.equal(selector, '.topbar-chip');
            return parent;
        }
    };
}

function createHarness({ compact = false, includeMetrics = true } = {}) {
    const streak = createNode('4 días');
    const xp = createNode('Meta: 12/30 XP');
    let changeHandler = null;
    const media = {
        matches: compact,
        addEventListener(event, handler) {
            assert.equal(event, 'change');
            changeHandler = handler;
        }
    };
    const window = { matchMedia() { return media; } };
    const metrics = { style: {} };
    const document = {
        querySelector(selector) {
            assert.equal(selector, '.topbar-metrics');
            return includeMetrics ? metrics : null;
        },
        getElementById(id) {
            return id === 'studyStreakText' ? streak : id === 'studyDailyXpText' ? xp : null;
        }
    };
    vm.runInNewContext(source, { window }, { filename: 'topbar-ui.js' });
    return { api: window.GuardiTopbarUI, window, document, media, metrics, streak, xp, getChangeHandler: () => changeHandler };
}

test('topbar labels preserve full text and expose accessible descriptions in compact mode', () => {
    const h = createHarness({ compact: true });
    h.api.applyTopbarChipLabels(h.document, h.window);

    assert.equal(h.streak.textContent, '4');
    assert.equal(h.xp.textContent, '12/30 XP');
    assert.equal(h.streak.parent.title, 'Racha actual: 4 días');
    assert.equal(h.streak.parent.attributes['aria-label'], 'Racha actual: 4 días');
    assert.equal(h.xp.parent.title, 'XP de hoy frente a tu meta: Meta: 12/30 XP');
    assert.equal(h.xp.parent.attributes['aria-label'], 'XP de hoy frente a tu meta: Meta: 12/30 XP');
});

test('topbar spacing follows breakpoint changes and restores complete labels', () => {
    const h = createHarness({ compact: false });
    h.api.updateTopbarChipSpacing(h.document, h.window);
    assert.equal(h.metrics.style.gap, '8px');
    assert.equal(h.streak.textContent, '4 días');
    assert.equal(typeof h.getChangeHandler(), 'function');

    h.media.matches = true;
    h.getChangeHandler()();
    assert.equal(h.metrics.style.gap, '4px');
    assert.equal(h.streak.textContent, '4');

    h.media.matches = false;
    h.getChangeHandler()();
    assert.equal(h.metrics.style.gap, '8px');
    assert.equal(h.streak.textContent, '4 días');
    assert.equal(h.xp.textContent, 'Meta: 12/30 XP');
});

test('topbar helpers tolerate missing metrics and label nodes', () => {
    const h = createHarness({ includeMetrics: false });
    assert.doesNotThrow(() => h.api.updateTopbarChipSpacing(h.document, h.window));
    const emptyDocument = {
        querySelector() { return { style: {} }; },
        getElementById() { return null; }
    };
    assert.doesNotThrow(() => h.api.applyTopbarChipLabels(emptyDocument, h.window));
});
