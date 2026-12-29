(function (root) {
    'use strict';
    function render(documentRef, state) {
        const status = documentRef.getElementById('storagePersistenceStatus');
        if (!status)
            return;
        const messages = { unsupported: 'Este navegador no permite consultar el estado de persistencia.', persisted: 'Almacenamiento persistente concedido por el navegador.', 'not-persisted': 'El navegador no ha concedido persistencia. Exporta tu copia JSON con regularidad.', unknown: 'No se pudo consultar la persistencia. Exporta tu copia JSON con regularidad.' };
        status.dataset.persisted = state;
        status.textContent = messages[state];
    }
    root.StoragePersistenceView = Object.freeze({ render });
})(window);
