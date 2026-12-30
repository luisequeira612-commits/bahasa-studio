type GuardiLearningToolPanelViewApi = Readonly<{ toggle(documentRef: Document, id: string): void }>;
type GuardiLearningToolPanelViewRoot = typeof globalThis & { LearningToolPanelView?: GuardiLearningToolPanelViewApi };
(function (root: GuardiLearningToolPanelViewRoot): void {
    'use strict';
    function toggle(documentRef: Document, id: string): void {
        const panel = documentRef.getElementById(id) as HTMLDetailsElement | null;
        if (!panel) return;
        const shouldOpen = !panel.open;
        documentRef.querySelectorAll<HTMLDetailsElement>('.learning-tool-panel').forEach(item => { item.open = false; });
        documentRef.querySelectorAll<HTMLButtonElement>('.learning-tool-button').forEach(button => {
            button.setAttribute('aria-expanded', String(button.dataset.toolTarget === id && shouldOpen));
        });
        panel.open = shouldOpen;
    }
    root.LearningToolPanelView = Object.freeze({ toggle });
})(window as unknown as GuardiLearningToolPanelViewRoot);
