type CoursePolicyUnit = { readonly id: string; readonly unitNumber?: number };
type CoursePolicyLevel<TUnit extends CoursePolicyUnit = CoursePolicyUnit> = {
    readonly id: string;
    readonly units: readonly TUnit[];
    readonly totalUnits?: number;
    readonly [key: string]: unknown;
};
type CoursePolicyProgress = { readonly completed: boolean };
type CourseLevelPolicyApi = Readonly<{
    isLevelComplete(levels: readonly CoursePolicyLevel[], levelId: string, completedUnits: unknown): boolean;
    isPublishedB2Unit(unit: CoursePolicyUnit, level: CoursePolicyLevel): boolean;
    getLearningLevels<TLevel extends CoursePolicyLevel>(levels: readonly TLevel[], a2ReleaseEnabled: boolean): TLevel[];
    findCourseUnit<TLevel extends CoursePolicyLevel>(levels: readonly TLevel[], unitId: string): { level: TLevel; unit: TLevel['units'][number] } | null;
    getVisibleLearningUnits<TUnit extends CoursePolicyUnit>(level: CoursePolicyLevel<TUnit> | null | undefined): readonly TUnit[];
    getLearningLevelProgress<TUnit extends CoursePolicyUnit>(
        level: CoursePolicyLevel<TUnit> | null | undefined,
        getUnitProgressState: (level: CoursePolicyLevel<TUnit>, unit: TUnit) => CoursePolicyProgress
    ): { total: number; completed: number; percent: number };
    getUnitUnlockMessage<TUnit extends CoursePolicyUnit>(
        level: CoursePolicyLevel<TUnit>,
        unit: TUnit,
        levels: readonly CoursePolicyLevel<TUnit>[]
    ): string;
}>;
type CourseLevelPolicyRoot = typeof globalThis & { CourseLevelPolicy?: CourseLevelPolicyApi };
(function (global: CourseLevelPolicyRoot) {
    'use strict';
    function isLevelComplete(levels: readonly CoursePolicyLevel[], levelId: string, completedUnits: unknown): boolean {
        const level = levels.find(entry => entry.id === levelId);
        const completed = Array.isArray(completedUnits) ? completedUnits : [];
        return Boolean(level && level.units.length > 0 && level.units.every(unit => completed.includes(unit.id)));
    }
    function isPublishedB2Unit(unit: CoursePolicyUnit, level: CoursePolicyLevel): boolean {
        const maximum = Number.isInteger(level.totalUnits) ? level.totalUnits as number : 60;
        return Number.isInteger(unit.unitNumber)
            ? (unit.unitNumber as number) >= 1 && (unit.unitNumber as number) <= maximum
            : /^(?:ptbr_)?b2_u(?:[1-9]|[1-5]\d|60)$/.test(unit.id);
    }
    function getLearningLevels<TLevel extends CoursePolicyLevel>(levels: readonly TLevel[], a2ReleaseEnabled: boolean): TLevel[] {
        return levels.filter(level =>
            (level.id !== 'B2' || level.units.some(unit => isPublishedB2Unit(unit, level))) &&
            (level.id !== 'A2' || a2ReleaseEnabled)
        ).map(level => level.id === 'B2'
            ? { ...level, units: level.units.filter(unit => isPublishedB2Unit(unit, level)) } as TLevel
            : level);
    }
    function findCourseUnit<TLevel extends CoursePolicyLevel>(
        levels: readonly TLevel[],
        unitId: string
    ): { level: TLevel; unit: TLevel['units'][number] } | null {
        for (const level of levels) {
            const unit = level.units.find(entry => entry.id === unitId);
            if (unit) return { level, unit };
        }
        return null;
    }
    function getVisibleLearningUnits<TUnit extends CoursePolicyUnit>(
        level: CoursePolicyLevel<TUnit> | null | undefined
    ): readonly TUnit[] {
        if (!level) return [];
        return level.id === 'B2' ? level.units.slice(0, 60) : level.units;
    }
    function getLearningLevelProgress<TUnit extends CoursePolicyUnit>(
        level: CoursePolicyLevel<TUnit> | null | undefined,
        getUnitProgressState: (level: CoursePolicyLevel<TUnit>, unit: TUnit) => CoursePolicyProgress
    ): { total: number; completed: number; percent: number } {
        const units = getVisibleLearningUnits(level);
        const completed = level ? units.filter(unit => getUnitProgressState(level, unit).completed).length : 0;
        return {
            total: units.length,
            completed,
            percent: units.length ? Math.round(completed / units.length * 100) : 0
        };
    }
    function getUnitUnlockMessage<TUnit extends CoursePolicyUnit>(
        level: CoursePolicyLevel<TUnit>,
        unit: TUnit,
        levels: readonly CoursePolicyLevel<TUnit>[]
    ): string {
        if (level.id === 'B2') return 'B2 continúa en desarrollo.';
        const levelIndex = levels.findIndex(entry => entry.id === level.id);
        const unitIndex = level.units.findIndex(entry => entry.id === unit.id);
        const previousUnit = unitIndex > 0 ? level.units[unitIndex - 1] :
            levelIndex > 0 ? levels[levelIndex - 1].units.slice(-1)[0] : null;
        const previousLevel = unitIndex > 0 ? level : levelIndex > 0 ? levels[levelIndex - 1] : null;
        const previousNumber = previousLevel && previousUnit
            ? previousLevel.units.findIndex(entry => entry.id === previousUnit.id) + 1
            : 1;
        return previousUnit
            ? 'Completa la Unidad ' + previousNumber + ' para desbloquear esta'
            : 'Esta unidad todavía está bloqueada.';
    }
    global.CourseLevelPolicy = Object.freeze({
        isLevelComplete,
        isPublishedB2Unit,
        getLearningLevels,
        findCourseUnit,
        getVisibleLearningUnits,
        getLearningLevelProgress,
        getUnitUnlockMessage
    });
})(window as CourseLevelPolicyRoot);
