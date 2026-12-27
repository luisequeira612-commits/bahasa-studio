interface GuardiProgressionWord { id: string; [key: string]: unknown; }
interface GuardiProgressionExercise { vocabId?: string; [key: string]: unknown; }
interface GuardiAuthoredLesson {
    title?: string; objective?: string; grammar?: string;
    vocabIds?: string[]; reviewVocabIds?: string[]; exercises?: GuardiProgressionExercise[];
}
interface GuardiUnitLesson {
    index: number; title: string; grammar: string; exercises: GuardiProgressionExercise[];
    newVocab: readonly GuardiProgressionWord[]; reviewVocab: readonly GuardiProgressionWord[];
    vocab: readonly GuardiProgressionWord[];
}
interface GuardiAssessmentItem {
    vocabId: string; type: 'mc'; prompt: string; options: string[]; answer: number; explanation: string;
}
type GuardiAdaptedEntry = { word: GuardiProgressionWord; vocabulary: GuardiAdaptedVocabulary & { text: string; translation: string } };
type GuardiProgressionApp = { completedUnits: string[]; completedLessons: string[]; selectedLearningLevel: string };

function progressionApp(): GuardiProgressionApp {
    return App as unknown as GuardiProgressionApp;
}
function isAdaptedEntry(entry: { word: GuardiProgressionWord; vocabulary: GuardiAdaptedVocabulary | null }): entry is GuardiAdaptedEntry {
    return Boolean(entry.vocabulary && entry.vocabulary.text && entry.vocabulary.translation);
}
function isProgressionWord(word: GuardiProgressionWord | undefined): word is GuardiProgressionWord {
    return Boolean(word);
}

function buildUnitAssessmentItems(unit: GuardiCourseUnit | null | undefined): GuardiAssessmentItem[] {
    if (!unit || !Array.isArray(unit.vocab) || unit.vocab.length < 3) return [];
    const language = LanguageManager.getActiveLanguage();
    const adapted = (unit.vocab as readonly GuardiProgressionWord[]).map(word => ({ word, vocabulary: CurriculumLoader.adaptVocabulary(word, language) }))
        .filter(isAdaptedEntry);
    const meanings = [...new Set(adapted.map(entry => entry.vocabulary.translation.trim()).filter(Boolean))];
    return adapted.map((entry, index) => {
        const target = entry.vocabulary.text, translation = entry.vocabulary.translation;
        const distractors = meanings.filter(meaning => meaning !== translation);
        const options = distractors.slice(index % Math.max(1, distractors.length), index % Math.max(1, distractors.length) + 3);
        const answer = index % (options.length + 1);
        options.splice(answer, 0, translation);
        return { vocabId: entry.word.id, type: 'mc', prompt: '¿Qué significa «' + target + '»?', options, answer,
            explanation: '«' + target + '» significa «' + translation + '».' };
    });
}

function buildUnitLessons(unit: GuardiCourseUnit | null | undefined): GuardiUnitLesson[] {
    if (!unit || !Array.isArray(unit.vocab) ||
        (!unit.vocab.length && !(Array.isArray(unit.lessons) && unit.lessons.length))) return [];
    const vocabularyById = new Map(CourseData.levels.flatMap(level => level.units)
        .flatMap(entry => (entry.vocab || []) as readonly GuardiProgressionWord[]).map(word => [word.id, word] as const));
    if (Array.isArray(unit.lessons) && unit.lessons.length) {
        return (unit.lessons as readonly GuardiAuthoredLesson[]).map((lesson, index) => {
            const lessonVocab = (lesson.vocabIds || []).map(id => vocabularyById.get(id)).filter(isProgressionWord);
            const reviewVocab = (lesson.reviewVocabIds || []).map(id => vocabularyById.get(id)).filter(isProgressionWord);
            return { index, title: lesson.title || 'Lección ' + (index + 1), newVocab: lessonVocab,
                reviewVocab, vocab: [...reviewVocab, ...lessonVocab],
                grammar: [lesson.objective, lesson.grammar].filter(Boolean).join(' '),
                exercises: Array.isArray(lesson.exercises) ? lesson.exercises : [] };
        });
    }
    const language = LanguageManager.getActiveLanguage();
    const locale = LanguageManager.getLocale(language) || 'und';
    const adapted = (unit.vocab as readonly GuardiProgressionWord[]).map(word => ({ word, vocabulary: CurriculumLoader.adaptVocabulary(word, language) }))
        .filter(isAdaptedEntry);
    const authoredExercises = Array.isArray(unit.exercises) ? (unit.exercises as GuardiProgressionExercise[]).slice() : [];
    const practiced = new Set(authoredExercises.map(exercise => exercise.vocabId));
    const reinforcement = adapted.filter(entry => !practiced.has(entry.word.id)).map((entry, index) => {
        const target = entry.vocabulary.text, translation = entry.vocabulary.translation;
        if (index % 2 === 0) {
            const meanings = [...new Set(adapted.map(item => item.vocabulary.translation).filter(value => value !== translation))].slice(0, 3);
            const options = ExerciseShuffle.shuffleArray([translation, ...meanings]);
            return { vocabId: entry.word.id, type: 'mc', generated: true,
                prompt: '¿Qué significa «' + target + '»?', options, answer: options.indexOf(translation),
                explanation: '«' + target + '» significa «' + translation + '».' };
        }
        return { vocabId: entry.word.id, type: 'fill', generated: true,
            prompt: 'Traduce al idioma objetivo: «' + translation + '»', answer: target, answerLocale: locale,
            explanation: 'La respuesta es «' + target + '» («' + translation + '»).' };
    });
    return [{ index: 0, title: 'Lección única', newVocab: unit.vocab as readonly GuardiProgressionWord[], reviewVocab: [],
        vocab: unit.vocab as readonly GuardiProgressionWord[], grammar: (unit.grammar as string | undefined) || '', exercises: [...authoredExercises, ...reinforcement] }];
}

const { unitLessonProgressKey, isUnitAssessmentPassed } = UnitProgressUtils;

function hasUnitFinalAssessment(level: GuardiCourseLevel | null | undefined, unit: GuardiCourseUnit): boolean {
    return Boolean(level && ['A1', 'B1'].includes(level.id) && buildUnitAssessmentItems(unit).length);
}

function getUnitProgressState(level: GuardiCourseLevel | null | undefined, unit: GuardiCourseUnit,
    completedUnits = progressionApp().completedUnits, completedLessons = progressionApp().completedLessons): GuardiCourseUnitProgress {
    const lessons = buildUnitLessons(unit);
    const approved = Array.isArray(completedUnits) && completedUnits.includes(unit.id);
    const completedLessonCount = approved ? lessons.length : lessons.filter(lesson =>
        Array.isArray(completedLessons) && completedLessons.includes(unitLessonProgressKey(unit.id, lesson.index))
    ).length;
    const allLessonsComplete = lessons.length > 0 && completedLessonCount === lessons.length;
    const requiresAssessment = hasUnitFinalAssessment(level, unit);
    return {
        lessons,
        completedLessonCount,
        allLessonsComplete,
        requiresAssessment,
        completed: approved || (allLessonsComplete && !requiresAssessment),
        approved
    };
}

function getEmergencyUnitSkips(): string[] {
    try {
        const id = localStorage.getItem('bahasaStudioUnitSkipId');
        return id ? [id] : [];
    } catch (error) {
        return [];
    }
}

function isUnitUnlocked(level: GuardiCourseLevel | null | undefined, unit: GuardiCourseUnit,
    completedUnits = progressionApp().completedUnits, completedLessons = progressionApp().completedLessons,
    skipIds = getEmergencyUnitSkips()): boolean {
    if (!level) return false;
    if (level.id === 'A2' && !A2_RELEASE_ENABLED) return false;
    const progress = getUnitProgressState(level, unit, completedUnits, completedLessons);
    if (progress.completed || (level.id !== 'B2' && Array.isArray(skipIds) && skipIds.includes(unit.id))) return true;
    const levels = CourseData.levels;
    const levelIndex = levels.findIndex(entry => entry.id === level.id);
    const unitIndex = level.units.findIndex(entry => entry.id === unit.id);
    if (levelIndex < 0 || unitIndex < 0) return false;
    if (level.id === 'B2') {
        const previousLevel = levels[levelIndex - 1];
        const previousUnit = previousLevel && previousLevel.units[previousLevel.units.length - 1];
        if (unitIndex === 0) return Boolean(previousUnit && getUnitProgressState(previousLevel, previousUnit, completedUnits, completedLessons).completed);
        return unitIndex > 0 && getUnitProgressState(level, level.units[unitIndex - 1], completedUnits, completedLessons).completed;
    }
    if (unitIndex > 0) {
        return getUnitProgressState(level, level.units[unitIndex - 1], completedUnits, completedLessons).completed;
    }
    if (levelIndex === 0) return true;
    const previousLevel = levels[levelIndex - 1];
    const previousUnit = previousLevel.units[previousLevel.units.length - 1];
    return Boolean(previousUnit && getUnitProgressState(previousLevel, previousUnit, completedUnits, completedLessons).completed);
}

function getCurrentLearningLevelId(completedUnits = progressionApp().completedUnits,
    completedLessons = progressionApp().completedLessons, skipIds = getEmergencyUnitSkips()): string {
    const skippedUnit = Array.isArray(skipIds) && skipIds.length ? CourseData.levels.find(level => level.units.some(unit => unit.id === skipIds[0])) : null;
    if (skippedUnit && skippedUnit.id !== 'B2' && (skippedUnit.id !== 'A2' || A2_RELEASE_ENABLED)) return skippedUnit.id;
    let lastCompletedLevel = 'A1';
    for (let index = 0; index < CourseData.levels.length; index++) {
        const level = CourseData.levels[index];
        if (level.id === 'A2' && !A2_RELEASE_ENABLED) continue;
        if (level.id === 'B2') {
            const previousLevel = CourseData.levels[index - 1];
            const previousUnit = previousLevel && previousLevel.units[previousLevel.units.length - 1];
            return previousUnit && getUnitProgressState(previousLevel, previousUnit, completedUnits, completedLessons).completed
                ? 'B2' : lastCompletedLevel;
        }
        const current = level.units.find(unit =>
            isUnitUnlocked(level, unit, completedUnits, completedLessons) &&
            !getUnitProgressState(level, unit, completedUnits, completedLessons).completed
        );
        if (current) return level.id;
        if (level.units.length && level.units.every(unit =>
            getUnitProgressState(level, unit, completedUnits, completedLessons).completed
        )) lastCompletedLevel = level.id;
    }
    return lastCompletedLevel;
}

function syncLearningLevelAfterUnitCompletion(unitId: string): boolean {
    const level = CourseData.levels.find(entry => entry.units.some(unit => unit.id === unitId));
    if (!level || !level.units.length || level.units[level.units.length - 1].id !== unitId) return false;
    const nextLevelId = getCurrentLearningLevelId();
    if (nextLevelId === level.id) return false;
    progressionApp().selectedLearningLevel = nextLevelId;
    return true;
}
