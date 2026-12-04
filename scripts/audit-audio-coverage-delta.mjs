#!/usr/bin/env node
import { readFile, access, mkdir, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import os from 'node:os';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(os.tmpdir(), 'guardi-audio-coverage-generated.json');
execFileSync(process.execPath, [
  path.join(root, 'scripts/export-audio-manifest.mjs'),
  '--all-languages', '--output', output
], { cwd: root, stdio: 'inherit' });
const generated = JSON.parse(await readFile(output, 'utf8'));
const languages = [...new Set(generated.map(entry => entry.language))].sort();
const report = { generated_total: generated.length, languages: {}, missing: [], extras: [] };

for (const language of languages) {
  const manifestPath = language === 'id' ? 'audio/manifest.json' : `audio/${language}/manifest.json`;
  const metadataPath = language === 'id' ? 'audio/metadata.json' : `audio/${language}/metadata.json`;
  const manifest = JSON.parse(await readFile(path.join(root, manifestPath), 'utf8'));
  const metadata = JSON.parse(await readFile(path.join(root, metadataPath), 'utf8'));
  const current = new Map(manifest.map(entry => [entry.id, entry]));
  const expected = generated.filter(entry => entry.language === language);
  const expectedIds = new Set(expected.map(entry => entry.id));
  const langReport = {
    expected: expected.length,
    committed_manifest: manifest.length,
    metadata_hashes: Object.keys(metadata.audio_hashes || {}).length,
    files_present: 0,
    missing_manifest: 0,
    missing_hash: 0,
    missing_file: 0
  };

  for (const entry of expected) {
    const existing = current.get(entry.id);
    const extension = (metadata.formats || []).includes('opus') ? '.opus' : '.mp3';
    const file = entry.file || `./audio/${language}/${entry.id}${extension}`;
    let fileExists = true;
    try { await access(path.join(root, file.replace(/^\.\//, ''))); }
    catch { fileExists = false; }
    const hasHash = Boolean(metadata.audio_hashes?.[entry.id]);
    if (fileExists) langReport.files_present++;
    const reasons = [];
    if (!existing) { langReport.missing_manifest++; reasons.push('manifest_entry'); }
    if (!hasHash) { langReport.missing_hash++; reasons.push('sha256_hash'); }
    if (!fileExists) { langReport.missing_file++; reasons.push('audio_file'); }
    if (reasons.length) report.missing.push({
      language, id: entry.id, text: entry.text, levels: entry.levels || [],
      sources: entry.sources || [], expected_file: file, reasons
    });
  }

  for (const entry of manifest) {
    if (!expectedIds.has(entry.id)) {
      report.extras.push({ language, id: entry.id, text: entry.text, file: entry.file });
    }
  }
  report.languages[language] = langReport;
}

report.missing_total = report.missing.length;
report.extras_total = report.extras.length;
await mkdir(path.join(root, 'artifacts'), { recursive: true });
await writeFile(path.join(root, 'artifacts/audio-coverage-diagnostic.json'), JSON.stringify(report, null, 2) + '\n');
console.log('AUDIO_COVERAGE_DIAGNOSTIC=' + JSON.stringify({
  generated_total: report.generated_total, missing_total: report.missing_total,
  extras_total: report.extras_total, languages: report.languages
}));
console.log('Detailed report: artifacts/audio-coverage-diagnostic.json');
