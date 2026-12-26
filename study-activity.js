(function () {
    'use strict';

    /** @type {readonly GuardiStudyDailyGoal[]} */
    const DAILY_GOALS = [20, 30, 50, 100];
    const DEFAULT_GOAL = 30;

    /** @param {unknown} value @returns {value is GuardiStudyDailyGoal} */
    function isDailyGoal(value) {
        return value === 20 || value === 30 || value === 50 || value === 100;
    }
    const records = window.StudyActivityRecords;
    if (!records) throw new Error('StudyActivityRecords must load before StudyActivity.');

    const SKILL_KEYS = records.skillKeys;
    const SCORED_SKILLS = SKILL_KEYS;

    const dateKey = records.dateKey;
    const isDateKey = records.isDateKey;
    const isObject = records.isObject;
    const previousDateKey = records.previousDateKey;
    const safeCount = records.safeCount;
    const defaultSkillStats = records.defaultSkillStats;
    const normalizeSkillStats = records.normalizeSkillStats;

    /** @param {GuardiStudyActivity} activity @param {Date | number | string | null | undefined} now @returns {GuardiStudyActivity} */
    function markStudyDay(activity, now) {
        const today = dateKey(now);
        const yesterday = previousDateKey(now);
        if (activity.lastStudyDate !== today) {
            const nextStreak = activity.lastStudyDate === yesterday ? activity.currentStreak + 1 : 1;
            if (!safeCount(nextStreak)) throw new Error('Contador de actividad no válido.');
            activity.currentStreak = nextStreak;
            activity.lastStudyDate = today;
        }
        activity.longestStreak = Math.max(activity.longestStreak, activity.currentStreak);
        return activity;
    }

    /** @param {Date | number | string | null | undefined} now @returns {GuardiStudyActivity} */
    function createDefault(now) {
        return {
            dailyGoal: DEFAULT_GOAL,
            todayDate: dateKey(now),
            todayXp: 0,
            todayLessons: 0,
            todayReviews: 0,
            lastStudyDate: null,
            currentStreak: 0,
            longestStreak: 0,
            skillStats: defaultSkillStats()
        };
    }

    /** @param {unknown} value @param {Date | number | string | null | undefined} now @returns {GuardiStudyActivity} */
    function normalize(value, now) {
        const source = isObject(value) ? value : {};
        const today = dateKey(now);
        const yesterday = previousDateKey(now);
        const activity = {
            dailyGoal: isDailyGoal(source.dailyGoal) ? source.dailyGoal : DEFAULT_GOAL,
            todayDate: typeof source.todayDate === 'string' && isDateKey(source.todayDate) ? source.todayDate : today,
            todayXp: safeCount(source.todayXp) ? source.todayXp : 0,
            todayLessons: safeCount(source.todayLessons) ? source.todayLessons : 0,
            todayReviews: safeCount(source.todayReviews) ? source.todayReviews : 0,
            lastStudyDate: source.lastStudyDate === null || source.lastStudyDate === undefined || (typeof source.lastStudyDate === 'string' && isDateKey(source.lastStudyDate))
                ? (typeof source.lastStudyDate === 'string' && source.lastStudyDate ? source.lastStudyDate : null) : null,
            currentStreak: safeCount(source.currentStreak) ? source.currentStreak : 0,
            longestStreak: safeCount(source.longestStreak) ? source.longestStreak : 0,
            skillStats: normalizeSkillStats(source.skillStats)
        };
        if (activity.todayDate !== today) {
            activity.todayDate = today;
            activity.todayXp = 0;
            activity.todayLessons = 0;
            activity.todayReviews = 0;
        }
        if (activity.lastStudyDate !== today && activity.lastStudyDate !== yesterday) activity.currentStreak = 0;
        activity.longestStreak = Math.max(activity.longestStreak, activity.currentStreak);
        return activity;
    }

    /** @param {unknown} value @param {'points' | 'lesson' | 'review'} kind @param {unknown} amount @param {Date | number | string | null | undefined} now @returns {GuardiStudyActivity} */
    function record(value, kind, amount, now) {
        const activity = normalize(value, now);
        if (!['points', 'lesson', 'review'].includes(kind)) throw new Error('Tipo de actividad no válido.');
        markStudyDay(activity, now);
        if (kind === 'points') {
            const points = Number(amount);
            if (!Number.isFinite(points) || points < 0) throw new Error('Los puntos diarios no son válidos.');
            const nextXp = activity.todayXp + Math.floor(points);
            if (!safeCount(nextXp)) throw new Error('Contador de actividad no válido.');
            activity.todayXp = nextXp;
        } else if (kind === 'lesson') {
            const nextLessons = activity.todayLessons + 1;
            if (!safeCount(nextLessons)) throw new Error('Contador de actividad no válido.');
            activity.todayLessons = nextLessons;
        } else if (kind === 'review') {
            const nextReviews = activity.todayReviews + 1;
            if (!safeCount(nextReviews)) throw new Error('Contador de actividad no válido.');
            activity.todayReviews = nextReviews;
        }
        activity.longestStreak = Math.max(activity.longestStreak, activity.currentStreak);
        return activity;
    }

    /** @param {unknown} value @param {unknown} goal @param {Date | number | string | null | undefined} now @returns {GuardiStudyActivity} */
    function setGoal(value, goal, now) {
        const numericGoal = Number(goal);
        if (!isDailyGoal(numericGoal)) throw new Error('Objetivo diario no válido.');
        const activity = normalize(value, now);
        activity.dailyGoal = numericGoal;
        return activity;
    }

    /** @param {unknown} type @param {boolean} [hasAudio] @returns {GuardiStudySkillKey | null} */
    function skillForExercise(type, hasAudio) {
        if (hasAudio) return 'listening';
        if (typeof type !== 'string') return null;
        const mapping = { mc: 'recognition', match: 'recognition', translate_es_target: 'translation', listen: 'listening', order: 'sentenceBuilding', write: 'writing' };
        return mapping[type] || null;
    }

    /** @param {unknown} value @param {GuardiStudySkillKey} skill @param {boolean} isCorrect @param {Date | number | string | null | undefined} now @returns {GuardiStudyActivity} */
    function recordSkill(value, skill, isCorrect, now) {
        if (!SCORED_SKILLS.includes(skill)) throw new Error('Habilidad de práctica no válida.');
        if (typeof isCorrect !== 'boolean') throw new Error('Resultado de práctica no válido.');
        const activity = normalize(value, now);
        markStudyDay(activity, now);
        const stats = activity.skillStats[skill];
        if (!safeCount(stats.attempts + 1) || !safeCount((isCorrect ? stats.correct : stats.incorrect) + 1)) {
            throw new Error('Contador de habilidad no válido.');
        }
        stats.attempts += 1;
        if (isCorrect) stats.correct += 1;
        else stats.incorrect += 1;
        return activity;
    }

    /** @param {unknown} value @param {'writing' | 'conversation'} skill @param {Date | number | string | null | undefined} now @returns {GuardiStudyActivity} */
    function recordSkillSession(value, skill, now) {
        if (skill !== 'writing' && skill !== 'conversation') throw new Error('Sesión de práctica no válida.');
        const activity = normalize(value, now);
        markStudyDay(activity, now);
        if (!safeCount(activity.skillStats[skill].sessions + 1)) throw new Error('Contador de habilidad no válido.');
        activity.skillStats[skill].sessions += 1;
        return activity;
    }

    /** @param {unknown} value @param {Date | number | string | null | undefined} now @returns {GuardiStudyActivity} */
    function validateBackup(value, now) {
        if (value === undefined || value === null) return createDefault(now);
        if (!isObject(value)) throw new Error('Actividad diaria no válida.');
        if (value.dailyGoal !== undefined && !isDailyGoal(value.dailyGoal)) throw new Error('Objetivo diario no válido.');
        if (value.todayDate !== undefined && !isDateKey(value.todayDate)) throw new Error('Fecha diaria no válida.');
        if (value.lastStudyDate !== undefined && value.lastStudyDate !== null && !isDateKey(value.lastStudyDate)) {
            throw new Error('Fecha de racha no válida.');
        }
        if (value.skillStats !== undefined) {
            if (!isObject(value.skillStats)) throw new Error('Perfil de habilidades no válido.');
            SKILL_KEYS.forEach(skill => {
                const stats = value.skillStats[skill];
                if (stats === undefined) return;
                if (!isObject(stats)) throw new Error('Estadísticas de habilidad no válidas.');
                for (const key of ['attempts', 'correct', 'incorrect', 'sessions']) {
                    if (stats[key] !== undefined && !safeCount(stats[key])) throw new Error('Contador de habilidad no válido.');
                }
                const correct = safeCount(stats.correct) ? stats.correct : 0;
                const incorrect = safeCount(stats.incorrect) ? stats.incorrect : 0;
                const attempts = safeCount(stats.attempts) ? stats.attempts : 0;
                if (correct + incorrect > attempts) {
                    throw new Error('Intentos de habilidad incoherentes.');
                }
            });
        }
        for (const key of ['todayXp', 'todayLessons', 'todayReviews', 'currentStreak', 'longestStreak']) {
            if (value[key] !== undefined && !safeCount(value[key])) throw new Error('Contador de actividad no válido.');
        }
        return normalize(value, now);
    }

    window.StudyActivity = {
        dailyGoals: DAILY_GOALS.slice(),
        dateKey: dateKey,
        createDefault: createDefault,
        normalize: normalize,
        record: record,
        setGoal: setGoal,
        skillKeys: SKILL_KEYS.slice(),
        skillForExercise: skillForExercise,
        recordSkill: recordSkill,
        recordSkillSession: recordSkillSession,
        validateBackup: validateBackup,
        currentStreak: function (value, now) { return normalize(value, now).currentStreak; }
    };
})();