// @ts-check
(function (root) {
    'use strict';

    const STORAGE_KEY = 'guardi_active_language';
    /** @type {Readonly<Record<GuardiLanguageCode, GuardiLanguageConfig>>} */
    const LANGUAGES = Object.freeze({
        'pt-BR': Object.freeze({ code: 'pt-BR', locale: 'pt-BR', name: 'Portugués', flag: '🇧🇷', writingSystem: 'latin', readingAid: 'none', audioPolicy: 'recorded', piper: Object.freeze({ engine: 'piper', model: 'pt_BR-faber-medium', repository: 'rhasspy/piper-voices', modelPath: 'pt/pt_BR/faber/medium', revision: '5ec43b186ef915a195d3ddbcfd9916e76c503c3f', attribution: 'Piper Brazilian Portuguese Faber voice' }), get piperVoice() { return this.piper.model; }, voiceStatus: 'configured', audioMode: 'recorded', voiceFallbackLocales: Object.freeze(['pt-PT']), audioPath: './audio/pt-BR/', testPhrase: 'olá', curriculum: Object.freeze({ A1: './languages/pt-BR/curriculum/a1/index.js', A2: './languages/pt-BR/curriculum/a2/index.js', B1: './languages/pt-BR/curriculum/b1/index.js', B2: './languages/pt-BR/curriculum/b2/index.js' }), available: true }),
        en: Object.freeze({ code: 'en', locale: 'en-US', name: 'Inglés', flag: '🇺🇸', writingSystem: 'latin', readingAid: 'none', audioPolicy: 'planned', piper: Object.freeze({ engine: 'piper', model: 'en_US-lessac-medium', repository: 'rhasspy/piper-voices', modelPath: 'en/en_US/lessac/medium', revision: '5ec43b186ef915a195d3ddbcfd9916e76c503c3f', attribution: 'Piper American English Lessac voice' }), get piperVoice() { return this.piper.model; }, voiceStatus: 'unverified', audioPath: './audio/en/', curriculum: Object.freeze({ A1: './languages/en/curriculum/a1/index.js', A2: './languages/en/curriculum/a2/index.js', B1: './languages/en/curriculum/b1/index.js', B2: './languages/en/curriculum/b2/index.js' }), available: true }),
        it: Object.freeze({ code: 'it', locale: 'it-IT', name: 'Italiano', flag: '🇮🇹', writingSystem: 'latin', readingAid: 'none', audioPolicy: 'recorded', piper: Object.freeze({ engine: 'piper', model: 'it_IT-riccardo-x_low', repository: 'rhasspy/piper-voices', modelPath: 'it/it_IT/riccardo/x_low', revision: '5ec43b186ef915a195d3ddbcfd9916e76c503c3f', attribution: 'Piper Italian Riccardo voice' }), get piperVoice() { return this.piper.model; }, voiceStatus: 'configured', audioMode: 'recorded', audioPath: './audio/it/', curriculum: Object.freeze({ A1: './languages/it/curriculum/a1/index.js', A2: './languages/it/curriculum/a2/index.js', B1: './languages/it/curriculum/b1/index.js', B2: './languages/it/curriculum/b2/index.js' }), available: true }),
        fr: Object.freeze({ code: 'fr', locale: 'fr-FR', name: 'Francés', flag: '🇫🇷', writingSystem: 'latin', readingAid: 'none', audioPolicy: 'recorded', piper: Object.freeze({ engine: 'piper', model: 'fr_FR-upmc-medium', repository: 'rhasspy/piper-voices', modelPath: 'fr/fr_FR/upmc/medium', revision: '5ec43b186ef915a195d3ddbcfd9916e76c503c3f', attribution: 'Piper French UPMC voice' }), get piperVoice() { return this.piper.model; }, voiceStatus: 'configured', audioMode: 'recorded', audioPath: './audio/fr/', curriculum: Object.freeze({ A1: './languages/fr/curriculum/a1/index.js', A2: './languages/fr/curriculum/a2/index.js', B1: './languages/fr/curriculum/b1/index.js', B2: './languages/fr/curriculum/b2/index.js' }), available: true }),
        de: Object.freeze({ code: 'de', locale: 'de-DE', name: 'Alemán', flag: '🇩🇪', writingSystem: 'latin', readingAid: 'none', audioPolicy: 'planned', piper: Object.freeze({ engine: 'piper', model: 'de_DE-thorsten-medium', repository: 'rhasspy/piper-voices', modelPath: 'de/de_DE/thorsten/medium', revision: '5ec43b186ef915a195d3ddbcfd9916e76c503c3f', attribution: 'Piper German Thorsten voice' }), get piperVoice() { return this.piper.model; }, voiceStatus: 'unverified', audioPath: './audio/de/', curriculum: Object.freeze({}), available: false }),
        nl: Object.freeze({ code: 'nl', locale: 'nl-NL', name: 'Neerlandés', flag: '🇳🇱', writingSystem: 'latin', readingAid: 'none', audioPolicy: 'planned', piper: Object.freeze({ engine: 'piper', model: 'nl_NL-mls-medium', repository: 'rhasspy/piper-voices', modelPath: 'nl/nl_NL/mls/medium', revision: '5ec43b186ef915a195d3ddbcfd9916e76c503c3f', attribution: 'Piper Dutch MLS voice' }), get piperVoice() { return this.piper.model; }, voiceStatus: 'candidate', audioPath: './audio/nl/', curriculum: Object.freeze({}), available: false }),
        ru: Object.freeze({ code: 'ru', locale: 'ru-RU', name: 'Ruso', flag: '🇷🇺', writingSystem: 'cyrillic', readingAid: 'optional', audioPolicy: 'planned', piper: Object.freeze({ engine: 'piper', model: 'ru_RU-ruslan-medium', repository: 'rhasspy/piper-voices', modelPath: 'ru/ru_RU/ruslan/medium', revision: '5ec43b186ef915a195d3ddbcfd9916e76c503c3f', attribution: 'Piper Russian Ruslan voice' }), get piperVoice() { return this.piper.model; }, voiceStatus: 'candidate', audioPath: './audio/ru/', curriculum: Object.freeze({}), available: false }),
        ja: Object.freeze({ code: 'ja', locale: 'ja-JP', name: 'Japonés', flag: '🇯🇵', writingSystem: 'japanese', readingAid: 'optional', audioPolicy: 'planned', piper: Object.freeze({ engine: 'piper', model: 'ja_JP-hi_fi_captain-medium', repository: 'rhasspy/piper-voices', modelPath: 'ja/ja_JP/hi_fi_captain/medium', revision: '5ec43b186ef915a195d3ddbcfd9916e76c503c3f', attribution: 'Piper Japanese Hi-Fi Captain voice' }), get piperVoice() { return this.piper.model; }, voiceStatus: 'unverified', audioPath: './audio/ja/', curriculum: Object.freeze({}), available: false }),
        ko: Object.freeze({ code: 'ko', locale: 'ko-KR', name: 'Coreano', flag: '🇰🇷', writingSystem: 'hangul', readingAid: 'optional', audioPolicy: 'planned', piper: Object.freeze({ engine: 'piper', model: 'ko_KR-kss-medium', repository: 'rhasspy/piper-voices', modelPath: 'ko/ko_KR/kss/medium', revision: '5ec43b186ef915a195d3ddbcfd9916e76c503c3f', attribution: 'Piper Korean KSS voice' }), get piperVoice() { return this.piper.model; }, voiceStatus: 'unverified', audioPath: './audio/ko/', curriculum: Object.freeze({}), available: false }),
        id: Object.freeze({ code: 'id', locale: 'id-ID', name: 'Indonesio', flag: '🇮🇩', writingSystem: 'latin', readingAid: 'none', audioPolicy: 'recorded', piper: Object.freeze({ engine: 'piper', model: 'id_ID-news_tts-medium', repository: 'rhasspy/piper-voices', modelPath: 'id/id_ID/news_tts/medium', revision: '5ec43b186ef915a195d3ddbcfd9916e76c503c3f', attribution: 'Piper Indonesian news_tts voice' }), get piperVoice() { return this.piper.model; }, voiceStatus: 'configured', audioPath: './audio/id/', audioMode: 'recorded', testPhrase: 'Selamat pagi!', curriculum: Object.freeze({ A1: './curriculum-a1.js', A2: './curriculum-a2.js' }), initialLevels: /** @type {readonly GuardiCefrLevel[]} */ (Object.freeze(['A1', 'A2'])), available: false, legacy: true })
    });;
    /**
     * Validate one language registry entry without requiring every CEFR level to exist.
     * Partial catalog entries are intentional while a course is still being prepared.
     * @param {unknown} value
     * @returns {GuardiValidationResult}
     */
    function validateLanguageConfig(value) {
        const errors = [];
        if (!value || typeof value !== 'object' || Array.isArray(value)) {
            return Object.freeze({ valid: false, errors: Object.freeze(['config_not_object']) });
        }
        const config = /** @type {Record<string, unknown>} */ (value);
        const requiredStrings = ['code', 'locale', 'name', 'flag', 'audioPath'];
        for (const field of requiredStrings) {
            if (typeof config[field] !== 'string' || !config[field].trim()) errors.push(field + '_required');
        }
        if (typeof config.code === 'string' && !/^[a-z]{2,3}(?:-[A-Z]{2})?$/.test(config.code)) errors.push('code_invalid');
        if (typeof config.piperVoice !== 'string' || !config.piperVoice.trim()) errors.push('piperVoice_required');
        if (!['latin', 'cyrillic', 'japanese', 'hangul'].includes(String(config.writingSystem))) errors.push('writingSystem_invalid');
        if (!['none', 'optional'].includes(String(config.readingAid))) errors.push('readingAid_invalid');
        if (!['recorded', 'device_speech', 'planned', 'none'].includes(String(config.audioPolicy))) errors.push('audioPolicy_invalid');
        if (!config.piper || typeof config.piper !== 'object' || Array.isArray(config.piper)) {
            errors.push('piper_required');
        } else {
            const piper = /** @type {Record<string, unknown>} */ (config.piper);
            for (const field of ['model', 'repository', 'modelPath', 'revision', 'attribution']) {
                if (typeof piper[field] !== 'string' || !piper[field].trim()) errors.push('piper_' + field + '_required');
            }
            if (piper.engine !== 'piper') errors.push('piper_engine_invalid');
            if (typeof piper.modelPath === 'string' && (piper.modelPath.startsWith('/') || piper.modelPath.includes('..'))) {
                errors.push('piper_modelPath_invalid');
            }
        }
        if (config.audioPolicy === 'recorded' && config.audioMode !== 'recorded') errors.push('audioPolicy_mode_mismatch');
        if (config.audioPolicy === 'device_speech' && config.audioMode !== 'speechSynthesis') errors.push('audioPolicy_mode_mismatch');
        if (!['configured', 'candidate', 'unverified'].includes(String(config.voiceStatus))) errors.push('voiceStatus_invalid');
        if (typeof config.available !== 'boolean') errors.push('available_required');
        if (typeof config.audioPath === 'string' && !config.audioPath.startsWith('./audio/')) errors.push('audioPath_invalid');
        if (!config.curriculum || typeof config.curriculum !== 'object' || Array.isArray(config.curriculum)) {
            errors.push('curriculum_required');
        } else {
            const curriculum = /** @type {Record<string, unknown>} */ (config.curriculum);
            for (const [level, path] of Object.entries(curriculum)) {
                if (!['A1', 'A2', 'B1', 'B2'].includes(level)) errors.push('curriculum_level_invalid:' + level);
                if (typeof path !== 'string' || !path.startsWith('./') || path.includes('..')) errors.push('curriculum_path_invalid:' + level);
            }
            if (config.initialLevels !== undefined) {
                if (!Array.isArray(config.initialLevels) || config.initialLevels.length === 0 ||
                    !config.initialLevels.includes('A1') || !config.initialLevels.includes('A2') ||
                    config.initialLevels.some(level => !['A1', 'A2', 'B1', 'B2'].includes(level)) ||
                    new Set(config.initialLevels).size !== config.initialLevels.length ||
                    config.initialLevels.some(level => !Object.prototype.hasOwnProperty.call(curriculum, level))) {
                    errors.push('initialLevels_invalid');
                }
            }
            if (config.available === true && Object.keys(curriculum).length === 0) errors.push('available_without_curriculum');
        }
        if (config.testPhrase !== undefined && (typeof config.testPhrase !== 'string' || !config.testPhrase.trim())) {
            errors.push('testPhrase_invalid');
        }
        if (config.audioMode !== undefined && !['recorded', 'speechSynthesis'].includes(String(config.audioMode))) {
            errors.push('audioMode_invalid');
        }
        if (config.voiceFallbackLocales !== undefined &&
            (!Array.isArray(config.voiceFallbackLocales) ||
                config.voiceFallbackLocales.some(locale => typeof locale !== 'string' || !/^[a-z]{2,3}(?:-[A-Z]{2})?$/.test(locale)))) {
            errors.push('voiceFallbackLocales_invalid');
        }
        return Object.freeze({ valid: errors.length === 0, errors: Object.freeze(errors) });
    }

    /**
     * Validate catalog uniqueness and each entry's current structural contract.
     * @param {unknown} entries
     * @returns {GuardiValidationResult}
     */
    function validateLanguageCatalog(entries) {
        if (!Array.isArray(entries)) return Object.freeze({ valid: false, errors: Object.freeze(['catalog_not_array']) });
        const errors = [];
        const seen = new Set();
        for (const entry of entries) {
            const result = validateLanguageConfig(entry);
            errors.push(...result.errors);
            if (entry && typeof entry === 'object' && typeof entry.code === 'string') {
                if (seen.has(entry.code)) errors.push('code_duplicate:' + entry.code);
                seen.add(entry.code);
            }
        }
        if (entries.length === 0) errors.push('catalog_empty');
        return Object.freeze({ valid: errors.length === 0, errors: Object.freeze(errors) });
    }

    /** @param {unknown} code @returns {code is GuardiLanguageCode} */
    const supported = code => typeof code === 'string' && Object.prototype.hasOwnProperty.call(LANGUAGES, code);
    /** @type {GuardiLanguageCode} */
    let activeLanguage = 'pt-BR';
    /** @type {GuardiLanguageManagerOptions | null} */
    let adapter = null;

    /** @param {GuardiLanguageCode} code @returns {GuardiLanguageCode} */
    function apply(code) {
        activeLanguage = code;
        // The application chrome and explanations remain Spanish. Course renderers
        // should apply LANGUAGES[code].locale to target-language content elements.
        if (adapter && typeof adapter.onChange === 'function') adapter.onChange(code);
        try { if (root.localStorage) root.localStorage.setItem(STORAGE_KEY, code); } catch (_) {}
        return code;
    }

    /** @param {GuardiLanguageManagerOptions | null | undefined} options @returns {Promise<GuardiLanguageCode>} */
    async function init(options) {
        adapter = options && typeof options === 'object' ? options : null;
        let persisted = null;
        let local = null;
        try { if (adapter && typeof adapter.read === 'function') persisted = await adapter.read(); } catch (_) {}
        try { if (root.localStorage) local = root.localStorage.getItem(STORAGE_KEY); } catch (_) {}
        /** @param {unknown} code @returns {code is GuardiLanguageCode} */
        const available = code => supported(code) && LANGUAGES[code].available;
        const selected = available(persisted) ? persisted : available(local) ? local : 'pt-BR';
        apply(selected);
        if (adapter && typeof adapter.write === 'function' && persisted !== selected) {
            try { await adapter.write(selected); } catch (_) {}
        }
        return selected;
    }

    /** @param {string} code @param {{ persist?: boolean }} [options] @returns {Promise<GuardiLanguageCode>} */
    async function setActiveLanguage(code, { persist = true } = {}) {
        if (!supported(code)) throw new Error('Código de idioma no soportado.');
        if (!LANGUAGES[code].available) throw new Error('Este curso todavía no está disponible.');
        if (persist && adapter && typeof adapter.write === 'function') await adapter.write(code);
        return apply(code);
    }

    /** @returns {GuardiLanguageCode} */
    function getActiveLanguage() { return activeLanguage; }
    /** @param {string} code @returns {string | null} */
    function getLocale(code) { return supported(code) ? LANGUAGES[code].locale : null; }
    /** @param {string} code @returns {GuardiLanguageConfig | null} */
    function getLanguage(code) { return supported(code) ? LANGUAGES[code] : null; }
    /** @param {string} code @returns {boolean} */
    function isSupported(code) { return supported(code); }
    /** @param {string} code @returns {boolean} */
    function isAvailable(code) { return supported(code) && LANGUAGES[code].available; }
    /** @returns {readonly GuardiLanguageConfig[]} */
    function list() { return Object.values(LANGUAGES).filter(language => language.legacy !== true); }

    root.LanguageManager = Object.freeze({
        STORAGE_KEY, LANGUAGES, init, setActiveLanguage, getActiveLanguage,
        getLanguage, getLocale, isSupported, isAvailable, list,
        validateLanguageConfig, validateLanguageCatalog
    });
})(typeof window !== 'undefined' ? window : globalThis);
