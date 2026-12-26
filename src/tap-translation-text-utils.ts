type TapTranslationTextUtilsApi = Readonly<{
    escapeHtml(value: unknown): string;
    wordTokens(value: unknown): RegExpMatchArray[];
    normToken(value: unknown, locale?: string): string;
}>;

type TapTranslationRoot = typeof globalThis & {
    TapTranslationTextUtils?: TapTranslationTextUtilsApi;
};

(function (root: TapTranslationRoot) {
    'use strict';
    const htmlEntities: Record<string, string> = {
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    };
    const escapeHtml = (value: unknown): string => String(value == null ? '' : value).replace(/[&<>"']/g, char => htmlEntities[char]);

    const wordTokens = (value: unknown): RegExpMatchArray[] =>
        [...String(value || '').matchAll(/[\p{L}\p{M}]+(?:[’'-][\p{L}\p{M}]+)*/gu)];

    const normToken = (value: unknown, locale?: string): string =>
        String(value || '').normalize('NFKC').toLocaleLowerCase(locale || 'und').replace(/[^\p{L}\p{M}]/gu, '');

    root.TapTranslationTextUtils = Object.freeze({ escapeHtml, wordTokens, normToken });
})(typeof window !== 'undefined' ? window : globalThis);
