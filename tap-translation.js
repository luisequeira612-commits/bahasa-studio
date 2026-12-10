    (() => {
        'use strict';
        const escapeHtml = value => String(value == null ? '' : value).replace(/[&<>"']/g, char => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        })[char]);
        const wordTokens = value => [...String(value || '').matchAll(/[\p{L}\p{M}]+(?:[’'-][\p{L}\p{M}]+)*/gu)];
        const normToken = (value, locale) => String(value || '').normalize('NFKC').toLocaleLowerCase(locale || 'und').replace(/[^\p{L}\p{M}]/gu, '');

        window.getTapTranslationVocabulary = function () {
            const language = LanguageManager.getActiveLanguage();
            const levels = typeof getLearningLevels === 'function' ? getLearningLevels() : [];
            const vocabulary = levels.flatMap(level => (level.units || []).flatMap(unit => unit.vocab || []));
            const seen = new Set();
            return vocabulary.map(word => CurriculumLoader.adaptVocabulary(word, language)).filter(word => {
                if (!word || !word.id || !word.text || !word.translation || seen.has(word.id)) return false;
                seen.add(word.id);
                return true;
            });
        };

        function translationCandidates(sourceLanguage) {
            const activeLanguage = LanguageManager.getActiveLanguage();
            const isSpanishSource = sourceLanguage === 'es';
            const sourceLocale = isSpanishSource ? 'es' : LanguageManager.getLocale(activeLanguage) || 'und';
            const candidates = [];
            const localVocabulary = typeof LessonEngine !== 'undefined' && LessonEngine.currentUnit &&
                Array.isArray(LessonEngine.currentUnit.vocab) ? LessonEngine.currentUnit.vocab : [];
            const allVocabulary = typeof window.getTapTranslationVocabulary === 'function'
                ? window.getTapTranslationVocabulary() : [];
            const orderedVocabulary = [
                ...localVocabulary.map(word => ({ word: CurriculumLoader.adaptVocabulary(word, activeLanguage), priority: 0 })),
                ...allVocabulary.filter(word => !localVocabulary.some(local => local && word && local.id === word.id))
                    .map(word => ({ word, priority: 1 }))
            ];
            for (const item of orderedVocabulary) {
                const word = item.word;
                if (!word || !word.text || !word.translation) continue;
                const source = isSpanishSource ? String(word.translation) : String(word.text);
                const target = isSpanishSource ? String(word.text) : String(word.translation);
                const variants = [source, ...source.split(/\s+\/\s+/u)].filter(Boolean);
                for (const variant of variants) {
                    const tokens = wordTokens(variant).map(match => normToken(match[0], sourceLocale)).filter(Boolean);
                    if (tokens.length) candidates.push({ source: variant, target, tokens, priority: item.priority, vocabId: word.id });
                }
            }

            // Preserve authored Indonesian-to-Spanish phrase fallbacks without applying
            // legacy exercise types to other languages.
            if (isSpanishSource && activeLanguage === 'id') {
                const indexedPhrases = window.GUARDI_TAP_TRANSLATION_INDEX;
                if (Array.isArray(indexedPhrases)) {
                    for (const phrase of indexedPhrases) {
                        const source = String(phrase.source || '').trim();
                        const target = String(phrase.target || '');
                        const tokens = wordTokens(source).map(match => normToken(match[0], 'es')).filter(Boolean);
                        if (tokens.length && target) candidates.push({ source, target, tokens, priority: 2 });
                    }
                } else if (typeof CourseData !== 'undefined' && Array.isArray(CourseData.levels)) {
                    // Compatibility fallback for test harnesses and sessions where the small index could not load.
                    for (const level of CourseData.levels) {
                        for (const unit of level.units || []) {
                            const authoredExercises = [
                                ...(unit.exercises || []),
                                ...(unit.lessons || []).flatMap(lesson => lesson.exercises || [])
                            ];
                            for (const exercise of authoredExercises) {
                                if (exercise.type !== 'translate_es_id' || !exercise.prompt || !exercise.answer) continue;
                                const parsed = window.parseTapTranslationPrompt(exercise.prompt, 'es');
                                const source = String(parsed.phrase || '').trim();
                                const tokens = wordTokens(source).map(match => normToken(match[0], 'es')).filter(Boolean);
                                if (tokens.length) candidates.push({ source, target: String(exercise.answer), tokens, priority: 2 });
                            }
                        }
                    }
                }
            }
            return candidates.sort((a, b) => b.tokens.length - a.tokens.length || a.priority - b.priority);
        }

        window.renderTapTranslationSentence = function (phrase, language) {
            const text = String(phrase || '');
            const tokens = wordTokens(text);
            const activeLanguage = LanguageManager.getActiveLanguage();
            const sourceLocale = language === 'es' ? 'es' : LanguageManager.getLocale(activeLanguage) || 'und';
            const candidates = translationCandidates(language);
            let output = '';
            let cursor = 0;
            let i = 0;
            while (i < tokens.length) {
                const current = tokens[i];
                output += escapeHtml(text.slice(cursor, current.index));
                let found = null;
                for (const candidate of candidates) {
                    if (candidate.tokens.length < 1 || i + candidate.tokens.length > tokens.length) continue;
                    const slice = tokens.slice(i, i + candidate.tokens.length).map(token => normToken(token[0], sourceLocale));
                    if (!candidate.tokens.every((token, j) => token === slice[j])) continue;
                    const sameCandidates = candidates.filter(other => other.tokens.length === candidate.tokens.length &&
                        other.tokens.every((token, j) => token === candidate.tokens[j]));
                    const bestPriority = Math.min(...sameCandidates.map(other => other.priority));
                    const equivalentTargets = new Set(sameCandidates
                        .filter(other => other.priority === bestPriority)
                        .map(other => other.target));
                    if (equivalentTargets.size === 1) { found = candidate; break; }
                }
                if (found) {
                    const last = tokens[i + found.tokens.length - 1];
                    const end = last.index + last[0].length;
                    const visible = text.slice(current.index, end);
                    output += '<button type="button" class="tap-translation-word" data-translation="' +
                        escapeHtml(found.target) + '"' + (found.vocabId ? ' data-vocab-id="' + escapeHtml(found.vocabId) + '"' : '') +
                        ' aria-label="Ver traducción de ' + escapeHtml(visible) + '" aria-controls="tapTranslationBubble" aria-expanded="false">' +
                        escapeHtml(visible) + '</button>';
                    cursor = end;
                    i += found.tokens.length;
                } else {
                    const end = current.index + current[0].length;
                    output += escapeHtml(text.slice(current.index, end));
                    cursor = end;
                    i++;
                }
            }
            output += escapeHtml(text.slice(cursor));
            const speaker = language !== 'es'
                ? '<button type="button" class="tap-translation-speaker" aria-label="Escuchar frase" data-audio="' + escapeHtml(text) +
                    '" onclick="AudioEngine.speak(this.dataset.audio)"><svg class="ui-icon lesson-speaker-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4Z"/><path d="M16 9.5a4 4 0 0 1 0 5M18.5 7a7 7 0 0 1 0 10"/></svg></button>' : '';
            return '<div class="tap-translation-sentence">' + speaker + '<span class="tap-translation-phrase" lang="' + escapeHtml(sourceLocale) + '">' + output + '</span></div>';
        };

        window.parseTapTranslationPrompt = function (prompt, language) {
            const text = String(prompt || '');
            const colon = text.match(/^(.+?:)\s*(?:[«“"'](.+?)[»”"']|(.+))$/u);
            if (colon) return { label: colon[1], phrase: (colon[2] || colon[3] || '').trim() };
            const quoted = text.match(/^(.+?)\s*[«“"'](.+?)[»”"']\s*\??$/u);
            if (quoted) return { label: quoted[1].trim(), phrase: quoted[2].trim() };
            return { label: language === 'es' ? 'Traduce al idioma objetivo:' : text, phrase: text };
        };

        window.parseTapMeaningPrompt = function (prompt) {
            const match = String(prompt || '').match(/^(¿Qué significa)\s*[«“"']?(.+?)[»”"']?\?$/iu);
            return match ? { label: match[1] + ':', phrase: match[2].trim() } : null;
        };

        function initTapTranslationBubble() {
            const bubble = document.getElementById('tapTranslationBubble');
            if (!bubble || bubble.dataset.initialized === 'true') return;
            bubble.dataset.initialized = 'true';
            let activeButton = null;
            const translationText = document.getElementById('tapTranslationText');
            const saveButton = document.getElementById('tapTranslationSave');
            function close(restoreFocus = false) {
                const trigger = activeButton;
                const shouldRestoreFocus = restoreFocus || bubble.contains(document.activeElement);
                if (activeButton) activeButton.setAttribute('aria-expanded', 'false');
                bubble.hidden = true;
                activeButton = null;
                bubble.classList.remove('above');
                if (shouldRestoreFocus && trigger && trigger.isConnected) trigger.focus();
            }
            function open(button) {
                if (activeButton === button && !bubble.hidden) { close(true); return; }
                if (activeButton) activeButton.setAttribute('aria-expanded', 'false');
                activeButton = button;
                button.setAttribute('aria-controls', 'tapTranslationBubble');
                button.setAttribute('aria-expanded', 'true');
                translationText.textContent = button.dataset.translation || '';
                saveButton.dataset.vocabId = button.dataset.vocabId || '';
                saveButton.hidden = !saveButton.dataset.vocabId;
                saveButton.disabled = false;
                saveButton.textContent = '＋ Guardar';
                bubble.hidden = false;
                bubble.classList.remove('above');
                position(button);
            }
            function position(button) {
                const rect = button.getBoundingClientRect();
                const width = bubble.getBoundingClientRect().width;
                const height = bubble.getBoundingClientRect().height;
                const margin = 8;
                let left = rect.left + rect.width / 2 - width / 2;
                left = Math.max(margin, Math.min(left, window.innerWidth - width - margin));
                const viewportHeight = window.innerHeight;
                const maxTop = Math.max(margin, viewportHeight - height - margin);
                const belowTop = rect.bottom + 9;
                const aboveTop = rect.top - height - 9;
                let top;
                bubble.classList.remove('above');
                if (belowTop + height <= viewportHeight - margin) {
                    top = belowTop;
                } else if (aboveTop >= margin) {
                    top = aboveTop;
                    bubble.classList.add('above');
                } else if (viewportHeight - rect.bottom >= rect.top) {
                    // Neither side fits completely: keep the bubble visible and favor below.
                    top = Math.min(belowTop, maxTop);
                } else {
                    // Favor above when there is more room, while clamping to the viewport.
                    top = Math.max(margin, Math.min(aboveTop, maxTop));
                    bubble.classList.add('above');
                }
                bubble.style.left = left + 'px';
                bubble.style.top = Math.max(margin, Math.min(top, maxTop)) + 'px';
                const arrowLeft = Math.max(12, Math.min(width - 12, rect.left + rect.width / 2 - left));
                bubble.style.setProperty('--tap-arrow-left', arrowLeft + 'px');
            }
            saveButton.addEventListener('click', async event => {
                event.preventDefault();
                event.stopPropagation();
                const wordId = saveButton.dataset.vocabId;
                if (!wordId || typeof SRSEngine === 'undefined') return;
                saveButton.disabled = true;
                try {
                    const saved = await SRSEngine.markForReview(wordId);
                    if (!saved) throw new Error('La palabra ya no está disponible en el vocabulario.');
                    saveButton.textContent = '✓ Guardada';
                    if (typeof App !== 'undefined' && typeof App.updateSrsView === 'function') await App.updateSrsView();
                } catch (error) {
                    console.error('No se pudo guardar la palabra para repasar:', error);
                    saveButton.disabled = false;
                    saveButton.textContent = 'Reintentar';
                }
            });
            document.addEventListener('pointerdown', event => {
                const target = event.target;
                if (target.closest && target.closest('#actionArea') && !bubble.hidden) close();
            }, true);
            document.addEventListener('click', event => {
                const word = event.target.closest && event.target.closest('.tap-translation-word');
                if (word) {
                    event.preventDefault();
                    // Enter on a native button also emits a click; the keydown handler has already opened it.
                    if (event.detail === 0 && activeButton === word && !bubble.hidden) return;
                    open(word);
                    return;
                }
                if (event.target === bubble) return;
                if (!bubble.hidden && !bubble.contains(event.target)) close();
            });
            window.addEventListener('keydown', event => {
                const word = event.target.closest && event.target.closest('.tap-translation-word');
                if (word && (event.key === 'Enter' || event.key === ' ')) {
                    event.preventDefault();
                    open(word);
                    return;
                }
                if (event.key === 'Escape' && !bubble.hidden) {
                    event.preventDefault();
                    close(true);
                }
            }, true);
            window.addEventListener('resize', close);
            window.addEventListener('scroll', () => {
                if (bubble.hidden) return;
                // Keyboard activation can scroll the focused word into view after Enter.
                // Keep the popup open and re-anchor it while its trigger retains focus.
                if (activeButton && document.activeElement === activeButton) {
                    position(activeButton);
                    return;
                }
                close();
            }, true);
        }
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initTapTranslationBubble, { once: true });
        else initTapTranslationBubble();
    })();
