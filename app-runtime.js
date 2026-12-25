/* Guardi application runtime. Extracted from index.html without logic changes. */


        const GUIDED_WRITING_CHECKLISTS = Object.freeze({
            'a1_u8|Escribe dos frases sobre tu rutina.': [
                'Escribí al menos dos frases completas sobre mi rutina.',
                'Incluí una expresión temporal, como hari ini, besok o setiap hari.',
                'Comprobé que cada frase comunica una idea clara.'
            ],
            'a1_u8|Tarea integradora: preséntate, pide una bebida, pregunta el precio y describe tu rutina.': [
                'Me presenté con mi nombre y, si quiero, mi lugar de origen.',
                'Incluí un pedido de bebida cortés.',
                'Pregunté el precio con Berapa harganya?',
                'Añadí una frase sobre mi rutina con una expresión temporal.'
            ],
            'a1_u10|Escribe un diálogo completo: pide té, pregunta el precio, recibe la respuesta y paga en efectivo.': [
                'Incluí el pedido de té y una expresión cortés.',
                'Pregunté el precio.',
                'Incluí una respuesta del vendedor con un precio.',
                'Indiqué que pago en efectivo y cerré el diálogo con cortesía.'
            ],
            'a1_u10|Completa un diálogo de compra con precio, pago de diez mil rupias y devolución del cambio.': [
                'El vendedor indicó un precio de cinco mil rupias.',
                'El comprador pagó diez mil rupias.',
                'El vendedor devolvió cinco mil rupias de cambio.',
                'El diálogo incluye el agradecimiento o cierre correspondiente.'
            ],
            'a1_u10|Escribe otro diálogo breve para comprar té. Incluye una pregunta por el precio y una respuesta de treinta y dos mil rupias.': [
                'Incluí el pedido de té.',
                'Pregunté cuánto cuesta.',
                'El vendedor indicó treinta y dos mil rupias.',
                'Cerré la compra con una respuesta adecuada.'
            ]
        });

        function getGuidedWritingChecklist(exercise, unit) {
            const key = String(unit && unit.id || '') + '|' + String(exercise && exercise.prompt || '');
            return GUIDED_WRITING_CHECKLISTS[key] || [
                '¿Respondí a la situación que plantea la consigna?',
                '¿Incluí el vocabulario o la estructura que sugiere la pista?',
                '¿Revisé el orden de las palabras y la escritura?'
            ];
        }

        const WrittenResponse = (() => {
            const STORAGE_KEY = 'bahasaStudioWrittenAnswerReviewLog';
            const LIMIT = 300;
            function normalize(value, language = 'pt-BR') {
                let text = String(value ?? '').normalize('NFKC').toLowerCase();
                text = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');
                text = text.replace(/[‘’‛ʼ＇\x60]/g, "'").replace(/[“”„‟«»"]/g, ' ');
                text = text.replace(/[.,!?¿¡;:…()[\]{}]/g, ' ').replace(/\s+/g, ' ').trim();
                return text.replace(/'/g, '');
            }
            function singleWordDifference(input, expected) {
                const words = value => String(value ?? '').replace(/[.,!?¿¡;:…()[\]{}]/g, ' ').trim().split(/\s+/).filter(Boolean);
                const inputWords = words(input);
                const expectedWords = words(expected);
                if (!inputWords.length || inputWords.length !== expectedWords.length) return null;
                let mismatch = -1;
                for (let index = 0; index < inputWords.length; index++) {
                    if (normalize(inputWords[index]) === normalize(expectedWords[index])) continue;
                    if (mismatch !== -1) return null;
                    mismatch = index;
                }
                return mismatch === -1 ? null : { input: inputWords[mismatch], expected: expectedWords[mismatch] };
            }
            function oneCharacterApart(a, b) {
                if (a === b || Math.abs(a.length - b.length) > 1 || Math.min(a.length, b.length) < 5) return false;
                let i=0,j=0,edits=0;
                while(i<a.length&&j<b.length){
                    if(a[i]===b[j]){i++;j++;continue;}
                    if(++edits>1)return false;
                    if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++;}
                }
                if(i<a.length||j<b.length)edits++;
                return edits===1;
            }
            function optionalVariants(answer, words, language) {
                let variants=[answer];
                for(const optional of (Array.isArray(words)?words:[]).map(w=>normalize(w,language)).filter(Boolean)){
                    const expanded=[];
                    for(const value of variants){
                        expanded.push(value);
                        const without=value.split(' ').filter(token=>token!==optional).join(' ');
                        if(without!==value)expanded.push(without);
                    }
                    variants=[...new Set(expanded)];
                }
                return variants;
            }
            function compare(input, exercise) {
                const language=exercise.answerLanguage||exercise.answerLocale||(exercise.type==='translate_target_es'?'es':(LanguageManager.getLocale(LanguageManager.getActiveLanguage())||'pt-BR'));
                const normalizedInput=normalize(input,language);
                const alternatives=Array.isArray(exercise.acceptedAnswers)?exercise.acceptedAnswers
                    .filter(item=>typeof item==='string'||(item&&typeof item.text==='string'&&(!item.status||item.status==='approved')))
                    .map(item=>typeof item==='string'?item:item.text):[];
                const candidates=[typeof exercise.answer==='string'?exercise.answer:'',...alternatives]
                    .flatMap(answer=>optionalVariants(normalize(answer,language),exercise.optionalWords,language)).filter(Boolean);
                if(candidates.includes(normalizedInput))return{status:'correct',normalizedInput,expected:exercise.answer||''};
                const inputWords=normalizedInput.split(' ').filter(Boolean);
                for(const candidate of candidates){
                    const expectedWords=candidate.split(' ').filter(Boolean);
                    if(inputWords.length!==expectedWords.length)continue;
                    let changed=-1;
                    for(let i=0;i<inputWords.length;i++){
                        if(inputWords[i]===expectedWords[i])continue;
                        if(changed!==-1||!oneCharacterApart(inputWords[i],expectedWords[i])){changed=-2;break;}
                        changed=i;
                    }
                    if(changed>=0)return{status:'typo',normalizedInput,expected:candidate,correction:candidate};
                }
                const difference=singleWordDifference(input,exercise.answer);
                return{status:'incorrect',normalizedInput,expected:exercise.answer||'',...(difference?{difference}:{})};
            }
            function read(){
                try{const value=JSON.parse(window.localStorage.getItem(STORAGE_KEY)||'[]');return Array.isArray(value)?value:[];}
                catch(_){return[];}
            }
            function record(entry){
                try{
                    const entries=read();
                    const old=entries.find(item=>item.exerciseId===entry.exerciseId&&item.normalizedText===entry.normalizedText&&item.type===entry.type);
                    const date=entry.date||new Date().toISOString();
                    if(old){old.count=(Number(old.count)||1)+1;old.date=date;old.originalText=entry.originalText;}
                    else entries.push({...entry,date,count:1});
                    window.localStorage.setItem(STORAGE_KEY,JSON.stringify(entries.slice(-LIMIT)));
                }catch(_){/* Logging must never interrupt a lesson. */}
            }
            function recordResult(result,entry){
                if(result.status==='correct')return;
                record({...entry,type:result.status==='typo'?'accepted-typo':'rejected'});
            }
            function recordIssue(entry){
                record({...entry,type:'reported-issue',issueCategory:'exercise-content',normalizedText:''});
            }
            function clear(){try{window.localStorage.removeItem(STORAGE_KEY);}catch(_){}}
            function exportLog(){
                try{
                    const blob=new Blob([JSON.stringify(read(),null,2)],{type:'application/json'});
                    const url=URL.createObjectURL(blob);
                    const link=document.createElement('a');
                    link.href=url;link.download='bahasa-studio-respuestas-y-errores.json';
                    document.body.appendChild(link);link.click();link.remove();URL.revokeObjectURL(url);
                }catch(_){}
            }
            function clearWithConfirmation(){
                try{if(window.confirm('¿Borrar el registro local de respuestas y errores reportados? Esta acción no afecta tu progreso.'))clear();}catch(_){}
            }
            return{STORAGE_KEY,LIMIT,normalize,compare,read,record,recordResult,recordIssue,clear,exportLog,clearWithConfirmation};
        })();
        window.WrittenResponse = WrittenResponse;

        /* 1. MOTOR BASE DE DATOS (IndexedDB) */
        const DB = {
            dbName: 'BahasaStudio3DB',
            version: 1,
            db: null,
            activeLanguage: 'pt-BR',
            setActiveLanguage(code) {
                if (!LanguageManager.isSupported(code)) throw new Error('Código de idioma no soportado.');
                this.activeLanguage = code;
            },
            scopedKey(store, key, language = this.activeLanguage) {
                return ProgressNamespace.storageKey(store, key, language);
            },
            belongsToLanguage(store, key, language = this.activeLanguage) {
                return ProgressNamespace.belongsToLanguage(store, key, language);
            },
            logicalKey(store, key, language = this.activeLanguage) {
                return ProgressNamespace.logicalKey(store, key, language);
            },
            init() {
                return new Promise((resolve, reject) => {
                    const req = indexedDB.open(this.dbName, this.version);
                    req.onupgradeneeded = (e) => {
                        const db = e.target.result;
                        if (!db.objectStoreNames.contains('progress')) db.createObjectStore('progress', { keyPath: 'id' });
                        if (!db.objectStoreNames.contains('srs')) db.createObjectStore('srs', { keyPath: 'wordId' });
                        if (!db.objectStoreNames.contains('settings')) db.createObjectStore('settings', { keyPath: 'key' });
                    };
                    req.onsuccess = (e) => { this.db = e.target.result; resolve(); };
                    req.onerror = (e) => reject(e);
                });
            },
            async get(store, key) {
                return new Promise((resolve) => {
                    const tx = this.db.transaction(store, 'readonly');
                    const req = tx.objectStore(store).get(this.scopedKey(store, key));
                    req.onsuccess = () => resolve(req.result ? req.result.val : null);
                    req.onerror = () => resolve(null);
                });
            },
            async set(store, key, val) {
                return this.setMany(store, [{ key, val }]);
            },
            async setMany(store, entries) {
                return new Promise((resolve, reject) => {
                    const tx = this.db.transaction(store, 'readwrite');
                    const objectStore = tx.objectStore(store);
                    for (const entry of entries) {
                        const key = this.scopedKey(store, entry.key);
                        objectStore.put({ id: key, wordId: key, key, val: entry.val });
                    }
                    tx.oncomplete = () => resolve();
                    tx.onerror = () => reject(tx.error || new Error('No se pudo guardar en IndexedDB.'));
                    tx.onabort = () => reject(tx.error || new Error('La transacción de guardado fue cancelada.'));
                });
            },
            async delete(store, key) {
                return new Promise((resolve, reject) => {
                    const tx = this.db.transaction(store, 'readwrite');
                    tx.objectStore(store).delete(this.scopedKey(store, key));
                    tx.oncomplete = () => resolve();
                    tx.onerror = () => reject(tx.error || new Error('No se pudo eliminar el dato.'));
                    tx.onabort = () => reject(tx.error || new Error('Se canceló la eliminación.'));
                });
            },
            async getAll(store) {
                return new Promise((resolve, reject) => {
                    const tx = this.db.transaction(store, 'readonly');
                    const req = tx.objectStore(store).getAll();
                    req.onsuccess = () => {
                        const records = req.result || [];
                        resolve(ProgressNamespace.filterRecords(store, records, this.activeLanguage));
                    };
                    req.onerror = () => reject(req.error || new Error('No se pudieron leer los datos.'));
                });
            },
            async replaceBackupData(data) {
                return new Promise((resolve, reject) => {
                    const tx = this.db.transaction(['srs', 'settings'], 'readwrite');
                    const srsStore = tx.objectStore('srs');
                    const settingsStore = tx.objectStore('settings');
                    const language = LanguageManager.isSupported(data.language) ? data.language : 'pt-BR';
                    const putSetting = (key, val) => {
                        const scoped = this.scopedKey('settings', key, language);
                        settingsStore.put({ id: scoped, wordId: scoped, key: scoped, val });
                    };
                    const cursorRequest = srsStore.openCursor();
                    cursorRequest.onsuccess = () => {
                        const cursor = cursorRequest.result;
                        if (cursor) {
                            if (this.belongsToLanguage('srs', cursor.key, language)) cursor.delete();
                            cursor.continue();
                            return;
                        }
                        // Write only after the cursor has deleted this language's old records.
                        // This prevents a later cursor delete from erasing the freshly imported values.
                        for (const item of data.srs) {
                            const key = this.scopedKey('srs', item.key, language);
                            srsStore.put({ id: key, wordId: key, key, val: item.val });
                        }
                    };
                    putSetting('userXp', data.xp);
                    putSetting('completedUnits', data.completedUnits);
                    putSetting('completedLessons', data.completedLessons || []);
                    putSetting('customUnits', data.customUnits);
                    putSetting('syllabusPos', data.syllabusPos);
                    putSetting('studyActivity', data.studyActivity || StudyActivity.createDefault());
                    settingsStore.put({ id: 'activeLanguage', wordId: 'activeLanguage', key: 'activeLanguage', val: language });
                    tx.oncomplete = () => resolve();
                    tx.onerror = () => reject(tx.error || new Error('No se pudo restaurar la copia.'));
                    tx.onabort = () => reject(tx.error || new Error('Se canceló la restauración.'));
                });
            }
        };

        /* 2. CURRÍCULOS POR IDIOMA: se cargan bajo demanda desde el registro activo. */
        const CourseData = {
            // Curriculum data is loaded from the active language registry at startup.
            levels: ['A1', 'A2', 'B1', 'B2'].map(id => ({ id, units: [] }))
        };

        function buildUnitAssessmentItems(unit) {
            if (!unit || !Array.isArray(unit.vocab) || unit.vocab.length < 3) return [];
            const language = LanguageManager.getActiveLanguage();
            const adapted = unit.vocab.map(word => ({ word, vocabulary: CurriculumLoader.adaptVocabulary(word, language) }))
                .filter(entry => entry.vocabulary && entry.vocabulary.text && entry.vocabulary.translation);
            const meanings = [...new Set(adapted.map(entry => entry.vocabulary.translation.trim()).filter(Boolean))];
            return adapted.map((entry, index) => {
                const target = entry.vocabulary.text, translation = entry.vocabulary.translation;
                const distractors = meanings.filter(meaning => meaning !== translation);
                const options = distractors.slice(index % Math.max(1, distractors.length), index % Math.max(1, distractors.length) + 3);
                const answer = index % (options.length + 1);
                options.splice(answer, 0, translation);
                return { vocabId: entry.word.id, type: 'mc', prompt: '¿Qué significa «' + target + '»?', options, answer,
                    explanation: '«' + target + '» significa «' + translation + '».' };
            });
        }

        function shuffleArray(items, random = Math.random) {
            const shuffled = Array.from(items || []);
            for (let index = shuffled.length - 1; index > 0; index--) {
                const swapIndex = Math.floor(random() * (index + 1));
                [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
            }
            return shuffled;
        }

        function shuffleOrderWords(words, correctOrder, random = Math.random) {
            const shuffled = shuffleArray(words, random);
            const expected = Array.isArray(correctOrder) ? correctOrder : words;
            if (shuffled.length > 1 && shuffled.length === expected.length &&
                shuffled.every((word, index) => word === expected[index])) {
                const swapIndex = shuffled.findIndex((word, index) => index > 0 && word !== shuffled[0]);
                if (swapIndex > 0) {
                    [shuffled[0], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[0]];
                }
            }
            return shuffled;
        }

        function buildUnitLessons(unit) {
            if (!unit || !Array.isArray(unit.vocab) ||
                (!unit.vocab.length && !(Array.isArray(unit.lessons) && unit.lessons.length))) return [];
            const vocabularyById = new Map(CourseData.levels.flatMap(level => level.units)
                .flatMap(entry => entry.vocab || []).map(word => [word.id, word]));
            if (Array.isArray(unit.lessons) && unit.lessons.length) {
                return unit.lessons.map((lesson, index) => {
                    const lessonVocab = (lesson.vocabIds || []).map(id => vocabularyById.get(id)).filter(Boolean);
                    const reviewVocab = (lesson.reviewVocabIds || []).map(id => vocabularyById.get(id)).filter(Boolean);
                    return { index, title: lesson.title || 'Lección ' + (index + 1), newVocab: lessonVocab,
                        reviewVocab, vocab: [...reviewVocab, ...lessonVocab],
                        grammar: [lesson.objective, lesson.grammar].filter(Boolean).join(' '),
                        exercises: Array.isArray(lesson.exercises) ? lesson.exercises : [] };
                });
            }
            const language = LanguageManager.getActiveLanguage();
            const locale = LanguageManager.getLocale(language) || 'und';
            const adapted = unit.vocab.map(word => ({ word, vocabulary: CurriculumLoader.adaptVocabulary(word, language) }))
                .filter(entry => entry.vocabulary && entry.vocabulary.text && entry.vocabulary.translation);
            const authoredExercises = Array.isArray(unit.exercises) ? unit.exercises.slice() : [];
            const practiced = new Set(authoredExercises.map(exercise => exercise.vocabId));
            const reinforcement = adapted.filter(entry => !practiced.has(entry.word.id)).map((entry, index) => {
                const target = entry.vocabulary.text, translation = entry.vocabulary.translation;
                if (index % 2 === 0) {
                    const meanings = [...new Set(adapted.map(item => item.vocabulary.translation).filter(value => value !== translation))].slice(0, 3);
                    const options = shuffleArray([translation, ...meanings]);
                    return { vocabId: entry.word.id, type: 'mc', generated: true,
                        prompt: '¿Qué significa «' + target + '»?', options, answer: options.indexOf(translation),
                        explanation: '«' + target + '» significa «' + translation + '».' };
                }
                return { vocabId: entry.word.id, type: 'fill', generated: true,
                    prompt: 'Traduce al idioma objetivo: «' + translation + '»', answer: target, answerLocale: locale,
                    explanation: 'La respuesta es «' + target + '» («' + translation + '»).' };
            });
            return [{ index: 0, title: 'Lección única', newVocab: unit.vocab, reviewVocab: [],
                vocab: unit.vocab, grammar: unit.grammar || '', exercises: [...authoredExercises, ...reinforcement] }];
        }

        function unitLessonProgressKey(unitId, lessonIndex) {
            return String(unitId) + '::' + String(lessonIndex);
        }

        function isUnitAssessmentPassed(correct, total) {
            return total > 0 && correct / total >= 0.8;
        }

        function hasUnitFinalAssessment(level, unit) {
            return Boolean(level && ['A1', 'B1'].includes(level.id) && buildUnitAssessmentItems(unit).length);
        }

        function getUnitProgressState(level, unit, completedUnits = App.completedUnits, completedLessons = App.completedLessons) {
            const lessons = buildUnitLessons(unit);
            const approved = Array.isArray(completedUnits) && completedUnits.includes(unit.id);
            const completedLessonCount = approved ? lessons.length : lessons.filter(lesson =>
                Array.isArray(completedLessons) && completedLessons.includes(unitLessonProgressKey(unit.id, lesson.index))
            ).length;
            const allLessonsComplete = lessons.length > 0 && completedLessonCount === lessons.length;
            const requiresAssessment = hasUnitFinalAssessment(level, unit);
            return {
                lessons,
                completedLessonCount,
                allLessonsComplete,
                requiresAssessment,
                completed: approved || (allLessonsComplete && !requiresAssessment),
                approved
            };
        }

        function getEmergencyUnitSkips() {
            try {
                const id = localStorage.getItem('bahasaStudioUnitSkipId');
                return id ? [id] : [];
            } catch (error) {
                return [];
            }
        }

        function isUnitUnlocked(level, unit, completedUnits = App.completedUnits, completedLessons = App.completedLessons, skipIds = getEmergencyUnitSkips()) {
            if (!level) return false;
            if (level.id === 'A2' && !A2_RELEASE_ENABLED) return false;
            const progress = getUnitProgressState(level, unit, completedUnits, completedLessons);
            if (progress.completed || (level.id !== 'B2' && Array.isArray(skipIds) && skipIds.includes(unit.id))) return true;
            const levels = CourseData.levels;
            const levelIndex = levels.findIndex(entry => entry.id === level.id);
            const unitIndex = level.units.findIndex(entry => entry.id === unit.id);
            if (levelIndex < 0 || unitIndex < 0) return false;
            if (level.id === 'B2') {
                const previousLevel = levels[levelIndex - 1];
                const previousUnit = previousLevel && previousLevel.units[previousLevel.units.length - 1];
                if (unitIndex === 0) return Boolean(previousUnit && getUnitProgressState(previousLevel, previousUnit, completedUnits, completedLessons).completed);
                return unitIndex > 0 && getUnitProgressState(level, level.units[unitIndex - 1], completedUnits, completedLessons).completed;
            }
            if (unitIndex > 0) {
                return getUnitProgressState(level, level.units[unitIndex - 1], completedUnits, completedLessons).completed;
            }
            if (levelIndex === 0) return true;
            const previousLevel = levels[levelIndex - 1];
            const previousUnit = previousLevel.units[previousLevel.units.length - 1];
            return Boolean(previousUnit && getUnitProgressState(previousLevel, previousUnit, completedUnits, completedLessons).completed);
        }

        function getCurrentLearningLevelId(completedUnits = App.completedUnits, completedLessons = App.completedLessons, skipIds = getEmergencyUnitSkips()) {
            const skippedUnit = Array.isArray(skipIds) && skipIds.length ? CourseData.levels.find(level => level.units.some(unit => unit.id === skipIds[0])) : null;
            if (skippedUnit && skippedUnit.id !== 'B2' && (skippedUnit.id !== 'A2' || A2_RELEASE_ENABLED)) return skippedUnit.id;
            let lastCompletedLevel = 'A1';
            for (let index = 0; index < CourseData.levels.length; index++) {
                const level = CourseData.levels[index];
                if (level.id === 'A2' && !A2_RELEASE_ENABLED) continue;
                if (level.id === 'B2') {
                    const previousLevel = CourseData.levels[index - 1];
                    const previousUnit = previousLevel && previousLevel.units[previousLevel.units.length - 1];
                    return previousUnit && getUnitProgressState(previousLevel, previousUnit, completedUnits, completedLessons).completed
                        ? 'B2' : lastCompletedLevel;
                }
                const current = level.units.find(unit =>
                    isUnitUnlocked(level, unit, completedUnits, completedLessons) &&
                    !getUnitProgressState(level, unit, completedUnits, completedLessons).completed
                );
                if (current) return level.id;
                if (level.units.length && level.units.every(unit =>
                    getUnitProgressState(level, unit, completedUnits, completedLessons).completed
                )) lastCompletedLevel = level.id;
            }
            return lastCompletedLevel;
        }

        function syncLearningLevelAfterUnitCompletion(unitId) {
            const level = CourseData.levels.find(entry => entry.units.some(unit => unit.id === unitId));
            if (!level || !level.units.length || level.units[level.units.length - 1].id !== unitId) return false;
            const nextLevelId = getCurrentLearningLevelId();
            if (nextLevelId === level.id) return false;
            App.selectedLearningLevel = nextLevelId;
            return true;
        }


        /* 3. AUDIO Y AUDIO FALLBACK */
        // Legacy vocabulary IDs retained in SRS/backup records after curriculum deduplication.
        // This compatibility map does not change the IndexedDB schema or backup format.
        const LEGACY_SRS_ID_ALIASES = Object.freeze({
            v24: 'v53', v25: 'v46', v26: 'v47', v27: 'v48', v28: 'v49',
            v33: 'v101', v39: 'v50',
            v109: 'v21', v110: 'v22', v117: 'v30', v118: 'v31',
            v121: 'v36', v123: 'v44'
        });

        /* 4. MOTOR DE REPASO ESPACIADO SM-2 */
        // Merge persisted SRS snapshots for duplicate headwords. Mirrored snapshots
        // are counted once; distinct legacy states contribute their counters, while the
        // most recently reviewed state supplies the scheduling fields.
        function mergeSrsRecords(records, wordId) {
            if (!records.length) return null;
            const unique = new Map();
            for (const item of records) {
                const signature = JSON.stringify([
                    item.attempts || 0, item.correct || 0, item.incorrect || 0,
                    item.lastReviewed ?? null, item.interval || 0, item.repetition || 0,
                    item.efactor ?? 2.5, item.nextReview ?? null,
                    item.savedForReview === true, item.markedAt ?? null, item.lastQuality ?? null
                ]);
                if (!unique.has(signature)) unique.set(signature, item);
            }
            const histories = [...unique.values()];
            const latest = histories.reduce((best, item) =>
                (item.lastReviewed || 0) > (best.lastReviewed || 0) ? item : best, histories[0]);
            const latestStatus = histories.reduce((best, item) => {
                const bestAt = Number.isSafeInteger(best.markedAt) && best.markedAt >= 0
                    ? best.markedAt : (best.lastReviewed || 0);
                const itemAt = Number.isSafeInteger(item.markedAt) && item.markedAt >= 0
                    ? item.markedAt : (item.lastReviewed || 0);
                return itemAt > bestAt ? item : best;
            }, histories[0]);
            return {
                ...latest,
                wordId,
                savedForReview: latestStatus.savedForReview === true,
                lastQuality: latestStatus.lastQuality ?? latest.lastQuality,
                attempts: histories.reduce((sum, item) => sum + (item.attempts || 0), 0),
                correct: histories.reduce((sum, item) => sum + (item.correct || 0), 0),
                incorrect: histories.reduce((sum, item) => sum + (item.incorrect || 0), 0)
            };
        }

        const SRSEngine = {
            activeQueue: [],
            currentIndex: 0,
            sessionStats: { correct: 0, incorrect: 0 },
            sessionNumber: 0,
            maxSessionItems: 15,
            isGrading: false,

            getA1Vocabulary() {
                const a1 = CourseData.levels.find(level => level.id === 'A1');
                if (!a1) return [];
                const seen = new Set();
                return a1.units.flatMap(unit => unit.vocab || []).filter(v => {
                    if (!v || !v.id || seen.has(v.id)) return false;
                    seen.add(v.id);
                    return true;
                });
            },

            async markForReview(wordId) {
                if (!wordId) return false;
                const knownWord = getLearningLevels().flatMap(level => level.units.flatMap(unit => unit.vocab || []))
                    .find(word => word && word.id === wordId);
                if (!knownWord) return false;
                const item = await this.getMergedSrsItem(wordId) || {
                    wordId, interval: 0, repetition: 0, efactor: 2.5,
                    nextReview: Date.now(), attempts: 0, correct: 0, incorrect: 0, lastReviewed: null
                };
                item.savedForReview = true;
                item.markedAt = Date.now();
                await this.saveAttemptForDuplicateWords(wordId, item);
                return true;
            },

            async recordAttempt(wordId, quality) {
                if (!wordId) return;
                const item = await this.getMergedSrsItem(wordId) || {
                    wordId: wordId, interval: 0, repetition: 0, efactor: 2.5,
                    nextReview: Date.now(), attempts: 0, correct: 0, incorrect: 0, lastReviewed: null
                };
                item.savedForReview = false;
                item.lastQuality = quality;
                const prev = item.lastReviewed;
                const now = Date.now();
                item.markedAt = now;
                item.attempts = (item.attempts || 0) + 1;
                item.correct = (item.correct || 0) + (quality >= 3 ? 1 : 0);

                if (quality >= 3 && prev !== null && prev !== undefined &&
                    now - prev >= 0 && now - prev < 12 * 60 * 60 * 1000) {
                    item.repetition = Math.max(1, item.repetition || 0);
                    item.interval = Math.max(1, item.interval || 0);
                    item.lastReviewed = now;
                    item.nextReview = now + (item.interval * 86400000);
                    await this.saveAttemptForDuplicateWords(wordId, item);
                    return;
                }

                item.incorrect = (item.incorrect || 0) + (quality < 3 ? 1 : 0);
                item.lastReviewed = now;

                if (quality >= 3) {
                    if (item.repetition === 0) item.interval = 1;
                    else if (item.repetition === 1) item.interval = 6;
                    else item.interval = Math.max(1, Math.round(item.interval * item.efactor));
                    item.repetition += 1;
                } else {
                    item.repetition = 0;
                    item.interval = 1;
                }

                item.efactor = item.efactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
                if (item.efactor < 1.3) item.efactor = 1.3;
                item.nextReview = Date.now() + (item.interval * 86400000);
                await this.saveAttemptForDuplicateWords(wordId, item);
            },

            async getDuplicateWordIds(wordId) {
                const allWords = getLearningLevels().flatMap(level => level.units.flatMap(unit => unit.vocab || []));
                const sourceWord = allWords.find(word => word.id === wordId);
                const language = LanguageManager.getActiveLanguage();
                const key = String(adaptSrsVocabulary(sourceWord, language)?.text || '').trim().toLocaleLowerCase();
                const matchingIds = key
                    ? allWords.filter(word => String(adaptSrsVocabulary(word, language)?.text || '').trim().toLocaleLowerCase() === key).map(word => word.id)
                    : [wordId];
                const legacyIds = Object.entries(LEGACY_SRS_ID_ALIASES)
                    .filter(([, canonicalId]) => canonicalId === wordId)
                    .map(([legacyId]) => legacyId);
                return [...new Set([...matchingIds, ...legacyIds])];
            },

            async getMergedSrsItem(wordId) {
                const ids = await this.getDuplicateWordIds(wordId);
                const records = (await Promise.all(ids.map(id => DB.get('srs', id))))
                    .filter(item => item && typeof item === 'object');
                return mergeSrsRecords(records, wordId);
            },

            async saveAttemptForDuplicateWords(wordId, item) {
                const ids = await this.getDuplicateWordIds(wordId);
                await DB.setMany('srs', ids.map(id => ({ key: id, val: { ...item, wordId: id } })));
            },

            async getDueItems() {
                const allWords = getLearningLevels().flatMap(level => level.units.flatMap(unit => unit.vocab || []));
                const vocabIds = new Set([...allWords.map(v => v.id), ...Object.keys(LEGACY_SRS_ID_ALIASES)]);
                const all = await DB.getAll('srs');
                const now = Date.now();
                const language = LanguageManager.getActiveLanguage();
                const byId = new Map(allWords.map(word => [word.id, adaptSrsVocabulary(word, language)]));
                for (const [legacyId, canonicalId] of Object.entries(LEGACY_SRS_ID_ALIASES)) {
                    const canonicalWord = allWords.find(word => word.id === canonicalId);
                    if (canonicalWord) byId.set(legacyId, adaptSrsVocabulary(canonicalWord, language));
                }
                const due = all.filter(i => i.val && vocabIds.has(i.key) &&
                    (i.val.savedForReview === true || i.val.nextReview <= now) &&
                    (i.val.savedForReview === true || !(i.val.attempts === 0 && i.val.lastReviewed === null && i.val.interval === 0 && i.val.repetition === 0)))
                    .sort((a, b) => {
                        const savedPriority = Number(b.val.savedForReview === true) - Number(a.val.savedForReview === true);
                        if (savedPriority !== 0) return savedPriority;
                        const difficulty = (b.val.incorrect || 0) - (a.val.incorrect || 0);
                        if (difficulty !== 0) return difficulty;
                        const effort = (a.val.efactor ?? 2.5) - (b.val.efactor ?? 2.5);
                        if (effort !== 0) return effort;
                        return (a.val.nextReview || 0) - (b.val.nextReview || 0);
                    });
                const seenWords = new Set();
                return due.filter(item => {
                    const word = byId.get(item.key);
                    const key = String(word && word.text || '').trim().toLocaleLowerCase();
                    if (!key || seenWords.has(key)) return false;
                    seenWords.add(key);
                    return true;
                }).map(item => ({
                    ...item,
                    key: LEGACY_SRS_ID_ALIASES[item.key] || item.key
                }));
            },

            async startSession(wordIds = null) {
                const rawDue = await this.getDueItems();
                const selectedIds = Array.isArray(wordIds) ? new Set(wordIds) : null;
                const sessionDue = selectedIds
                    ? rawDue.filter(item => selectedIds.has(item.key) || selectedIds.has(LEGACY_SRS_ID_ALIASES[item.key]))
                    : rawDue;
                const language = LanguageManager.getActiveLanguage();
                const vocabById = new Map(getLearningLevels().flatMap(level =>
                    level.units.flatMap(unit => unit.vocab || [])
                ).map(v => [v.id, adaptSrsVocabulary(v, language)]));
                const selectedSize = Number(document.getElementById('srsSessionSize')?.value || this.maxSessionItems);
                const sessionLimit = selectedSize === 0 ? sessionDue.length : Math.max(1, Math.min(50, selectedSize));
                this.activeQueue = sessionDue.map(item => ({ vocab: vocabById.get(item.key), srs: item.val }))
                    .filter(item => item.vocab).slice(0, sessionLimit);

                if (this.activeQueue.length === 0) {
                    alert("¡Todo al día! No hay palabras pendientes para repasar. Vuelve después de estudiar una lección.");
                    return;
                }

                this.currentIndex = 0;
                this.sessionNumber += 1;
                this.sessionStats = { correct: 0, incorrect: 0 };
                this.isGrading = false;
                document.getElementById('srsDashboard').style.display = 'none';
                document.getElementById('srsPracticeArea').style.display = 'block';
                this.renderCard();
            },

            renderCard() {
                const current = this.activeQueue[this.currentIndex];
                const progress = document.getElementById('srsProgressText');
                if (progress) progress.textContent = 'Tarjeta ' + (this.currentIndex + 1) + ' de ' + this.activeQueue.length;
                const reverse = (this.currentIndex + this.sessionNumber) % 2 === 1;
                const language = LanguageManager.getLanguage(LanguageManager.getActiveLanguage());
                const targetName = language && language.name ? language.name : 'idioma objetivo';
                const activeCode = LanguageManager.getActiveLanguage();
                current.direction = reverse ? 'es-' + activeCode : activeCode + '-es';
                document.getElementById('srsDirectionText').innerText = reverse
                    ? 'Español → ' + targetName.toLocaleLowerCase()
                    : targetName + ' → español';
                document.getElementById('srsPromptText').innerText = reverse ? current.vocab.translation : current.vocab.text;
                document.getElementById('srsContextText').innerText = reverse ? (current.vocab.exampleTranslation || '') : (current.vocab.example || '');
                document.getElementById('srsContextText').style.display = 'block';
                document.getElementById('srsAnswerArea').style.display = 'none';
                document.getElementById('srsRevealBtn').style.display = 'inline-flex';
                if (!reverse) AudioEngine.speak(current.vocab.text);
            },

            exitSession() {
                // Do not tear down a card while its grade is being saved.
                if (this.isGrading) return;
                // Leaving a session does not grade the current card; it remains due for next time.
                this.activeQueue = [];
                this.currentIndex = 0;
                document.getElementById('srsDashboard').style.display = 'block';
                document.getElementById('srsPracticeArea').style.display = 'none';
                this.updateDashboardAfterExit();
            },

            async updateDashboardAfterExit() {
                if (typeof App !== 'undefined' && typeof App.updateSrsView === 'function') {
                    await App.updateSrsView();
                }
            },

            revealAnswer() {
                const current = this.activeQueue[this.currentIndex];
                if (current.direction.startsWith('es-')) {
                    document.getElementById('srsAnswerText').innerText = current.vocab.text + (current.vocab.example ? ' (' + current.vocab.example + ')' : '');
                } else {
                    document.getElementById('srsAnswerText').innerText = current.vocab.translation + (current.vocab.exampleTranslation ? ' (' + current.vocab.exampleTranslation + ')' : '');
                }
                document.getElementById('srsAnswerArea').style.display = 'block';
                document.getElementById('srsRevealBtn').style.display = 'none';
            },

            async submitGrade(grade) {
                const normalizedGrade = Number(grade);
                if (this.isGrading || ![1, 3, 5].includes(normalizedGrade)) return;
                const queue = this.activeQueue;
                const index = this.currentIndex;
                const current = queue[index];
                if (!current || !current.vocab) return;

                // A rapid double click must never record two attempts for one card.
                this.isGrading = true;
                const feedback = document.getElementById('srsGradeError');
                if (feedback) feedback.textContent = '';
                try {
                    await this.recordAttempt(current.vocab.id, normalizedGrade);
                    if (this.activeQueue !== queue || this.currentIndex !== index) return;
                    try {
                        await App.recordStudyActivity('review', 0);
                    } catch (activityError) {
                        console.error('No se pudo guardar la actividad de repaso:', activityError);
                    }
                    App.addXp(2);
                    if (normalizedGrade >= 3) this.sessionStats.correct++;
                    else this.sessionStats.incorrect++;
                    this.currentIndex++;

                    if (this.currentIndex < this.activeQueue.length) {
                        this.renderCard();
                    } else {
                        alert('¡Repaso completado!\nCorrectas: ' + this.sessionStats.correct +
                            '\nPara reforzar: ' + this.sessionStats.incorrect +
                            '\nRevisadas: ' + this.activeQueue.length);
                        document.getElementById('srsDashboard').style.display = 'block';
                        document.getElementById('srsPracticeArea').style.display = 'none';
                        await App.updateSrsView();
                    }
                } catch (error) {
                    console.error('No se pudo guardar la calificación del repaso:', error);
                    if (feedback) feedback.textContent = 'No se pudo guardar tu respuesta. La tarjeta sigue pendiente; comprueba el almacenamiento e inténtalo de nuevo.';
                } finally {
                    this.isGrading = false;
                }
            }
        };

        /* 5. MOTOR DE LECCIONES INTERACTIVAS */
        const LessonEngine = {
            currentUnit: null,
            stepIndex: 0,
            selectedOption: null,
            userOrder: [],
            assessmentMode: false,
            assessmentCorrect: 0,
            currentLesson: null,
            lessonIndex: 0,
            sessionXpStart: 0,
            sessionExerciseCount: 0,
            sessionAnswered: 0,
            sessionCorrect: 0,

            startUnitAssessment(unitId) {
                const level = getLevels().find(entry => entry.units.some(unit => unit.id === unitId));
                if (!level) return;
                const unit = level.units.find(entry => entry.id === unitId);
                if (!unit || level.id === 'B2' || !isUnitUnlocked(level, unit)) return;
                const progress = getUnitProgressState(level, unit);
                if (!progress.requiresAssessment || (!progress.allLessonsComplete && !progress.approved)) return;
                const questions = buildUnitAssessmentItems(unit);
                if (!questions.length) return;
                this.currentUnit = unit;
                this.currentLesson = null;
                this.queue = questions.map((exercise, index) => ({
                    ...exercise,
                    _auditExerciseId: exercise.id || unit.id + ':assessment:exercise-' + (index + 1)
                }));
                this.retry = [];
                this.intro = false;
                this.assessmentMode = true;
                this.assessmentCorrect = 0;
                this.stepIndex = 0;
                this.sessionXpStart = App.xp;
                this.sessionExerciseCount = this.queue.length;
                this.sessionAnswered = 0;
                this.sessionCorrect = 0;
                App.switchView('lesson');
                this.renderStep();
            },

            startUnitById(id, requestedLessonIndex) {
                for (const level of getLevels()) {
                    const unit = level.units.find(entry => entry.id === id);
                    if (!unit) continue;
                    // B2 units open sequentially after B1 is complete; the existing emergency-skip rules remain unchanged.
                    if (!isUnitUnlocked(level, unit)) return;
                    const lessons = buildUnitLessons(unit);
                    const nextIndex = lessons.findIndex(lesson => !App.completedLessons.includes(unitLessonProgressKey(id, lesson.index)));
                    const firstIncomplete = nextIndex < 0 ? lessons.length : nextIndex;
                    const lessonIndex = Number.isInteger(requestedLessonIndex)
                        ? requestedLessonIndex
                        : (App.completedUnits.includes(id) ? 0 : firstIncomplete);
                    if (!App.completedUnits.includes(id) && lessonIndex > firstIncomplete) return;
                    if (lessonIndex >= lessons.length) {
                        const progress = getUnitProgressState(level, unit);
                        if (progress.requiresAssessment && !progress.completed) return this.startUnitAssessment(id);
                        return this.startUnit(unit, 0);
                    }
                    return this.startUnit(unit, lessonIndex);
                }
            },
            startUnit(unit, lessonIndex = 0) {
                const level = getLevels().find(entry => entry.units.some(candidate => candidate.id === unit.id));
                // isUnitUnlocked preserves the B2 development guard while allowing implemented units in sequence.
                if (level && !isUnitUnlocked(level, unit)) return;
                const lessons = buildUnitLessons(unit);
                const nextIndex = lessons.findIndex(item => !App.completedLessons.includes(unitLessonProgressKey(unit.id, item.index)));
                const firstIncomplete = nextIndex < 0 ? lessons.length : nextIndex;
                if (!App.completedUnits.includes(unit.id) && lessonIndex > firstIncomplete) return;
                const lesson = lessons[lessonIndex];
                if (!lesson) return;
                this.currentUnit = unit;
                this.currentLesson = lesson;
                this.lessonIndex = lessonIndex;
                this.queue = lesson.exercises.map((exercise, index) => {
                    const isSentenceCompletion = exercise.type === 'mc' &&
                        /^Completa:/i.test(exercise.prompt || '') && /_{2,}/.test(exercise.prompt || '') &&
                        Array.isArray(exercise.options) && Number.isInteger(exercise.answer) &&
                        typeof exercise.options[exercise.answer] === 'string';
                    const prepared = isSentenceCompletion
                        ? { ...exercise, type: 'fill', answer: exercise.options[exercise.answer], answerLanguage: LanguageManager.getActiveLanguage(), direction: 'id→id (completar)' }
                        : { ...exercise };
                    const adapted = CurriculumLoader.adaptExercise(prepared, LanguageManager.getActiveLanguage()) || prepared;
                    return {
                        ...adapted,
                        _auditExerciseId: exercise.id || unit.id + ':lesson-' + (lesson.index + 1) + ':exercise-' + (index + 1)
                    };
                });
                const matchingWords = CurriculumLoader.adaptMatchingPairs(
                    [...(lesson.newVocab || []), ...(lesson.reviewVocab || [])],
                    LanguageManager.getActiveLanguage()
                );
                if (matchingWords.length >= 3) {
                    this.queue.push({
                        type: 'match',
                        prompt: 'Une cada palabra del idioma objetivo con su significado en español.',
                        pairs: matchingWords.slice(0, 4),
                        targetLocale: LanguageManager.getLocale(LanguageManager.getActiveLanguage()) || 'und',
                        explanation: 'Relaciona cada palabra con su significado. Lee las parejas completas para fijar el vocabulario.',
                        _auditExerciseId: unit.id + ':lesson-' + (lesson.index + 1) + ':matching'
                    });
                }
                this.retry = [];
                this.intro = true;
                this.assessmentMode = false;
                this.assessmentCorrect = 0;
                this.stepIndex = 0;
                this.sessionXpStart = App.xp;
                this.sessionExerciseCount = this.queue.length;
                this.sessionAnswered = 0;
                this.sessionCorrect = 0;
                App.switchView('lesson');
                this.renderStep();
            },
            requestExit() {
                const confirmed = window.confirm('¿Salir de esta lección? El XP y los intentos ya registrados se conservarán, pero la lección no contará como terminada.');
                if (confirmed) this.exit();
            },
            vibrateFeedback() {
                if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return;
                try { navigator.vibrate(24); } catch (error) { /* La vibración es opcional y nunca bloquea la lección. */ }
            },
            exit() { this.stopPronunciationPractice(); App.switchView('route'); },
            recordFirstAttempt(exercise, isCorrect) {
                if (!exercise || exercise._firstAttempted) return;
                exercise._firstAttempted = true;
                this.sessionAnswered++;
                if (isCorrect) this.sessionCorrect++;
                const skill = typeof StudyActivity !== 'undefined' ? StudyActivity.skillForExercise(exercise.type, Boolean(exercise.audioText)) : null;
                if (skill && typeof App !== 'undefined' && typeof App.recordSkillActivity === 'function') {
                    App.recordSkillActivity(skill, Boolean(isCorrect)).catch(error => console.error('No se pudo guardar el perfil de práctica:', error));
                }
            },
            correctAnswerText(exercise) {
                if (!exercise) return '';
                if (exercise.type === 'mc' && Array.isArray(exercise.options)) return exercise.options[exercise.answer] || '';
                if (exercise.type === 'order' && Array.isArray(exercise.correctOrder)) return exercise.correctOrder.join(' ');
                if (exercise.type === 'match' && Array.isArray(exercise.pairs)) return exercise.pairs.map(pair => pair.target + ' — ' + pair.translation).join('; ');
                return String(exercise.modelAnswer || exercise.answer || '');
            },
            reportCurrentExercise(button) {
                const exercise = this.queue && this.queue[this.stepIndex];
                if (!exercise || !button || button.disabled) return;
                const unit = this.currentUnit || {};
                const lesson = this.currentLesson || {};
                WrittenResponse.recordIssue({
                    exerciseId: exercise._auditExerciseId || unit.id + ':lesson-' + ((lesson.index ?? this.lessonIndex) + 1) + ':exercise-' + (this.stepIndex + 1),
                    unit: unit.id || '',
                    unitTitle: unit.title || '',
                    lesson: lesson.title || 'Lección ' + ((lesson.index ?? this.lessonIndex) + 1),
                    direction: exercise.type || 'exercise',
                    expectedAnswer: this.correctAnswerText(exercise),
                    originalText: exercise.prompt || '',
                    prompt: exercise.prompt || '',
                    exerciseType: exercise.type || '',
                    options: Array.isArray(exercise.options) ? exercise.options :
                        (Array.isArray(exercise.words) ? exercise.words :
                            (Array.isArray(exercise.pairs) ? exercise.pairs.map(pair => pair.target + ' — ' + pair.translation) : []))
                });
                button.textContent = '✓ Reportado';
                button.disabled = true;
                button.setAttribute('aria-label', 'Error reportado en este ejercicio');
            },
            sessionSummaryMarkup() {
                const total = this.sessionExerciseCount || this.queue.length || 0;
                const accuracy = total ? Math.round(this.sessionCorrect / total * 100) : 0;
                const xp = Math.max(0, App.xp - this.sessionXpStart);
                const streak = typeof StudyActivity !== 'undefined' && App.studyActivity
                    ? StudyActivity.currentStreak(App.studyActivity, new Date()) : 0;
                return `<div class="lesson-results-grid">
                    <div class="lesson-result-stat"><strong>${xp}</strong><span>XP ganado</span></div>
                    <div class="lesson-result-stat"><strong>${accuracy}%</strong><span>Precisión</span></div>
                    <div class="lesson-result-stat"><strong>🔥 ${streak}</strong><span>Días de racha</span></div>
                </div>`;
            },
            renderIntro() {
                const u = this.currentUnit;
                const lesson = this.currentLesson;
                document.getElementById('lessonStepCount').innerText = '0/' + this.queue.length;
                document.getElementById('lessonProgressFill').style.width = '0%';
                const language = LanguageManager.getActiveLanguage();
                const locale = LanguageManager.getLocale(language) || 'und';
                const languageName = (LanguageManager.getLanguage(language) || {}).name || 'idioma del curso';
                const wordCard = v => {
                    const word = CurriculumLoader.adaptVocabulary(v, language);
                    if (!word || !word.text) return '';
                    const reading = [word.reading, word.transliteration].filter(Boolean).join(' · ');
                    const example = word.example || '';
                    const exampleTranslation = word.exampleTranslation || '';
                    return `<div class="card lesson-word-card">
                    <div class="lesson-word-card-main"><strong lang="${App.escapeHtml(locale)}">${App.escapeHtml(word.text)}</strong>${word.translation ? ' — ' + App.escapeHtml(word.translation) : ''}${reading ? `<br><small>Lectura / transliteración: ${App.escapeHtml(reading)}</small>` : ''}${example || exampleTranslation ? `<br><small>${example ? `<span lang="${App.escapeHtml(locale)}">${App.escapeHtml(example)}</span>` : ''}${example && exampleTranslation ? ' ' : ''}${exampleTranslation ? '(' + App.escapeHtml(exampleTranslation) + ')' : ''}</small>` : ''}</div>
                    <button class="btn btn-outline btn-sm lesson-word-audio" type="button" data-word="${App.escapeHtml(word.text)}" onclick="AudioEngine.speak(this.dataset.word)" aria-label="Escuchar ${App.escapeHtml(word.text)}"><svg class="ui-icon lesson-speaker-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4Z"/><path d="M16 9.5a4 4 0 0 1 0 5M18.5 7a7 7 0 0 1 0 10"/></svg></button></div>`;
                };
                document.getElementById('exerciseArea').innerHTML = `<div>
                    <h3>${App.escapeHtml(u.title)}</h3>
                    <p style="margin:6px 0 12px;color:var(--text-muted);">Lección ${lesson.index + 1} de ${buildUnitLessons(u).length} · ${lesson.newVocab.length} palabras nuevas</p>
                    <div style="background:var(--bg-card); padding:10px; border-radius:12px; font-size:0.85rem; margin:10px 0;">💡 ${App.escapeHtml(lesson.grammar || u.grammar || '')}</div>
                    <p style="font-size:0.8rem;color:var(--text-muted);margin:8px 0;">Palabras nuevas</p>
                    ${lesson.newVocab.map(wordCard).join('')}
                    ${lesson.reviewVocab.length ? `<p style="font-size:0.8rem;color:var(--text-muted);margin:14px 0 8px;">Repaso de lecciones anteriores</p>${lesson.reviewVocab.map(wordCard).join('')}` : ''}
                    <p style="font-size:0.8rem;color:var(--text-muted);margin:8px 0;">💡 Toca una palabra en ${App.escapeHtml(languageName.toLowerCase())} para consultar su significado sin salir de la lección.</p>
                    <p style="font-size:0.8rem;color:var(--text-muted);margin:8px 0;">Escucha cada palabra y repítela en voz alta antes de comenzar.</p>
                    </div><div id="actionArea"><button class="btn" onclick="LessonEngine.renderStep()">Comenzar lección</button></div>`;
            },
            renderStep() {
                this.stopPronunciationPractice();
                if (this.intro) { this.intro = false; return this.renderIntro(); }
                const container = document.getElementById('exerciseArea');
                const total = this.queue.length;
                const ex = this.queue[this.stepIndex];

                document.getElementById('lessonStepCount').innerText = `${this.stepIndex + 1}/${total}`;
                document.getElementById('lessonProgressFill').style.width = `${((this.stepIndex) / total) * 100}%`;

                this.selectedOption = null;
                this.userOrder = [];
                this.matchSelection = { target: null, esp: null };
                this.matchSolved = new Set();
                this.matchMistakes = 0;

                if (ex.type === 'mc') {
                    const tapPrompt = ex.audioText ? null : window.parseTapMeaningPrompt(ex.prompt);
                    const promptMarkup = tapPrompt
                        ? `<h3>${App.escapeHtml(tapPrompt.label)}</h3>${window.renderTapTranslationSentence(tapPrompt.phrase, 'target')}`
                        : `<h3>${App.escapeHtml(ex.prompt)}</h3>`;
                    const listenMarkup = ex.audioText
                        ? `<button class="btn btn-outline" style="margin-top:12px;" data-audio-text="${App.escapeHtml(ex.audioText)}" onclick="AudioEngine.speak(this.dataset.audioText)" aria-label="Repetir audio"><svg class="ui-icon lesson-speaker-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4Z"/><path d="M16 9.5a4 4 0 0 1 0 5M18.5 7a7 7 0 0 1 0 10"/></svg><span>Repetir audio</span></button>
                            <button class="btn btn-outline pronunciation-practice-btn" type="button" title="Practicar pronunciación" onclick="LessonEngine.startPronunciationPractice()" aria-label="Practicar pronunciación">🎙️</button>
                            <p id="pronunciationStatus" role="status" aria-live="polite" style="font-size:0.85rem;color:var(--text-muted);margin-top:8px;">El micrófono solo se activa al pulsar. El navegador puede enviar audio a su proveedor de reconocimiento.</p>`
                        : '';
                    container.innerHTML = `
                        <div>
                            ${promptMarkup}
                            ${listenMarkup}
                            <div class="option-grid">
                                ${ex.options.map((opt, i) => `
                                    <button class="option-btn" aria-pressed="false" onclick="LessonEngine.selectMc(${i}, this)">${App.escapeHtml(opt)}</button>
                                `).join('')}
                            </div>
                        </div>
                        <div id="actionArea">
                            <button class="btn" id="checkMcButton" onclick="LessonEngine.checkMc()" disabled aria-disabled="true">Comprobar</button>
                        </div>
                    `;
                    if (ex.audioText) AudioEngine.speak(ex.audioText);
                } else if (ex.type === 'fill') {
                    const fillLanguage = ex.answerLocale || ex.targetLocale || 'und';
                    const fillPlaceholder = fillLanguage === 'es' ? 'Escribe tu respuesta en español...' : 'Escribe la respuesta en el idioma objetivo...';
                    const fillAriaLabel = fillLanguage === 'es' ? 'Respuesta en español' : 'Respuesta en el idioma objetivo';
                    container.innerHTML = `
                        <div>
                            <h3>${App.escapeHtml(ex.prompt)}</h3>
                            <input type="text" id="textAnswer" class="input-field" autocomplete="off" lang="${fillLanguage}"
                                aria-label="${fillAriaLabel}" placeholder="${fillPlaceholder}" style="margin-top:20px;">
                        </div>
                        <div id="actionArea">
                            <button class="btn" type="button" onclick="LessonEngine.checkTranslate()">Comprobar</button>
                        </div>
                    `;
                } else if (ex.type === 'listen') {
                    container.innerHTML = `
                        <div>
                            <h3>${App.escapeHtml(ex.prompt)}</h3>
                            <button class="btn btn-outline" style="margin-top:12px;" data-answer="${App.escapeHtml(ex.answer)}" onclick="AudioEngine.speak(this.dataset.answer)"><svg class="ui-icon lesson-speaker-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4Z"/><path d="M16 9.5a4 4 0 0 1 0 5M18.5 7a7 7 0 0 1 0 10"/></svg> Escuchar de nuevo</button>
                            <button class="btn btn-outline pronunciation-practice-btn" type="button" title="Practicar pronunciación" onclick="LessonEngine.startPronunciationPractice()" aria-label="Practicar pronunciación">🎙️</button>
                            <p id="pronunciationStatus" role="status" aria-live="polite" style="font-size:0.85rem;color:var(--text-muted);margin-top:8px;">El micrófono solo se activa al pulsar. El navegador puede enviar audio a su proveedor de reconocimiento.</p>
                            <input type="text" id="textAnswer" class="input-field" placeholder="Escribe lo que escuchas..." style="margin-top:20px;">
                        </div>
                        <div id="actionArea"><button class="btn" onclick="LessonEngine.checkTranslate()">Comprobar</button></div>
                    `;
                    AudioEngine.speak(ex.answer);
                } else if (ex.type === 'write') {
                    const writingChecklist = getGuidedWritingChecklist(ex, this.currentUnit);
                    const checklistMarkup = writingChecklist.map(item => '<li>' + App.escapeHtml(item) + '</li>').join('');
                    const writingRows = /diálogo|dos frases|Tarea integradora/i.test(ex.prompt) ? 6 : 3;
                    const writingLanguage = ex.answerLocale || ex.targetLocale || 'und';
                    const writingPlaceholder = writingLanguage === 'es' ? 'Escribe tu paráfrasis en español...' : 'Escribe tu respuesta en el idioma objetivo...';
                    container.innerHTML = `
                        <div>
                            <p class="pill" style="display:inline-block;margin-bottom:8px;">Escritura guiada · autoevaluación</p>
                            <h3>${App.escapeHtml(ex.prompt)}</h3>
                            <p style="margin-top:10px;color:var(--text-secondary);">${App.escapeHtml(ex.hint || 'Escribe tu propia frase en el idioma objetivo.')}</p>
                            <section class="card" data-guided-writing-checklist aria-label="Lista para revisar tu escritura">
                                <strong>Antes de revisar tu escritura, comprueba:</strong>
                                <ul>${checklistMarkup}</ul>
                                <small style="color:var(--text-muted);">Son criterios de autoevaluación, no una corrección automática.</small>
                            </section>
                            <textarea id="textAnswer" class="input-field" rows="${writingRows}" lang="${writingLanguage}" placeholder="${writingPlaceholder}" style="margin-top:16px;"></textarea>
                        </div>
                        <div id="actionArea">
                            <button class="btn" onclick="LessonEngine.checkWriting()">Revisar mi escritura</button>
                        </div>
                    `;
                } else if (ex.type === 'order') {
                    const shuffled = shuffleOrderWords(ex.words, ex.correctOrder);
                    container.innerHTML = `
                        <div>
                            <h3>${App.escapeHtml(ex.prompt)}</h3>
                            <div id="selectedBank" class="word-bank"></div>
                            <div id="availableBank" class="word-bank">
                                ${shuffled.map(w => `<span class="word-chip" lang="${App.escapeHtml(ex.targetLocale || 'und')}" data-word="${App.escapeHtml(w)}" onclick="LessonEngine.pickWord(this.dataset.word, this)">${App.escapeHtml(w)}</span>`).join('')}
                            </div>
                        </div>
                        <div id="actionArea">
                            <button class="btn" onclick="LessonEngine.checkOrder()">Comprobar</button>
                        </div>
                    `;
                } else if (ex.type === 'match') {
                    const targetOptions = shuffleArray(ex.pairs.map((pair, index) => ({ label: pair.target, index })));
                    const espOptions = shuffleArray(ex.pairs.map((pair, index) => ({ label: pair.translation, index })));
                    container.innerHTML = `
                        <div class="matching-exercise">
                            <h3>${App.escapeHtml(ex.prompt)}</h3>
                            <div class="matching-columns">
                                <section id="matchTarget" aria-label="Palabras en el idioma objetivo">
                                    <h4>Idioma objetivo</h4>
                                    ${targetOptions.map(item => `<button type="button" class="match-option-btn" lang="${App.escapeHtml(ex.targetLocale || 'und')}" data-side="target" data-pair-index="${item.index}" onclick="LessonEngine.selectMatch('target', ${item.index}, this)">${App.escapeHtml(item.label)}</button>`).join('')}
                                </section>
                                <section id="matchEsp" aria-label="Significados en español">
                                    <h4>Español</h4>
                                    ${espOptions.map(item => `<button type="button" class="match-option-btn" lang="es" data-side="esp" data-pair-index="${item.index}" onclick="LessonEngine.selectMatch('esp', ${item.index}, this)">${App.escapeHtml(item.label)}</button>`).join('')}
                                </section>
                            </div>
                            <p id="matchStatus" class="matching-status" role="status" aria-live="polite">Selecciona una palabra y después su significado.</p>
                        </div>
                        <div id="actionArea"></div>
                    `;
                }
                const questionArea = container.firstElementChild;
                if (questionArea) {
                    const reportButton = document.createElement('button');
                    reportButton.type = 'button';
                    reportButton.className = 'exercise-report-btn';
                    reportButton.textContent = '⚑ Reportar error';
                    reportButton.setAttribute('aria-label', 'Reportar un error en este ejercicio');
                    reportButton.addEventListener('click', () => this.reportCurrentExercise(reportButton));
                    questionArea.appendChild(reportButton);
                }
            },
            stopPronunciationPractice() {
                PronunciationEngine.stop();
            },
            startPronunciationPractice() {
                const ex = this.queue[this.stepIndex];
                const targetText = ex && (ex.audioText || (ex.type === 'listen' ? ex.answer : ''));
                const status = document.getElementById('pronunciationStatus');
                const button = document.querySelector('[aria-label="Practicar pronunciación"]');
                PronunciationEngine.start(targetText, status, button);
            },
            selectMc(idx, btn) {
                document.querySelectorAll('.option-btn').forEach(b => {
                    b.classList.remove('selected');
                    b.setAttribute('aria-pressed', 'false');
                });
                btn.classList.add('selected');
                btn.setAttribute('aria-pressed', 'true');
                this.selectedOption = idx;
                const checkButton = document.getElementById('checkMcButton');
                if (checkButton) {
                    checkButton.disabled = false;
                    checkButton.setAttribute('aria-disabled', 'false');
                }
            },
            pickWord(word, el) {
                this.userOrder.push(word);
                el.style.display = 'none';
                const bank = document.getElementById('selectedBank');
                const chip = document.createElement('span');
                chip.className = 'word-chip';
                chip.lang = this.queue[this.stepIndex]?.targetLocale || LanguageManager.getLocale(LanguageManager.getActiveLanguage()) || 'und';
                chip.innerText = word;
                chip.onclick = () => {
                    const k = this.userOrder.lastIndexOf(word); if (k > -1) this.userOrder.splice(k, 1);
                    chip.remove();
                    el.style.display = 'inline-block';
                };
                bank.appendChild(chip);
            },
            selectMatch(side, index, button) {
                if (!button || button.disabled || !['target', 'esp'].includes(side) || this.matchSolved.has(index)) return;
                this.matchSelection[side] = index;
                document.querySelectorAll('.match-option-btn').forEach(item => {
                    item.classList.toggle('selected',
                        !item.disabled && item.dataset.side === side && Number(item.dataset.pairIndex) === index);
                });
                const otherSide = side === 'target' ? 'esp' : 'target';
                const otherIndex = this.matchSelection[otherSide];
                if (otherIndex === null) return;
                if (otherIndex === index) {
                    this.matchSolved.add(index);
                    document.querySelectorAll('.match-option-btn[data-pair-index="' + index + '"]').forEach(item => {
                        item.classList.remove('selected');
                        item.classList.add('solved');
                        item.disabled = true;
                    });
                    const status = document.getElementById('matchStatus');
                    if (status) status.textContent = 'Pareja correcta. ' + this.matchSolved.size + ' de ' + this.queue[this.stepIndex].pairs.length + ' completadas.';
                    this.matchSelection = { target: null, esp: null };
                    const exercise = this.queue[this.stepIndex];
                    if (this.matchSolved.size === exercise.pairs.length) {
                        this.showFeedback(this.matchMistakes === 0, exercise.explanation,
                            this.matchMistakes === 0 ? '¡Todas las parejas correctas!' : 'Has completado las parejas; revisa las que confundiste.');
                    }
                } else {
                    this.matchMistakes++;
                    const status = document.getElementById('matchStatus');
                    if (status) status.textContent = 'No coinciden. Vuelve a intentarlo.';
                    this.matchSelection = { target: null, esp: null };
                    document.querySelectorAll('.match-option-btn').forEach(item => item.classList.remove('selected'));
                }
            },
            checkMc() {
                this.stopPronunciationPractice();
                const ex = this.queue[this.stepIndex];
                if (this.selectedOption === null) return;
                this.showFeedback(this.selectedOption === ex.answer, ex.explanation);
            },
            checkTranslate() {
                this.stopPronunciationPractice();
                const ex = this.queue[this.stepIndex];
                const originalText = document.getElementById('textAnswer').value || '';
                const result = WrittenResponse.compare(originalText, ex);
                const direction = ex.direction || (ex.type === 'fill' ? 'es→idioma objetivo' : '');
                const unit = this.currentUnit || {};
                const lesson = this.currentLesson || {};
                const logEntry = {
                    exerciseId: ex._auditExerciseId || ex.id || ((unit.id || 'unknown') + ':exercise-' + (this.stepIndex + 1)),
                    unit: unit.id || unit.title || 'unknown',
                    unitTitle: unit.title || unit.id || 'unknown',
                    lesson: Number.isInteger(lesson.index) ? 'Lección ' + (lesson.index + 1) : 'Evaluación',
                    direction,
                    expectedAnswer: ex.answer || '',
                    originalText,
                    normalizedText: result.normalizedInput
                };
                WrittenResponse.recordResult(result, logEntry);
                if (result.status === 'typo') {
                    this.showFeedback(true, ex.explanation, 'Casi: se escribe ' + result.correction);
                } else {
                    const explanation = result.status === 'correct'
                        ? ex.explanation
                        : result.difference
                            ? 'Diferencia: escribiste «' + result.difference.input + '» en lugar de «' + result.difference.expected + '».'
                            : '';
                    this.showFeedback(result.status === 'correct', explanation);
                }
            },
            checkWriting() {
                const ex = this.queue[this.stepIndex];
                const input = (document.getElementById('textAnswer').value || '').trim();
                if (!input) {
                    const emptyArea = document.getElementById('actionArea');
                    emptyArea.classList.add('lesson-feedback-sheet', 'wrong');
                    emptyArea.innerHTML = '<p class="feedback-box wrong">Escribe una frase antes de continuar.</p><button class="btn" type="button" onclick="LessonEngine.renderStep()">Volver a escribir</button>';
                    return;
                }
                const area = document.getElementById('actionArea');
                const checklist = getGuidedWritingChecklist(ex, this.currentUnit);
                const checklistMarkup = checklist.map(item => '<li>' + App.escapeHtml(item) + '</li>').join('');
                const selfAssessmentNote = this.assessmentMode
                    ? 'Tu valoración es una autoevaluación orientativa; no sustituye una revisión lingüística.'
                    : 'En el curso, marcar que lo conseguiste cuenta como una respuesta correcta para la recompensa de la lección (1 XP, hasta 10 XP al completarla por primera vez). Si necesitas practicar, la actividad se programa para repetirla. Esta elección registra tu autoevaluación: no corrige automáticamente la gramática ni demuestra que cada frase sea la única forma correcta.';
                area.classList.add('lesson-feedback-sheet', 'neutral');
                area.innerHTML = `
                    <div class="feedback-box">
                        <strong>Tu respuesta:</strong><p style="white-space:pre-wrap;">${App.escapeHtml(input)}</p>
                        <strong>Un ejemplo posible:</strong><p lang="${App.escapeHtml(ex.answerLocale || ex.targetLocale || 'und')}" style="white-space:pre-wrap;">${App.escapeHtml(ex.modelAnswer || '')}</p>
                        <small>${App.escapeHtml(ex.explanation || 'Compara el orden de las palabras y el vocabulario. Puede haber otras respuestas correctas.')}</small>
                    </div>
                    <section class="card" data-writing-review>
                        <strong>Revisa estos criterios:</strong>
                        <ul>${checklistMarkup}</ul>
                        <p style="color:var(--text-muted);">El ejemplo es una referencia, no una respuesta única. Una frase diferente también puede expresar correctamente la idea.</p>
                    </section>
                    <p style="margin-top:12px;"><strong>Autoevaluación, no nota automática:</strong> ${App.escapeHtml(selfAssessmentNote)}</p>
                    <button class="btn" style="margin-top:8px;" onclick="LessonEngine.rateWriting(true)">Sí, cumplí los criterios</button>
                    <button class="btn btn-outline" style="margin-top:8px;" onclick="LessonEngine.rateWriting(false)">Necesito practicarlo</button>
                `;
            },
            rateWriting(isCorrect) {
                const ex = this.queue[this.stepIndex];
                this.recordFirstAttempt(ex, isCorrect);
                this.vibrateFeedback();
                if (!this.assessmentMode && !isCorrect && !ex._r) this.retry.push({ ...ex, _r: true });
                if (ex.vocabId && !this.assessmentMode) SRSEngine.recordAttempt(ex.vocabId, isCorrect ? 3 : 1).catch(err => console.error('No se pudo registrar el intento SRS:', err));
                // Lesson XP is granted once, after the first successful completion.
                const actionArea = document.getElementById('actionArea');
                actionArea.classList.add('lesson-feedback-sheet', isCorrect ? 'correct' : 'wrong');
                actionArea.innerHTML = `
                    <div class="feedback-box ${isCorrect ? 'correct' : 'wrong'}">${isCorrect ? '¡Buen trabajo!' : 'La repetiremos para afianzarla.'}</div>
                    <button class="btn" type="button" onclick="LessonEngine.nextStep(${isCorrect})">Continuar</button>
                `;
            },
            checkOrder() {
                const ex = this.queue[this.stepIndex];
                const isCorrect = JSON.stringify(this.userOrder) === JSON.stringify(ex.correctOrder);
                this.showFeedback(isCorrect, ex.explanation);
            },
            showFeedback(isCorrect, explanation, feedbackMessage) {
                const ex = this.queue[this.stepIndex];
                this.recordFirstAttempt(ex, isCorrect);
                this.vibrateFeedback();
                if (this.assessmentMode) {
                    if (isCorrect) this.assessmentCorrect++;
                } else if (!isCorrect && !ex._r) {
                    this.retry.push({ ...ex, _r: true });
                }
                if (ex.vocabId && !this.assessmentMode) {
                    SRSEngine.recordAttempt(ex.vocabId, isCorrect ? 4 : 1).catch(err => console.error('No se pudo registrar el intento SRS:', err));
                }
                this.recordFirstAttempt(ex, isCorrect);
                const area = document.getElementById('actionArea');
                const correctAnswer = this.correctAnswerText(ex);
                area.classList.add('lesson-feedback-sheet', isCorrect ? 'correct' : 'wrong');
                area.innerHTML = `
                    <div class="feedback-box ${isCorrect ? 'correct' : 'wrong'}">
                        <strong>${feedbackMessage ? App.escapeHtml(feedbackMessage) : (isCorrect ? '¡Correcto!' : 'Incorrecto')}</strong><br>
                        <small>${App.escapeHtml(explanation || '')}</small>
                        ${correctAnswer ? `<p class="lesson-correct-answer">Respuesta: ${App.escapeHtml(correctAnswer)}</p>` : ''}
                    </div>
                    <button class="btn" type="button" onclick="LessonEngine.nextStep(${isCorrect})">Continuar</button>
                `;
                // Lesson XP is granted once, after the first successful completion.
            },
            nextStep() {
                if (this.stepIndex + 1 >= this.queue.length && this.retry.length) { this.queue.push(...this.retry); this.retry = []; }
                this.stepIndex++;
                if (this.stepIndex < this.queue.length) {
                    this.renderStep();
                } else {
                    this.finishUnit();
                }
            },
            async finishUnit() {
                if (this.assessmentMode) {
                    const total = this.queue.length;
                    const correct = this.assessmentCorrect;
                    const passed = isUnitAssessmentPassed(correct, total);
                    this.assessmentMode = false;
                    if (passed) {
                        await App.markUnitCompleted(this.currentUnit.id);
                        syncLearningLevelAfterUnitCompletion(this.currentUnit.id);
                    }
                    const unitId = this.currentUnit.id;
                    document.getElementById('exerciseArea').classList.add('lesson-results-screen');
                    document.getElementById('exerciseArea').innerHTML = `
                        <div class="lesson-results-card card ${passed ? 'unit-complete-celebration' : ''}">
                            ${passed ? '<img class="guardi-result-illustration guardi-celebration" src="./assets/guardi/guardi-celebrando.svg" width="152" height="152" alt="Guardi celebrando">' : '<img class="guardi-result-illustration" src="./assets/guardi/guardi-triste.svg" width="120" height="120" alt="">'}
                            <h2>${passed ? '🎉 ¡Unidad completada!' : '📝 Sigue practicando'}</h2>
                            <p>${passed ? 'Prueba superada. La siguiente unidad ya está desbloqueada.' : 'Necesitas al menos un 80 % para avanzar. Repasa las lecciones y vuelve a intentarlo.'}</p>
                            <p>Resultado: <strong>${correct} de ${total}</strong> respuestas correctas.</p>
                            ${this.sessionSummaryMarkup()}
                            ${passed ? '<button class="btn" onclick="LessonEngine.exit()">Continuar al camino</button>' : `<button class="btn" onclick="LessonEngine.startUnitAssessment('${unitId}')">Repetir prueba</button><button class="btn btn-outline" onclick="LessonEngine.exit()">Volver a las lecciones</button>`}
                        </div>
                    `;
                    document.getElementById('lessonProgressFill').style.width = '100%';
                    return;
                }

                const unit = this.currentUnit;
                const level = getLevels().find(entry => entry.units.some(candidate => candidate.id === unit.id));
                if (!level) {
                    await App.markUnitCompleted(unit.id);
                    for (const word of unit.vocab || []) {
                        if (!(await DB.get('srs', word.id))) await SRSEngine.recordAttempt(word.id, 4);
                    }
                    document.getElementById('exerciseArea').classList.add('lesson-results-screen');
                    document.getElementById('exerciseArea').innerHTML = `
                        <div class="lesson-results-card card unit-complete-celebration">
                            <img class="guardi-result-illustration guardi-celebration" src="./assets/guardi/guardi-celebrando.svg" width="152" height="152" alt="Guardi celebrando">
                            <h2>🎉 Unidad completada</h2>
                            <p>Progreso y repetición espaciada guardados.</p>
                            ${this.sessionSummaryMarkup()}
                            <button class="btn" onclick="LessonEngine.exit()">Volver al camino</button>
                        </div>
                    `;
                    document.getElementById('lessonProgressFill').style.width = '100%';
                    return;
                }

                const lesson = this.currentLesson;
                if (!lesson) return;
                const lessonKey = unitLessonProgressKey(unit.id, lesson.index);
                if (!App.completedLessons.includes(lessonKey)) {
                    App.completedLessons.push(lessonKey);
                    await DB.set('settings', 'completedLessons', App.completedLessons);
                    // Reward only a first completion; count first-attempt correct answers and cap each lesson at 10 XP.
                    App.addXp(Math.min(this.sessionCorrect, 10));
                    App.recordStudyActivity('lesson', 0).catch(err => console.error('No se pudo guardar la actividad diaria:', err));
                }

                const progress = getUnitProgressState(level, unit);
                const unitCompletedNow = progress.allLessonsComplete && !progress.requiresAssessment;
                if (unitCompletedNow) {
                    await App.markUnitCompleted(unit.id);
                    syncLearningLevelAfterUnitCompletion(unit.id);
                    for (const word of unit.vocab || []) {
                        if (!(await DB.get('srs', word.id))) await SRSEngine.recordAttempt(word.id, 4);
                    }
                }

                const nextLesson = progress.lessons.find(item =>
                    !App.completedLessons.includes(unitLessonProgressKey(unit.id, item.index))
                );
                const lessonCount = progress.completedLessonCount;
                let nextAction = '';
                if (unitCompletedNow) {
                    nextAction = '<p>Has terminado todas las lecciones. La siguiente unidad ya está desbloqueada.</p>';
                } else if (progress.allLessonsComplete && progress.requiresAssessment) {
                    nextAction = '<p>Has terminado todas las lecciones. Supera la evaluación con al menos un 80 % para desbloquear la siguiente unidad.</p><button class="btn" onclick="LessonEngine.startUnitAssessment(\'' + App.escapeHtml(unit.id) + '\')">Hacer prueba final de unidad</button>';
                } else {
                    nextAction = '<button class="btn" onclick="LessonEngine.startUnitById(\'' + App.escapeHtml(unit.id) + '\', ' + nextLesson.index + ')">Siguiente lección</button>';
                }

                document.getElementById('exerciseArea').classList.add('lesson-results-screen');
                document.getElementById('exerciseArea').innerHTML = `
                    <div class="lesson-results-card card ${unitCompletedNow ? 'unit-complete-celebration' : ''}">
                        <img class="guardi-result-illustration" src="./assets/guardi/guardi-feliz.svg" width="120" height="120" alt="Guardi feliz">
                        <h2>${unitCompletedNow ? '🎉 ¡Unidad completada!' : '🎉 ¡Lección completada!'}</h2>
                        <p>${lessonCount} de ${progress.lessons.length} lecciones terminadas en esta unidad.</p>
                        ${this.sessionSummaryMarkup()}
                        ${nextAction}
                        <button class="btn btn-outline" onclick="LessonEngine.exit()">Volver al camino</button>
                    </div>
                `;
                document.getElementById('lessonProgressFill').style.width = '100%';
                App.renderCourseRoute();
            },
        };

        /* 5b. LECCIONES GENERADAS CON IA */
        function getLevels() { return CourseData.levels; }
        // A2 is available in beta independently of A1 completion; linguistic certification remains pending.
        const A2_RELEASE_ENABLED = true;
        function isA1Complete(completedUnits) {
            const a1 = CourseData.levels.find(level => level.id === 'A1');
            const completed = Array.isArray(completedUnits) ? completedUnits : [];
            return Boolean(a1 && a1.units.length > 0 && a1.units.every(unit => completed.includes(unit.id)));
        }
        function isB1Complete(completedUnits) {
            const b1 = CourseData.levels.find(level => level.id === 'B1');
            const completed = Array.isArray(completedUnits) ? completedUnits : [];
            return Boolean(b1 && b1.units.length > 0 && b1.units.every(unit => completed.includes(unit.id)));
        }
        function isPublishedB2Unit(unit, level) {
            const maximum = Number.isInteger(level.totalUnits) ? level.totalUnits : 60;
            return Number.isInteger(unit.unitNumber)
                ? unit.unitNumber >= 1 && unit.unitNumber <= maximum
                : /^(?:ptbr_)?b2_u(?:[1-9]|[1-5]\d|60)$/.test(unit.id);
        }
        function getLearningLevels() {
            return getLevels().filter(level =>
                (level.id !== 'B2' || level.units.some(unit => isPublishedB2Unit(unit, level))) &&
                (level.id !== 'A2' || A2_RELEASE_ENABLED)
            ).map(level => level.id === 'B2'
                ? { ...level, units: level.units.filter(unit => isPublishedB2Unit(unit, level)) }
                : level);
        }
        function adaptSrsVocabulary(word, language = LanguageManager.getActiveLanguage()) {
            const adapted = CurriculumLoader.adaptVocabulary(word, language);
            return adapted && adapted.text && adapted.translation ? adapted : null;
        }

        function getUniqueLearningVocabulary() {
            const seen = new Set();
            const language = LanguageManager.getActiveLanguage();
            return getLearningLevels().flatMap(level => level.units.flatMap(unit => unit.vocab || []))
                .filter(word => {
                    const adapted = adaptSrsVocabulary(word, language);
                    const key = String(adapted && adapted.text || '').trim().toLocaleLowerCase();
                    if (!key || seen.has(key)) return false;
                    seen.add(key);
                    return true;
                });
        }



        /* 6. CONTROLADOR PRINCIPAL Y TUTOR SECUNDARIO */
        let STUDY_LANGUAGE_LABEL = (LanguageManager.getLanguage(LanguageManager.getActiveLanguage()) || {}).name || 'Idioma del curso';

        const App = {
            xp: 0,
            selectedLearningLevel: null,
            learningLevelLoadRequest: 0,
            learningLevelLoads: new Map(),
            unitSheetTouchStart: 0,
            unitSheetReturnFocus: null,
            learningSheetReturnFocus: null,
            learningSheetTouchStart: 0,
            unitPathNoticeTimer: null,
            completedUnits: [],
            completedLessons: [],
            studyActivity: null,

            async init() {
                await DB.init();
                await LanguageManager.init({
                    read: () => DB.get('settings', 'activeLanguage'),
                    write: code => DB.set('settings', 'activeLanguage', code),
                    onChange: code => DB.setActiveLanguage(code)
                });
                // Remove only the retired credential; preserve all other settings and progress.
                try {
                    await DB.delete('settings', 'geminiApiKey');
                } catch (error) {
                    console.warn('No se pudo limpiar una credencial antigua; no se utilizará:', error);
                }

                // Resolve the active course through the language-aware loader before
                // any screen or study engine consumes CourseData.
                const activeLanguage = LanguageManager.getActiveLanguage();
                const activeLanguageConfig = LanguageManager.getLanguage(activeLanguage);
                const activeLevelIds = activeLanguageConfig
                    ? (Array.isArray(activeLanguageConfig.initialLevels) ? activeLanguageConfig.initialLevels : Object.keys(activeLanguageConfig.curriculum))
                    : [];
                if (!Array.isArray(CourseData.levels) ||
                    !activeLevelIds.includes('A1') ||
                    activeLevelIds.some(level => !CourseData.levels.some(entry => entry.id === level))) {
                    throw new Error('No se pudieron preparar los niveles del curso activo.');
                }
                const activeCurricula = await Promise.all(
                    activeLevelIds.map(level => CurriculumLoader.load(activeLanguage, level))
                );
                const curriculaByLevel = new Map(activeCurricula.map(curriculum => [curriculum.id, curriculum]));
                if (activeLevelIds.some(level => !curriculaByLevel.has(level))) {
                    throw new Error('Falta un nivel del curso activo.');
                }
                CourseData.levels = CourseData.levels.map(level => curriculaByLevel.get(level.id) || level);
                STUDY_LANGUAGE_LABEL = LanguageManager.getLanguage(activeLanguage).name;
                this.renderStudyLanguageSelector();

                AudioEngine.init();
                AudioEngine.setRate((await DB.get('settings', 'audioPlaybackRate')) ?? 0.85, false);
                AudioEngine.setVoice((await DB.get('settings', 'audioVoiceURI')) || 'auto', false);

                this.xp = (await DB.get('settings', 'userXp')) || 0;
                this.completedUnits = (await DB.get('settings', 'completedUnits')) || [];
                this.completedLessons = (await DB.get('settings', 'completedLessons')) || [];
                this.studyActivity = StudyActivity.normalize(await DB.get('settings', 'studyActivity'), new Date());
                DB.set('settings', 'studyActivity', this.studyActivity).catch(err => console.error('No se pudo inicializar la actividad diaria:', err));
                try { if (localStorage.getItem('bs_dark') === '1') document.body.classList.add('dark-mode'); } catch (e) {}
                try {
                    if (navigator.storage && typeof navigator.storage.persist === 'function') {
                        await navigator.storage.persist();
                    }
                } catch (error) {
                    console.warn('El navegador no concedió almacenamiento persistente:', error);
                }
                await this.updateStoragePersistenceStatus();

                this.updateUI();
                this.syncNavigationPills();
                this.updateTopbarChipSpacing();
                this.renderCourseRoute();
                this.updateSrsView();
                this.renderDict();
                this.scrollToCurrentUnit(false);
                document.querySelectorAll('.learning-action-sheet').forEach(sheet => {
                    sheet.addEventListener('touchstart', event => { this.learningSheetTouchStart = event.touches[0].clientY; }, { passive: true });
                    sheet.addEventListener('touchend', event => {
                        if (event.changedTouches[0].clientY - this.learningSheetTouchStart > 80) {
                            this.closeLearningActionSheet(sheet.closest('.learning-action-sheet-overlay').id);
                        }
                    }, { passive: true });
                });
                const unitSheet = document.getElementById('unitBottomSheet');
                if (unitSheet) {
                    const unitOverlay = document.getElementById('unitSheetOverlay');
                    if (unitOverlay) unitOverlay.addEventListener('animationend', event => {
                        if (event.target === unitSheet && event.animationName === 'unit-sheet-slide-out' && unitOverlay.classList.contains('is-closing')) {
                            this.finishUnitSheetClose();
                        }
                    });
                    unitSheet.addEventListener('touchstart', event => {
                        this.unitSheetTouchStart = event.touches[0].clientY;
                    }, { passive: true });
                    unitSheet.addEventListener('touchend', event => {
                        if (event.changedTouches[0].clientY - this.unitSheetTouchStart > 80) this.closeUnitSheet();
                    }, { passive: true });
                }
                document.addEventListener('keydown', event => {
                    const activeLearningOverlay = document.querySelector('.learning-action-sheet-overlay:not([hidden])');
                    if (activeLearningOverlay) {
                        const focusable = Array.from(activeLearningOverlay.querySelectorAll(
                            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
                        )).filter(element => element.getClientRects().length && getComputedStyle(element).visibility !== 'hidden');
                        if (event.key === 'Tab' && focusable.length) {
                            const first = focusable[0];
                            const last = focusable[focusable.length - 1];
                            if (event.shiftKey && (document.activeElement === first || !activeLearningOverlay.contains(document.activeElement))) {
                                event.preventDefault();
                                last.focus();
                            } else if (!event.shiftKey && (document.activeElement === last || !activeLearningOverlay.contains(document.activeElement))) {
                                event.preventDefault();
                                first.focus();
                            }
                        }
                        if (event.key === 'Escape') {
                            event.preventDefault();
                            this.closeLearningActionSheet(activeLearningOverlay.id);
                            return;
                        }
                    }
                    const activeUnitOverlay = document.getElementById('unitSheetOverlay');
                    if (activeUnitOverlay && !activeUnitOverlay.hidden) {
                        const focusable = Array.from(activeUnitOverlay.querySelectorAll(
                            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
                        )).filter(element => element.getClientRects().length && getComputedStyle(element).visibility !== 'hidden');
                        if (event.key === 'Tab' && focusable.length) {
                            const first = focusable[0];
                            const last = focusable[focusable.length - 1];
                            if (event.shiftKey && (document.activeElement === first || !activeUnitOverlay.contains(document.activeElement))) {
                                event.preventDefault();
                                last.focus();
                            } else if (!event.shiftKey && (document.activeElement === last || !activeUnitOverlay.contains(document.activeElement))) {
                                event.preventDefault();
                                first.focus();
                            }
                        }
                        if (event.key === 'Escape') {
                            event.preventDefault();
                            this.closeUnitSheet();
                            return;
                        }
                    }
                    if (event.key === 'Escape') this.closeUnitSheet();
                });
                window.addEventListener('scroll', () => this.updateJumpToCurrentVisibility(), { passive: true });
                window.addEventListener('resize', () => this.updateJumpToCurrentVisibility());

                window.addEventListener('online', () => this.checkNetwork());
                window.addEventListener('offline', () => this.checkNetwork());
                this.checkNetwork();

                // SW Registration
                if ('serviceWorker' in navigator) {
                    navigator.serviceWorker.register('./service-worker.js').catch(err => console.log('SW Registration error:', err));
                }
            },
            checkNetwork() {
                const status = document.getElementById('connectionStatus');
                if (status) {
                    status.classList.toggle('online', navigator.onLine);
                    status.classList.toggle('offline', !navigator.onLine);
                    status.textContent = navigator.onLine ? 'Online' : 'Sin conexión';
                    status.title = navigator.onLine ? 'El dispositivo tiene conexión' : 'El dispositivo no tiene conexión';
                }
            },
            toggleTheme() { document.body.classList.toggle('dark-mode'); try { localStorage.setItem('bs_dark', document.body.classList.contains('dark-mode') ? '1' : '0'); } catch (e) {} },
            syncNavigationPills() {
                return window.NavigationPillsView.render(document);
            },
            updateTopbarChipSpacing() {
                const metrics = document.querySelector('.topbar-metrics');
                if (!metrics) return;
                const compact = window.matchMedia ? window.matchMedia('(max-width: 380px)') : null;
                const apply = () => { metrics.style.gap = compact && compact.matches ? '4px' : '8px'; this.applyTopbarChipLabels(); };
                apply();
                if (compact && compact.addEventListener) compact.addEventListener('change', apply);
                else if (compact && compact.addListener) compact.addListener(apply);
            },
            applyTopbarChipLabels() {
                const compact = window.matchMedia && window.matchMedia('(max-width: 380px)').matches;
                const streak = document.getElementById('studyStreakText');
                const xp = document.getElementById('studyDailyXpText');
                const update = (node, label, ariaPrefix, transform) => {
                    if (!node) return;
                    const full = node.dataset.fullLabel || node.textContent.trim();
                    node.dataset.fullLabel = full;
                    const parent = node.closest('.topbar-chip');
                    if (parent) {
                        parent.title = ariaPrefix + full;
                        parent.setAttribute('aria-label', ariaPrefix + full);
                    }
                    node.textContent = compact ? transform(full) : full;
                };
                update(streak, '', 'Racha actual: ', value => value.replace(/\s+d[ií]as?$/i, ''));
                update(xp, '', 'XP de hoy frente a tu meta: ', value => value.replace(/^Meta:\s*/i, ''));
            },
            switchView(viewId, btn) {
                document.querySelectorAll('.app-view').forEach(el => el.classList.remove('active'));
                const targetView = document.getElementById(`view-${viewId}`);
                if (!targetView) return;
                targetView.classList.add('active');
                document.body.classList.toggle('lesson-active', viewId === 'lesson');
                const navGroup = ({ route: 'learn', lesson: 'learn', 'writing-practice': 'learn', srs: 'review', ai: 'tutor', dict: 'tutor', profile: 'profile', settings: 'profile' })[viewId];
                document.querySelectorAll('.nav-btn').forEach(el => {
                    const active = !!navGroup && el.dataset.navGroup === navGroup;
                    el.classList.toggle('active', active);
                    if (active) el.setAttribute('aria-current', 'page');
                    else el.removeAttribute('aria-current');
                });
                this.syncNavigationPills();
                if (viewId === 'srs' || viewId === 'profile' || viewId === 'route') this.updateSrsView();
                if (viewId === 'route') {
                    this.renderCourseRoute();
                    this.scrollToCurrentUnit(true);
                }
            },
            async updateStoragePersistenceStatus() {
                const status = document.getElementById('storagePersistenceStatus');
                if (!status) return;
                if (!navigator.storage || typeof navigator.storage.persisted !== 'function') {
                    status.textContent = 'Este navegador no permite consultar el estado de persistencia.';
                    status.dataset.persisted = 'unsupported';
                    return;
                }
                try {
                    const persisted = await navigator.storage.persisted();
                    status.dataset.persisted = String(persisted);
                    status.textContent = persisted
                        ? 'Almacenamiento persistente concedido por el navegador.'
                        : 'El navegador no ha concedido persistencia. Exporta tu copia JSON con regularidad.';
                } catch (error) {
                    status.dataset.persisted = 'unknown';
                    status.textContent = 'No se pudo consultar la persistencia. Exporta tu copia JSON con regularidad.';
                }
            },
            toggleLearningTool(id) {
                const panel = document.getElementById(id);
                if (!panel) return;
                const shouldOpen = !panel.open;
                document.querySelectorAll('.learning-tool-panel').forEach(item => { item.open = false; });
                document.querySelectorAll('.learning-tool-button').forEach(button => {
                    button.setAttribute('aria-expanded', String(button.dataset.toolTarget === id && shouldOpen));
                });
                panel.open = shouldOpen;
            },

            scrollToCurrentUnit(smooth = true) {
                const route = document.getElementById('view-route');
                const current = document.querySelector('#courseContainer .learning-unit-node[data-path-state="current"]') ||
                    document.querySelector('#courseContainer .learning-unit-node');
                if (!current || !route || !route.classList.contains('active')) {
                    this.updateJumpToCurrentVisibility();
                    return;
                }
                const behavior = smooth && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto';
                const section = current.closest('.unit-path-section');
                const banner = section && section.querySelector('.unit-path-section-banner');
                const bubble = section && section.querySelector('.current-unit-start-bubble');
                if (banner && bubble) {
                    const stickyTop = parseFloat(getComputedStyle(banner).top) || 58;
                    const targetTop = stickyTop + banner.getBoundingClientRect().height + 12;
                    const bubbleTop = bubble.getBoundingClientRect().top;
                    window.scrollTo({ top: Math.max(0, window.scrollY + bubbleTop - targetTop), behavior });
                } else if (banner) {
                    const stickyTop = parseFloat(getComputedStyle(banner).top) || 58;
                    const targetTop = stickyTop + banner.getBoundingClientRect().height + 12;
                    const nodeTop = current.getBoundingClientRect().top;
                    window.scrollTo({ top: Math.max(0, window.scrollY + nodeTop - targetTop), behavior });
                } else {
                    current.scrollIntoView({ behavior, block: 'center' });
                }
                this.updateJumpToCurrentVisibility();
            },
            addXp(amount) {
                this.xp += amount;
                DB.set('settings', 'userXp', this.xp).catch(err => console.error('No se pudo guardar la experiencia:', err));
                this.recordStudyActivity('points', amount).catch(err => console.error('No se pudo guardar la actividad diaria:', err));
                this.updateUI();
            },
            recordStudyActivity(kind, amount = 0) {
                this.studyActivity = StudyActivity.record(this.studyActivity, kind, amount, new Date());
                if (typeof StudyHistory !== 'undefined') StudyHistory.record(kind, amount, new Date());
                this.updateStudyDashboard();
                return DB.set('settings', 'studyActivity', this.studyActivity);
            },
            recordSkillActivity(skill, isCorrect) {
                if (typeof StudyActivity === 'undefined') return Promise.resolve();
                this.studyActivity = StudyActivity.recordSkill(this.studyActivity, skill, isCorrect, new Date());
                if (typeof StudyHistory !== 'undefined') StudyHistory.recordSkill(skill, isCorrect, new Date());
                this.updateStudyDashboard();
                return DB.set('settings', 'studyActivity', this.studyActivity);
            },
            recordSkillSession(skill) {
                if (typeof StudyActivity === 'undefined') return Promise.resolve();
                this.studyActivity = StudyActivity.recordSkillSession(this.studyActivity, skill, new Date());
                if (typeof StudyHistory !== 'undefined') StudyHistory.recordSession(skill, new Date());
                this.updateStudyDashboard();
                return DB.set('settings', 'studyActivity', this.studyActivity);
            },
            renderStudyLanguageSelector() {
                const active = LanguageManager.getLanguage(LanguageManager.getActiveLanguage());
                const trigger = document.getElementById('studyLanguageTrigger');
                const flag = document.getElementById('studyLanguageFlag');
                const name = document.getElementById('studyLanguageName');
                if (!active) return;
                if (flag) flag.textContent = active.flag;
                if (name) name.textContent = active.name;
                if (trigger) {
                    trigger.setAttribute('aria-label', 'Cambiar idioma de estudio. ' + active.name + ' actual');
                    trigger.setAttribute('title', 'Cambiar idioma de estudio. ' + active.name + ' actual');
                }
            },
            renderStudyLanguageSheet() {
                const languages = LanguageManager.list();
                const active = LanguageManager.getLanguage(LanguageManager.getActiveLanguage());
                if (!active) return;
                const level = CourseData.levels.find(entry => entry.id === this.selectedLearningLevel) || CourseData.levels[0];
                const progress = level ? this.getLearningLevelProgress(level) : { total: 0, completed: 0, percent: 0 };
                if (typeof window.renderStudyLanguageSheetView !== 'function') return;
                window.renderStudyLanguageSheetView({
                    languages,
                    active,
                    level,
                    progress,
                    onSelect: code => this.setStudyLanguage(code)
                });
            },
            openStudyLanguageSheet() {
                const trigger = document.getElementById('studyLanguageTrigger');
                this.learningSheetReturnFocus = trigger;
                this.renderStudyLanguageSheet();
                this.openLearningActionSheet('studyLanguageSheetOverlay');
            },
            async setStudyLanguage(code) {
                const status = document.getElementById('studyLanguageSheetStatus');
                if (code === LanguageManager.getActiveLanguage()) {
                    if (status) status.textContent = 'Este idioma ya está activo.';
                    return;
                }
                try {
                    await LanguageManager.setActiveLanguage(code);
                    if (status) status.textContent = 'Cambiando de idioma…';
                    window.location.reload();
                } catch (error) {
                    if (status) status.textContent = error && error.message ? error.message : 'No se pudo cambiar el idioma.';
                    this.renderStudyLanguageSelector();
                    this.renderStudyLanguageSheet();
                }
            },
            setDailyGoal(goal) {
                try {
                    this.studyActivity = StudyActivity.setGoal(this.studyActivity, Number(goal), new Date());
                    this.updateStudyDashboard();
                    DB.set('settings', 'studyActivity', this.studyActivity).catch(err => console.error('No se pudo guardar el objetivo diario:', err));
                } catch (error) {
                    console.error('Objetivo diario no válido:', error);
                    this.updateStudyDashboard();
                }
            },
            renderStudyHistory() {
                if (typeof window.renderStudyHistoryView !== 'function') return;
                window.renderStudyHistoryView(typeof StudyHistory === 'undefined' ? null : StudyHistory);
            },
            updateStudyDashboard() {
                if (typeof StudyActivity === 'undefined' || !this.studyActivity) return;
                this.studyActivity = StudyActivity.normalize(this.studyActivity, new Date());
                this.renderStudyHistory();
                const streak = StudyActivity.currentStreak(this.studyActivity, new Date());
                const goal = this.studyActivity.dailyGoal;
                const earned = this.studyActivity.todayXp;
                const percent = goal > 0 ? Math.min(100, Math.round(earned / goal * 100)) : 0;
                const skillStats = this.studyActivity.skillStats || {};
                const skillLabels = [
                    ['recognition', 'studySkillRecognitionText'],
                    ['translation', 'studySkillTranslationText'],
                    ['listening', 'studySkillListeningText'],
                    ['sentenceBuilding', 'studySkillSentenceText'],
                    ['writing', 'studySkillWritingText']
                ].map(([key, id]) => {
                    const stats = skillStats[key] || { attempts: 0, correct: 0, incorrect: 0, sessions: 0 };
                    const accuracy = stats.attempts ? Math.round(stats.correct / stats.attempts * 100) : 0;
                    const resultCounts = stats.attempts
                        ? stats.attempts + (stats.attempts === 1 ? ' intento · ' : ' intentos · ') +
                            stats.correct + ' aciertos · ' + stats.incorrect + ' errores'
                        : '';
                    const base = stats.attempts
                        ? (stats.attempts < 10
                            ? resultCounts + ' · datos iniciales (mínimo 10)'
                            : resultCounts + ' · ' + accuracy + '% acierto')
                        : 'Sin intentos';
                    return {
                        id,
                        text: key === 'writing' && stats.sessions ? base + ' · ' + stats.sessions + ' prácticas libres' : base
                    };
                });
                if (typeof window.StudyDashboardView !== 'undefined') {
                    window.StudyDashboardView.render({
                        streakLabel: streak + (streak === 1 ? ' día' : ' días'),
                        recordLabel: 'Récord: ' + this.studyActivity.longestStreak +
                            (this.studyActivity.longestStreak === 1 ? ' día' : ' días'),
                        goal,
                        earned,
                        percent,
                        goalStatus: earned >= goal ? '¡Objetivo diario cumplido!' :
                            'Te faltan ' + (goal - earned) + ' XP para alcanzar tu objetivo.',
                        lessonsLabel: this.studyActivity.todayLessons +
                            (this.studyActivity.todayLessons === 1 ? ' lección hoy' : ' lecciones hoy'),
                        reviewsLabel: this.studyActivity.todayReviews +
                            (this.studyActivity.todayReviews === 1 ? ' tarjeta repasada hoy' : ' tarjetas repasadas hoy'),
                        skills: skillLabels
                    });
                }
                this.applyTopbarChipLabels();
            },
            async markUnitCompleted(unitId) {
                if (!this.completedUnits.includes(unitId)) {
                    this.completedUnits.push(unitId);
                    await DB.set('settings', 'completedUnits', this.completedUnits);
                    try {
                        const completedLevel = this.findCourseUnit(unitId);
                        if ((!completedLevel || completedLevel.level.id !== 'B2') && localStorage.getItem('bahasaStudioUnitSkipId') === unitId) {
                            localStorage.removeItem('bahasaStudioUnitSkipId');
                        }
                    } catch (error) {}
                    this.addXp(20);
                    const selectedLevel = CourseData.levels.find(level => level.id === this.selectedLearningLevel);
                    if (selectedLevel && selectedLevel.id !== 'B2' && !selectedLevel.units.some(unit =>
                        isUnitUnlocked(selectedLevel, unit) && !getUnitProgressState(selectedLevel, unit).completed
                    )) {
                        this.selectedLearningLevel = getCurrentLearningLevelId();
                    }
                    this.recentlyCompletedUnitId = unitId;
                    this.renderCourseRoute();
                }
            },
            updateUI() {
                document.getElementById('totalExpBadge').innerText = `${this.xp} XP`;
                const a1 = CourseData.levels.find(level => level.id === 'A1');
                const total = a1 ? a1.units.length : 0;
                const completed = a1 ? a1.units.filter(unit => this.completedUnits.includes(unit.id)).length : 0;
                const percent = total ? Math.round(completed / total * 100) : 0;
                const fill = document.getElementById('courseProgressFill');
                const label = document.getElementById('courseProgressText');
                const bar = fill && fill.parentElement;
                if (fill) fill.style.width = percent + '%';
                if (label) label.textContent = `${percent}% · ${completed}/${total} unidades`;
                if (bar) bar.setAttribute('aria-valuenow', String(percent));

                const a2 = CourseData.levels.find(level => level.id === 'A2');
                const a2Total = a2 ? a2.units.length : 0;
                const a2Completed = a2 ? a2.units.filter(unit => this.completedUnits.includes(unit.id)).length : 0;
                const a2Percent = a2Total ? Math.round(a2Completed / a2Total * 100) : 0;
                const a2Fill = document.getElementById('a2CourseProgressFill');
                const a2Label = document.getElementById('a2CourseProgressText');
                const a2Bar = a2Fill && a2Fill.parentElement;
                if (a2Fill) a2Fill.style.width = a2Percent + '%';
                if (a2Label) a2Label.textContent = a2Percent + '% · ' + a2Completed + '/' + a2Total + ' unidades';
                if (a2Bar) a2Bar.setAttribute('aria-valuenow', String(a2Percent));

                this.updateStudyDashboard();
            },
            async selectLearningLevel(levelId) {
                const levelIndex = CourseData.levels.findIndex(level => level.id === levelId);
                if (levelIndex < 0 || (levelId === 'A2' && !A2_RELEASE_ENABLED)) return false;
                const level = CourseData.levels[levelIndex];
                const units = Array.isArray(level.units) ? level.units : [];
                if (!units.length) {
                    const requestId = ++this.learningLevelLoadRequest;
                    const status = document.getElementById('learningLevelSheetStatus');
                    if (status) status.textContent = 'Cargando el nivel ' + levelId + '…';
                    try {
                        let pending = this.learningLevelLoads.get(levelId);
                        if (!pending) {
                            pending = CurriculumLoader.load(LanguageManager.getActiveLanguage(), levelId);
                            this.learningLevelLoads.set(levelId, pending);
                            this.renderLearningLevelSheet();
                        }
                        const curriculum = await pending;
                        if (!curriculum || !Array.isArray(curriculum.units) || !curriculum.units.length) {
                            throw new Error('El nivel no contiene unidades disponibles.');
                        }
                        CourseData.levels[levelIndex] = curriculum;
                        this.learningLevelLoads.delete(levelId);
                        if (requestId !== this.learningLevelLoadRequest) return false;
                        if (status) status.textContent = '';
                    } catch (error) {
                        this.learningLevelLoads.delete(levelId);
                        if (requestId === this.learningLevelLoadRequest && status) {
                            status.textContent = error && error.message
                                ? error.message + ' Puedes intentarlo de nuevo.'
                                : 'No se pudo cargar el nivel. Puedes intentarlo de nuevo.';
                            this.renderLearningLevelSheet();
                        }
                        return false;
                    }
                    if (requestId !== this.learningLevelLoadRequest) return false;
                } else {
                    // A new immediate selection invalidates any older pending request.
                    this.learningLevelLoadRequest += 1;
                    const status = document.getElementById('learningLevelSheetStatus');
                    if (status) status.textContent = '';
                }
                this.selectedLearningLevel = levelId;
                this.closeLearningActionSheet('learningLevelSheetOverlay');
                this.renderCourseRoute();
                this.scrollToCurrentUnit(false);
                return true;
            },
            getVisibleLearningUnits(level) {
                if (!level) return [];
                return level.id === 'B2' ? level.units.slice(0, 60) : level.units;
            },
            getLearningLevelProgress(level) {
                const units = this.getVisibleLearningUnits(level);
                const completed = units.filter(unit => getUnitProgressState(level, unit).completed).length;
                return { total: units.length, completed, percent: units.length ? Math.round(completed / units.length * 100) : 0 };
            },
            renderLearningLevelSheet() {
                const languageLabel = document.getElementById('learningLevelLanguageLabel');
                if (languageLabel) {
                    languageLabel.textContent = STUDY_LANGUAGE_LABEL;
                    languageLabel.setAttribute('aria-label', 'Idioma: ' + STUDY_LANGUAGE_LABEL);
                }
                window.renderLearningLevelSheetView({
                    content: document.getElementById('learningLevelSheetContent'),
                    levels: CourseData.levels.map(level => {
                        const hasUnits = Array.isArray(level.units) && level.units.length > 0;
                        const progress = hasUnits
                            ? this.getLearningLevelProgress(level)
                            : { total: Number.isInteger(level.totalUnits) ? level.totalUnits : 0, completed: 0, percent: 0 };
                        return {
                            id: level.id,
                            completed: progress.completed,
                            total: progress.total,
                            selected: level.id === this.selectedLearningLevel,
                            disabled: (level.id === 'A2' && !A2_RELEASE_ENABLED) || this.learningLevelLoads.has(level.id)
                        };
                    }),
                    onSelect: levelId => this.selectLearningLevel(levelId)
                });
            },
            openLearningLevelSheet() {
                const overlay = document.getElementById('learningLevelSheetOverlay');
                const trigger = document.getElementById('learningLevelTrigger');
                if (!overlay) return;
                this.learningSheetReturnFocus = trigger;
                const status = document.getElementById('learningLevelSheetStatus');
                if (status && !this.learningLevelLoads.size) status.textContent = '';
                this.renderLearningLevelSheet();
                this.openLearningActionSheet('learningLevelSheetOverlay');
            },
            openLearningToolsSheet(event) {
                if (event) event.stopPropagation();
                this.learningSheetReturnFocus = event && event.currentTarget ? event.currentTarget : null;
                this.openLearningActionSheet('learningToolsSheetOverlay');
            },
            openLearningToolFromSheet(id) {
                this.closeLearningActionSheet('learningToolsSheetOverlay');
                window.setTimeout(() => this.toggleLearningTool(id), 0);
            },
            openLearningActionSheet(overlayId) {
                const overlay = document.getElementById(overlayId);
                const sheet = overlay && overlay.querySelector('.learning-action-sheet');
                if (!overlay || !sheet) return;
                overlay.classList.remove('is-closing');
                overlay.hidden = false;
                document.body.classList.add('learning-action-sheet-open');
                const close = sheet.querySelector('.learning-sheet-close');
                if (close) close.focus();
            },
            closeLearningActionSheet(overlayId) {
                const overlay = document.getElementById(overlayId);
                if (!overlay || overlay.hidden) {
                    if (this.learningSheetReturnFocus && typeof this.learningSheetReturnFocus.focus === 'function') this.learningSheetReturnFocus.focus();
                    return;
                }
                const finish = () => {
                    overlay.hidden = true;
                    overlay.classList.remove('is-closing');
                    document.body.classList.remove('learning-action-sheet-open');
                    const returnFocus = this.learningSheetReturnFocus;
                    this.learningSheetReturnFocus = null;
                    if (returnFocus && typeof returnFocus.focus === 'function') returnFocus.focus();
                };
                if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                    finish();
                    return;
                }
                overlay.classList.add('is-closing');
                window.setTimeout(finish, 180);
            },
            handleLearningSheetBackdrop(event) {
                if (event.target && event.target.classList.contains('learning-action-sheet-overlay')) {
                    this.closeLearningActionSheet(event.currentTarget.id);
                }
            },
            showUnitPathNotice(message) {
                const notice = document.getElementById('unitPathNotice');
                if (!notice) return;
                notice.textContent = message;
                notice.hidden = false;
                window.clearTimeout(this.unitPathNoticeTimer);
                this.unitPathNoticeTimer = window.setTimeout(() => { notice.hidden = true; }, 3200);
            },
            findCourseUnit(unitId) {
                for (const level of getLevels()) {
                    const unit = level.units.find(entry => entry.id === unitId);
                    if (unit) return { level, unit };
                }
                return null;
            },
            getUnitUnlockMessage(level, unit) {
                if (level.id === 'B2') return 'B2 continúa en desarrollo.';
                const levelIndex = CourseData.levels.findIndex(entry => entry.id === level.id);
                const unitIndex = level.units.findIndex(entry => entry.id === unit.id);
                const previousUnit = unitIndex > 0 ? level.units[unitIndex - 1] :
                    levelIndex > 0 ? CourseData.levels[levelIndex - 1].units.slice(-1)[0] : null;
                const previousLevel = unitIndex > 0 ? level : levelIndex > 0 ? CourseData.levels[levelIndex - 1] : null;
                const previousNumber = previousLevel ? previousLevel.units.findIndex(entry => entry.id === previousUnit.id) + 1 : 1;
                return previousUnit ? 'Completa la Unidad ' + previousNumber + ' para desbloquear esta' : 'Esta unidad todavía está bloqueada.';
            },
            openUnitSheet(unitId, trigger) {
                const found = this.findCourseUnit(unitId);
                if (!found) return;
                const level = found.level;
                const unit = found.unit;
                if (!isUnitUnlocked(level, unit)) {
                    this.showUnitPathNotice(this.getUnitUnlockMessage(level, unit));
                    return;
                }
                const progress = getUnitProgressState(level, unit);
                const nextLesson = progress.lessons.find(lesson =>
                    !this.completedLessons.includes(unitLessonProgressKey(unit.id, lesson.index))
                );
                const lessonIndex = nextLesson ? nextLesson.index : 0;
                const actionLabel = progress.allLessonsComplete && progress.requiresAssessment && !progress.completed
                    ? 'Hacer evaluación final'
                    : 'Empezar lección ' + (lessonIndex + 1);
                const lessonChoices = progress.completed
                    ? '<div class="unit-sheet-review-choices"><p>Elige una lección para repasar</p><div class="unit-sheet-review-grid">' +
                        progress.lessons.map(lesson =>
                            '<button class="btn btn-outline unit-sheet-review-option" type="button" data-lesson-index="' + lesson.index + '"><span>Lección ' + (lesson.index + 1) +
                            '</span><small>' + App.escapeHtml(lesson.title) + '</small></button>'
                        ).join('') + '</div></div>'
                    : '';
                const primaryAction = progress.completed
                    ? ''
                    : '<button class="btn unit-sheet-primary" type="button" onclick="App.startUnitFromSheet(\'' + App.escapeHtml(unit.id) + '\')">' + actionLabel + '</button>';
                const content = document.getElementById('unitSheetContent');
                content.innerHTML = '<p class="eyebrow">' + App.escapeHtml(level.title) + '</p>' +
                    '<h2 id="unitSheetTitle">' + App.escapeHtml(unit.title) + '</h2>' +
                    '<p class="unit-sheet-description">' + App.escapeHtml(unit.desc || '') + '</p>' +
                    '<div class="unit-sheet-progress"><span>Lecciones</span><strong>' + progress.completedLessonCount + '/' + progress.lessons.length + '</strong></div>' +
                    '<div class="progress-bar unit-sheet-lesson-track" role="progressbar" aria-label="Progreso de lecciones" aria-valuemin="0" aria-valuemax="' + progress.lessons.length + '" aria-valuenow="' + progress.completedLessonCount + '" style="height:8px;min-height:8px;border-radius:999px;overflow:hidden;background:#8b8b8b"><div class="progress-fill" style="height:100%;min-height:8px;border-radius:999px;background:#0067C6;width:' + (progress.lessons.length ? progress.completedLessonCount / progress.lessons.length * 100 : 0) + '%"></div></div>' +
                    primaryAction + lessonChoices +
                    '<button class="btn btn-outline unit-sheet-grammar-toggle" type="button" onclick="App.toggleUnitGrammar()">Ver gramática</button>' +
                    '<div id="unitSheetGrammar" class="unit-sheet-grammar" hidden>' + App.escapeHtml(unit.grammar || 'No hay notas gramaticales para esta unidad.') + '</div>';
                content.querySelectorAll('.unit-sheet-review-option').forEach(button => {
                    button.addEventListener('click', () => this.startUnitLessonFromSheet(unit.id, Number(button.dataset.lessonIndex)));
                });
                const sheet = document.getElementById('unitBottomSheet');
                sheet.style.backgroundColor = '#ffffff';
                sheet.style.color = '#1f2937';
                sheet.style.borderTop = '1px solid #d1d5db';
                sheet.style.paddingBottom = 'calc(22px + env(safe-area-inset-bottom))';
                content.querySelectorAll('.eyebrow, .unit-sheet-description').forEach(element => { element.style.color = '#4b5563'; });
                const grammar = content.querySelector('.unit-sheet-grammar');
                if (grammar) grammar.style.color = '#1f2937';
                const overlay = document.getElementById('unitSheetOverlay');
                const returnFocus = trigger && trigger.isConnected ? trigger : document.activeElement;
                this.unitSheetReturnFocus = returnFocus && returnFocus !== document.body ? returnFocus : null;
                overlay.classList.remove('is-closing');
                overlay.hidden = false;
                document.body.classList.add('unit-sheet-open');
                const close = overlay.querySelector('.unit-sheet-close');
                if (close) close.focus();
            },
            startUnitFromSheet(unitId) {
                const found = this.findCourseUnit(unitId);
                if (!found || !isUnitUnlocked(found.level, found.unit)) return;
                const progress = getUnitProgressState(found.level, found.unit);
                this.closeUnitSheet();
                if (progress.allLessonsComplete && progress.requiresAssessment && !progress.completed) {
                    LessonEngine.startUnitAssessment(unitId);
                } else {
                    const nextLesson = progress.lessons.find(lesson =>
                        !this.completedLessons.includes(unitLessonProgressKey(unitId, lesson.index))
                    );
                    LessonEngine.startUnitById(unitId, nextLesson ? nextLesson.index : 0);
                }
            },
            startUnitLessonFromSheet(unitId, lessonIndex) {
                const found = this.findCourseUnit(unitId);
                if (!found || !isUnitUnlocked(found.level, found.unit)) return;
                const progress = getUnitProgressState(found.level, found.unit);
                if (!progress.completed || !Number.isInteger(lessonIndex) ||
                    lessonIndex < 0 || lessonIndex >= progress.lessons.length) return;
                this.closeUnitSheet();
                LessonEngine.startUnitById(unitId, lessonIndex);
            },
            toggleUnitGrammar() {
                const grammar = document.getElementById('unitSheetGrammar');
                if (!grammar) return;
                grammar.hidden = !grammar.hidden;
            },
            finishUnitSheetClose() {
                const overlay = document.getElementById('unitSheetOverlay');
                if (overlay) {
                    overlay.hidden = true;
                    overlay.classList.remove('is-closing');
                }
                document.body.classList.remove('unit-sheet-open');
                const returnFocus = this.unitSheetReturnFocus;
                this.unitSheetReturnFocus = null;
                if (returnFocus && returnFocus.isConnected && returnFocus.getClientRects().length) returnFocus.focus();
            },
            closeUnitSheet() {
                const overlay = document.getElementById('unitSheetOverlay');
                if (!overlay || overlay.hidden) {
                    document.body.classList.remove('unit-sheet-open');
                    return;
                }
                if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                    this.finishUnitSheetClose();
                    return;
                }
                overlay.classList.add('is-closing');
            },
            handleUnitSheetBackdrop(event) {
                if (event.target && event.target.id === 'unitSheetOverlay') this.closeUnitSheet();
            },
            populateEmergencyUnitSelect() {
                const select = document.getElementById('emergencyUnitSelect');
                if (!select) return;
                const previous = select.value;
                select.replaceChildren();
                const placeholder = document.createElement('option');
                placeholder.value = '';
                placeholder.textContent = 'Selecciona una unidad';
                select.appendChild(placeholder);
                CourseData.levels.forEach(level => {
                    const availableUnits = level.id === 'B2' ? level.units.slice(0, 5) : level.units;
                    availableUnits.forEach((unit, index) => {
                    const option = document.createElement('option');
                    option.value = unit.id;
                    option.textContent = level.id + ' · Unidad ' + (index + 1) + ' — ' + unit.title;
                    if ((level.id === 'A2' && !A2_RELEASE_ENABLED) || level.id === 'B2') option.disabled = true;
                    
                    select.appendChild(option);
                    });
                });
                if (previous) select.value = previous;
            },
            confirmUnitJump(trigger) {
                const select = document.getElementById('emergencyUnitSelect');
                const found = select && this.findCourseUnit(select.value);
                if (!found) {
                    this.showUnitPathNotice('Selecciona una unidad primero.');
                    return;
                }
                if (found.level.id === 'B2') {
                    this.showUnitPathNotice('No se puede saltar a las unidades de B2 desde este selector.');
                    return;
                }
                if (found.level.id === 'A2' && !A2_RELEASE_ENABLED) {
                    this.showUnitPathNotice('Este nivel todavía no está abierto.');
                    return;
                }
                if (!window.confirm('¿Saltar a ' + found.unit.title + '? Esto solo habilita el acceso local; no marca la unidad como completada ni aprobada.')) return;
                try {
                    localStorage.setItem('bahasaStudioUnitSkipId', found.unit.id);
                } catch (error) {
                    this.showUnitPathNotice('No se pudo guardar el salto en este dispositivo.');
                    return;
                }
                this.selectedLearningLevel = found.level.id;
                this.switchView('route');
                this.renderCourseRoute();
                const returnTrigger = Array.from(document.querySelectorAll('#courseContainer .learning-unit-node'))
                    .find(node => node.dataset.unitId === found.unit.id);
                this.openUnitSheet(found.unit.id, returnTrigger || trigger);
            },
            updateJumpToCurrentVisibility() {
                return window.CurrentUnitJumpView.updateVisibility(document);
            },
            renderCourseRoute() {
                return window.renderCourseRouteView.call(this);
            },
            async updateSrsView() {
                const due = await SRSEngine.getDueItems();
                document.getElementById('srsCountText').innerText = due.length;
                const sessionControls = document.getElementById('srsSessionControls');
                if (sessionControls) sessionControls.hidden = due.length === 0;
                const allVocab = getLearningLevels().flatMap(level => level.units.flatMap(unit => unit.vocab || []));
                const language = LanguageManager.getActiveLanguage();
                const vocabById = new Map(allVocab.filter(v => v && v.id).map(v => [v.id, adaptSrsVocabulary(v, language)]));
                const uniqueVocab = getUniqueLearningVocabulary().map(word => adaptSrsVocabulary(word, language)).filter(Boolean);
                const allIds = new Set([...allVocab.filter(v => v && v.id).map(v => v.id), ...Object.keys(LEGACY_SRS_ID_ALIASES)]);
                for (const [legacyId, canonicalId] of Object.entries(LEGACY_SRS_ID_ALIASES)) {
                    const canonicalWord = vocabById.get(canonicalId);
                    if (canonicalWord) vocabById.set(legacyId, canonicalWord);
                }
                const srsByWord = new Map();
                for (const item of await DB.getAll('srs')) {
                    if (!item.val || !allIds.has(item.key)) continue;
                    const word = vocabById.get(item.key);
                    const key = String(word && word.text || '').trim().toLocaleLowerCase();
                    if (!key) continue;
                    if (!srsByWord.has(key)) srsByWord.set(key, { attempts: 0, correct: 0, incorrect: 0, repetition: 0, savedForReview: false, lastQuality: null, lastQualityReviewedAt: null, seenStates: new Set() });
                    const aggregate = srsByWord.get(key);
                    aggregate.savedForReview = aggregate.savedForReview || item.val.savedForReview === true;
                    const signature = JSON.stringify([
                        item.val.attempts || 0, item.val.correct || 0, item.val.incorrect || 0,
                        item.val.lastReviewed ?? null, item.val.interval || 0, item.val.repetition || 0,
                        item.val.efactor ?? 2.5, item.val.nextReview ?? null, item.val.lastQuality ?? null
                    ]);
                    if (!aggregate.seenStates) aggregate.seenStates = new Set();
                    if (aggregate.seenStates.has(signature)) continue;
                    aggregate.seenStates.add(signature);
                    const attempts = AdaptiveLearning.normalizeSrsCount(item.val.attempts);
                    aggregate.attempts += attempts;
                    aggregate.correct += Math.min(AdaptiveLearning.normalizeSrsCount(item.val.correct), attempts);
                    aggregate.incorrect += Math.min(AdaptiveLearning.normalizeSrsCount(item.val.incorrect), attempts);
                    aggregate.repetition = Math.max(aggregate.repetition,
                        AdaptiveLearning.normalizeSrsCount(item.val.repetition));
                    aggregate.lastReviewed = AdaptiveLearning.earliestValidTimestamp(
                        aggregate.lastReviewed, item.val.lastReviewed);
                    AdaptiveLearning.updateLatestSrsQuality(aggregate, item.val);
                }
                const allSrs = [...srsByWord.values()];
                const attempts = allSrs.reduce((sum, item) => sum + item.attempts, 0);
                const correct = allSrs.reduce((sum, item) => sum + item.correct, 0);
                const mastered = allSrs.filter(item => item.repetition > 3).length;
                const masteredPercent = uniqueVocab.length ? Math.round(mastered / uniqueVocab.length * 100) : 0;
                document.getElementById('statTotalVocab').innerText = uniqueVocab.length;
                document.getElementById('statTrackedVocab').innerText = allSrs.length;
                document.getElementById('statMastered').innerText = mastered;
                document.getElementById('statMasteredPercent').innerText = masteredPercent + '%';
                const masteredProgress = document.getElementById('statMasteredProgress');
                if (masteredProgress) {
                    masteredProgress.style.width = masteredPercent + '%';
                    masteredProgress.parentElement.setAttribute('aria-valuenow', String(masteredPercent));
                }
                document.getElementById('statAttempts').innerText = attempts;
                document.getElementById('statAccuracy').innerText = attempts ? Math.round(correct / attempts * 100) + '%' : '—';
                document.getElementById('statNeedsPractice').innerText = allSrs.filter(item => item.incorrect > 0 && item.repetition < 4).length;
                document.getElementById('statSavedForReview').innerText = allSrs.filter(item => item.savedForReview).length;

                const rankedWordHistory = [...srsByWord.entries()]
                    .filter(([, item]) => (item.incorrect > 0 || item.savedForReview) && item.repetition < 4)
                    .sort((a, b) => {
                        const savedPriority = Number(b[1].savedForReview) - Number(a[1].savedForReview);
                        if (savedPriority) return savedPriority;
                        const errorRateA = a[1].attempts > 0 ? a[1].incorrect / a[1].attempts : 0;
                        const errorRateB = b[1].attempts > 0 ? b[1].incorrect / b[1].attempts : 0;
                        if (errorRateA !== errorRateB) return errorRateB - errorRateA;
                        if (a[1].repetition !== b[1].repetition) return a[1].repetition - b[1].repetition;
                        const reviewedA = Number.isFinite(a[1].lastReviewed) ? a[1].lastReviewed : 0;
                        const reviewedB = Number.isFinite(b[1].lastReviewed) ? b[1].lastReviewed : 0;
                        if (reviewedA !== reviewedB) return reviewedA - reviewedB;
                        return b[1].incorrect - a[1].incorrect;
                    });
                const toAdaptiveWord = ([term, history]) => {
                    const word = uniqueVocab.find(entry => String(entry.text || '').trim().toLocaleLowerCase() === term);
                    return word ? {
                        id: word.id,
                        term: word.text,
                        incorrect: history.incorrect,
                        attempts: history.attempts,
                        repetition: history.repetition,
                        savedForReview: history.savedForReview,
                        lastQuality: history.lastQuality
                    } : null;
                };
                const weakWords = rankedWordHistory
                    .filter(([, item]) => item.savedForReview || item.incorrect >= 2 &&
                        (!Number.isSafeInteger(item.lastQuality) || item.lastQuality < 3))
                    .slice(0, 5).map(toAdaptiveWord).filter(Boolean);
                const isolatedWords = rankedWordHistory
                    .filter(([, item]) => !item.savedForReview && item.incorrect === 1 &&
                        (!Number.isSafeInteger(item.lastQuality) || item.lastQuality < 3))
                    .slice(0, 5).map(toAdaptiveWord).filter(Boolean);
                let nextLesson = null;
                let nextAssessment = null;
                let skillLesson = null;
                const weakestSkill = typeof AdaptiveLearning !== 'undefined'
                    ? AdaptiveLearning.weakestSkill(this.studyActivity && this.studyActivity.skillStats)
                    : null;
                const skillLessons = [];
                const a1Level = getLearningLevels().find(level => level.id === 'A1');
                const nextA1Unit = a1Level && a1Level.units.find(unit => !this.completedUnits.includes(unit.id));
                for (const level of getLearningLevels()) {
                    if (level.id === 'A2' && !A2_RELEASE_ENABLED) continue;
                    if (!['A1', 'A2'].includes(level.id)) continue;
                    for (const unit of level.units) {
                        if (this.completedUnits.includes(unit.id)) continue;
                        // Do not recommend a lesson from a unit the learner cannot open yet.
                        const unitProgress = getUnitProgressState(level, unit);
                        if (!isUnitUnlocked(level, unit, this.completedUnits, this.completedLessons)) continue;
                        if (level.id === 'A1' && (!nextA1Unit || unit.id !== nextA1Unit.id)) continue;
                        if (unitProgress.allLessonsComplete && unitProgress.requiresAssessment && !unitProgress.approved) {
                            if (!nextAssessment) nextAssessment = { unitId: unit.id, unitTitle: unit.title };
                            continue;
                        }
                        const unfinishedLessons = buildUnitLessons(unit).filter(entry =>
                            !this.completedLessons.includes(unitLessonProgressKey(unit.id, entry.index)));
                        if (!unfinishedLessons.length) continue;
                        const first = unfinishedLessons[0];
                        if (!nextLesson) {
                            nextLesson = { unitId: unit.id, lessonIndex: first.index, unitTitle: unit.title, title: first.title };
                        }
                        if (weakestSkill && Array.isArray(first.exercises)) {
                            skillLessons.push({
                                unitId: unit.id,
                                lessonIndex: first.index,
                                unitTitle: unit.title,
                                title: first.title,
                                exercises: first.exercises
                            });
                        }
                    }
                }
                if (weakestSkill && typeof AdaptiveLearning.selectSkillLesson === 'function') {
                    skillLesson = AdaptiveLearning.selectSkillLesson(weakestSkill.key, skillLessons);
                }
                this.renderAdaptiveRecommendation({
                    dueCount: due.length,
                    weakWords,
                    isolatedWords,
                    nextLesson,
                    nextAssessment,
                    skillLesson,
                    language: LanguageManager.getActiveLanguage(),
                    supportedLanguages: LanguageManager.list().map(({ code }) => code),
                    skillStatsByLanguage: {
                        [LanguageManager.getActiveLanguage()]: this.studyActivity && this.studyActivity.skillStats
                    },
                    todayXp: this.studyActivity && this.studyActivity.todayXp,
                    dailyGoal: this.studyActivity && this.studyActivity.dailyGoal
                });
            },
            renderAdaptiveRecommendation(input) {
                if (typeof AdaptiveLearning === 'undefined' || typeof AdaptiveRecommendationView === 'undefined') return;
                const recommendation = AdaptiveLearning.recommend(input);
                const reviewCount = AdaptiveLearning.normalizeSrsCount(input.dueCount);
                const skillStats = AdaptiveLearning.skillStatsForLanguage(
                    input.skillStatsByLanguage, input.language, input.supportedLanguages
                );
                const weakestSkill = AdaptiveLearning.weakestSkill(skillStats);
                const hostIds = ['adaptiveRecommendation', 'adaptiveRecommendationLearn', 'adaptiveLearningRecommendationLearn'];
                const cards = hostIds.map(hostId => {
                    const isLearnReviewCard = hostId === 'adaptiveRecommendationLearn';
                    const isLearnRecommendationCard = hostId === 'adaptiveLearningRecommendationLearn';
                    return {
                        hostId,
                        visible: isLearnReviewCard ? reviewCount > 0
                            : isLearnRecommendationCard ? reviewCount === 0 && recommendation.action !== 'none' : true,
                        variant: isLearnReviewCard ? 'review' : 'recommendation',
                        showEmptyState: hostId === 'adaptiveRecommendation' && input.dueCount === 0,
                        reviewCount, weakestSkill, recommendation
                    };
                });
                AdaptiveRecommendationView.render({
                    cards,
                    onAction: async (action, actionRecommendation) => {
                        if (action === 'review') {
                            App.switchView('srs');
                            await SRSEngine.startSession();
                        } else if (actionRecommendation.action === 'reinforce') {
                            for (const wordId of actionRecommendation.wordIds) await SRSEngine.markForReview(wordId);
                            await this.updateSrsView();
                            App.switchView('srs');
                            await SRSEngine.startSession(actionRecommendation.wordIds);
                        } else if (actionRecommendation.action === 'assessment') {
                            LessonEngine.startUnitAssessment(actionRecommendation.unitId);
                        } else if (actionRecommendation.action === 'writing') {
                            WritingPractice.open();
                        } else if (actionRecommendation.action === 'lesson') {
                            LessonEngine.startUnitById(actionRecommendation.unitId, actionRecommendation.lessonIndex);
                        }
                    }
                });
            },
            renderDict() {
                const container = document.getElementById('dictContainer');
                if (!container || typeof DictionaryView === 'undefined') return;
                const language = LanguageManager.getActiveLanguage();
                const locale = LanguageManager.getLocale(language) || 'und';
                const entries = getUniqueLearningVocabulary()
                    .map(rawWord => CurriculumLoader.adaptVocabulary(rawWord, language))
                    .filter(word => word && word.text && word.translation);
                DictionaryView.render({
                    container,
                    entries,
                    locale,
                    onSpeak: word => {
                        if (typeof AudioEngine !== 'undefined') AudioEngine.speak(word);
                    }
                });
            },
            filterDict() {
                const q = document.getElementById('dictSearch').value.toLowerCase();
                document.querySelectorAll('#dictContainer .card').forEach(card => {
                    card.style.display = card.innerText.toLowerCase().includes(q) ? 'block' : 'none';
                });
            },
            escapeHtml(str) {
                return String(str == null ? '' : str).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' })[m]);
            },
            async exportProgress() {
                const data = {
                    version: 3,
                    language: LanguageManager.getActiveLanguage(),
                    customUnits: [],
                    syllabusPos: 0,
                    xp: this.xp,
                    completedUnits: this.completedUnits,
                    completedLessons: this.completedLessons,
                    studyActivity: this.studyActivity,
                    srs: await DB.getAll('srs'),
                    exportedAt: new Date().toISOString()
                };
                const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                const a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = `guardi-backup.json`;
                a.click();
            },
            validateBackup(parsed) {
                const fail = () => { throw new Error('Formato de copia no válido.'); };
                const isObject = value => value && typeof value === 'object' && !Array.isArray(value);
                const validText = (value, max = 500) => typeof value === 'string' && value.length > 0 && value.length <= max;
                const allowedFields = new Set(['version', 'language', 'exportedAt', 'customUnits', 'syllabusPos', 'xp', 'completedUnits', 'completedLessons', 'studyActivity', 'srs']);
                if (!isObject(parsed) || Object.keys(parsed).some(key => !allowedFields.has(key)) ||
                    parsed.version !== 3 || !Number.isSafeInteger(parsed.xp) || parsed.xp < 0 || parsed.xp > 1000000000) fail();
                // Historical v3 files without a language field belong to the retired Indonesian course.
                const language = parsed.language === undefined ? 'id' : parsed.language;
                if (language === 'id') throw new Error('El curso de indonesio fue retirado. Esta copia v3 se conserva, pero no puede restaurarse en otro idioma.');
                if (!LanguageManager.isAvailable(language)) throw new Error('Esta copia pertenece a un idioma cuyo curso todavía no está disponible en esta versión.');
                if (parsed.exportedAt !== undefined &&
                    (typeof parsed.exportedAt !== 'string' || !Number.isFinite(Date.parse(parsed.exportedAt)) ||
                    new Date(parsed.exportedAt).toISOString() !== parsed.exportedAt)) fail();
                const completedUnits = parsed.completedUnits === undefined ? [] : parsed.completedUnits;
                if (!Array.isArray(completedUnits) || completedUnits.length > 200 || completedUnits.some(id => !validText(id, 100)) || new Set(completedUnits).size !== completedUnits.length) fail();
                const completedLessons = parsed.completedLessons === undefined ? [] : parsed.completedLessons;
                if (!Array.isArray(completedLessons) || completedLessons.length > 1000 || completedLessons.some(id => !validText(id, 120)) || new Set(completedLessons).size !== completedLessons.length) fail();
                const customRaw = parsed.customUnits === undefined ? [] : parsed.customUnits;
                if (!Array.isArray(customRaw) || customRaw.length !== 0) {
                    throw new Error('Las lecciones personalizadas de versiones anteriores ya no se pueden restaurar.');
                }
                const customUnits = [];
                const knownIds = new Set([
                    ...CourseData.levels.flatMap(level => level.units.flatMap(unit => unit.vocab || []).map(word => word.id)),
                    ...customUnits.flatMap(unit => unit.vocab.map(word => word.id)),
                    ...Object.keys(LEGACY_SRS_ID_ALIASES)
                ]);
                const rawSrs = parsed.srs === undefined ? [] : parsed.srs;
                if (!Array.isArray(rawSrs) || rawSrs.length > 10000) fail();
                const seenSrs = new Set(), srs = [];
                for (const item of rawSrs) {
                    if (!isObject(item) || typeof item.key !== 'string' || !item.key || !isObject(item.val)) fail();
                    if (!knownIds.has(item.key)) continue;
                    if (seenSrs.has(item.key)) fail();
                    seenSrs.add(item.key);
                    const value = item.val;
                    const num = (key, fallback, min = 0, max = 1000000000) => {
                        if (value[key] === undefined) return fallback;
                        if (!Number.isFinite(value[key]) || value[key] < min || value[key] > max) fail();
                        return value[key];
                    };
                    const count = key => {
                        if (value[key] === undefined) return 0;
                        if (!Number.isSafeInteger(value[key]) || value[key] < 0 || value[key] > 10000000) fail();
                        return value[key];
                    };
                    const attempts = count('attempts');
                    const correct = count('correct');
                    const incorrect = count('incorrect');
                    if (correct + incorrect > attempts) fail();
                    if (value.savedForReview !== undefined && typeof value.savedForReview !== 'boolean') fail();
                    const lastReviewed = value.lastReviewed === null || value.lastReviewed === undefined ? null : value.lastReviewed;
                    if (lastReviewed !== null && (!Number.isFinite(lastReviewed) || lastReviewed < 0)) fail();
                    srs.push({ key: item.key, val: {
                        savedForReview: value.savedForReview === true,
                        interval: num('interval', 0, 0, 1000000), repetition: count('repetition'),
                        efactor: num('efactor', 2.5, 1.3, 5), nextReview: num('nextReview', Date.now(), 0, Number.MAX_SAFE_INTEGER),
                        attempts, correct, incorrect, lastReviewed
                    }});
                }
                if (parsed.syllabusPos !== undefined &&
                    (!Number.isSafeInteger(parsed.syllabusPos) || parsed.syllabusPos < 0 || parsed.syllabusPos > 1000)) fail();
                const syllabusPos = parsed.syllabusPos === undefined ? 0 : parsed.syllabusPos;
                const studyActivity = StudyActivity.validateBackup(parsed.studyActivity, new Date());
                return { version: 3, language, xp: parsed.xp, completedUnits, completedLessons, customUnits, syllabusPos, srs, studyActivity };
            },
            importProgress(e) {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = async (evt) => {
                    try {
                        if (file.size > 5 * 1024 * 1024) throw new Error('La copia supera el límite de 5 MB.');
                        const backup = this.validateBackup(JSON.parse(evt.target.result));
                        if (!confirm('¿Deseas restaurar esta copia de seguridad? Se reemplazará el progreso actual.')) return;
                        await DB.replaceBackupData(backup);
                        await LanguageManager.setActiveLanguage(backup.language, { persist: false });
                        this.xp = backup.xp;
                        this.completedUnits = backup.completedUnits;
                        this.completedLessons = backup.completedLessons || [];
                        this.studyActivity = backup.studyActivity;
                        alert('Progreso restaurado con éxito.');
                        location.reload();
                    } catch (err) {
                        alert('Error: la copia no es válida o no se pudo restaurar. ' + (err && err.message ? err.message : ''));
                    } finally {
                        e.target.value = '';
                    }
                };
                reader.onerror = () => { alert('No se pudo leer el archivo de respaldo.'); e.target.value = ''; };
                reader.readAsText(file);
            },
            async resetAllData() {
                if (confirm("¿Confirmas que deseas borrar todos los datos guardados en este dispositivo?")) {
                    if (typeof StudyHistory !== 'undefined') StudyHistory.clearAll();
                    indexedDB.deleteDatabase('BahasaStudio3DB');
                    location.reload();
                }
            }
        };

        window.addEventListener('DOMContentLoaded', () => App.init());
    