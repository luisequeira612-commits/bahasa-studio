(function (root) {
    'use strict';

    /** @type {Readonly<Record<GuardiAdaptiveSkillKey, string>>} */
    const SKILL_LABELS = Object.freeze({
        recognition: 'reconocimiento',
        translation: 'traducción',
        listening: 'escucha',
        sentenceBuilding: 'construcción de frases',
        writing: 'escritura',
    });

    /** @param {unknown} value @returns {number} */
    function count(value) {
        return typeof value === 'number' && Number.isSafeInteger(value) && value > 0 ? value : 0;
    }

    /** @param {unknown} profiles @param {string} language @param {readonly string[]} supportedLanguages
     * @returns {GuardiAdaptiveSkillProfile | Record<string, never>}
     */
    function skillStatsForLanguage(profiles, language, supportedLanguages) {
        const supportedCodes = Array.isArray(supportedLanguages)
            ? supportedLanguages.filter(code => typeof code === 'string')
            : [];
        if (!profiles || typeof profiles !== 'object' || Array.isArray(profiles) ||
            typeof language !== 'string' || !supportedCodes.includes(language)) return {};
        const stats = profiles[language];
        return stats && typeof stats === 'object' && !Array.isArray(stats) ? stats : {};
    }

    /** @param {unknown} value @returns {GuardiAdaptiveWeakestSkill | null} */
    function weakestSkill(value) {
        const stats = value && typeof value === 'object' ? value : {};
        const candidates = /** @type {GuardiAdaptiveWeakestSkill[]} */ (Object.keys(SKILL_LABELS).map((key, index) => {
            const entry = stats[key] && typeof stats[key] === 'object' ? stats[key] : {};
            const attempts = count(entry.attempts);
            const correct = entry.correct;
            if (attempts < 10 || !Number.isSafeInteger(correct) || correct < 0 || correct > attempts) return null;
            return { key, label: SKILL_LABELS[key], attempts, precision: correct / attempts, accuracy: Math.round(correct / attempts * 100), order: index };
        }).filter(candidate => candidate !== null));
        candidates.sort((a, b) => a.precision - b.precision || b.attempts - a.attempts || a.order - b.order);
        return candidates[0] || null;
    }

    /** @param {string} skill @param {readonly GuardiAdaptiveSkillLesson[]} lessons
     * @returns {GuardiAdaptiveSkillLessonSelection | null}
     */
    function selectSkillLesson(skill, lessons) {
        if (!Object.prototype.hasOwnProperty.call(SKILL_LABELS, skill) || !Array.isArray(lessons)) return null;
        const typeSkills = {
            mc: 'recognition',
            match: 'recognition',
            translate_es_target: 'translation',
            translate_target_es: 'translation',
            listen: 'listening',
            order: 'sentenceBuilding',
            write: 'writing'
        };
        let best = null;
        let bestMatches = 0;
        lessons.forEach(lesson => {
            if (!lesson || typeof lesson.unitId !== 'string' || !lesson.unitId ||
                !Number.isInteger(lesson.lessonIndex) || lesson.lessonIndex < 0 ||
                !Array.isArray(lesson.exercises)) return;
            const matches = lesson.exercises.filter(exercise => exercise &&
                (exercise.audioText ? 'listening' : typeSkills[exercise.type]) === skill).length;
            if (matches > bestMatches) {
                bestMatches = matches;
                best = {
                    unitId: lesson.unitId,
                    lessonIndex: lesson.lessonIndex,
                    unitTitle: lesson.unitTitle,
                    title: lesson.title
                };
            }
        });
        return best;
    }

    root.AdaptiveSkillUtils = Object.freeze({
        skillStatsForLanguage,
        weakestSkill,
        selectSkillLesson
    });
})(typeof window !== 'undefined' ? window : globalThis);
