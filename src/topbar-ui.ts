(function (global: Window) {
    'use strict';
    function applyTopbarChipLabels(doc: Document, win: Window): void {
        const compact = !!(win.matchMedia && win.matchMedia('(max-width: 380px)').matches);
        const streak = doc.getElementById('studyStreakText');
        const xp = doc.getElementById('studyDailyXpText');
        const update = (node: HTMLElement | null, ariaPrefix: string, transform: (value: string) => string): void => {
            if (!node) return;
            const full = node.dataset.fullLabel || node.textContent?.trim() || '';
            node.dataset.fullLabel = full;
            const parent = node.closest<HTMLElement>('.topbar-chip');
            if (parent) {
                parent.title = ariaPrefix + full;
                parent.setAttribute('aria-label', ariaPrefix + full);
            }
            node.textContent = compact ? transform(full) : full;
        };
        update(streak, 'Racha actual: ', value => value.replace(/\s+d[ií]as?$/i, ''));
        update(xp, 'XP de hoy frente a tu meta: ', value => value.replace(/^Meta:\s*/i, ''));
    }
    function updateTopbarChipSpacing(doc: Document, win: Window): void {
        const metrics = doc.querySelector<HTMLElement>('.topbar-metrics');
        if (!metrics) return;
        const compact = win.matchMedia ? win.matchMedia('(max-width: 380px)') : null;
        const apply = (): void => {
            metrics.style.gap = compact && compact.matches ? '4px' : '8px';
            applyTopbarChipLabels(doc, win);
        };
        apply();
        if (compact && compact.addEventListener) compact.addEventListener('change', apply);
        else if (compact && compact.addListener) compact.addListener(apply);
    }
    global.GuardiTopbarUI = Object.freeze({ applyTopbarChipLabels, updateTopbarChipSpacing });
})(window);
