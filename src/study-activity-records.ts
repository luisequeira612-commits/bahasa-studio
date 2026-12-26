type StudyActivityRecordsRoot = typeof globalThis & { StudyActivityRecords?: Readonly<GuardiStudyActivityRecordsApi> };
(function (root: StudyActivityRecordsRoot) {
    'use strict';
    const SKILL_KEYS: GuardiStudySkillKey[] = ['recognition', 'translation', 'listening', 'sentenceBuilding', 'writing', 'conversation'];
    function dateKey(value: Date | number | string | null | undefined): string {
        const date = new Date(value == null ? Date.now() : value);
        if (Number.isNaN(date.getTime())) throw new Error('Fecha de actividad no válida.');
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return year + '-' + month + '-' + day;
    }
    function isDateKey(value: unknown): boolean {
        if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
        const parts = value.split('-').map(Number);
        const date = new Date(parts[0], parts[1] - 1, parts[2]);
        return dateKey(date) === value;
    }
    function previousDateKey(value: Date | number | string | null | undefined): string {
        const date = new Date(value == null ? Date.now() : value);
        date.setDate(date.getDate() - 1);
        return dateKey(date);
    }
    function isObject(value: unknown): value is Record<string, unknown> {
        return Boolean(value && typeof value === 'object' && !Array.isArray(value));
    }
    function safeCount(value: unknown): value is number {
        return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0 && value <= 1000000000;
    }
    function defaultSkillStats(): GuardiStudySkillStatsMap {
        return {
            recognition: { attempts: 0, correct: 0, incorrect: 0, sessions: 0 },
            translation: { attempts: 0, correct: 0, incorrect: 0, sessions: 0 },
            listening: { attempts: 0, correct: 0, incorrect: 0, sessions: 0 },
            sentenceBuilding: { attempts: 0, correct: 0, incorrect: 0, sessions: 0 },
            writing: { attempts: 0, correct: 0, incorrect: 0, sessions: 0 },
            conversation: { attempts: 0, correct: 0, incorrect: 0, sessions: 0 }
        };
    }
    function normalizeSkillStats(value: unknown): GuardiStudySkillStatsMap {
        const source = isObject(value) ? value : {};
        const result = defaultSkillStats();
        SKILL_KEYS.forEach(skill => {
            const entry = isObject(source[skill]) ? source[skill] : {};
            const correct = safeCount(entry.correct) ? entry.correct : 0;
            const incorrect = safeCount(entry.incorrect) ? entry.incorrect : 0;
            const totalResults = correct + incorrect;
            if (!safeCount(totalResults)) return;
            const attempts = safeCount(entry.attempts) ? Math.max(entry.attempts, totalResults) : totalResults;
            if (!safeCount(attempts)) return;
            result[skill] = { attempts: attempts, correct: correct, incorrect: incorrect, sessions: safeCount(entry.sessions) ? entry.sessions : 0 };
        });
        return result;
    }
    root.StudyActivityRecords = Object.freeze({
        skillKeys: SKILL_KEYS.slice(),
        dateKey,
        isDateKey,
        previousDateKey,
        isObject,
        safeCount,
        defaultSkillStats,
        normalizeSkillStats
    });
})(window as StudyActivityRecordsRoot);
