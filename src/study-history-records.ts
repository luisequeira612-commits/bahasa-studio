type StudyHistoryRecordsRoot = typeof globalThis & { StudyHistoryRecords?: Readonly<GuardiStudyHistoryRecordsApi> };
(function (root: StudyHistoryRecordsRoot) {
    'use strict';
    function validDateKey(value: unknown): value is string {
        if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
        const parts = value.split('-').map(Number);
        const date = new Date(parts[0], parts[1] - 1, parts[2]);
        return date.getFullYear() === parts[0] && date.getMonth() === parts[1] - 1 && date.getDate() === parts[2];
    }
    function safeCount(value: unknown): value is number {
        return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0 && value <= 1000000000;
    }
    function emptyDay(date: string): GuardiStudyHistoryDay {
        return { date, xp: 0, lessons: 0, reviews: 0, attempts: 0, correct: 0, sessions: 0 };
    }
    function normalizeDay(value: unknown): GuardiStudyHistoryDay | null {
        if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
        const source = value as Record<string, unknown>;
        const date = source.date;
        if (!validDateKey(date)) return null;
        const day: GuardiStudyHistoryDay = { date, xp: 0, lessons: 0, reviews: 0, attempts: 0, correct: 0, sessions: 0 };
        (['xp', 'lessons', 'reviews', 'attempts', 'correct', 'sessions'] as const).forEach(key => {
            day[key] = safeCount(source[key]) ? source[key] : 0;
        });
        if (day.correct > day.attempts) day.correct = day.attempts;
        return day;
    }
    root.StudyHistoryRecords = Object.freeze({ validDateKey, safeCount, emptyDay, normalizeDay });
})(window as StudyHistoryRecordsRoot);
