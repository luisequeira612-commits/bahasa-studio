'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const source = fs.readFileSync(path.join(root, 'src', 'lesson-engine.ts'), 'utf8');
const runtime = fs.readFileSync(path.join(root, 'lesson-engine.js'), 'utf8');

test('LessonEngine is loaded after its dependencies and before the application entry script', () => {
    const srs = html.indexOf('<script src="./srs-engine.js"></script>');
    const lesson = html.indexOf('<script src="./lesson-engine.js"></script>');
    const inline = html.indexOf('<script>', lesson);
    assert.ok(srs >= 0 && lesson > srs && inline > lesson);
    assert.doesNotMatch(html, /var LessonEngine\s*=/);
    assert.doesNotMatch(source, /@ts-nocheck|\bany\b/);
    assert.match(runtime, /var LessonEngine =/);
});

test('lesson runtime preserves the complete public lesson flow API', () => {
    for (const method of [
        'startUnitAssessment', 'startUnitById', 'startUnit', 'requestExit',
        'renderStep', 'startPronunciationPractice', 'selectMc', 'pickWord',
        'selectMatch', 'checkMc', 'checkTranslate', 'checkWriting', 'checkOrder',
        'showFeedback', 'nextStep', 'finishUnit'
    ]) assert.match(runtime, new RegExp('\\b' + method + '\\s*\\('));
});
