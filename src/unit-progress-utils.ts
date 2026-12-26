type UnitProgressUtilsApi = Readonly<{
    unitLessonProgressKey(unitId: string | number | null | undefined, lessonIndex: number): string;
    isUnitAssessmentPassed(correct: number, total: number): boolean;
}>;
type UnitProgressUtilsRoot = typeof globalThis & { UnitProgressUtils?: UnitProgressUtilsApi };
(function (global: UnitProgressUtilsRoot) {
    'use strict';
    function unitLessonProgressKey(unitId: string | number | null | undefined, lessonIndex: number): string {
        return String(unitId) + '::' + String(lessonIndex);
    }
    function isUnitAssessmentPassed(correct: number, total: number): boolean {
        return total > 0 && correct / total >= 0.8;
    }
    global.UnitProgressUtils = Object.freeze({
        unitLessonProgressKey,
        isUnitAssessmentPassed
    });
})(window as UnitProgressUtilsRoot);
