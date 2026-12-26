(function (root) {
    'use strict';

    /** @param {unknown} prompt @param {string} language @returns {{ label: string, phrase: string }} */
    function parseTranslationPrompt(prompt, language) {
        const text = String(prompt || '');
        const colon = text.match(/^(.+?:)\s*(?:[«“"'](.+?)[»”"']|(.+))$/u);
        if (colon) return { label: colon[1], phrase: (colon[2] || colon[3] || '').trim() };
        const quoted = text.match(/^(.+?)\s*[«“"'](.+?)[»”"']\s*\??$/u);
        if (quoted) return { label: quoted[1].trim(), phrase: quoted[2].trim() };
        return { label: language === 'es' ? 'Traduce al idioma objetivo:' : text, phrase: text };
    }

    /** @param {unknown} prompt @returns {{ label: string, phrase: string } | null} */
    function parseMeaningPrompt(prompt) {
        const match = String(prompt || '').match(/^(¿Qué significa)\s*[«“"']?(.+?)[»”"']?\?$/iu);
        return match ? { label: match[1] + ':', phrase: match[2].trim() } : null;
    }

    root.TapTranslationPromptParser = Object.freeze({
        parseTranslationPrompt,
        parseMeaningPrompt
    });
})(window);
