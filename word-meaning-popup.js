
    (() => {
        'use strict';
        const normalizeTapWord = (value, locale) => String(value == null ? '' : value)
            .normalize('NFKC').toLocaleLowerCase(locale || 'und').replace(/[^\p{L}\p{M}]/gu, '');

        function buildTapTranslationIndex() {
            const index = new Map();
            const language = LanguageManager.getActiveLanguage();
            const locale = LanguageManager.getLocale(language) || 'und';
            const vocabulary = typeof window.getTapTranslationVocabulary === 'function'
                ? window.getTapTranslationVocabulary() : [];
            for (const word of vocabulary) {
                const key = normalizeTapWord(word && word.text, locale);
                if (!key || !word || !word.translation) continue;
                const entries = index.get(key) || [];
                if (!entries.some(entry => entry.translation === word.translation &&
                    entry.example === word.example && entry.exampleTranslation === word.exampleTranslation)) {
                    entries.push({
                        id: String(word.id || ''), text: String(word.text), translation: String(word.translation),
                        example: String(word.example || ''), exampleTranslation: String(word.exampleTranslation || ''), locale
                    });
                }
                index.set(key, entries);
            }
            return index;
        }

        function tokenAtPoint(event) {
            let node = null;
            let offset = 0;
            if (typeof document.caretRangeFromPoint === 'function') {
                const range = document.caretRangeFromPoint(event.clientX, event.clientY);
                if (range) { node = range.startContainer; offset = range.startOffset; }
            } else if (typeof document.caretPositionFromPoint === 'function') {
                const position = document.caretPositionFromPoint(event.clientX, event.clientY);
                if (position) { node = position.offsetNode; offset = position.offset; }
            }
            if (!node || node.nodeType !== Node.TEXT_NODE) return '';
            const text = node.textContent || '';
            const tokens = /[\p{L}\p{M}]+(?:[-’'][\p{L}\p{M}]+)*/gu;
            let match;
            let nearest = '';
            let distance = Infinity;
            while ((match = tokens.exec(text)) !== null) {
                const start = match.index;
                const end = start + match[0].length;
                if (offset >= start && offset <= end) return match[0];
                const currentDistance = Math.min(Math.abs(offset - start), Math.abs(offset - end));
                if (currentDistance < distance) { distance = currentDistance; nearest = match[0]; }
            }
            return distance <= 1 ? nearest : '';
        }

        function initTapTranslations() {
            const popup = document.getElementById('wordMeaningPopup');
            if (!popup || popup.dataset.initialized === 'true') return;
            popup.dataset.initialized = 'true';
            const termNode = document.getElementById('wordMeaningTerm');
            const meaningNode = document.getElementById('wordMeaningText');
            const exampleNode = document.getElementById('wordMeaningExample');
            const closeButton = document.getElementById('wordMeaningClose');
            const saveButton = document.getElementById('wordMeaningSave');
            let index = buildTapTranslationIndex();
            let activeTrigger = null;
            let activeTriggerTabIndex = null;

            function closePopup(restoreFocus = false) {
                if (popup.hidden) return;
                const trigger = activeTrigger;
                const shouldRestoreFocus = restoreFocus || popup.contains(document.activeElement);
                popup.hidden = true;
                if (shouldRestoreFocus && trigger && trigger.isConnected) trigger.focus();
                if (trigger && activeTriggerTabIndex !== null) {
                    trigger.setAttribute('tabindex', activeTriggerTabIndex);
                }
                activeTrigger = null;
                activeTriggerTabIndex = null;
            }
            function showMeaning(token, trigger) {
                const matches = index.get(normalizeTapWord(token, LanguageManager.getLocale(LanguageManager.getActiveLanguage())));
                if (!matches || !matches.length) {
                    closePopup();
                    return;
                }
                termNode.lang = matches[0].locale;
                termNode.textContent = matches[0].text;
                if (trigger && trigger !== activeTrigger) {
                    if (activeTrigger) {
                        if (activeTriggerTabIndex === null) activeTrigger.removeAttribute('tabindex');
                        else activeTrigger.setAttribute('tabindex', activeTriggerTabIndex);
                    }
                    activeTrigger = trigger;
                    activeTriggerTabIndex = trigger.getAttribute('tabindex');
                    if (activeTriggerTabIndex === null) trigger.setAttribute('tabindex', '-1');
                }
                saveButton.dataset.vocabId = matches[0].id || '';
                saveButton.disabled = false;
                saveButton.textContent = '＋ Guardar para repasar';
                saveButton.hidden = !saveButton.dataset.vocabId;
                meaningNode.textContent = matches.slice(0, 3).map(entry => entry.translation).join(' · ');
                const example = matches.find(entry => entry.example || entry.exampleTranslation);
                if (example) {
                    exampleNode.replaceChildren();
                    if (example.example) {
                        exampleNode.append('Ejemplo: ');
                        const original = document.createElement('span');
                        original.lang = example.locale;
                        original.textContent = example.example;
                        exampleNode.append(original);
                    }
                    if (example.exampleTranslation) {
                        if (example.example) exampleNode.append(' — ');
                        exampleNode.append('Traducción: ' + example.exampleTranslation);
                    }
                    exampleNode.hidden = false;
                } else {
                    exampleNode.textContent = '';
                    exampleNode.hidden = true;
                }
                popup.hidden = false;
                closeButton.focus();
            }

            closeButton.addEventListener('click', () => closePopup(true));
            document.addEventListener('keydown', event => {
                if (event.key === 'Escape' && !popup.hidden) {
                    event.preventDefault();
                    closePopup(true);
                }
            });
            saveButton.addEventListener('click', async event => {
                event.preventDefault();
                event.stopPropagation();
                const wordId = saveButton.dataset.vocabId;
                if (!wordId || typeof SRSEngine === 'undefined') return;
                saveButton.disabled = true;
                try {
                    const saved = await SRSEngine.markForReview(wordId);
                    if (!saved) throw new Error('La palabra ya no está disponible en el vocabulario.');
                    saveButton.textContent = '✓ Guardada para repasar';
                    if (typeof App !== 'undefined' && typeof App.updateSrsView === 'function') await App.updateSrsView();
                } catch (error) {
                    console.error('No se pudo guardar la palabra para repasar:', error);
                    saveButton.disabled = false;
                    saveButton.textContent = 'Reintentar';
                }
            });
            document.addEventListener('click', event => {
                if (popup.contains(event.target)) return;
                if (event.target.closest && event.target.closest('button, input, textarea, select, a, label')) return;
                const zone = event.target.closest && event.target.closest('#exerciseArea, #dictContainer, #chatBox, .flashcard');
                if (!zone) { closePopup(); return; }
                const textTarget = event.target.closest('h2, h3, p, small, strong, span, .msg');
                if (!textTarget) return;
                index = buildTapTranslationIndex();
                const token = tokenAtPoint(event);
                if (token) showMeaning(token, textTarget);
            });

            // Expose a refresh hook for vocabulary added by generated lessons.
            window.refreshWordTranslationIndex = () => { index = buildTapTranslationIndex(); };
        }

        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initTapTranslations, { once: true });
        else initTapTranslations();
    })();
    