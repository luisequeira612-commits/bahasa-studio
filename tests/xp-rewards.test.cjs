'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const lessonEngine = fs.readFileSync(path.join(__dirname, '..', 'lesson-engine.js'), 'utf8');
const dashboardView = fs.readFileSync(path.join(__dirname, '..', 'study-dashboard-view.js'), 'utf8');
const courseProgressView = fs.readFileSync(path.join(__dirname, '..', 'course-progress-view.js'), 'utf8');
const dashboardCoordinator = fs.readFileSync(path.join(__dirname, '..', 'study-dashboard-coordinator.js'), 'utf8');
const srsEngine = fs.readFileSync(path.join(__dirname, '..', 'srs-engine.js'), 'utf8');
const activityActions = fs.readFileSync(path.join(__dirname, '..', 'study-activity-actions.js'), 'utf8');
const studyProgressActions = fs.readFileSync(path.join(__dirname, '..', 'study-progress-actions.js'), 'utf8');
const unitCompletionPath = path.join(__dirname, '..', 'unit-completion-actions.js');
const unitCompletionActions = fs.existsSync(unitCompletionPath) ? fs.readFileSync(unitCompletionPath, 'utf8') : '';

function methodSource(source, signature, nextSignature) {
  const start = source.indexOf(signature);
  assert.notEqual(start, -1, signature + ' must exist');
  const end = source.indexOf(nextSignature, start);
  assert.ok(end > start, signature + ' must have a following method boundary');
  return source.slice(start, end);
}

test('lesson answers do not award XP immediately; guided writing counts toward first-attempt accuracy', () => {
  const writing = methodSource(lessonEngine, 'rateWriting(isCorrect) {', 'checkOrder() {');
  const feedback = methodSource(lessonEngine, 'showFeedback(isCorrect, explanation, feedbackMessage) {', 'nextStep() {');
  const tracking = methodSource(lessonEngine, 'recordFirstAttempt(exercise, isCorrect) {', 'correctAnswerText(exercise) {');

  assert.doesNotMatch(writing, /getLessonApp\(\)\.addXp\(/);
  assert.doesNotMatch(feedback, /getLessonApp\(\)\.addXp\(/);
  assert.match(writing, /this\.recordFirstAttempt\(ex, isCorrect\)/);
  assert.match(feedback, /this\.recordFirstAttempt\(ex, isCorrect\)/);
  assert.match(tracking, /if \(!exercise \|\| exercise\._firstAttempted\)\s*return;/);
  assert.match(tracking, /if \(isCorrect\)\s*this\.sessionCorrect\+\+;/);
  assert.match(lessonEngine, /1 XP, hasta 10 XP al completarla por primera vez/);
  assert.match(lessonEngine, /no sustituye una revisión lingüística/);
});

test('lesson XP is capped at 10 and awarded only when completed for the first time', () => {
  const completion = methodSource(lessonEngine, 'async finishUnit() {', '\n};');
  assert.match(completion, /const lessonKey = unitLessonProgressKey\(unit\.id, lesson\.index\)/);
  assert.match(completion, /if \(!getLessonApp\(\)\.completedLessons\.includes\(lessonKey\)\) \{[\s\S]*?getLessonApp\(\)\.completedLessons\.push\(lessonKey\)[\s\S]*?getLessonApp\(\)\.addXp\(Math\.min\(this\.sessionCorrect, 10\)\)/);
  assert.ok(completion.indexOf('getLessonApp().addXp(Math.min(this.sessionCorrect, 10))') > completion.indexOf("await DB.set('settings', 'completedLessons'"),
    'XP should be awarded only after the first-completion marker is persisted');
  assert.doesNotMatch(completion, /getLessonApp\(\)\.addXp\(this\.sessionCorrect\)/);
});

test('unit assessments do not award lesson XP', () => {
  const feedback = methodSource(lessonEngine, 'showFeedback(isCorrect, explanation, feedbackMessage) {', 'nextStep() {');
  const completion = methodSource(lessonEngine, 'async finishUnit() {', '\n};');
  assert.match(feedback, /if \(this\.assessmentMode\)/);
  assert.doesNotMatch(feedback, /getLessonApp\(\)\.addXp\(/);
  assert.match(completion, /if \(this\.assessmentMode\) \{/);
});

test('each graded SRS card awards 2 XP and keeps the double-submit guard', () => {
  const reviewStart = srsEngine.indexOf('async submitGrade(grade) {');
  assert.notEqual(reviewStart, -1, 'SRS grade handler is present in its extracted runtime module');
  const review = srsEngine.slice(reviewStart);
  assert.match(review, /if \(this\.isGrading \|\| !\[1, 3, 5\]\.includes\(normalizedGrade\)\)\s*return;/);
  assert.match(review, /App\.addXp\(2\);/);
  assert.doesNotMatch(review, /App\.addXp\(5\)/);
});

test('first-time unit completion awards 20 XP exactly once', () => {
  const completion = methodSource(html, 'async markUnitCompleted(unitId) {', 'updateUI() {');
  if (unitCompletionActions) {
    assert.match(completion, /window\.UnitCompletionActions\.complete\(/);
    assert.match(unitCompletionActions, /input\.addXp\(20\)/);
    assert.match(unitCompletionActions, /input\.completedUnits\.includes\(input\.unitId\)/);
  } else {
    assert.match(completion, /if \(!this\.completedUnits\.includes\(unitId\)\) \{/);
    assert.match(completion, /this\.addXp\(20\);/);
  }
  assert.doesNotMatch(completion, /this\.addXp\(50\)/);
});

test('incorrect answers can be retried without increasing the first-attempt XP count', () => {
  const writing = methodSource(lessonEngine, 'rateWriting(isCorrect) {', 'checkOrder() {');
  const feedback = methodSource(lessonEngine, 'showFeedback(isCorrect, explanation, feedbackMessage) {', 'nextStep() {');
  const tracking = methodSource(lessonEngine, 'recordFirstAttempt(exercise, isCorrect) {', 'correctAnswerText(exercise) {');

  assert.match(writing, /!isCorrect && !ex\._r\)\s*this\.retry\.push/);
  assert.match(feedback, /!isCorrect && !ex\._r\) \{/);
  assert.match(tracking, /if \(!exercise \|\| exercise\._firstAttempted\)\s*return;/);
});

test('earned XP stays synchronized between lifetime total and the daily goal UI', () => {
  const addXp = methodSource(html, 'addXp(amount) {', 'recordStudyActivity(kind, amount = 0) {');
  const recordActivity = methodSource(html, 'recordStudyActivity(kind, amount = 0) {', 'recordSkillActivity(skill, isCorrect) {');
  const dashboard = methodSource(html, 'updateStudyDashboard() {', 'updateUI() {');
  const updateUI = methodSource(html, 'updateUI() {', 'selectLearningLevel(levelId) {');

  assert.match(addXp, /window\.StudyProgressActions\.addXp\(this, amount/);
  assert.match(recordActivity, /window\.StudyProgressActions\.recordStudyActivity\(this, kind, amount/);
  const addXpAction = methodSource(studyProgressActions, 'function addXp(app, amount, dependencies) {', 'function setDailyGoal(app, goal, dependencies) {');
  const recordAction = methodSource(studyProgressActions, 'function recordStudyActivity(app, kind, amount, dependencies) {', 'function recordSkillActivity(app, skill, isCorrect, dependencies) {');
  const dashboardAction = methodSource(studyProgressActions, 'function updateStudyDashboard(app, dependencies) {', 'root.StudyProgressActions =');
  assert.match(addXpAction, /app\.xp \+= amount/);
  assert.match(addXpAction, /dependencies\.persist\('userXp', app\.xp\)/);
  assert.match(addXpAction, /recordStudyActivity\(app, 'points', amount, dependencies\)/);
  assert.match(addXpAction, /dependencies\.updateUI\(\)/);
  assert.match(recordAction, /dependencies\.getActivityActions\(\)\.record\(/);
  assert.match(recordAction, /dependencies\.persist\('studyActivity', app\.studyActivity\)/);
  assert.match(activityActions, /activityApi\.record\(activity, kind, amount, now\)/);
  assert.match(activityActions, /historyApi\.record\(kind, amount, now\)/);
  assert.match(recordAction, /updateStudyDashboard\(app, dependencies\)/);
  assert.match(updateUI, /CourseProgressView\.render/);
  assert.match(courseProgressView, /totalExpBadge/);
  assert.match(updateUI, /this\.updateStudyDashboard\(\)/);
  assert.match(dashboard, /window\.StudyProgressActions\.updateStudyDashboard\(this/);
  assert.match(dashboardAction, /dependencies\.getDashboardCoordinator\(\)\.render/);
  assert.match(dashboardCoordinator, /const goal = normalized\.dailyGoal/);
  assert.match(dashboardCoordinator, /const earned = normalized\.todayXp/);
  assert.match(dashboardCoordinator, /dependencies\.dashboardView\.render/);
  assert.match(dashboardView, /studyDailyXpText/);
  assert.match(dashboardView, /studyDailyXpFill/);
  assert.match(dashboardView, /setAttribute\('aria-valuenow'/);
  assert.match(dashboardView, /studyDailyGoalStatus/);
  assert.match(html, /id="totalExpBadge"/);
  assert.match(html, /id="studyDailyXpText"/);
});
