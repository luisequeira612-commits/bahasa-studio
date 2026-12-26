(function (root) {
    'use strict';

    /** @param {unknown} value @returns {string} */
    const escapeHtml = value => String(value == null ? '' : value).replace(/[&<>"']/g, char => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        })[char]);
    /** @param {unknown} value @returns {RegExpMatchArray[]} */
    const wordTokens = value => [...String(value || '').matchAll(/[\p{L}\p{M}]+(?:[’'-][\p{L}\p{M}]+)*/gu)];
    /** @param {unknown} value @param {string} [locale] @returns {string} */
    const normToken = (value, locale) => String(value || '').normalize('NFKC').toLocaleLowerCase(locale || 'und').replace(/[^\p{L}\p{M}]/gu, '');

    root.TapTranslationTextUtils = Object.freeze({ escapeHtml, wordTokens, normToken });
})(typeof window !== 'undefined' ? window : globalThis);
