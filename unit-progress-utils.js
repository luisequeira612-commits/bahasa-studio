(function (global) {
    'use strict';

    /** @param {string | number | null | undefined} unitId @param {number} lessonIndex @returns {string} */
    function unitLessonProgressKey(unitId, lessonIndex) {
        return String(unitId) + '::' + String(lessonIndex);
    }

    /** @param {number} correct @param {number} total @returns {boolean} */
    function isUnitAssessmentPassed(correct, total) {
        return total > 0 && correct / total >= 0.8;
    }

    global.UnitProgressUtils = Object.freeze({
        unitLessonProgressKey,
        isUnitAssessmentPassed
    });
})(window);
