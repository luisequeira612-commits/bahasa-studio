'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const database = fs.readFileSync(path.join(root, 'db.js'), 'utf8');

function loadValidator() {
    const match = html.match(/validateBackup\(parsed\) \{([\s\S]*?)\n\s{12}\},\n\s{12}importProgress\(e\)/);
    assert.ok(match, 'App.validateBackup must be present');
    const source = `({ validateBackup(parsed) {${match[1]}\n} })`;
    const context = {
        CourseData: { levels: [] },
        LanguageManager: { isAvailable(code) { return code === 'pt-BR'; } },
        LEGACY_SRS_ID_ALIASES: {},
        SYLLABUS: [],
        StudyActivity: { validateBackup(value) { return value === undefined ? { legacy: true } : { valid: true }; } },
        Date, Number, Set, Map, JSON, Array, Object, String, RegExp, Math
    };
    return vm.runInNewContext(source, context);
}

const validBackup = () => ({
    version: 3, language: 'pt-BR', xp: 25, completedUnits: ['pt_a1_u1'], completedLessons: [],
    customUnits: [], syllabusPos: 0, srs: []
});

test('retired Indonesian v3 backups without a language field are rejected explicitly', () => {
    assert.throws(() => loadValidator().validateBackup({
        version: 3, xp: 25, completedUnits: [], completedLessons: [], customUnits: [], syllabusPos: 0, srs: []
    }), /curso de indonesio fue retirado/);
});

test('v3 backups for retained languages remain valid; retired or unsupported languages are rejected', () => {
    const validator = loadValidator();
    assert.equal(validator.validateBackup(validBackup()).language, 'pt-BR');
    assert.throws(() => validator.validateBackup({ ...validBackup(), language: 'id' }), /curso de indonesio fue retirado/);
    assert.throws(() => validator.validateBackup({ ...validBackup(), language: 'xx' }), /curso todavía no está disponible/);
});

test('backup validation rejects wrong versions and unknown top-level fields', () => {
    const validator = loadValidator();
    assert.throws(() => validator.validateBackup({ ...validBackup(), version: 2 }));
    assert.throws(() => validator.validateBackup({ ...validBackup(), injected: true }));
});

test('backup validation rejects duplicate completion IDs and invalid syllabus positions', () => {
    const validator = loadValidator();
    assert.throws(() => validator.validateBackup({ ...validBackup(), completedUnits: ['a1_u1', 'a1_u1'] }));
    assert.throws(() => validator.validateBackup({ ...validBackup(), completedLessons: ['lesson-1', 'lesson-1'] }));
    assert.throws(() => validator.validateBackup({ ...validBackup(), syllabusPos: -1 }));
    assert.throws(() => validator.validateBackup({ ...validBackup(), syllabusPos: 1.5 }));
});

test('backup validation checks the optional export timestamp strictly', () => {
    const validator = loadValidator();
    assert.doesNotThrow(() => validator.validateBackup({ ...validBackup(), exportedAt: '2026-11-22T18:00:00.000Z' }));
    assert.throws(() => validator.validateBackup({ ...validBackup(), exportedAt: 'yesterday' }));
});

test('social metadata uses the deployed icon and keeps the app UI language Spanish', () => {
    assert.match(html, /<html lang="es">/);
    assert.match(html, /property="og:type" content="website"/);
    assert.match(html, /property="og:image" content="https:\/\/luisequeira612-commits\.github\.io\/bahasa-studio\/icon-512-any\.png"/);
    assert.match(html, /name="twitter:card" content="summary"/);
    assert.match(html, /name="twitter:image" content="https:\/\/luisequeira612-commits\.github\.io\/bahasa-studio\/icon-512-any\.png"/);
});

test('storage persistence request and accessible status are already wired into startup and settings', () => {
    assert.match(html, /await navigator\.storage\.persist\(\)/);
    assert.match(html, /navigator\.storage\.persisted\(\)/);
    assert.match(html, /id="storagePersistenceStatus" role="status" aria-live="polite"/);
    assert.match(html, /reduce el riesgo de que el navegador elimine los datos/);
});

test('backup replacement remains a single IndexedDB v1 transaction', () => {
    assert.match(database, /version:\s*1/);
    assert.match(database, /transaction\(\['srs', 'settings'\], 'readwrite'\)/);
    assert.match(database, /srsStore\.openCursor\(\)/);
    assert.match(database, /this\.scopedKey\('srs', item\.key, language\)/);
    assert.match(database, /ProgressNamespace\.filterRecords\(store, records, this\.activeLanguage\)/);
    assert.match(html, /LanguageManager\.init\(/);
    assert.match(database, /tx\.oncomplete/);
    assert.match(html, /await LanguageManager\.setActiveLanguage\(backup\.language, \{ persist: false \}\)/,
        'after the backup transaction commits, synchronize in-memory language state without a second IndexedDB write');
});
