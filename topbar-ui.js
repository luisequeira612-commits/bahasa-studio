(function (global) {
    'use strict';
    function applyTopbarChipLabels(doc, win) {
        const compact = !!(win.matchMedia && win.matchMedia('(max-width: 380px)').matches);
        const streak = doc.getElementById('studyStreakText');
        const xp = doc.getElementById('studyDailyXpText');
        const update = (node, ariaPrefix, transform) => {
            if (!node)
                return;
            const full = node.dataset.fullLabel || node.textContent?.trim() || '';
            node.dataset.fullLabel = full;
            const parent = node.closest('.topbar-chip');
            if (parent) {
                parent.title = ariaPrefix + full;
                parent.setAttribute('aria-label', ariaPrefix + full);
            }
            node.textContent = compact ? transform(full) : full;
        };
        update(streak, 'Racha actual: ', value => value.replace(/\s+d[ií]as?$/i, ''));
        update(xp, 'XP de hoy frente a tu meta: ', value => value.replace(/^Meta:\s*/i, ''));
    }
    function updateTopbarChipSpacing(doc, win) {
        const metrics = doc.querySelector('.topbar-metrics');
        if (!metrics)
            return;
        const compact = win.matchMedia ? win.matchMedia('(max-width: 380px)') : null;
        const apply = () => {
            metrics.style.gap = compact && compact.matches ? '4px' : '8px';
            applyTopbarChipLabels(doc, win);
        };
        apply();
        if (compact && compact.addEventListener)
            compact.addEventListener('change', apply);
        else if (compact && compact.addListener)
            compact.addListener(apply);
    }
    global.GuardiTopbarUI = Object.freeze({ applyTopbarChipLabels, updateTopbarChipSpacing });
})(window);
