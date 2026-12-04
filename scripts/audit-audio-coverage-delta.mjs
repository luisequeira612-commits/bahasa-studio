#!/usr/bin/env node
import { readFile, access, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildAllLanguageManifest } from './export-audio-manifest.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const generated = await buildAllLanguageManifest();
const languages = [...new Set(generated.map(entry => entry.language))].sort();
const report = { generated_total: generated.length, languages: {}, missing: [], extras: [] };

for (const language of languages) {
  const manifestPath = language === 'id' ? 'audio/manifest.json' : `audio/${language}/manifest.json`;
  const metadataPath = language === 'id' ? 'audio/metadata.json' : `audio/${language}/metadata.json`;
  const manifest = JSON.parse(await readFile(path.join(root, manifestPath), 'utf8'));
  const metadata = JSON.parse(await readFile(path.join(root, metadataPath), 'utf8'));
  const current = new Map(manifest.map(entry => [entry.language + ':' + entry.id, entry]));
  const expected = generated.filter(entry => entry.language === language);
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
    const key = language + ':' + entry.id;
    const existing = current.get(key);
    const file = entry.file || `./audio/${language}/${entry.id}.opus`;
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
    if (!generated.some(expected => expected.language === language && expected.id === entry.id)) {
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
