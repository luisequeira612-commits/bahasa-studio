(function (root) {
    'use strict';
    function render(doc, count) {
        const local = doc && doc.getElementById('localLessonsStatus');
        if (!local) return false;
        const total = Number.isFinite(count) ? count : 0;
        local.textContent = `${total} ${total === 1 ? 'lección guardada' : 'lecciones guardadas'}`;
        local.title = 'Lecciones generadas guardadas en este dispositivo; no indica el estado de la conexión.';
        return true;
    }
    root.StorageStatusView = Object.freeze({ render });
})(typeof window !== 'undefined' ? window : globalThis);
