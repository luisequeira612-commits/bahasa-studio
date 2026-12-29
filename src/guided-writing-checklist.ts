type GuidedWritingChecklistExercise = { readonly prompt?: unknown } | null | undefined;
type GuidedWritingChecklistUnit = { readonly id?: unknown } | null | undefined;
type GuidedWritingChecklistApi = Readonly<{
    getGuidedWritingChecklist(
        checklists: Readonly<Record<string, readonly string[]>>,
        exercise: GuidedWritingChecklistExercise,
        unit: GuidedWritingChecklistUnit
    ): readonly string[];
}>;
type GuidedWritingChecklistRoot = typeof globalThis & { GuidedWritingChecklist?: GuidedWritingChecklistApi };
(function (global: GuidedWritingChecklistRoot) {
    'use strict';
    function getGuidedWritingChecklist(
        checklists: Readonly<Record<string, readonly string[]>>,
        exercise: GuidedWritingChecklistExercise,
        unit: GuidedWritingChecklistUnit
    ): readonly string[] {
        const key = String(unit && unit.id || '') + '|' + String(exercise && exercise.prompt || '');
        return checklists[key] || [
            '¿Respondí a la situación que plantea la consigna?',
            '¿Incluí el vocabulario o la estructura que sugiere la pista?',
            '¿Revisé el orden de las palabras y la escritura?'
        ];
    }
    global.GuidedWritingChecklist = Object.freeze({ getGuidedWritingChecklist });
})(window as GuidedWritingChecklistRoot);
