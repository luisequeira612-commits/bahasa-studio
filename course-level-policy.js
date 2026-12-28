(function (global) {
    'use strict';
    function isLevelComplete(levels, levelId, completedUnits) {
        const level = levels.find(entry => entry.id === levelId);
        const completed = Array.isArray(completedUnits) ? completedUnits : [];
        return Boolean(level && level.units.length > 0 && level.units.every(unit => completed.includes(unit.id)));
    }
    function isPublishedB2Unit(unit, level) {
        const maximum = Number.isInteger(level.totalUnits) ? level.totalUnits : 60;
        return Number.isInteger(unit.unitNumber)
            ? unit.unitNumber >= 1 && unit.unitNumber <= maximum
            : /^(?:ptbr_)?b2_u(?:[1-9]|[1-5]\d|60)$/.test(unit.id);
    }
    function getLearningLevels(levels, a2ReleaseEnabled) {
        return levels.filter(level =>
            (level.id !== 'B2' || level.units.some(unit => isPublishedB2Unit(unit, level))) &&
            (level.id !== 'A2' || a2ReleaseEnabled)
        ).map(level => level.id === 'B2'
            ? { ...level, units: level.units.filter(unit => isPublishedB2Unit(unit, level)) }
            : level);
    }
    global.CourseLevelPolicy = Object.freeze({ isLevelComplete, isPublishedB2Unit, getLearningLevels });
})(window);
