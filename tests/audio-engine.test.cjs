const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const crypto = require('node:crypto');

const source = fs.readFileSync(path.join(__dirname, '..', 'audio-engine.js'), 'utf8');

function createEngine(options = {}) {
    const spoken = [];
    const createdAudio = [];
    let availableVoices = options.voices || [];
    let cancelCalls = 0;
    const hint = { textContent: '💡 Toca una palabra en portugués para consultar su significado sin salir de la lección.' };
    const languageTrigger = { attributes: {}, setAttribute(name, value) { this.attributes[name] = value; } };
    const statuses = {
        audioVoiceStatus: { textContent: '' },
        voiceTestStatus: { textContent: '' },
        exerciseArea: { querySelectorAll: selector => selector === 'p' ? [hint] : [] },
        studyLanguageTrigger: languageTrigger
    };
    const synth = {
        getVoices: () => availableVoices,
        cancel: () => { cancelCalls++; },
        speak: utterance => spoken.push(utterance)
    };
    class Utterance {
        constructor(text) {
            this.text = text;
            this.lang = '';
            this.voice = null;
            this.rate = 1;
        }
    }
    class FakeAudio {
        constructor(src) {
            this.src = src;
            this.playbackRate = 1;
            this.preload = '';
            this.playCalls = 0;
            this.paused = false;
            createdAudio.push(this);
        }
        play() {
            this.playCalls++;
            return options.playPromise ? options.playPromise(this) : Promise.resolve();
        }
        pause() { this.paused = true; }
        fail() { if (this.onerror) this.onerror(); }
        end() { if (this.onended) this.onended(); }
    }
    const context = {
        window: {
            speechSynthesis: options.noSynth ? null : synth,
            LanguageManager: {
                getActiveLanguage: () => (options.language || { code: 'pt-BR' }).code,
                getLanguage: () => options.language || { code: 'pt-BR', locale: 'pt-BR', name: 'portugués', audioPath: './audio/pt-BR/', voiceStatus: 'configured', testPhrase: 'bom dia' }
            }
        },
        document: {
            baseURI: 'https://example.test/bahasa-studio/',
            getElementById: id => statuses[id] || null
        },
        SpeechSynthesisUtterance: Utterance,
        Audio: options.noAudio ? undefined : FakeAudio,
        fetch: options.fetch || (() => Promise.reject(new Error('fetch no simulado'))),
        TextEncoder,
        Uint8Array,
        DataView,
        alert: () => {}
    };
    vm.runInNewContext(source, context);
    return {
        engine: context.window.AudioEngine,
        spoken,
        createdAudio,
        statuses,
        hint,
        languageTrigger,
        setAvailableVoices(voices) { availableVoices = voices; },
        get cancelCalls() { return cancelCalls; }
    };
}

test('hashText coincide con el SHA-1 de export-audio-manifest y normaliza espacios/mayúsculas', () => {
    const setup = createEngine();
    const expected = crypto.createHash('sha1').update('halo dunia', 'utf8').digest('hex').slice(0, 12);
    assert.equal(setup.engine.hashText('  Halo   Dunia  '), expected);
});

test('reproduce el MP3 incluido aunque el dispositivo no tenga voz portuguesa', () => {
    const setup = createEngine();
    setup.engine.speak('Olá!');
    const expected = crypto.createHash('sha1').update('olá!', 'utf8').digest('hex').slice(0, 12);
    assert.equal(setup.createdAudio.length, 1);
    assert.equal(setup.createdAudio[0].src, './audio/pt-BR/' + expected + '.mp3');
    assert.equal(setup.createdAudio[0].playCalls, 1);
    assert.equal(setup.createdAudio[0].playbackRate, 1);
    assert.equal(setup.spoken.length, 0);
    assert.match(setup.statuses.audioVoiceStatus.textContent, /grabaciones Piper/i);
});

test('si falta el MP3 y no hay voz enumerada, solicita al navegador la voz del locale activo', () => {
    const setup = createEngine();
    setup.engine.speak('frase sin clip');
    setup.createdAudio[0].fail();
    assert.equal(setup.spoken.length, 1);
    assert.equal(setup.spoken[0].lang, 'pt-BR');
    assert.equal(setup.spoken[0].voice, null);
});

test('si falta el MP3, usa únicamente una voz portuguesa instalada como respaldo', () => {
    const voice = { name: 'Portuguese voice', lang: 'pt-BR' };
    const setup = createEngine({ voices: [voice] });
    setup.engine.speak('frase sin clip');
    setup.createdAudio[0].fail();
    assert.equal(setup.spoken.length, 1);
    assert.equal(setup.spoken[0].text, 'frase sin clip');
    assert.equal(setup.spoken[0].lang, 'pt-BR');
    assert.equal(setup.spoken[0].voice, voice);
});

test('la velocidad predeterminada reproduce el audio a velocidad natural', () => {
    const setup = createEngine();
    assert.equal(setup.engine.rate, 1);
    setup.engine.speak('Comer');
    assert.equal(setup.createdAudio[0].playbackRate, 1);
});

test('la velocidad seleccionada se aplica al MP3 que está sonando', () => {
    const setup = createEngine();
    setup.engine.speak('Olá!');
    assert.equal(setup.engine.setRate(0.7, false), true);
    assert.equal(setup.createdAudio[0].playbackRate, 0.7);
});

test('si el navegador no admite Audio, intenta solo el respaldo portugués', () => {
    const voice = { name: 'Portuguese voice', lang: 'pt-BR' };
    const setup = createEngine({ noAudio: true, voices: [voice] });
    setup.engine.speak('Olá!');
    assert.equal(setup.createdAudio.length, 0);
    assert.equal(setup.spoken.length, 1);
    assert.equal(setup.spoken[0].voice, voice);
});

test('el botón de prueba reproduce una frase incluida sin exigir voces del dispositivo', () => {
    const setup = createEngine();
    setup.engine.testVoice();
    assert.equal(setup.createdAudio.length, 1);
    assert.equal(setup.createdAudio[0].src, './audio/pt-BR/' +
        crypto.createHash('sha1').update('bom dia', 'utf8').digest('hex').slice(0, 12) + '.mp3');
    assert.match(setup.statuses.voiceTestStatus.textContent, /grabación Piper incluida/i);
});


test('el botón de prueba no reproduce una frase portuguesa para un idioma sin frase configurada', () => {
    const language = { code: 'pt-BR', locale: 'pt-BR', name: 'Portugués', audioPath: './audio/pt-BR/' };
    const setup = createEngine({ language });
    assert.equal(setup.engine.testVoice(), false);
    assert.equal(setup.createdAudio.length, 0);
    assert.equal(setup.spoken.length, 0);
    assert.match(setup.statuses.voiceTestStatus.textContent, /no hay una frase de prueba configurada/i);
});

test('usa la ruta y el locale de la configuración del idioma activo', () => {
    const language = { code: 'pt-BR', locale: 'pt-BR', name: 'Portugués', audioPath: './audio/pt-BR/' };
    const voice = { name: 'Portuguese voice', lang: 'pt-BR' };
    const setup = createEngine({ language, voices: [{ name: 'Spanish voice', lang: 'es-ES' }, voice] });
    setup.engine.speak('bom dia');
    const expected = crypto.createHash('sha1').update('bom dia', 'utf8').digest('hex').slice(0, 12);
    assert.equal(setup.createdAudio[0].src, './audio/pt-BR/' + expected + '.mp3');
    setup.createdAudio[0].fail();
    assert.equal(setup.spoken.length, 1);
    assert.equal(setup.spoken[0].lang, 'pt-BR');
    assert.equal(setup.spoken[0].voice, voice);
});

test('Portugués usa pt-BR del navegador aunque no haya voz enumerada', () => {
    const language = { code: 'pt-BR', locale: 'pt-BR', name: 'Portugués de Brasil', audioPath: './audio/pt-BR/' };
    const setup = createEngine({ language });
    setup.engine.speak('bom dia');
    setup.createdAudio[0].fail();
    assert.equal(setup.spoken.length, 1);
    assert.equal(setup.spoken[0].lang, 'pt-BR');
    assert.equal(setup.spoken[0].voice, null);
    assert.match(setup.statuses.audioVoiceStatus.textContent, /Portugués de Brasil/i);
});


test('expone la voz seleccionada con un nombre neutral al idioma activo', () => {
    const voice = { name: 'Portuguese voice', lang: 'pt-BR' };
    const setup = createEngine({ language: { code: 'pt-BR', locale: 'pt-BR', name: 'Portugués', audioPath: './audio/pt-BR/' }, voices: [voice] });
    setup.engine.refreshVoices();
    assert.equal(setup.engine.activeLanguageVoice, voice);
    assert.equal(setup.engine.idVoice, undefined);
});


test('acepta una voz pt-PT como respaldo para el curso pt-BR', () => {
    const language = { code: 'pt-BR', locale: 'pt-BR', name: 'Portugués de Brasil', audioPath: './audio/pt-BR/' };
    const voice = { name: 'Portuguese Portugal', lang: 'pt-PT' };
    const setup = createEngine({ language, voices: [voice] });
    setup.engine.speak('bom dia');
    setup.createdAudio[0].fail();
    assert.equal(setup.spoken.length, 1);
    assert.equal(setup.spoken[0].lang, 'pt-PT');
    assert.equal(setup.spoken[0].voice, voice);
});


test('localiza el mensaje de consulta y la etiqueta accesible al idioma activo', () => {
    const language = { code: 'pt-BR', locale: 'pt-BR', name: 'Portugués', audioPath: './audio/pt-BR/' };
    const setup = createEngine({ language });
    setup.engine.localizeCourseLabels();
    assert.equal(setup.hint.textContent, '💡 Toca una palabra en portugués para consultar su significado sin salir de la lección.');
    assert.equal(setup.languageTrigger.attributes['aria-label'], 'Cambiar idioma de estudio. Portugués actual');
    language.name = 'portugués';
    language.locale = 'pt-BR';
    setup.engine.localizeCourseLabels();
    assert.equal(setup.hint.textContent, '💡 Toca una palabra en portugués para consultar su significado sin salir de la lección.');
    assert.equal(setup.languageTrigger.attributes['aria-label'], 'Cambiar idioma de estudio. portugués actual');
});

test('las seis palabras iniciales de PT-BR usan la ruta y el locale portugueses', () => {
    const language = { code: 'pt-BR', locale: 'pt-BR', name: 'Portugués', audioPath: './audio/pt-BR/' };
    for (const word of ['olá', 'oi', 'bom dia', 'boa tarde', 'boa noite', 'tchau']) {
        const setup = createEngine({ language });
        setup.engine.speak(word);
        const expected = crypto.createHash('sha1').update(word, 'utf8').digest('hex').slice(0, 12);
        assert.equal(setup.createdAudio[0].src, './audio/pt-BR/' + expected + '.mp3', word);
        setup.createdAudio[0].fail();
        assert.equal(setup.spoken.length, 1, word);
        assert.equal(setup.spoken[0].text, word, word);
        assert.equal(setup.spoken[0].lang, 'pt-BR', word);
    }
});

test('PT-BR nunca usa una voz portuguesa aunque sea la única instalada', () => {
    const language = { code: 'pt-BR', locale: 'pt-BR', name: 'Portugués', audioPath: './audio/pt-BR/' };
    const voice = { name: 'Spanish device voice', lang: 'es-ES' };
    const setup = createEngine({ language, voices: [voice] });
    setup.engine.speak('olá');
    setup.createdAudio[0].fail();
    assert.equal(setup.spoken.length, 1);
    assert.equal(setup.spoken[0].lang, 'pt-BR');
    assert.equal(setup.spoken[0].voice, null);
});

test('prefiere la ruta del manifiesto Piper para el idioma activo', () => {
    const language = { code: 'pt-BR', locale: 'pt-BR', name: 'Portugués', audioPath: './audio/pt-BR/' };
    const setup = createEngine({ language });
    const key = 'pt-BR:' + setup.engine.hashText('bom dia');
    setup.engine.audioManifestLoaded = true;
    setup.engine.audioManifest.set(key, { file: './audio/pt-BR/manifest-clip.mp3' });
    setup.engine.speak('bom dia');
    assert.equal(setup.createdAudio.length, 1);
    assert.equal(setup.createdAudio[0].src, './audio/pt-BR/manifest-clip.mp3');
    assert.equal(setup.spoken.length, 0);
});

test('si el manifiesto está cargado y no existe el texto, usa TTS del locale sin probar una ruta huérfana', () => {
    const language = { code: 'pt-BR', locale: 'pt-BR', name: 'Portugués', audioPath: './audio/pt-BR/' };
    const setup = createEngine({ language });
    setup.engine.audioManifestLoaded = true;
    setup.engine.speak('texto sin grabación');
    assert.equal(setup.createdAudio.length, 0);
    assert.equal(setup.spoken.length, 1);
    assert.equal(setup.spoken[0].lang, 'pt-BR');
});

test('el estado de voz reconoce la biblioteca Piper del manifiesto portugués', () => {
    const language = { code: 'pt-BR', locale: 'pt-BR', name: 'Portugués', audioPath: './audio/pt-BR/' };
    const setup = createEngine({ language });
    setup.engine.audioManifestLoaded = true;
    setup.engine.audioManifest.set('pt-BR:' + setup.engine.hashText('olá'), { file: './audio/pt-BR/olá.mp3' });
    setup.engine.updateVoiceStatus();
    assert.match(setup.statuses.audioVoiceStatus.textContent, /incluye grabaciones Piper para portugués/i);
});

test('el botón de prueba usa la frase portuguesa y su clip del manifiesto', () => {
    const language = {
        code: 'pt-BR', locale: 'pt-BR', name: 'Portugués',
        audioPath: './audio/pt-BR/', testPhrase: 'olá'
    };
    const setup = createEngine({ language });
    setup.engine.audioManifestLoaded = true;
    setup.engine.audioManifest.set('pt-BR:' + setup.engine.hashText('olá'), { file: './audio/pt-BR/olá.mp3' });
    assert.equal(setup.engine.testVoice(), true);
    assert.equal(setup.createdAudio.length, 1);
    assert.equal(setup.createdAudio[0].src, './audio/pt-BR/olá.mp3');
    assert.equal(setup.spoken.length, 0);
});


test('PT-BR con audioMode recorded prioriza el MP3 y conserva la voz del dispositivo como respaldo', () => {
    const preferred = { name: 'Brazilian Portuguese', lang: 'pt-BR' };
    const fallback = { name: 'European Portuguese', lang: 'pt-PT' };
    const language = {
        code: 'pt-BR', locale: 'pt-BR', name: 'Portugués de Brasil',
        audioPath: './audio/pt-BR/', audioMode: 'recorded', audioPolicy: 'recorded',
        voiceStatus: 'configured', voiceFallbackLocales: ['pt-PT'], testPhrase: 'olá'
    };
    const setup = createEngine({ language, voices: [fallback, preferred] });
    setup.engine.audioManifestLoaded = true;
    setup.engine.audioManifest.set('pt-BR:' + setup.engine.hashText('bom dia'), {
        file: './audio/pt-BR/manifest-bom-dia.mp3'
    });
    setup.engine.refreshVoices();
    assert.equal(setup.engine.speak('bom dia'), true);
    assert.equal(setup.createdAudio.length, 1);
    assert.equal(setup.createdAudio[0].src, './audio/pt-BR/manifest-bom-dia.mp3');
    assert.equal(setup.spoken.length, 0);
    assert.equal(setup.engine.activeLanguageVoice, preferred);
});

test('PT-BR usa pt-PT como respaldo explícito cuando falta una voz pt-BR', () => {
    const fallback = { name: 'European Portuguese', lang: 'pt-PT' };
    const language = {
        code: 'pt-BR', locale: 'pt-BR', name: 'Portugués de Brasil',
        audioPath: './audio/pt-BR/', audioMode: 'speechSynthesis',
        voiceFallbackLocales: ['pt-PT']
    };
    const setup = createEngine({ language, voices: [fallback] });
    assert.equal(setup.engine.speak('bom dia'), true);
    assert.equal(setup.createdAudio.length, 0);
    assert.equal(setup.spoken.length, 1);
    assert.equal(setup.spoken[0].lang, 'pt-PT');
    assert.equal(setup.spoken[0].voice, fallback);
});

test('PT-BR no usa voces de otros idiomas y mantiene el locale solicitado si no hay voz portuguesa', () => {
    const language = {
        code: 'pt-BR', locale: 'pt-BR', name: 'Portugués de Brasil',
        audioPath: './audio/pt-BR/', audioMode: 'speechSynthesis',
        voiceFallbackLocales: ['pt-PT']
    };
    const setup = createEngine({ language, voices: [{ name: 'Spanish voice', lang: 'es-ES' }] });
    assert.equal(setup.engine.speak('bom dia'), true);
    assert.equal(setup.createdAudio.length, 0);
    assert.equal(setup.spoken.length, 1);
    assert.equal(setup.spoken[0].lang, 'pt-BR');
    assert.equal(setup.spoken[0].voice, null);
});

test('PT-BR puede usar el locale solicitado mientras el navegador todavía no enumera voces', () => {
    const language = {
        code: 'pt-BR', locale: 'pt-BR', name: 'Portugués',
        audioPath: './audio/pt-BR/', audioMode: 'speechSynthesis',
        voiceFallbackLocales: ['pt-PT']
    };
    const setup = createEngine({ language, voices: [] });
    assert.equal(setup.engine.speak('bom dia'), true);
    assert.equal(setup.createdAudio.length, 0);
    assert.equal(setup.spoken.length, 1);
    assert.equal(setup.spoken[0].lang, 'pt-BR');
    assert.equal(setup.spoken[0].voice, null);
});


test('la carga del manifiesto registra un fallo HTTP sin marcarlo como cargado', async () => {
    const setup = createEngine({
        fetch: async () => ({ ok: false, status: 503 })
    });
    await setup.engine.loadAudioManifest();
    assert.equal(setup.engine.audioManifestLoaded, false);
    assert.equal(setup.engine.audioManifest.size, 0);
});

test('la carga del manifiesto maneja JSON inválido y permite reintentar', async () => {
    let attempts = 0;
    const setup = createEngine({
        fetch: async () => {
            attempts++;
            if (attempts === 1) {
                return { ok: true, json: async () => { throw new SyntaxError('JSON inválido'); } };
            }
            return {
                ok: true,
                json: async () => ({
                    entries: [{ language: 'pt-BR', text: 'bom dia', file: './audio/pt-BR/bom-dia.mp3' }]
                })
            };
        }
    });

    await setup.engine.loadAudioManifest();
    assert.equal(setup.engine.audioManifestLoaded, false);

    await setup.engine.loadAudioManifest();
    assert.equal(setup.engine.audioManifestLoaded, true);
    assert.equal(attempts, 2);
    assert.equal(
        setup.engine.audioManifest.get('pt-BR:' + setup.engine.hashText('bom dia')).file,
        './audio/pt-BR/bom-dia.mp3'
    );
});

test('un manifiesto con estructura inválida no se marca como cargado', async () => {
    const setup = createEngine({
        fetch: async () => ({ ok: true, json: async () => ({ entries: {} }) })
    });
    await setup.engine.loadAudioManifest();
    assert.equal(setup.engine.audioManifestLoaded, false);
});

test('si falla la carga del manifiesto, conserva la ruta MP3 determinista para uso offline', async () => {
    const setup = createEngine({
        fetch: async () => { throw new TypeError('sin conexión'); }
    });
    await setup.engine.loadAudioManifest();
    assert.equal(setup.engine.audioManifestLoaded, false);

    assert.equal(setup.engine.speak('bom dia'), true);
    const expected = crypto.createHash('sha1').update('bom dia', 'utf8').digest('hex').slice(0, 12);
    assert.equal(setup.createdAudio[0].src, './audio/pt-BR/' + expected + '.mp3');
    assert.equal(setup.createdAudio[0].playCalls, 1);
});

test('un rechazo NotAllowedError pide interacción sin activar TTS automáticamente', async () => {
    const setup = createEngine({
        playPromise: () => Promise.reject(Object.assign(new Error('gesto requerido'), { name: 'NotAllowedError' }))
    });
    setup.engine.speak('bom dia');
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(setup.spoken.length, 0);
    assert.match(setup.statuses.audioVoiceStatus.textContent, /toca el botón de audio/i);
});

test('un rechazo de reproducción distinto de NotAllowedError activa el respaldo del dispositivo', async () => {
    const setup = createEngine({
        playPromise: () => Promise.reject(new Error('decodificación fallida'))
    });
    setup.engine.speak('bom dia');
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(setup.spoken.length, 1);
    assert.equal(setup.spoken[0].text, 'bom dia');
    assert.equal(setup.spoken[0].lang, 'pt-BR');
});
