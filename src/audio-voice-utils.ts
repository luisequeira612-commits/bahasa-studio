type AudioVoiceUtilsVoice = { lang?: string; voiceURI?: string; name?: string };
type AudioVoiceUtilsLanguage = { locale?: unknown; voiceFallbackLocales?: unknown };
type AudioVoiceUtilsRoot = typeof globalThis & {
    AudioVoiceUtils?: {
        matchesActiveLanguage(voice: AudioVoiceUtilsVoice | null | undefined, language: AudioVoiceUtilsLanguage | null | undefined): boolean;
        voicePriority(voice: AudioVoiceUtilsVoice | null | undefined, language: AudioVoiceUtilsLanguage | null | undefined): number;
        getActiveLanguageVoices(voices: unknown, language: AudioVoiceUtilsLanguage | null | undefined): AudioVoiceUtilsVoice[];
        voiceKey(voice: AudioVoiceUtilsVoice): string;
    };
};

(function (root: AudioVoiceUtilsRoot) {
    'use strict';
    function matchesActiveLanguage(voice: AudioVoiceUtilsVoice | null | undefined, language: AudioVoiceUtilsLanguage | null | undefined): boolean {
        const config = language && typeof language === 'object' ? language : {};
        const voiceLocale = String(voice && voice.lang || '').toLowerCase();
        const fallbackLocales = Array.isArray(config.voiceFallbackLocales) ? config.voiceFallbackLocales : [];
        if (fallbackLocales.length)
            return [config.locale, ...fallbackLocales].some(locale => String(locale).toLowerCase() === voiceLocale);
        const languageTag = String(config.locale || 'pt-BR').toLowerCase().split('-')[0];
        return voiceLocale.split('-')[0] === languageTag;
    }
    function voicePriority(voice: AudioVoiceUtilsVoice | null | undefined, language: AudioVoiceUtilsLanguage | null | undefined): number {
        const config = language && typeof language === 'object' ? language : {};
        const preferred = [config.locale, ...(Array.isArray(config.voiceFallbackLocales) ? config.voiceFallbackLocales : [])].map(locale => String(locale).toLowerCase());
        const index = preferred.indexOf(String(voice && voice.lang || '').toLowerCase());
        return index < 0 ? preferred.length : index;
    }
    function getActiveLanguageVoices(voices: unknown, language: AudioVoiceUtilsLanguage | null | undefined): AudioVoiceUtilsVoice[] {
        return (Array.isArray(voices) ? voices : []).filter((voice): voice is AudioVoiceUtilsVoice => matchesActiveLanguage(voice, language))
            .sort((a, b) => voicePriority(a, language) - voicePriority(b, language));
    }
    function voiceKey(voice: AudioVoiceUtilsVoice): string {
        return voice.voiceURI || (String(voice.lang || '') + ':' + String(voice.name || ''));
    }
    root.AudioVoiceUtils = Object.freeze({ matchesActiveLanguage, voicePriority, getActiveLanguageVoices, voiceKey });
})(window as AudioVoiceUtilsRoot);
