window.AudioEngine = {
    synth: window.speechSynthesis || null,
    voices: [],
    activeLanguageVoice: null,
    selectedVoice: null,
    voicePreference: 'auto',
    currentAudio: null,
    rate: 1,
    getLanguageConfig() {
        const manager = window.LanguageManager;
        const code = manager && typeof manager.getActiveLanguage === 'function' ? manager.getActiveLanguage() : 'pt-BR';
        const config = manager && typeof manager.getLanguage === 'function' ? manager.getLanguage(code) : null;
        return config || { code: 'pt-BR', locale: 'pt-BR', name: 'idioma del curso', audioPath: './audio/pt-BR/', audioMode: 'recorded', audioFormat: 'mp3' };
    },
    matchesActiveLanguage(voice) {
        const language = this.getLanguageConfig();
        const voiceLocale = String(voice && voice.lang || '').toLowerCase();
        const fallbackLocales = Array.isArray(language.voiceFallbackLocales) ? language.voiceFallbackLocales : [];
        if (fallbackLocales.length) return [language.locale, ...fallbackLocales].some(locale => String(locale).toLowerCase() === voiceLocale);
        const languageTag = String(language.locale || 'pt-BR').toLowerCase().split('-')[0];
        return voiceLocale.split('-')[0] === languageTag;
    },
    voicePriority(voice) {
        const language = this.getLanguageConfig();
        const preferred = [language.locale, ...(Array.isArray(language.voiceFallbackLocales) ? language.voiceFallbackLocales : [])].map(x => String(x).toLowerCase());
        const index = preferred.indexOf(String(voice && voice.lang || '').toLowerCase());
        return index < 0 ? preferred.length : index;
    },
    getActiveLanguageVoices() {
        return this.voices.filter(voice => this.matchesActiveLanguage(voice)).sort((a,b) => this.voicePriority(a)-this.voicePriority(b));
    },
    voiceKey(voice) {
        return voice.voiceURI || (String(voice.lang || '') + ':' + String(voice.name || ''));
    },
    hashText(text) {
        return window.AudioTextHash.hashText(text);
    },
    stopCurrentAudio() {
        if (!this.currentAudio) return;
        this.currentAudio.pause();
        this.currentAudio = null;
    },
    setRate(value, persist = true) {
        const rate = Number(value);
        if (![0.5, 0.7, 0.85, 1].includes(rate)) return false;
        this.rate = rate;
        ['audioPlaybackRate', 'lessonAudioPlaybackRate'].forEach(id => {
            const control = document.getElementById(id);
            if (control) control.value = String(rate);
        });
        if (this.currentAudio) this.currentAudio.playbackRate = rate;
        if (persist && typeof DB !== 'undefined') {
            DB.set('settings', 'audioPlaybackRate', rate)
                .catch(error => console.error('No se pudo guardar la velocidad de audio:', error));
        }
        return true;
    },
    renderVoiceOptions() {
        const select = document.getElementById('audioVoiceSelect');
        if (!select) return;
        select.replaceChildren();
        const automatic = document.createElement('option');
        automatic.value = 'auto';
        automatic.textContent = 'Automática (recomendada)';
        select.appendChild(automatic);
        this.getActiveLanguageVoices().forEach(voice => {
            const option = document.createElement('option');
            option.value = this.voiceKey(voice);
            option.textContent = voice.name + ' (' + voice.lang + ')';
            select.appendChild(option);
        });
        const available = this.voices.some(voice =>
            this.matchesActiveLanguage(voice) &&
            this.voiceKey(voice) === this.voicePreference
        );
        select.value = available ? this.voicePreference : 'auto';
    },
    updateVoiceStatus() {
        const status = document.getElementById('audioVoiceStatus');
        if (!status) return;
        const language = this.getLanguageConfig();
        const voices = this.getActiveLanguageVoices();
        const languageName = String(language.name || language.code || 'idioma del curso').toLowerCase();
        if (language.audioMode === 'speechSynthesis') {
            const locales = [language.locale, ...(Array.isArray(language.voiceFallbackLocales) ? language.voiceFallbackLocales : [])].filter(Boolean).join(' / ');
            const active = this.selectedVoice || this.activeLanguageVoice || voices[0];
            status.textContent = active ? 'Voz del dispositivo para ' + languageName + ': ' + active.name + ' (' + active.lang + ').'
                : 'No hay una voz compatible para ' + languageName + '. Activa una voz ' + locales + ' en el dispositivo.';
            return;
        }
        const hasRecordedAudio = language.audioMode === 'recorded' && ['mp3', 'opus'].includes(String(language.audioFormat || '').toLowerCase());
        if (hasRecordedAudio) {
            const active = this.selectedVoice || this.activeLanguageVoice;
            status.textContent = 'La app incluye grabaciones para ' + languageName +
                '. Voz del dispositivo disponible como respaldo' + (active ? ': ' + active.name : '') + '.';
        } else {
            status.textContent = 'Si falta una grabación, el navegador intentará reproducir la frase en ' +
                languageName + ' con una voz compatible del dispositivo.';
        }
    },
    refreshVoices() {
        if (!this.synth) {
            this.voices = [];
            this.activeLanguageVoice = null;
            this.selectedVoice = null;
            this.renderVoiceOptions();
            this.updateVoiceStatus();
            return;
        }
        this.voices = this.synth.getVoices() || [];
        const languageVoices = this.getActiveLanguageVoices();
        this.activeLanguageVoice = languageVoices[0] || null;
        this.selectedVoice = languageVoices.find(voice => this.voiceKey(voice) === this.voicePreference) || this.activeLanguageVoice;
        this.renderVoiceOptions();
        this.updateVoiceStatus();
    },
    setVoice(value, persist = true) {
        const preference = String(value || 'auto');
        this.voicePreference = preference;
        this.selectedVoice = preference === 'auto'
            ? this.activeLanguageVoice
            : this.voices.find(voice =>
                this.matchesActiveLanguage(voice) &&
                this.voiceKey(voice) === preference
            ) || this.activeLanguageVoice;
        this.renderVoiceOptions();
        this.updateVoiceStatus();
        if (persist && typeof DB !== 'undefined') {
            DB.set('settings', 'audioVoiceURI', preference)
                .catch(error => console.error('No se pudo guardar la voz de audio:', error));
        }
        return true;
    },
    localizeCourseLabels() {
        const language = this.getLanguageConfig();
        const languageName = String(language.name || language.code || 'idioma del curso').toLowerCase();
        const area = document.getElementById('exerciseArea');
        if (area && typeof area.querySelectorAll === 'function') {
            area.querySelectorAll('p').forEach(paragraph => {
                if (/Toca una palabra en .+? para consultar su significado sin salir de la lección\./i.test(paragraph.textContent || '')) {
                    const localizedHint = '💡 Toca una palabra en ' + languageName +
                        ' para consultar su significado sin salir de la lección.';
                    if (paragraph.textContent !== localizedHint) paragraph.textContent = localizedHint;
                }
            });
        }
        const languageTrigger = document.getElementById('studyLanguageTrigger');
        if (languageTrigger && typeof languageTrigger.setAttribute === 'function') {
            languageTrigger.setAttribute('aria-label', 'Cambiar idioma de estudio. ' + language.name + ' actual');
        }
    },
    observeCourseLabels() {
        this.localizeCourseLabels();
        const area = document.getElementById('exerciseArea');
        if (area && typeof MutationObserver === 'function') {
            this.lessonLabelObserver = new MutationObserver(() => this.localizeCourseLabels());
            this.lessonLabelObserver.observe(area, { childList: true, subtree: true, characterData: true });
        }
    },
    init() {
        this.refreshVoices();
        this.observeCourseLabels();
        if (this.synth && this.synth.onvoiceschanged !== undefined) {
            this.synth.onvoiceschanged = () => this.refreshVoices();
        }
    },
    speakWithDeviceVoice(text) {
        const language = this.getLanguageConfig();
        const languageName = String(language.name || language.code || 'idioma del curso').toLowerCase();
        if (!this.synth) {
            const status = document.getElementById('audioVoiceStatus');
            if (status) status.textContent = 'Esta frase no tiene una grabación disponible y el navegador no ofrece una voz de respaldo para ' + languageName + '.';
            return false;
        }
        this.refreshVoices();
        const voice = this.selectedVoice || this.activeLanguageVoice;
        this.synth.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = voice && this.matchesActiveLanguage(voice) ? voice.lang : (language.locale || 'pt-BR');
        if (voice && this.matchesActiveLanguage(voice)) {
            // A Portuguese (pt-PT) device voice is also a valid fallback for pt-BR.
            utter.voice = voice;
        }
        utter.rate = this.rate;
        this.synth.speak(utter);
        if (!voice) {
            const status = document.getElementById('audioVoiceStatus');
            if (status) status.textContent = 'El navegador intentará reproducir esta frase en ' + languageName +
                ' usando el idioma solicitado, aunque no haya una voz enumerada por el dispositivo.';
        }
        return true;
    },
    playRecorded(text) {
        if (typeof Audio !== 'function') return false;
        const id = this.hashText(text);
        if (!id) return false;
        const language = this.getLanguageConfig();
        const format = String(language.audioFormat || '').toLowerCase();
        if (!language.audioPath || !['mp3', 'opus'].includes(format)) return false;
        const audioPath = language.audioPath + id + '.' + format;
        this.stopCurrentAudio();
        const audio = new Audio(audioPath);
        audio.preload = 'auto';
        audio.playbackRate = this.rate;
        this.currentAudio = audio;
        let fallbackStarted = false;
        const fallback = () => {
            if (fallbackStarted || this.currentAudio !== audio) return;
            fallbackStarted = true;
            this.currentAudio = null;
            this.speakWithDeviceVoice(text);
        };
        audio.onerror = fallback;
        audio.onended = () => {
            if (this.currentAudio === audio) this.currentAudio = null;
        };
        try {
            const playback = audio.play();
            if (playback && typeof playback.catch === 'function') {
                playback.catch(error => {
                    if (fallbackStarted || this.currentAudio !== audio) return;
                    if (error && error.name === 'NotAllowedError') {
                        this.currentAudio = null;
                        const status = document.getElementById('audioVoiceStatus');
                        if (status) status.textContent = 'Toca el botón de audio para reproducir la grabación.';
                        return;
                    }
                    fallback();
                });
            }
        } catch (_) {
            fallback();
        }
        return true;
    },
    speak(text) {
        const value = String(text ?? '').trim();
        if (!value) return false;
        this.updateVoiceStatus();
        if (this.getLanguageConfig().audioMode === 'speechSynthesis') return this.speakWithDeviceVoice(value);
        if (this.playRecorded(value)) return true;
        return this.speakWithDeviceVoice(value);
    },
    testVoice() {
        const language = this.getLanguageConfig();
        const phrase = String(language.testPhrase || '').trim();
        const status = document.getElementById('voiceTestStatus');
        if (!phrase) {
            if (status) status.textContent = 'Todavía no hay una frase de prueba configurada para este idioma.';
            return false;
        }
        this.refreshVoices();
        if (status) status.textContent = language.audioMode === 'speechSynthesis'
            ? 'Probando la voz del dispositivo para ' + String(language.name || language.code).toLowerCase() + '.'
            : 'Probando una grabación incluida. No necesitas instalar una voz.';
        return this.speak(phrase);
    }
};
