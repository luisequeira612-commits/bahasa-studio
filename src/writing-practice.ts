(function (root: Window) {
    'use strict';
    const tasks = root.WritingPracticeTasks;
    if (!Array.isArray(tasks)) throw new Error('WritingPracticeTasks must load before writing-practice.js.');

    function make<K extends keyof HTMLElementTagNameMap>(tag: K, text?: string, className?: string): HTMLElementTagNameMap[K] {
        const node = document.createElement(tag);
        if (text !== undefined) node.textContent = text;
        if (className) node.className = className;
        return node;
    }

    const WritingPractice: GuardiWritingPracticeApi = {
        tasks,
        getAvailableTasks(): GuardiWritingPracticeTask[] {
            const language = root.LanguageManager && typeof root.LanguageManager.getActiveLanguage === 'function'
                ? root.LanguageManager.getActiveLanguage() : 'pt-BR';
            return language === 'pt-BR' ? tasks.slice() : [];
        },
        getTask(taskId: string): GuardiWritingPracticeTask | null {
            return this.getAvailableTasks().find(task => task.id === taskId) || null;
        },
        showView(viewId: string): void {
            document.querySelectorAll('.app-view').forEach(view => view.classList.remove('active'));
            document.querySelectorAll('.nav-btn').forEach(button => button.classList.remove('active'));
            const view = document.getElementById('view-' + viewId);
            if (view) view.classList.add('active');
            if (viewId === 'route') {
                const courseButton = document.querySelector('.nav-btn');
                if (courseButton) courseButton.classList.add('active');
            }
        },
        open(): void {
            this.renderList();
            this.showView('writing-practice');
        },
        close(): void {
            this.showView('route');
        },
        renderList(): void {
            const host = document.getElementById('writingPracticeContent');
            if (!host) return;
            host.replaceChildren();
            const availableTasks = this.getAvailableTasks();
            if (!availableTasks.length) {
                host.appendChild(make('p', 'La práctica de escritura independiente todavía no está disponible para este idioma.', 'text-muted'));
                return;
            }
            host.appendChild(make('p', 'Escritura progresiva A1–A2: empieza con tres o cuatro frases y avanza hacia textos de cinco a siete. No se califican ni modifican tu XP o SRS.', 'text-muted'));
            availableTasks.forEach(task => {
                const card = make('section', undefined, 'card');
                const heading = make('h3', task.level + ' · ' + task.title);
                const description = make('p', task.situation);
                description.style.color = 'var(--text-muted)';
                const button = make('button', 'Empezar a escribir');
                button.type = 'button';
                button.className = 'btn';
                button.addEventListener('click', () => this.renderTask(task.id));
                card.append(heading, description, button);
                host.appendChild(card);
            });
        },
        renderTask(taskId: string): void {
            const task = this.getTask(taskId);
            const host = document.getElementById('writingPracticeContent');
            if (!task || !host) return;
            host.replaceChildren();
            const back = make('button', 'Ver otras situaciones');
            back.type = 'button';
            back.className = 'btn btn-outline btn-sm';
            back.addEventListener('click', () => this.renderList());
            const levelLabel = make('p', task.level + ' · Escritura progresiva', 'text-muted');
            const heading = make('h3', task.title);
            const situation = make('p', task.situation);
            const vocabularyHeading = task.vocabulary && task.vocabulary.length
                ? make('h4', 'Vocabulario de apoyo') : null;
            const vocabularyList = task.vocabulary && task.vocabulary.length ? make('ul') : null;
            if (vocabularyList && task.vocabulary) {
                vocabularyList.className = 'writing-vocabulary';
                task.vocabulary.forEach(term => vocabularyList.appendChild(make('li', term)));
            }
            const label = make('label', 'Tu borrador en portugués brasileño');
            label.htmlFor = 'freeWritingDraft';
            const textarea = make('textarea');
            textarea.id = 'freeWritingDraft';
            textarea.className = 'input-field';
            textarea.rows = 6;
            textarea.maxLength = 2000;
            textarea.placeholder = 'Escribe aquí tus propias frases…';
            const draftCount = make('p', '0 palabras · objetivo orientativo: ' +
                (task.level === 'A1' ? '3–4 frases' : '5–7 frases'), 'text-muted');
            draftCount.setAttribute('role', 'status');
            draftCount.setAttribute('aria-live', 'polite');
            const updateDraftCount = (): void => {
                const words = textarea.value.trim().match(/\S+/g) || [];
                draftCount.textContent = words.length + (words.length === 1 ? ' palabra' : ' palabras') +
                    ' · objetivo orientativo: ' + (task.level === 'A1' ? '3–4 frases' : '5–7 frases');
            };
            textarea.addEventListener('input', updateDraftCount);
            const checklistHeading = make('h4', 'Antes de terminar, revisa tu texto');
            const checklist = make('div');
            checklist.className = 'writing-self-review';
            const checklistStatus = make('p', '0 de ' + task.checklist.length + ' criterios revisados.', 'text-muted');
            checklistStatus.setAttribute('role', 'status');
            checklistStatus.setAttribute('aria-live', 'polite');
            let checkedItems = 0;
            task.checklist.forEach((item, index) => {
                const row = make('label', item);
                row.style.display = 'flex';
                row.style.alignItems = 'center';
                row.style.gap = '10px';
                row.style.padding = '8px 0';
                const checkbox = make('input');
                checkbox.type = 'checkbox';
                checkbox.id = 'writingCheck-' + index;
                checkbox.addEventListener('change', () => {
                    checkedItems += checkbox.checked ? 1 : -1;
                    checklistStatus.textContent = checkedItems + ' de ' + task.checklist.length + ' criterios revisados.';
                });
                row.appendChild(checkbox);
                checklist.appendChild(row);
            });
            const note = make('p', 'No corregimos ni puntuamos automáticamente el texto. Las listas sirven para revisar si respondiste a la situación; puede haber otras respuestas válidas.', 'text-muted');
            const reveal = make('button', 'Mostrar ejemplo orientativo');
            let practiceRecorded = false;
            reveal.type = 'button';
            reveal.className = 'btn btn-outline';
            const status = make('p', '');
            status.setAttribute('role', 'status');
            status.setAttribute('aria-live', 'polite');
            const example = make('section');
            example.hidden = true;
            example.className = 'card';
            example.append(make('h4', 'Un ejemplo posible'), make('p', task.example),
                make('p', 'Es solo una referencia, no una respuesta única ni una corrección de tu borrador. El contenido es orientativo y no ha sido validado por un hablante nativo.', 'text-muted'));
            reveal.addEventListener('click', () => {
                if (!textarea.value.trim()) {
                    status.textContent = 'Escribe primero un borrador; después podrás compararlo con el ejemplo.';
                    textarea.focus();
                    return;
                }
                example.hidden = false;
                status.textContent = 'Ejemplo visible. Compara las ideas y la claridad; no se ha asignado ninguna nota.';
                if (!practiceRecorded && typeof App !== 'undefined' && typeof App.recordSkillSession === 'function') {
                    practiceRecorded = true;
                    try {
                        App.recordSkillSession('writing');
                    } catch (error) {
                        console.error('No se pudo registrar la práctica de escritura:', error);
                    }
                }
            });
            const disclaimer = make('p', 'Sin nota, sin XP ni registro SRS. Solo se cuenta una sesión al comparar tu borrador con el ejemplo; el texto no se guarda ni se incluye en las copias de seguridad.', 'text-muted');
            host.append(back, levelLabel, heading, situation);
            if (vocabularyHeading && vocabularyList) host.append(vocabularyHeading, vocabularyList);
            host.append(label, textarea, draftCount, checklistHeading, checklist, checklistStatus, note, reveal, status, example, disclaimer);
        }
    };
    root.WritingPractice = WritingPractice;
})(typeof window !== 'undefined' ? window : globalThis as unknown as Window);
