'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function load() {
    const window = {};
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'current-unit-scroll-actions.js'), 'utf8'), { window });
    return window.CurrentUnitScrollActions;
}
function setup({ active = true, node = true, banner = true, bubble = true, reduced = false } = {}) {
    const calls = { scroll: [], intoView: [], visibility: 0 };
    const route = { classList: { contains: value => value === 'active' && active } };
    const bubbleElement = bubble ? { getBoundingClientRect: () => ({ top: 310 }) } : null;
    const bannerElement = banner ? { getBoundingClientRect: () => ({ height: 50 }) } : null;
    const section = { querySelector: selector => selector === '.unit-path-section-banner' ? bannerElement : bubbleElement };
    const current = node ? {
        closest: selector => selector === '.unit-path-section' ? section : null,
        getBoundingClientRect: () => ({ top: 420 }),
        scrollIntoView: options => calls.intoView.push(options)
    } : null;
    const document = {
        getElementById: id => id === 'view-route' ? route : null,
        querySelector: selector => selector === '#courseContainer .learning-unit-node[data-path-state="current"]' || selector === '#courseContainer .learning-unit-node' ? current : null
    };
    const window = {
        scrollY: 200,
        matchMedia: () => ({ matches: reduced }),
        getComputedStyle: () => ({ top: '58px' }),
        scrollTo: options => calls.scroll.push(options)
    };
    return { document, window, calls, current };
}
test('updates jump-button visibility and returns when route or current unit is unavailable', () => {
    const api = load();
    for (const options of [{ active: false }, { node: false }]) {
        const f = setup(options);
        api.scroll(f.document, f.window, true, () => { f.calls.visibility++; });
        assert.equal(f.calls.visibility, 1);
        assert.equal(f.calls.scroll.length, 0);
        assert.equal(f.calls.intoView.length, 0);
    }
});
test('aligns the current-unit bubble below the sticky section banner', () => {
    const api = load();
    const f = setup();
    api.scroll(f.document, f.window, true, () => { f.calls.visibility++; });
    assert.equal(f.calls.scroll.length, 1);
    assert.equal(f.calls.scroll[0].top, 390);
    assert.equal(f.calls.scroll[0].behavior, 'smooth');
    assert.equal(f.calls.visibility, 1);
});
test('aligns the current unit below a banner when no start bubble exists', () => {
    const api = load();
    const f = setup({ bubble: false });
    api.scroll(f.document, f.window, false, () => { f.calls.visibility++; });
    assert.equal(f.calls.scroll.length, 1);
    assert.equal(f.calls.scroll[0].top, 500);
    assert.equal(f.calls.scroll[0].behavior, 'auto');
});
test('uses centered scrollIntoView when no section banner exists', () => {
    const api = load();
    const f = setup({ banner: false, bubble: false });
    api.scroll(f.document, f.window, true, () => { f.calls.visibility++; });
    assert.equal(f.calls.intoView.length, 1);
    assert.equal(f.calls.intoView[0].behavior, 'smooth');
    assert.equal(f.calls.intoView[0].block, 'center');
    assert.equal(f.calls.visibility, 1);
});
test('respects reduced motion and exposes an immutable API', () => {
    const api = load();
    const f = setup({ reduced: true });
    api.scroll(f.document, f.window, true, () => { f.calls.visibility++; });
    assert.equal(f.calls.scroll[0].behavior, 'auto');
    assert.equal(Object.isFrozen(api), true);
});
test('App preserves its scroll method as a facade', () => {
    const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    assert.ok(html.includes('<script src="./current-unit-scroll-actions.js"></script>'));
    assert.ok(html.includes('return window.CurrentUnitScrollActions.scroll(document, window, smooth, () => this.updateJumpToCurrentVisibility());'));
});
