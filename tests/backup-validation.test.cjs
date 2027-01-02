'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const database = fs.readFileSync(path.join(root, 'db.js'), 'utf8');
const storageActions = fs.readFileSync(path.join(root, 'storage-persistence-actions.js'), 'utf8');

function loadValidator(overrides = {}) {
    const window = {};
    const source = fs.readFileSync(path.join(root, 'backup-validation.js'), 'utf8');
    vm.runInNewContext(source, { window });
    const dependencies = {
        isLanguageAvailable: code => code === 'pt-BR',
        levels: [{ units: [{ vocab: [{ id: 'word-1' }] }] }],
        legacySrsIdAliases: { 'legacy-word': 'word-1' },
        validateStudyActivity: value => value === undefined ? { legacy: true } : { valid: true },
        now: () => new Date('2026-11-22T18:00:00.000Z'),
        nowMs: () => 1795370400000,
        ...overrides
    };
    return {
        validateBackup: parsed => window.BackupValidation.validateBackup(parsed, dependencies)
    };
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
    assert.throws(() => validator.validateBackup({ ...validBackup(), language: 12 }), /curso todavía no está disponible/);
});

test('backup validation rejects wrong versions and unknown top-level fields', () => {
    const validator = loadValidator();
    assert.throws(() => validator.validateBackup({ ...validBackup(), version: 2 }));
    assert.throws(() => validator.validateBackup({ ...validBackup(), injected: true }));
    assert.throws(() => validator.validateBackup({ ...validBackup(), xp: '25' }));
});

test('backup validation rejects duplicate completion IDs and invalid syllabus positions', () => {
    const validator = loadValidator();
    assert.throws(() => validator.validateBackup({ ...validBackup(), completedUnits: ['a1_u1', 'a1_u1'] }));
    assert.throws(() => validator.validateBackup({ ...validBackup(), completedLessons: ['lesson-1', 'lesson-1'] }));
    assert.throws(() => validator.validateBackup({ ...validBackup(), syllabusPos: -1 }));
    assert.throws(() => validator.validateBackup({ ...validBackup(), syllabusPos: 1.5 }));
    assert.throws(() => validator.validateBackup({ ...validBackup(), completedUnits: [''] }));
});

test('backup validation checks the optional export timestamp strictly', () => {
    const validator = loadValidator();
    assert.doesNotThrow(() => validator.validateBackup({ ...validBackup(), exportedAt: '2026-11-22T18:00:00.000Z' }));
    assert.throws(() => validator.validateBackup({ ...validBackup(), exportedAt: 'yesterday' }));
    assert.throws(() => validator.validateBackup({ ...validBackup(), exportedAt: '2026-11-22T18:00:00Z' }));
});

test('SRS restoration keeps known vocabulary and aliases, defaults and valid review fields', () => {
    const validator = loadValidator();
    const backup = {
        ...validBackup(),
        srs: [
            { key: 'unknown-word', val: { attempts: 1 } },
            { key: 'word-1', val: {
                savedForReview: true, interval: 12, repetition: 2, efactor: 2.7,
                nextReview: 1795370400000, attempts: 3, correct: 2, incorrect: 1, lastReviewed: 1795370000000
            } },
            { key: 'legacy-word', val: {} }
        ]
    };
    const result = validator.validateBackup(backup);
    assert.equal(result.srs.length, 2, 'unknown vocabulary keys are ignored');
    assert.equal(result.srs[0].key, 'word-1');
    assert.equal(result.srs[0].val.savedForReview, true);
    assert.equal(result.srs[0].val.interval, 12);
    assert.equal(result.srs[0].val.efactor, 2.7);
    assert.equal(result.srs[1].key, 'legacy-word');
    assert.equal(result.srs[1].val.efactor, 2.5);
    assert.equal(result.srs[1].val.nextReview, 1795370400000);
});

test('SRS restoration rejects duplicate known keys, inconsistent counters and invalid numeric ranges', () => {
    const validator = loadValidator();
    assert.throws(() => validator.validateBackup({
        ...validBackup(), srs: [{ key: 'word-1', val: {} }, { key: 'word-1', val: {} }]
    }));
    assert.throws(() => validator.validateBackup({
        ...validBackup(), srs: [{ key: 'word-1', val: { attempts: 1, correct: 1, incorrect: 1 } }]
    }));
    assert.throws(() => validator.validateBackup({
        ...validBackup(), srs: [{ key: 'word-1', val: { efactor: 1.2 } }]
    }));
    assert.throws(() => validator.validateBackup({
        ...validBackup(), srs: [{ key: 'word-1', val: { savedForReview: 'yes' } }]
    }));
    assert.throws(() => validator.validateBackup({
        ...validBackup(), srs: [{ key: 'word-1', val: { lastReviewed: -1 } }]
    }));
});

test('backup validation rejects non-empty legacy custom lesson collections', () => {
    assert.throws(() => loadValidator().validateBackup({
        ...validBackup(), customUnits: [{ id: 'old-custom-unit' }]
    }), /lecciones personalizadas/);
});

test('backup validation passes a fresh date into study activity validation', () => {
    let receivedDate = null;
    const validator = loadValidator({
        validateStudyActivity: (_value, now) => {
            receivedDate = now;
            return { valid: true };
        }
    });
    const result = validator.validateBackup(validBackup());
    assert.equal(receivedDate.toISOString(), '2026-11-22T18:00:00.000Z');
    assert.deepEqual(result.studyActivity, { valid: true });
});

test('App preserves validateBackup as a compatibility facade over the extracted module', () => {
    assert.match(html, /<script src="\.\/backup-validation\.js"><\/script>/);
    assert.match(html, /validateBackup\(parsed\)\s*\{\s*return window\.BackupValidation\.validateBackup\(parsed, \{/);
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
    assert.match(storageActions, /storage\.persisted\(\)/);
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
    assert.match(html, /setActiveLanguage: language => LanguageManager\.setActiveLanguage\(language, \{ persist: false \}\)/,
        'backup import must synchronize in-memory language state without a second IndexedDB write');
    const importActions = fs.readFileSync(path.join(root, 'backup-import-actions.js'), 'utf8');
    assert.match(importActions, /await input\.setActiveLanguage\(backup\.language\)/,
        'language state is synchronized after the database transaction commits');
});
