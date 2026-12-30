type GuardiUnitSheetLifecycleApi = Readonly<{
    finishClose(documentRef: Document, returnFocus: HTMLElement | null): void;
    close(documentRef: Document, returnFocus: HTMLElement | null, finish: () => void): void;
    handleBackdrop(event: Event, close: () => void): void;
}>;
type GuardiUnitSheetLifecycleRoot = Window & typeof globalThis & {
    GuardiUnitSheetLifecycle?: GuardiUnitSheetLifecycleApi;
};

(function (root: GuardiUnitSheetLifecycleRoot) {
    'use strict';

    function finishClose(documentRef: Document, returnFocus: HTMLElement | null): void {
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

    function close(documentRef: Document, returnFocus: HTMLElement | null, finish: () => void): void {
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

    function handleBackdrop(event: Event, closeSheet: () => void): void {
        const target = event.target as HTMLElement | null;
        if (target && target.id === 'unitSheetOverlay') closeSheet();
    }

    root.GuardiUnitSheetLifecycle = Object.freeze({ finishClose, close, handleBackdrop });
})(window as GuardiUnitSheetLifecycleRoot);
