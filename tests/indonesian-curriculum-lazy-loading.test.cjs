'use strict';

const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const root = path.resolve(__dirname, '..');
const managerSource = fs.readFileSync(path.join(root, 'language-manager.js'), 'utf8');
const loaderSource = fs.readFileSync(path.join(root, 'curriculum-loader.js'), 'utf8');

function createRuntime() {
    const requestedScripts = [];
    const window = {
        localStorage: { getItem() { return 'id'; }, setItem() {} },
        document: { documentElement: { lang: 'es' } }
    };
    const sandbox = { window, Object, Map, Promise, Error, String, Array, Number, Set, RegExp, Math };
    const appendChild = script => {
        requestedScripts.push(script.src);
        try {
            const filePath = path.join(root, script.src.replace(/^\.\//, ''));
            vm.runInNewContext(fs.readFileSync(filePath, 'utf8'), sandbox, { filename: script.src });
            if (typeof script.onload === 'function') script.onload();
        } catch (error) {
            if (typeof script.onerror === 'function') script.onerror(error);
            else throw error;
        }
    };
    window.document.createElement = () => ({});
    window.document.head = { appendChild };
    window.document.body = { appendChild };
    vm.runInNewContext(managerSource, sandbox, { filename: 'language-manager.js' });
    vm.runInNewContext(loaderSource, sandbox, { filename: 'curriculum-loader.js' });
    return { window, loader: window.CurriculumLoader, requestedScripts };
}

function readManifest(level) {
    const file = path.join(root, 'languages', 'id', 'curriculum', level.toLowerCase(), 'index.js');
    const sandbox = { window: {} };
    vm.runInNewContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: file });
    return sandbox.window.GUARDI_CURRICULUM_MANIFESTS.id[level];
}

test('Indonesian B1/B2 lightweight indexes preserve the full 50/60-unit route without loading lesson blocks', async () => {
    const { window, loader, requestedScripts } = createRuntime();
    const b1 = await loader.loadIndex('id', 'B1');
    const b2 = await loader.loadIndex('id', 'B2');

    assert.equal(b1.units.length, 50);
    assert.equal(b2.units.length, 60);
    assert.equal(b1.units[0].id, 'b1_u1');
    assert.equal(b1.units[49].id, 'b1_u50');
    assert.equal(b2.units[0].id, 'b2_u1');
    assert.equal(b2.units[59].id, 'b2_u60');
    assert.equal(b1.units[0].lessons.length, 5);
    assert.equal(b2.units[59].lessons.length, 5);
    assert.equal(b1.units[0].metadataOnly, true);
    assert.ok(b1.units[0].vocab.length > 0);
    assert.equal(window.GUARDI_CURRICULA, undefined);
    assert.ok(requestedScripts.includes('./languages/id/curriculum/b1/index.js'));
    assert.ok(requestedScripts.includes('./languages/id/curriculum/b2/index.js'));
    assert.equal(requestedScripts.some(file => /languages\/id\/curriculum\/(?:b1|b2)\/units-/.test(file)), false);
});

test('Indonesian B1/B2 external blocks preserve the original curriculum payload hashes and counts', async () => {
    const { loader, requestedScripts } = createRuntime();
    const b1 = await loader.load('id', 'B1');
    const b2 = await loader.load('id', 'B2');
    const b1Manifest = readManifest('B1');
    const b2Manifest = readManifest('B2');

    const hash = curriculum => crypto.createHash('sha256').update(JSON.stringify(curriculum.units)).digest('hex');
    const stats = curriculum => ({
        units: curriculum.units.length,
        lessons: curriculum.units.reduce((sum, unit) => sum + (unit.lessons || []).length, 0),
        vocabulary: curriculum.units.reduce((sum, unit) => sum + (unit.vocab || []).length, 0),
        exercises: curriculum.units.reduce((sum, unit) => sum + (unit.exercises || []).length +
            (unit.lessons || []).reduce((lessonSum, lesson) => lessonSum + (lesson.exercises || []).length, 0), 0)
    });

    assert.equal(hash(b1), b1Manifest.dataHash);
    assert.equal(hash(b2), b2Manifest.dataHash);
    assert.deepEqual(stats(b1), { units: 50, lessons: 250, vocabulary: 241, exercises: 1022 });
    assert.deepEqual(stats(b2), { units: 60, lessons: 300, vocabulary: 74, exercises: 990 });
    assert.ok(requestedScripts.some(file => file.endsWith('/b1/units-01-03.js')));
    assert.ok(requestedScripts.some(file => file.endsWith('/b2/units-58-60.js')));
    assert.equal(b1.units.some(unit => Number.isInteger(unit.unitNumber)), false, 'legacy unit objects remain unchanged');
});

test('Indonesian manifests reject an incomplete lightweight unit index', () => {
    const { loader } = createRuntime();
    const manifest = readManifest('B1');
    const invalid = { ...manifest, unitIndex: manifest.unitIndex.slice(1) };
    assert.equal(loader.validateManifest(invalid).valid, false);
    assert.ok(loader.validateManifest(invalid).errors.includes('unitIndex_incomplete'));
});

test('compact tap-translation index preserves unique Spanish-to-Indonesian phrase pairs', () => {
    const file = path.join(root, 'languages', 'id', 'tap-translation-index.js');
    const sandbox = { window: {} };
    vm.runInNewContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: file });
    const pairs = sandbox.window.GUARDI_TAP_TRANSLATION_INDEX;
    assert.equal(pairs.length, 374);
    assert.equal(new Set(pairs.map(pair => pair.source + '\u0000' + pair.target)).size, pairs.length);
    assert.ok(pairs.some(pair => pair.source && pair.target));
});

test('Indonesian B1/B2 blocks are excluded from app-shell precache while lightweight indexes remain offline assets', () => {
    const sw = fs.readFileSync(path.join(root, 'service-worker.js'), 'utf8');
    assert.match(sw, /bahasa-studio-v3\.8\.178/);
    assert.match(sw, /languages\/id\/curriculum\/b1\/index\.js/);
    assert.match(sw, /languages\/id\/curriculum\/b2\/index\.js/);
    assert.match(sw, /languages\/id\/tap-translation-index\.js/);
    assert.doesNotMatch(sw, /languages\/id\/curriculum\/b[12]\/units-/);
});

test('index.html no longer embeds the full Indonesian B1/B2 lesson and exercise banks', () => {
    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    assert.ok(html.length < 350000, 'inline HTML remains below 350 KB');
    assert.doesNotMatch(html, /id:\s*['"]b1_u1['"]/);
    assert.doesNotMatch(html, /id:\s*['"]b2_u1['"]/);
    assert.match(html, /totalUnits:\s*50/);
    assert.match(html, /totalUnits:\s*60/);
    assert.match(html, /async ensureCurriculumLoaded\(levelId\)/);
    assert.match(html, /await App\.ensureCurriculumLoaded\(found\.level\.id\)/);
});
