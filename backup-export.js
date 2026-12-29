(function (global) {
    'use strict';
    function createBackupPayload(input) {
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
})(window);
