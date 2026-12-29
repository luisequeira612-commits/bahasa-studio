(function (global) {
    'use strict';
    function getGuidedWritingChecklist(checklists, exercise, unit) {
        const key = String(unit && unit.id || '') + '|' + String(exercise && exercise.prompt || '');
        return checklists[key] || [
            '¿Respondí a la situación que plantea la consigna?',
            '¿Incluí el vocabulario o la estructura que sugiere la pista?',
            '¿Revisé el orden de las palabras y la escritura?'
        ];
    }
    global.GuidedWritingChecklist = Object.freeze({ getGuidedWritingChecklist });
})(window);
