(function (root) {
    'use strict';

    function render(element, count) {
        if (!element) return;
        element.textContent = count + ' ' + (count === 1 ? 'lección guardada' : 'lecciones guardadas');
        element.title = 'Lecciones generadas guardadas en este dispositivo; no indica el estado de la conexión.';
    }

    root.StorageStatusView = Object.freeze({ render });
})(window);
