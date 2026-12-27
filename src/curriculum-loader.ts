(function (root: Window & Record<string, unknown>) {
    'use strict';

    const LEVELS: readonly GuardiCefrLevel[] = Object.freeze(['A1', 'A2', 'B1', 'B2']);
    const loaded = new Map<string, Promise<void>>();
    const SCRIPT_LOAD_TIMEOUT_MS = 30000;

    function isLevel(level: string): level is GuardiCefrLevel {
        return LEVELS.includes(level as GuardiCefrLevel);
    }

    function resolve(language: string, level: string): GuardiCurriculumDescriptor | null {
        const manager = root.LanguageManager;
        const config = manager && manager.getLanguage(language);
        const normalizedLevel = typeof level === 'string' ? level.toUpperCase() : '';
        if (!config || !manager.isAvailable(language) || !isLevel(normalizedLevel)) return null;
        const path = config.curriculum && config.curriculum[normalizedLevel];
        if (!path) return null;
        return Object.freeze({ language, level: normalizedLevel, path, exportName: null });
    }

    function resolveContent(language: string, level: string): GuardiContentDescriptor | null {
        const manager = root.LanguageManager;
        const config = manager && manager.getLanguage(language);
        const normalizedLevel = typeof level === 'string' ? level.toUpperCase() : '';
        if (!config || (typeof manager.isSupported === 'function' && !manager.isSupported(language)) || !isLevel(normalizedLevel)) return null;
        const path = config.curriculum && config.curriculum[normalizedLevel];
        if (typeof path !== 'string' || !path.startsWith('./languages/')) return null;
        return Object.freeze({ language, level: normalizedLevel, path });
    }

    function readExisting(descriptor: GuardiCurriculumDescriptor | null): GuardiCurriculum | null {
        if (!descriptor) return null;
        if (descriptor.exportName) {
            const legacy = root[descriptor.exportName];
            if (legacy && typeof legacy === 'object') return legacy as GuardiCurriculum;
        }
        const registry = root.GUARDI_CURRICULA;
        const value = registry && registry[descriptor.language] && registry[descriptor.language][descriptor.level];
        return value && typeof value === 'object' ? value : null;
    }

    function loadScript(path: string): Promise<void> {
        const cached = loaded.get(path);
        if (cached) return cached;
        if (!root.document || typeof root.document.createElement !== 'function') {
            return Promise.reject(new Error('No se puede cargar el currículo en este entorno.'));
        }
        const pending = new Promise<void>((resolveLoad, rejectLoad) => {
            const script = root.document.createElement('script');
            let timeoutId: number | null = null;
            let settled = false;

            const cleanup = (): void => {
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
            const settle = (callback: (error?: Error) => void, error?: Error): void => {
                if (settled) return;
                settled = true;
                cleanup();
                if (error) callback(error);
                else callback();
            };

            script.src = path;
            script.onload = () => settle(() => resolveLoad());
            script.onerror = () => {
                const offline = root.navigator && root.navigator.onLine === false;
                const message = offline
                    ? 'No hay conexión a Internet. Conéctate e inténtalo de nuevo para cargar el currículo.'
                    : 'No se pudo cargar el currículo: no se pudo descargar el contenido. Comprueba tu conexión e inténtalo de nuevo.';
                settle(error => rejectLoad(error), new Error(message));
            };
            if (typeof root.setTimeout === 'function') {
                timeoutId = root.setTimeout(() => settle(error => rejectLoad(error),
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

    function validateManifest(value: unknown): GuardiValidationResult {
        const errors: string[] = [];
        if (!value || typeof value !== 'object' || Array.isArray(value)) {
            return Object.freeze({ valid: false, errors: Object.freeze(['manifest_not_object']) });
        }
        const manifest = value as Record<string, unknown>;
        if (typeof manifest.title !== 'string' || !manifest.title.trim()) errors.push('title_required');
        if (typeof manifest.totalUnits !== 'number' || !Number.isInteger(manifest.totalUnits) || manifest.totalUnits < 1) errors.push('totalUnits_invalid');
        if (!Array.isArray(manifest.publishedUnits) || manifest.publishedUnits.length === 0) {
            errors.push('publishedUnits_required');
        }
        if (!Array.isArray(manifest.blocks) || manifest.blocks.length === 0) {
            errors.push('blocks_required');
        }
        if (errors.length) return Object.freeze({ valid: false, errors: Object.freeze(errors) });

        const totalUnits = manifest.totalUnits as number;
        const publishedUnits = manifest.publishedUnits as unknown[];
        const blocks = manifest.blocks as unknown[];
        const published = new Set<unknown>();
        for (const unit of publishedUnits) {
            if (typeof unit !== 'number' || !Number.isInteger(unit) || unit < 1 || unit > totalUnits) errors.push('publishedUnit_invalid:' + unit);
            if (published.has(unit)) errors.push('publishedUnit_duplicate:' + unit);
            published.add(unit);
        }
        const blockIds = new Set<string>();
        const covered = new Set<unknown>();
        for (const blockValue of blocks) {
            if (!blockValue || typeof blockValue !== 'object' || Array.isArray(blockValue)) {
                errors.push('block_invalid');
                continue;
            }
            const block = blockValue as Record<string, unknown>;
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
            const local = new Set<unknown>();
            const blockUnits = block.units as unknown[];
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

    function readManifest(language: string, level: GuardiCefrLevel): GuardiCurriculumManifest | null {
        const registry = root.GUARDI_CURRICULUM_MANIFESTS;
        return registry && registry[language] && registry[language][level] || null;
    }

    async function loadManifest(descriptor: GuardiContentDescriptor): Promise<GuardiCurriculumManifest> {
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

    async function loadUnits(language: string, level: string, unitNumbers: readonly number[]): Promise<GuardiCurriculum> {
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
        const unitsByNumber = new Map<number, GuardiCurriculumUnit>();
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
        const sourceUnits = unitNumbers.map(number => {
            const unit = unitsByNumber.get(number);
            if (!unit) throw new Error('El bloque no contiene todas las unidades declaradas.');
            return unit;
        });
        const units = language === 'pt-BR' && descriptor.level !== 'A1' ? sourceUnits.map(unit => {
            const unitNumber = typeof unit.unitNumber === 'number' ? unit.unitNumber : 0;
            const lessons = Array.isArray(unit.lessons) ? unit.lessons as Array<Record<string, unknown>> : [];
            return {
                ...unit,
                lessons: lessons.map((lesson, lessonIndex) => {
                    const exercises = Array.isArray(lesson.exercises) ? lesson.exercises as Array<Record<string, unknown>> : [];
                    return {
                        ...lesson,
                        exercises: exercises.map((exercise, exerciseIndex) => {
                            if (exercise.type !== 'mc' || !Array.isArray(exercise.options) ||
                                typeof exercise.answer !== 'number' || !Number.isInteger(exercise.answer) || exercise.answer < 0 ||
                                exercise.answer >= exercise.options.length) return exercise;
                            let options = (exercise.options as unknown[]).slice();
                            const correct = options[exercise.answer];
                            const normalize = (value: unknown): string => String(value ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('pt-BR').trim().replace(/\s+/g, ' ');
                            const classify = (word: GuardiCurriculumVocabulary): string => {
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
                            const vocab = unit.vocab || [];
                            const correctWord = vocab.find(word => word.id === exercise.vocabId);
                            if (correctWord) {
                                const group = classify(correctWord);
                                const candidatesByMeaning = new Map<string, GuardiCurriculumVocabulary>();
                                vocab.filter(word => word.id !== correctWord.id &&
                                    classify(word) === group && normalize(word.esp) !== normalize(correct))
                                    .forEach(word => {
                                        if (!candidatesByMeaning.has(normalize(word.esp))) candidatesByMeaning.set(normalize(word.esp), word);
                                    });
                                const candidates = Array.from(candidatesByMeaning.values());
                                if (candidates.length >= 2) {
                                    const seed = unitNumber * 19 + lessonIndex * 7 + exerciseIndex * 5;
                                    const first = candidates[seed % candidates.length].esp;
                                    const second = candidates[(seed + 1) % candidates.length].esp;
                                    options = [correct, first, second];
                                }
                            }
                            const correctIndex = options.findIndex(option => normalize(option) === normalize(correct));
                            if (correctIndex < 0 || new Set(options.map(normalize)).size !== options.length) return exercise;
                            const answerValue = options.splice(correctIndex, 1)[0];
                            const targetIndex = (unitNumber + lessonIndex + exerciseIndex) % (options.length + 1);
                            options.splice(targetIndex, 0, answerValue);
                            return { ...exercise, options, answer: targetIndex };
                        })
                    };
                })
            };
        }) : sourceUnits;
        return Object.freeze({
            id: descriptor.level,
            title: manifest.title,
            language,
            totalUnits: manifest.totalUnits,
            units
        });
    }

    async function load(language: string, level: string): Promise<GuardiCurriculum> {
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
        let manifest: GuardiCurriculumManifest;
        try {
            const contentDescriptor = resolveContent(language, level);
            if (!contentDescriptor) throw new Error('El contenido curricular solicitado no está registrado.');
            manifest = await loadManifest(contentDescriptor);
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

    function adaptVocabulary(word: unknown, language: string): GuardiAdaptedVocabulary | null {
        const manager = root.LanguageManager;
        if (!manager || typeof manager.isSupported !== 'function' || !manager.isSupported(language)) return null;
        if (!word || typeof word !== 'object' || Array.isArray(word)) return null;

        const record = word as Record<string, unknown>;
        const text = typeof record.target === 'string' ? record.target : null;
        const adapted: Record<string, unknown> = {
            id: typeof record.id === 'string' ? record.id : null,
            text,
            translation: typeof record.translation === 'string' ? record.translation : (typeof record.esp === 'string' ? record.esp : null),
            example: typeof record.example === 'string' ? record.example : (typeof record.ex === 'string' ? record.ex : null),
            exampleTranslation: typeof record.exampleTranslation === 'string' ? record.exampleTranslation : (typeof record.exEsp === 'string' ? record.exEsp : null)
        };
        for (const field of [
            'reading', 'transliteration', 'pronunciation', 'tokens',
            'grammaticalFunctions', 'forms', 'annotations', 'verification'
        ]) {
            if (Object.prototype.hasOwnProperty.call(record, field)) adapted[field] = record[field];
        }
        return Object.freeze(adapted) as unknown as GuardiAdaptedVocabulary;
    }

    function adaptMatchingPairs(words: unknown, language: string): readonly GuardiMatchingPair[] {
        if (!Array.isArray(words)) return Object.freeze([]);
        const pairs: GuardiMatchingPair[] = [];
        const seenTargets = new Set<string>();
        const seenTranslations = new Set<string>();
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

    function adaptExercise(exercise: unknown, language: string): Readonly<Record<string, unknown>> | null {
        const manager = root.LanguageManager;
        if (!manager || typeof manager.isSupported !== 'function' || !manager.isSupported(language)) return null;
        if (!exercise || typeof exercise !== 'object' || Array.isArray(exercise)) return null;

        const source = exercise as Record<string, unknown>;
        const adapted: Record<string, unknown> = { ...source };
        adapted.targetLocale = manager.getLocale(language) || 'und';
        const answerLanguage = typeof source.answerLanguage === 'string' && source.answerLanguage
            ? source.answerLanguage
            : source.type === 'translate_target_es'
                ? 'es'
                : typeof source.type === 'string' && ['fill', 'translate_es_target', 'listen', 'write', 'order'].includes(source.type)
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
})(typeof window !== 'undefined' ? window as unknown as Window & Record<string, unknown> : globalThis as unknown as Window & Record<string, unknown>);
