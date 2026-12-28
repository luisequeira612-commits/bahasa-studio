'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const managerSource = fs.readFileSync(path.join(__dirname, '..', 'language-manager.js'), 'utf8');
const loaderSource = fs.readFileSync(path.join(__dirname, '..', 'curriculum-loader.js'), 'utf8');
const lessonEngineSource = fs.readFileSync(path.join(__dirname, '..', 'lesson-engine.js'), 'utf8');

function createLoader() {
    const window = {
        document: { documentElement: { lang: 'es' } },
        localStorage: { getItem() { return 'pt-BR'; }, setItem() {} },
        BAHASA_CURRICULUM_A1: { id: 'A1', units: [{ id: 'a1_u1' }] },
        BAHASA_CURRICULUM_A2: { id: 'A2', units: [{ id: 'a2_u1' }] }
    };
    const sandbox = { window, Object, Map, Promise, Error, String };
    vm.runInNewContext(managerSource, sandbox);
    vm.runInNewContext(loaderSource, sandbox);
    return window.CurriculumLoader;
}

test('does not resolve retired Indonesian curriculum files and resolves retained languages', () => {
    const loader = createLoader();
    assert.equal(loader.resolve('id', 'A1'), null);
    assert.deepEqual(JSON.parse(JSON.stringify(loader.resolve('pt-BR', 'B2'))), {
        language: 'pt-BR', level: 'B2', path: './languages/pt-BR/curriculum/b2/index.js', exportName: null
    });
    assert.equal(loader.resolve('../id', 'A1'), null);
    assert.equal(loader.resolve('pt-BR', 'C1'), null);
});

test('rejects retired Indonesian curriculum requests instead of falling back to another language', async () => {
    const loader = createLoader();
    await assert.rejects(loader.load('id', 'A1'), error => String(error).includes('no está disponible'));
});

test('rejects unavailable future language curricula instead of falling back to Portuguese silently', async () => {
    const loader = createLoader();
    await assert.rejects(loader.load('nl', 'A1'), error => String(error).includes('no está disponible'));
});

function createGermanLoader() {
    let sandbox;
    const window = {
        document: {
            documentElement: { lang: 'es' },
            createElement() { return {}; },
            head: {
                appendChild(script) {
                    const filename = path.join(__dirname, '..', script.src.replace(/^\.\//, ''));
                    const source = fs.readFileSync(filename, 'utf8');
                    vm.runInNewContext(source, sandbox, { filename, timeout: 5000 });
                    script.onload();
                }
            }
        },
        localStorage: { getItem() { return 'de'; }, setItem() {} }
    };
    sandbox = { window, Object, Map, Promise, Error, String };
    vm.runInNewContext(managerSource, sandbox);
    vm.runInNewContext(loaderSource, sandbox);
    return window.CurriculumLoader;
}

test('loads all published German A1 units and allows the final unit', async () => {
    const loader = createGermanLoader();
    const curriculum = await loader.load('de', 'A1');
    assert.equal(curriculum.totalUnits, 35);
    assert.equal(curriculum.units.length, 35);
    assert.equal(curriculum.units[0].id, 'de_a1_u1');
    assert.equal(curriculum.units[34].unitNumber, 35);
    const finalUnit = await loader.loadUnits('de', 'A1', [35]);
    assert.equal(finalUnit.units[0].unitNumber, 35);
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



test('reports online download failures clearly and retries the curriculum path', async () => {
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
                    if (attempts === 1) {
                        script.onerror();
                        return;
                    }
                    window.GUARDI_CURRICULA['pt-BR'] = { A1: { id: 'pt-BR-A1', units: [] } };
                    script.onload();
                }
            }
        }
    };
    const sandbox = { window, Object, Map, Promise, Error, String };
    vm.runInNewContext(loaderSource, sandbox);

    await assert.rejects(
        window.CurriculumLoader.load('pt-BR', 'A1'),
        error => String(error).includes('Comprueba tu conexión') &&
            !String(error).includes('sin conexión')
    );
    const curriculum = await window.CurriculumLoader.load('pt-BR', 'A1');
    assert.equal(curriculum.id, 'pt-BR-A1');
    assert.equal(attempts, 2);
});

test('times out a stalled curriculum download and clears its timer', async () => {
    let timeoutCallback = null;
    let timerCleared = false;
    const window = {
        LanguageManager: {
            getLanguage(code) {
                return code === 'pt-BR' ? { curriculum: { A1: './languages/pt-BR/curriculum-a1.js' } } : null;
            },
            isAvailable(code) { return code === 'pt-BR'; }
        },
        setTimeout(callback, delay) {
            assert.equal(delay, 30000);
            timeoutCallback = callback;
            return 7;
        },
        clearTimeout(id) {
            assert.equal(id, 7);
            timerCleared = true;
        },
        document: {
            createElement() { return {}; },
            head: { appendChild() {} }
        }
    };
    const sandbox = { window, Object, Map, Promise, Error, String };
    vm.runInNewContext(loaderSource, sandbox);

    const pending = window.CurriculumLoader.load('pt-BR', 'A1');
    assert.equal(typeof timeoutCallback, 'function');
    timeoutCallback();
    await assert.rejects(pending, /tardó demasiado/);
    assert.equal(timerCleared, true);
});

test('adapts language-neutral target vocabulary into a read-only view', () => {
    const loader = createLoader();
    const portuguese = {
        id: 'pt-1', target: 'café da manhã', esp: 'desayuno',
        ex: 'Tomo café da manhã.', exEsp: 'Desayuno.',
        reading: 'optional reading', tokens: ['café', 'da', 'manhã'],
        verification: { status: 'not_checked', sources: [] }
    };
    const adapted = loader.adaptVocabulary(portuguese, 'pt-BR');
    assert.equal(adapted.text, 'café da manhã');
    assert.equal(adapted.translation, 'desayuno');
    assert.equal(adapted.example, 'Tomo café da manhã.');
    assert.deepEqual(JSON.parse(JSON.stringify(adapted.tokens)), ['café', 'da', 'manhã']);
    assert.equal(adapted.verification.status, 'not_checked');
    assert.equal(Object.isFrozen(adapted), true);
    assert.equal(portuguese.idn, undefined);
});

test('legacy Indonesian-only vocabulary fields are not adapted into a retained language', () => {
    const loader = createLoader();
    const legacyOnly = { id: 'x1', idn: 'makan', esp: 'comer' };
    const before = JSON.stringify(legacyOnly);
    assert.equal(loader.adaptVocabulary(legacyOnly, 'pt-BR').text, null);
    assert.equal(loader.adaptVocabulary(legacyOnly, 'id'), null);
    assert.equal(loader.adaptVocabulary(legacyOnly, '../id'), null);
    assert.equal(loader.adaptVocabulary(null, 'pt-BR'), null);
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
    const start = lessonEngineSource.indexOf('const wordCard = (v) => {', lessonEngineSource.indexOf('renderIntro()'));
    const end = lessonEngineSource.indexOf('getLessonElement(\'exerciseArea\').innerHTML', start);
    const renderer = lessonEngineSource.slice(start, end);

    assert.ok(start >= 0, 'lesson intro defines its vocabulary card renderer');
    assert.match(renderer, /getLessonCurriculumLoader\(\)\.adaptVocabulary\(v, language\)/);
    const introStart = lessonEngineSource.lastIndexOf('const language = LanguageManager.getActiveLanguage();', start);
    const introSetup = lessonEngineSource.slice(introStart, start);
    assert.ok(introStart >= 0, 'lesson intro resolves the active language before rendering');
    assert.match(introSetup, /LanguageManager\.getLocale\(language\)/);
    assert.match(renderer, /word\.reading/);
    assert.match(renderer, /word\.transliteration/);
    assert.match(renderer, /lang="\$\{getLessonApp\(\)\.escapeHtml\(locale\)\}"/);
    assert.doesNotMatch(renderer, /v\.idn|lang="id"/);
});


test('adapts matching pairs from target and translation fields', () => {
    const loader = createLoader();
    const portuguese = [
        { id: 'pt-1', target: 'café da manhã', esp: 'desayuno' },
        { id: 'pt-2', target: 'ônibus', esp: 'autobús' },
        { id: 'pt-3', target: 'trem', esp: 'tren' },
        { id: 'pt-4', target: 'ônibus', esp: 'colectivo' },
        { id: 'pt-5', target: 'metrô', esp: 'autobús' }
    ];
    const before = JSON.stringify(portuguese);
    const pairs = loader.adaptMatchingPairs(portuguese, 'pt-BR');
    assert.deepEqual(JSON.parse(JSON.stringify(pairs)), [
        { target: 'café da manhã', translation: 'desayuno' },
        { target: 'ônibus', translation: 'autobús' },
        { target: 'trem', translation: 'tren' }
    ]);
    assert.equal(Object.isFrozen(pairs), true);
    assert.equal(Object.isFrozen(pairs[0]), true);
    assert.equal(JSON.stringify(portuguese), before);
    assert.deepEqual(JSON.parse(JSON.stringify(loader.adaptMatchingPairs([], 'pt-BR'))), []);
    assert.deepEqual(JSON.parse(JSON.stringify(loader.adaptMatchingPairs([{id:'x',idn:'makan',esp:'comer'}], 'pt-BR'))), []);
});

test('adapts exercise answer locales for retained languages without rewriting authored fields', () => {
    const loader = createLoader();
    const portuguese = {
        type: 'fill', prompt: 'Complete a frase', answer: 'café da manhã',
        acceptedAnswers: ['café da manhã', 'desjejum']
    };
    const spanish = { type: 'translate_target_es', prompt: 'Traduce', answer: 'desayuno' };
    const target = { type: 'translate_es_target', prompt: 'Traduce al idioma objetivo', answer: 'bom dia' };
    const explicitSpanish = { type: 'fill', prompt: 'Parafrasea', answer: 'desayuno', answerLanguage: 'es' };
    const original = JSON.stringify(portuguese);
    const ptView = loader.adaptExercise(portuguese, 'pt-BR');
    const esView = loader.adaptExercise(spanish, 'pt-BR');
    const targetView = loader.adaptExercise(target, 'pt-BR');
    const explicitEsView = loader.adaptExercise(explicitSpanish, 'pt-BR');
    assert.equal(ptView.targetLocale, 'pt-BR');
    assert.equal(ptView.answerLanguage, 'pt-BR');
    assert.equal(ptView.answerLocale, 'pt-BR');
    assert.equal(Object.isFrozen(ptView), true);
    assert.deepEqual(JSON.parse(JSON.stringify(ptView.acceptedAnswers)), ['café da manhã', 'desjejum']);
    assert.equal(esView.answerLanguage, 'es');
    assert.equal(esView.answerLocale, 'es');
    assert.equal(targetView.answerLanguage, 'pt-BR');
    assert.equal(targetView.answerLocale, 'pt-BR');
    assert.equal(explicitEsView.answerLocale, 'es');
    assert.equal(JSON.stringify(portuguese), original);
});

test('rejects invalid exercise values and unsupported language codes', () => {
    const loader = createLoader();
    assert.equal(loader.adaptExercise(null, 'id'), null);
    assert.equal(loader.adaptExercise([], 'id'), null);
    assert.equal(loader.adaptExercise({ type: 'fill' }, '../id'), null);
});


test('adapts neutral vocabulary fields for SRS without legacy language fields', () => {
    const loader = createLoader();
    const neutral = loader.adaptVocabulary({
        id: 'pt-1', target: 'bom dia', translation: 'buenos días',
        example: 'Bom dia!', exampleTranslation: '¡Buenos días!'
    }, 'pt-BR');
    const legacy = loader.adaptVocabulary({ id: 'old-1', idn: 'selamat pagi', esp: 'buenos días' }, 'pt-BR');
    assert.deepEqual(JSON.parse(JSON.stringify(neutral)), {
        id: 'pt-1', text: 'bom dia', translation: 'buenos días',
        example: 'Bom dia!', exampleTranslation: '¡Buenos días!'
    });
    assert.equal(legacy.text, null);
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


test('identifies an offline failure and recovers after the connection returns', async () => {
    let attempts = 0;
    const window = {
        navigator: { onLine: false },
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
                    if (window.navigator.onLine === false) {
                        script.onerror();
                        return;
                    }
                    window.GUARDI_CURRICULA['pt-BR'] = { A1: { id: 'pt-BR-A1', units: [] } };
                    script.onload();
                }
            }
        }
    };
    const sandbox = { window, Object, Map, Promise, Error, String };
    vm.runInNewContext(loaderSource, sandbox);

    await assert.rejects(
        window.CurriculumLoader.load('pt-BR', 'A1'),
        /No hay conexión a Internet/
    );
    window.navigator.onLine = true;
    const curriculum = await window.CurriculumLoader.load('pt-BR', 'A1');
    assert.equal(curriculum.id, 'pt-BR-A1');
    assert.equal(attempts, 2);
});

test('failed online curriculum loads leave local progress storage untouched', async () => {
    let localStorageReads = 0;
    let localStorageWrites = 0;
    let indexedDbWrites = 0;
    const savedProgress = '{"version":1,"completed":["ptbr_a1_u1"]}';
    const window = {
        navigator: { onLine: false },
        localStorage: {
            getItem() { localStorageReads += 1; return savedProgress; },
            setItem() { localStorageWrites += 1; }
        },
        indexedDB: {
            open() {
                indexedDbWrites += 1;
                throw new Error('Curriculum loading must not open progress storage');
            }
        },
        LanguageManager: {
            getLanguage(code) {
                return code === 'pt-BR' ? { curriculum: { A1: './languages/pt-BR/curriculum-a1.js' } } : null;
            },
            isAvailable(code) { return code === 'pt-BR'; }
        },
        document: {
            createElement() { return {}; },
            head: { appendChild(script) { script.onerror(); } }
        }
    };
    const sandbox = { window, Object, Map, Promise, Error, String };
    vm.runInNewContext(loaderSource, sandbox);

    await assert.rejects(window.CurriculumLoader.load('pt-BR', 'A1'), /No hay conexión a Internet/);
    assert.equal(localStorageReads, 0);
    assert.equal(localStorageWrites, 0);
    assert.equal(indexedDbWrites, 0);
    assert.equal(savedProgress, '{"version":1,"completed":["ptbr_a1_u1"]}');
});
