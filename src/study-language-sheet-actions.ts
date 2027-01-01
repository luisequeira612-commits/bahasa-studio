interface StudyLanguageSheetProgress {
    total: number;
    completed: number;
    percent: number;
}
interface StudyLanguageSheetLevel {
    id: string;
    [key: string]: unknown;
}
interface StudyLanguageSheetAppState {
    selectedLearningLevel: string;
    learningSheetReturnFocus: HTMLElement | null;
}
interface StudyLanguageSheetRenderInput {
    languages: unknown[];
    active: unknown;
    level: StudyLanguageSheetLevel | undefined;
    progress: StudyLanguageSheetProgress;
    onSelect(code: string): void | Promise<void>;
}
interface StudyLanguageSheetDependencies {
    getLanguages(): unknown[];
    getActiveLanguage(): string;
    getLanguage(code: string): unknown;
    getLevels(): StudyLanguageSheetLevel[];
    getProgress(level: StudyLanguageSheetLevel): StudyLanguageSheetProgress;
    renderView?: (input: StudyLanguageSheetRenderInput) => void;
    getTrigger(): HTMLElement | null;
    setReturnFocus(element: HTMLElement | null): void;
    openSheet(overlayId: string): void;
    getStatusElement(): HTMLElement | null;
    setActiveLanguage(code: string): Promise<void>;
    reload(): void;
    renderSelector(): void;
    renderSheet(): void;
}
type StudyLanguageSheetActionsApi = Readonly<{
    render(app: StudyLanguageSheetAppState, dependencies: StudyLanguageSheetDependencies): void;
    open(documentRef: Document, app: StudyLanguageSheetAppState, dependencies: StudyLanguageSheetDependencies): void;
    setLanguage(code: string, dependencies: StudyLanguageSheetDependencies): Promise<void>;
}>;
type StudyLanguageSheetActionsRoot = typeof globalThis & { StudyLanguageSheetActions?: StudyLanguageSheetActionsApi };

(function (root: StudyLanguageSheetActionsRoot): void {
    'use strict';

    function render(app: StudyLanguageSheetAppState, dependencies: StudyLanguageSheetDependencies): void {
        const languages = dependencies.getLanguages();
        const active = dependencies.getLanguage(dependencies.getActiveLanguage());
        if (!active) return;
        const levels = dependencies.getLevels();
        const level = levels.find(entry => entry.id === app.selectedLearningLevel) || levels[0];
        const progress = level
            ? dependencies.getProgress(level)
            : { total: 0, completed: 0, percent: 0 };
        if (typeof dependencies.renderView !== 'function') return;
        dependencies.renderView({
            languages,
            active,
            level,
            progress,
            onSelect: code => setLanguage(code, dependencies)
        });
    }

    function open(documentRef: Document, app: StudyLanguageSheetAppState, dependencies: StudyLanguageSheetDependencies): void {
        const trigger = dependencies.getTrigger();
        app.learningSheetReturnFocus = trigger;
        dependencies.setReturnFocus(trigger);
        render(app, dependencies);
        dependencies.openSheet('studyLanguageSheetOverlay');
    }

    async function setLanguage(code: string, dependencies: StudyLanguageSheetDependencies): Promise<void> {
        const status = dependencies.getStatusElement();
        if (code === dependencies.getActiveLanguage()) {
            if (status) status.textContent = 'Este idioma ya está activo.';
            return;
        }
        try {
            await dependencies.setActiveLanguage(code);
            if (status) status.textContent = 'Cambiando de idioma…';
            dependencies.reload();
        } catch (error) {
            const message = error && typeof error === 'object' && 'message' in error
                ? String((error as { message: unknown }).message)
                : 'No se pudo cambiar el idioma.';
            if (status) status.textContent = message || 'No se pudo cambiar el idioma.';
            dependencies.renderSelector();
            dependencies.renderSheet();
        }
    }

    root.StudyLanguageSheetActions = Object.freeze({ render, open, setLanguage });
})(window as StudyLanguageSheetActionsRoot);
