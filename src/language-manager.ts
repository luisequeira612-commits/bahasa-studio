// @ts-check
(function (root: Window) {
    'use strict';

    const STORAGE_KEY = 'guardi_active_language';
    /** @type {Readonly<Record<GuardiLanguageCode, GuardiLanguageConfig>>} */
    const LANGUAGES = Object.freeze({
        'pt-BR': Object.freeze({ code: 'pt-BR', locale: 'pt-BR', name: 'Portugués', flag: '🇧🇷', writingSystem: 'latin', readingAid: 'none', audioPolicy: 'recorded', piper: Object.freeze({ engine: 'piper', model: 'pt_BR-faber-medium', repository: 'rhasspy/piper-voices', modelPath: 'pt/pt_BR/faber/medium', revision: '5ec43b186ef915a195d3ddbcfd9916e76c503c3f', attribution: 'Piper Brazilian Portuguese Faber voice' }), get piperVoice() { return this.piper.model; }, voiceStatus: 'configured', audioMode: 'recorded', audioFormat: 'mp3', voiceFallbackLocales: Object.freeze(['pt-PT']), audioPath: './audio/pt-BR/', testPhrase: 'olá', curriculum: Object.freeze({ A1: './languages/pt-BR/curriculum/a1/index.js', A2: './languages/pt-BR/curriculum/a2/index.js', B1: './languages/pt-BR/curriculum/b1/index.js', B2: './languages/pt-BR/curriculum/b2/index.js' }), available: true }),
        en: Object.freeze({ code: 'en', locale: 'en-US', name: 'Inglés', flag: '🇺🇸', writingSystem: 'latin', readingAid: 'none', audioPolicy: 'planned', piper: Object.freeze({ engine: 'piper', model: 'en_US-lessac-medium', repository: 'rhasspy/piper-voices', modelPath: 'en/en_US/lessac/medium', revision: '5ec43b186ef915a195d3ddbcfd9916e76c503c3f', attribution: 'Piper American English Lessac voice' }), get piperVoice() { return this.piper.model; }, voiceStatus: 'unverified', audioPath: './audio/en/', curriculum: Object.freeze({ A1: './languages/en/curriculum/a1/index.js', A2: './languages/en/curriculum/a2/index.js', B1: './languages/en/curriculum/b1/index.js', B2: './languages/en/curriculum/b2/index.js' }), available: true }),
        it: Object.freeze({ code: 'it', locale: 'it-IT', name: 'Italiano', flag: '🇮🇹', writingSystem: 'latin', readingAid: 'none', audioPolicy: 'recorded', piper: Object.freeze({ engine: 'piper', model: 'it_IT-riccardo-x_low', repository: 'rhasspy/piper-voices', modelPath: 'it/it_IT/riccardo/x_low', revision: '5ec43b186ef915a195d3ddbcfd9916e76c503c3f', attribution: 'Piper Italian Riccardo voice' }), get piperVoice() { return this.piper.model; }, voiceStatus: 'configured', audioMode: 'recorded', audioFormat: 'opus', audioPath: './audio/it/', curriculum: Object.freeze({ A1: './languages/it/curriculum/a1/index.js', A2: './languages/it/curriculum/a2/index.js', B1: './languages/it/curriculum/b1/index.js', B2: './languages/it/curriculum/b2/index.js' }), available: true }),
        fr: Object.freeze({ code: 'fr', locale: 'fr-FR', name: 'Francés', flag: '🇫🇷', writingSystem: 'latin', readingAid: 'none', audioPolicy: 'recorded', piper: Object.freeze({ engine: 'piper', model: 'fr_FR-upmc-medium', repository: 'rhasspy/piper-voices', modelPath: 'fr/fr_FR/upmc/medium', revision: '5ec43b186ef915a195d3ddbcfd9916e76c503c3f', attribution: 'Piper French UPMC voice' }), get piperVoice() { return this.piper.model; }, voiceStatus: 'configured', audioMode: 'recorded', audioFormat: 'opus', audioPath: './audio/fr/', curriculum: Object.freeze({ A1: './languages/fr/curriculum/a1/index.js', A2: './languages/fr/curriculum/a2/index.js', B1: './languages/fr/curriculum/b1/index.js', B2: './languages/fr/curriculum/b2/index.js' }), available: true }),
        de: Object.freeze({ code: 'de', locale: 'de-DE', name: 'Alemán', flag: '🇩🇪', writingSystem: 'latin', readingAid: 'none', audioPolicy: 'recorded', piper: Object.freeze({ engine: 'piper', model: 'de_DE-thorsten_cc0-medium', repository: 'Thorsten-Voice/Piper-Thorsten-CC0', modelPath: 'onnx', revision: '9beb8542b91ec176ad58adbf9f6085f96b6caa17', attribution: 'Thorsten-Voice CC0 1.0; Piper-Thorsten-CC0 model' }), get piperVoice() { return this.piper.model; }, voiceStatus: 'configured', audioMode: 'recorded', audioFormat: 'opus', audioPath: './audio/de/', curriculum: Object.freeze({ A1: './languages/de/curriculum/a1/index.js' }), available: true }),
        nl: Object.freeze({ code: 'nl', locale: 'nl-NL', name: 'Neerlandés', flag: '🇳🇱', writingSystem: 'latin', readingAid: 'none', audioPolicy: 'planned', piper: Object.freeze({ engine: 'piper', model: 'nl_NL-mls-medium', repository: 'rhasspy/piper-voices', modelPath: 'nl/nl_NL/mls/medium', revision: '5ec43b186ef915a195d3ddbcfd9916e76c503c3f', attribution: 'Piper Dutch MLS voice' }), get piperVoice() { return this.piper.model; }, voiceStatus: 'candidate', audioPath: './audio/nl/', curriculum: Object.freeze({}), available: false }),
        ru: Object.freeze({ code: 'ru', locale: 'ru-RU', name: 'Ruso', flag: '🇷🇺', writingSystem: 'cyrillic', readingAid: 'optional', audioPolicy: 'planned', piper: Object.freeze({ engine: 'piper', model: 'ru_RU-ruslan-medium', repository: 'rhasspy/piper-voices', modelPath: 'ru/ru_RU/ruslan/medium', revision: '5ec43b186ef915a195d3ddbcfd9916e76c503c3f', attribution: 'Piper Russian Ruslan voice' }), get piperVoice() { return this.piper.model; }, voiceStatus: 'candidate', audioPath: './audio/ru/', curriculum: Object.freeze({}), available: false }),
        ja: Object.freeze({ code: 'ja', locale: 'ja-JP', name: 'Japonés', flag: '🇯🇵', writingSystem: 'japanese', readingAid: 'optional', audioPolicy: 'planned', piper: Object.freeze({ engine: 'piper', model: 'ja_JP-hi_fi_captain-medium', repository: 'rhasspy/piper-voices', modelPath: 'ja/ja_JP/hi_fi_captain/medium', revision: '5ec43b186ef915a195d3ddbcfd9916e76c503c3f', attribution: 'Piper Japanese Hi-Fi Captain voice' }), get piperVoice() { return this.piper.model; }, voiceStatus: 'unverified', audioPath: './audio/ja/', curriculum: Object.freeze({}), available: false }),
        ko: Object.freeze({ code: 'ko', locale: 'ko-KR', name: 'Coreano', flag: '🇰🇷', writingSystem: 'hangul', readingAid: 'optional', audioPolicy: 'planned', piper: Object.freeze({ engine: 'piper', model: 'ko_KR-kss-medium', repository: 'rhasspy/piper-voices', modelPath: 'ko/ko_KR/kss/medium', revision: '5ec43b186ef915a195d3ddbcfd9916e76c503c3f', attribution: 'Piper Korean KSS voice' }), get piperVoice() { return this.piper.model; }, voiceStatus: 'unverified', audioPath: './audio/ko/', curriculum: Object.freeze({}), available: false }),
    });;
    const validateLanguageConfig = (value: unknown): GuardiValidationResult => root.LanguageValidation.validateLanguageConfig(value);
    const validateLanguageCatalog = (entries: unknown): GuardiValidationResult => root.LanguageValidation.validateLanguageCatalog(entries);

    /** @param {unknown} code @returns {code is GuardiLanguageCode} */
    const supported = (code: unknown): code is GuardiLanguageCode => typeof code === 'string' && Object.prototype.hasOwnProperty.call(LANGUAGES, code);
    /** @type {GuardiLanguageCode} */
    let activeLanguage = 'pt-BR';
    /** @type {GuardiLanguageManagerOptions | null} */
    let adapter: GuardiLanguageManagerOptions | null = null;

    /** @param {GuardiLanguageCode} code @returns {GuardiLanguageCode} */
    function apply(code: GuardiLanguageCode): GuardiLanguageCode {
        activeLanguage = code;
        // The application chrome and explanations remain Spanish. Course renderers
        // should apply LANGUAGES[code].locale to target-language content elements.
        if (adapter && typeof adapter.onChange === 'function') adapter.onChange(code);
        try { if (root.localStorage) root.localStorage.setItem(STORAGE_KEY, code); } catch (_) {}
        return code;
    }

    /** @param {GuardiLanguageManagerOptions | null | undefined} options @returns {Promise<GuardiLanguageCode>} */
    async function init(options?: GuardiLanguageManagerOptions | null): Promise<GuardiLanguageCode> {
        adapter = options && typeof options === 'object' ? options : null;
        let persisted = null;
        let local = null;
        try { if (adapter && typeof adapter.read === 'function') persisted = await adapter.read(); } catch (_) {}
        try { if (root.localStorage) local = root.localStorage.getItem(STORAGE_KEY); } catch (_) {}
        /** @param {unknown} code @returns {code is GuardiLanguageCode} */
        const available = (code: unknown): code is GuardiLanguageCode => supported(code) && LANGUAGES[code].available;
        const selected = available(persisted) ? persisted : available(local) ? local : 'pt-BR';
        apply(selected);
        if (adapter && typeof adapter.write === 'function' && persisted !== selected) {
            try { await adapter.write(selected); } catch (_) {}
        }
        return selected;
    }

    /** @param {string} code @param {{ persist?: boolean }} [options] @returns {Promise<GuardiLanguageCode>} */
    async function setActiveLanguage(code: string, { persist = true }: { persist?: boolean } = {}): Promise<GuardiLanguageCode> {
        if (!supported(code)) throw new Error('Código de idioma no soportado.');
        if (!LANGUAGES[code].available) throw new Error('Este curso todavía no está disponible.');
        if (persist && adapter && typeof adapter.write === 'function') await adapter.write(code);
        return apply(code);
    }

    /** @returns {GuardiLanguageCode} */
    function getActiveLanguage(): GuardiLanguageCode { return activeLanguage; }
    /** @param {string} code @returns {string | null} */
    function getLocale(code: string): string | null { return supported(code) ? LANGUAGES[code].locale : null; }
    /** @param {string} code @returns {GuardiLanguageConfig | null} */
    function getLanguage(code: string): GuardiLanguageConfig | null { return supported(code) ? LANGUAGES[code] : null; }
    /** @param {string} code @returns {boolean} */
    function isSupported(code: string): boolean { return supported(code); }
    /** @param {string} code @returns {boolean} */
    function isAvailable(code: string): boolean { return supported(code) && LANGUAGES[code].available; }
    /** @returns {readonly GuardiLanguageConfig[]} */
    function list() { return Object.values(LANGUAGES); }

    root.LanguageManager = Object.freeze({
        STORAGE_KEY, LANGUAGES, init, setActiveLanguage, getActiveLanguage,
        getLanguage, getLocale, isSupported, isAvailable, list,
        validateLanguageConfig, validateLanguageCatalog
    });
})(typeof window !== 'undefined' ? window : globalThis as unknown as Window);
