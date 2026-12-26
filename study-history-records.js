(function (root) {
    'use strict';

    /** @param {unknown} value @returns {value is string} */
    function validDateKey(value) {
        if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
        const parts = value.split('-').map(Number);
        const date = new Date(parts[0], parts[1] - 1, parts[2]);
        return date.getFullYear() === parts[0] && date.getMonth() === parts[1] - 1 && date.getDate() === parts[2];
    }

    /** @param {unknown} value @returns {value is number} */
    function safeCount(value) {
        return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0 && value <= 1000000000;
    }

    /** @param {string} date @returns {GuardiStudyHistoryDay} */
    function emptyDay(date) {
        return { date, xp: 0, lessons: 0, reviews: 0, attempts: 0, correct: 0, sessions: 0 };
    }

    /** @param {unknown} value @returns {GuardiStudyHistoryDay | null} */
    function normalizeDay(value) {
        if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
        const source = /** @type {Record<string, unknown>} */ (value);
        if (!validDateKey(source.date)) return null;
        /** @type {{ date: string, xp: number, lessons: number, reviews: number, attempts: number, correct: number, sessions: number }} */
        const day = emptyDay(source.date);
        ['xp', 'lessons', 'reviews', 'attempts', 'correct', 'sessions'].forEach(key => {
            day[key] = safeCount(source[key]) ? source[key] : 0;
        });
        if (day.correct > day.attempts) day.correct = day.attempts;
        return day;
    }

    root.StudyHistoryRecords = Object.freeze({ validDateKey, safeCount, emptyDay, normalizeDay });
})(typeof window !== 'undefined' ? window : globalThis);
