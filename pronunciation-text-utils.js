(function (root) {
    'use strict';

    /** @param {unknown} value @param {string} [locale] @returns {string} */
    function normalizeRecognizedSpeech(value, locale) {
        return String(value || '').toLocaleLowerCase(locale || 'pt-BR')
            .normalize('NFD').replace(/\p{M}/gu, '')
            .replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
    }

    root.PronunciationTextUtils = Object.freeze({ normalizeRecognizedSpeech });
})(typeof window !== 'undefined' ? window : globalThis);
