(function (global) {
    'use strict';
    function adaptSrsVocabulary(word, language, adaptVocabulary) {
        const adapted = adaptVocabulary(word, language);
        return adapted && adapted.text && adapted.translation ? adapted : null;
    }
    function getUniqueLearningVocabulary(levels, language, adaptVocabulary) {
        const seen = new Set();
        return levels.flatMap(level => level.units.flatMap(unit => unit.vocab || []))
            .filter(word => {
                const adapted = adaptSrsVocabulary(word, language, adaptVocabulary);
                const key = String(adapted && adapted.text || '').trim().toLocaleLowerCase();
                if (!key || seen.has(key))
                    return false;
                seen.add(key);
                return true;
            });
    }
    global.SrsVocabularyUtils = Object.freeze({
        adaptSrsVocabulary,
        getUniqueLearningVocabulary
    });
})(window);
