type CoursePolicyUnit = { readonly id: string; readonly unitNumber?: number };
type CoursePolicyLevel<TUnit extends CoursePolicyUnit = CoursePolicyUnit> = {
    readonly id: string;
    readonly units: readonly TUnit[];
    readonly totalUnits?: number;
    readonly [key: string]: unknown;
};
type CourseLevelPolicyApi = Readonly<{
    isLevelComplete(levels: readonly CoursePolicyLevel[], levelId: string, completedUnits: unknown): boolean;
    isPublishedB2Unit(unit: CoursePolicyUnit, level: CoursePolicyLevel): boolean;
    getLearningLevels<TLevel extends CoursePolicyLevel>(levels: readonly TLevel[], a2ReleaseEnabled: boolean): TLevel[];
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
    global.CourseLevelPolicy = Object.freeze({ isLevelComplete, isPublishedB2Unit, getLearningLevels });
})(window as CourseLevelPolicyRoot);
