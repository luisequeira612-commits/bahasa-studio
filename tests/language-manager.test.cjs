'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const source = fs.readFileSync(path.join(__dirname, '..', 'language-manager.js'), 'utf8');
const validationSource = fs.readFileSync(path.join(__dirname, '..', 'language-validation.js'), 'utf8');
function createManager(initial = {}) {
    const values = new Map(Object.entries(initial));
    const document = { documentElement: { lang: 'es' } };
    const localStorage = {
        getItem(key) { return values.has(key) ? values.get(key) : null; },
        setItem(key, value) { values.set(key, String(value)); }
    };
    const sandbox = { window: { document, localStorage }, Object, Set, String, Error, Promise };
    vm.runInNewContext(validationSource, sandbox);
    vm.runInNewContext(source, sandbox);
    return { api: sandbox.window.LanguageManager, values, document };
}

test('registers the nine retained languages and no longer exposes Indonesian', () => {
    const { api } = createManager();
    assert.equal(api.list().length, 9);
    for (const code of ['pt-BR', 'en', 'it', 'fr', 'de', 'nl', 'ru', 'ja', 'ko']) {
        assert.equal(api.isSupported(code), true);
        assert.ok(api.getLanguage(code).locale);
        assert.ok(api.getLanguage(code).flag);
        assert.ok(api.getLanguage(code).piperVoice);
        assert.ok(api.getLanguage(code).audioPath.startsWith('./audio/'));
    }
    assert.equal(api.isSupported('id'), false);
    assert.equal(api.isAvailable('id'), false);
    assert.equal(api.getLanguage('id'), null);
    assert.equal(api.getLocale('id'), null);
});

test('Portuguese, Italian, French and German remain selectable', async () => {
    const { api } = createManager();
    for (const code of ['pt-BR', 'it', 'fr', 'de']) assert.equal(api.isAvailable(code), true);
    for (const code of ['pt-BR', 'it', 'fr', 'de']) {
        await api.setActiveLanguage(code);
        assert.equal(api.getActiveLanguage(), code);
    }
});

test('initialization defaults to Portuguese and migrates a retired Indonesian selection', async () => {
    const { api, values, document } = createManager({ guardi_active_language: 'id' });
    const writes = [];
    const selected = await api.init({
        read: async () => 'id',
        write: async code => writes.push(code),
        onChange: () => {}
    });
    assert.equal(selected, 'pt-BR');
    assert.equal(api.getActiveLanguage(), 'pt-BR');
    assert.equal(document.documentElement.lang, 'es');
    assert.equal(values.get('guardi_active_language'), 'pt-BR');
    assert.deepEqual(writes, ['pt-BR']);
});

test('restores a retained language and keeps the Spanish application language', async () => {
    const { api, values, document } = createManager({ guardi_active_language: 'en' });
    const selected = await api.init({ read: async () => 'en', write: async () => {}, onChange: () => {} });
    assert.equal(selected, 'en');
    assert.equal(document.documentElement.lang, 'es');
    assert.equal(values.get('guardi_active_language'), 'en');
    assert.equal(api.getLocale('en'), 'en-US');
});

test('restores the selected course after a simulated page reload', async () => {
    const firstPage = createManager();
    let databaseLanguage = null;
    await firstPage.api.init({
        read: async () => databaseLanguage,
        write: async code => { databaseLanguage = code; },
        onChange: () => {}
    });

    await firstPage.api.setActiveLanguage('it');
    assert.equal(databaseLanguage, 'it');
    assert.equal(firstPage.values.get('guardi_active_language'), 'it');

    // A new manager instance represents the application after window.location.reload().
    const reloadedPage = createManager({
        guardi_active_language: firstPage.values.get('guardi_active_language')
    });
    const restored = await reloadedPage.api.init({
        read: async () => databaseLanguage,
        write: async code => { databaseLanguage = code; },
        onChange: () => {}
    });

    assert.equal(restored, 'it');
    assert.equal(reloadedPage.api.getActiveLanguage(), 'it');
    assert.equal(reloadedPage.api.getLocale('it'), 'it-IT');
    assert.equal(reloadedPage.api.getLanguage('it').curriculum.A1, './languages/it/curriculum/a1/index.js');
    assert.equal(reloadedPage.document.documentElement.lang, 'es');
});

test('unknown stored values fall back safely to Portuguese', async () => {
    const { api, document } = createManager({ guardi_active_language: '../unknown' });
    assert.equal(await api.init({ read: async () => null, write: async () => {}, onChange: () => {} }), 'pt-BR');
    assert.equal(document.documentElement.lang, 'es');
});

test('retired and unknown codes cannot be selected', async () => {
    const { api } = createManager();
    await assert.rejects(api.setActiveLanguage('id'), /Código de idioma no soportado/);
    await assert.rejects(api.setActiveLanguage('xx'), /Código de idioma no soportado/);
});

test('main learning screen exposes the accessible language sheet', () => {
    const indexSource = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    const routeViewSource = fs.readFileSync(path.join(__dirname, '..', 'course-route-view.js'), 'utf8');
    const languageSheetSource = fs.readFileSync(path.join(__dirname, '..', 'study-language-sheet.js'), 'utf8');
    const languageActionsSource = fs.readFileSync(path.join(__dirname, '..', 'src', 'study-language-sheet-actions.ts'), 'utf8');
    const languageActionsSource = fs.readFileSync(path.join(__dirname, '..', 'src', 'study-language-sheet-actions.ts'), 'utf8');
    assert.match(indexSource, /id="studyLanguageTrigger"/);
    assert.match(indexSource, /id="studyLanguageFlag"/);
    assert.match(indexSource, /aria-controls="studyLanguageSheetOverlay"/);
    assert.match(indexSource, /window\.renderStudyLanguageSheetView\(\{/);
    assert.match(indexSource, /onSelect: code => this\.setStudyLanguage\(code\)/);
    assert.match(indexSource, /study-language-sheet\.js/);
    assert.match(languageSheetSource, /const validLanguages = languages\.filter\(\(?language\)? => (?:Boolean\()?language && typeof language === 'object'/);
    assert.match(languageSheetSource, /const available = validLanguages\.filter\(language => language\.available\)/);
    assert.match(languageSheetSource, /const upcoming = validLanguages\.filter\(language => !language\.available\)/);
    assert.match(indexSource, /async setStudyLanguage\(code\)/);
    assert.match(indexSource, /await LanguageManager\.setActiveLanguage\(code\)/);
    assert.match(indexSource, /window\.location\.reload\(\)/);
    assert.match(routeViewSource, /levelProgressPercent\)\s+levelProgressPercent\.textContent = levelPercent \+ '%'/);
});
