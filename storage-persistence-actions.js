(function (global) {
    'use strict';
    async function update(documentRef, storage, view) {
        if (!documentRef.getElementById('storagePersistenceStatus')) return;
        if (!storage || typeof storage.persisted !== 'function') {
            view.render(documentRef, 'unsupported');
            return;
        }
        try {
            const persisted = await storage.persisted();
            view.render(documentRef, persisted ? 'persisted' : 'not-persisted');
        } catch (_error) {
            view.render(documentRef, 'unknown');
        }
    }
    global.StoragePersistenceActions = Object.freeze({ update: update });
})(window);
