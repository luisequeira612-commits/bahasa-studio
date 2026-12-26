'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const languageManagerSource = fs.readFileSync(path.join(__dirname, '..', 'language-manager.js'), 'utf8');
const source = fs.readFileSync(path.join(__dirname, '..', 'progress-namespace.js'), 'utf8');
const sandbox = { window: {}, Object, Set, String, Error, Array };
vm.runInNewContext(languageManagerSource, sandbox);
vm.runInNewContext(source, sandbox);
const Namespace = sandbox.window.ProgressNamespace;

test('progress namespace derives supported codes from the retained language catalog', () => {
    const catalogCodes = sandbox.window.LanguageManager.list().map(({ code }) => code);
    assert.equal(Namespace.supportedLanguages.join(','), catalogCodes.join(','));
    assert.equal(Namespace.supportedLanguages.includes('id'), false);
    assert.equal(Object.isFrozen(Namespace.supportedLanguages), true);
});

test('a newly catalogued code is accepted without editing a second language list', () => {
    const customSandbox = {
        window: { LanguageManager: { list: () => [{ code: 'xx' }] } },
        Object, Set, String, Error, Array
    };
    vm.runInNewContext(source, customSandbox);
    const customNamespace = customSandbox.window.ProgressNamespace;
    assert.equal(customNamespace.storageKey('progress', 'unit_1', 'xx'), 'xx::unit_1');
    assert.equal(customNamespace.belongsToLanguage('progress', 'xx::unit_1', 'xx'), true);
    assert.throws(() => customNamespace.storageKey('progress', 'unit_1', 'yy'), /no soportado/);
});

test('all retained course progress keys are namespaced; retired unprefixed records are isolated', () => {
    assert.equal(Namespace.storageKey('srs', 'vocab_1', 'pt-BR'), 'pt-BR::vocab_1');
    assert.equal(Namespace.storageKey('progress', 'unit_1', 'en'), 'en::unit_1');
    assert.equal(Namespace.belongsToLanguage('srs', 'vocab_1', 'pt-BR'), false);
    assert.equal(Namespace.belongsToLanguage('srs', 'pt-BR::vocab_1', 'pt-BR'), true);
});

test('course settings are namespaced while device-wide preferences remain shared', () => {
    assert.equal(Namespace.storageKey('settings', 'userXp', 'pt-BR'), 'pt-BR::userXp');
    assert.equal(Namespace.storageKey('settings', 'completedUnits', 'en'), 'en::completedUnits');
    assert.equal(Namespace.storageKey('settings', 'audioPlaybackRate', 'pt-BR'), 'audioPlaybackRate');
    assert.equal(Namespace.storageKey('settings', 'activeLanguage', 'pt-BR'), 'activeLanguage');
});

test('reads only the active retained language SRS entries and exposes original logical IDs', () => {
    const schedules = {
        pt: { attempts: 4, correct: 3, incorrect: 1, interval: 3, repetition: 1, efactor: 2.1, nextReview: 1700100000000, lastReviewed: 1700000000000 },
        en: { attempts: 7, correct: 4, incorrect: 3, interval: 1, repetition: 0, efactor: 1.8, nextReview: 1700200000000, lastReviewed: 1700100000000 }
    };
    const records = [
        { key: 'vocab_legacy_indonesian', val: { attempts: 2 } },
        { key: 'pt-BR::vocab_1', val: schedules.pt },
        { key: 'en::vocab_1', val: schedules.en }
    ];
    const pt = Namespace.filterRecords('srs', records, 'pt-BR');
    const en = Namespace.filterRecords('srs', records, 'en');
    assert.equal(pt.length, 1);
    assert.equal(en.length, 1);
    assert.equal(pt[0].key, 'vocab_1');
    assert.deepEqual(pt[0].val, schedules.pt);
    assert.deepEqual(en[0].val, schedules.en);
    assert.notEqual(pt[0].val.nextReview, en[0].val.nextReview);
    assert.notEqual(pt[0].val.efactor, en[0].val.efactor);
});

test('uses Portuguese as the default namespace and rejects retired or unknown codes', () => {
    assert.equal(Namespace.storageKey('srs', 'vocab_1'), 'pt-BR::vocab_1');
    assert.throws(() => Namespace.storageKey('srs', 'vocab_1', 'id'), /no soportado/);
    assert.throws(() => Namespace.storageKey('srs', 'vocab_1', '../id'), /no soportado/);
    assert.throws(() => Namespace.filterRecords('srs', [], 'xx'), /no soportado/);
});


test('progress filtering ignores malformed and unscoped records without mutating source data', () => {
    const records = [
        null,
        undefined,
        {},
        { key: null, val: { attempts: 9 } },
        { key: 'legacy_vocab', val: { attempts: 8 } },
        { key: 'pt-BR::valid_vocab', val: { attempts: 2 } },
        { key: 'en::other_vocab', val: { attempts: 4 } }
    ];
    const original = records.slice();
    const filtered = Namespace.filterRecords('srs', records, 'pt-BR');

    assert.equal(filtered.length, 1);
    assert.equal(filtered[0].key, 'valid_vocab');
    assert.equal(filtered[0].id, 'valid_vocab');
    assert.equal(filtered[0].wordId, 'valid_vocab');
    assert.deepEqual(records, original);
    assert.equal(records[5].key, 'pt-BR::valid_vocab');
});

test('non-progress stores return a shallow copy and malformed collections become empty', () => {
    const records = [{ key: 'shared-setting', val: true }];
    const copied = Namespace.filterRecords('settings', records, 'pt-BR');

    assert.deepEqual(copied, records);
    assert.notEqual(copied, records);
    assert.equal(Namespace.filterRecords('settings', null, 'pt-BR').length, 0);
    assert.equal(Namespace.filterRecords('progress', null, 'pt-BR').length, 0);
});
