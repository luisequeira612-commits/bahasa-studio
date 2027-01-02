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


test('card builder preserves review priority, visibility and shared recommendation model', () => {
    const cards = policy.buildCards({
        dueCount: 2,
        skillStats: { writing: { attempts: 10, correct: 4 } }
    });
    assert.equal(cards.length, 3);
    assert.equal(cards[0].hostId, 'adaptiveRecommendation');
    assert.equal(cards[0].visible, true);
    assert.equal(cards[0].variant, 'recommendation');
    assert.equal(cards[0].reviewCount, 2);
    assert.equal(cards[1].visible, true);
    assert.equal(cards[1].variant, 'review');
    assert.equal(cards[2].visible, false);
    assert.equal(cards[0].recommendation, cards[1].recommendation);
    assert.ok(cards[0].weakestSkill);
});

test('card builder shows the empty state only for an exact zero due count', () => {
    const nextLesson = { unitId: 'u1', lessonIndex: 0 };
    const noReviews = policy.buildCards({ dueCount: 0, nextLesson });
    assert.equal(noReviews[0].showEmptyState, true);
    assert.equal(noReviews[1].visible, false);
    assert.equal(noReviews[2].visible, true);
    const missingCount = policy.buildCards({ nextLesson });
    assert.equal(missingCount[0].showEmptyState, false);
    assert.equal(missingCount[2].visible, true);
});

test('App delegates recommendation actions while policy modeling stays in the extracted module', () => {
    const root = path.join(__dirname, '..');
    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    const actions = fs.readFileSync(path.join(root, 'adaptive-recommendation-actions.js'), 'utf8');
    const method = html.match(/renderAdaptiveRecommendation\(input\)\s*\{([\s\S]*?)\n\s{12}\},\n\s{12}renderDict\(\)/);
    assert.ok(method, 'App.renderAdaptiveRecommendation remains present');
    assert.match(method[1], /window\.AdaptiveRecommendationActions\.render\(input/);
    assert.match(actions, /policy\.buildCards\(input\)/);
    assert.match(method[1], /SRSEngine\.startSession/);
    assert.match(method[1], /LessonEngine\.startUnitAssessment/);
    assert.match(actions, /dependencies\.startUnitAssessment/);
    assert.doesNotMatch(method[1] + actions, /AdaptiveLearning\.(recommend|normalizeSrsCount|skillStatsForLanguage|weakestSkill)/);
});
