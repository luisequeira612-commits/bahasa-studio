(function (root: Window) {
    'use strict';
    type SkillKey = 'recognition' | 'translation' | 'listening' | 'sentenceBuilding' | 'writing';
    interface SkillEntry { attempts?: number; correct?: number; [key: string]: unknown; }
    interface WeakestSkill { key: SkillKey; label: string; attempts: number; precision: number; accuracy: number; order: number; }
    interface LessonExercise { type?: string; audioText?: unknown; }
    interface SkillLesson { unitId: string; lessonIndex: number; unitTitle?: string; title?: string; }
    const SKILL_LABELS: Readonly<Record<SkillKey, string>> = Object.freeze({
        recognition: 'reconocimiento', translation: 'traducción', listening: 'escucha',
        sentenceBuilding: 'construcción de frases', writing: 'escritura'
    });
    function count(value: unknown): number {
        return Number.isSafeInteger(value) && (value as number) > 0 ? value as number : 0;
    }
    function skillStatsForLanguage(profiles: unknown, language: string, supportedLanguages: unknown): GuardiAdaptiveSkillProfile {
        const supportedCodes = Array.isArray(supportedLanguages)
            ? supportedLanguages.filter((code): code is string => typeof code === 'string')
            : [];
        if (!profiles || typeof profiles !== 'object' || Array.isArray(profiles) ||
            typeof language !== 'string' || !supportedCodes.includes(language)) return {};
        const stats = (profiles as Record<string, unknown>)[language];
        return stats && typeof stats === 'object' && !Array.isArray(stats) ? stats as GuardiAdaptiveSkillProfile : {};
    }
    function weakestSkill(value: unknown): Omit<WeakestSkill, 'order'> | null {
        const stats = value && typeof value === 'object' ? value as Record<string, SkillEntry> : {};
        const candidates = (Object.keys(SKILL_LABELS) as SkillKey[]).map((key, index): WeakestSkill | null => {
            const entry = stats[key] && typeof stats[key] === 'object' ? stats[key] : {};
            const attempts = count(entry.attempts);
            const correct = entry.correct;
            if (attempts < 10 || !Number.isSafeInteger(correct) || (correct as number) < 0 || (correct as number) > attempts) return null;
            return { key, label: SKILL_LABELS[key], attempts, precision: (correct as number) / attempts,
                accuracy: Math.round((correct as number) / attempts * 100), order: index };
        }).filter((item): item is WeakestSkill => item !== null);
        candidates.sort((a, b) => a.precision - b.precision || b.attempts - a.attempts || a.order - b.order);
        const result = candidates[0];
        if (!result) return null;
        const { order: _order, ...skill } = result;
        return skill;
    }
    function selectSkillLesson(skill: string, lessons: unknown): SkillLesson | null {
        if (!Object.prototype.hasOwnProperty.call(SKILL_LABELS, skill) || !Array.isArray(lessons)) return null;
        const typeSkills: Record<string, SkillKey> = {
            mc: 'recognition', match: 'recognition', translate_es_target: 'translation',
            translate_target_es: 'translation', listen: 'listening', order: 'sentenceBuilding', write: 'writing'
        };
        let best: SkillLesson | null = null;
        let bestMatches = 0;
        (lessons as Array<Record<string, unknown> | null>).forEach(lesson => {
            if (!lesson || typeof lesson.unitId !== 'string' || !lesson.unitId ||
                !Number.isInteger(lesson.lessonIndex) || (lesson.lessonIndex as number) < 0 ||
                !Array.isArray(lesson.exercises)) return;
            const matches = (lesson.exercises as LessonExercise[]).filter(exercise => exercise &&
                (exercise.audioText ? 'listening' : typeSkills[String(exercise.type)]) === skill).length;
            if (matches > bestMatches) {
                bestMatches = matches;
                best = { unitId: lesson.unitId, lessonIndex: lesson.lessonIndex as number,
                    ...(typeof lesson.unitTitle === 'string' ? { unitTitle: lesson.unitTitle } : {}),
                    ...(typeof lesson.title === 'string' ? { title: lesson.title } : {}) };
            }
        });
        return best;
    }
    root.AdaptiveSkillUtils = Object.freeze({ skillStatsForLanguage, weakestSkill, selectSkillLesson });
})(window);
