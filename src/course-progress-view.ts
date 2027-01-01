type CourseProgressUnit = Readonly<{ id: string }>;
type CourseProgressLevel = Readonly<{ id: string; units: readonly CourseProgressUnit[] }>;
type CourseProgressViewApi = Readonly<{
    render(documentRef: Document, levels: readonly CourseProgressLevel[], completedUnitIds: readonly string[], xp: number): void;
}>;
type CourseProgressViewRoot = typeof globalThis & { CourseProgressView?: CourseProgressViewApi };

(function (root: CourseProgressViewRoot) {
    'use strict';

    function renderProgress(
        documentRef: Document,
        fillId: string,
        labelId: string,
        total: number,
        completed: number,
        useMiddleDot: boolean
    ): void {
        const percent = total ? Math.round(completed / total * 100) : 0;
        const fill = documentRef.getElementById(fillId);
        const label = documentRef.getElementById(labelId);
        const bar = fill && fill.parentElement;
        if (fill) fill.style.width = percent + '%';
        if (label) {
            label.textContent = useMiddleDot
                ? percent + '% · ' + completed + '/' + total + ' unidades'
                : percent + '% · ' + completed + '/' + total + ' unidades';
        }
        if (bar) bar.setAttribute('aria-valuenow', String(percent));
    }

    function render(
        documentRef: Document,
        levels: readonly CourseProgressLevel[],
        completedUnitIds: readonly string[],
        xp: number
    ): void {
        const xpBadge = documentRef.getElementById('totalExpBadge');
        if (xpBadge) xpBadge.innerText = xp + ' XP';

        const a1 = levels.find(level => level.id === 'A1');
        const a1Total = a1 ? a1.units.length : 0;
        const a1Completed = a1 ? a1.units.filter(unit => completedUnitIds.includes(unit.id)).length : 0;
        renderProgress(documentRef, 'courseProgressFill', 'courseProgressText', a1Total, a1Completed, true);

        const a2 = levels.find(level => level.id === 'A2');
        const a2Total = a2 ? a2.units.length : 0;
        const a2Completed = a2 ? a2.units.filter(unit => completedUnitIds.includes(unit.id)).length : 0;
        renderProgress(documentRef, 'a2CourseProgressFill', 'a2CourseProgressText', a2Total, a2Completed, false);
    }

    root.CourseProgressView = Object.freeze({ render });
})(window as CourseProgressViewRoot);
