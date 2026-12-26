type TapTranslationPromptResult = { label: string; phrase: string };
type TapTranslationPromptRoot = typeof globalThis & { TapTranslationPromptParser?: Readonly<{
    parseTranslationPrompt(prompt: unknown, language: string): TapTranslationPromptResult;
    parseMeaningPrompt(prompt: unknown): TapTranslationPromptResult | null;
}> };
(function (root: TapTranslationPromptRoot) {
    'use strict';
    function parseTranslationPrompt(prompt: unknown, language: string): TapTranslationPromptResult {
        const text = String(prompt || '');
        const colon = text.match(/^(.+?:)\s*(?:[«“"'](.+?)[»”"']|(.+))$/u);
        if (colon) return { label: colon[1], phrase: (colon[2] || colon[3] || '').trim() };
        const quoted = text.match(/^(.+?)\s*[«“"'](.+?)[»”"']\s*\??$/u);
        if (quoted) return { label: quoted[1].trim(), phrase: quoted[2].trim() };
        return { label: language === 'es' ? 'Traduce al idioma objetivo:' : text, phrase: text };
    }
    function parseMeaningPrompt(prompt: unknown): TapTranslationPromptResult | null {
        const match = String(prompt || '').match(/^(¿Qué significa)\s*[«“"']?(.+?)[»”"']?\?$/iu);
        return match ? { label: match[1] + ':', phrase: match[2].trim() } : null;
    }
    root.TapTranslationPromptParser = Object.freeze({ parseTranslationPrompt, parseMeaningPrompt });
})(window as TapTranslationPromptRoot);
