// @ts-check
(function (root) {
    'use strict';

    /** @type {readonly GuardiCefrLevel[]} */
    const LEVELS = Object.freeze(['A1', 'A2', 'B1', 'B2']);
    /** @type {Readonly<Record<string, Partial<Record<GuardiCefrLevel, string>>>>} */
    const LEGACY_EXPORTS = Object.freeze({
        id: Object.freeze({ A1: 'BAHASA_CURRICULUM_A1', A2: 'BAHASA_CURRICULUM_A2' })
    });
    const loaded = new Map();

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
        return Object.freeze({ language, level: normalizedLevel, path, exportName: LEGACY_EXPORTS[language] && LEGACY_EXPORTS[language][normalizedLevel] || null });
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
            script.src = path;
            script.onload = () => resolveLoad();
            script.onerror = () => rejectLoad(new Error('No se pudo cargar el currículo, incluso sin conexión.'));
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
        if (manifest.unitIndex !== undefined) {
            if (!Array.isArray(manifest.unitIndex) || manifest.unitIndex.length !== totalUnits) {
                errors.push('unitIndex_incomplete');
            } else {
                const indexed = new Set();
                for (const unitValue of manifest.unitIndex) {
                    if (!unitValue || typeof unitValue !== 'object' || Array.isArray(unitValue)) {
                        errors.push('unitIndex_entry_invalid');
                        continue;
                    }
                    const unit = /** @type {Record<string, unknown>} */ (unitValue);
                    if (!Number.isInteger(unit.unitNumber) || /** @type {number} */ (unit.unitNumber) < 1 ||
                        /** @type {number} */ (unit.unitNumber) > totalUnits) errors.push('unitIndex_number_invalid');
                    else {
                        if (indexed.has(unit.unitNumber)) errors.push('unitIndex_number_duplicate:' + unit.unitNumber);
                        indexed.add(/** @type {number} */ (unit.unitNumber));
                    }
                    if (typeof unit.id !== 'string' || !unit.id.trim()) errors.push('unitIndex_id_required');
                    if (typeof unit.title !== 'string' || !unit.title.trim()) errors.push('unitIndex_title_required');
                    if (!Number.isInteger(unit.lessonCount) || /** @type {number} */ (unit.lessonCount) < 1 ||
                        /** @type {number} */ (unit.lessonCount) > 20) errors.push('unitIndex_lessonCount_invalid');
                    if (!Array.isArray(unit.vocab) || /** @type {unknown[]} */ (unit.vocab).some(word =>
                        !word || typeof word !== 'object' || Array.isArray(word) ||
                        typeof /** @type {Record<string, unknown>} */ (word).id !== 'string'
                    )) errors.push('unitIndex_vocab_invalid');
                }
                for (const unit of published) if (!indexed.has(unit)) errors.push('unitIndex_uncovered:' + unit);
            }
        }
        if (manifest.dataHash !== undefined && (typeof manifest.dataHash !== 'string' || !/^[a-f0-9]{64}$/i.test(manifest.dataHash))) {
            errors.push('dataHash_invalid');
        }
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

    /** @param {string} language @param {string} level @returns {Promise<GuardiCurriculum>} */
    async function loadIndex(language, level) {
        const descriptor = resolveContent(language, level);
        if (!descriptor) throw new Error('El índice curricular solicitado no está registrado.');
        const manifest = await loadManifest(descriptor);
        if (!Array.isArray(manifest.unitIndex) || manifest.unitIndex.length !== manifest.totalUnits) {
            throw new Error('El manifiesto no contiene un índice ligero completo.');
        }
        const units = manifest.unitIndex.map(entry => ({
            unitNumber: entry.unitNumber,
            id: entry.id,
            title: entry.title,
            vocab: Array.isArray(entry.vocab) ? entry.vocab : [],
            lessons: Array.from({ length: entry.lessonCount }, (_, index) => ({
                title: 'Lección ' + (index + 1),
                vocabIds: [],
                reviewVocabIds: [],
                exercises: []
            })),
            exercises: [],
            metadataOnly: true
        }));
        return Object.freeze({ id: descriptor.level, title: manifest.title, language, totalUnits: manifest.totalUnits, units });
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
            if (entry.units.length !== block.units.length) throw new Error('El bloque no contiene el número de unidades declarado.');
            entry.units.forEach((unit, index) => {
                if (!unit || typeof unit !== 'object') throw new Error('El bloque contiene una unidad inválida.');
                const unitNumber = Number.isInteger(unit.unitNumber) ? unit.unitNumber : block.units[index];
                if (!Number.isInteger(unitNumber) || !block.units.includes(unitNumber) || unitsByNumber.has(unitNumber)) {
                    throw new Error('El bloque contiene una numeración de unidades inválida.');
                }
                unitsByNumber.set(unitNumber, unit);
            });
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
        if (!Number.isInteger(manifest.totalUnits) || manifest.publishedUnits.length !== manifest.totalUnits) {
            throw new Error('El nivel todavía no tiene todas sus unidades publicadas.');
        }
        const curriculum = await loadUnits(language, level, manifest.publishedUnits);
        const registry = root.GUARDI_CURRICULA || (root.GUARDI_CURRICULA = {});
        registry[language] = registry[language] || {};
        registry[language][descriptor.level] = curriculum;
        return curriculum;
    }


    // Read-only common view for legacy and language-neutral vocabulary records.
    // Indonesian's historical "idn" field is isolated here; new courses use "target".
    /** @param {Record<string, unknown> | null} word @param {string} language @returns {GuardiAdaptedVocabulary | null} */
    function adaptVocabulary(word, language) {
        const manager = root.LanguageManager;
        if (!manager || typeof manager.isSupported !== 'function' || !manager.isSupported(language)) return null;
        if (!word || typeof word !== 'object' || Array.isArray(word)) return null;

        const text = typeof word.target === 'string'
            ? word.target
            : language === 'id' && typeof word.idn === 'string'
                ? word.idn
                : null;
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
            : exercise.type === 'translate_id_es'
                ? 'es'
                : typeof exercise.type === 'string' && ['fill', 'translate_es_id', 'translate_es_target', 'listen', 'write', 'order'].includes(exercise.type)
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

    root.CurriculumLoader = Object.freeze({ levels: LEVELS, resolve, load, loadIndex, loadUnits, validateManifest, adaptVocabulary, adaptExercise, adaptMatchingPairs });
})(typeof window !== 'undefined' ? window : globalThis);
