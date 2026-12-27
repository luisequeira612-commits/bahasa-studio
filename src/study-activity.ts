'use strict';

const DAILY_GOALS: readonly GuardiStudyDailyGoal[] = [20, 30, 50, 100];
const DEFAULT_GOAL = 30;

function isDailyGoal(value: unknown): value is GuardiStudyDailyGoal {
    return value === 20 || value === 30 || value === 50 || value === 100;
}
const records = window.StudyActivityRecords;
if (!records) throw new Error('StudyActivityRecords must load before StudyActivity.');

const SKILL_KEYS: readonly GuardiStudySkillKey[] = records.skillKeys;
const SCORED_SKILLS = SKILL_KEYS;
const dateKey = records.dateKey;
const isDateKey = records.isDateKey;
const isObject = records.isObject;
const previousDateKey = records.previousDateKey;
const safeCount = records.safeCount;
const defaultSkillStats = records.defaultSkillStats;
const normalizeSkillStats = records.normalizeSkillStats;

function markStudyDay(activity: GuardiStudyActivity, now?: Date | number | string | null): GuardiStudyActivity {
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

function createDefault(now?: Date | number | string | null): GuardiStudyActivity {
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

function normalize(value: unknown, now?: Date | number | string | null): GuardiStudyActivity {
    const source = isObject(value) ? value : {};
    const today = dateKey(now);
    const yesterday = previousDateKey(now);
    const activity: GuardiStudyActivity = {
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

function record(value: unknown, kind: 'points' | 'lesson' | 'review', amount: unknown, now?: Date | number | string | null): GuardiStudyActivity {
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

function setGoal(value: unknown, goal: unknown, now?: Date | number | string | null): GuardiStudyActivity {
    const numericGoal = Number(goal);
    if (!isDailyGoal(numericGoal)) throw new Error('Objetivo diario no válido.');
    const activity = normalize(value, now);
    activity.dailyGoal = numericGoal;
    return activity;
}

function skillForExercise(type: unknown, hasAudio = false): GuardiStudySkillKey | null {
    if (hasAudio) return 'listening';
    if (typeof type !== 'string') return null;
    const mapping: Record<string, GuardiStudySkillKey> = {
        mc: 'recognition', match: 'recognition', translate_es_target: 'translation',
        listen: 'listening', order: 'sentenceBuilding', write: 'writing'
    };
    return mapping[type] || null;
}

function recordSkill(value: unknown, skill: GuardiStudySkillKey, isCorrect: boolean, now?: Date | number | string | null): GuardiStudyActivity {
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

function recordSkillSession(value: unknown, skill: 'writing' | 'conversation', now?: Date | number | string | null): GuardiStudyActivity {
    if (skill !== 'writing' && skill !== 'conversation') throw new Error('Sesión de práctica no válida.');
    const activity = normalize(value, now);
    markStudyDay(activity, now);
    if (!safeCount(activity.skillStats[skill].sessions + 1)) throw new Error('Contador de habilidad no válido.');
    activity.skillStats[skill].sessions += 1;
    return activity;
}

function validateBackup(value: unknown, now?: Date | number | string | null): GuardiStudyActivity {
    if (value === undefined || value === null) return createDefault(now);
    if (!isObject(value)) throw new Error('Actividad diaria no válida.');
    if (value.dailyGoal !== undefined && !isDailyGoal(value.dailyGoal)) throw new Error('Objetivo diario no válido.');
    if (value.todayDate !== undefined && !isDateKey(value.todayDate)) throw new Error('Fecha diaria no válida.');
    if (value.lastStudyDate !== undefined && value.lastStudyDate !== null && !isDateKey(value.lastStudyDate)) {
        throw new Error('Fecha de racha no válida.');
    }
    if (value.skillStats !== undefined) {
        if (!isObject(value.skillStats)) throw new Error('Perfil de habilidades no válido.');
        const skillStats = value.skillStats;
        SKILL_KEYS.forEach(skill => {
            const stats = skillStats[skill];
            if (stats === undefined) return;
            if (!isObject(stats)) throw new Error('Estadísticas de habilidad no válidas.');
            for (const key of ['attempts', 'correct', 'incorrect', 'sessions']) {
                if (stats[key] !== undefined && !safeCount(stats[key])) throw new Error('Contador de habilidad no válido.');
            }
            const correct = safeCount(stats.correct) ? stats.correct : 0;
            const incorrect = safeCount(stats.incorrect) ? stats.incorrect : 0;
            const attempts = safeCount(stats.attempts) ? stats.attempts : 0;
            if (correct + incorrect > attempts) throw new Error('Intentos de habilidad incoherentes.');
        });
    }
    for (const key of ['todayXp', 'todayLessons', 'todayReviews', 'currentStreak', 'longestStreak']) {
        if (value[key] !== undefined && !safeCount(value[key])) throw new Error('Contador de actividad no válido.');
    }
    return normalize(value, now);
}

window.StudyActivity = {
    dailyGoals: DAILY_GOALS.slice(),
    dateKey,
    createDefault,
    normalize,
    record,
    setGoal,
    skillKeys: SKILL_KEYS.slice(),
    skillForExercise,
    recordSkill,
    recordSkillSession,
    validateBackup,
    currentStreak: (value: unknown, now?: Date | number | string | null): number => normalize(value, now).currentStreak
};
