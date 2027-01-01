(function (root) {
    'use strict';
    function getLevels(levels) { return Array.isArray(levels) ? levels : []; }
    function isA1Complete(levels, completedUnits) { return root.CourseLevelPolicy.isLevelComplete(levels, 'A1', completedUnits); }
    function isB1Complete(levels, completedUnits) { return root.CourseLevelPolicy.isLevelComplete(levels, 'B1', completedUnits); }
    function isPublishedB2Unit(unit, level) { return root.CourseLevelPolicy.isPublishedB2Unit(unit, level); }
    function getLearningLevels(levels, a2ReleaseEnabled) { return root.CourseLevelPolicy.getLearningLevels(levels, a2ReleaseEnabled); }
    function adaptSrsVocabulary(word, language, adaptVocabulary) {
        return root.SrsVocabularyUtils.adaptSrsVocabulary(word, language, adaptVocabulary);
    }
    function getUniqueLearningVocabulary(levels, language, adaptVocabulary, getUnique) {
        return getUnique(levels, language, adaptVocabulary);
    }
    root.CurriculumAccess = Object.freeze({ getLevels, isA1Complete, isB1Complete, isPublishedB2Unit, getLearningLevels, adaptSrsVocabulary, getUniqueLearningVocabulary });
})(window);
