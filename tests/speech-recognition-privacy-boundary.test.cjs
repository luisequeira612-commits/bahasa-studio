'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const pronunciation = read('pronunciation-engine.js');
const app = read('index.html');
const lessonEngine = read('lesson-engine.js');
const worker = read('service-worker.js');

function assertNoAppOwnedAudioTransport(source, label) {
    for (const pattern of [
        /\bfetch\s*\(/,
        /\bXMLHttpRequest\b/,
        /navigator\s*\.\s*sendBeacon\s*\(/,
        /new\s+MediaRecorder\b/,
        /navigator\s*\.\s*mediaDevices\b/,
        /\bgetUserMedia\s*\(/
    ]) assert.doesNotMatch(source, pattern, label + ' must not add app-managed audio recording or upload');
}

test('pronunciation recognition follows the active retained language and requires explicit practice', () => {
    assert.match(lessonEngine, /onclick="LessonEngine\.startPronunciationPractice\(\)"/);
    assert.match(pronunciation, /window\.SpeechRecognition\s*\|\|\s*window\.webkitSpeechRecognition/);
    assert.match(pronunciation, /manager\.getActiveLanguage\(\)/);
    assert.match(pronunciation, /manager\.getLanguage\(code\)/);
    assert.match(pronunciation, /recognition\.lang\s*=\s*locale/);
    assert.match(pronunciation, /const locale = language\.locale \|\| 'pt-BR'/);
    assert.match(pronunciation, /recognition\.continuous\s*=\s*false/);
    assert.doesNotMatch(pronunciation, /id-ID|Indonesian|Indonesio/);
    assert.match(lessonEngine, /El micrófono solo se activa al pulsar\. El navegador puede enviar audio a su proveedor de reconocimiento\./);
    assertNoAppOwnedAudioTransport(pronunciation, 'PronunciationEngine');
});

test('retired Indonesian conversation and standalone assessment modules are no longer shipped', () => {
    assert.doesNotMatch(app, /ConversationEngine|conversationPracticeDrawer|view-conversations|view-assessment|assessment\.html/);
    assert.doesNotMatch(worker, /conversation-engine\.js|assessment-engine\.js|assessment\.html/);
    assert.doesNotMatch(app, /id-ID|Indonesio/);
});
