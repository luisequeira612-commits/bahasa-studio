(function (root) {
    'use strict';
    function scroll(documentRef, windowRef, smooth, updateVisibility) {
        const route = documentRef.getElementById('view-route');
        const current = documentRef.querySelector('#courseContainer .learning-unit-node[data-path-state="current"]') ||
            documentRef.querySelector('#courseContainer .learning-unit-node');
        if (!current || !route || !route.classList.contains('active')) {
            updateVisibility();
            return;
        }
        const behavior = smooth && !windowRef.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto';
        const section = current.closest('.unit-path-section');
        const banner = section && section.querySelector('.unit-path-section-banner');
        const bubble = section && section.querySelector('.current-unit-start-bubble');
        if (banner && bubble) {
            const stickyTop = parseFloat(windowRef.getComputedStyle(banner).top) || 58;
            const targetTop = stickyTop + banner.getBoundingClientRect().height + 12;
            const bubbleTop = bubble.getBoundingClientRect().top;
            windowRef.scrollTo({ top: Math.max(0, windowRef.scrollY + bubbleTop - targetTop), behavior: behavior });
        } else if (banner) {
            const stickyTop = parseFloat(windowRef.getComputedStyle(banner).top) || 58;
            const targetTop = stickyTop + banner.getBoundingClientRect().height + 12;
            const nodeTop = current.getBoundingClientRect().top;
            windowRef.scrollTo({ top: Math.max(0, windowRef.scrollY + nodeTop - targetTop), behavior: behavior });
        } else {
            current.scrollIntoView({ behavior: behavior, block: 'center' });
        }
        updateVisibility();
    }
    root.CurrentUnitScrollActions = Object.freeze({ scroll: scroll });
})(window);
