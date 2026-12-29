interface BackupExportInput {
    readonly language: string;
    readonly xp: number;
    readonly completedUnits: readonly string[];
    readonly completedLessons: readonly string[];
    readonly studyActivity: unknown;
    readonly srs: readonly unknown[];
    readonly exportedAt: string;
}
interface BackupExportPayload {
    readonly version: 3;
    readonly language: string;
    readonly customUnits: [];
    readonly syllabusPos: 0;
    readonly xp: number;
    readonly completedUnits: readonly string[];
    readonly completedLessons: readonly string[];
    readonly studyActivity: unknown;
    readonly srs: readonly unknown[];
    readonly exportedAt: string;
}
type BackupExportApi = Readonly<{
    createBackupPayload(input: BackupExportInput): BackupExportPayload;
}>;
type BackupExportRoot = typeof globalThis & { BackupExport?: BackupExportApi };

(function (global: BackupExportRoot) {
    'use strict';
    function createBackupPayload(input: BackupExportInput): BackupExportPayload {
        return {
            version: 3,
            language: input.language,
            customUnits: [],
            syllabusPos: 0,
            xp: input.xp,
            completedUnits: input.completedUnits,
            completedLessons: input.completedLessons,
            studyActivity: input.studyActivity,
            srs: input.srs,
            exportedAt: input.exportedAt
        };
    }
    global.BackupExport = Object.freeze({ createBackupPayload });
})(window as BackupExportRoot);
