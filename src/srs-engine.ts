/** Spaced-repetition runtime extracted without changing its persistence contract. */
interface GuardiSrsWord extends Omit<GuardiAdaptedVocabulary, 'example' | 'exampleTranslation'> {
    id: string;
    text: string;
    translation: string;
    example: string | null;
    exampleTranslation: string | null;
}
interface GuardiSrsCourseLevel { id: string; units: readonly { vocab?: readonly GuardiSrsWord[] }[]; }
interface GuardiSrsQueueItem { vocab: GuardiSrsWord; srs: GuardiMutableSrsRecord; direction?: string; }
interface GuardiSrsDueItem { key: string; val: GuardiMutableSrsRecord; }
interface GuardiSrsEngineApi {
    activeQueue: GuardiSrsQueueItem[];
    currentIndex: number;
    sessionStats: { correct: number; incorrect: number };
    sessionNumber: number;
    maxSessionItems: number;
    isGrading: boolean;
    getA1Vocabulary(): GuardiSrsWord[];
    markForReview(wordId: string): Promise<boolean>;
    recordAttempt(wordId: string, quality: number): Promise<void>;
    getDuplicateWordIds(wordId: string): Promise<string[]>;
    getMergedSrsItem(wordId: string): Promise<GuardiMutableSrsRecord | null>;
    saveAttemptForDuplicateWords(wordId: string, item: GuardiMutableSrsRecord): Promise<void>;
    getDueItems(): Promise<GuardiSrsDueItem[]>;
    startSession(wordIds?: string[] | null): Promise<void>;
    renderCard(): void;
    exitSession(): void;
    updateDashboardAfterExit(): Promise<void>;
    revealAnswer(): void;
    submitGrade(grade: number): Promise<void>;
}
function getSrsWords(): GuardiSrsWord[] {
    return getLearningLevels().flatMap(level => level.units.flatMap(unit =>
        (unit.vocab || []) as readonly GuardiSrsWord[]
    ));
}
const LEGACY_SRS_ID_ALIASES: Readonly<Record<string, string>> = Object.freeze({
    v24: 'v53', v25: 'v46', v26: 'v47', v27: 'v48', v28: 'v49',
    v33: 'v101', v39: 'v50',
    v109: 'v21', v110: 'v22', v117: 'v30', v118: 'v31',
    v121: 'v36', v123: 'v44'
});

/* 4. MOTOR DE REPASO ESPACIADO SM-2 */
        SRSEngine = {
            activeQueue: [],
            currentIndex: 0,
            sessionStats: { correct: 0, incorrect: 0 },
            sessionNumber: 0,
            maxSessionItems: 15,
            isGrading: false,

            getA1Vocabulary() {
                const a1 = (CourseData.levels as readonly GuardiSrsCourseLevel[]).find(level => level.id === 'A1');
                if (!a1) return [];
                const seen = new Set();
                return a1.units.flatMap(unit => unit.vocab || []).filter(v => {
                    if (!v || !v.id || seen.has(v.id)) return false;
                    seen.add(v.id);
                    return true;
                });
            },

            async markForReview(wordId: string) {
                if (!wordId) return false;
                const knownWord = getSrsWords()
                    .find(word => word && word.id === wordId);
                if (!knownWord) return false;
                const item: GuardiMutableSrsRecord = (await this.getMergedSrsItem(wordId)) || {
                    wordId, interval: 0, repetition: 0, efactor: 2.5,
                    nextReview: Date.now(), attempts: 0, correct: 0, incorrect: 0, lastReviewed: null
                };
                item.savedForReview = true;
                item.markedAt = Date.now();
                await this.saveAttemptForDuplicateWords(wordId, item);
                return true;
            },

            async recordAttempt(wordId: string, quality: number) {
                if (!wordId) return;
                const item: GuardiMutableSrsRecord = (await this.getMergedSrsItem(wordId)) || {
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
                    else item.interval = Math.max(1, Math.round(item.interval! * item.efactor!));
                    item.repetition = item.repetition! + 1;
                } else {
                    item.repetition = 0;
                    item.interval = 1;
                }

                item.efactor = item.efactor! + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
                if (item.efactor! < 1.3) item.efactor = 1.3;
                item.nextReview = Date.now() + (item.interval * 86400000);
                await this.saveAttemptForDuplicateWords(wordId, item);
            },

            async getDuplicateWordIds(wordId: string) {
                const allWords = getSrsWords();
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

            async getMergedSrsItem(wordId: string) {
                const ids = await this.getDuplicateWordIds(wordId);
                const records = (await Promise.all(ids.map(id => DB.get('srs', id))))
                    .filter(item => item && typeof item === 'object');
                return window.SRSRecords.merge(records, wordId) as GuardiMutableSrsRecord | null;
            },

            async saveAttemptForDuplicateWords(wordId: string, item: GuardiMutableSrsRecord) {
                const ids = await this.getDuplicateWordIds(wordId);
                await DB.setMany('srs', ids.map(id => ({ key: id, val: { ...item, wordId: id } })));
            },

            async getDueItems() {
                const allWords = getSrsWords();
                const vocabIds = new Set<string>([...allWords.map(v => v.id), ...Object.keys(LEGACY_SRS_ID_ALIASES)]);
                const all = await DB.getAll('srs');
                const now = Date.now();
                const language = LanguageManager.getActiveLanguage();
                const byId = new Map(allWords.map(word => [word.id, adaptSrsVocabulary(word, language)]));
                for (const [legacyId, canonicalId] of Object.entries(LEGACY_SRS_ID_ALIASES)) {
                    const canonicalWord = allWords.find(word => word.id === canonicalId);
                    if (canonicalWord) byId.set(legacyId, adaptSrsVocabulary(canonicalWord, language));
                }
                const due = all.filter(i => i.val && vocabIds.has(i.key) &&
                    (i.val.savedForReview === true || (i.val.nextReview === null || (typeof i.val.nextReview === 'number' && i.val.nextReview <= now))) &&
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

            async startSession(wordIds: string[] | null = null) {
                const rawDue = await this.getDueItems();
                const selectedIds = Array.isArray(wordIds) ? new Set<string>(wordIds) : null;
                const sessionDue = selectedIds
                    ? rawDue.filter(item => selectedIds.has(item.key) || selectedIds.has(LEGACY_SRS_ID_ALIASES[item.key]))
                    : rawDue;
                const language = LanguageManager.getActiveLanguage();
                const vocabById = new Map(getSrsWords().map(v => [v.id, adaptSrsVocabulary(v, language)] as const));
                const selectedSize = Number((document.getElementById('srsSessionSize') as HTMLInputElement | null)?.value || this.maxSessionItems);
                const sessionLimit = selectedSize === 0 ? sessionDue.length : Math.max(1, Math.min(50, selectedSize));
                this.activeQueue = sessionDue.map(item => ({ vocab: vocabById.get(item.key), srs: item.val }))
                    .filter((item): item is GuardiSrsQueueItem => Boolean(item.vocab)).slice(0, sessionLimit);

                if (this.activeQueue.length === 0) {
                    alert("¡Todo al día! No hay palabras pendientes para repasar. Vuelve después de estudiar una lección.");
                    return;
                }

                this.currentIndex = 0;
                this.sessionNumber += 1;
                this.sessionStats = { correct: 0, incorrect: 0 };
                this.isGrading = false;
                document.getElementById('srsDashboard')!.style.display = 'none';
                document.getElementById('srsPracticeArea')!.style.display = 'block';
                this.renderCard();
            },

            renderCard() {
                const current = this.activeQueue[this.currentIndex]!;
                const progress = document.getElementById('srsProgressText');
                if (progress) progress.textContent = 'Tarjeta ' + (this.currentIndex + 1) + ' de ' + this.activeQueue.length;
                const reverse = (this.currentIndex + this.sessionNumber) % 2 === 1;
                const language = LanguageManager.getLanguage(LanguageManager.getActiveLanguage());
                const targetName = language && language.name ? language.name : 'idioma objetivo';
                const activeCode = LanguageManager.getActiveLanguage();
                current.direction = reverse ? 'es-' + activeCode : activeCode + '-es';
                document.getElementById('srsDirectionText')!.innerText = reverse
                    ? 'Español → ' + targetName.toLocaleLowerCase()
                    : targetName + ' → español';
                document.getElementById('srsPromptText')!.innerText = reverse ? current.vocab.translation : current.vocab.text;
                document.getElementById('srsContextText')!.innerText = reverse ? (current.vocab.exampleTranslation || '') : (current.vocab.example || '');
                document.getElementById('srsContextText')!.style.display = 'block';
                document.getElementById('srsAnswerArea')!.style.display = 'none';
                document.getElementById('srsRevealBtn')!.style.display = 'inline-flex';
                if (!reverse) window.AudioEngine.speak(current.vocab.text);
            },

            exitSession() {
                // Do not tear down a card while its grade is being saved.
                if (this.isGrading) return;
                // Leaving a session does not grade the current card; it remains due for next time.
                this.activeQueue = [];
                this.currentIndex = 0;
                document.getElementById('srsDashboard')!.style.display = 'block';
                document.getElementById('srsPracticeArea')!.style.display = 'none';
                this.updateDashboardAfterExit();
            },

            async updateDashboardAfterExit() {
                if (typeof App !== 'undefined' && typeof App.updateSrsView === 'function') {
                    await App!.updateSrsView();
                }
            },

            revealAnswer() {
                const current = this.activeQueue[this.currentIndex];
                if ((current.direction || '').startsWith('es-')) {
                    document.getElementById('srsAnswerText')!.innerText = current.vocab.text + (current.vocab.example ? ' (' + current.vocab.example + ')' : '');
                } else {
                    document.getElementById('srsAnswerText')!.innerText = current.vocab.translation + (current.vocab.exampleTranslation ? ' (' + current.vocab.exampleTranslation + ')' : '');
                }
                document.getElementById('srsAnswerArea')!.style.display = 'block';
                document.getElementById('srsRevealBtn')!.style.display = 'none';
            },

            async submitGrade(grade: number) {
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
                        await App!.recordStudyActivity('review', 0);
                    } catch (activityError) {
                        console.error('No se pudo guardar la actividad de repaso:', activityError);
                    }
                    App!.addXp(2);
                    if (normalizedGrade >= 3) this.sessionStats.correct++;
                    else this.sessionStats.incorrect++;
                    this.currentIndex++;

                    if (this.currentIndex < this.activeQueue.length) {
                        this.renderCard();
                    } else {
                        alert('¡Repaso completado!\nCorrectas: ' + this.sessionStats.correct +
                            '\nPara reforzar: ' + this.sessionStats.incorrect +
                            '\nRevisadas: ' + this.activeQueue.length);
                        document.getElementById('srsDashboard')!.style.display = 'block';
                        document.getElementById('srsPracticeArea')!.style.display = 'none';
                        await App!.updateSrsView();
                    }
                } catch (error) {
                    console.error('No se pudo guardar la calificación del repaso:', error);
                    if (feedback) feedback.textContent = 'No se pudo guardar tu respuesta. La tarjeta sigue pendiente; comprueba el almacenamiento e inténtalo de nuevo.';
                } finally {
                    this.isGrading = false;
                }
            }
        } as GuardiSrsEngineApi;
