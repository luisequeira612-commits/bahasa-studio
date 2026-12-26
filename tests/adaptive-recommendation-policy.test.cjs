'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const skillUtilsSource = fs.readFileSync(path.join(__dirname, '..', 'adaptive-skill-utils.js'), 'utf8');
const source = fs.readFileSync(path.join(__dirname, '..', 'adaptive-recommendation-policy.js'), 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(skillUtilsSource, sandbox);
vm.runInNewContext(source, sandbox);
const policy = sandbox.window.AdaptiveRecommendationPolicy;

test('due reviews remain the highest-priority recommendation', () => {
    const result = policy.recommend({
        dueCount: 3,
        nextAssessment: { unitId: 'u1' },
        weakWords: [{ id: 'w1', term: 'hola' }]
    });
    assert.equal(result.type, 'review-due');
    assert.equal(result.action, 'review');
    assert.match(result.description, /3 palabras/);
});

test('unit assessment precedes weak-word and ordinary lesson recommendations', () => {
    const result = policy.recommend({
        dueCount: 0,
        nextAssessment: { unitId: 'u2', unitTitle: 'Unidad 2' },
        weakWords: [{ id: 'w1', term: 'hola' }],
        nextLesson: { unitId: 'u3', lessonIndex: 0 }
    });
    assert.equal(result.type, 'complete-unit-assessment');
    assert.equal(result.unitId, 'u2');
});

test('repeated and isolated mistakes retain separate recommendation paths', () => {
    const repeated = policy.recommend({ dueCount: 0, weakWords: [{ id: 'w1', term: 'casa', incorrect: 2 }] });
    assert.equal(repeated.type, 'reinforce-weak');
    const isolated = policy.recommend({ dueCount: 0, weakWords: [], isolatedWords: [{ id: 'w2', term: 'mesa' }] });
    assert.equal(isolated.type, 'review-isolated');
    assert.deepEqual(JSON.parse(JSON.stringify(isolated.wordIds)), ['w2']);
});

test('writing skill recommendation is preserved when writing is weakest', () => {
    const result = policy.recommend({
        dueCount: 0,
        weakWords: [],
        nextLesson: { unitId: 'u1', lessonIndex: 0 },
        skillStats: { writing: { attempts: 10, correct: 4 } }
    });
    assert.equal(result.type, 'reinforce-writing');
    assert.equal(result.action, 'writing');
    assert.match(result.description, /escritura: 40%/);
});

test('invalid data falls back safely without mutating caller input', () => {
    const input = { dueCount: -1, weakWords: [null, { id: '', term: 'ignored' }], nextLesson: { unitId: 'u1', lessonIndex: -1 } };
    const before = JSON.stringify(input);
    const result = policy.recommend(input);
    assert.equal(result.type, 'maintenance');
    assert.equal(JSON.stringify(input), before);
});

test('policy API is frozen', () => assert.equal(Object.isFrozen(policy), true));
