interface GuardiBackupDatabaseData {
    language: string;
    srs: readonly { key: string; val: unknown }[];
    xp: unknown;
    completedUnits: unknown;
    completedLessons?: unknown;
    customUnits: unknown;
    syllabusPos: unknown;
    studyActivity?: unknown;
}
interface GuardiDatabaseApi {
    readonly dbName: string;
    readonly version: 1;
    db: IDBDatabase | null;
    activeLanguage: string;
    setActiveLanguage(code: string): void;
    scopedKey(store: string, key: unknown, language?: string): string;
    belongsToLanguage(store: string, key: unknown, language?: string): boolean;
    logicalKey(store: string, key: unknown, language?: string): string;
    init(): Promise<void>;
    get(store: string, key: unknown): Promise<unknown>;
    set(store: string, key: unknown, val: unknown): Promise<void>;
    setMany(store: string, entries: readonly { key: unknown; val: unknown }[]): Promise<void>;
    delete(store: string, key: unknown): Promise<void>;
    getAll(store: string): Promise<GuardiSrsDueItem[]>;
    replaceBackupData(data: GuardiBackupDatabaseData): Promise<void>;
}
var DB: GuardiDatabaseApi = {
    dbName: 'BahasaStudio3DB',
    version: 1,
    db: null,
    activeLanguage: 'pt-BR',
    setActiveLanguage(this: GuardiDatabaseApi, code: string) {
        if (!LanguageManager.isSupported(code)) throw new Error('Código de idioma no soportado.');
        this.activeLanguage = code;
    },
    scopedKey(this: GuardiDatabaseApi, store: string, key: unknown, language = this.activeLanguage) {
        return window.ProgressNamespace.storageKey(store, key, language);
    },
    belongsToLanguage(this: GuardiDatabaseApi, store: string, key: unknown, language = this.activeLanguage) {
        return window.ProgressNamespace.belongsToLanguage(store, key, language);
    },
    logicalKey(this: GuardiDatabaseApi, store: string, key: unknown, language = this.activeLanguage) {
        return window.ProgressNamespace.logicalKey(store, key, language);
    },
    init(this: GuardiDatabaseApi) {
        return new Promise<void>((resolve, reject) => {
            const req = indexedDB.open(this.dbName, this.version);
            req.onupgradeneeded = () => {
                const db = req.result;
                if (!db.objectStoreNames.contains('progress')) db.createObjectStore('progress', { keyPath: 'id' });
                if (!db.objectStoreNames.contains('srs')) db.createObjectStore('srs', { keyPath: 'wordId' });
                if (!db.objectStoreNames.contains('settings')) db.createObjectStore('settings', { keyPath: 'key' });
            };
            req.onsuccess = () => { this.db = req.result; resolve(); };
            req.onerror = (event) => reject(event);
        });
    },
    async get(this: GuardiDatabaseApi, store: string, key: unknown) {
        return new Promise<unknown>((resolve) => {
            const tx = this.db!.transaction(store, 'readonly');
            const req = tx.objectStore(store).get(this.scopedKey(store, key));
            req.onsuccess = () => resolve(req.result ? req.result.val : null);
            req.onerror = () => resolve(null);
        });
    },
    async set(this: GuardiDatabaseApi, store: string, key: unknown, val: unknown) {
        return this.setMany(store, [{ key, val }]);
    },
    async setMany(this: GuardiDatabaseApi, store: string, entries: readonly { key: unknown; val: unknown }[]) {
        return new Promise<void>((resolve, reject) => {
            const tx = this.db!.transaction(store, 'readwrite');
            const objectStore = tx.objectStore(store);
            for (const entry of entries) {
                const key = this.scopedKey(store, entry.key);
                objectStore.put({ id: key, wordId: key, key, val: entry.val });
            }
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error || new Error('No se pudo guardar en IndexedDB.'));
            tx.onabort = () => reject(tx.error || new Error('La transacción de guardado fue cancelada.'));
        });
    },
    async delete(this: GuardiDatabaseApi, store: string, key: unknown) {
        return new Promise<void>((resolve, reject) => {
            const tx = this.db!.transaction(store, 'readwrite');
            tx.objectStore(store).delete(this.scopedKey(store, key));
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error || new Error('No se pudo eliminar el dato.'));
            tx.onabort = () => reject(tx.error || new Error('Se canceló la eliminación.'));
        });
    },
    async getAll(this: GuardiDatabaseApi, store: string) {
        return new Promise<GuardiSrsDueItem[]>((resolve, reject) => {
            const tx = this.db!.transaction(store, 'readonly');
            const req = tx.objectStore(store).getAll();
            req.onsuccess = () => {
                const records = req.result || [];
                resolve(window.ProgressNamespace.filterRecords(store, records, this.activeLanguage) as GuardiSrsDueItem[]);
            };
            req.onerror = () => reject(req.error || new Error('No se pudieron leer los datos.'));
        });
    },
    async replaceBackupData(this: GuardiDatabaseApi, data: GuardiBackupDatabaseData) {
        return new Promise<void>((resolve, reject) => {
            const tx = this.db!.transaction(['srs', 'settings'], 'readwrite');
            const srsStore = tx.objectStore('srs');
            const settingsStore = tx.objectStore('settings');
            const language = LanguageManager.isSupported(data.language) ? data.language : 'pt-BR';
            const putSetting = (key: string, val: unknown) => {
                const scoped = this.scopedKey('settings', key, language);
                settingsStore.put({ id: scoped, wordId: scoped, key: scoped, val });
            };
            const cursorRequest = srsStore.openCursor();
            cursorRequest.onsuccess = () => {
                const cursor = cursorRequest.result;
                if (cursor) {
                    if (this.belongsToLanguage('srs', cursor.key, language)) cursor.delete();
                    cursor.continue();
                    return;
                }
                for (const item of data.srs) {
                    const key = this.scopedKey('srs', item.key, language);
                    srsStore.put({ id: key, wordId: key, key, val: item.val });
                }
            };
            putSetting('userXp', data.xp);
            putSetting('completedUnits', data.completedUnits);
            putSetting('completedLessons', data.completedLessons || []);
            putSetting('customUnits', data.customUnits);
            putSetting('syllabusPos', data.syllabusPos);
            putSetting('studyActivity', data.studyActivity || window.StudyActivity.createDefault());
            settingsStore.put({ id: 'activeLanguage', wordId: 'activeLanguage', key: 'activeLanguage', val: language });
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error || new Error('No se pudo restaurar la copia.'));
            tx.onabort = () => reject(tx.error || new Error('Se canceló la restauración.'));
        });
    }
};
