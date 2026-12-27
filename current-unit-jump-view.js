(function (root) {
    'use strict';
    function updateVisibility(document) {
        const doc = document || root.document;
        if (!doc || typeof doc.getElementById !== 'function' || typeof doc.querySelector !== 'function')
            return;
        const button = doc.getElementById('jumpToCurrentUnitBtn');
        const current = doc.querySelector('#courseContainer .learning-unit-node[data-path-state="current"]');
        const route = doc.getElementById('view-route');
        if (!button || !route || !route.classList || !route.classList.contains('active') || !current) {
            if (button)
                button.hidden = true;
            return;
        }
        const rect = current.getBoundingClientRect();
        button.hidden = rect.top >= 0 && rect.bottom <= root.innerHeight;
    }
    root.CurrentUnitJumpView = Object.freeze({ updateVisibility });
})(window);
