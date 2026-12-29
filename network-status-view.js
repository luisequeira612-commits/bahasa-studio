(function (root) {
    'use strict';
    function render(documentRef, online) {
        const status = documentRef.getElementById('connectionStatus');
        if (!status)
            return;
        status.classList.toggle('online', online);
        status.classList.toggle('offline', !online);
        status.textContent = online ? 'Online' : 'Sin conexión';
        status.title = online ? 'El dispositivo tiene conexión' : 'El dispositivo no tiene conexión';
    }
    root.NetworkStatusView = Object.freeze({ render });
})(window);
