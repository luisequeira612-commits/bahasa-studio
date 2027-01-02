'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const source = fs.readFileSync(path.join(__dirname, '..', 'study-history.js'), 'utf8');
const recordsSource = fs.readFileSync(path.join(__dirname, '..', 'study-history-records.js'), 'utf8');
const activityActions = fs.readFileSync(path.join(__dirname, '..', 'study-activity-actions.js'), 'utf8');
const supported = new Set(['pt-BR', 'en', 'it', 'fr', 'de', 'nl', 'ru', 'ja', 'ko']);

function createHistory(initial = {}, initialLanguage = 'pt-BR') {
    const values = new Map(Object.entries(initial));
    let language = initialLanguage;
    const localStorage = {
        getItem(key) { return values.has(key) ? values.get(key) : null; },
        setItem(key, value) { values.set(key, String(value)); },
        removeItem(key) { values.delete(key); }
    };
    const LanguageManager = {
        getActiveLanguage() { return language; },
        isSupported(code) { return supported.has(code); },
        list() { return [...supported].map(code => ({ code })); }
    };
    const sandbox = { window: { localStorage, LanguageManager }, Date, Map, JSON, Number, String, Math };
    vm.runInNewContext(recordsSource, sandbox);
    vm.runInNewContext(source, sandbox);
    return { api: sandbox.window.StudyHistory, values, setLanguage(code) { language = code; } };
}

function localDate(year, month, day) {
    return new Date(year, month - 1, day, 12);
}

test('records daily XP, lessons and reviews separately from the v3 study activity object', () => {
    const { api, values } = createHistory();
    const day = localDate(2026, 11, 2);
    assert.equal(api.record('points', 25, day), true);
    assert.equal(api.record('lesson', 0, day), true);
    assert.equal(api.record('review', 0, day), true);
    const [today] = api.getRecentDays(1, day);
    assert.deepEqual(JSON.parse(JSON.stringify(today)), {
        date: '2026-11-02', xp: 25, lessons: 1, reviews: 1, attempts: 0, correct: 0, sessions: 0
    });
    assert.ok(values.has('guardi_study_history_pt-BR'));
    assert.equal(api.storageKey(), 'guardi_study_history_pt-BR');
});

test('records scored skill attempts and free writing sessions without saving text', () => {
    const { api } = createHistory();
    const day = localDate(2026, 11, 2);
    assert.equal(api.recordSkill('translation', true, day), true);
    assert.equal(api.recordSkill('listening', false, day), true);
    assert.equal(api.recordSession('writing', day), true);
    assert.equal(api.recordSession('conversation', day), false);
    assert.equal(api.recordSession('recognition', day), false);
    const [today] = api.getRecentDays(1, day);
    assert.equal(today.attempts, 2);
    assert.equal(today.correct, 1);
    assert.equal(today.sessions, 1);
});

test('history is bounded to the latest 30 calendar days', () => {
    const { api, values } = createHistory();
    const start = localDate(2026, 10, 1);
    for (let offset = 0; offset < 45; offset++) {
        const day = new Date(start);
        day.setDate(day.getDate() + offset);
        api.record('points', 1, day);
    }
    const stored = JSON.parse(values.get('guardi_study_history_pt-BR'));
    assert.equal(stored.days.length, 30);
    assert.equal(stored.days[0].date, '2026-10-16');
    assert.equal(stored.days[29].date, '2026-11-14');
});

test('recent day series fills missing dates with zeros and follows local calendar dates', () => {
    const { api } = createHistory();
    const first = localDate(2026, 11, 1);
    const last = localDate(2026, 11, 3);
    api.record('points', 10, first);
    api.record('lesson', 0, last);
    const days = api.getRecentDays(3, last);
    assert.deepEqual(Array.from(days, day => day.date), ['2026-11-01', '2026-11-02', '2026-11-03']);
    assert.deepEqual(Array.from(days, day => day.xp), [10, 0, 0]);
    assert.deepEqual(Array.from(days, day => day.lessons), [0, 0, 1]);
});

test('malformed storage is ignored and storage failures never interrupt study activity', () => {
    const { api } = createHistory({ 'guardi_study_history_pt-BR': '{broken' });
    const day = localDate(2026, 11, 2);
    assert.equal(api.record('points', 5, day), true);
    assert.equal(api.getRecentDays(1, day)[0].xp, 5);

    const sandbox = { window: { get localStorage() { throw new Error('blocked'); } }, Date, Map, JSON, Number, String, Math };
    vm.runInNewContext(recordsSource, sandbox);
    vm.runInNewContext(source, sandbox);
    assert.equal(sandbox.window.StudyHistory.record('points', 5, day), false);
    assert.equal(sandbox.window.StudyHistory.getRecentDays(1, day)[0].xp, 0);
});

test('invalid event types, skills and counters do not create misleading history', () => {
    const { api } = createHistory();
    const day = localDate(2026, 11, 2);
    assert.equal(api.record('unknown', 10, day), false);
    assert.equal(api.record('points', -1, day), false);
    assert.equal(api.recordSkill('unknown', true, day), false);
    assert.equal(api.recordSkill('writing', 'yes', day), false);
    assert.equal(api.recordSession('listening', day), false);
    const [today] = api.getRecentDays(1, day);
    assert.equal(today.xp, 0);
    assert.equal(today.attempts, 0);
    assert.equal(today.sessions, 0);
});

test('each retained language has independent history and legacy Indonesian history is not imported', () => {
    const legacy = JSON.stringify({ version: 1, days: [{ date: '2026-11-02', xp: 99, lessons: 0, reviews: 0, attempts: 0, correct: 0, sessions: 0 }] });
    const { api, values, setLanguage } = createHistory({ bahasaStudioStudyHistoryV1: legacy });
    const day = localDate(2026, 11, 2);
    api.record('points', 35, day, 'pt-BR');
    api.record('points', 80, day, 'en');
    assert.equal(api.storageKey('pt-BR'), 'guardi_study_history_pt-BR');
    assert.equal(api.storageKey('en'), 'guardi_study_history_en');
    assert.ok(values.has('bahasaStudioStudyHistoryV1'), 'legacy data is preserved as an archive');
    assert.ok(values.has('guardi_study_history_pt-BR'));
    assert.ok(values.has('guardi_study_history_en'));
    assert.equal(api.getRecentDays(1, day, 'pt-BR')[0].xp, 35, 'legacy Indonesian history must not appear as Portuguese');
    assert.equal(api.getRecentDays(1, day, 'en')[0].xp, 80);
    setLanguage('pt-BR');
    assert.equal(api.getRecentDays(1, day)[0].xp, 35, 'the active manager locale selects the matching language history');
});

test('clearing one language does not remove another language history', () => {
    const { api, values } = createHistory();
    const day = localDate(2026, 11, 2);
    api.record('points', 35, day, 'pt-BR');
    assert.equal(api.clear('pt-BR'), true);
    assert.equal(values.has('guardi_study_history_pt-BR'), false);
});

test('profile and CI include study history while the service worker skips shell precache', () => {
    const root = path.join(__dirname, '..');
    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    const worker = fs.readFileSync(path.join(root, 'service-worker.js'), 'utf8');
    const view = fs.readFileSync(path.join(root, 'study-history-view.js'), 'utf8');
    const workflow = fs.readFileSync(path.join(root, '.github', 'workflows', 'regression.yml'), 'utf8');
    assert.match(html, /<script src="\.\/study-history\.js"><\/script>/);
    assert.match(html, /<script src="\.\/study-activity-actions\.js"><\/script>/);
    assert.match(activityActions, /historyApi\.record\(kind, amount, now\)/);
    assert.match(activityActions, /historyApi\.recordSkill\(skill, isCorrect, now\)/);
    assert.match(activityActions, /historyApi\.recordSession\(skill, now\)/);
    const progressActions = fs.readFileSync(path.join(root, 'study-progress-actions.js'), 'utf8');
    assert.match(html, /renderHistoryView:\s*typeof window\.renderStudyHistoryView === 'function'/);
    assert.match(progressActions, /dependencies\.renderHistoryView\(dependencies\.getHistoryApi\(\)\)/);
    assert.match(view, /result\.sessions \+= day\.sessions/);
    assert.match(view, /totals\.sessions \+ ' sesiones de escritura'/);
    assert.match(view, /study-history-bar--activity-only/);
    assert.match(view, /day\.sessions \+ ' sesiones de escritura\.'/);
    assert.match(html, /StudyHistory\.clearAll\(\)/);
    assert.match(worker, /CACHE_NAME\s*=\s*'bahasa-studio-v\d+\.\d+\.\d+'/);
    assert.match(worker, /const ASSETS = \[\]/);
    assert.doesNotMatch(worker, /'\.\/study-history\.js'|'\.\/study-history-view\.js'/);
    assert.match(html, /<script src="\.\/study-history-view\.js"><\/script>/);
    assert.match(workflow, /node --test tests\/study-history\.test\.cjs/);
    assert.match(workflow, /            study-history\.js/);
});


test('clearAll removes every registered language history during a full device reset', () => {
    const { api, values } = createHistory();
    const day = localDate(2026, 11, 2);
    api.record('points', 35, day, 'pt-BR');
    api.record('points', 80, day, 'en');
    assert.equal(api.clearAll(), true);
    assert.equal(values.has('guardi_study_history_pt-BR'), false);
    assert.equal(values.has('guardi_study_history_en'), false);
});
