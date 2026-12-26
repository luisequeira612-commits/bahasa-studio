'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'adaptive-skill-utils.js'), 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox);
const utils = sandbox.window.AdaptiveSkillUtils;

test('skill statistics are returned only for supported language profiles', () => {
    const profiles = { 'pt-BR': { translation: { attempts: 10, correct: 6 } }, xx: { writing: {} } };
    assert.equal(utils.skillStatsForLanguage(profiles, 'pt-BR', ['pt-BR']).translation.correct, 6);
    assert.deepEqual(JSON.parse(JSON.stringify(utils.skillStatsForLanguage(profiles, 'xx', ['pt-BR']))), {});
    assert.deepEqual(JSON.parse(JSON.stringify(utils.skillStatsForLanguage([], 'pt-BR', ['pt-BR']))), {});
});

test('weakest skill requires ten valid attempts and compares exact accuracy', () => {
    const focus = utils.weakestSkill({
        recognition: { attempts: 10, correct: 5 },
        translation: { attempts: 1000, correct: 505 },
        listening: { attempts: 9, correct: 0 },
        writing: { attempts: 10, correct: 6 }
    });
    assert.equal(focus.key, 'recognition');
    assert.equal(focus.accuracy, 50);
    assert.equal(focus.attempts, 10);
    assert.equal(utils.weakestSkill({ writing: { attempts: 10, correct: 11 } }), null);
});

test('skill lesson selection chooses greatest exercise coverage and preserves earliest ties', () => {
    const lessons = [
        { unitId: 'u1', lessonIndex: 0, exercises: [{ type: 'translate_target_es' }] },
        { unitId: 'u2', lessonIndex: 1, title: 'Mayor cobertura', exercises: [
            { type: 'translate_es_target' }, { type: 'translate_target_es' }, { type: 'mc' }
        ] },
        { unitId: 'u3', lessonIndex: 0, exercises: [{ type: 'listen' }, { audioText: 'hola' }] }
    ];
    const before = JSON.stringify(lessons);
    const selected = utils.selectSkillLesson('translation', lessons);
    assert.deepEqual(JSON.parse(JSON.stringify(selected)), {
        unitId: 'u2', lessonIndex: 1, unitTitle: undefined, title: 'Mayor cobertura'
    });
    assert.equal(JSON.stringify(lessons), before);
    assert.equal(utils.selectSkillLesson('unknown', lessons), null);
});

test('skill lesson selection ignores malformed lessons and maps audio exercises to listening', () => {
    const selected = utils.selectSkillLesson('listening', [
        null,
        { unitId: '', lessonIndex: 0, exercises: [{ audioText: true }] },
        { unitId: 'u1', lessonIndex: 0, exercises: [{ audioText: true }] },
        { unitId: 'u2', lessonIndex: -1, exercises: [{ type: 'listen' }] }
    ]);
    assert.equal(selected.unitId, 'u1');
    assert.equal(utils.selectSkillLesson('writing', null), null);
});

test('utility API is frozen', () => assert.equal(Object.isFrozen(utils), true));
