(function (root) {
    'use strict';
    function openToolsSheet(_documentRef, event, state, openSheet) {
        if (event) event.stopPropagation();
        const currentTarget = event && event.currentTarget ? event.currentTarget : null;
        state.setReturnFocus(currentTarget);
        openSheet('learningToolsSheetOverlay');
    }
    function openToolFromSheet(id, closeSheet, toggleTool) {
        closeSheet('learningToolsSheetOverlay');
        root.setTimeout(function () { toggleTool(id); }, 0);
    }
    function open(documentRef, overlayId) {
        const overlay = documentRef.getElementById(overlayId);
        const sheet = overlay && overlay.querySelector('.learning-action-sheet');
        if (!overlay || !sheet)
            return;
        overlay.classList.remove('is-closing');
        overlay.hidden = false;
        documentRef.body.classList.add('learning-action-sheet-open');
        const closeButton = sheet.querySelector('.learning-sheet-close');
        if (closeButton)
            closeButton.focus();
    }
    function close(documentRef, overlayId, state) {
        const overlay = documentRef.getElementById(overlayId);
        const returnFocus = state.getReturnFocus();
        if (!overlay || overlay.hidden) {
            if (returnFocus && typeof returnFocus.focus === 'function')
                returnFocus.focus();
            return;
        }
        const finish = function () {
            overlay.hidden = true;
            overlay.classList.remove('is-closing');
            documentRef.body.classList.remove('learning-action-sheet-open');
            const focusTarget = state.getReturnFocus();
            state.setReturnFocus(null);
            if (focusTarget && typeof focusTarget.focus === 'function')
                focusTarget.focus();
        };
        if (root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            finish();
            return;
        }
        overlay.classList.add('is-closing');
        root.setTimeout(finish, 180);
    }
    function handleBackdrop(event, closeSheet) {
        const target = event.target;
        const currentTarget = event.currentTarget;
        if (target && target.classList.contains('learning-action-sheet-overlay') && currentTarget) {
            closeSheet(currentTarget.id);
        }
    }
    root.GuardiLearningActionSheets = Object.freeze({
        openToolsSheet: openToolsSheet,
        openToolFromSheet: openToolFromSheet,
        open: open,
        close: close,
        handleBackdrop: handleBackdrop
    });
})(window);
