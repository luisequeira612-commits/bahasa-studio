type AudioVoice = {
    readonly lang?: string;
    readonly name?: string;
    readonly voiceURI?: string;
};
type AudioVoiceLanguage = {
    readonly locale?: unknown;
    readonly voiceFallbackLocales?: readonly unknown[];
};
type AudioVoiceUtilsApi = Readonly<{
    matchesActiveLanguage(voice: AudioVoice | null | undefined, language: AudioVoiceLanguage | null | undefined): boolean;
    voicePriority(voice: AudioVoice | null | undefined, language: AudioVoiceLanguage | null | undefined): number;
    getActiveLanguageVoices(voices: readonly AudioVoice[] | null | undefined, language: AudioVoiceLanguage | null | undefined): AudioVoice[];
    voiceKey(voice: AudioVoice): string;
}>;
type AudioVoiceUtilsRoot = typeof globalThis & { AudioVoiceUtils?: AudioVoiceUtilsApi };
(function (root: AudioVoiceUtilsRoot) {
    'use strict';
    function matchesActiveLanguage(voice: AudioVoice | null | undefined, language: AudioVoiceLanguage | null | undefined): boolean {
        const config = language && typeof language === 'object' ? language : {};
        const voiceLocale = String(voice && voice.lang || '').toLowerCase();
        const fallbackLocales = Array.isArray(config.voiceFallbackLocales) ? config.voiceFallbackLocales : [];
        if (fallbackLocales.length) return [config.locale, ...fallbackLocales].some(locale => String(locale).toLowerCase() === voiceLocale);
        const languageTag = String(config.locale || 'pt-BR').toLowerCase().split('-')[0];
        return voiceLocale.split('-')[0] === languageTag;
    }
    function voicePriority(voice: AudioVoice | null | undefined, language: AudioVoiceLanguage | null | undefined): number {
        const config = language && typeof language === 'object' ? language : {};
        const preferred = [config.locale, ...(Array.isArray(config.voiceFallbackLocales) ? config.voiceFallbackLocales : [])].map(locale => String(locale).toLowerCase());
        const index = preferred.indexOf(String(voice && voice.lang || '').toLowerCase());
        return index < 0 ? preferred.length : index;
    }
    function getActiveLanguageVoices(voices: readonly AudioVoice[] | null | undefined, language: AudioVoiceLanguage | null | undefined): AudioVoice[] {
        return (Array.isArray(voices) ? voices as AudioVoice[] : []).filter(voice => matchesActiveLanguage(voice, language))
            .sort((a, b) => voicePriority(a, language) - voicePriority(b, language));
    }
    function voiceKey(voice: AudioVoice): string {
        return voice.voiceURI || (String(voice.lang || '') + ':' + String(voice.name || ''));
    }
    root.AudioVoiceUtils = Object.freeze({ matchesActiveLanguage, voicePriority, getActiveLanguageVoices, voiceKey });
})(window as AudioVoiceUtilsRoot);
