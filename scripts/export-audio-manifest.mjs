#!/usr/bin/env node
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { loadInlineB1Curriculum } from './load-inline-b1-curriculum.mjs';
import { loadInlineB2Curriculum } from './load-inline-b2-curriculum.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const normalize = (text) => text.trim().replace(/\s+/g, ' ').toLowerCase();
const hashText = (text) => createHash('sha1').update(normalize(text), 'utf8').digest('hex').slice(0, 12);

async function loadStandalone(file, globalName) {
  const source = await readFile(path.join(ROOT, file), 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox, { filename: file, timeout: 5000 });
  const level = sandbox.window[globalName];
  if (!level || !Array.isArray(level.units)) throw new Error(`Invalid curriculum: ${file}`);
  return level;
}

async function loadBrowserGlobal(file, globalName) {
  const source = await readFile(path.join(ROOT, file), 'utf8');
  const sandbox = { window: {}, document: { addEventListener() {} } };
  vm.runInNewContext(source, sandbox, { filename: file, timeout: 5000 });
  const value = sandbox.window[globalName] || sandbox[globalName];
  if (!value) throw new Error(`Invalid browser module: ${file}`);
  return value;
}

function addEntry(entries, levelId, text, kind, unitId) {
  if (typeof text !== 'string' || !text.trim()) return;
  const normalized = normalize(text);
  const id = hashText(text);
  const existing = entries.get(id);
  if (existing && existing.normalized !== normalized) {
    throw new Error(`SHA-1 prefix collision for ${id}`);
  }
  const source = { level: levelId, unit: unitId, kind };
  if (existing) {
    if (!existing.sources.some((item) => item.level === source.level && item.unit === source.unit && item.kind === source.kind)) {
      existing.sources.push(source);
    }
    if (!existing.levels.includes(levelId)) existing.levels.push(levelId);
  } else {
    entries.set(id, { id, text: text.trim().replace(/\s+/g, ' '), normalized, levels: [levelId], sources: [source] });
  }
}

function collectLevel(level, entries, includeInteractive = false) {
  for (const unit of level.units) {
    for (const vocab of unit.vocab || []) {
      addEntry(entries, level.id, vocab.idn, 'vocabulary', unit.id);
      addEntry(entries, level.id, vocab.ex, 'example', unit.id);
    }
    const visitExercises = (items) => {
      for (const item of items || []) {
        if (!item || typeof item !== 'object') continue;
        if (item.type === 'listen') {
          addEntry(entries, level.id, item.audioText, 'listen-audioText', unit.id);
          if (typeof item.answer === 'string') addEntry(entries, level.id, item.answer, 'listen-answer', unit.id);
        } else if (item.type === 'translate_es_id' && typeof item.answer === 'string') {
          addEntry(entries, level.id, item.answer, 'translate-answer', unit.id);
        }
        if (includeInteractive && item.type !== 'listen' && typeof item.audioText === 'string') {
          addEntry(entries, level.id, item.audioText, 'exercise-audioText', unit.id);
        }
      }
    };
    visitExercises(unit.exercises);
    for (const lesson of unit.lessons || []) visitExercises(lesson.exercises);
  }
}

async function collectInteractiveSources(entries) {
  const [assessment, conversation] = await Promise.all([
    loadBrowserGlobal('assessment-engine.js', 'BahasaAssessment'),
    loadBrowserGlobal('conversation-engine.js', 'ConversationEngine')
  ]);

  for (const item of assessment.ITEM_BANK || []) {
    if (item.type !== 'listen') continue;
    addEntry(entries, item.level, item.audioText || item.answer, 'assessment-listen', `assessment:${item.id}`);
  }

  for (const scenario of conversation.scenarios || []) {
    for (const turn of scenario.turns || []) {
      addEntry(entries, scenario.level, turn.line, 'conversation-turn', `conversation:${scenario.id}`);
      const example = (turn.choices || []).find((choice) => choice.correct);
      if (example) addEntry(entries, scenario.level, example.text, 'conversation-example', `conversation:${scenario.id}`);
    }
  }

}

export async function buildManifest({ includeInteractive = false, includeB2 = false } = {}) {
  const [a1, a2, indexSource] = await Promise.all([
    loadStandalone('curriculum-a1.js', 'BAHASA_CURRICULUM_A1'),
    loadStandalone('curriculum-a2.js', 'BAHASA_CURRICULUM_A2'),
    readFile(path.join(ROOT, 'index.html'), 'utf8')
  ]);
  const b1 = loadInlineB1Curriculum(indexSource, a1, a2);
  const b2 = includeB2 ? loadInlineB2Curriculum(indexSource, a1, a2) : null;
  const entries = new Map();
  const levels = [a1, a2, b1];
  if (b2) levels.push(b2);
  for (const level of levels) collectLevel(level, entries, includeInteractive);
  if (includeInteractive) await collectInteractiveSources(entries);
  return [...entries.values()];
}

async function loadLanguageRegistry(includeGermanDraft = false) {
  const source = await readFile(path.join(ROOT, 'language-manager.js'), 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox, { filename: 'language-manager.js', timeout: 5000 });
  const manager = sandbox.window.LanguageManager;
  if (!manager || typeof manager.list !== 'function') throw new Error('LanguageManager registry unavailable');
  const languages = manager.list();
  if (!includeGermanDraft) return languages;
  return languages.map((language) => language.code === 'de'
    ? { ...language, curriculum: {
        ...language.curriculum,
        A2: './languages/de/curriculum/a2/index.js',
        B1: './languages/de/curriculum/b1/index.js',
        B2: './languages/de/curriculum/b2/index.js'
      } }
    : language);
}

async function loadLocalizedLevels(languageCode, curriculumPaths, includeGermanDraftBlocks = false) {
  const levels = [];
  for (const [levelId, relativeIndex] of Object.entries(curriculumPaths || {})) {
    const levelStartedAt = Date.now();
    const indexPath = path.join(ROOT, relativeIndex.replace(/^\.\//, ''));
    process.stdout.write(`Audio stage ${languageCode}/${levelId}: start index load\n`);
    try {
      const indexSource = await readFile(indexPath, 'utf8');
      const sandbox = { window: {} };
      vm.runInNewContext(indexSource, sandbox, { filename: indexPath, timeout: 5000 });
      const manifest = sandbox.window.GUARDI_CURRICULUM_MANIFESTS?.[languageCode]?.[levelId];
      if (!manifest) throw new Error(`Missing ${languageCode}/${levelId} curriculum manifest in ${relativeIndex}`);
      const units = [];
      const selectedBlocks = languageCode === 'de' && levelId === 'B2' && includeGermanDraftBlocks
        ? (manifest.blocks || [])
        : (manifest.audioBlocks || manifest.blocks || []);
      for (const block of selectedBlocks) {
        const blockStartedAt = Date.now();
        process.stdout.write(`Audio stage ${languageCode}/${levelId}/${block.id}: start block load\n`);
        const blockPath = path.join(ROOT, block.path.replace(/^\.\//, ''));
        const blockSource = await readFile(blockPath, 'utf8');
        const blockSandbox = { window: {} };
        vm.runInNewContext(blockSource, blockSandbox, { filename: blockPath, timeout: 5000 });
        const blockData = blockSandbox.window.GUARDI_CURRICULUM_BLOCKS?.[languageCode]?.[levelId]?.[block.id];
        if (!blockData?.units) throw new Error(`Missing ${languageCode}/${levelId}/${block.id} block data in ${block.path}`);
        units.push(...blockData.units);
        process.stdout.write(`Audio stage ${languageCode}/${levelId}/${block.id}: done units=${blockData.units.length} elapsed_ms=${Date.now() - blockStartedAt}\n`);
      }
      if (!units.length) throw new Error(`No units loaded for ${languageCode}/${levelId}`);
      levels.push({ id: levelId, units });
      process.stdout.write(`Audio stage ${languageCode}/${levelId}: done units=${units.length} blocks=${(manifest.blocks || []).length} elapsed_ms=${Date.now() - levelStartedAt}\n`);
    } catch (error) {
      if (error?.code === 'ENOENT') {
        throw new Error(`Declared curriculum file missing for ${languageCode}/${levelId}: ${error.message}`);
      }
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
    if (!existing.sources.some((item) => item.level === source.level && item.unit === source.unit && item.kind === source.kind)) {
      existing.sources.push(source);
    }
    if (!existing.levels.includes(levelId)) existing.levels.push(levelId);
    return;
  }
  entries.set(key, {
    id, language, text: text.trim().replace(/\s+/g, ' '), normalized,
    levels: [levelId], sources: [source]
  });
}

function collectLocalizedLevel(level, language, entries) {
  for (const unit of level.units || []) {
    for (const vocab of unit.vocab || []) {
      addLocalizedEntry(entries, language, level.id, vocab.target || vocab.idn, 'vocabulary', unit.id);
      addLocalizedEntry(entries, language, level.id, vocab.ex, 'example', unit.id);
    }
    const visit = (items) => {
      for (const item of items || []) {
        if (!item || typeof item !== 'object') continue;
        if (typeof item.audioText === 'string') {
          addLocalizedEntry(entries, language, level.id, item.audioText, 'exercise-audioText', unit.id);
        }
        if (typeof item.answer === 'string') {
          addLocalizedEntry(entries, language, level.id, item.answer, 'exercise-answer', unit.id);
        }
      }
    };
    visit(unit.exercises);
    for (const lesson of unit.lessons || []) visit(lesson.exercises);
  }
}

async function buildAllLanguageManifest(selectedCodes = null, includePlanned = false) {
  const entries = new Map();
  const languages = await loadLanguageRegistry(process.argv.includes('--include-german-draft'));
  const knownCodes = new Set(languages.map((language) => language.code));
  if (selectedCodes) {
    for (const code of selectedCodes) if (!knownCodes.has(code)) throw new Error(`Unknown audio language: ${code}`);
  }
  const localeByCode = new Map(languages.map((language) => [language.code, language.locale]));
  const selectedLanguages = selectedCodes ? languages.filter((language) => selectedCodes.has(language.code)) : languages;
  process.stdout.write(`Audio language registry: ${selectedLanguages.map((language) => language.code + '[' + Object.keys(language.curriculum || {}).join(',') + ']').join(' ')}\n`);
  if (!selectedCodes || selectedCodes.has('id')) {
    const idStartedAt = Date.now();
    process.stdout.write('Audio stage id: start Indonesian curriculum and interactive sources\n');
    const idManifest = await buildManifest({ includeInteractive: true, includeB2: true });
    process.stdout.write(`Audio stage id: done entries=${idManifest.length} elapsed_ms=${Date.now() - idStartedAt}\n`);
    for (const entry of idManifest) entries.set('id:' + entry.id, { ...entry, language: 'id' });
  }
  for (const language of selectedLanguages) {
    if (language.code === 'id' || !language.curriculum || !Object.keys(language.curriculum).length) continue;
    if (!includePlanned && language.audioPolicy === 'planned') {
      let hasAudio = false;
      try {
        const audioManifest = JSON.parse(await readFile(path.join(ROOT, 'audio', language.code, 'manifest.json'), 'utf8'));
        hasAudio = Array.isArray(audioManifest) && audioManifest.length > 0;
      } catch (error) {
        if (error?.code !== 'ENOENT' && !(error instanceof SyntaxError)) throw error;
      }
      if (!hasAudio) continue;
    }
    const levels = await loadLocalizedLevels(language.code, language.curriculum, process.argv.includes('--include-german-draft-audio'));
    process.stdout.write(`Audio curriculum ${language.code}: ${levels.map((level) => level.id + '=' + level.units.length).join(', ')}\n`);
    for (const level of levels) {
      const collectStartedAt = Date.now();
      process.stdout.write(`Audio stage ${language.code}/${level.id}: start text collection\n`);
      collectLocalizedLevel(level, language.code, entries);
      process.stdout.write(`Audio stage ${language.code}/${level.id}: collected entries_total=${entries.size} elapsed_ms=${Date.now() - collectStartedAt}\n`);
    }
  }
  for (const entry of entries.values()) {
    entry.locale = localeByCode.get(entry.language) || entry.locale || null;
  }
  return [...entries.values()];
}

async function main() {
  const outputIndex = process.argv.indexOf('--output');
  const output = outputIndex >= 0 ? path.resolve(process.argv[outputIndex + 1]) : path.join(ROOT, 'audio', 'manifest.json');
  const includeInteractive = process.argv.includes('--include-interactive');
  const allLanguages = process.argv.includes('--all-languages');
  const selectedLanguages = [];
  for (let i = 0; i < process.argv.length; i += 1) {
    if (process.argv[i] === '--language' && process.argv[i + 1]) selectedLanguages.push(process.argv[++i]);
  }
  const includePlanned = process.argv.includes('--include-planned');
  let includeB2 = process.argv.includes('--include-b2');
  if (!includeB2 && (!allLanguages || selectedLanguages.length === 0 || selectedLanguages.includes('id'))) {
    try {
      const index = JSON.parse(await readFile(path.join(ROOT, 'audio', 'index.json'), 'utf8'));
      const [baseCandidates, b2Candidates] = await Promise.all([
        buildManifest(),
        buildManifest({ includeB2: true })
      ]);
      const baseIds = new Set(baseCandidates.map((entry) => entry.id));
      const b2OnlyIds = new Set(b2Candidates
        .filter((entry) => entry.levels.includes('B2') && !baseIds.has(entry.id))
        .map((entry) => entry.id));
      includeB2 = b2OnlyIds.size > 0 && [...b2OnlyIds].every((id) => index.includes(id));
    } catch (error) {
      if (error?.code !== 'ENOENT') throw error;
    }
  }
  const manifest = allLanguages ? await buildAllLanguageManifest(selectedLanguages.length ? new Set(selectedLanguages) : null, includePlanned) : await buildManifest({ includeInteractive, includeB2 });
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  const counts = allLanguages ? Object.fromEntries([...new Set(manifest.map((entry) => entry.language))].map((language) => [language, manifest.filter((entry) => entry.language === language).length])) : Object.fromEntries(['A1', 'A2', 'B1', 'B2'].map((level) => [level, manifest.filter((entry) => entry.levels.includes(level)).length]));
  process.stdout.write(`Unique audio texts: ${manifest.length}; ${JSON.stringify(counts)}\n`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => { console.error(error); process.exitCode = 1; });
}
