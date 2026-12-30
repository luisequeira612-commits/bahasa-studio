type GuardiUiVisibilityControlsApi = Readonly<{
    toggleTheme(documentRef?: Document | null): void;
    toggleUnitGrammar(documentRef?: Document | null): void;
}>;
type GuardiUiVisibilityControlsRoot = Window & typeof globalThis & {
    GuardiUiVisibilityControls?: GuardiUiVisibilityControlsApi;
};

(function (root: GuardiUiVisibilityControlsRoot) {
    'use strict';

    function toggleTheme(documentRef?: Document | null): void {
        const doc = documentRef || root.document;
        if (!doc || !doc.body) return;
        doc.body.classList.toggle('dark-mode');
        try {
            root.localStorage.setItem('bs_dark', doc.body.classList.contains('dark-mode') ? '1' : '0');
        } catch (_error) {
            // Theme switching remains available when storage is blocked.
        }
    }

    function toggleUnitGrammar(documentRef?: Document | null): void {
        const grammar = (documentRef || root.document)?.getElementById('unitSheetGrammar');
        if (!grammar) return;
        grammar.hidden = !grammar.hidden;
    }

    root.GuardiUiVisibilityControls = Object.freeze({ toggleTheme, toggleUnitGrammar });
})(window as GuardiUiVisibilityControlsRoot);
