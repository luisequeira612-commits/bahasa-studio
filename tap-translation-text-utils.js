(function (root) {
    'use strict';
    const htmlEntities = {
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    };
    const escapeHtml = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, char => htmlEntities[char]);

    const wordTokens = (value) =>
        [...String(value || '').matchAll(/[\p{L}\p{M}]+(?:[’'-][\p{L}\p{M}]+)*/gu)];

    const normToken = (value, locale) =>
        String(value || '').normalize('NFKC').toLocaleLowerCase(locale || 'und').replace(/[^\p{L}\p{M}]/gu, '');

    root.TapTranslationTextUtils = Object.freeze({ escapeHtml, wordTokens, normToken });
})(typeof window !== 'undefined' ? window : globalThis);
