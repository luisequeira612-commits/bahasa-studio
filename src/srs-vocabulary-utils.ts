type SrsVocabularyAdapter = (word: unknown, language: string) => GuardiAdaptedVocabulary | null;

type SrsVocabularyUtilsApi = Readonly<{
    adaptSrsVocabulary(word: unknown, language: string, adaptVocabulary: SrsVocabularyAdapter): GuardiAdaptedVocabulary | null;
    getUniqueLearningVocabulary(levels: readonly GuardiCourseLevel[], language: string, adaptVocabulary: SrsVocabularyAdapter): unknown[];
}>;

type SrsVocabularyUtilsRoot = typeof globalThis & { SrsVocabularyUtils?: SrsVocabularyUtilsApi };

(function (global: SrsVocabularyUtilsRoot) {
    'use strict';

    function adaptSrsVocabulary(
        word: unknown,
        language: string,
        adaptVocabulary: SrsVocabularyAdapter
    ): GuardiAdaptedVocabulary | null {
        const adapted = adaptVocabulary(word, language);
        return adapted && adapted.text && adapted.translation ? adapted : null;
    }

    function getUniqueLearningVocabulary(
        levels: readonly GuardiCourseLevel[],
        language: string,
        adaptVocabulary: SrsVocabularyAdapter
    ): unknown[] {
        const seen = new Set<string>();
        return levels.flatMap(level => level.units.flatMap(unit => unit.vocab || []))
            .filter(word => {
                const adapted = adaptSrsVocabulary(word, language, adaptVocabulary);
                const key = String(adapted && adapted.text || '').trim().toLocaleLowerCase();
                if (!key || seen.has(key)) return false;
                seen.add(key);
                return true;
            });
    }

    global.SrsVocabularyUtils = Object.freeze({
        adaptSrsVocabulary,
        getUniqueLearningVocabulary
    });
})(window as SrsVocabularyUtilsRoot);
