type LearningLevelSelectionLevel = { id: string; units?: readonly unknown[]; [key: string]: unknown };
type LearningLevelSelectionCurriculum = LearningLevelSelectionLevel & { units: readonly unknown[] };
type LearningLevelSelectionApi = Readonly<{
    select(input: {
        levels: readonly LearningLevelSelectionLevel[]; levelId: string; a2ReleaseEnabled: boolean;
        loads: Map<string, Promise<LearningLevelSelectionCurriculum>>;
        getRequestId: () => number; setRequestId: (value: number) => void;
        getActiveLanguage: () => string;
        loadCurriculum: (language: string, levelId: string) => Promise<LearningLevelSelectionCurriculum>;
        setLoadedLevel: (index: number, curriculum: LearningLevelSelectionCurriculum) => void;
        getStatusElement: () => HTMLElement | null;
        renderSheet: () => void; setSelectedLevel: (levelId: string) => void;
        closeSheet: () => void; renderRoute: () => void; scrollToCurrentUnit: () => void;
    }): Promise<boolean>;
}>;
type LearningLevelSelectionRoot = typeof globalThis & { LearningLevelSelection?: LearningLevelSelectionApi };
(function (root: LearningLevelSelectionRoot) {
    'use strict';
    async function select(input: Parameters<LearningLevelSelectionApi['select']>[0]): Promise<boolean> {
        const levelIndex = input.levels.findIndex(level => level.id === input.levelId);
        if (levelIndex < 0 || (input.levelId === 'A2' && !input.a2ReleaseEnabled)) return false;
        const level = input.levels[levelIndex];
        const units = Array.isArray(level.units) ? level.units : [];
        if (!units.length) {
            const requestId = input.getRequestId() + 1;
            input.setRequestId(requestId);
            const status = input.getStatusElement();
            if (status) status.textContent = 'Cargando el nivel ' + input.levelId + '…';
            try {
                let pending = input.loads.get(input.levelId);
                if (!pending) {
                    pending = input.loadCurriculum(input.getActiveLanguage(), input.levelId);
                    input.loads.set(input.levelId, pending);
                    input.renderSheet();
                }
                const curriculum = await pending;
                if (!curriculum || !Array.isArray(curriculum.units) || !curriculum.units.length)
                    throw new Error('El nivel no contiene unidades disponibles.');
                input.setLoadedLevel(levelIndex, curriculum);
                input.loads.delete(input.levelId);
                if (requestId !== input.getRequestId()) return false;
                if (status) status.textContent = '';
            } catch (error) {
                input.loads.delete(input.levelId);
                if (requestId === input.getRequestId() && status) {
                    status.textContent = error && typeof error === 'object' && 'message' in error && typeof error.message === 'string'
                        ? error.message + ' Puedes intentarlo de nuevo.'
                        : 'No se pudo cargar el nivel. Puedes intentarlo de nuevo.';
                    input.renderSheet();
                }
                return false;
            }
            if (requestId !== input.getRequestId()) return false;
        } else {
            input.setRequestId(input.getRequestId() + 1);
            const status = input.getStatusElement();
            if (status) status.textContent = '';
        }
        input.setSelectedLevel(input.levelId);
        input.closeSheet();
        input.renderRoute();
        input.scrollToCurrentUnit();
        return true;
    }
    root.LearningLevelSelection = Object.freeze({ select });
})(window as LearningLevelSelectionRoot);
