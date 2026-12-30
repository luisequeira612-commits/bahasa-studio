(function (root) {
    'use strict';
    function toggle(documentRef, id) {
        const panel = documentRef.getElementById(id);
        if (!panel)
            return;
        const shouldOpen = !panel.open;
        documentRef.querySelectorAll('.learning-tool-panel').forEach(item => { item.open = false; });
        documentRef.querySelectorAll('.learning-tool-button').forEach(button => {
            button.setAttribute('aria-expanded', String(button.dataset.toolTarget === id && shouldOpen));
        });
        panel.open = shouldOpen;
    }
    root.LearningToolPanelView = Object.freeze({ toggle });
})(window);
