type LearningLevelSheetOption = {
    id: string;
    completed?: number;
    total?: number;
    selected?: boolean;
    disabled?: boolean;
};
type LearningLevelSheetOptions = {
    content?: HTMLElement | null;
    levels?: readonly LearningLevelSheetOption[];
    onSelect?: (id: string) => void;
};
type LearningLevelSheetRoot = typeof globalThis & {
    renderLearningLevelSheetView?: (options?: LearningLevelSheetOptions) => boolean;
};
(function (root: LearningLevelSheetRoot) {
    'use strict';
    root.renderLearningLevelSheetView = function ({ content, levels, onSelect }: LearningLevelSheetOptions = {}): boolean {
        if (!content || typeof content.replaceChildren !== 'function' || !Array.isArray(levels)) return false;
        content.replaceChildren();
        levels.forEach(level => {
            if (!level || typeof level.id !== 'string') return;
            const completed = Number.isFinite(level.completed) ? Math.max(0, level.completed as number) : 0;
            const total = Number.isFinite(level.total) ? Math.max(0, level.total as number) : 0;
            const row = document.createElement('button');
            row.type = 'button';
            row.className = 'learning-level-sheet-row' + (level.selected ? ' selected' : '');
            row.setAttribute('aria-current', level.selected ? 'true' : 'false');
            row.disabled = Boolean(level.disabled);
            const details = document.createElement('span');
            const title = document.createElement('strong');
            title.textContent = level.id;
            const progress = document.createElement('small');
            progress.textContent = completed + ' de ' + total + ' ' + (total === 1 ? 'unidad' : 'unidades');
            details.append(title, progress);
            const check = document.createElement('span');
            check.className = 'learning-level-sheet-check';
            check.setAttribute('aria-hidden', 'true');
            check.textContent = level.selected ? '✓' : '';
            row.append(details, check);
            row.addEventListener('click', () => {
                if (!row.disabled && typeof onSelect === 'function') onSelect(level.id);
            });
            content.appendChild(row);
        });
        return true;
    };
})(window as LearningLevelSheetRoot);
