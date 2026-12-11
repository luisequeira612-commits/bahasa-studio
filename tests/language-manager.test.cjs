'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const source = fs.readFileSync(path.join(__dirname, '..', 'language-manager.js'), 'utf8');
function createManager(initial = {}) {
    const values = new Map(Object.entries(initial));
    const document = { documentElement: { lang: 'es' } };
    const localStorage = {
        getItem(key) { return values.has(key) ? values.get(key) : null; },
        setItem(key, value) { values.set(key, String(value)); }
    };
    const sandbox = { window: { document, localStorage }, Object, Set, String, Error, Promise };
    vm.runInNewContext(source, sandbox);
    return { api: sandbox.window.LanguageManager, values, document };
}

test('registers the ten approved languages with explicit locale, voice candidate and audio path', () => {
    const { api } = createManager();
    assert.equal(api.list().length, 10);
    for (const code of ['pt-BR', 'en', 'it', 'fr', 'de', 'nl', 'ru', 'ja', 'ko', 'id']) {
        assert.equal(api.isSupported(code), true);
        assert.ok(api.getLanguage(code).locale);
        assert.ok(api.getLanguage(code).flag);
        assert.ok(api.getLanguage(code).piperVoice);
        assert.ok(api.getLanguage(code).audioPath.startsWith('./audio/'));
    }
});

test('Italian and French are selectable with bundled recorded audio', async () => {
    const { api } = createManager();
    assert.equal(api.isAvailable('it'), true);
    assert.equal(api.isAvailable('fr'), true);
    assert.equal(api.getLanguage('it').audioPolicy, 'recorded');
    assert.equal(api.getLanguage('it').audioMode, 'recorded');
    assert.equal(api.getLanguage('fr').audioPolicy, 'recorded');
    assert.equal(api.getLanguage('fr').audioMode, 'recorded');
    await api.setActiveLanguage('it');
    assert.equal(api.getActiveLanguage(), 'it');
    await api.setActiveLanguage('fr');
    assert.equal(api.getActiveLanguage(), 'fr');
});

test('Indonesian is retained only as a legacy code while Brazilian Portuguese is the default', async () => {
    const { api } = createManager();
    assert.equal(await api.init(), 'pt-BR');
    assert.equal(api.isSupported('id'), true);
    assert.equal(api.isAvailable('id'), false);
    await assert.rejects(api.setActiveLanguage('id'), /Este curso todavía no está disponible/);
    assert.deepEqual(Array.from(api.getLanguage('id').initialLevels), ['A1', 'A2']);
    assert.equal(api.getLanguage('pt-BR').initialLevels, undefined);
    assert.equal(api.isAvailable('pt-BR'), true);
    await api.setActiveLanguage('pt-BR');
    assert.equal(api.getActiveLanguage(), 'pt-BR');
    await assert.rejects(api.setActiveLanguage('xx'), /Código de idioma no soportado/);
});

test('initialization restores a supported study language while keeping the Spanish application language', async () => {
    const { api, values, document } = createManager({ guardi_active_language: 'pt-BR' });
    const writes = [];
    const selected = await api.init({
        read: async () => 'pt-BR',
        write: async code => writes.push(code),
        onChange: () => {}
    });
    assert.equal(selected, 'pt-BR');
    assert.equal(document.documentElement.lang, 'es');
    assert.equal(api.getLocale('id'), 'id-ID');
    assert.equal(api.getLocale('pt-BR'), 'pt-BR');
    assert.equal(api.getLocale('../id'), null);
    assert.equal(values.get('guardi_active_language'), 'pt-BR');
    assert.deepEqual(writes, []);
});

test('restored language can be applied without a redundant persistence write', async () => {
    const { api } = createManager();
    const writes = [];
    const changes = [];
    await api.init({ read: async () => 'id', write: async code => writes.push(code), onChange: code => changes.push(code) });
    await api.setActiveLanguage('pt-BR');
    assert.deepEqual(writes, ['pt-BR'], 'normal language selection must remain persistent by default');
    writes.length = 0;
    changes.length = 0;
    await api.setActiveLanguage('pt-BR', { persist: false });
    assert.deepEqual(writes, [], 'the backup transaction already persisted the active language');
    assert.deepEqual(changes, ['pt-BR']);
    assert.equal(api.getActiveLanguage(), 'pt-BR');
});

test('unknown and retired stored values fall back safely to Brazilian Portuguese', async () => {
    const { api, document } = createManager({ guardi_active_language: '../unknown' });
    assert.equal(await api.init({ read: async () => null, write: async () => {}, onChange: () => {} }), 'pt-BR');
    assert.equal(await api.init({ read: async () => 'id', write: async () => {}, onChange: () => {} }), 'pt-BR');
    assert.equal(document.documentElement.lang, 'es');
});


test('published English en-US can be restored and selected from local storage', async () => {
    const { api, document, values } = createManager({ guardi_active_language: 'en' });
    assert.equal(api.isAvailable('en'), true);
    assert.equal(api.getLocale('en'), 'en-US');
    assert.equal(await api.init({ read: async () => null, write: async () => {}, onChange: () => {} }), 'en');
    assert.equal(document.documentElement.lang, 'es');
    assert.equal(values.get('guardi_active_language'), 'en');
    await api.setActiveLanguage('en');
    assert.equal(api.getActiveLanguage(), 'en');
});


test('main learning screen exposes the catalog in an accessible language sheet', () => {
    const indexSource = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    const routeViewSource = fs.readFileSync(path.join(__dirname, '..', 'course-route-view.js'), 'utf8');
    const languageSheetSource = fs.readFileSync(path.join(__dirname, '..', 'study-language-sheet.js'), 'utf8');
    assert.doesNotMatch(indexSource, /id="studyLanguageSelect"/,
        'the oversized select must be removed');
    assert.match(indexSource, /id="studyLanguageTrigger"/);
    assert.match(indexSource, /id="studyLanguageFlag"/);
    assert.match(indexSource, /aria-controls="studyLanguageSheetOverlay"/);
    const routeStart = indexSource.indexOf('<main id="view-route"');
    const routeEnd = indexSource.indexOf('</main>', routeStart);
    const profileStart = indexSource.indexOf('<main id="view-profile"');
    const profileEnd = indexSource.indexOf('</main>', profileStart);
    const route = indexSource.slice(routeStart, routeEnd);
    assert.ok(routeStart >= 0 && route.includes('id="studyLanguageSheetOverlay"'),
        'the language sheet belongs to the learning view');
    assert.match(route, /role="dialog"/);
    assert.match(route, /aria-modal="true"/);
    assert.ok(profileStart >= 0 && !indexSource.slice(profileStart, profileEnd).includes('studyLanguageTrigger'),
        'profile should not contain the primary language selector');
    assert.match(indexSource, /window\.renderStudyLanguageSheetView\(\{/);
    assert.match(indexSource, /onSelect: code => this\.setStudyLanguage\(code\)/);
    assert.match(indexSource, /this\.getLearningLevelProgress\(level\)/);
    assert.match(indexSource, /study-language-sheet\.js/);
    assert.match(languageSheetSource, /const available = languages\.filter\(language => language\.available\)/);
    assert.match(languageSheetSource, /const upcoming = languages\.filter\(language => !language\.available\)/);
    assert.match(languageSheetSource, /availableSection\.hidden = available\.length < 2/);
    assert.match(languageSheetSource, /row\.setAttribute\('aria-disabled', 'true'\)/);
    assert.match(languageSheetSource, /soon\.textContent = 'Pronto'/);
    assert.match(indexSource, /async setStudyLanguage\(code\)/);
    assert.match(indexSource, /await LanguageManager\.setActiveLanguage\(code\)/);
    assert.match(indexSource, /window\.location\.reload\(\)/);
    assert.match(indexSource, /this\.getLearningLevelProgress\(level\)/);
    assert.match(routeViewSource, /levelProgressPercent\) levelProgressPercent\.textContent = levelPercent \+ '%'/);
});


test('learning level selector delegates DOM rendering to its isolated module', () => {
    const indexSource = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    const moduleSource = fs.readFileSync(path.join(__dirname, '..', 'learning-level-sheet.js'), 'utf8');
    assert.match(indexSource, /window\.renderLearningLevelSheetView\(\{/);
    assert.match(indexSource, /this\.getLearningLevelProgress\(level\)/);
    assert.match(indexSource, /disabled: \(level\.id === 'A2' && !A2_RELEASE_ENABLED\) \|\| this\.learningLevelLoads\.has\(level\.id\)/);
    assert.match(indexSource, /onSelect: levelId => this\.selectLearningLevel\(levelId\)/);
    assert.match(indexSource, /learning-level-sheet\.js/);
    assert.match(moduleSource, /learning-level-sheet-row/);
    assert.match(moduleSource, /aria-current/);
});


test('validates explicit initial curriculum levels as a unique subset of registered levels', () => {
    const { api } = createManager();
    const config = api.getLanguage('id');
    assert.equal(api.validateLanguageConfig(config).valid, true);
    assert.equal(api.validateLanguageConfig({ ...config, initialLevels: ['A1', 'B1'] }).valid, false);
    assert.equal(api.validateLanguageConfig({ ...config, initialLevels: ['A1', 'A1'] }).valid, false);
    assert.equal(api.validateLanguageConfig({ ...config, initialLevels: ['A1'] }).valid, false);
    assert.equal(api.validateLanguageConfig({ ...config, initialLevels: [] }).valid, false);
});
