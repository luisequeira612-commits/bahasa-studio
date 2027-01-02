'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function fixture({ activityApi = true, historyApi = true, persistReject = false, setGoalThrow = false } = {}) {
    const calls = [];
    const app = { xp: 10, studyActivity: { dailyGoal: 20 } };
    const api = activityApi ? { id: 'activity-api' } : null;
    const history = historyApi ? { id: 'history-api' } : null;
    const deps = {
        now: () => new Date('2027-01-01T12:00:00Z'),
        getActivityApi: () => api,
        getHistoryApi: () => history,
        getActivityActions: () => ({
            record: (...args) => { calls.push(['record', ...args]); return { updated: 'record' }; },
            recordSkill: (...args) => { calls.push(['recordSkill', ...args]); return { updated: 'skill' }; },
            recordSession: (...args) => { calls.push(['recordSession', ...args]); return { updated: 'session' }; },
            setGoal: (...args) => { calls.push(['setGoal', ...args]); if (setGoalThrow) throw new Error('invalid goal'); return { dailyGoal: args[2] }; }
        }),
        getDashboardCoordinator: () => ({ render: (state, now, input) => { calls.push(['dashboard', state, now, input]); return { ...state, rendered: true }; } }),
        getSkillModel: () => ({ id: 'skill-model' }),
        getDashboardView: () => ({ id: 'dashboard-view' }),
        persist: async (key, value) => { calls.push(['persist', key, value]); if (persistReject) throw new Error('storage unavailable'); },
        updateUI: () => calls.push(['updateUI']),
        applyTopbarChipLabels: () => calls.push(['topbar']),
        renderHistoryView: value => calls.push(['historyView', value]),
        logError: (message, error) => calls.push(['error', message, error.message])
    };
    return { app, deps, calls, api, history };
}
function load() {
    const window = {};
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'study-progress-actions.js'), 'utf8'), { window, Promise, Number });
    return window.StudyProgressActions;
}

test('records study activity, updates the dashboard and persists the state', async () => {
    const f = fixture();
    await load().recordStudyActivity(f.app, 'lesson', 1, f.deps);
    assert.equal(f.app.studyActivity.updated, 'record');
    assert.equal(f.calls.find(x => x[0] === 'record')[5], f.api);
    assert.equal(f.calls.some(x => x[0] === 'dashboard'), true);
    assert.equal(f.calls.some(x => x[0] === 'persist' && x[1] === 'studyActivity'), true);
});
test('records skill attempts and sessions when the activity API exists', async () => {
    const f = fixture();
    await load().recordSkillActivity(f.app, 'speaking', true, f.deps);
    await load().recordSkillSession(f.app, 'conversation', f.deps);
    assert.equal(f.calls.some(x => x[0] === 'recordSkill'), true);
    assert.equal(f.calls.some(x => x[0] === 'recordSession'), true);
    assert.equal(f.calls.filter(x => x[0] === 'persist').length, 2);
});
test('skill operations resolve without side effects when activity API is unavailable', async () => {
    const f = fixture({ activityApi: false });
    await load().recordSkillActivity(f.app, 'speaking', true, f.deps);
    await load().recordSkillSession(f.app, 'conversation', f.deps);
    assert.equal(f.calls.length, 0);
});
test('adds XP, persists it, records daily points and refreshes UI', async () => {
    const f = fixture();
    load().addXp(f.app, 5, f.deps);
    await Promise.resolve();
    await Promise.resolve();
    assert.equal(f.app.xp, 15);
    assert.equal(f.calls.some(x => x[0] === 'persist' && x[1] === 'userXp' && x[2] === 15), true);
    assert.equal(f.calls.some(x => x[0] === 'record' && x[2] === 'points'), true);
    assert.equal(f.calls.some(x => x[0] === 'updateUI'), true);
});
test('reports rejected XP and activity persistence without throwing', async () => {
    const f = fixture({ persistReject: true });
    load().addXp(f.app, 2, f.deps);
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(f.calls.filter(x => x[0] === 'error').length, 2);
});
test('sets daily goal, refreshes dashboard and persists', () => {
    const f = fixture();
    load().setDailyGoal(f.app, '35', f.deps);
    assert.equal(f.calls.some(x => x[0] === 'setGoal' && x[1] === f.app.studyActivity && x[2] === 35), true);
    assert.equal(f.calls.some(x => x[0] === 'persist' && x[1] === 'studyActivity'), true);
});
test('recovers from invalid daily goal and still refreshes dashboard', () => {
    const f = fixture({ setGoalThrow: true });
    load().setDailyGoal(f.app, 'bad', f.deps);
    assert.equal(f.calls.some(x => x[0] === 'error' && x[1] === 'Objetivo diario no válido:'), true);
    assert.equal(f.calls.some(x => x[0] === 'dashboard'), true);
});
test('renders history with the optional history API', () => {
    const f = fixture();
    load().renderStudyHistory(f.deps);
    assert.equal(f.calls.some(x => x[0] === 'historyView' && x[1] === f.history), true);
});
test('dashboard coordinator normalizes, renders history and updates topbar labels', () => {
    const f = fixture();
    load().updateStudyDashboard(f.app, f.deps);
    const dashboard = f.calls.find(x => x[0] === 'dashboard');
    assert.equal(dashboard[3].skillModel.id, 'skill-model');
    dashboard[3].renderHistory();
    dashboard[3].applyTopbarChipLabels();
    assert.equal(f.calls.some(x => x[0] === 'historyView'), true);
    assert.equal(f.calls.some(x => x[0] === 'topbar'), true);
});
test('skips dashboard work when activity API or app state is absent', () => {
    const f = fixture({ activityApi: false });
    load().updateStudyDashboard(f.app, f.deps);
    assert.equal(f.calls.length, 0);
    const empty = fixture();
    empty.app.studyActivity = null;
    load().updateStudyDashboard(empty.app, empty.deps);
    assert.equal(empty.calls.length, 0);
});
test('exposes an immutable API', () => {
    assert.equal(Object.isFrozen(load()), true);
});
