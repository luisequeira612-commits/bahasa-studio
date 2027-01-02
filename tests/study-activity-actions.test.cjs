'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function load() {
    const sandbox = { window: {}, Object };
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'study-activity-actions.js'), 'utf8'), sandbox);
    return sandbox.window.StudyActivityActions;
}

function fixture() {
    const calls = [];
    const activity = { dailyGoal: 30, todayXp: 0 };
    const api = {
        record: (value, kind, amount, now) => { calls.push(['record', kind, amount, now]); return { ...value, todayXp: amount }; },
        recordSkill: (value, skill, correct, now) => { calls.push(['skill', skill, correct, now]); return { ...value, skill }; },
        recordSkillSession: (value, skill, now) => { calls.push(['session', skill, now]); return { ...value, skill }; },
        setGoal: (value, goal, now) => { calls.push(['goal', goal, now]); return { ...value, dailyGoal: goal }; }
    };
    const history = {
        record: (...args) => calls.push(['history', ...args]),
        recordSkill: (...args) => calls.push(['history-skill', ...args]),
        recordSession: (...args) => calls.push(['history-session', ...args])
    };
    return { calls, activity, api, history };
}

test('records study activity and mirrors it to history using the same timestamp', () => {
    const { calls, activity, api, history } = fixture();
    const now = new Date('2026-12-30T12:00:00Z');
    const result = load().record(activity, 'points', 12, now, api, history);
    assert.equal(result.todayXp, 12);
    assert.equal(calls.length, 2);
    assert.equal(calls[0][0], 'record');
    assert.equal(calls[1][0], 'history');
    assert.equal(calls[0][3], now);
    assert.equal(calls[1][3], now);
});

test('records skill attempts and free-practice sessions in history', () => {
    const { calls, activity, api, history } = fixture();
    const now = new Date('2026-12-30T12:00:00Z');
    assert.equal(load().recordSkill(activity, 'listening', true, now, api, history).skill, 'listening');
    assert.equal(load().recordSession(activity, 'writing', now, api, history).skill, 'writing');
    assert.deepEqual(calls.map(call => call[0]), ['skill', 'history-skill', 'session', 'history-session']);
});

test('supports missing optional history without changing activity results', () => {
    const { activity, api } = fixture();
    assert.equal(load().record(activity, 'lesson', 0, new Date(), api).todayXp, 0);
});

test('delegates daily goal validation to the activity domain API', () => {
    const { calls, activity, api } = fixture();
    const now = new Date('2026-12-30T12:00:00Z');
    assert.equal(load().setGoal(activity, 50, now, api).dailyGoal, 50);
    assert.deepEqual(calls[0].slice(0, 3), ['goal', 50, now]);
});

test('public API is frozen and App uses the extracted actions facade', () => {
    assert.equal(Object.isFrozen(load()), true);
    const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    assert.match(html, /getActivityActions:\s*\(\)\s*=>\s*window\.StudyActivityActions/);
    assert.match(html, /getActivityActions:\s*\(\)\s*=>\s*window\.StudyActivityActions/);
    assert.match(html, /getActivityActions:\s*\(\)\s*=>\s*window\.StudyActivityActions/);
});
