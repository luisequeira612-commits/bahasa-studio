type StoragePersistenceActionState = 'unsupported' | 'persisted' | 'not-persisted' | 'unknown';
type StoragePersistenceManager = Readonly<{ persisted?: () => Promise<boolean> }>;
type StoragePersistenceRenderer = Readonly<{
    render(documentRef: Document, state: StoragePersistenceActionState): void;
}>;
type StoragePersistenceActionsApi = Readonly<{
    update(documentRef: Document, storage: StoragePersistenceManager | null | undefined, view: StoragePersistenceRenderer): Promise<void>;
}>;
type StoragePersistenceActionsRoot = typeof globalThis & { StoragePersistenceActions?: StoragePersistenceActionsApi };
(function (global: StoragePersistenceActionsRoot) {
    'use strict';
    async function update(
        documentRef: Document,
        storage: StoragePersistenceManager | null | undefined,
        view: StoragePersistenceRenderer
    ): Promise<void> {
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
    global.StoragePersistenceActions = Object.freeze({ update });
})(window as StoragePersistenceActionsRoot);
