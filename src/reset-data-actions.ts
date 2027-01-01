type ResetDataActionsRoot = typeof globalThis & { ResetDataActions?: GuardiResetDataActionsApi };

(function (root: ResetDataActionsRoot) {
    'use strict';
    function resetAllData(
        input: Parameters<GuardiResetDataActionsApi['resetAllData']>[0]
    ): void {
        if (!input.confirmReset()) return;
        input.clearStudyHistory();
        input.deleteDatabase();
        input.reload();
    }
    root.ResetDataActions = Object.freeze({ resetAllData });
})(window as ResetDataActionsRoot);
