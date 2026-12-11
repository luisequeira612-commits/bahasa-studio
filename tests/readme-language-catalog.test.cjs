'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');

test('README excludes retired Indonesian from the active language catalog', () => {
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');

  assert.doesNotMatch(readme, /^\|\s*Indonesio\s*\(id\)\s*\|/m);
  assert.match(readme, /El indonesio fue retirado del catálogo activo/);
  assert.match(readme, /chino mandarín simplificado como posible sustituto futuro/);
  assert.ok(readme.includes('| Inglés estadounidense (en-US) | Disponible: A1, A2, B1 y B2 (sin audio) |'));
});
