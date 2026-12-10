'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const managerSource = fs.readFileSync(path.join(__dirname, '..', 'language-manager.js'), 'utf8');
const loaderSource = fs.readFileSync(path.join(__dirname, '..', 'curriculum-loader.js'), 'utf8');

function createLoader() {
    const window = {
        document: { documentElement: { lang: 'es' } },
        localStorage: { getItem() { return 'id'; }, setItem() {} },
        BAHASA_CURRICULUM_A1: { id: 'A1', units: [{ id: 'a1_u1' }] },
        BAHASA_CURRICULUM_A2: { id: 'A2', units: [{ id: 'a2_u1' }] }
    };
    const sandbox = { window, Object, Map, Promise, Error, String };
    vm.runInNewContext(managerSource, sandbox);
    vm.runInNewContext(loaderSource, sandbox);
    return window.CurriculumLoader;
}

test('resolves only explicitly registered legacy Indonesian curriculum files', () => {
    const loader = createLoader();
    assert.deepEqual(JSON.parse(JSON.stringify(loader.resolve('id', 'A1'))), {
        language: 'id', level: 'A1', path: './curriculum-a1.js', exportName: 'BAHASA_CURRICULUM_A1'
    });
    assert.deepEqual(JSON.parse(JSON.stringify(loader.resolve('pt-BR', 'B2'))), {
        language: 'pt-BR', level: 'B2', path: './languages/pt-BR/curriculum/b2/index.js', exportName: null
    });
    assert.equal(loader.resolve('../id', 'A1'), null);
    assert.equal(loader.resolve('id', 'C1'), null);
});

test('returns already loaded Indonesian curriculum without network or script injection', async () => {
    const loader = createLoader();
    const curriculum = await loader.load('id', 'A1');
    assert.equal(curriculum.id, 'A1');
    assert.equal(curriculum.units[0].id, 'a1_u1');
});

test('rejects unavailable future language curricula instead of falling back to Indonesian silently', async () => {
    const loader = createLoader();
    await assert.rejects(loader.load('de', 'A1'), error => String(error).includes('no está disponible'));
});


test('supports a language-specific registry export when a future course is enabled', async () => {
    const window = {
        GUARDI_CURRICULA: { 'pt-BR': { A1: { id: 'pt-BR-A1', units: [] } } },
        LanguageManager: {
            getLanguage(code) {
                return code === 'pt-BR' ? { curriculum: { A1: './languages/pt-BR/curriculum-a1.js' } } : null;
            },
            isAvailable(code) { return code === 'pt-BR'; }
        }
    };
    const sandbox = { window, Object, Map, Promise, Error, String };
    vm.runInNewContext(loaderSource, sandbox);
    const curriculum = await window.CurriculumLoader.load('pt-BR', 'A1');
    assert.equal(curriculum.id, 'pt-BR-A1');
});

test('retries a curriculum path after a script loads without publishing its registry entry', async () => {
    let attempts = 0;
    const window = {
        GUARDI_CURRICULA: {},
        LanguageManager: {
            getLanguage(code) {
                return code === 'pt-BR' ? { curriculum: { A1: './languages/pt-BR/curriculum-a1.js' } } : null;
            },
            isAvailable(code) { return code === 'pt-BR'; }
        },
        document: {
            createElement() { return {}; },
            head: {
                appendChild(script) {
                    attempts += 1;
                    if (attempts === 2) {
                        window.GUARDI_CURRICULA['pt-BR'] = { A1: { id: 'pt-BR-A1', units: [] } };
                    }
                    script.onload();
                }
            }
        }
    };
    const sandbox = { window, Object, Map, Promise, Error, String };
    vm.runInNewContext(loaderSource, sandbox);

    await assert.rejects(
        window.CurriculumLoader.load('pt-BR', 'A1'),
        /no publicó el currículo esperado/
    );
    const curriculum = await window.CurriculumLoader.load('pt-BR', 'A1');
    assert.equal(curriculum.id, 'pt-BR-A1');
    assert.equal(attempts, 2);
});



test('adapts legacy Indonesian and language-neutral vocabulary into one read-only view', () => {
    const loader = createLoader();
    const legacy = { id: 'v1', idn: 'makan', esp: 'comer', ex: 'Saya makan.', exEsp: 'Yo como.' };
    const portuguese = {
        id: 'pt-1', target: 'café da manhã', esp: 'desayuno',
        ex: 'Tomo café da manhã.', exEsp: 'Desayuno.',
        reading: 'optional reading', tokens: ['café', 'da', 'manhã'],
        verification: { status: 'not_checked', sources: [] }
    };
    const idView = loader.adaptVocabulary(legacy, 'id');
    const ptView = loader.adaptVocabulary(portuguese, 'pt-BR');

    assert.equal(idView.text, 'makan');
    assert.equal(idView.translation, 'comer');
    assert.equal(idView.example, 'Saya makan.');
    assert.equal(ptView.text, 'café da manhã');
    assert.deepEqual(JSON.parse(JSON.stringify(ptView.tokens)), ['café', 'da', 'manhã']);
    assert.equal(ptView.verification.status, 'not_checked');
    assert.equal(Object.isFrozen(idView), true);
    assert.equal(legacy.target, undefined);
    assert.equal(portuguese.idn, undefined);
});

test('does not infer Indonesian legacy fields for another language or mutate source data', () => {
    const loader = createLoader();
    const legacyOnly = { id: 'x1', idn: 'makan', esp: 'comer' };
    const before = JSON.stringify(legacyOnly);
    assert.equal(loader.adaptVocabulary(legacyOnly, 'pt-BR').text, null);
    assert.equal(loader.adaptVocabulary(legacyOnly, 'id').text, 'makan');
    assert.equal(loader.adaptVocabulary(legacyOnly, '../id'), null);
    assert.equal(loader.adaptVocabulary(null, 'id'), null);
    assert.equal(JSON.stringify(legacyOnly), before);
});

test('App.init resolves the active A1/A2 curricula through CurriculumLoader before audio and screens initialize', () => {
    const indexSource = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    const initPosition = indexSource.indexOf('await LanguageManager.init({');
    const loaderPosition = indexSource.indexOf('activeLevelIds.map(level => CurriculumLoader.load(activeLanguage, level))', initPosition);
    const courseAssignmentPosition = indexSource.indexOf('CourseData.levels = CourseData.levels.map', loaderPosition);
    const audioPosition = indexSource.indexOf('AudioEngine.init();', initPosition);

    assert.ok(initPosition >= 0, 'App initializes LanguageManager');
    assert.ok(loaderPosition > initPosition, 'App loads each active level through CurriculumLoader');
    assert.ok(courseAssignmentPosition > loaderPosition, 'loaded curricula replace only matching CourseData levels');
    assert.ok(audioPosition > courseAssignmentPosition, 'audio and subsequent app initialization run after course resolution');
    assert.match(indexSource.slice(initPosition, audioPosition), /Array\.isArray\(activeLanguageConfig\.initialLevels\) \? activeLanguageConfig\.initialLevels : Object\.keys\(activeLanguageConfig\.curriculum\)/);
    assert.match(indexSource.slice(initPosition, audioPosition), /activeLevelIds\.map\(level => CurriculumLoader\.load\(activeLanguage, level\)\)/);
    assert.match(indexSource.slice(loaderPosition, audioPosition), /curriculaByLevel\.get\(level\.id\) \|\| level/);
    assert.match(indexSource.slice(loaderPosition, audioPosition), /activeLevelIds\.some\(level => !curriculaByLevel\.has\(level\)\)/);
});


test('lesson vocabulary cards use the common adapter and the active target locale', () => {
    const indexSource = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    const start = indexSource.indexOf('const wordCard = v => {', indexSource.indexOf('renderIntro()'));
    const end = indexSource.indexOf('document.getElementById(\'exerciseArea\').innerHTML', start);
    const renderer = indexSource.slice(start, end);

    assert.ok(start >= 0, 'lesson intro defines its vocabulary card renderer');
    assert.match(renderer, /CurriculumLoader\.adaptVocabulary\(v, language\)/);
    const introStart = indexSource.lastIndexOf('const language = LanguageManager.getActiveLanguage();', start);
    const introSetup = indexSource.slice(introStart, start);
    assert.ok(introStart >= 0, 'lesson intro resolves the active language before rendering');
    assert.match(introSetup, /LanguageManager\.getLocale\(language\)/);
    assert.match(renderer, /word\.reading/);
    assert.match(renderer, /word\.transliteration/);
    assert.match(renderer, /lang="\$\{App\.escapeHtml\(locale\)\}"/);
    assert.doesNotMatch(renderer, /v\.idn|lang="id"/);
});


test('adapts matching pairs from legacy Indonesian and language-neutral vocabulary', () => {
    const loader = createLoader();
    const legacy = [
        { id: 'id-1', idn: 'makan', esp: 'comer' },
        { id: 'id-2', idn: 'minum', esp: 'beber' },
        { id: 'id-3', idn: 'tidur', esp: 'dormir' }
    ];
    const portuguese = [
        { id: 'pt-1', target: 'café da manhã', esp: 'desayuno' },
        { id: 'pt-2', target: 'ônibus', esp: 'autobús' },
        { id: 'pt-3', target: 'trem', esp: 'tren' },
        { id: 'pt-4', target: 'ônibus', esp: 'colectivo' },
        { id: 'pt-5', target: 'metrô', esp: 'autobús' }
    ];
    const before = JSON.stringify(portuguese);
    const idPairs = loader.adaptMatchingPairs(legacy, 'id');
    const ptPairs = loader.adaptMatchingPairs(portuguese, 'pt-BR');

    assert.deepEqual(JSON.parse(JSON.stringify(idPairs)), [
        { target: 'makan', translation: 'comer' },
        { target: 'minum', translation: 'beber' },
        { target: 'tidur', translation: 'dormir' }
    ]);
    assert.deepEqual(JSON.parse(JSON.stringify(ptPairs)), [
        { target: 'café da manhã', translation: 'desayuno' },
        { target: 'ônibus', translation: 'autobús' },
        { target: 'trem', translation: 'tren' }
    ]);
    assert.equal(Object.isFrozen(ptPairs), true);
    assert.equal(Object.isFrozen(ptPairs[0]), true);
    assert.equal(JSON.stringify(portuguese), before);
    assert.deepEqual(JSON.parse(JSON.stringify(loader.adaptMatchingPairs([], 'pt-BR'))), []);
    assert.deepEqual(JSON.parse(JSON.stringify(loader.adaptMatchingPairs(legacy, '../id'))), []);
});

test('adapts exercise answer locales without rewriting authored fields or acceptance rules', () => {
    const loader = createLoader();
    const indonesian = {
        type: 'fill', prompt: 'Completa la frase', answer: 'makan',
        acceptedAnswers: ['makan', 'sedang makan']
    };
    const portuguese = {
        type: 'fill', prompt: 'Complete a frase', answer: 'café da manhã',
        acceptedAnswers: ['café da manhã', 'desjejum']
    };
    const spanish = { type: 'translate_id_es', prompt: 'Traduce', answer: 'comer' };
    const explicitSpanish = { type: 'fill', prompt: 'Parafrasea', answer: 'comer', answerLanguage: 'es' };
    const neutralTranslation = { type: 'translate_es_target', prompt: 'Traduce al idioma objetivo', answer: 'bom dia' };
    const explicitNeutralTranslation = { type: 'translate_es_target', prompt: 'Traduce al idioma objetivo', answer: 'buenos días', answerLanguage: 'es' };
    const original = JSON.stringify(portuguese);

    const idView = loader.adaptExercise(indonesian, 'id');
    const ptView = loader.adaptExercise(portuguese, 'pt-BR');
    const esView = loader.adaptExercise(spanish, 'pt-BR');
    const explicitEsView = loader.adaptExercise(explicitSpanish, 'pt-BR');
    const neutralPtView = loader.adaptExercise(neutralTranslation, 'pt-BR');
    const explicitNeutralEsView = loader.adaptExercise(explicitNeutralTranslation, 'pt-BR');

    assert.equal(idView.targetLocale, 'id-ID');
    assert.equal(idView.answerLanguage, 'id');
    assert.equal(idView.answerLocale, 'id-ID');
    assert.equal(ptView.targetLocale, 'pt-BR');
    assert.equal(ptView.answerLanguage, 'pt-BR');
    assert.equal(ptView.answerLocale, 'pt-BR');
    assert.equal(Object.isFrozen(ptView), true);
    assert.deepEqual(JSON.parse(JSON.stringify(ptView.acceptedAnswers)), ['café da manhã', 'desjejum']);
    assert.equal(esView.answerLanguage, 'es');
    assert.equal(esView.answerLocale, 'es');
    assert.equal(explicitEsView.answerLocale, 'es');
    assert.equal(neutralPtView.answerLanguage, 'pt-BR');
    assert.equal(neutralPtView.answerLocale, 'pt-BR');
    assert.equal(explicitNeutralEsView.answerLanguage, 'es');
    assert.equal(explicitNeutralEsView.answerLocale, 'es');
    assert.equal(JSON.stringify(portuguese), original);
    assert.equal(ptView.answer, 'café da manhã');
    assert.equal(ptView.answerLocale, 'pt-BR');
});

test('rejects invalid exercise values and unsupported language codes', () => {
    const loader = createLoader();
    assert.equal(loader.adaptExercise(null, 'id'), null);
    assert.equal(loader.adaptExercise([], 'id'), null);
    assert.equal(loader.adaptExercise({ type: 'fill' }, '../id'), null);
});


test('adapts neutral vocabulary fields for SRS while preserving legacy Indonesian fields', () => {
    const loader = createLoader();
    const neutral = loader.adaptVocabulary({ id: 'pt-1', target: 'bom dia', translation: 'buenos días', example: 'Bom dia!', exampleTranslation: '¡Buenos días!' }, 'pt-BR');
    const legacy = loader.adaptVocabulary({ id: 'id-1', idn: 'selamat pagi', esp: 'buenos días', ex: 'Selamat pagi!', exEsp: '¡Buenos días!' }, 'id');
    assert.deepEqual(JSON.parse(JSON.stringify(neutral)), { id: 'pt-1', text: 'bom dia', translation: 'buenos días', example: 'Bom dia!', exampleTranslation: '¡Buenos días!' });
    assert.deepEqual(JSON.parse(JSON.stringify(legacy)), { id: 'id-1', text: 'selamat pagi', translation: 'buenos días', example: 'Selamat pagi!', exampleTranslation: '¡Buenos días!' });
});



test('loadUnits rejects block data whose unitNumber is missing, undeclared or duplicated', async () => {
    async function runWithUnits(units) {
        const window = {
            GUARDI_CURRICULUM_MANIFESTS: {
                'pt-BR': { B1: {
                    title: 'Português B1',
                    totalUnits: 2,
                    publishedUnits: [1, 2],
                    blocks: [{ id: 'b1-01', path: './languages/pt-BR/curriculum/b1/units-01-02.js', units: [1, 2] }]
                } }
            },
            GUARDI_CURRICULUM_BLOCKS: {},
            LanguageManager: {
                getLanguage(code) {
                    return code === 'pt-BR'
                        ? { curriculum: { B1: './languages/pt-BR/curriculum/b1/index.js' } }
                        : null;
                },
                isSupported(code) { return code === 'pt-BR'; }
            },
            document: {
                createElement() { return {}; },
                head: {
                    appendChild(script) {
                        window.GUARDI_CURRICULUM_BLOCKS['pt-BR'] = {
                            B1: { 'b1-01': { units } }
                        };
                        script.onload();
                    }
                }
            }
        };
        const sandbox = { window, Object, Map, Promise, Error, String, Set, Array, Number };
        vm.runInNewContext(loaderSource, sandbox);
        return window.CurriculumLoader.loadUnits('pt-BR', 'B1', [1, 2]);
    }

    await assert.rejects(runWithUnits([
        { id: 'ptbr_b1_u1', unitNumber: 1 },
        { id: 'ptbr_b1_u2' }
    ]), /unidad inválida o duplicada/);
    await assert.rejects(runWithUnits([
        { id: 'ptbr_b1_u1', unitNumber: 1 },
        { id: 'ptbr_b1_u2', unitNumber: 3 }
    ]), /unidad inválida o duplicada/);
    await assert.rejects(runWithUnits([
        { id: 'ptbr_b1_u1', unitNumber: 1 },
        { id: 'ptbr_b1_u2', unitNumber: 1 }
    ]), /unidad inválida o duplicada/);
});

test('loadUnits returns requested units in caller order after validating block unit numbers', async () => {
    const window = {
        GUARDI_CURRICULUM_MANIFESTS: {
            'pt-BR': { B1: {
                title: 'Português B1',
                totalUnits: 2,
                publishedUnits: [1, 2],
                blocks: [{ id: 'b1-01', path: './languages/pt-BR/curriculum/b1/units-01-02.js', units: [1, 2] }]
            } }
        },
        GUARDI_CURRICULUM_BLOCKS: {},
        LanguageManager: {
            getLanguage(code) {
                return code === 'pt-BR'
                    ? { curriculum: { B1: './languages/pt-BR/curriculum/b1/index.js' } }
                    : null;
            },
            isSupported(code) { return code === 'pt-BR'; }
        },
        document: {
            createElement() { return {}; },
            head: {
                appendChild(script) {
                    window.GUARDI_CURRICULUM_BLOCKS['pt-BR'] = {
                        B1: { 'b1-01': { units: [
                            { id: 'ptbr_b1_u1', unitNumber: 1 },
                            { id: 'ptbr_b1_u2', unitNumber: 2 }
                        ] } }
                    };
                    script.onload();
                }
            }
        }
    };
    const sandbox = { window, Object, Map, Promise, Error, String, Set, Array, Number };
    vm.runInNewContext(loaderSource, sandbox);
    const result = await window.CurriculumLoader.loadUnits('pt-BR', 'B1', [2, 1]);
    assert.deepEqual(result.units.map(unit => unit.id), ['ptbr_b1_u2', 'ptbr_b1_u1']);
});
