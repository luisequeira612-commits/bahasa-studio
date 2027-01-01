(function (root) {
    'use strict';
    async function exportProgress(input) {
        const state = input.getState();
        const srs = await input.getSrs();
        const payload = input.createBackupPayload(Object.assign(Object.assign({}, state), { srs }));
        input.download(payload);
    }
    root.BackupExportActions = Object.freeze({ exportProgress });
})(window);
