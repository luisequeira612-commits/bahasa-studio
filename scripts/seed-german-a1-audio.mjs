import { createHash } from 'node:crypto';
import { access, copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const readJson = async (file) => JSON.parse(await readFile(file, 'utf8'));
const writeJson = async (file, value) => {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
};
const sha256 = (buffer) => createHash('sha256').update(buffer).digest('hex');
const a1UnitNumber = (source) => {
  if (source?.level !== 'A1') return null;
  const match = /^de_a1_u(\d+)$/.exec(source.unit || '');
  if (!match) return null;
  const number = Number(match[1]);
  return number >= 1 && number <= 20 ? number : null;
};

export async function seedGermanA1Audio({ sourceRoot, targetRoot }) {
  const source = path.resolve(sourceRoot);
  const target = path.resolve(targetRoot);
  const targetManifestPath = path.join(target, 'audio/de/manifest.json');
  let current = [];
  try { current = await readJson(targetManifestPath); } catch {}
  if (Array.isArray(current) && current.length > 0) {
    return { seeded: false, existingEntries: current.length };
  }

  const sourceManifest = await readJson(path.join(source, 'audio/de/manifest.json'));
  const sourceMetadata = await readJson(path.join(source, 'audio/de/metadata.json'));
  const sourceRuntime = await readJson(path.join(source, 'audio/manifest-multilingual.json'));
  const targetRuntime = await readJson(path.join(target, 'audio/manifest-multilingual.json'));
  if (!Array.isArray(sourceManifest) || !sourceMetadata.audio_hashes || !sourceRuntime.voice_configs?.de) {
    throw new Error('Source German audio inventory is incomplete.');
  }
  if (sourceMetadata.model !== 'de_DE-thorsten_cc0-medium' || sourceMetadata.revision !== '9beb8542b91ec176ad58adbf9f6085f96b6caa17') {
    throw new Error('Source German audio does not use the pinned Thorsten CC0 model revision.');
  }

  const selected = [];
  const seen = new Set();
  const units = new Set();
  for (const entry of sourceManifest) {
    const sources = (entry.sources || []).filter((item) => a1UnitNumber(item) !== null);
    if (sources.length === 0) continue;
    if (entry.language !== 'de' || entry.locale !== 'de-DE' || !entry.id || seen.has(entry.id)) {
      throw new Error(`Invalid or duplicate German A1 audio entry: ${entry.id}`);
    }
    if (entry.voice_signature?.engine !== 'piper' || entry.voice_signature?.voice !== 'de_DE-thorsten_cc0-medium' || entry.voice_signature?.revision !== '9beb8542b91ec176ad58adbf9f6085f96b6caa17') {
      throw new Error(`Unexpected voice signature in German A1 seed entry: ${entry.id}`);
    }
    seen.add(entry.id);
    for (const item of sources) units.add(a1UnitNumber(item));
    const relative = entry.file?.replace(/^\.\//, '');
    if (!relative || !relative.startsWith('audio/de/')) throw new Error(`Unsafe audio path: ${entry.file}`);
    const sourceFile = path.resolve(source, relative);
    const targetFile = path.resolve(target, relative);
    if (!sourceFile.startsWith(source + path.sep) || !targetFile.startsWith(target + path.sep)) {
      throw new Error(`Audio path escaped repository root: ${entry.file}`);
    }
    const bytes = await readFile(sourceFile);
    const expected = sourceMetadata.audio_hashes[entry.id];
    if (!expected || sha256(bytes) !== expected || bytes.subarray(0, 4).toString('ascii') !== 'OggS') {
      throw new Error(`Source Opus integrity check failed: ${entry.id}`);
    }
    await mkdir(path.dirname(targetFile), { recursive: true });
    try {
      await access(targetFile);
      const existing = await readFile(targetFile);
      if (sha256(existing) !== expected) throw new Error(`Target audio hash conflict: ${entry.id}`);
    } catch (error) {
      if (error?.code !== 'ENOENT') throw error;
      await copyFile(sourceFile, targetFile);
    }
    selected.push({
      ...entry,
      sources,
      levels: ['A1']
    });
  }

  const expectedUnits = Array.from({ length: 20 }, (_, index) => index + 1);
  if (expectedUnits.some((number) => !units.has(number))) {
    throw new Error(`Source audio does not cover A1 U1–U20: ${expectedUnits.filter((number) => !units.has(number)).join(', ')}`);
  }
  selected.sort((a, b) => a.id.localeCompare(b.id));

  const selectedIds = new Set(selected.map((entry) => entry.id));
  const metadata = {
    ...sourceMetadata,
    formats: ['opus'],
    audio_hashes: Object.fromEntries(
      Object.entries(sourceMetadata.audio_hashes).filter(([id]) => selectedIds.has(id)).sort(([a], [b]) => a.localeCompare(b))
    )
  };
  if (Object.keys(metadata.audio_hashes).length !== selected.length) {
    throw new Error('Filtered German A1 metadata does not match the selected manifest.');
  }

  const runtimeEntries = selected.map(({ id, language, locale, text, file }) => ({ id, language, locale, text, file }));
  const entries = [
    ...(targetRuntime.entries || []).filter((entry) => entry.language !== 'de'),
    ...runtimeEntries
  ].sort((a, b) => a.language.localeCompare(b.language) || a.id.localeCompare(b.id));
  // The legacy source runtime manifest can contain an obsolete Piper voice
  // configuration even when its audio files and metadata have been migrated.
  // Keep runtime identity aligned with the pinned CC0 model validated above.
  const cc0Voice = {
    engine: 'piper',
    voice: sourceMetadata.model,
    repository: 'Thorsten-Voice/Piper-Thorsten-CC0',
    revision: sourceMetadata.revision,
    model_path: 'onnx',
    lang_code: null
  };
  const runtimeLanguage = {
    locale: 'de-DE',
    name: 'Alemán',
    engine: 'piper',
    model: sourceMetadata.model,
    repository: 'Thorsten-Voice/Piper-Thorsten-CC0',
    model_path: 'onnx',
    audio_path: './audio/de/',
    revision: sourceMetadata.revision,
    attribution: 'Thorsten-Voice CC0 1.0; Piper-Thorsten-CC0 model'
  };
  const runtime = {
    ...targetRuntime,
    voice_revisions: { ...(targetRuntime.voice_revisions || {}), de: sourceMetadata.revision },
    voice_configs: { ...(targetRuntime.voice_configs || {}), de: cc0Voice },
    languages: { ...(targetRuntime.languages || {}), de: runtimeLanguage },
    entries
  };

  await writeJson(targetManifestPath, selected);
  await writeJson(path.join(target, 'audio/de/metadata.json'), metadata);
  await writeJson(path.join(target, 'audio/manifest-multilingual.json'), runtime);
  const sourceCard = path.join(source, 'audio/voices/de/MODEL_CARD');
  const targetCard = path.join(target, 'audio/voices/de/MODEL_CARD');
  try {
    const bytes = await readFile(sourceCard);
    await mkdir(path.dirname(targetCard), { recursive: true });
    await writeFile(targetCard, bytes);
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error;
  }
  return { seeded: true, entries: selected.length, units: [...units].sort((a, b) => a - b) };
}

async function main() {
  const args = process.argv.slice(2);
  const get = (name) => {
    const index = args.indexOf(name);
    return index >= 0 ? args[index + 1] : null;
  };
  const sourceRoot = get('--source');
  const targetRoot = get('--target');
  if (!sourceRoot || !targetRoot) throw new Error('Usage: node scripts/seed-german-a1-audio.mjs --source PATH --target PATH');
  const result = await seedGermanA1Audio({ sourceRoot, targetRoot });
  console.log(JSON.stringify(result));
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
