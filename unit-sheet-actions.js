(function (root) {
    'use strict';
    function open(documentRef, app, unitId, trigger, dependencies) {
        const found = dependencies.findCourseUnit(unitId);
        if (!found) return;
        const level = found.level;
        const unit = found.unit;
        if (!dependencies.isUnitUnlocked(level, unit)) {
            dependencies.showNotice(dependencies.getUnlockMessage(level, unit));
            return;
        }
        const progress = dependencies.getUnitProgress(level, unit);
        const nextLesson = progress.lessons.find(lesson =>
            !app.completedLessons.includes(dependencies.unitLessonProgressKey(unit.id, lesson.index))
        );
        const lessonIndex = nextLesson ? nextLesson.index : 0;
        const actionLabel = progress.allLessonsComplete && progress.requiresAssessment && !progress.completed
            ? 'Hacer evaluación final'
            : 'Empezar lección ' + (lessonIndex + 1);
        const lessonChoices = progress.completed
            ? '<div class="unit-sheet-review-choices"><p>Elige una lección para repasar</p><div class="unit-sheet-review-grid">' +
                progress.lessons.map(lesson =>
                    '<button class="btn btn-outline unit-sheet-review-option" type="button" data-lesson-index="' + lesson.index + '"><span>Lección ' + (lesson.index + 1) +
                    '</span><small>' + dependencies.escapeHtml(lesson.title) + '</small></button>'
                ).join('') + '</div></div>'
            : '';
        const primaryAction = progress.completed
            ? ''
            : '<button class="btn unit-sheet-primary" type="button" onclick="App.startUnitFromSheet(\'' + dependencies.escapeHtml(unit.id) + '\')">' + actionLabel + '</button>';
        const content = documentRef.getElementById('unitSheetContent');
        const sheet = documentRef.getElementById('unitBottomSheet');
        const overlay = documentRef.getElementById('unitSheetOverlay');
        if (!content || !sheet || !overlay) return;
        content.innerHTML = '<p class="eyebrow">' + dependencies.escapeHtml(level.title) + '</p>' +
            '<h2 id="unitSheetTitle">' + dependencies.escapeHtml(unit.title) + '</h2>' +
            '<p class="unit-sheet-description">' + dependencies.escapeHtml(unit.desc || '') + '</p>' +
            '<div class="unit-sheet-progress"><span>Lecciones</span><strong>' + progress.completedLessonCount + '/' + progress.lessons.length + '</strong></div>' +
            '<div class="progress-bar unit-sheet-lesson-track" role="progressbar" aria-label="Progreso de lecciones" aria-valuemin="0" aria-valuemax="' + progress.lessons.length + '" aria-valuenow="' + progress.completedLessonCount + '" style="height:8px;min-height:8px;border-radius:999px;overflow:hidden;background:#8b8b8b"><div class="progress-fill" style="height:100%;min-height:8px;border-radius:999px;background:#0067C6;width:' + (progress.lessons.length ? progress.completedLessonCount / progress.lessons.length * 100 : 0) + '%"></div></div>' +
            primaryAction + lessonChoices +
            '<button class="btn btn-outline unit-sheet-grammar-toggle" type="button" onclick="App.toggleUnitGrammar()">Ver gramática</button>' +
            '<div id="unitSheetGrammar" class="unit-sheet-grammar" hidden>' + dependencies.escapeHtml(unit.grammar || 'No hay notas gramaticales para esta unidad.') + '</div>';
        content.querySelectorAll('.unit-sheet-review-option').forEach(button => {
            button.addEventListener('click', () => startLesson(app, unit.id, Number(button.dataset.lessonIndex), dependencies));
        });
        sheet.style.backgroundColor = '#ffffff';
        sheet.style.color = '#1f2937';
        sheet.style.borderTop = '1px solid #d1d5db';
        sheet.style.paddingBottom = 'calc(22px + env(safe-area-inset-bottom))';
        content.querySelectorAll('.eyebrow, .unit-sheet-description').forEach(element => { element.style.color = '#4b5563'; });
        const grammar = content.querySelector('.unit-sheet-grammar');
        if (grammar) grammar.style.color = '#1f2937';
        const activeElement = documentRef.activeElement;
        const returnFocus = trigger && trigger.isConnected ? trigger : activeElement;
        app.unitSheetReturnFocus = returnFocus && returnFocus !== documentRef.body ? returnFocus : null;
        overlay.classList.remove('is-closing');
        overlay.hidden = false;
        documentRef.body.classList.add('unit-sheet-open');
        const closeButton = overlay.querySelector('.unit-sheet-close');
        if (closeButton) closeButton.focus();
    }
    function start(app, unitId, dependencies) {
        const found = dependencies.findCourseUnit(unitId);
        if (!found || !dependencies.isUnitUnlocked(found.level, found.unit)) return;
        const progress = dependencies.getUnitProgress(found.level, found.unit);
        dependencies.closeSheet();
        if (progress.allLessonsComplete && progress.requiresAssessment && !progress.completed) {
            dependencies.startAssessment(unitId);
        } else {
            const nextLesson = progress.lessons.find(lesson =>
                !app.completedLessons.includes(dependencies.unitLessonProgressKey(unitId, lesson.index))
            );
            dependencies.startLesson(unitId, nextLesson ? nextLesson.index : 0);
        }
    }
    function startLesson(app, unitId, lessonIndex, dependencies) {
        const found = dependencies.findCourseUnit(unitId);
        if (!found || !dependencies.isUnitUnlocked(found.level, found.unit)) return;
        const progress = dependencies.getUnitProgress(found.level, found.unit);
        if (!progress.completed || !Number.isInteger(lessonIndex) ||
            lessonIndex < 0 || lessonIndex >= progress.lessons.length) return;
        dependencies.closeSheet();
        dependencies.startLesson(unitId, lessonIndex);
    }
    root.UnitSheetActions = Object.freeze({ open: open, start: start, startLesson: startLesson });
})(window);
