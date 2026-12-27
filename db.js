var DB = {
    dbName: 'BahasaStudio3DB',
    version: 1,
    db: null,
    activeLanguage: 'pt-BR',
    setActiveLanguage(code) {
        if (!LanguageManager.isSupported(code))
            throw new Error('Código de idioma no soportado.');
        this.activeLanguage = code;
    },
    scopedKey(store, key, language = this.activeLanguage) {
        return window.ProgressNamespace.storageKey(store, key, language);
    },
    belongsToLanguage(store, key, language = this.activeLanguage) {
        return window.ProgressNamespace.belongsToLanguage(store, key, language);
    },
    logicalKey(store, key, language = this.activeLanguage) {
        return window.ProgressNamespace.logicalKey(store, key, language);
    },
    init() {
        return new Promise((resolve, reject) => {
            const req = indexedDB.open(this.dbName, this.version);
            req.onupgradeneeded = () => {
                const db = req.result;
                if (!db.objectStoreNames.contains('progress'))
                    db.createObjectStore('progress', { keyPath: 'id' });
                if (!db.objectStoreNames.contains('srs'))
                    db.createObjectStore('srs', { keyPath: 'wordId' });
                if (!db.objectStoreNames.contains('settings'))
                    db.createObjectStore('settings', { keyPath: 'key' });
            };
            req.onsuccess = () => { this.db = req.result; resolve(); };
            req.onerror = (event) => reject(event);
        });
    },
    async get(store, key) {
        return new Promise((resolve) => {
            const tx = this.db.transaction(store, 'readonly');
            const req = tx.objectStore(store).get(this.scopedKey(store, key));
            req.onsuccess = () => resolve(req.result ? req.result.val : null);
            req.onerror = () => resolve(null);
        });
    },
    async set(store, key, val) {
        return this.setMany(store, [{ key, val }]);
    },
    async setMany(store, entries) {
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(store, 'readwrite');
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
    async delete(store, key) {
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(store, 'readwrite');
            tx.objectStore(store).delete(this.scopedKey(store, key));
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error || new Error('No se pudo eliminar el dato.'));
            tx.onabort = () => reject(tx.error || new Error('Se canceló la eliminación.'));
        });
    },
    async getAll(store) {
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(store, 'readonly');
            const req = tx.objectStore(store).getAll();
            req.onsuccess = () => {
                const records = req.result || [];
                resolve(window.ProgressNamespace.filterRecords(store, records, this.activeLanguage));
            };
            req.onerror = () => reject(req.error || new Error('No se pudieron leer los datos.'));
        });
    },
    async replaceBackupData(data) {
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(['srs', 'settings'], 'readwrite');
            const srsStore = tx.objectStore('srs');
            const settingsStore = tx.objectStore('settings');
            const language = LanguageManager.isSupported(data.language) ? data.language : 'pt-BR';
            const putSetting = (key, val) => {
                const scoped = this.scopedKey('settings', key, language);
                settingsStore.put({ id: scoped, wordId: scoped, key: scoped, val });
            };
            const cursorRequest = srsStore.openCursor();
            cursorRequest.onsuccess = () => {
                const cursor = cursorRequest.result;
                if (cursor) {
                    if (this.belongsToLanguage('srs', cursor.key, language))
                        cursor.delete();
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
