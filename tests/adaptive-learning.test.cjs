'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'adaptive-learning.js'), 'utf8');
const aggregationSource = fs.readFileSync(path.join(__dirname, '..', 'srs-aggregation-utils.js'), 'utf8');
const skillUtilsSource = fs.readFileSync(path.join(__dirname, '..', 'adaptive-skill-utils.js'), 'utf8');
const recommendationPolicySource = fs.readFileSync(path.join(__dirname, '..', 'adaptive-recommendation-policy.js'), 'utf8');
const srsEngineSource = fs.readFileSync(path.join(__dirname, '..', 'srs-engine.js'), 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(aggregationSource, sandbox);
vm.runInNewContext(skillUtilsSource, sandbox);
vm.runInNewContext(recommendationPolicySource, sandbox);
vm.runInNewContext(source, sandbox);
const AdaptiveLearning = sandbox.window.AdaptiveLearning;
const recommendationPolicy = sandbox.window.AdaptiveRecommendationPolicy;


test('latest SRS quality follows the most recently reviewed duplicate record', () => {
  const aggregate = { lastQuality: null, lastQualityReviewedAt: null };
  AdaptiveLearning.updateLatestSrsQuality(aggregate, { lastReviewed: 200, lastQuality: 3 });
  AdaptiveLearning.updateLatestSrsQuality(aggregate, { lastReviewed: 100, lastQuality: 1 });
  assert.equal(aggregate.lastQuality, 3, 'an older duplicate record must not overwrite the latest successful grade');
  assert.equal(aggregate.lastQualityReviewedAt, 200);

  AdaptiveLearning.updateLatestSrsQuality(aggregate, { lastReviewed: 300, lastQuality: 2 });
  assert.equal(aggregate.lastQuality, 2, 'a newer unsuccessful grade must become the current grade');
  assert.equal(aggregate.lastQualityReviewedAt, 300);
});

test('successful grades suppress weak and isolated recommendations unless manually saved', () => {
  const result = AdaptiveLearning.recommend({
    dueCount: 0,
    weakWords: [
      { id: 'w1', term: 'dari', incorrect: 3, lastQuality: 3 },
      { id: 'w2', term: 'rumah', incorrect: 2, lastQuality: 5 }
    ],
    isolatedWords: [
      { id: 'w3', term: 'makan', incorrect: 1, lastQuality: 3 }
    ]
  });
  assert.equal(result.type, 'maintenance');
  assert.equal(result.action, 'none');

  const manuallySaved = AdaptiveLearning.recommend({
    dueCount: 0,
    weakWords: [{ id: 'w1', term: 'dari', incorrect: 3, savedForReview: true, lastQuality: 5 }]
  });
  assert.equal(manuallySaved.type, 'reinforce-weak');
  assert.equal(manuallySaved.wordIds[0], 'w1');
});

test('due reviews take priority over every other recommendation', () => {
  const result = AdaptiveLearning.recommend({
    dueCount: 4,
    weakWords: [{ id: 'w1', term: 'membaca' }],
    nextLesson: { unitId: 'a1_u2', lessonIndex: 0, title: 'Lección 1' },
    todayXp: 0,
    dailyGoal: 30
  });
  assert.equal(result.type, 'review-due');
  assert.equal(result.action, 'review');
  assert.match(result.description, /4 palabras/);
});

test('a pending unit assessment is recommended after its lessons and before ordinary practice', () => {
  const result = AdaptiveLearning.recommend({
    dueCount: 0,
    nextAssessment: { unitId: 'a1_u4', unitTitle: 'Unidad 4' },
    nextLesson: { unitId: 'a2_u1', lessonIndex: 0 },
    weakWords: [{ id: 'w1', term: 'rumah' }]
  });
  assert.equal(result.type, 'complete-unit-assessment');
  assert.equal(result.action, 'assessment');
  assert.equal(result.unitId, 'a1_u4');
  assert.equal(result.label, 'Hacer prueba final');
  assert.match(result.description, /desbloquear la siguiente unidad/);
});

test('due reviews retain priority over a pending unit assessment', () => {
  const result = AdaptiveLearning.recommend({
    dueCount: 2,
    nextAssessment: { unitId: 'a1_u4', unitTitle: 'Unidad 4' }
  });
  assert.equal(result.action, 'review');
});

test('words with recorded errors are recommended without claiming they are recent', () => {
  const weakWords = Array.from({ length: 7 }, (_, index) => ({ id: 'w' + index, term: 'palabra' + index }));
  const result = AdaptiveLearning.recommend({ dueCount: 0, weakWords });
  assert.equal(result.type, 'reinforce-weak');
  assert.equal(result.wordIds.length, 5);
  assert.match(result.description, /historial de práctica registra errores/);
  assert.match(result.description, /palabra0/);
  assert.doesNotMatch(result.description, /recientes/);
  assert.doesNotMatch(result.description, /palabra5/);
});

test('the next incomplete lesson is recommended when review is clear', () => {
  const result = AdaptiveLearning.recommend({
    dueCount: 0,
    weakWords: [],
    nextLesson: { unitId: 'a1_u3', lessonIndex: 2, unitTitle: 'Unidad 3', title: 'Lección 3' }
  });
  assert.equal(result.type, 'continue-lesson');
  assert.equal(result.unitId, 'a1_u3');
  assert.equal(result.lessonIndex, 2);
  assert.match(result.description, /Unidad 3/);
});

test('maintenance is returned when no task is urgent or available', () => {
  const result = AdaptiveLearning.recommend({ dueCount: 0, weakWords: [], todayXp: 30, dailyGoal: 30 });
  assert.equal(result.type, 'maintenance');
  assert.equal(result.action, 'none');
});

test('invalid inputs are handled conservatively without mutating the source', () => {
  const weakWords = [{ id: 'ok', term: 'kata' }, { id: '', term: 'ignored' }, null];
  const input = { dueCount: -2, weakWords, todayXp: -1, dailyGoal: 0 };
  const before = JSON.stringify(input);
  const result = AdaptiveLearning.recommend(input);
  assert.equal(result.type, 'reinforce-weak');
  assert.equal(JSON.stringify(input), before);
  assert.equal(AdaptiveLearning.recommend({ nextLesson: { unitId: 'a1_u1', lessonIndex: -1 } }).type, 'maintenance');
});


test('SRS dashboard wires adaptive recommendations to existing learner actions', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.match(html, /id="adaptiveRecommendation"/);
  const actions = fs.readFileSync(path.join(__dirname, '..', 'adaptive-recommendation-actions.js'), 'utf8');
  assert.match(html, /renderAdaptiveRecommendation\(input\)/);
  assert.match(actions, /dependencies\.startSession\(\)/);
  assert.match(actions, /dependencies\.markForReview\(wordId\)/);
  assert.match(actions, /dependencies\.startUnitById\(actionRecommendation\.unitId, actionRecommendation\.lessonIndex\)/);
});


test('lowest skill accuracy is surfaced only after ten scored attempts', () => {
  const result = AdaptiveLearning.recommend({
    dueCount: 0,
    weakWords: [],
    nextLesson: { unitId: 'a2_u1', lessonIndex: 0, title: 'Lección 1' },
    skillStats: {
      recognition: { attempts: 8, correct: 7 },
      translation: { attempts: 10, correct: 4 },
      listening: { attempts: 4, correct: 0 }
    }
  });
  assert.equal(result.type, 'continue-lesson');
  assert.match(result.description, /menor precisión registrada está en traducción: 40% \(10 intentos\)/);
  assert.doesNotMatch(result.description, /escucha/);
});

test('adaptive skill descriptions qualify small samples and state when evidence is broader', () => {
  const smallSample = AdaptiveLearning.recommend({
    dueCount: 0,
    weakWords: [],
    nextLesson: { unitId: 'a1_u1', lessonIndex: 0, title: 'Lección 1' },
    skillStats: { translation: { attempts: 9, correct: 3 } }
  });
  assert.doesNotMatch(smallSample.description, /menor precisión registrada/);
  assert.doesNotMatch(smallSample.description, /muestra todavía es pequeña/);
  assert.doesNotMatch(smallSample.description, /no como una conclusión firme/);

  const broaderSample = AdaptiveLearning.recommend({
    dueCount: 0,
    weakWords: [],
    nextLesson: { unitId: 'a1_u1', lessonIndex: 0, title: 'Lección 1' },
    skillStats: { translation: { attempts: 12, correct: 4 } }
  });
  assert.match(broaderSample.description, /33% \(12 intentos\)/);
  assert.match(broaderSample.description, /se basa en 12 intentos registrados/);
  assert.doesNotMatch(broaderSample.description, /muestra todavía es pequeña/);
});

test('skill focus ignores malformed counters and does not claim mastery', () => {
  const focus = AdaptiveLearning.weakestSkill({
    recognition: { attempts: 4, correct: 0 },
    translation: { attempts: 8, correct: 9 },
    listening: { attempts: 10, correct: 6 }
  });
  assert.equal(focus.key, 'listening');
  assert.equal(focus.accuracy, 60);
  assert.equal(AdaptiveLearning.weakestSkill({ writing: { attempts: 4, correct: 0 } }), null);
});

test('adaptive dashboard passes the saved skill profile into recommendation logic', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const dashboard = fs.readFileSync(path.join(__dirname, '..', 'src/srs-dashboard-orchestrator.ts'), 'utf8');
  assert.match(dashboard, /language: activeLanguage/);
  assert.match(dashboard, /skillStatsByLanguage:/);
  const recommendationActions = fs.readFileSync(path.join(__dirname, '..', 'adaptive-recommendation-actions.js'), 'utf8');
  assert.match(recommendationActions, /policy\.buildCards\(input\)/);
  assert.match(recommendationPolicySource, /function recommend\(/);
});


test('writing becomes an actionable recommendation when it is the weakest measured skill', () => {
  const result = AdaptiveLearning.recommend({
    dueCount: 0,
    weakWords: [],
    nextLesson: { unitId: 'a2_u1', lessonIndex: 0, title: 'Lección 1' },
    skillStats: {
      recognition: { attempts: 8, correct: 7 },
      writing: { attempts: 10, correct: 4 }
    }
  });
  assert.equal(result.type, 'reinforce-writing');
  assert.equal(result.action, 'writing');
  assert.equal(result.label, 'Practicar escritura');
  assert.match(result.description, /escritura: 40%/);
});

test('writing recommendations preserve urgent review and weak-word priorities', () => {
  const stats = { writing: { attempts: 10, correct: 2 } };
  assert.equal(AdaptiveLearning.recommend({ dueCount: 2, skillStats: stats }).action, 'review');
  assert.equal(AdaptiveLearning.recommend({
    dueCount: 0, weakWords: [{ id: 'w1', term: 'rumah' }], skillStats: stats
  }).action, 'reinforce');
});

test('adaptive dashboard connects the writing recommendation to the existing writing notebook', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const recommendationActions = fs.readFileSync(path.join(__dirname, '..', 'adaptive-recommendation-actions.js'), 'utf8');
  assert.match(recommendationActions, /dependencies\.openWriting\(\)/);
});


test('a matching unfinished lesson becomes actionable for the weakest scored skill', () => {
  const result = AdaptiveLearning.recommend({
    dueCount: 0,
    weakWords: [],
    nextLesson: { unitId: 'a1_u2', lessonIndex: 0, title: 'Siguiente lección' },
    skillLesson: { unitId: 'a1_u5', lessonIndex: 1, title: 'Práctica de traducción' },
    skillStats: {
      translation: { attempts: 10, correct: 3 },
      recognition: { attempts: 8, correct: 7 }
    }
  });
  assert.equal(result.type, 'reinforce-skill');
  assert.equal(result.action, 'lesson');
  assert.equal(result.unitId, 'a1_u5');
  assert.equal(result.lessonIndex, 1);
  assert.match(result.title, /traducción/);
  assert.match(result.description, /lección pendiente/);
});

test('targeted skill lessons do not override due reviews or recorded weak words', () => {
  const focus = { translation: { attempts: 10, correct: 2 } };
  const skillLesson = { unitId: 'a1_u5', lessonIndex: 0 };
  assert.equal(AdaptiveLearning.recommend({ dueCount: 1, skillStats: focus, skillLesson }).action, 'review');
  assert.equal(AdaptiveLearning.recommend({
    dueCount: 0, weakWords: [{ id: 'w1', term: 'rumah' }], skillStats: focus, skillLesson
  }).action, 'reinforce');
});

test('without a matching lesson, adaptive learning safely falls back to the next lesson', () => {
  const result = AdaptiveLearning.recommend({
    dueCount: 0,
    weakWords: [],
    nextLesson: { unitId: 'a1_u2', lessonIndex: 0 },
    skillStats: { listening: { attempts: 10, correct: 3 } }
  });
  assert.equal(result.type, 'continue-lesson');
  assert.equal(result.unitId, 'a1_u2');
});

test('weakest-skill selection ignores missing, negative, fractional, and excessive correct counters', () => {
  const focus = AdaptiveLearning.weakestSkill({
    recognition: { attempts: 10 },
    translation: { attempts: 10, correct: -1 },
    listening: { attempts: 10, correct: 4.5 },
    sentenceBuilding: { attempts: 10, correct: 11 },
    writing: { attempts: 10, correct: 6 }
  });
  assert.equal(focus.key, 'writing');
  assert.equal(focus.accuracy, 60);
  assert.equal(focus.attempts, 10);
  assert.equal(AdaptiveLearning.weakestSkill({
    recognition: { attempts: 10, correct: -1 },
    translation: { attempts: 10 }
  }), null, 'malformed counters must not be interpreted as zero-percent accuracy');
});


test('the best matching unfinished lesson is selected by relevant exercise coverage', () => {
  const lessons = [
    { unitId: 'a1_u2', lessonIndex: 0, title: 'Primera', exercises: [{ type: 'translate_target_es' }] },
    { unitId: 'a2_u3', lessonIndex: 1, title: 'Más práctica', exercises: [
      { type: 'translate_target_es' }, { type: 'translate_target_es' }, { type: 'mc' }
    ] },
    { unitId: 'a1_u4', lessonIndex: 0, title: 'No coincide', exercises: [{ type: 'mc' }] }
  ];
  const before = JSON.stringify(lessons);
  const selected = AdaptiveLearning.selectSkillLesson('translation', lessons);
  assert.deepEqual(JSON.parse(JSON.stringify(selected)), {
    unitId: 'a2_u3', lessonIndex: 1, title: 'Más práctica'
  });
  assert.equal(JSON.stringify(lessons), before, 'selection must not mutate curriculum data');
});

test('neutral Spanish-to-target translation exercises are included in adaptive skill selection', () => {
  const selected = AdaptiveLearning.selectSkillLesson('translation', [
    {
      unitId: 'pt_a1_u1',
      lessonIndex: 0,
      title: 'Traducción neutral',
      exercises: [{ type: 'translate_es_target' }, { type: 'mc' }]
    },
    {
      unitId: 'a1_u2',
      lessonIndex: 0,
      title: 'Traducción legacy',
      exercises: [{ type: 'translate_target_es' }]
    }
  ]);
  assert.deepEqual(JSON.parse(JSON.stringify(selected)), {
    unitId: 'pt_a1_u1',
    lessonIndex: 0,
    title: 'Traducción neutral'
  });
});

test('skill lesson selection keeps the earliest lesson on equal coverage and ignores invalid candidates', () => {
  const selected = AdaptiveLearning.selectSkillLesson('listening', [
    null,
    { unitId: '', lessonIndex: 0, exercises: [{ audioText: true }] },
    { unitId: 'a1_u3', lessonIndex: 0, exercises: [{ audioText: true }] },
    { unitId: 'a2_u1', lessonIndex: 2, exercises: [{ type: 'listen' }] }
  ]);
  assert.equal(selected.unitId, 'a1_u3');

});

test('a single isolated mistake is offered as a brief review', () => {
  const result = AdaptiveLearning.recommend({
    dueCount: 0,
    weakWords: [],
    isolatedWords: [{ id: 'w1', term: 'makan' }]
  });
  assert.equal(result.type, 'review-isolated');
  assert.equal(result.action, 'reinforce');
  assert.equal(result.wordIds[0], 'w1');
  assert.match(result.title, /error puntual/);
  assert.doesNotMatch(result.description, /dificultad|errores repetidos/i);
});

test('persistent errors take priority over isolated mistakes and due reviews remain highest priority', () => {
  const result = AdaptiveLearning.recommend({
    dueCount: 0,
    weakWords: [{ id: 'w2', term: 'berjalan', incorrect: 3, attempts: 5, repetition: 1 }],
    isolatedWords: [{ id: 'w1', term: 'makan' }]
  });
  assert.equal(result.type, 'reinforce-weak');
  assert.equal(result.wordIds[0], 'w2');
  assert.equal(AdaptiveLearning.recommend({
    dueCount: 2,
    weakWords: [{ id: 'w2', term: 'berjalan', incorrect: 3 }],
    isolatedWords: [{ id: 'w1', term: 'makan' }]
  }).type, 'review-due');
});

test('word records with only one error are not treated as persistent weaknesses', () => {
  const result = AdaptiveLearning.recommend({
    dueCount: 0,
    weakWords: [{ id: 'w1', term: 'makan', incorrect: 1 }],
    isolatedWords: []
  });
  assert.equal(result.type, 'maintenance');
});

test('legacy word recommendations without error counters remain compatible', () => {
  const result = AdaptiveLearning.recommend({
    dueCount: 0,
    weakWords: [{ id: 'w1', term: 'rumah' }]
  });
  assert.equal(result.type, 'reinforce-weak');
});

test('adaptive dashboard delegates repeated and isolated error lists to SRS prioritization', () => {
  const dashboard = fs.readFileSync(path.join(__dirname, '..', 'src/srs-dashboard-orchestrator.ts'), 'utf8');
  const prioritization = fs.readFileSync(path.join(__dirname, '..', 'srs-review-prioritization.js'), 'utf8');
  assert.match(dashboard, /dependencies\.buildReviewWordLists\(/);
  assert.match(dashboard, /const \{ weakWords, isolatedWords \} = dependencies\.buildReviewWordLists/);
  assert.match(prioritization, /item\.savedForReview \|\| item\.incorrect >= 2/);
  assert.match(prioritization, /item\.incorrect === 1/);
  assert.match(prioritization, /item\.lastQuality \?\? 0/);
  assert.match(prioritization, /lastQuality: history\.lastQuality/);
});

test('adaptive vocabulary ranking balances error rate, repetition and review age after manual saves', () => {
  const prioritization = fs.readFileSync(path.join(__dirname, '..', 'srs-review-prioritization.js'), 'utf8');
  assert.match(prioritization, /errorRateA = a\[1\]\.attempts > 0 \? a\[1\]\.incorrect \/ a\[1\]\.attempts : 0/);
  assert.match(prioritization, /errorRateB = b\[1\]\.attempts > 0 \? b\[1\]\.incorrect \/ b\[1\]\.attempts : 0/);
  assert.match(prioritization, /reviewedA - reviewedB/);
  assert.match(prioritization, /savedPriority/);
});

test('adaptive recommendation action is programmatically associated with its explanation in each view', () => {
  const view = fs.readFileSync(path.join(__dirname, '..', 'adaptive-recommendation-view.js'), 'utf8');
  assert.match(view, /description\.id = card\.hostId \+ 'Description'/);
  assert.match(view, /button\.setAttribute\('aria-describedby', description\.id\)/);
  assert.match(view, /host\.append\(heading, description, button\)/);
});

test('adaptive recommendation is visible on Aprender and refreshes on initial load and tab entry', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const routeStart = html.indexOf('<main id="view-route"');
  const routeEnd = html.indexOf('</main>', routeStart);
  const routeMarkup = html.slice(routeStart, routeEnd);
  assert.match(routeMarkup, /id="adaptiveRecommendationLearn"[^>]*data-adaptive-recommendation/);
  const view = fs.readFileSync(path.join(__dirname, '..', 'adaptive-recommendation-view.js'), 'utf8');
  assert.match(view, /root\.document\.querySelectorAll\('\[data-adaptive-recommendation\]'\)/);
  assert.match(html, /this\.renderCourseRoute\(\);\s*this\.updateSrsView\(\);/);
  const navigation = fs.readFileSync(path.join(__dirname, '..', 'app-navigation-actions.js'), 'utf8');
  assert.match(navigation, /viewId === 'srs' \\|\\| viewId === 'profile' \\|\\| viewId === 'route'/);
  assert.ok(html.includes('#adaptiveRecommendationLearn { margin:12px 12px 14px; padding:10px 12px; min-height:64px;'));
  assert.ok(html.indexOf('id="adaptiveRecommendationLearn"') < html.indexOf('id="courseContainer"'),
    'the recommendation card should be placed before the unit list');
  assert.doesNotMatch(html, /adaptive-recommendation-path-card|recommendationReserve/);
  assert.doesNotMatch(html, /stage\.appendChild\(recommendationHost\)/);
  assert.ok(html.includes('.unit-path-section-banner { top:58px !important;'));
  assert.ok(html.includes('#adaptiveRecommendationLearn[hidden] { display:none !important; }'));
});

test('weakest skill ranking compares exact accuracy before applying display rounding or tie-breakers', () => {
  const focus = AdaptiveLearning.weakestSkill({
    recognition: { attempts: 10, correct: 5 },
    translation: { attempts: 1000, correct: 505 }
  });
  assert.equal(focus.key, 'recognition');
  assert.equal(focus.accuracy, 50);
  assert.equal(focus.attempts, 10);
});

test('malformed word error counters are ignored while legacy and manually saved words remain compatible', () => {
  const result = AdaptiveLearning.recommend({
    dueCount: 0,
    weakWords: [
      { id: 'negative', term: 'negativo', incorrect: -1 },
      { id: 'fraction', term: 'fracción', incorrect: 2.5 },
      { id: 'string', term: 'texto', incorrect: '3' },
      { id: 'null', term: 'nulo', incorrect: null },
      { id: 'legacy', term: 'antigua' },
      { id: 'saved', term: 'guardada', incorrect: -4, savedForReview: true }
    ]
  });
  assert.equal(result.type, 'reinforce-weak');
  assert.deepEqual(Array.from(result.wordIds), ['legacy', 'saved']);
  assert.match(result.description, /antigua, guardada/);
  assert.doesNotMatch(result.description, /negativo|fracción|texto|nulo/);
});


test('SRS counters reject malformed and negative values without coercion', () => {
  for (const value of [-1, 2.5, '3', null, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1]) {
    assert.equal(AdaptiveLearning.normalizeSrsCount(value), 0);
  }
  assert.equal(AdaptiveLearning.normalizeSrsCount(0), 0);
  assert.equal(AdaptiveLearning.normalizeSrsCount(7), 7);
});

test('earliest valid SRS timestamp ignores malformed values and keeps the oldest valid review', () => {
  assert.equal(AdaptiveLearning.earliestValidTimestamp(null, 200), 200);
  assert.equal(AdaptiveLearning.earliestValidTimestamp(200, 100), 100);
  assert.equal(AdaptiveLearning.earliestValidTimestamp(100, '50'), 100);
  assert.equal(AdaptiveLearning.earliestValidTimestamp(-1, 300), 300);
  assert.equal(AdaptiveLearning.earliestValidTimestamp(null, NaN), null);
});

test('SRS dashboard sanitizes aggregated counters and records the oldest valid review timestamp', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const aggregation = fs.readFileSync(path.join(__dirname, '..', 'srs-dashboard-aggregation.js'), 'utf8');
  assert.match(html, /SrsDashboardAggregation\.aggregateSrsRecords\(/);
  assert.match(aggregation, /root\.SrsAggregationUtils\.normalizeSrsCount\(value\.attempts\)/);
  assert.match(aggregation, /Math\.min\(root\.SrsAggregationUtils\.normalizeSrsCount\(value\.correct\), attempts\)/);
  assert.match(aggregation, /Math\.min\(root\.SrsAggregationUtils\.normalizeSrsCount\(value\.incorrect\), attempts\)/);
  assert.match(aggregation, /aggregate\.lastReviewed = root\.SrsAggregationUtils\.earliestValidTimestamp\(/);
  const prioritization = fs.readFileSync(path.join(__dirname, '..', 'srs-review-prioritization.js'), 'utf8');
  assert.match(prioritization, /Number\.isFinite\(a\[1\]\.lastReviewed\)/);
});

test('adaptive skill recommendations only target the earliest unfinished lesson that progression allows', () => {
  const dashboard = fs.readFileSync(path.join(__dirname, '..', 'src/srs-dashboard-orchestrator.ts'), 'utf8');
  const lessonEngine = fs.readFileSync(path.join(__dirname, '..', 'lesson-engine.js'), 'utf8');
  assert.ok(dashboard.includes('const first = unfinishedLessons[0]'));
  assert.ok(dashboard.includes('if (weakestSkill && Array.isArray(first.exercises))'));
  assert.ok(dashboard.includes('lessonIndex: first.index'));
  assert.ok(lessonEngine.includes('lessonIndex > firstIncomplete'),
    'lesson navigation must reject skipping ahead, so adaptive recommendations must respect that boundary');
  assert.ok(!dashboard.includes('unfinishedLessons.forEach(entry =>'),
    'later unfinished lessons must not be recommended while earlier lessons remain locked');
});

test('learner skill profile uses the same ten-attempt confidence threshold as adaptive recommendations', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const modelPath = path.join(__dirname, '..', 'study-dashboard-model.js');
  const modelSource = fs.existsSync(modelPath) ? fs.readFileSync(modelPath, 'utf8') : html;
  assert.match(html, /porcentajes con menos de diez intentos son orientativos/i);
  assert.match(modelSource, /(?:stats\.attempts|a) < 10/);
  assert.match(modelSource, /datos iniciales \(mínimo 10\)/);
});

test('adaptive recommendations select only the active language skill profile', () => {
  const result = AdaptiveLearning.recommend({
    language: 'pt-BR',
    supportedLanguages: ['id', 'pt-BR', 'en'],
    skillStatsByLanguage: {
      id: { translation: { attempts: 10, correct: 2 } },
      'pt-BR': { listening: { attempts: 10, correct: 3 } }
    },
    nextLesson: { unitId: 'pt_a1_u1', lessonIndex: 0 }
  });
  assert.match(result.description, /escucha: 30%/);
  assert.doesNotMatch(result.description, /traducción/);
  assert.deepEqual(JSON.parse(JSON.stringify(AdaptiveLearning.skillStatsForLanguage({
    id: { recognition: { attempts: 10, correct: 9 } },
    en: { writing: { attempts: 10, correct: 4 } }
  }, 'en', ['id', 'en']))), { writing: { attempts: 10, correct: 4 } });
  assert.deepEqual(JSON.parse(JSON.stringify(AdaptiveLearning.skillStatsForLanguage({
    id: { recognition: { attempts: 10, correct: 9 } }
  }, 'xx', ['id', 'en']))), {});
});


test('adaptive skill profile accepts new codes from the supplied central catalog only', () => {
  const profiles = {
    id: { recognition: { attempts: 10, correct: 8 } },
    xx: { listening: { attempts: 10, correct: 3 } },
    yy: { writing: { attempts: 10, correct: 2 } }
  };
  assert.deepEqual(JSON.parse(JSON.stringify(
    AdaptiveLearning.skillStatsForLanguage(profiles, 'xx', ['id', 'xx'])
  )), { listening: { attempts: 10, correct: 3 } });
  assert.deepEqual(JSON.parse(JSON.stringify(
    AdaptiveLearning.skillStatsForLanguage(profiles, 'yy', ['id', 'xx'])
  )), {});
  assert.deepEqual(JSON.parse(JSON.stringify(
    AdaptiveLearning.skillStatsForLanguage(profiles, 'xx')
  )), {});
});

test('adaptive dashboard passes the LanguageManager catalog to the pure recommendation module', () => {
  const dashboard = fs.readFileSync(path.join(__dirname, '..', 'src/srs-dashboard-orchestrator.ts'), 'utf8');
  assert.ok(dashboard.includes('supportedLanguages: dependencies.listLanguages().map(({ code }) => code)'));
});


test('adaptive lesson candidates exclude units that are still locked by course progression', () => {
  const dashboard = fs.readFileSync(path.join(__dirname, '..', 'src/srs-dashboard-orchestrator.ts'), 'utf8');
  const start = dashboard.indexOf('let nextLesson:');
  const end = dashboard.indexOf('if (weakestSkill && dependencies.selectSkillLesson)', start);
  assert.ok(start >= 0 && end > start, 'adaptive candidate-building block must exist');
  const candidateBlock = dashboard.slice(start, end);
  const unlockGuard = candidateBlock.indexOf('if (!dependencies.isUnitUnlocked(level, unit, app.completedUnits, app.completedLessons)) continue;');
  const unfinishedLessons = candidateBlock.indexOf('const unfinishedLessons =');
  const candidatePush = candidateBlock.indexOf('skillLessons.push({');
  const nextLessonAssignment = candidateBlock.indexOf('if (!nextLesson)');
  assert.ok(unlockGuard >= 0, 'unit eligibility must be checked before building recommendations');
  assert.ok(unfinishedLessons >= 0 && nextLessonAssignment >= 0 && candidatePush >= 0, 'both recommendation paths must remain covered');
  assert.ok(unlockGuard < unfinishedLessons && unlockGuard < nextLessonAssignment && unlockGuard < candidatePush,
    'locked units must be excluded before either next-lesson or skill-lesson candidates are built');
});


test('the adaptive dashboard hides the all-clear mascot whenever a recommendation is actionable', () => {
  const css = fs.readFileSync(path.join(__dirname, '..', 'styles.css'), 'utf8');
  assert.match(css, /\.card:has\(> \.btn:not\(:disabled\)\) > \.guardi-empty-illustration/);
  assert.match(css, /\.card:has\(> \.btn:not\(:disabled\)\) > \.guardi-empty-message/);
  assert.match(css, /display:\s*none/);
});


test('Learn shows a compact SRS-only row with live counts and hides it when no reviews are due', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const recommendationActions = fs.readFileSync(path.join(__dirname, '..', 'adaptive-recommendation-actions.js'), 'utf8');
  assert.match(html, /id="adaptiveRecommendationLearn"[^>]*aria-label="Repaso pendiente" hidden/);
  assert.match(html, /#adaptiveRecommendationLearn\[hidden\] \{ display:none !important; \}/);
  assert.match(html, /adaptive-review-card-row \{ display:flex; align-items:center; justify-content:space-between;/);
  assert.match(html, /adaptive-review-card-title/);
  assert.match(html, /adaptive-review-card-focus/);
  assert.match(html, /min-height:64px/);
  const view = fs.readFileSync(path.join(__dirname, '..', 'adaptive-recommendation-view.js'), 'utf8');
  assert.match(recommendationPolicySource, /const reviewCount = count\(data\.dueCount\)/);
  assert.match(recommendationPolicySource, /const focus = weakestSkill\(skillStats\)/);
  assert.match(view, /Punto débil: /);
  assert.match(view, /button\.textContent = isReview \? 'Repasar'/);
  assert.match(recommendationPolicySource, /visible: isLearnReviewCard \? reviewCount > 0/);
  assert.match(recommendationActions, /if \(action === 'review'\) \{\s*dependencies\.switchToSrs\(\);\s*await dependencies\.startSession\(\);/);
  assert.match(view, /card\.reviewCount \+ \(card\.reviewCount === 1/);
});


test('Aprender keeps the compact SRS card separate from the actionable lesson recommendation', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const recommendationActions = fs.readFileSync(path.join(__dirname, '..', 'adaptive-recommendation-actions.js'), 'utf8');
  assert.match(html, /id="adaptiveRecommendationLearn"[^>]*aria-label="Repaso pendiente" hidden/);
  assert.match(html, /id="adaptiveLearningRecommendationLearn"[^>]*aria-label="Tu siguiente paso recomendado" hidden/);
  assert.match(recommendationPolicySource, /const isLearnRecommendationCard = hostId === 'adaptiveLearningRecommendationLearn'/);
  assert.match(recommendationPolicySource, /reviewCount === 0 && recommendation\.action !== 'none'/);
  assert.match(recommendationPolicySource, /hostId === 'adaptiveRecommendation' && data\.dueCount === 0/);
  assert.match(recommendationActions, /dependencies\.switchToSrs\(\);\s*await dependencies\.startSession\(\);/);
});


test('successful SRS grades are recorded and do not remain adaptive weak words', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.match(srsEngineSource, /item\.lastQuality = quality/);
  const aggregation = fs.readFileSync(path.join(__dirname, '..', 'srs-dashboard-aggregation.js'), 'utf8');
  assert.match(aggregation, /root\.SrsAggregationUtils\.updateLatestSrsQuality\(aggregate, value\)/);
  assert.match(aggregation, /lastQualityReviewedAt: null/);

  const prioritizationSource = fs.readFileSync(path.join(__dirname, '..', 'srs-review-prioritization.js'), 'utf8');
  const context = { window: {} };
  vm.runInNewContext(prioritizationSource, context);
  const result = context.window.SrsReviewPrioritization.buildSrsReviewWordLists([
    ['graded', { attempts: 4, incorrect: 2, repetition: 1, savedForReview: false, lastQuality: 3 }],
    ['manual', { attempts: 2, incorrect: 0, repetition: 0, savedForReview: true, lastQuality: 5 }],
    ['weak', { attempts: 4, incorrect: 2, repetition: 1, savedForReview: false, lastQuality: 2 }],
    ['single', { attempts: 2, incorrect: 1, repetition: 0, savedForReview: false, lastQuality: 2 }]
  ], [
    { id: 'graded', text: 'graded' },
    { id: 'manual', text: 'manual' },
    { id: 'weak', text: 'weak' },
    { id: 'single', text: 'single' }
  ]);

  assert.deepEqual(Array.from(result.weakWords, word => word.id), ['manual', 'weak'],
    'successful grades must suppress weak words while manual saves retain priority');
  assert.deepEqual(Array.from(result.isolatedWords, word => word.id), ['single'],
    'a single unsuccessful grade remains an isolated review, not a persistent weakness');
});


test('reinforcement recommendations start a session limited to their selected words', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.match(srsEngineSource, /async startSession\(wordIds = null\)/);
  assert.match(srsEngineSource, /const sessionDue = selectedIds\s*\?/);
  const recommendationActions = fs.readFileSync(path.join(__dirname, '..', 'adaptive-recommendation-actions.js'), 'utf8');
  assert.match(recommendationActions, /await dependencies\.startSession\(actionRecommendation\.wordIds\)/);
});

test('a successful same-day SRS reinforcement advances the next review date', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.match(srsEngineSource, /item\.repetition = Math\.max\(1, item\.repetition \|\| 0\)/);
  assert.match(srsEngineSource, /item\.interval = Math\.max\(1, item\.interval \|\| 0\)/);
  assert.match(srsEngineSource, /item\.lastReviewed = now;\s*item\.nextReview = now \+ \(item\.interval \* 86400000\)/);
});
