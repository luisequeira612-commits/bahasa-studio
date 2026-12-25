// @ts-check
(function (root) {
    'use strict';

    /** @type {readonly GuardiCefrLevel[]} */
    const LEVELS = Object.freeze(['A1', 'A2', 'B1', 'B2']);
    const loaded = new Map();
    const SCRIPT_LOAD_TIMEOUT_MS = 30000;

    /** @param {string} level @returns {level is GuardiCefrLevel} */
    function isLevel(level) {
        return LEVELS.includes(/** @type {GuardiCefrLevel} */ (level));
    }

    /** @param {string} language @param {string} level @returns {GuardiCurriculumDescriptor | null} */
    function resolve(language, level) {
        const manager = root.LanguageManager;
        const config = manager && manager.getLanguage(language);
        const normalizedLevel = typeof level === 'string' ? level.toUpperCase() : '';
        if (!config || !manager.isAvailable(language) || !isLevel(normalizedLevel)) return null;
        const path = config.curriculum && config.curriculum[normalizedLevel];
        if (!path) return null;
        return Object.freeze({ language, level: normalizedLevel, path, exportName: null });
    }

    /** @param {string} language @param {string} level @returns {GuardiContentDescriptor | null} */
    function resolveContent(language, level) {
        const manager = root.LanguageManager;
        const config = manager && manager.getLanguage(language);
        const normalizedLevel = typeof level === 'string' ? level.toUpperCase() : '';
        if (!config || (typeof manager.isSupported === 'function' && !manager.isSupported(language)) || !isLevel(normalizedLevel)) return null;
        const path = config.curriculum && config.curriculum[normalizedLevel];
        if (typeof path !== 'string' || !path.startsWith('./languages/')) return null;
        return Object.freeze({ language, level: normalizedLevel, path });
    }

    /** @param {GuardiCurriculumDescriptor | null} descriptor @returns {GuardiCurriculum | null} */
    function readExisting(descriptor) {
        if (!descriptor) return null;
        if (descriptor.exportName) {
            const legacy = /** @type {Record<string, unknown>} */ (root)[descriptor.exportName];
            if (legacy && typeof legacy === 'object') return /** @type {GuardiCurriculum} */ (legacy);
        }
        const registry = root.GUARDI_CURRICULA;
        const value = registry && registry[descriptor.language] && registry[descriptor.language][descriptor.level];
        return value && typeof value === 'object' ? value : null;
    }

    /** @param {string} path @returns {Promise<void>} */
    function loadScript(path) {
        if (loaded.has(path)) return loaded.get(path);
        if (!root.document || typeof root.document.createElement !== 'function') {
            return Promise.reject(new Error('No se puede cargar el currículo en este entorno.'));
        }
        const pending = new Promise((resolveLoad, rejectLoad) => {
            const script = root.document.createElement('script');
            let timeoutId = null;
            let settled = false;

            const cleanup = () => {
                if (timeoutId !== null && typeof root.clearTimeout === 'function') {
                    root.clearTimeout(timeoutId);
                    timeoutId = null;
                }
                script.onload = null;
                script.onerror = null;
                if (script.parentNode && typeof script.parentNode.removeChild === 'function') {
                    script.parentNode.removeChild(script);
                }
            };
            const settle = (callback, error) => {
                if (settled) return;
                settled = true;
                cleanup();
                if (error) callback(error);
                else callback();
            };

            script.src = path;
            script.onload = () => settle(resolveLoad);
            script.onerror = () => {
                const offline = root.navigator && root.navigator.onLine === false;
                const message = offline
                    ? 'No hay conexión a Internet. Conéctate e inténtalo de nuevo para cargar el currículo.'
                    : 'No se pudo cargar el currículo: no se pudo descargar el contenido. Comprueba tu conexión e inténtalo de nuevo.';
                settle(rejectLoad, new Error(message));
            };
            if (typeof root.setTimeout === 'function') {
                timeoutId = root.setTimeout(() => settle(rejectLoad,
                    new Error('La descarga del curso tardó demasiado. Comprueba tu conexión e inténtalo de nuevo.')),
                SCRIPT_LOAD_TIMEOUT_MS);
            }
            (root.document.head || root.document.body).appendChild(script);
        });
        loaded.set(path, pending);
        return pending.catch(error => {
            if (loaded.get(path) === pending) loaded.delete(path);
            throw error;
        });
    }

    /**
     * Validate the structural contract shared by manifest-based curricula.
     * Published units may be a subset while a course is being authored.
     * @param {unknown} value
     * @returns {GuardiValidationResult}
     */
    function validateManifest(value) {
        const errors = [];
        if (!value || typeof value !== 'object' || Array.isArray(value)) {
            return Object.freeze({ valid: false, errors: Object.freeze(['manifest_not_object']) });
        }
        const manifest = /** @type {Record<string, unknown>} */ (value);
        if (typeof manifest.title !== 'string' || !manifest.title.trim()) errors.push('title_required');
        if (typeof manifest.totalUnits !== 'number' || !Number.isInteger(manifest.totalUnits) || manifest.totalUnits < 1) errors.push('totalUnits_invalid');
        if (!Array.isArray(manifest.publishedUnits) || manifest.publishedUnits.length === 0) {
            errors.push('publishedUnits_required');
        }
        if (!Array.isArray(manifest.blocks) || manifest.blocks.length === 0) {
            errors.push('blocks_required');
        }
        if (errors.length) return Object.freeze({ valid: false, errors: Object.freeze(errors) });

        const totalUnits = /** @type {number} */ (manifest.totalUnits);
        const publishedUnits = /** @type {unknown[]} */ (manifest.publishedUnits);
        const blocks = /** @type {unknown[]} */ (manifest.blocks);
        const published = new Set();
        for (const unit of publishedUnits) {
            if (typeof unit !== 'number' || !Number.isInteger(unit) || unit < 1 || unit > totalUnits) errors.push('publishedUnit_invalid:' + unit);
            if (published.has(unit)) errors.push('publishedUnit_duplicate:' + unit);
            published.add(unit);
        }
        const blockIds = new Set();
        const covered = new Set();
        for (const blockValue of blocks) {
            if (!blockValue || typeof blockValue !== 'object' || Array.isArray(blockValue)) {
                errors.push('block_invalid');
                continue;
            }
            const block = /** @type {Record<string, unknown>} */ (blockValue);
            if (typeof block.id !== 'string' || !block.id.trim()) errors.push('block_id_required');
            else {
                if (blockIds.has(block.id)) errors.push('block_id_duplicate:' + block.id);
                blockIds.add(block.id);
            }
            if (typeof block.path !== 'string' || !block.path.startsWith('./languages/') || block.path.includes('..')) {
                errors.push('block_path_invalid:' + String(block.id || 'unknown'));
            }
            if (!Array.isArray(block.units) || block.units.length === 0) {
                errors.push('block_units_required:' + String(block.id || 'unknown'));
                continue;
            }
            const local = new Set();
            const blockUnits = /** @type {unknown[]} */ (block.units);
            for (const unit of blockUnits) {
                if (typeof unit !== 'number' || !Number.isInteger(unit) || unit < 1 || unit > totalUnits) errors.push('block_unit_invalid:' + unit);
                if (local.has(unit)) errors.push('block_unit_duplicate:' + unit);
                if (covered.has(unit)) errors.push('block_unit_overlap:' + unit);
                local.add(unit);
                covered.add(unit);
            }
        }
        for (const unit of published) if (!covered.has(unit)) errors.push('publishedUnit_uncovered:' + unit);
        return Object.freeze({ valid: errors.length === 0, errors: Object.freeze(errors) });
    }

    /** @param {string} language @param {GuardiCefrLevel} level @returns {GuardiCurriculumManifest | null} */
    function readManifest(language, level) {
        const registry = root.GUARDI_CURRICULUM_MANIFESTS;
        return registry && registry[language] && registry[language][level] || null;
    }

    /** @param {GuardiContentDescriptor} descriptor @returns {Promise<GuardiCurriculumManifest>} */
    async function loadManifest(descriptor) {
        let manifest = readManifest(descriptor.language, descriptor.level);
        if (manifest) {
            const validation = validateManifest(manifest);
            if (!validation.valid) throw new Error('El manifiesto curricular no es válido: ' + validation.errors.join(', '));
            return manifest;
        }
        await loadScript(descriptor.path);
        manifest = readManifest(descriptor.language, descriptor.level);
        if (!manifest || !validateManifest(manifest).valid) {
            loaded.delete(descriptor.path);
            throw new Error('El archivo no publicó el currículo esperado: manifiesto no válido.');
        }
        return manifest;
    }

    /** @param {string} language @param {string} level @param {readonly number[]} unitNumbers @returns {Promise<GuardiCurriculum>} */
    async function loadUnits(language, level, unitNumbers) {
        const descriptor = resolveContent(language, level);
        if (!descriptor) throw new Error('El contenido curricular solicitado no está registrado.');
        if (!Array.isArray(unitNumbers) || !unitNumbers.length ||
            unitNumbers.some(number => !Number.isInteger(number) || number < 1) ||
            new Set(unitNumbers).size !== unitNumbers.length) {
            throw new Error('La selección de unidades no es válida.');
        }
        const manifest = await loadManifest(descriptor);
        if (unitNumbers.some(number => number > manifest.totalUnits)) {
            throw new Error('La selección de unidades no es válida.');
        }
        const published = new Set(manifest.publishedUnits);
        if (unitNumbers.some(number => !published.has(number))) {
            throw new Error('Una o más unidades todavía no están publicadas.');
        }
        const blocks = manifest.blocks.filter(block =>
            Array.isArray(block.units) && unitNumbers.some(number => block.units.includes(number))
        );
        const covered = new Set(blocks.flatMap(block => block.units));
        if (unitNumbers.some(number => !covered.has(number)) || blocks.some(block => typeof block.path !== 'string' || !block.path.startsWith('./languages/'))) {
            throw new Error('El manifiesto no cubre las unidades solicitadas.');
        }
        await Promise.all(blocks.map(block => loadScript(block.path)));
        const registry = root.GUARDI_CURRICULUM_BLOCKS;
        const levelBlocks = registry && registry[language] && registry[language][descriptor.level];
        if (!levelBlocks) throw new Error('Los bloques curriculares no se registraron correctamente.');
        const unitsByNumber = new Map();
        for (const block of blocks) {
            const entry = levelBlocks[block.id];
            if (!entry || !Array.isArray(entry.units)) {
                const missingBlock = blocks.find(candidate => candidate.id === block.id);
                if (missingBlock) loaded.delete(missingBlock.path);
                throw new Error('Falta un bloque curricular publicado.');
            }
            for (const unit of entry.units) {
                if (!unit || typeof unit !== 'object' || !Number.isInteger(unit.unitNumber) ||
                    !block.units.includes(unit.unitNumber) || unitsByNumber.has(unit.unitNumber)) {
                    for (const loadedBlock of blocks) loaded.delete(loadedBlock.path);
                    throw new Error('El bloque curricular contiene una unidad inválida o duplicada.');
                }
                unitsByNumber.set(unit.unitNumber, unit);
            }
        }
        const sourceUnits = unitNumbers.map(number => unitsByNumber.get(number));
        if (sourceUnits.some(unit => !unit)) throw new Error('El bloque no contiene todas las unidades declaradas.');
        // PT-BR A2-B2 lesson quizzes must not reveal the key through a fixed answer position.
        // Clone lesson data so repeated loads never rotate the authored source in place.
        const units = language === 'pt-BR' && descriptor.level !== 'A1' ? sourceUnits.map(unit => ({
            ...unit,
            lessons: (unit.lessons || []).map((lesson, lessonIndex) => ({
                ...lesson,
                exercises: (lesson.exercises || []).map((exercise, exerciseIndex) => {
                    if (exercise.type !== 'mc' || !Array.isArray(exercise.options) ||
                        !Number.isInteger(exercise.answer) || exercise.answer < 0 ||
                        exercise.answer >= exercise.options.length) return exercise;
                    let options = exercise.options.slice();
                    const correct = options[exercise.answer];
                    const normalize = value => String(value ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('pt-BR').trim().replace(/\s+/g, ' ');
                    const classify = word => {
                        const target = normalize(word.target);
                        const spanish = normalize(word.esp);
                        if (/\b(ontem|anteontem|hoje|amanha|ontem|depois|antes|sempre|nunca|talvez|enquanto|logo|ainda|recentemente|atualmente|antigamente|semana|mes|ano|fim de semana|proximo|passado|quando eu era)\b/.test(target) ||
                            /\b(ayer|anteayer|hoy|manana|despues|antes|siempre|nunca|quiza|mientras|luego|todavia|recientemente|actualmente|semana|mes|ano|fin de semana|proximo|pasado|cuando era)\b/.test(spanish)) return 'temporal';
                        if (/\b(porque|embora|portanto|contudo|entretanto|apesar|caso|conforme|embora|por isso)\b/.test(target)) return 'connector';
                        if (/(ar|er|ir)$/.test(target) || /(aba|avam|ava|iam|ia|ei|ou|aram|eram|iram|ando|endo|indo|asse|esse|isse)$/.test(target) ||
                            /(ar|er|ir)$/.test(spanish) || /(aba|avam|ava|ia|ia|aron|ieron|ando|iendo)$/.test(spanish)) return 'verb';
                        if (/(avel|ivel|oso|osa|ante|ente|ico|ica|vel)$/.test(target) ||
                            /(able|ible|oso|osa|ante|ente|ico|ica)$/.test(spanish)) return 'adjective';
                        return 'noun';
                    };
                    const correctWord = (unit.vocab || []).find(word => word.id === exercise.vocabId);
                    if (correctWord) {
                        const group = classify(correctWord);
                        const candidatesByMeaning = new Map();
                        (unit.vocab || []).filter(word => word.id !== correctWord.id &&
                            classify(word) === group && normalize(word.esp) !== normalize(correct))
                            .forEach(word => {
                                if (!candidatesByMeaning.has(normalize(word.esp))) candidatesByMeaning.set(normalize(word.esp), word);
                            });
                        const candidates = Array.from(candidatesByMeaning.values());
                        if (candidates.length >= 2) {
                            const seed = unit.unitNumber * 19 + lessonIndex * 7 + exerciseIndex * 5;
                            const first = candidates[seed % candidates.length].esp;
                            const second = candidates[(seed + 1) % candidates.length].esp;
                            options = [correct, first, second];
                        }
                    }
                    const correctIndex = options.findIndex(option => normalize(option) === normalize(correct));
                    if (correctIndex < 0 || new Set(options.map(normalize)).size !== options.length) return exercise;
                    const answerValue = options.splice(correctIndex, 1)[0];
                    const targetIndex = (unit.unitNumber + lessonIndex + exerciseIndex) % (options.length + 1);
                    options.splice(targetIndex, 0, answerValue);
                    return { ...exercise, options, answer: targetIndex };
                })
            }))
        })) : sourceUnits;
        return Object.freeze({
            id: descriptor.level,
            title: manifest.title,
            language,
            totalUnits: manifest.totalUnits,
            units
        });
    }

    /** @param {string} language @param {string} level @returns {Promise<GuardiCurriculum>} */
    async function load(language, level) {
        const descriptor = resolve(language, level);
        if (!descriptor) throw new Error('El currículo solicitado no está disponible.');
        const existing = readExisting(descriptor);
        if (existing) return existing;
        if (descriptor.exportName) {
            await loadScript(descriptor.path);
            const legacy = readExisting(descriptor);
            if (!legacy) {
                loaded.delete(descriptor.path);
                throw new Error('El archivo no publicó el currículo esperado.');
            }
            return legacy;
        }
        let manifest;
        try {
            manifest = await loadManifest(resolveContent(language, level));
        } catch (error) {
            const published = readExisting(descriptor);
            if (published) return published;
            throw error;
        }
        if (!Number.isInteger(manifest.totalUnits) || !Array.isArray(manifest.publishedUnits) || manifest.publishedUnits.length === 0) {
            throw new Error('El nivel todavía no tiene unidades publicadas.');
        }
        const curriculum = await loadUnits(language, level, manifest.publishedUnits);
        const registry = root.GUARDI_CURRICULA || (root.GUARDI_CURRICULA = {});
        registry[language] = registry[language] || {};
        registry[language][descriptor.level] = curriculum;
        return curriculum;
    }


    /** @param {Record<string, unknown> | null} word @param {string} language @returns {GuardiAdaptedVocabulary | null} */
    function adaptVocabulary(word, language) {
        const manager = root.LanguageManager;
        if (!manager || typeof manager.isSupported !== 'function' || !manager.isSupported(language)) return null;
        if (!word || typeof word !== 'object' || Array.isArray(word)) return null;

        const text = typeof word.target === 'string' ? word.target : null;
        const adapted = {
            id: typeof word.id === 'string' ? word.id : null,
            text,
            translation: typeof word.translation === 'string' ? word.translation : (typeof word.esp === 'string' ? word.esp : null),
            example: typeof word.example === 'string' ? word.example : (typeof word.ex === 'string' ? word.ex : null),
            exampleTranslation: typeof word.exampleTranslation === 'string' ? word.exampleTranslation : (typeof word.exEsp === 'string' ? word.exEsp : null)
        };
        for (const field of [
            'reading', 'transliteration', 'pronunciation', 'tokens',
            'grammaticalFunctions', 'forms', 'annotations', 'verification'
        ]) {
            if (Object.prototype.hasOwnProperty.call(word, field)) adapted[field] = word[field];
        }
        return Object.freeze(adapted);
    }

    // Build immutable, language-neutral matching pairs from either legacy or new vocabulary fields.
    /** @param {unknown} words @param {string} language @returns {readonly GuardiMatchingPair[]} */
    function adaptMatchingPairs(words, language) {
        if (!Array.isArray(words)) return Object.freeze([]);
        const pairs = [];
        const seenTargets = new Set();
        const seenTranslations = new Set();
        for (const word of words) {
            const adapted = adaptVocabulary(word, language);
            if (!adapted || typeof adapted.text !== 'string' || !adapted.text.trim() ||
                typeof adapted.translation !== 'string' || !adapted.translation.trim()) continue;
            const target = adapted.text.trim();
            const translation = adapted.translation.trim();
            const targetKey = target.toLocaleLowerCase();
            const translationKey = translation.toLocaleLowerCase();
            if (seenTargets.has(targetKey) || seenTranslations.has(translationKey)) continue;
            seenTargets.add(targetKey);
            seenTranslations.add(translationKey);
            pairs.push(Object.freeze({ target, translation }));
        }
        return Object.freeze(pairs);
    }

    // Read-only-shape adapter for exercise language metadata. It preserves authored
    // exercise fields and never changes answer indexes or acceptance rules.
    /** @param {Record<string, unknown> | null} exercise @param {string} language @returns {Readonly<Record<string, unknown>> | null} */
    function adaptExercise(exercise, language) {
        const manager = root.LanguageManager;
        if (!manager || typeof manager.isSupported !== 'function' || !manager.isSupported(language)) return null;
        if (!exercise || typeof exercise !== 'object' || Array.isArray(exercise)) return null;

        const adapted = { ...exercise };
        adapted.targetLocale = manager.getLocale(language) || 'und';
        const answerLanguage = typeof exercise.answerLanguage === 'string' && exercise.answerLanguage
            ? exercise.answerLanguage
            : exercise.type === 'translate_target_es'
                ? 'es'
                : typeof exercise.type === 'string' && ['fill', 'translate_es_target', 'listen', 'write', 'order'].includes(exercise.type)
                    ? language
                    : null;
        if (answerLanguage) {
            adapted.answerLanguage = answerLanguage;
            adapted.answerLocale = answerLanguage === 'es'
                ? 'es'
                : manager.getLocale(answerLanguage) || adapted.targetLocale;
        }
        return Object.freeze(adapted);
    }

    root.CurriculumLoader = Object.freeze({ levels: LEVELS, resolve, load, loadUnits, validateManifest, adaptVocabulary, adaptExercise, adaptMatchingPairs });
})(typeof window !== 'undefined' ? window : globalThis);
