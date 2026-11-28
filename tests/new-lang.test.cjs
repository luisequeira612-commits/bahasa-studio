'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const { afterEach, test } = require('node:test');

const generator = import('../scripts/new-lang.mjs');
const temporaryRoots = [];

function createLanguagesRoot() {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'bahasa-new-lang-'));
    temporaryRoots.push(root);
    return root;
}

afterEach(() => {
    for (const root of temporaryRoots.splice(0)) {
        fs.rmSync(root, { recursive: true, force: true });
    }
});

test('creates a draft scaffold for all four CEFR levels without publishing units', async () => {
    const { createLanguageScaffold, LEVELS } = await generator;
    const languagesRoot = createLanguagesRoot();
    const result = createLanguageScaffold('ru', { languagesRoot });

    assert.equal(result.files.length, 8);
    assert.deepEqual(Array.from(LEVELS), ['A1', 'A2', 'B1', 'B2']);

    for (const level of LEVELS) {
        const directory = path.join(languagesRoot, 'ru', 'curriculum', level.toLowerCase());
        const indexPath = path.join(directory, 'index.js');
        const blockPath = path.join(directory, 'units-01.js');
        assert.equal(fs.existsSync(indexPath), true);
        assert.equal(fs.existsSync(blockPath), true);

        const context = { window: {}, Object };
        vm.runInNewContext(fs.readFileSync(indexPath, 'utf8'), context);
        vm.runInNewContext(fs.readFileSync(blockPath, 'utf8'), context);
        const manifest = context.window.GUARDI_CURRICULUM_MANIFESTS.ru[level];
        assert.equal(manifest.draft, true);
        assert.equal(manifest.totalUnits, 0);
        assert.deepEqual(Array.from(manifest.publishedUnits), []);
        assert.deepEqual(Array.from(manifest.blocks[0].units), []);
        assert.deepEqual(Array.from(context.window.GUARDI_CURRICULUM_BLOCKS.ru[level].draft.units), []);
    }
});

test('rejects language codes that are not registered', async () => {
    const { createLanguageScaffold } = await generator;
    const languagesRoot = createLanguagesRoot();
    assert.throws(
        () => createLanguageScaffold('zz', { languagesRoot }),
        /no está registrado/
    );
    assert.deepEqual(fs.readdirSync(languagesRoot), []);
});

test('rejects available courses and courses with existing curriculum routes', async () => {
    const { createLanguageScaffold } = await generator;
    const languagesRoot = createLanguagesRoot();
    assert.throws(
        () => createLanguageScaffold('pt-BR', { languagesRoot }),
        /todavía no estén disponibles/
    );
    assert.deepEqual(fs.readdirSync(languagesRoot), []);
});

test('refuses to overwrite an existing language directory', async () => {
    const { createLanguageScaffold } = await generator;
    const languagesRoot = createLanguagesRoot();
    const existing = path.join(languagesRoot, 'ru');
    fs.mkdirSync(existing);
    fs.writeFileSync(path.join(existing, 'keep.txt'), 'preserve');

    assert.throws(
        () => createLanguageScaffold('ru', { languagesRoot }),
        /La carpeta ya existe/
    );
    assert.equal(fs.readFileSync(path.join(existing, 'keep.txt'), 'utf8'), 'preserve');
});

test('rejects malformed arguments before touching the filesystem', async () => {
    const { createLanguageScaffold } = await generator;
    const languagesRoot = createLanguagesRoot();
    assert.throws(
        () => createLanguageScaffold('../ru', { languagesRoot }),
        /código de idioma válido/
    );
    assert.deepEqual(fs.readdirSync(languagesRoot), []);
});
