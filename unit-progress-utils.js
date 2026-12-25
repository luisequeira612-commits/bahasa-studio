(function (global) {
    'use strict';

    function unitLessonProgressKey(unitId, lessonIndex) {
        return String(unitId) + '::' + String(lessonIndex);
    }

    function isUnitAssessmentPassed(correct, total) {
        return total > 0 && correct / total >= 0.8;
    }

    global.UnitProgressUtils = Object.freeze({
        unitLessonProgressKey,
        isUnitAssessmentPassed
    });
})(window);
