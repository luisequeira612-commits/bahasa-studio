type GuardiCurriculumAccessApi = {
    getLevels(levels: unknown): unknown[];
    isA1Complete(levels: unknown[], completedUnits: unknown): boolean;
    isB1Complete(levels: unknown[], completedUnits: unknown): boolean;
    isPublishedB2Unit(unit: unknown, level: unknown): boolean;
    getLearningLevels(levels: unknown[], a2ReleaseEnabled: boolean): unknown[];
    adaptSrsVocabulary(word: unknown, language: string, adaptVocabulary: (word: unknown) => unknown): unknown;
    getUniqueLearningVocabulary(levels: unknown[], language: string, adaptVocabulary: (word: unknown) => unknown, getUnique: (levels: unknown[], language: string, adapt: (word: unknown) => unknown) => unknown): unknown;
};
type GuardiCurriculumAccessRoot = typeof globalThis & { CurriculumAccess?: GuardiCurriculumAccessApi; CourseLevelPolicy: any; SrsVocabularyUtils: any };
(function (root: GuardiCurriculumAccessRoot) {
    'use strict';
    function getLevels(levels: unknown): unknown[] { return Array.isArray(levels) ? levels : []; }
    function isA1Complete(levels: unknown[], completedUnits: unknown): boolean { return root.CourseLevelPolicy.isLevelComplete(levels, 'A1', completedUnits); }
    function isB1Complete(levels: unknown[], completedUnits: unknown): boolean { return root.CourseLevelPolicy.isLevelComplete(levels, 'B1', completedUnits); }
    function isPublishedB2Unit(unit: unknown, level: unknown): boolean { return root.CourseLevelPolicy.isPublishedB2Unit(unit, level); }
    function getLearningLevels(levels: unknown[], a2ReleaseEnabled: boolean): unknown[] { return root.CourseLevelPolicy.getLearningLevels(levels, a2ReleaseEnabled); }
    function adaptSrsVocabulary(word: unknown, language: string, adaptVocabulary: (word: unknown) => unknown): unknown {
        return root.SrsVocabularyUtils.adaptSrsVocabulary(word, language, adaptVocabulary);
    }
    function getUniqueLearningVocabulary(levels: unknown[], language: string, adaptVocabulary: (word: unknown) => unknown,
        getUnique: (levels: unknown[], language: string, adapt: (word: unknown) => unknown) => unknown): unknown {
        return getUnique(levels, language, adaptVocabulary);
    }
    root.CurriculumAccess = Object.freeze({ getLevels, isA1Complete, isB1Complete, isPublishedB2Unit, getLearningLevels, adaptSrsVocabulary, getUniqueLearningVocabulary });
})(window as GuardiCurriculumAccessRoot);
