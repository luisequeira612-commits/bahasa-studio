/** @returns {GuardiLessonAppApi} */
function getLessonApp() {
    return /** @type {GuardiLessonAppApi} */ (/** @type {unknown} */ (App));
}
/** @returns {GuardiLessonCurriculumLoaderApi} */
function getLessonCurriculumLoader() {
    return /** @type {GuardiLessonCurriculumLoaderApi} */ (/** @type {unknown} */ (CurriculumLoader));
}
/** @returns {GuardiLessonSrsEngineApi} */
function getLessonSrsEngine() {
    return /** @type {GuardiLessonSrsEngineApi} */ (/** @type {unknown} */ (SRSEngine));
}
/** @param {string} id */
function getLessonElement(id) {
    return /** @type {HTMLElement & HTMLInputElement} */ (document.getElementById(id));
}
/** @type {GuardiLessonEngineApi} */
var LessonEngine = {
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
                this.sessionXpStart = getLessonApp().xp;
                this.sessionExerciseCount = this.queue.length;
                this.sessionAnswered = 0;
                this.sessionCorrect = 0;
                getLessonApp().switchView('lesson');
                this.renderStep();
            },

            startUnitById(id, requestedLessonIndex) {
                for (const level of getLevels()) {
                    const unit = level.units.find(entry => entry.id === id);
                    if (!unit) continue;
                    // B2 units open sequentially after B1 is complete; the existing emergency-skip rules remain unchanged.
                    if (!isUnitUnlocked(level, unit)) return;
                    const lessons = buildUnitLessons(unit);
                    const nextIndex = lessons.findIndex(lesson => !getLessonApp().completedLessons.includes(unitLessonProgressKey(id, lesson.index)));
                    const firstIncomplete = nextIndex < 0 ? lessons.length : nextIndex;
                    const lessonIndex = Number.isInteger(requestedLessonIndex)
                        ? requestedLessonIndex
                        : (getLessonApp().completedUnits.includes(id) ? 0 : firstIncomplete);
                    if (!getLessonApp().completedUnits.includes(id) && lessonIndex > firstIncomplete) return;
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
                const nextIndex = lessons.findIndex(item => !getLessonApp().completedLessons.includes(unitLessonProgressKey(unit.id, item.index)));
                const firstIncomplete = nextIndex < 0 ? lessons.length : nextIndex;
                if (!getLessonApp().completedUnits.includes(unit.id) && lessonIndex > firstIncomplete) return;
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
                    const adapted = getLessonCurriculumLoader().adaptExercise(prepared, LanguageManager.getActiveLanguage()) || prepared;
                    return {
                        ...adapted,
                        _auditExerciseId: exercise.id || unit.id + ':lesson-' + (lesson.index + 1) + ':exercise-' + (index + 1)
                    };
                });
                const matchingWords = getLessonCurriculumLoader().adaptMatchingPairs(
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
                this.sessionXpStart = getLessonApp().xp;
                this.sessionExerciseCount = this.queue.length;
                this.sessionAnswered = 0;
                this.sessionCorrect = 0;
                getLessonApp().switchView('lesson');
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
            exit() { this.stopPronunciationPractice(); getLessonApp().switchView('route'); },
            recordFirstAttempt(exercise, isCorrect) {
                if (!exercise || exercise._firstAttempted) return;
                exercise._firstAttempted = true;
                this.sessionAnswered++;
                if (isCorrect) this.sessionCorrect++;
                const skill = typeof StudyActivity !== 'undefined' ? StudyActivity.skillForExercise(exercise.type, Boolean(exercise.audioText)) : null;
                if (skill && typeof App !== 'undefined' && typeof getLessonApp().recordSkillActivity === 'function') {
                    getLessonApp().recordSkillActivity(skill, Boolean(isCorrect)).catch(error => console.error('No se pudo guardar el perfil de práctica:', error));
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
                const xp = Math.max(0, getLessonApp().xp - this.sessionXpStart);
                const streak = typeof StudyActivity !== 'undefined' && getLessonApp().studyActivity
                    ? StudyActivity.currentStreak(getLessonApp().studyActivity, new Date()) : 0;
                return `<div class="lesson-results-grid">
                    <div class="lesson-result-stat"><strong>${xp}</strong><span>XP ganado</span></div>
                    <div class="lesson-result-stat"><strong>${accuracy}%</strong><span>Precisión</span></div>
                    <div class="lesson-result-stat"><strong>🔥 ${streak}</strong><span>Días de racha</span></div>
                </div>`;
            },
            renderIntro() {
                const u = this.currentUnit;
                const lesson = this.currentLesson;
                getLessonElement('lessonStepCount').innerText = '0/' + this.queue.length;
                getLessonElement('lessonProgressFill').style.width = '0%';
                const language = LanguageManager.getActiveLanguage();
                const locale = LanguageManager.getLocale(language) || 'und';
                const languageName = (LanguageManager.getLanguage(language) || {}).name || 'idioma del curso';
                const wordCard = v => {
                    const word = getLessonCurriculumLoader().adaptVocabulary(v, language);
                    if (!word || !word.text) return '';
                    const reading = [word.reading, word.transliteration].filter(Boolean).join(' · ');
                    const example = word.example || '';
                    const exampleTranslation = word.exampleTranslation || '';
                    return `<div class="card lesson-word-card">
                    <div class="lesson-word-card-main"><strong lang="${getLessonApp().escapeHtml(locale)}">${getLessonApp().escapeHtml(word.text)}</strong>${word.translation ? ' — ' + getLessonApp().escapeHtml(word.translation) : ''}${reading ? `<br><small>Lectura / transliteración: ${getLessonApp().escapeHtml(reading)}</small>` : ''}${example || exampleTranslation ? `<br><small>${example ? `<span lang="${getLessonApp().escapeHtml(locale)}">${getLessonApp().escapeHtml(example)}</span>` : ''}${example && exampleTranslation ? ' ' : ''}${exampleTranslation ? '(' + getLessonApp().escapeHtml(exampleTranslation) + ')' : ''}</small>` : ''}</div>
                    <button class="btn btn-outline btn-sm lesson-word-audio" type="button" data-word="${getLessonApp().escapeHtml(word.text)}" onclick="AudioEngine.speak(this.dataset.word)" aria-label="Escuchar ${getLessonApp().escapeHtml(word.text)}"><svg class="ui-icon lesson-speaker-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4Z"/><path d="M16 9.5a4 4 0 0 1 0 5M18.5 7a7 7 0 0 1 0 10"/></svg></button></div>`;
                };
                getLessonElement('exerciseArea').innerHTML = `<div>
                    <h3>${getLessonApp().escapeHtml(u.title)}</h3>
                    <p style="margin:6px 0 12px;color:var(--text-muted);">Lección ${lesson.index + 1} de ${buildUnitLessons(u).length} · ${lesson.newVocab.length} palabras nuevas</p>
                    <div style="background:var(--bg-card); padding:10px; border-radius:12px; font-size:0.85rem; margin:10px 0;">💡 ${getLessonApp().escapeHtml(lesson.grammar || u.grammar || '')}</div>
                    <p style="font-size:0.8rem;color:var(--text-muted);margin:8px 0;">Palabras nuevas</p>
                    ${lesson.newVocab.map(wordCard).join('')}
                    ${lesson.reviewVocab.length ? `<p style="font-size:0.8rem;color:var(--text-muted);margin:14px 0 8px;">Repaso de lecciones anteriores</p>${lesson.reviewVocab.map(wordCard).join('')}` : ''}
                    <p style="font-size:0.8rem;color:var(--text-muted);margin:8px 0;">💡 Toca una palabra en ${getLessonApp().escapeHtml(languageName.toLowerCase())} para consultar su significado sin salir de la lección.</p>
                    <p style="font-size:0.8rem;color:var(--text-muted);margin:8px 0;">Escucha cada palabra y repítela en voz alta antes de comenzar.</p>
                    </div><div id="actionArea"><button class="btn" onclick="LessonEngine.renderStep()">Comenzar lección</button></div>`;
            },
            renderStep() {
                this.stopPronunciationPractice();
                if (this.intro) { this.intro = false; return this.renderIntro(); }
                const container = getLessonElement('exerciseArea');
                const total = this.queue.length;
                const ex = this.queue[this.stepIndex];

                getLessonElement('lessonStepCount').innerText = `${this.stepIndex + 1}/${total}`;
                getLessonElement('lessonProgressFill').style.width = `${((this.stepIndex) / total) * 100}%`;

                this.selectedOption = null;
                this.userOrder = [];
                this.matchSelection = { target: null, esp: null };
                this.matchSolved = new Set();
                this.matchMistakes = 0;

                if (ex.type === 'mc') {
                    const tapPrompt = ex.audioText ? null : window.parseTapMeaningPrompt(ex.prompt);
                    const promptMarkup = tapPrompt
                        ? `<h3>${getLessonApp().escapeHtml(tapPrompt.label)}</h3>${window.renderTapTranslationSentence(tapPrompt.phrase, 'target')}`
                        : `<h3>${getLessonApp().escapeHtml(ex.prompt)}</h3>`;
                    const listenMarkup = ex.audioText
                        ? `<button class="btn btn-outline" style="margin-top:12px;" data-audio-text="${getLessonApp().escapeHtml(ex.audioText)}" onclick="AudioEngine.speak(this.dataset.audioText)" aria-label="Repetir audio"><svg class="ui-icon lesson-speaker-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4Z"/><path d="M16 9.5a4 4 0 0 1 0 5M18.5 7a7 7 0 0 1 0 10"/></svg><span>Repetir audio</span></button>
                            <button class="btn btn-outline pronunciation-practice-btn" type="button" title="Practicar pronunciación" onclick="LessonEngine.startPronunciationPractice()" aria-label="Practicar pronunciación">🎙️</button>
                            <p id="pronunciationStatus" role="status" aria-live="polite" style="font-size:0.85rem;color:var(--text-muted);margin-top:8px;">El micrófono solo se activa al pulsar. El navegador puede enviar audio a su proveedor de reconocimiento.</p>`
                        : '';
                    container.innerHTML = `
                        <div>
                            ${promptMarkup}
                            ${listenMarkup}
                            <div class="option-grid">
                                ${ex.options.map((opt, i) => `
                                    <button class="option-btn" aria-pressed="false" onclick="LessonEngine.selectMc(${i}, this)">${getLessonApp().escapeHtml(opt)}</button>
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
                            <h3>${getLessonApp().escapeHtml(ex.prompt)}</h3>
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
                            <h3>${getLessonApp().escapeHtml(ex.prompt)}</h3>
                            <button class="btn btn-outline" style="margin-top:12px;" data-answer="${getLessonApp().escapeHtml(ex.answer)}" onclick="AudioEngine.speak(this.dataset.answer)"><svg class="ui-icon lesson-speaker-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4Z"/><path d="M16 9.5a4 4 0 0 1 0 5M18.5 7a7 7 0 0 1 0 10"/></svg> Escuchar de nuevo</button>
                            <button class="btn btn-outline pronunciation-practice-btn" type="button" title="Practicar pronunciación" onclick="LessonEngine.startPronunciationPractice()" aria-label="Practicar pronunciación">🎙️</button>
                            <p id="pronunciationStatus" role="status" aria-live="polite" style="font-size:0.85rem;color:var(--text-muted);margin-top:8px;">El micrófono solo se activa al pulsar. El navegador puede enviar audio a su proveedor de reconocimiento.</p>
                            <input type="text" id="textAnswer" class="input-field" placeholder="Escribe lo que escuchas..." style="margin-top:20px;">
                        </div>
                        <div id="actionArea"><button class="btn" onclick="LessonEngine.checkTranslate()">Comprobar</button></div>
                    `;
                    AudioEngine.speak(ex.answer);
                } else if (ex.type === 'write') {
                    const writingChecklist = getGuidedWritingChecklist(ex, this.currentUnit);
                    const checklistMarkup = writingChecklist.map(item => '<li>' + getLessonApp().escapeHtml(item) + '</li>').join('');
                    const writingRows = /diálogo|dos frases|Tarea integradora/i.test(ex.prompt) ? 6 : 3;
                    const writingLanguage = ex.answerLocale || ex.targetLocale || 'und';
                    const writingPlaceholder = writingLanguage === 'es' ? 'Escribe tu paráfrasis en español...' : 'Escribe tu respuesta en el idioma objetivo...';
                    container.innerHTML = `
                        <div>
                            <p class="pill" style="display:inline-block;margin-bottom:8px;">Escritura guiada · autoevaluación</p>
                            <h3>${getLessonApp().escapeHtml(ex.prompt)}</h3>
                            <p style="margin-top:10px;color:var(--text-secondary);">${getLessonApp().escapeHtml(ex.hint || 'Escribe tu propia frase en el idioma objetivo.')}</p>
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
                    const shuffled = ExerciseShuffle.shuffleOrderWords(ex.words, ex.correctOrder);
                    container.innerHTML = `
                        <div>
                            <h3>${getLessonApp().escapeHtml(ex.prompt)}</h3>
                            <div id="selectedBank" class="word-bank"></div>
                            <div id="availableBank" class="word-bank">
                                ${shuffled.map(w => `<span class="word-chip" lang="${getLessonApp().escapeHtml(ex.targetLocale || 'und')}" data-word="${getLessonApp().escapeHtml(w)}" onclick="LessonEngine.pickWord(this.dataset.word, this)">${getLessonApp().escapeHtml(w)}</span>`).join('')}
                            </div>
                        </div>
                        <div id="actionArea">
                            <button class="btn" onclick="LessonEngine.checkOrder()">Comprobar</button>
                        </div>
                    `;
                } else if (ex.type === 'match') {
                    const targetOptions = ExerciseShuffle.shuffleArray(ex.pairs.map((pair, index) => ({ label: pair.target, index })));
                    const espOptions = ExerciseShuffle.shuffleArray(ex.pairs.map((pair, index) => ({ label: pair.translation, index })));
                    container.innerHTML = `
                        <div class="matching-exercise">
                            <h3>${getLessonApp().escapeHtml(ex.prompt)}</h3>
                            <div class="matching-columns">
                                <section id="matchTarget" aria-label="Palabras en el idioma objetivo">
                                    <h4>Idioma objetivo</h4>
                                    ${targetOptions.map(item => `<button type="button" class="match-option-btn" lang="${getLessonApp().escapeHtml(ex.targetLocale || 'und')}" data-side="target" data-pair-index="${item.index}" onclick="LessonEngine.selectMatch('target', ${item.index}, this)">${getLessonApp().escapeHtml(item.label)}</button>`).join('')}
                                </section>
                                <section id="matchEsp" aria-label="Significados en español">
                                    <h4>Español</h4>
                                    ${espOptions.map(item => `<button type="button" class="match-option-btn" lang="es" data-side="esp" data-pair-index="${item.index}" onclick="LessonEngine.selectMatch('esp', ${item.index}, this)">${getLessonApp().escapeHtml(item.label)}</button>`).join('')}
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
                const status = getLessonElement('pronunciationStatus');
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
                const checkButton = getLessonElement('checkMcButton');
                if (checkButton) {
                    checkButton.disabled = false;
                    checkButton.setAttribute('aria-disabled', 'false');
                }
            },
            pickWord(word, el) {
                this.userOrder.push(word);
                el.style.display = 'none';
                const bank = getLessonElement('selectedBank');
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
                    const status = getLessonElement('matchStatus');
                    if (status) status.textContent = 'Pareja correcta. ' + this.matchSolved.size + ' de ' + this.queue[this.stepIndex].pairs.length + ' completadas.';
                    this.matchSelection = { target: null, esp: null };
                    const exercise = this.queue[this.stepIndex];
                    if (this.matchSolved.size === exercise.pairs.length) {
                        this.showFeedback(this.matchMistakes === 0, exercise.explanation,
                            this.matchMistakes === 0 ? '¡Todas las parejas correctas!' : 'Has completado las parejas; revisa las que confundiste.');
                    }
                } else {
                    this.matchMistakes++;
                    const status = getLessonElement('matchStatus');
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
                const originalText = getLessonElement('textAnswer').value || '';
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
                const input = (getLessonElement('textAnswer').value || '').trim();
                if (!input) {
                    const emptyArea = getLessonElement('actionArea');
                    emptyArea.classList.add('lesson-feedback-sheet', 'wrong');
                    emptyArea.innerHTML = '<p class="feedback-box wrong">Escribe una frase antes de continuar.</p><button class="btn" type="button" onclick="LessonEngine.renderStep()">Volver a escribir</button>';
                    return;
                }
                const area = getLessonElement('actionArea');
                const checklist = getGuidedWritingChecklist(ex, this.currentUnit);
                const checklistMarkup = checklist.map(item => '<li>' + getLessonApp().escapeHtml(item) + '</li>').join('');
                const selfAssessmentNote = this.assessmentMode
                    ? 'Tu valoración es una autoevaluación orientativa; no sustituye una revisión lingüística.'
                    : 'En el curso, marcar que lo conseguiste cuenta como una respuesta correcta para la recompensa de la lección (1 XP, hasta 10 XP al completarla por primera vez). Si necesitas practicar, la actividad se programa para repetirla. Esta elección registra tu autoevaluación: no corrige automáticamente la gramática ni demuestra que cada frase sea la única forma correcta.';
                area.classList.add('lesson-feedback-sheet', 'neutral');
                area.innerHTML = `
                    <div class="feedback-box">
                        <strong>Tu respuesta:</strong><p style="white-space:pre-wrap;">${getLessonApp().escapeHtml(input)}</p>
                        <strong>Un ejemplo posible:</strong><p lang="${getLessonApp().escapeHtml(ex.answerLocale || ex.targetLocale || 'und')}" style="white-space:pre-wrap;">${getLessonApp().escapeHtml(ex.modelAnswer || '')}</p>
                        <small>${getLessonApp().escapeHtml(ex.explanation || 'Compara el orden de las palabras y el vocabulario. Puede haber otras respuestas correctas.')}</small>
                    </div>
                    <section class="card" data-writing-review>
                        <strong>Revisa estos criterios:</strong>
                        <ul>${checklistMarkup}</ul>
                        <p style="color:var(--text-muted);">El ejemplo es una referencia, no una respuesta única. Una frase diferente también puede expresar correctamente la idea.</p>
                    </section>
                    <p style="margin-top:12px;"><strong>Autoevaluación, no nota automática:</strong> ${getLessonApp().escapeHtml(selfAssessmentNote)}</p>
                    <button class="btn" style="margin-top:8px;" onclick="LessonEngine.rateWriting(true)">Sí, cumplí los criterios</button>
                    <button class="btn btn-outline" style="margin-top:8px;" onclick="LessonEngine.rateWriting(false)">Necesito practicarlo</button>
                `;
            },
            rateWriting(isCorrect) {
                const ex = this.queue[this.stepIndex];
                this.recordFirstAttempt(ex, isCorrect);
                this.vibrateFeedback();
                if (!this.assessmentMode && !isCorrect && !ex._r) this.retry.push({ ...ex, _r: true });
                if (ex.vocabId && !this.assessmentMode) getLessonSrsEngine().recordAttempt(ex.vocabId, isCorrect ? 3 : 1).catch(err => console.error('No se pudo registrar el intento SRS:', err));
                // Lesson XP is granted once, after the first successful completion.
                const actionArea = getLessonElement('actionArea');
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
                    getLessonSrsEngine().recordAttempt(ex.vocabId, isCorrect ? 4 : 1).catch(err => console.error('No se pudo registrar el intento SRS:', err));
                }
                this.recordFirstAttempt(ex, isCorrect);
                const area = getLessonElement('actionArea');
                const correctAnswer = this.correctAnswerText(ex);
                area.classList.add('lesson-feedback-sheet', isCorrect ? 'correct' : 'wrong');
                area.innerHTML = `
                    <div class="feedback-box ${isCorrect ? 'correct' : 'wrong'}">
                        <strong>${feedbackMessage ? getLessonApp().escapeHtml(feedbackMessage) : (isCorrect ? '¡Correcto!' : 'Incorrecto')}</strong><br>
                        <small>${getLessonApp().escapeHtml(explanation || '')}</small>
                        ${correctAnswer ? `<p class="lesson-correct-answer">Respuesta: ${getLessonApp().escapeHtml(correctAnswer)}</p>` : ''}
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
                        await getLessonApp().markUnitCompleted(this.currentUnit.id);
                        syncLearningLevelAfterUnitCompletion(this.currentUnit.id);
                    }
                    const unitId = this.currentUnit.id;
                    getLessonElement('exerciseArea').classList.add('lesson-results-screen');
                    getLessonElement('exerciseArea').innerHTML = `
                        <div class="lesson-results-card card ${passed ? 'unit-complete-celebration' : ''}">
                            ${passed ? '<img class="guardi-result-illustration guardi-celebration" src="./assets/guardi/guardi-celebrando.svg" width="152" height="152" alt="Guardi celebrando">' : '<img class="guardi-result-illustration" src="./assets/guardi/guardi-triste.svg" width="120" height="120" alt="">'}
                            <h2>${passed ? '🎉 ¡Unidad completada!' : '📝 Sigue practicando'}</h2>
                            <p>${passed ? 'Prueba superada. La siguiente unidad ya está desbloqueada.' : 'Necesitas al menos un 80 % para avanzar. Repasa las lecciones y vuelve a intentarlo.'}</p>
                            <p>Resultado: <strong>${correct} de ${total}</strong> respuestas correctas.</p>
                            ${this.sessionSummaryMarkup()}
                            ${passed ? '<button class="btn" onclick="LessonEngine.exit()">Continuar al camino</button>' : `<button class="btn" onclick="LessonEngine.startUnitAssessment('${unitId}')">Repetir prueba</button><button class="btn btn-outline" onclick="LessonEngine.exit()">Volver a las lecciones</button>`}
                        </div>
                    `;
                    getLessonElement('lessonProgressFill').style.width = '100%';
                    return;
                }

                const unit = this.currentUnit;
                const level = getLevels().find(entry => entry.units.some(candidate => candidate.id === unit.id));
                if (!level) {
                    await getLessonApp().markUnitCompleted(unit.id);
                    for (const word of unit.vocab || []) {
                        if (!(await DB.get('srs', word.id))) await getLessonSrsEngine().recordAttempt(word.id, 4);
                    }
                    getLessonElement('exerciseArea').classList.add('lesson-results-screen');
                    getLessonElement('exerciseArea').innerHTML = `
                        <div class="lesson-results-card card unit-complete-celebration">
                            <img class="guardi-result-illustration guardi-celebration" src="./assets/guardi/guardi-celebrando.svg" width="152" height="152" alt="Guardi celebrando">
                            <h2>🎉 Unidad completada</h2>
                            <p>Progreso y repetición espaciada guardados.</p>
                            ${this.sessionSummaryMarkup()}
                            <button class="btn" onclick="LessonEngine.exit()">Volver al camino</button>
                        </div>
                    `;
                    getLessonElement('lessonProgressFill').style.width = '100%';
                    return;
                }

                const lesson = this.currentLesson;
                if (!lesson) return;
                const lessonKey = unitLessonProgressKey(unit.id, lesson.index);
                if (!getLessonApp().completedLessons.includes(lessonKey)) {
                    getLessonApp().completedLessons.push(lessonKey);
                    await DB.set('settings', 'completedLessons', getLessonApp().completedLessons);
                    // Reward only a first completion; count first-attempt correct answers and cap each lesson at 10 XP.
                    getLessonApp().addXp(Math.min(this.sessionCorrect, 10));
                    getLessonApp().recordStudyActivity('lesson', 0).catch(err => console.error('No se pudo guardar la actividad diaria:', err));
                }

                const progress = getUnitProgressState(level, unit);
                const unitCompletedNow = progress.allLessonsComplete && !progress.requiresAssessment;
                if (unitCompletedNow) {
                    await getLessonApp().markUnitCompleted(unit.id);
                    syncLearningLevelAfterUnitCompletion(unit.id);
                    for (const word of unit.vocab || []) {
                        if (!(await DB.get('srs', word.id))) await getLessonSrsEngine().recordAttempt(word.id, 4);
                    }
                }

                const nextLesson = progress.lessons.find(item =>
                    !getLessonApp().completedLessons.includes(unitLessonProgressKey(unit.id, item.index))
                );
                const lessonCount = progress.completedLessonCount;
                let nextAction = '';
                if (unitCompletedNow) {
                    nextAction = '<p>Has terminado todas las lecciones. La siguiente unidad ya está desbloqueada.</p>';
                } else if (progress.allLessonsComplete && progress.requiresAssessment) {
                    nextAction = '<p>Has terminado todas las lecciones. Supera la evaluación con al menos un 80 % para desbloquear la siguiente unidad.</p><button class="btn" onclick="LessonEngine.startUnitAssessment(\'' + getLessonApp().escapeHtml(unit.id) + '\')">Hacer prueba final de unidad</button>';
                } else {
                    nextAction = '<button class="btn" onclick="LessonEngine.startUnitById(\'' + getLessonApp().escapeHtml(unit.id) + '\', ' + nextLesson.index + ')">Siguiente lección</button>';
                }

                getLessonElement('exerciseArea').classList.add('lesson-results-screen');
                getLessonElement('exerciseArea').innerHTML = `
                    <div class="lesson-results-card card ${unitCompletedNow ? 'unit-complete-celebration' : ''}">
                        <img class="guardi-result-illustration" src="./assets/guardi/guardi-feliz.svg" width="120" height="120" alt="Guardi feliz">
                        <h2>${unitCompletedNow ? '🎉 ¡Unidad completada!' : '🎉 ¡Lección completada!'}</h2>
                        <p>${lessonCount} de ${progress.lessons.length} lecciones terminadas en esta unidad.</p>
                        ${this.sessionSummaryMarkup()}
                        ${nextAction}
                        <button class="btn btn-outline" onclick="LessonEngine.exit()">Volver al camino</button>
                    </div>
                `;
                getLessonElement('lessonProgressFill').style.width = '100%';
                getLessonApp().renderCourseRoute();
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
            const adapted = getLessonCurriculumLoader().adaptVocabulary(word, language);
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
