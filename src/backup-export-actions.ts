type BackupExportActionsRoot = typeof globalThis & { BackupExportActions?: GuardiBackupExportActionsApi };

(function (root: BackupExportActionsRoot) {
    'use strict';
    async function exportProgress(
        input: Parameters<GuardiBackupExportActionsApi['exportProgress']>[0]
    ): Promise<void> {
        const state = input.getState();
        const srs = await input.getSrs();
        const payload = input.createBackupPayload({
            ...state,
            srs
        });
        input.download(payload);
    }
    root.BackupExportActions = Object.freeze({ exportProgress });
})(window as BackupExportActionsRoot);
