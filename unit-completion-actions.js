(function (root) {
    'use strict';
    async function complete(input) {
        if (input.completedUnits.includes(input.unitId))
            return;
        input.completedUnits.push(input.unitId);
        await input.persist(input.completedUnits);
        const completedUnit = input.findCourseUnit(input.unitId);
        input.clearSkipId(input.unitId, completedUnit ? completedUnit.level.id : null);
        input.addXp(20);
        const selectedLevel = input.levels.find(level => level.id === input.selectedLevelId);
        if (selectedLevel && selectedLevel.id !== 'B2' && !selectedLevel.units.some(unit => input.isUnitUnlocked(selectedLevel, unit) && !input.getUnitProgressState(selectedLevel, unit).completed))
            input.setSelectedLevelId(input.getCurrentLevelId());
        input.setRecentlyCompletedUnitId(input.unitId);
        input.renderCourseRoute();
    }
    root.UnitCompletionActions = Object.freeze({ complete });
})(window);
