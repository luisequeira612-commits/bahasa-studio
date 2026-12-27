(function (root) {
    'use strict';
    const SUPPORTED = Object.freeze(root.LanguageManager.list().map(({ code }) => code));
    const PROGRESS_SETTINGS = Object.freeze(['userXp', 'completedUnits', 'completedLessons', 'studyActivity', 'customUnits', 'syllabusPos']);
    function assertLanguage(language) {
        const code = language || 'pt-BR';
        if (!SUPPORTED.some(entry => entry === code))
            throw new Error('Código de idioma no soportado.');
        return code;
    }
    function storageKey(store, key, language) {
        const code = assertLanguage(language);
        const value = String(key);
        if (store === 'srs' || store === 'progress')
            return code + '::' + value;
        if (store === 'settings' && PROGRESS_SETTINGS.includes(value))
            return code + '::' + value;
        return value;
    }
    function belongsToLanguage(store, key, language) {
        const code = assertLanguage(language);
        const value = String(key);
        if (store !== 'srs' && store !== 'progress')
            return true;
        return value.startsWith(code + '::');
    }
    function logicalKey(store, key, language) {
        const code = assertLanguage(language);
        const value = String(key);
        if ((store === 'srs' || store === 'progress') && value.startsWith(code + '::'))
            return value.slice(code.length + 2);
        return value;
    }
    function filterRecords(store, records, language) {
        const code = assertLanguage(language);
        if (store !== 'srs' && store !== 'progress')
            return Array.isArray(records) ? records.slice() : [];
        return (Array.isArray(records) ? records : [])
            .filter(record => record && belongsToLanguage(store, record.key, code))
            .map(record => {
            const source = record;
            const key = logicalKey(store, source.key, code);
            return Object.assign({}, source, { id: key, wordId: key, key });
        });
    }
    root.ProgressNamespace = Object.freeze({ supportedLanguages: SUPPORTED, progressSettings: PROGRESS_SETTINGS, storageKey, belongsToLanguage, logicalKey, filterRecords });
})(typeof window !== 'undefined' ? window : globalThis);
