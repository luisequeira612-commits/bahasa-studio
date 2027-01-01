(function (root) {
    'use strict';
    function render(app, dependencies) {
        const languages = dependencies.getLanguages();
        const active = dependencies.getLanguage(dependencies.getActiveLanguage());
        if (!active) return;
        const levels = dependencies.getLevels();
        const level = levels.find(entry => entry.id === app.selectedLearningLevel) || levels[0];
        const progress = level ? dependencies.getProgress(level) : { total: 0, completed: 0, percent: 0 };
        if (typeof dependencies.renderView !== 'function') return;
        dependencies.renderView({
            languages: languages,
            active: active,
            level: level,
            progress: progress,
            onSelect: function (code) { return setLanguage(code, dependencies); }
        });
    }
    function open(documentRef, app, dependencies) {
        const trigger = dependencies.getTrigger();
        app.learningSheetReturnFocus = trigger;
        dependencies.setReturnFocus(trigger);
        render(app, dependencies);
        dependencies.openSheet('studyLanguageSheetOverlay');
    }
    async function setLanguage(code, dependencies) {
        const status = dependencies.getStatusElement();
        if (code === dependencies.getActiveLanguage()) {
            if (status) status.textContent = 'Este idioma ya está activo.';
            return;
        }
        try {
            await dependencies.setActiveLanguage(code);
            if (status) status.textContent = 'Cambiando de idioma…';
            dependencies.reload();
        } catch (error) {
            const message = error && typeof error === 'object' && 'message' in error ? String(error.message) : 'No se pudo cambiar el idioma.';
            if (status) status.textContent = message || 'No se pudo cambiar el idioma.';
            dependencies.renderSelector();
            dependencies.renderSheet();
        }
    }
    root.StudyLanguageSheetActions = Object.freeze({ render: render, open: open, setLanguage: setLanguage });
})(window);
