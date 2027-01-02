type GuardiLearningActionSheetState = Readonly<{
    getReturnFocus(): HTMLElement | null;
    setReturnFocus(element: HTMLElement | null): void;
}>;
type GuardiLearningActionSheetsApi = Readonly<{
    openToolsSheet(documentRef: Document, event: Event | null | undefined, state: GuardiLearningActionSheetState, openSheet: (overlayId: string) => void): void;
    openToolFromSheet(id: string, closeSheet: (overlayId: string) => void, toggleTool: (id: string) => void): void;
    open(documentRef: Document, overlayId: string): void;
    close(documentRef: Document, overlayId: string, state: GuardiLearningActionSheetState): void;
    handleBackdrop(event: Event, closeSheet: (overlayId: string) => void): void;
}>;
type GuardiLearningActionSheetsRoot = Window & typeof globalThis & {
    GuardiLearningActionSheets?: GuardiLearningActionSheetsApi;
};
(function (root: GuardiLearningActionSheetsRoot): void {
    'use strict';

    function openToolsSheet(
        _documentRef: Document,
        event: Event | null | undefined,
        state: GuardiLearningActionSheetState,
        openSheet: (overlayId: string) => void
    ): void {
        if (event) event.stopPropagation();
        const currentTarget = event && event.currentTarget ? event.currentTarget as HTMLElement : null;
        state.setReturnFocus(currentTarget);
        openSheet('learningToolsSheetOverlay');
    }

    function openToolFromSheet(
        id: string,
        closeSheet: (overlayId: string) => void,
        toggleTool: (id: string) => void
    ): void {
        closeSheet('learningToolsSheetOverlay');
        root.setTimeout(() => toggleTool(id), 0);
    }

    function open(documentRef: Document, overlayId: string): void {
        const overlay = documentRef.getElementById(overlayId);
        const sheet = overlay && overlay.querySelector('.learning-action-sheet');
        if (!overlay || !sheet) return;
        overlay.classList.remove('is-closing');
        overlay.hidden = false;
        documentRef.body.classList.add('learning-action-sheet-open');
        const closeButton = sheet.querySelector('.learning-sheet-close');
        if (closeButton) (closeButton as HTMLElement).focus();
    }

    function close(
        documentRef: Document,
        overlayId: string,
        state: GuardiLearningActionSheetState
    ): void {
        const overlay = documentRef.getElementById(overlayId);
        const returnFocus = state.getReturnFocus();
        if (!overlay || overlay.hidden) {
            if (returnFocus && typeof returnFocus.focus === 'function') returnFocus.focus();
            return;
        }
        const finish = (): void => {
            overlay.hidden = true;
            overlay.classList.remove('is-closing');
            documentRef.body.classList.remove('learning-action-sheet-open');
            const focusTarget = state.getReturnFocus();
            state.setReturnFocus(null);
            if (focusTarget && typeof focusTarget.focus === 'function') focusTarget.focus();
        };
        if (root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            finish();
            return;
        }
        overlay.classList.add('is-closing');
        root.setTimeout(finish, 180);
    }

    function handleBackdrop(event: Event, closeSheet: (overlayId: string) => void): void {
        const target = event.target as Element | null;
        const currentTarget = event.currentTarget as HTMLElement | null;
        if (target && target.classList.contains('learning-action-sheet-overlay') && currentTarget) {
            closeSheet(currentTarget.id);
        }
    }

    root.GuardiLearningActionSheets = Object.freeze({
        openToolsSheet,
        openToolFromSheet,
        open,
        close,
        handleBackdrop
    });
})(window);
