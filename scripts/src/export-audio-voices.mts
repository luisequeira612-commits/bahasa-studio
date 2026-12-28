#!/usr/bin/env node
/**
 * Generate the Piper voice manifest from LanguageManager's single source of truth.
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

interface PiperVoice {
    engine?: string; model?: string; repository?: string; modelPath?: string; revision?: string; attribution?: string;
}
interface ScriptLanguage { code: string; locale: string; name: string; audioPath?: string; piper?: PiperVoice; }
interface ScriptLanguageManager { list(): ScriptLanguage[]; }

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = await readFile(path.join(ROOT, 'language-manager.js'), 'utf8');
const sandbox: { window: { LanguageManager?: ScriptLanguageManager } } = { window: {} };
vm.runInNewContext(source, sandbox, { filename: 'language-manager.js', timeout: 5000 });
const manager = sandbox.window.LanguageManager;
if (!manager || typeof manager.list !== 'function') throw new Error('LanguageManager no disponible');

const manifest: Record<string, Record<string, string | undefined>> = {};
for (const language of manager.list()) {
    const voice = language.piper;
    if (!voice || !voice.model || !voice.repository || !voice.modelPath || !voice.revision || !voice.attribution) {
        throw new Error('Configuración Piper incompleta para ' + language.code);
    }
    manifest[language.code] = {
        locale: language.locale,
        name: language.name,
        engine: voice.engine,
        model: voice.model,
        repository: voice.repository,
        model_path: voice.modelPath,
        audio_path: language.audioPath,
        revision: voice.revision,
        attribution: voice.attribution
    };
}

const destination = path.join(ROOT, 'tools', 'audio-voices.json');
const expected = JSON.stringify(manifest, null, 2) + '\n';
if (process.argv.includes('--check')) {
    const actual = await readFile(destination, 'utf8');
    if (actual !== expected) {
        console.error('tools/audio-voices.json está desactualizado. Ejecuta npm run audio:voices:export.');
        process.exitCode = 1;
    } else {
        process.stdout.write('audio-voices.json sincronizado con LanguageManager.\n');
    }
} else {
    await writeFile(destination, expected, 'utf8');
    process.stdout.write('tools/audio-voices.json generado desde LanguageManager.\n');
}
