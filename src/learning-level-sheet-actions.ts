interface LearningLevelSheetProgress {
    total: number;
    completed: number;
    percent: number;
}
interface LearningLevelSheetLevel {
    id: string;
    units?: unknown[];
    totalUnits?: number;
    [key: string]: unknown;
}
interface LearningLevelSheetAppState {
    selectedLearningLevel: string;
    learningLevelLoads: ReadonlySet<string>;
    learningSheetReturnFocus: HTMLElement | null;
}
interface LearningLevelSheetActionOption {
    id: string;
    completed: number;
    total: number;
    selected: boolean;
    disabled: boolean;
}
interface LearningLevelSheetDependencies {
    getLevels(): LearningLevelSheetLevel[];
    getProgress(level: LearningLevelSheetLevel): LearningLevelSheetProgress;
    a2ReleaseEnabled: boolean;
    studyLanguageLabel: string;
    selectLevel(levelId: string): void;
    renderView?: (input: { content: HTMLElement | null; levels: LearningLevelSheetActionOption[]; onSelect(levelId: string): void }) => void;
    getOverlay(): HTMLElement | null;
    getTrigger(): HTMLElement | null;
    getStatus(): HTMLElement | null;
    getContent(): HTMLElement | null;
    setReturnFocus(element: HTMLElement | null): void;
    openSheet(overlayId: string): void;
}
type LearningLevelSheetActionsApi = Readonly<{
    render(documentRef: Document, app: LearningLevelSheetAppState, dependencies: LearningLevelSheetDependencies): void;
    open(documentRef: Document, app: LearningLevelSheetAppState, dependencies: LearningLevelSheetDependencies): boolean;
}>;
type LearningLevelSheetActionsRoot = typeof globalThis & { LearningLevelSheetActions?: LearningLevelSheetActionsApi };

(function (root: LearningLevelSheetActionsRoot): void {
    'use strict';

    function render(documentRef: Document, app: LearningLevelSheetAppState, dependencies: LearningLevelSheetDependencies): void {
        const languageLabel = documentRef.getElementById('learningLevelLanguageLabel');
        if (languageLabel) {
            languageLabel.textContent = dependencies.studyLanguageLabel;
            languageLabel.setAttribute('aria-label', 'Idioma: ' + languageLabel.textContent);
        }
        if (typeof dependencies.renderView !== 'function') return;
        const levels = dependencies.getLevels().map(level => {
            const hasUnits = Array.isArray(level.units) && level.units.length > 0;
            const progress = hasUnits
                ? dependencies.getProgress(level)
                : { total: Number.isSafeInteger(level.totalUnits) ? level.totalUnits || 0 : 0, completed: 0, percent: 0 };
            return {
                id: level.id,
                completed: progress.completed,
                total: progress.total,
                selected: level.id === app.selectedLearningLevel,
                disabled: (level.id === 'A2' && !dependencies.a2ReleaseEnabled) || app.learningLevelLoads.has(level.id)
            };
        });
        dependencies.renderView({
            content: dependencies.getContent(),
            levels,
            onSelect: levelId => dependencies.selectLevel(levelId)
        });
    }

    function open(documentRef: Document, app: LearningLevelSheetAppState, dependencies: LearningLevelSheetDependencies): boolean {
        if (!dependencies.getOverlay()) return false;
        const trigger = dependencies.getTrigger();
        app.learningSheetReturnFocus = trigger;
        dependencies.setReturnFocus(trigger);
        const status = dependencies.getStatus();
        if (status && app.learningLevelLoads.size === 0) status.textContent = '';
        render(documentRef, app, dependencies);
        dependencies.openSheet('learningLevelSheetOverlay');
        return true;
    }

    root.LearningLevelSheetActions = Object.freeze({ render, open });
})(window as LearningLevelSheetActionsRoot);
