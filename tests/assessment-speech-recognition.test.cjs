const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');


test('pronunciation engine takes recognition locale from the active language', () => {
    const engineSource = fs.readFileSync(path.join(__dirname, '..', 'pronunciation-engine.js'), 'utf8');
    let instance;
    class FakeRecognition {
        constructor() { instance = this; }
        start() {}
        abort() {}
    }
    const context = {
        window: {
            SpeechRecognition: FakeRecognition,
            LanguageManager: {
                getActiveLanguage: () => 'pt-BR',
                getLanguage: () => ({ code: 'pt-BR', locale: 'pt-BR', name: 'Portugués de Brasil' })
            }
        }
    };
    vm.runInNewContext(engineSource, context);
    const status = { textContent: '', isConnected: true };
    const button = { disabled: false, isConnected: true };
    context.window.PronunciationEngine.start('Bom dia', status, button);
    assert.equal(instance.lang, 'pt-BR');
    assert.match(status.textContent, /idioma del curso/i);
    assert.doesNotMatch(status.textContent, /indonesio/i);
    context.window.PronunciationEngine.stop();
});
