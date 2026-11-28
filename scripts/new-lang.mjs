#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const LEVELS = Object.freeze(['A1', 'A2', 'B1', 'B2']);
const SCRIPT_DIRECTORY = path.dirname(fileURLToPath(import.meta.url));

function readLanguageConfig(code, managerPath) {
    const sandbox = { window: {}, Object, Set, String, Error, Promise };
    const source = fs.readFileSync(managerPath, 'utf8');
    vm.runInNewContext(source, sandbox, { filename: managerPath });
    const manager = sandbox.window.LanguageManager;
    if (!manager || !manager.isSupported(code)) {
        throw new Error('El código no está registrado en LanguageManager: ' + code);
    }
    return manager.getLanguage(code);
}

function createManifest(code, level) {
    const directory = level.toLowerCase();
    const blockPath = './languages/' + code + '/curriculum/' + directory + '/units-01.js';
    return [
        '(function(root){',
        "'use strict';",
        'root.GUARDI_CURRICULUM_MANIFESTS=root.GUARDI_CURRICULUM_MANIFESTS||{};',
        "root.GUARDI_CURRICULUM_MANIFESTS['" + code + "']=root.GUARDI_CURRICULUM_MANIFESTS['" + code + "']||{};",
        "root.GUARDI_CURRICULUM_MANIFESTS['" + code + "']." + level + '=Object.freeze({',
        "id:'" + level + "',language:'" + code + "',title:'" + level + " — Borrador',totalUnits:0,",
        'publishedUnits:Object.freeze([]),',
        "blocks:Object.freeze([{id:'draft',path:'" + blockPath + "',units:Object.freeze([])}]),",
        'draft:true',
        '});',
        "})(typeof window!=='undefined'?window:globalThis);",
        ''
    ].join('\n');
}

function createEmptyBlock(code, level) {
    return [
        '(function(root){',
        "'use strict';",
        'root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};',
        "root.GUARDI_CURRICULUM_BLOCKS['" + code + "']=root.GUARDI_CURRICULUM_BLOCKS['" + code + "']||{};",
        "root.GUARDI_CURRICULUM_BLOCKS['" + code + "']." + level + "=root.GUARDI_CURRICULUM_BLOCKS['" + code + "']." + level + "||{};",
        "root.GUARDI_CURRICULUM_BLOCKS['" + code + "']." + level + ".draft=Object.freeze({units:Object.freeze([])});",
        "})(typeof window!=='undefined'?window:globalThis);",
        ''
    ].join('\n');
}

function createLanguageScaffold(code, options = {}) {
    if (typeof code !== 'string' || !/^[a-z]{2,3}(?:-[A-Z]{2})?$/.test(code)) {
        throw new Error('Indica un código de idioma válido, por ejemplo: ru.');
    }

    const repositoryRoot = path.resolve(SCRIPT_DIRECTORY, '..');
    const languagesRoot = path.resolve(options.languagesRoot || path.join(repositoryRoot, 'languages'));
    const managerPath = path.resolve(options.managerPath || path.join(repositoryRoot, 'language-manager.js'));
    const config = readLanguageConfig(code, managerPath);

    if (!config || config.available !== false) {
        throw new Error('Solo se pueden preparar idiomas registrados que todavía no estén disponibles.');
    }
    if (!config.curriculum || Object.keys(config.curriculum).length !== 0) {
        throw new Error('El idioma ya tiene rutas curriculares configuradas; no se modificará.');
    }

    const targetDirectory = path.join(languagesRoot, code);
    if (fs.existsSync(targetDirectory)) {
        throw new Error('La carpeta ya existe; no se sobrescribirá: ' + targetDirectory);
    }
    if (!fs.existsSync(languagesRoot)) {
        throw new Error('No existe la carpeta languages del proyecto.');
    }

    const stagingDirectory = fs.mkdtempSync(path.join(languagesRoot, '.' + code + '-scaffold-'));
    try {
        for (const level of LEVELS) {
            const levelDirectory = path.join(stagingDirectory, 'curriculum', level.toLowerCase());
            fs.mkdirSync(levelDirectory, { recursive: true });
            fs.writeFileSync(path.join(levelDirectory, 'index.js'), createManifest(code, level), { encoding: 'utf8', flag: 'wx' });
            fs.writeFileSync(path.join(levelDirectory, 'units-01.js'), createEmptyBlock(code, level), { encoding: 'utf8', flag: 'wx' });
        }
        fs.renameSync(stagingDirectory, targetDirectory);
    } catch (error) {
        fs.rmSync(stagingDirectory, { recursive: true, force: true });
        throw error;
    }

    return Object.freeze({
        code,
        directory: targetDirectory,
        files: Object.freeze(LEVELS.flatMap(level => [
            'curriculum/' + level.toLowerCase() + '/index.js',
            'curriculum/' + level.toLowerCase() + '/units-01.js'
        ]))
    });
}

function main(args) {
    if (args.length !== 1) {
        throw new Error('Uso: npm run new-lang -- <código>. Ejemplo: npm run new-lang -- ru');
    }
    const result = createLanguageScaffold(args[0]);
    process.stdout.write('Estructura de borrador creada para ' + result.code + ' (' + result.files.length + ' archivos).' + String.fromCharCode(10));
    process.stdout.write('El curso sigue desactivado; completa y valida el currículo antes de configurar sus rutas.' + String.fromCharCode(10));
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : '';
if (invokedPath === fileURLToPath(import.meta.url)) {
    try {
        main(process.argv.slice(2));
    } catch (error) {
        process.stderr.write('new-lang: ' + error.message + String.fromCharCode(10));
        process.exitCode = 1;
    }
}

export { createLanguageScaffold, LEVELS };
