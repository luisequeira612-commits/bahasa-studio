'use strict';

const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const source = fs.readFileSync(path.join(__dirname, '..', 'audio-text-hash.js'), 'utf8');

function loadHash() {
    const context = { TextEncoder, Uint8Array, DataView };
    vm.runInNewContext(source, context);
    return context.AudioTextHash;
}

function expectedHash(value) {
    const normalized = String(value ?? '').trim().replace(/\s+/g, ' ').toLowerCase();
    if (!normalized) return null;
    return crypto.createHash('sha1').update(normalized, 'utf8').digest('hex').slice(0, 12);
}

test('normaliza espacios y mayúsculas antes de calcular el identificador', () => {
    const hash = loadHash();
    assert.equal(hash.hashText('  Halo   Dunia  '), expectedHash('halo dunia'));
    assert.equal(hash.hashText('HALO DUNIA'), hash.hashText(' halo  dunia '));
});

test('mantiene el hash SHA-1 truncado para texto Unicode', () => {
    const hash = loadHash();
    for (const value of ['olá', 'Guten Morgen', 'こんにちは', 'ação e coração', '😀']) {
        assert.equal(hash.hashText(value), expectedHash(value), value);
    }
});

test('devuelve null para texto vacío o compuesto solo por espacios', () => {
    const hash = loadHash();
    assert.equal(hash.hashText(''), null);
    assert.equal(hash.hashText('   \n\t  '), null);
    assert.equal(hash.hashText(null), null);
    assert.equal(hash.hashText(undefined), null);
});

test('admite textos largos sin cambiar el identificador esperado', () => {
    const value = 'palavra '.repeat(300);
    assert.equal(loadHash().hashText(value), expectedHash(value));
});

test('expone una API congelada', () => {
    const hash = loadHash();
    assert.equal(Object.isFrozen(hash), true);
});
