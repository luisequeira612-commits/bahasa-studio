'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
const lessonEngine = fs.readFileSync(path.join(root, 'lesson-engine.js'), 'utf8');
const appNavigation = fs.readFileSync(path.join(root, 'app-navigation-actions.js'), 'utf8');

test('lesson is presented as a dedicated full-screen view with progress, exit and audio settings', () => {
    assert.match(html, /id="view-lesson" class="app-view lesson-screen"/);
    assert.match(html, /class="lesson-topbar"/);
    assert.match(html, /aria-label="Salir de la lección" onclick="LessonEngine\.requestExit\(\)"/);
    assert.match(html, /id="lessonProgressFill"/);
    assert.match(html, /id="lessonStepCount"/);
    assert.match(html, /class="lesson-audio-settings"/);
    assert.match(appNavigation, /documentRef\\.body\\.classList\\.toggle\\('lesson-active'/);
    assert.match(css, /body\.lesson-active #view-lesson\.active/);
    assert.match(css, /body\.lesson-active > \.nav-bottom/);
});

test('exit asks for confirmation and the lesson still renders one queued exercise at a time', () => {
    assert.match(lessonEngine, /requestExit\(\) \{[\s\S]*?window\.confirm\(/);
    assert.match(lessonEngine, /const ex = this\.queue\[this\.stepIndex\]/);
    assert.match(lessonEngine, /renderStep\(\)/);
    assert.match(css, /#view-lesson \.quiz-container/);
});

test('objective feedback is shown in a colored bottom sheet with the model answer', () => {
    assert.match(lessonEngine, /classList\.add\('lesson-feedback-sheet', isCorrect \? 'correct' : 'wrong'\)/);
    assert.match(lessonEngine, /correctAnswerText\(exercise\)/);
    assert.match(lessonEngine, /lesson-correct-answer/);
    assert.match(lessonEngine, /onclick="LessonEngine\.nextStep\(\$\{isCorrect\}\)">Continuar/);
    assert.match(css, /#view-lesson #actionArea\.lesson-feedback-sheet\.correct/);
    assert.match(css, /#view-lesson #actionArea\.lesson-feedback-sheet\.wrong/);
});

test('lesson completion summarizes session XP, first-attempt precision and current streak', () => {
    assert.match(lessonEngine, /sessionXpStart/);
    assert.match(lessonEngine, /sessionExerciseCount/);
    assert.match(lessonEngine, /sessionCorrect/);
    assert.match(lessonEngine, /sessionSummaryMarkup\(\)/);
    assert.match(lessonEngine, /XP ganado/);
    assert.match(lessonEngine, /Precisión/);
    assert.match(lessonEngine, /Días de racha/);
    assert.match(css, /\.lesson-results-grid/);
});

test('lesson flow preserves first-completion XP and progress recording entry points', () => {
    assert.doesNotMatch(lessonEngine, /if \(isCorrect && !this\.assessmentMode\) getLessonApp\(\)\.addXp\(3\)/);
    assert.match(lessonEngine, /getLessonApp\(\)\.addXp\(Math\.min\(this\.sessionCorrect, 10\)\)/);
    assert.match(lessonEngine, /getLessonSrsEngine\(\)\.recordAttempt\(ex\.vocabId/);
    assert.match(lessonEngine, /DB\.set\('settings', 'completedLessons', getLessonApp\(\)\.completedLessons\)/);
    assert.match(lessonEngine, /getLessonApp\(\)\.recordStudyActivity\('lesson', 0\)/);
});
