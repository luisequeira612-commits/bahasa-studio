import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildLanguageReports, generateReports, renderIndexReport } from '../scripts/build-curriculum-validation-reports.mjs';

const fixture = () => ({
  summary: { languages: 2, levels: 3, units: 42, vocab: 210, errors: 1, warnings: 2 },
  levels: [
    { language: 'pt-BR', level: 'A1', units: 32, published: 32 },
    { language: 'pt-BR', level: 'A2', units: 10, published: 8 },
    { language: 'en', level: 'A1', units: 0, published: 0 }
  ],
  issues: [
    { severity: 'error', code: 'VOCAB_REFERENCE_UNRESOLVED', path: 'pt-BR/A2/unit-2', message: 'Referencia inexistente.' },
    { severity: 'warning', code: 'PT_BR_POSSIBLE_MISSING_DIACRITIC', path: 'pt-BR/A1/unit-1', message: 'Revisar acento.' },
    { severity: 'warning', code: 'MANIFEST_FILE_MISSING', path: 'en/A1/manifest', message: 'Falta manifiesto.' },
    { severity: 'error', code: 'GLOBAL_FAILURE', path: 'language-manager.js', message: 'Error global.' }
  ]
});

test('builds one report per language and keeps errors separate from warnings', () => {
  const reports = buildLanguageReports(fixture());
  assert.deepEqual(reports.map(item => item.language), ['en', 'pt-BR']);
  const english = reports.find(item => item.language === 'en').content;
  assert.match(english, /Errores bloqueantes: \*\*0\*\*/);
  assert.match(english, /Advertencias informativas: \*\*1\*\*/);
  assert.match(english, /MANIFEST_FILE_MISSING/);
  const portuguese = reports.find(item => item.language === 'pt-BR').content;
  assert.match(portuguese, /Errores bloqueantes: \*\*1\*\*/);
  assert.match(portuguese, /Advertencias informativas: \*\*1\*\*/);
  assert.match(portuguese, /VOCAB_REFERENCE_UNRESOLVED/);
  assert.match(portuguese, /PT_BR_POSSIBLE_MISSING_DIACRITIC/);
  assert.doesNotMatch(portuguese, /GLOBAL_FAILURE/);
  assert.match(portuguese, /No equivale a revisión nativa/);
});

test('index summarizes the repository and links each language report', () => {
  const report = fixture();
  const languageReports = buildLanguageReports(report);
  const index = renderIndexReport(report, languageReports);
  assert.match(index, /Idiomas con datos inspeccionados: \*\*2\*\*/);
  assert.match(index, /\[en\.md\]\(en\.md\)/);
  assert.match(index, /\[pt-BR\.md\]\(pt-BR\.md\)/);
  assert.match(index, /currículo legacy de indonesio se omite/);
});

test('writes index and per-language Markdown files to the requested directory', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'guardi-validation-'));
  try {
    const reports = generateReports(fixture(), directory);
    assert.equal(reports.length, 2);
    assert.ok(fs.existsSync(path.join(directory, 'index.md')));
    assert.ok(fs.existsSync(path.join(directory, 'en.md')));
    assert.ok(fs.existsSync(path.join(directory, 'pt-BR.md')));
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});
