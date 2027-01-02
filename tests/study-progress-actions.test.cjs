'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function fixture({ activityAvailable = true, rejectSave = false, rejectGoal = false } = {}) {
    const calls = [];
    const app = { xp: 10, studyActivity: { todayXp: 0, dailyGoal: 20 } };
    const dependencies = {
        activityAvailable,
        recordActivity: (activity, kind, amount, now) => { calls.push(['record', kind, amount, now]); return { ...activity, todayXp: amount }; },
        recordSkill: (activity, skill, correct, now) => { calls.push(['skill', skill, correct, now]); return { ...activity, skill }; },
        recordSession: (activity, skill, now) => { calls.push(['session', skill, now]); return { ...activity, skill }; },
        setGoal: (activity, goal, now) => { calls.push(['goal', goal, now]); if (rejectGoal) throw new Error('invalid goal'); return { ...activity, dailyGoal: goal }; },
        persistXp: async xp => { calls.push(['persist-xp', xp]); if (rejectSave) throw new Error('xp save'); },
        persistActivity: async activity => { calls.push(['persist-activity', activity]); if (rejectSave) throw new Error('activity save'); },
        updateDashboard: () => calls.push(['dashboard']),
        updateUI: () => calls.push(['ui']),
        onXpSaveError: error => calls.push(['xp-error', error.message]),
        onActivitySaveError: error => calls.push(['activity-error', error.message]),
        onGoalSaveError: error => calls.push(['goal-save-error', error.message]),
        onGoalError: error => calls.push(['goal-error', error.message])
    };
    return { app, dependencies, calls };
}
function load() {
    const window = {};
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'study-progress-actions.js'), 'utf8'), { window });
    return window.StudyProgressActions;
}

test('adds XP, persists it, records points and refreshes UI', async () => {
    const f = fixture();
    load().addXp(f.app, 5, f.dependencies);
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(f.app.xp, 15);
    assert.deepEqual(f.calls.map(call => call[0]), ['persist-xp','record','dashboard','persist-activity','ui']);
});
test('records lesson, skill and practice sessions while persisting dashboard state', async () => {
    const f = fixture();
    const api = load();
    await api.recordActivity(f.app, 'lesson', 1, f.dependencies);
    await api.recordSkill(f.app, 'listening', true, f.dependencies);
    await api.recordSession(f.app, 'writing', f.dependencies);
    assert.deepEqual(f.calls.filter(call => ['record','skill','session','dashboard'].includes(call[0])).map(call => call[0]),
        ['record','dashboard','skill','dashboard','session','dashboard']);
});
test('skips skill and session writes when the activity API is unavailable', async () => {
    const f = fixture({ activityAvailable: false });
    const api = load();
    await api.recordSkill(f.app, 'listening', true, f.dependencies);
    await api.recordSession(f.app, 'writing', f.dependencies);
    assert.equal(f.calls.length, 0);
});
test('sets daily goal and handles validation and persistence failures', async () => {
    const f = fixture({ rejectSave: true });
    const api = load();
    api.setGoal(f.app, '40', f.dependencies);
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(f.app.studyActivity.dailyGoal, 40);
    assert.equal(f.calls.some(call => call[0] === 'goal-save-error'), true);
    const invalid = fixture({ rejectGoal: true });
    api.setGoal(invalid.app, -1, invalid.dependencies);
    assert.equal(invalid.calls.some(call => call[0] === 'goal-error'), true);
    assert.equal(invalid.calls.some(call => call[0] === 'dashboard'), true);
});
test('exposes a frozen API', () => {
    assert.equal(Object.isFrozen(load()), true);
});
