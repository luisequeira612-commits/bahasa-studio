#!/usr/bin/env node
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OPUS_LANGUAGES = new Set(['en', 'it', 'fr', 'de']);
const normalize = (text) => text.trim().replace(/\s+/g, ' ').toLowerCase();
const hashText = (text) => createHash('sha1').update(normalize(text), 'utf8').digest('hex').slice(0, 12);

async function loadLanguageRegistry() {
  const source = await readFile(path.join(ROOT, 'language-manager.js'), 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox, { filename: 'language-manager.js', timeout: 5000 });
  const manager = sandbox.window.LanguageManager;
  if (!manager || typeof manager.list !== 'function') throw new Error('LanguageManager registry unavailable');
  return manager.list();
}

async function loadLocalizedLevels(languageCode, curriculumPaths) {
  const levels = [];
  for (const [levelId, relativeIndex] of Object.entries(curriculumPaths || {})) {
    const indexPath = path.join(ROOT, relativeIndex.replace(/^\.\//, ''));
    try {
      const indexSource = await readFile(indexPath, 'utf8');
      const sandbox = { window: {} };
      vm.runInNewContext(indexSource, sandbox, { filename: indexPath, timeout: 5000 });
      const manifest = sandbox.window.GUARDI_CURRICULUM_MANIFESTS?.[languageCode]?.[levelId];
      if (!manifest) throw new Error(`Missing ${languageCode}/${levelId} curriculum manifest in ${relativeIndex}`);
      const units = [];
      for (const block of manifest.blocks || []) {
        const blockPath = path.join(ROOT, block.path.replace(/^\.\//, ''));
        const blockSource = await readFile(blockPath, 'utf8');
        const blockSandbox = { window: {} };
        vm.runInNewContext(blockSource, blockSandbox, { filename: blockPath, timeout: 5000 });
        const blockData = blockSandbox.window.GUARDI_CURRICULUM_BLOCKS?.[languageCode]?.[levelId]?.[block.id];
        if (!blockData?.units) throw new Error(`Missing ${languageCode}/${levelId}/${block.id} block data in ${block.path}`);
        units.push(...blockData.units);
      }
      if (!units.length) throw new Error(`No units loaded for ${languageCode}/${levelId}`);
      levels.push({ id: levelId, units });
    } catch (error) {
      if (error?.code === 'ENOENT') throw new Error(`Declared curriculum file missing for ${languageCode}/${levelId}: ${error.message}`);
      throw error;
    }
  }
  return levels;
}

function addLocalizedEntry(entries, language, levelId, text, kind, unitId) {
  if (typeof text !== 'string' || !text.trim()) return;
  const normalized = normalize(text);
  const id = hashText(text);
  const key = language + ':' + id;
  const existing = entries.get(key);
  const source = { level: levelId, unit: unitId, kind };
  if (existing && existing.normalized !== normalized) throw new Error(`Hash collision for ${language}/${id}`);
  if (existing) {
    if (!existing.sources.some((item) => item.level === source.level && item.unit === source.unit && item.kind === source.kind)) existing.sources.push(source);
    if (!existing.levels.includes(levelId)) existing.levels.push(levelId);
    return;
  }
  const extension = OPUS_LANGUAGES.has(language) ? '.opus' : '.mp3';
  entries.set(key, {
    id, language, text: text.trim().replace(/\s+/g, ' '), normalized,
    locale: null, file: `./audio/${language}/${id}${extension}`,
    levels: [levelId], sources: [source]
  });
}

function collectLocalizedLevel(level, language, entries) {
  for (const unit of level.units || []) {
    for (const vocab of unit.vocab || []) {
      addLocalizedEntry(entries, language, level.id, vocab.target, 'vocabulary', unit.id);
      addLocalizedEntry(entries, language, level.id, vocab.ex, 'example', unit.id);
    }
    const visit = (items) => {
      for (const item of items || []) {
        if (!item || typeof item !== 'object') continue;
        if (typeof item.audioText === 'string') addLocalizedEntry(entries, language, level.id, item.audioText, 'exercise-audioText', unit.id);
        if (typeof item.answer === 'string') addLocalizedEntry(entries, language, level.id, item.answer, 'exercise-answer', unit.id);
      }
    };
    visit(unit.exercises);
    for (const lesson of unit.lessons || []) visit(lesson.exercises);
  }
}

export async function buildAllLanguageManifest({ includePlanned = false } = {}) {
  const entries = new Map();
  const languages = await loadLanguageRegistry();
  const localeByCode = new Map(languages.map((language) => [language.code, language.locale]));
  const curriculumLanguages = languages.filter((language) => Object.keys(language.curriculum || {}).length > 0 && (language.available || includePlanned));
  process.stdout.write(`Audio language registry: ${curriculumLanguages.map((language) => language.code + '[' + Object.keys(language.curriculum).join(',') + ']').join(' ')}\n`);
  for (const language of curriculumLanguages) {
    const levels = await loadLocalizedLevels(language.code, language.curriculum);
    process.stdout.write(`Audio curriculum ${language.code}: ${levels.map((level) => level.id + '=' + level.units.length).join(', ')}\n`);
    for (const level of levels) collectLocalizedLevel(level, language.code, entries);
  }
  for (const entry of entries.values()) entry.locale = localeByCode.get(entry.language) || null;
  return [...entries.values()];
}

async function main() {
  const outputIndex = process.argv.indexOf('--output');
  const output = outputIndex >= 0 ? path.resolve(process.argv[outputIndex + 1]) : path.join(ROOT, 'audio', 'manifest-multilingual.json');
  const includeSources = process.argv.includes('--include-sources');
  const entries = await buildAllLanguageManifest({ includePlanned: process.argv.includes('--include-planned') });
  let previous = {};
  try { previous = JSON.parse(await readFile(output, 'utf8')); } catch {}
  const withoutRetiredLanguage = (value) => Object.fromEntries(Object.entries(value || {}).filter(([code]) => code !== 'id'));
  const manifest = {
    version: 2,
    engine: 'per-language',
    piper_version: previous.piper_version || '1.8.0',
    voice_revisions: withoutRetiredLanguage(previous.voice_revisions),
    voice_configs: withoutRetiredLanguage(previous.voice_configs),
    languages: withoutRetiredLanguage(previous.languages),
    entries: entries.map(({ id, language, locale, text, file, levels, sources }) => (
      includeSources
        ? { id, language, locale, text, file, levels, sources }
        : { id, language, locale, text, file }
    ))
  };
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, JSON.stringify(manifest) + '\n', 'utf8');
  const counts = Object.fromEntries([...new Set(entries.map((entry) => entry.language))]
    .map((language) => [language, entries.filter((entry) => entry.language === language).length]));
  process.stdout.write(`Unique audio texts: ${entries.length}; ${JSON.stringify(counts)}\n`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => { console.error(error); process.exitCode = 1; });
}
