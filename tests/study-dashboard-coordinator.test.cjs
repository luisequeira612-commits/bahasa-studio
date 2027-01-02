'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function load() {
    const sandbox = { window: {}, Object };
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'study-dashboard-coordinator.js'), 'utf8'), sandbox);
    return sandbox.window.StudyDashboardCoordinator;
}

function dependencies(overrides = {}) {
    const calls = { history: 0, topbar: 0, model: null };
    const activityApi = {
        normalize: activity => ({ ...activity }),
        currentStreak: activity => activity.currentStreak
    };
    const deps = {
        activityApi,
        skillModel: { buildSkillLabels: stats => Object.keys(stats).map(id => ({ id, text: 'label' })) },
        dashboardView: { render: model => { calls.model = model; } },
        renderHistory: () => { calls.history += 1; },
        applyTopbarChipLabels: () => { calls.topbar += 1; },
        ...overrides
    };
    return { deps, calls };
}

const activity = {
    dailyGoal: 30, todayXp: 15, todayLessons: 1, todayReviews: 2,
    currentStreak: 3, longestStreak: 8,
    skillStats: { recognition: { attempts: 4 } }
};

test('builds dashboard labels and percentage while preserving history and topbar callbacks', () => {
    const { deps, calls } = dependencies();
    const result = load().render(activity, new Date('2026-12-30T12:00:00Z'), deps);
    assert.deepEqual(result, activity);
    assert.equal(calls.history, 1);
    assert.equal(calls.topbar, 1);
    assert.equal(calls.model.streakLabel, '3 días');
    assert.equal(calls.model.recordLabel, 'Récord: 8 días');
    assert.equal(calls.model.percent, 50);
    assert.equal(calls.model.goalStatus, 'Te faltan 15 XP para alcanzar tu objetivo.');
    assert.equal(calls.model.lessonsLabel, '1 lección hoy');
    assert.equal(calls.model.reviewsLabel, '2 tarjetas repasadas hoy');
});

test('caps completed goals at 100 percent and uses singular day labels', () => {
    const { deps, calls } = dependencies();
    load().render({ ...activity, todayXp: 45, currentStreak: 1, longestStreak: 1 }, new Date(), deps);
    assert.equal(calls.model.percent, 100);
    assert.equal(calls.model.streakLabel, '1 día');
    assert.equal(calls.model.recordLabel, 'Récord: 1 día');
    assert.equal(calls.model.goalStatus, '¡Objetivo diario cumplido!');
});

test('works without an optional dashboard view but still refreshes history and topbar', () => {
    const { deps, calls } = dependencies({ dashboardView: null });
    assert.doesNotThrow(() => load().render(activity, new Date(), deps));
    assert.equal(calls.history, 1);
    assert.equal(calls.topbar, 1);
    assert.equal(calls.model, null);
});

test('public API is frozen and App keeps updateStudyDashboard as a facade', () => {
    assert.equal(Object.isFrozen(load()), true);
    const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    const actions = fs.readFileSync(path.join(__dirname, '..', 'study-progress-actions.js'), 'utf8');
    assert.match(html, /updateStudyDashboard\(\)\s*\{\s*return window\.StudyProgressActions\.updateStudyDashboard\(this,/);
    assert.match(actions, /dependencies\.getDashboardCoordinator\(\)\.render\(app\.studyActivity, dependencies\.now\(\),/);
});
