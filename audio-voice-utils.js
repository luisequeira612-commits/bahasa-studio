(function (root) {
    'use strict';
    function matchesActiveLanguage(voice, language) {
        const config = language && typeof language === 'object' ? language : {};
        const voiceLocale = String(voice && voice.lang || '').toLowerCase();
        const fallbackLocales = Array.isArray(config.voiceFallbackLocales) ? config.voiceFallbackLocales : [];
        if (fallbackLocales.length) return [config.locale, ...fallbackLocales].some(locale => String(locale).toLowerCase() === voiceLocale);
        const languageTag = String(config.locale || 'pt-BR').toLowerCase().split('-')[0];
        return voiceLocale.split('-')[0] === languageTag;
    }
    function voicePriority(voice, language) {
        const config = language && typeof language === 'object' ? language : {};
        const preferred = [config.locale, ...(Array.isArray(config.voiceFallbackLocales) ? config.voiceFallbackLocales : [])].map(locale => String(locale).toLowerCase());
        const index = preferred.indexOf(String(voice && voice.lang || '').toLowerCase());
        return index < 0 ? preferred.length : index;
    }
    function getActiveLanguageVoices(voices, language) {
        return (Array.isArray(voices) ? voices : []).filter(voice => matchesActiveLanguage(voice, language))
            .sort((a, b) => voicePriority(a, language) - voicePriority(b, language));
    }
    function voiceKey(voice) {
        return voice && voice.voiceURI || (String(voice && voice.lang || '') + ':' + String(voice && voice.name || ''));
    }
    root.AudioVoiceUtils = Object.freeze({ matchesActiveLanguage, voicePriority, getActiveLanguageVoices, voiceKey });
})(window);
