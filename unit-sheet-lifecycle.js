(function (root) {
    'use strict';
    function finishClose(documentRef, returnFocus) {
        const overlay = documentRef.getElementById('unitSheetOverlay');
        if (overlay) {
            overlay.hidden = true;
            overlay.classList.remove('is-closing');
        }
        documentRef.body.classList.remove('unit-sheet-open');
        if (returnFocus && returnFocus.isConnected && returnFocus.getClientRects().length) {
            returnFocus.focus();
        }
    }
    function close(documentRef, returnFocus, finish) {
        const overlay = documentRef.getElementById('unitSheetOverlay');
        if (!overlay || overlay.hidden) {
            documentRef.body.classList.remove('unit-sheet-open');
            return;
        }
        if (root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            finish();
            return;
        }
        overlay.classList.add('is-closing');
    }
    function handleBackdrop(event, closeSheet) {
        const target = event.target;
        if (target && target.id === 'unitSheetOverlay')
            closeSheet();
    }
    root.GuardiUnitSheetLifecycle = Object.freeze({ finishClose, close, handleBackdrop });
})(window);
