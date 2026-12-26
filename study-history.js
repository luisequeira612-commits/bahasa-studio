(function (root) {
    'use strict';

    const STORAGE_PREFIX = 'guardi_study_history_';
    const MAX_DAYS = 30;
    const SKILLS = ['recognition', 'translation', 'listening', 'sentenceBuilding', 'writing'];
    const records = root.StudyHistoryRecords;
    if (!records) throw new Error('StudyHistoryRecords must load before StudyHistory.');

    /** @param {string | undefined} language @returns {string} */
    function activeLanguage(language) {
        const code = language || (root.LanguageManager && root.LanguageManager.getActiveLanguage()) || 'pt-BR';
        if (root.LanguageManager && root.LanguageManager.isSupported(code)) return code;
        return 'pt-BR';
    }

    /** @param {string | undefined} language @returns {string} */
    function storageKey(language) {
        const code = activeLanguage(language);
        return STORAGE_PREFIX + code;
    }

    /** @param {Date | number | string | null | undefined} value @returns {string} */
    function dateKey(value) {
        const date = new Date(value == null ? Date.now() : value);
        if (Number.isNaN(date.getTime())) throw new Error('Fecha de actividad no válida.');
        return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' +
            String(date.getDate()).padStart(2, '0');
    }

    /** @param {string | undefined} language @returns {GuardiStudyHistoryDay[]} */
    function read(language) {
        try {
            const key = storageKey(language);
            const raw = root.localStorage && root.localStorage.getItem(key);
            if (!raw) return [];
            const parsed = JSON.parse(raw);
            if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.days)) return [];
            const byDate = new Map();
            parsed.days.map(records.normalizeDay).filter(Boolean).forEach(day => byDate.set(day.date, day));
            return [...byDate.values()].sort((a, b) => a.date.localeCompare(b.date)).slice(-MAX_DAYS);
        } catch (_) {
            return [];
        }
    }

    /** @param {GuardiStudyHistoryDay[]} days @param {string | undefined} language @returns {boolean} */
    function write(days, language) {
        try {
            if (!root.localStorage) return false;
            root.localStorage.setItem(storageKey(language), JSON.stringify({ version: 1, days: days.slice(-MAX_DAYS) }));
            return true;
        } catch (_) {
            return false;
        }
    }

    /** @param {Date | number | string | null | undefined} now @param {(day: GuardiStudyHistoryDay) => void} updater @param {string | undefined} language @returns {boolean} */
    function update(now, updater, language) {
        const date = dateKey(now);
        const days = read(language);
        let day = days.find(entry => entry.date === date);
        if (!day) {
            day = records.emptyDay(date);
            days.push(day);
        }
        updater(day);
        const retained = days.sort((a, b) => a.date.localeCompare(b.date)).slice(-MAX_DAYS);
        return write(retained, language);
    }

    /** @param {GuardiStudyHistoryDay} day @param {'xp' | 'lessons' | 'reviews' | 'attempts' | 'correct' | 'sessions'} key @param {number} amount */
    function increment(day, key, amount) {
        const value = Number(amount);
        if (!Number.isFinite(value) || value < 0 || !records.safeCount(day[key] + Math.floor(value))) return;
        day[key] += Math.floor(value);
    }

    /** @param {'points' | 'lesson' | 'review' | string} kind @param {number} amount @param {Date | number | string | null | undefined} now @param {string | undefined} language @returns {boolean} */
    function record(kind, amount, now, language) {
        if (!['points', 'lesson', 'review'].includes(kind)) return false;
        if (kind === 'points' && (!Number.isFinite(Number(amount)) || Number(amount) < 0 || !records.safeCount(Math.floor(Number(amount))))) return false;
        return update(now, day => increment(day, kind === 'points' ? 'xp' : kind === 'lesson' ? 'lessons' : 'reviews', kind === 'points' ? amount : 1), language);
    }

    /** @param {string} skill @param {boolean} isCorrect @param {Date | number | string | null | undefined} now @param {string | undefined} language @returns {boolean} */
    function recordSkill(skill, isCorrect, now, language) {
        if (!SKILLS.includes(skill) || typeof isCorrect !== 'boolean') return false;
        return update(now, day => {
            increment(day, 'attempts', 1);
            if (isCorrect) increment(day, 'correct', 1);
        }, language);
    }

    /** @param {string} skill @param {Date | number | string | null | undefined} now @param {string | undefined} language @returns {boolean} */
    function recordSession(skill, now, language) {
        if (skill !== 'writing') return false;
        return update(now, day => increment(day, 'sessions', 1), language);
    }

    /** @param {number | undefined} count @param {Date | number | string | null | undefined} now @param {string | undefined} language @returns {GuardiStudyHistoryDay[]} */
    function getRecentDays(count, now, language) {
        const requested = Number.isInteger(count) ? Math.max(1, Math.min(MAX_DAYS, count)) : 14;
        const byDate = new Map(read(language).map(day => [day.date, day]));
        const cursor = new Date(now == null ? Date.now() : now);
        if (Number.isNaN(cursor.getTime())) throw new Error('Fecha de actividad no válida.');
        cursor.setHours(12, 0, 0, 0);
        const result = [];
        for (let offset = requested - 1; offset >= 0; offset--) {
            const date = new Date(cursor);
            date.setDate(date.getDate() - offset);
            const key = dateKey(date);
            result.push(byDate.get(key) || records.emptyDay(key));
        }
        return result;
    }

    /** @param {string | undefined} language @returns {boolean} */
    function clear(language) {
        try {
            if (root.localStorage) root.localStorage.removeItem(storageKey(language));
            return true;
        } catch (_) {
            return false;
        }
    }

    /** @returns {boolean} */
    function clearAll() {
        const languages = root.LanguageManager && typeof root.LanguageManager.list === 'function'
            ? root.LanguageManager.list().map(language => language.code)
            : ['pt-BR'];
        let success = true;
        languages.forEach(language => { if (!clear(language)) success = false; });
        return success;
    }

    root.StudyHistory = Object.freeze({
        maxDays: MAX_DAYS,
        storageKey,
        record,
        recordSkill,
        recordSession,
        getRecentDays,
        clear,
        clearAll
    });
})(typeof window !== 'undefined' ? window : globalThis);
