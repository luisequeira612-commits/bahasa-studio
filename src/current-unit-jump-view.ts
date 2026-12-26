type CurrentUnitJumpViewRoot = Window & typeof globalThis & { CurrentUnitJumpView?: Readonly<{ updateVisibility(document?: Document | null): void }> };
(function (root: CurrentUnitJumpViewRoot) {
    'use strict';
    function updateVisibility(document?: Document | null): void {
        const doc = document || root.document;
        if (!doc || typeof doc.getElementById !== 'function' || typeof doc.querySelector !== 'function') return;
        const button = doc.getElementById('jumpToCurrentUnitBtn') as HTMLButtonElement | null;
        const current = doc.querySelector('#courseContainer .learning-unit-node[data-path-state="current"]');
        const route = doc.getElementById('view-route');
        if (!button || !route || !route.classList || !route.classList.contains('active') || !current) {
            if (button) button.hidden = true;
            return;
        }
        const rect = current.getBoundingClientRect();
        button.hidden = rect.top >= 0 && rect.bottom <= root.innerHeight;
    }
    root.CurrentUnitJumpView = Object.freeze({ updateVisibility });
})(window as CurrentUnitJumpViewRoot);
