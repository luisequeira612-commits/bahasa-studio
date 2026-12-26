type PronunciationTextUtilsApi = Readonly<{
    normalizeRecognizedSpeech(value: unknown, locale?: string): string;
}>;
type PronunciationTextUtilsRoot = typeof globalThis & {
    PronunciationTextUtils?: PronunciationTextUtilsApi;
};
(function (root: PronunciationTextUtilsRoot) {
    'use strict';
    function normalizeRecognizedSpeech(value: unknown, locale?: string): string {
        return String(value || '').toLocaleLowerCase(locale || 'pt-BR')
            .normalize('NFD').replace(/\\p{M}/gu, '')
            .replace(/[^\\p{L}\\p{N}\\s]/gu, ' ').replace(/\\s+/g, ' ').trim();
    }
    root.PronunciationTextUtils = Object.freeze({ normalizeRecognizedSpeech });
})(typeof window !== 'undefined' ? window : globalThis);
