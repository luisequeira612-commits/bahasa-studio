(function (root: Window) {
    'use strict';
    const STORAGE_PREFIX = 'guardi_study_history_';
    const MAX_DAYS = 30;
    const SKILLS = ['recognition', 'translation', 'listening', 'sentenceBuilding', 'writing'];
    const records = root.StudyHistoryRecords;
    if (!records) throw new Error('StudyHistoryRecords must load before StudyHistory.');
    function activeLanguage(language?: string): string {
        const code = language || (root.LanguageManager && root.LanguageManager.getActiveLanguage()) || 'pt-BR';
        if (root.LanguageManager && root.LanguageManager.isSupported(code)) return code;
        return 'pt-BR';
    }
    function storageKey(language?: string): string { return STORAGE_PREFIX + activeLanguage(language); }
    function dateKey(value?: Date | number | string | null): string {
        const date = new Date(value == null ? Date.now() : value);
        if (Number.isNaN(date.getTime())) throw new Error('Fecha de actividad no válida.');
        return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' +
            String(date.getDate()).padStart(2, '0');
    }
    function read(language?: string): GuardiStudyHistoryDay[] {
        try {
            const raw = root.localStorage && root.localStorage.getItem(storageKey(language));
            if (!raw) return [];
            const parsed: unknown = JSON.parse(raw);
            if (!parsed || typeof parsed !== 'object' || (parsed as {version?:number}).version !== 1 ||
                !Array.isArray((parsed as {days?:unknown}).days)) return [];
            const byDate = new Map<string, GuardiStudyHistoryDay>();
            ((parsed as {days: unknown[]}).days).map(records.normalizeDay).filter((day): day is GuardiStudyHistoryDay => !!day)
                .forEach(day => byDate.set(day.date, day));
            return [...byDate.values()].sort((a, b) => a.date.localeCompare(b.date)).slice(-MAX_DAYS);
        } catch (_) { return []; }
    }
    function write(days: GuardiStudyHistoryDay[], language?: string): boolean {
        try {
            if (!root.localStorage) return false;
            root.localStorage.setItem(storageKey(language), JSON.stringify({ version: 1, days: days.slice(-MAX_DAYS) }));
            return true;
        } catch (_) { return false; }
    }
    function update(now: Date | number | string | null | undefined, updater: (day: GuardiStudyHistoryDay) => void, language?: string): boolean {
        const date = dateKey(now);
        const days = read(language);
        let day = days.find(entry => entry.date === date);
        if (!day) { day = records.emptyDay(date); days.push(day); }
        updater(day);
        return write(days.sort((a, b) => a.date.localeCompare(b.date)).slice(-MAX_DAYS), language);
    }
    function increment(day: GuardiStudyHistoryDay, key: keyof Omit<GuardiStudyHistoryDay, 'date'>, amount: number): void {
        const value = Number(amount);
        if (!Number.isFinite(value) || value < 0 || !records.safeCount(day[key] + Math.floor(value))) return;
        day[key] += Math.floor(value);
    }
    function record(kind: string, amount: number, now?: Date | number | string | null, language?: string): boolean {
        if (!['points', 'lesson', 'review'].includes(kind)) return false;
        if (kind === 'points' && (!Number.isFinite(Number(amount)) || Number(amount) < 0 || !records.safeCount(Math.floor(Number(amount))))) return false;
        const key = kind === 'points' ? 'xp' : kind === 'lesson' ? 'lessons' : 'reviews';
        return update(now, day => increment(day, key, kind === 'points' ? amount : 1), language);
    }
    function recordSkill(skill: string, isCorrect: boolean, now?: Date | number | string | null, language?: string): boolean {
        if (!SKILLS.includes(skill) || typeof isCorrect !== 'boolean') return false;
        return update(now, day => { increment(day, 'attempts', 1); if (isCorrect) increment(day, 'correct', 1); }, language);
    }
    function recordSession(skill: string, now?: Date | number | string | null, language?: string): boolean {
        if (skill !== 'writing') return false;
        return update(now, day => increment(day, 'sessions', 1), language);
    }
    function getRecentDays(count?: number, now?: Date | number | string | null, language?: string): GuardiStudyHistoryDay[] {
        const requested = Number.isInteger(count) ? Math.max(1, Math.min(MAX_DAYS, count as number)) : 14;
        const byDate = new Map(read(language).map(day => [day.date, day]));
        const cursor = new Date(now == null ? Date.now() : now);
        if (Number.isNaN(cursor.getTime())) throw new Error('Fecha de actividad no válida.');
        cursor.setHours(12, 0, 0, 0);
        const result: GuardiStudyHistoryDay[] = [];
        for (let offset = requested - 1; offset >= 0; offset--) {
            const date = new Date(cursor); date.setDate(date.getDate() - offset);
            const key = dateKey(date); result.push(byDate.get(key) || records.emptyDay(key));
        }
        return result;
    }
    function clear(language?: string): boolean {
        try { if (root.localStorage) root.localStorage.removeItem(storageKey(language)); return true; }
        catch (_) { return false; }
    }
    function clearAll(): boolean {
        const languages = root.LanguageManager && typeof root.LanguageManager.list === 'function'
            ? root.LanguageManager.list().map(language => language.code) : ['pt-BR'];
        let success = true; languages.forEach(language => { if (!clear(language)) success = false; });
        return success;
    }
    root.StudyHistory = Object.freeze({ maxDays: MAX_DAYS, storageKey, record, recordSkill, recordSession, getRecentDays, clear, clearAll });
})(window);
