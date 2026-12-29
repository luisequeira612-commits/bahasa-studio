type CurrentUnitJumpViewApi = Readonly<{
    updateVisibility(document?: Document | null): void;
    populateSelect(document: Document | null | undefined, levels: readonly GuardiCourseLevel[], a2ReleaseEnabled: boolean): void;
}>;
type CurrentUnitJumpViewRoot = Window & typeof globalThis & { CurrentUnitJumpView?: CurrentUnitJumpViewApi };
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
    function populateSelect(
        document: Document | null | undefined,
        levels: readonly GuardiCourseLevel[],
        a2ReleaseEnabled: boolean
    ): void {
        if (!document || typeof document.getElementById !== 'function' || typeof document.createElement !== 'function') return;
        const select = document.getElementById('emergencyUnitSelect') as HTMLSelectElement | null;
        if (!select || typeof select.replaceChildren !== 'function' || typeof select.appendChild !== 'function') return;
        const previous = select.value;
        select.replaceChildren();
        const placeholder = document.createElement('option');
        placeholder.value = '';
        placeholder.textContent = 'Selecciona una unidad';
        select.appendChild(placeholder);
        levels.forEach(level => {
            const availableUnits = level.id === 'B2' ? level.units.slice(0, 5) : level.units;
            availableUnits.forEach((unit, index) => {
                const option = document.createElement('option');
                option.value = unit.id;
                option.textContent = level.id + ' · Unidad ' + (index + 1) + ' — ' + unit.title;
                if ((level.id === 'A2' && !a2ReleaseEnabled) || level.id === 'B2') option.disabled = true;
                select.appendChild(option);
            });
        });
        if (previous) select.value = previous;
    }
    root.CurrentUnitJumpView = Object.freeze({ updateVisibility, populateSelect });
})(window as CurrentUnitJumpViewRoot);
