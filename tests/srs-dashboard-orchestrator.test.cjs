'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function setup() {
    const elements = new Map();
    for (const id of ['srsCountText','srsSessionControls','statTotalVocab','statTrackedVocab','statMastered','statMasteredPercent','statMasteredProgress','statAttempts','statAccuracy','statNeedsPractice','statSavedForReview']) {
        elements.set(id, { innerText: '', hidden: false, style: {}, parentElement: { attributes: {}, setAttribute(name, value) { this.attributes[name] = value; } } });
    }
    const document = { getElementById: id => elements.get(id) || null };
    const window = {};
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'srs-dashboard-orchestrator.js'), 'utf8'), { window, Map, Set, Object, Array });
    const calls = [];
    const levels = [
        { id: 'A1', units: [{ id: 'a1-u1', title: 'First', vocab: [{ id: 'word-1', text: 'Casa' }] }, { id: 'a1-u2', title: 'Second', vocab: [] }] },
        { id: 'A2', units: [{ id: 'a2-u1', title: 'Later', vocab: [] }] },
        { id: 'B1', units: [{ id: 'b1-u1', title: 'Ignored', vocab: [] }] }
    ];
    const dependencies = {
        getDueItems: async () => ['due-1','due-2'],
        getAllSrsRecords: async () => [{ key: 'word-1', val: {} }],
        getLearningLevels: () => levels,
        getUniqueLearningVocabulary: () => [{ id: 'word-1', text: 'Casa' }],
        getActiveLanguage: () => 'en',
        listLanguages: () => [{ code: 'en' }, { code: 'pt-BR' }],
        adaptVocabulary: value => value,
        legacySrsIdAliases: { oldWord: 'word-1' },
        aggregateSrsRecords: (records, ids, vocab) => {
            calls.push(['aggregate', records.length, ids.has('oldWord'), vocab.has('oldWord')]);
            return new Map([['casa', { attempts: 4 }]]);
        },
        buildSummary: () => ({ totalVocab: 10, trackedVocab: 1, mastered: 2, masteredPercent: 20, attempts: 4, accuracyLabel: '75%', needsPractice: 1, savedForReview: 1 }),
        buildReviewWordLists: () => ({ weakWords: ['weak'], isolatedWords: ['isolated'] }),
        weakestSkill: () => ({ key: 'listening' }),
        selectSkillLesson: (key, lessons) => ({ key, count: lessons.length }),
        getUnitProgress: (level, unit) => ({ allLessonsComplete: false, requiresAssessment: false, approved: false }),
        isUnitUnlocked: (level, unit) => unit.id === 'a1-u1',
        buildUnitLessons: unit => [{ index: 0, title: 'Lesson', exercises: [{ type: 'listen' }] }],
        unitLessonProgressKey: (unit, index) => unit + ':' + index,
        a2ReleaseEnabled: true
    };
    const app = {
        studyActivity: { skillStats: {}, todayXp: 15, dailyGoal: 20 },
        completedUnits: [],
        completedLessons: [],
        renderAdaptiveRecommendation: input => calls.push(['recommendation', input])
    };
    return { api: window.SrsDashboardOrchestrator, document, elements, dependencies, app, calls };
}

test('updates SRS counts, aggregate summary, progress meter and adaptive recommendation', async () => {
    const f = setup();
    await f.api.update(f.document, f.app, f.dependencies);
    assert.equal(f.elements.get('srsCountText').innerText, '2');
    assert.equal(f.elements.get('srsSessionControls').hidden, false);
    assert.equal(f.elements.get('statTotalVocab').innerText, '10');
    assert.equal(f.elements.get('statMasteredProgress').style.width, '20%');
    assert.equal(f.elements.get('statMasteredProgress').parentElement.attributes['aria-valuenow'], '20');
    const recommendation = f.calls.find(call => call[0] === 'recommendation')[1];
    assert.equal(recommendation.nextLesson.unitId, 'a1-u1');
    assert.deepEqual(Array.from(recommendation.weakWords), ['weak']);
    assert.deepEqual(Array.from(recommendation.isolatedWords), ['isolated']);
    assert.deepEqual(Array.from(recommendation.supportedLanguages), ['en','pt-BR']);
    assert.equal(recommendation.skillLesson.count, 1);
    assert.equal(recommendation.todayXp, 15);
});

test('excludes completed, locked and out-of-scope units and detects pending assessments', async () => {
    const f = setup();
    f.app.completedUnits = ['a1-u1'];
    f.dependencies.a2ReleaseEnabled = false;
    f.dependencies.isUnitUnlocked = () => true;
    f.dependencies.getUnitProgress = (level, unit) => ({ allLessonsComplete: unit.id === 'a1-u2', requiresAssessment: true, approved: false });
    f.dependencies.buildUnitLessons = () => [{ index: 0, title: 'Lesson', exercises: [] }];
    await f.api.update(f.document, f.app, f.dependencies);
    const recommendation = f.calls.find(call => call[0] === 'recommendation')[1];
    assert.equal(recommendation.nextAssessment.unitId, 'a1-u2');
    assert.equal(recommendation.nextLesson, null);
});

test('does not expose a mutable API and tolerates absent optional DOM targets', async () => {
    const f = setup();
    const api = f.api;
    const document = { getElementById: () => null };
    await api.update(document, f.app, f.dependencies);
    assert.equal(Object.isFrozen(api), true);
});
