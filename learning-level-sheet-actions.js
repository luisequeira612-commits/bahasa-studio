(function (root) {
    'use strict';
    function render(documentRef, app, dependencies) {
        const languageLabel = documentRef.getElementById('learningLevelLanguageLabel');
        if (languageLabel) {
            languageLabel.textContent = dependencies.studyLanguageLabel;
            languageLabel.setAttribute('aria-label', 'Idioma: ' + dependencies.studyLanguageLabel);
        }
        if (typeof dependencies.renderView !== 'function') return;
        const levels = dependencies.getLevels().map(level => {
            const hasUnits = Array.isArray(level.units) && level.units.length > 0;
            const progress = hasUnits ? dependencies.getProgress(level) : {
                total: Number.isSafeInteger(level.totalUnits) ? level.totalUnits : 0,
                completed: 0,
                percent: 0
            };
            return {
                id: level.id,
                completed: progress.completed,
                total: progress.total,
                selected: level.id === app.selectedLearningLevel,
                disabled: (level.id === 'A2' && !dependencies.a2ReleaseEnabled) || app.learningLevelLoads.has(level.id)
            };
        });
        dependencies.renderView({
            content: dependencies.getContent(),
            levels: levels,
            onSelect: function (levelId) { return dependencies.selectLevel(levelId); }
        });
    }
    function open(documentRef, app, dependencies) {
        if (!dependencies.getOverlay()) return false;
        const trigger = dependencies.getTrigger();
        app.learningSheetReturnFocus = trigger;
        dependencies.setReturnFocus(trigger);
        const status = dependencies.getStatus();
        if (status && app.learningLevelLoads.size === 0) status.textContent = '';
        render(documentRef, app, dependencies);
        dependencies.openSheet('learningLevelSheetOverlay');
        return true;
    }
    root.LearningLevelSheetActions = Object.freeze({ render: render, open: open });
})(window);
