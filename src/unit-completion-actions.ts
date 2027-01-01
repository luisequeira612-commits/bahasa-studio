type UnitCompletionLevel = Readonly<{ id: string; units: readonly UnitCompletionUnit[]; totalUnits?: number; [key: string]: unknown }>;
type UnitCompletionUnit = Readonly<{ id: string; title: string; [key: string]: unknown }>;
type UnitCompletionProgress = Readonly<{ completed: boolean }>;
type UnitCompletionMatch = Readonly<{ level: Readonly<{ id: string }> }> | null;
type UnitCompletionActionsApi = Readonly<{
    complete(input: {
        unitId: string; completedUnits: string[]; levels: readonly UnitCompletionLevel[]; selectedLevelId: string;
        persist: (completedUnits: readonly string[]) => Promise<unknown>;
        findCourseUnit: (unitId: string) => UnitCompletionMatch;
        clearSkipId: (unitId: string, levelId: string | null) => void;
        addXp: (amount: number) => void;
        isUnitUnlocked: (level: UnitCompletionLevel, unit: UnitCompletionUnit) => boolean;
        getUnitProgressState: (level: UnitCompletionLevel, unit: UnitCompletionUnit) => UnitCompletionProgress;
        getCurrentLevelId: () => string; setSelectedLevelId: (levelId: string) => void;
        setRecentlyCompletedUnitId: (unitId: string) => void; renderCourseRoute: () => void;
    }): Promise<void>;
}>;
type UnitCompletionActionsRoot = typeof globalThis & { UnitCompletionActions?: UnitCompletionActionsApi };

(function (root: UnitCompletionActionsRoot) {
    'use strict';
    async function complete(input: Parameters<UnitCompletionActionsApi['complete']>[0]): Promise<void> {
        if (input.completedUnits.includes(input.unitId)) return;
        input.completedUnits.push(input.unitId);
        await input.persist(input.completedUnits);
        const completedUnit = input.findCourseUnit(input.unitId);
        input.clearSkipId(input.unitId, completedUnit ? completedUnit.level.id : null);
        input.addXp(20);
        const selectedLevel = input.levels.find(level => level.id === input.selectedLevelId);
        if (selectedLevel && selectedLevel.id !== 'B2' && !selectedLevel.units.some(unit =>
            input.isUnitUnlocked(selectedLevel, unit) && !input.getUnitProgressState(selectedLevel, unit).completed
        )) input.setSelectedLevelId(input.getCurrentLevelId());
        input.setRecentlyCompletedUnitId(input.unitId);
        input.renderCourseRoute();
    }
    root.UnitCompletionActions = Object.freeze({ complete });
})(window as UnitCompletionActionsRoot);
