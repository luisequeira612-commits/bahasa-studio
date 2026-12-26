const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '..', 'audio-voice-utils.js'), 'utf8');
const context = { window: {} };
vm.runInNewContext(source, context);
const utils = context.window.AudioVoiceUtils;

test('coincide con el locale principal y admite el idioma base sin fallbacks explícitos', () => {
    const language = { locale: 'pt-BR' };
    assert.equal(utils.matchesActiveLanguage({ lang: 'pt-BR' }, language), true);
    assert.equal(utils.matchesActiveLanguage({ lang: 'pt-PT' }, language), true);
    assert.equal(utils.matchesActiveLanguage({ lang: 'es-ES' }, language), false);
});
test('con fallbacks explícitos solo acepta locales enumerados', () => {
    const language = { locale: 'en-GB', voiceFallbackLocales: ['en-US', 'en-AU'] };
    assert.equal(utils.matchesActiveLanguage({ lang: 'en-US' }, language), true);
    assert.equal(utils.matchesActiveLanguage({ lang: 'en-CA' }, language), false);
    assert.equal(utils.matchesActiveLanguage({ lang: 'en-GB' }, language), true);
});
test('ordena voces por preferencia y conserva el orden relativo entre iguales', () => {
    const voices = [
        { name: 'US first', lang: 'en-US' }, { name: 'AU', lang: 'en-AU' },
        { name: 'GB', lang: 'en-GB' }, { name: 'US second', lang: 'en-US' },
        { name: 'Spanish', lang: 'es-ES' }
    ];
    const selected = utils.getActiveLanguageVoices(voices, { locale: 'en-GB', voiceFallbackLocales: ['en-US', 'en-AU'] });
    assert.deepEqual(selected.map(voice => voice.name), ['GB', 'US first', 'US second', 'AU']);
    assert.equal(voices.length, 5);
});
test('maneja listas y locales desconocidos de forma segura', () => {
    assert.equal(utils.voicePriority({ lang: 'fr-FR' }, { locale: 'en-GB', voiceFallbackLocales: ['en-US'] }), 2);
    assert.deepEqual(utils.getActiveLanguageVoices(null, { locale: 'en-GB' }), []);
    assert.equal(utils.matchesActiveLanguage(null, { locale: 'en-GB' }), false);
});
test('la clave conserva voiceURI y usa lang:name como respaldo', () => {
    assert.equal(utils.voiceKey({ voiceURI: 'voice://one', lang: 'en-GB', name: 'One' }), 'voice://one');
    assert.equal(utils.voiceKey({ lang: 'en-GB', name: 'One' }), 'en-GB:One');
    assert.equal(utils.voiceKey(null), ':');
});
test('la API exportada está congelada', () => assert.equal(Object.isFrozen(utils), true));
