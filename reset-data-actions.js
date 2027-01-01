(function (root) {
    'use strict';
    function resetAllData(input) {
        if (!input.confirmReset())
            return;
        input.clearStudyHistory();
        input.deleteDatabase();
        input.reload();
    }
    root.ResetDataActions = Object.freeze({ resetAllData });
})(window);
