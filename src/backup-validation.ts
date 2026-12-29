interface BackupValidationCourseWord {
    readonly id: string;
}
interface BackupValidationCourseUnit {
    readonly vocab?: readonly BackupValidationCourseWord[];
}
interface BackupValidationCourseLevel {
    readonly units: readonly BackupValidationCourseUnit[];
}
interface BackupValidationDependencies {
    readonly isLanguageAvailable: (language: string) => boolean;
    readonly levels: readonly BackupValidationCourseLevel[];
    readonly legacySrsIdAliases: Readonly<Record<string, unknown>>;
    readonly validateStudyActivity: (value: unknown, now: Date) => unknown;
    readonly now?: () => Date;
    readonly nowMs?: () => number;
}
interface BackupValidationSrsValue {
    savedForReview: boolean;
    interval: number;
    repetition: number;
    efactor: number;
    nextReview: number;
    attempts: number;
    correct: number;
    incorrect: number;
    lastReviewed: number | null;
}
interface BackupValidationResult {
    version: 3;
    language: string;
    xp: number;
    completedUnits: string[];
    completedLessons: string[];
    customUnits: unknown[];
    syllabusPos: number;
    srs: Array<{ key: string; val: BackupValidationSrsValue }>;
    studyActivity: unknown;
}
type BackupValidationApi = Readonly<{
    validateBackup(parsed: unknown, dependencies: BackupValidationDependencies): BackupValidationResult;
}>;
type BackupValidationRoot = typeof globalThis & { BackupValidation?: BackupValidationApi };

(function (global: BackupValidationRoot) {
    'use strict';
    function validateBackup(parsed: unknown, dependencies: BackupValidationDependencies): BackupValidationResult {
        const fail = (): never => { throw new Error('Formato de copia no válido.'); };
        const isObject = (value: unknown): value is Record<string, unknown> =>
            Boolean(value && typeof value === 'object' && !Array.isArray(value));
        const validText = (value: unknown, max = 500): value is string =>
            typeof value === 'string' && value.length > 0 && value.length <= max;
        const allowedFields = new Set([
            'version', 'language', 'exportedAt', 'customUnits', 'syllabusPos',
            'xp', 'completedUnits', 'completedLessons', 'studyActivity', 'srs'
        ]);
        if (!isObject(parsed)) fail();
        const backup = parsed as Record<string, unknown>;
        const xp = backup.xp as number;
        if (Object.keys(backup).some(key => !allowedFields.has(key)) ||
            backup.version !== 3 || typeof backup.xp !== 'number' ||
            !Number.isSafeInteger(backup.xp) || backup.xp < 0 || backup.xp > 1000000000) fail();

        // Historical v3 files without a language field belong to the retired Indonesian course.
        const languageValue = backup.language === undefined ? 'id' : backup.language;
        if (languageValue === 'id') {
            throw new Error('El curso de indonesio fue retirado. Esta copia v3 se conserva, pero no puede restaurarse en otro idioma.');
        }
        if (typeof languageValue !== 'string' || !dependencies.isLanguageAvailable(languageValue)) {
            throw new Error('Esta copia pertenece a un idioma cuyo curso todavía no está disponible en esta versión.');
        }
        const language = languageValue;

        if (backup.exportedAt !== undefined &&
            (typeof backup.exportedAt !== 'string' || !Number.isFinite(Date.parse(backup.exportedAt)) ||
            new Date(backup.exportedAt).toISOString() !== backup.exportedAt)) fail();

        const completedUnitsValue = backup.completedUnits === undefined ? [] : backup.completedUnits;
        if (!Array.isArray(completedUnitsValue) || completedUnitsValue.length > 200 ||
            completedUnitsValue.some(id => !validText(id, 100)) ||
            new Set(completedUnitsValue).size !== completedUnitsValue.length) fail();
        const completedUnits = completedUnitsValue as string[];

        const completedLessonsValue = backup.completedLessons === undefined ? [] : backup.completedLessons;
        if (!Array.isArray(completedLessonsValue) || completedLessonsValue.length > 1000 ||
            completedLessonsValue.some(id => !validText(id, 120)) ||
            new Set(completedLessonsValue).size !== completedLessonsValue.length) fail();
        const completedLessons = completedLessonsValue as string[];

        const customRaw = backup.customUnits === undefined ? [] : backup.customUnits;
        if (!Array.isArray(customRaw) || customRaw.length !== 0) {
            throw new Error('Las lecciones personalizadas de versiones anteriores ya no se pueden restaurar.');
        }
        const customUnits: unknown[] = [];

        const knownIds = new Set([
            ...dependencies.levels.flatMap(level =>
                level.units.flatMap(unit => (unit.vocab || []).map(word => word.id))
            ),
            ...customUnits.flatMap(unit => isObject(unit) && Array.isArray(unit.vocab)
                ? unit.vocab.filter(isObject).map(word => word.id).filter((id): id is string => typeof id === 'string')
                : []),
            ...Object.keys(dependencies.legacySrsIdAliases)
        ]);

        const rawSrsValue = backup.srs === undefined ? [] : backup.srs;
        if (!Array.isArray(rawSrsValue) || rawSrsValue.length > 10000) fail();
        const rawSrs = rawSrsValue as unknown[];
        const seenSrs = new Set<string>();
        const srs: BackupValidationResult['srs'] = [];
        for (const itemValue of rawSrs) {
            if (!isObject(itemValue)) fail();
            const item = itemValue as Record<string, unknown>;
            if (typeof item.key !== 'string' || !item.key || !isObject(item.val)) fail();
            const key = item.key as string;
            if (!knownIds.has(key)) continue;
            if (seenSrs.has(key)) fail();
            seenSrs.add(key);
            const value = item.val as Record<string, unknown>;
            const num = (field: string, fallback: number, min = 0, max = 1000000000): number => {
                if (value[field] === undefined) return fallback;
                const raw = value[field];
                if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < min || raw > max) fail();
                return raw as number;
            };
            const count = (field: string): number => {
                if (value[field] === undefined) return 0;
                const raw = value[field];
                if (typeof raw !== 'number' || !Number.isSafeInteger(raw) || raw < 0 || raw > 10000000) fail();
                return raw as number;
            };
            const attempts = count('attempts');
            const correct = count('correct');
            const incorrect = count('incorrect');
            if (correct + incorrect > attempts) fail();
            if (value.savedForReview !== undefined && typeof value.savedForReview !== 'boolean') fail();
            const lastReviewedValue = value.lastReviewed;
            const lastReviewed = lastReviewedValue === null || lastReviewedValue === undefined ? null : lastReviewedValue;
            if (lastReviewed !== null &&
                (typeof lastReviewed !== 'number' || !Number.isFinite(lastReviewed) || lastReviewed < 0)) fail();
            srs.push({
                key,
                val: {
                    savedForReview: value.savedForReview === true,
                    interval: num('interval', 0, 0, 1000000),
                    repetition: count('repetition'),
                    efactor: num('efactor', 2.5, 1.3, 5),
                    nextReview: num('nextReview', dependencies.nowMs ? dependencies.nowMs() : Date.now(), 0, Number.MAX_SAFE_INTEGER),
                    attempts,
                    correct,
                    incorrect,
                    lastReviewed: lastReviewed as number | null
                }
            });
        }

        if (backup.syllabusPos !== undefined &&
            (typeof backup.syllabusPos !== 'number' || !Number.isSafeInteger(backup.syllabusPos) ||
            backup.syllabusPos < 0 || backup.syllabusPos > 1000)) fail();
        const syllabusPos = backup.syllabusPos === undefined ? 0 : backup.syllabusPos as number;
        const studyActivity = dependencies.validateStudyActivity(
            backup.studyActivity,
            dependencies.now ? dependencies.now() : new Date()
        );
        return {
            version: 3,
            language,
            xp,
            completedUnits,
            completedLessons,
            customUnits,
            syllabusPos,
            srs,
            studyActivity
        };
    }
    global.BackupValidation = Object.freeze({ validateBackup });
})(window as BackupValidationRoot);
