'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');

function loadLanguageManager() {
  const source = fs.readFileSync(path.join(root, 'language-manager.js'), 'utf8');
  const sandbox = { window: {}, Object, Set, String, Error, Promise };
  vm.runInNewContext(source, sandbox, { filename: 'language-manager.js', timeout: 5000 });
  return sandbox.window.LanguageManager;
}

test('README matches the retained published course catalog and records Indonesian retirement', () => {
  const manager = loadLanguageManager();
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  const available = manager.list().filter(language => language.available).map(language => language.code);
  assert.deepEqual(available.sort(), ['de', 'en', 'fr', 'it', 'pt-BR'].sort());
  assert.equal(manager.isSupported('id'), false);
  assert.doesNotMatch(readme, /\| Indonesio \(id\) \| Disponible/);
  assert.match(readme, /indonesio se retiró en diciembre de 2026/i);
  assert.ok(readme.includes('| Portugués brasileño (pt-BR) | Disponible: A1, A2, B1 y B2 |'));
  assert.ok(readme.includes('| Inglés estadounidense (en-US) | Disponible: A1, A2, B1 y B2 (sin audio) |'));
  assert.ok(readme.includes('| Alemán (de) | Disponible: A1 (35 unidades publicadas; vocabulario pendiente de validación editorial; audio pregenerado) |'));
});
