type UnitSheetOpenDependencies = Readonly<{
    document: Document;
    findCourseUnit(id: string): any;
    isUnitUnlocked(level: any, unit: any): boolean;
    getUnitProgressState(level: any, unit: any): any;
    getCompletedLessons(): readonly string[];
    lessonProgressKey(id: string, index: number): string;
    getUnlockMessage(level: any, unit: any): string;
    showPathNotice(message: string): void;
    escapeHtml(value: unknown): string;
    startUnitLessonFromSheet(id: string, index: number): void;
    closeUnitSheet(): void;
    startUnitAssessment(id: string): void;
    startUnitById(id: string, index: number): void;
}>;
type UnitSheetOpenActionsApi = Readonly<{
    open(app: object, id: string, trigger: HTMLElement | null, d: UnitSheetOpenDependencies): void;
    start(app: object, id: string, d: UnitSheetOpenDependencies): void;
    startLesson(app: object, id: string, index: number, d: UnitSheetOpenDependencies): void;
}>;
type UnitSheetOpenActionsRoot = Window & typeof globalThis & { UnitSheetOpenActions?: UnitSheetOpenActionsApi };

(function (root: UnitSheetOpenActionsRoot): void {
    'use strict';
    function open(app: object, id: string, trigger: HTMLElement | null, d: UnitSheetOpenDependencies): void {
        const found = d.findCourseUnit(id);
        if (!found) return;
        const level = found.level;
        const unit = found.unit;
        if (!d.isUnitUnlocked(level, unit)) {
            d.showPathNotice(d.getUnlockMessage(level, unit));
            return;
        }
        const progress = d.getUnitProgressState(level, unit);
        const next = progress.lessons.find((lesson: any) =>
            !d.getCompletedLessons().includes(d.lessonProgressKey(unit.id, lesson.index))
        );
        const index = next ? next.index : 0;
        const label = progress.allLessonsComplete && progress.requiresAssessment && !progress.completed
            ? 'Hacer evaluación final'
            : 'Empezar lección ' + (index + 1);
        const choices = progress.completed
            ? '<div class="unit-sheet-review-choices"><p>Elige una lección para repasar</p><div class="unit-sheet-review-grid">' +
                progress.lessons.map((lesson: any) =>
                    '<button class="btn btn-outline unit-sheet-review-option" type="button" data-lesson-index="' + lesson.index + '"><span>Lección ' + (lesson.index + 1) +
                    '</span><small>' + d.escapeHtml(lesson.title) + '</small></button>'
                ).join('') + '</div></div>'
            : '';
        const primary = progress.completed
            ? ''
            : "<button class=\"btn unit-sheet-primary\" type=\"button\" onclick=\"App.startUnitFromSheet('" + d.escapeHtml(unit.id) + "')\">" + label + '</button>';
        const content = d.document.getElementById('unitSheetContent');
        if (!content) return;
        content.innerHTML = '<p class="eyebrow">' + d.escapeHtml(level.title) + '</p>' +
            '<h2 id="unitSheetTitle">' + d.escapeHtml(unit.title) + '</h2>' +
            '<p class="unit-sheet-description">' + d.escapeHtml(unit.desc || '') + '</p>' +
            '<div class="unit-sheet-progress"><span>Lecciones</span><strong>' + progress.completedLessonCount + '/' + progress.lessons.length + '</strong></div>' +
            '<div class="progress-bar unit-sheet-lesson-track" role="progressbar" aria-label="Progreso de lecciones" aria-valuemin="0" aria-valuemax="' + progress.lessons.length + '" aria-valuenow="' + progress.completedLessonCount + '" style="height:8px;min-height:8px;border-radius:999px;overflow:hidden;background:#8b8b8b"><div class="progress-fill" style="height:100%;min-height:8px;border-radius:999px;background:#0067C6;width:' + (progress.lessons.length ? progress.completedLessonCount / progress.lessons.length * 100 : 0) + '%"></div></div>' +
            primary + choices +
            '<button class="btn btn-outline unit-sheet-grammar-toggle" type="button" onclick="App.toggleUnitGrammar()">Ver gramática</button>' +
            '<div id="unitSheetGrammar" class="unit-sheet-grammar" hidden>' + d.escapeHtml(unit.grammar || 'No hay notas gramaticales para esta unidad.') + '</div>';
        content.querySelectorAll('.unit-sheet-review-option').forEach(button => {
            const reviewButton = button as HTMLButtonElement;
            reviewButton.addEventListener('click', () => d.startUnitLessonFromSheet(unit.id, Number(reviewButton.dataset.lessonIndex)));
        });
        const sheet = d.document.getElementById('unitBottomSheet') as HTMLElement | null;
        if (sheet) {
            sheet.style.backgroundColor = '#ffffff';
            sheet.style.color = '#1f2937';
            sheet.style.borderTop = '1px solid #d1d5db';
            sheet.style.paddingBottom = 'calc(22px + env(safe-area-inset-bottom))';
        }
        content.querySelectorAll('.eyebrow, .unit-sheet-description').forEach(element => {
            (element as HTMLElement).style.color = '#4b5563';
        });
        const grammar = content.querySelector('.unit-sheet-grammar') as HTMLElement | null;
        if (grammar) grammar.style.color = '#1f2937';
        const overlay = d.document.getElementById('unitSheetOverlay');
        if (!overlay) return;
        const focus = trigger && trigger.isConnected ? trigger : d.document.activeElement;
        (app as { unitSheetReturnFocus?: HTMLElement | null }).unitSheetReturnFocus =
            focus && focus !== d.document.body ? focus as HTMLElement : null;
        overlay.classList.remove('is-closing');
        (overlay as HTMLElement).hidden = false;
        d.document.body.classList.add('unit-sheet-open');
        const close = overlay.querySelector('.unit-sheet-close') as HTMLElement | null;
        if (close) close.focus();
    }
    function start(_app: object, id: string, d: UnitSheetOpenDependencies): void {
        const found = d.findCourseUnit(id);
        if (!found || !d.isUnitUnlocked(found.level, found.unit)) return;
        const progress = d.getUnitProgressState(found.level, found.unit);
        d.closeUnitSheet();
        if (progress.allLessonsComplete && progress.requiresAssessment && !progress.completed) {
            d.startUnitAssessment(id);
        } else {
            const next = progress.lessons.find((lesson: any) =>
                !d.getCompletedLessons().includes(d.lessonProgressKey(id, lesson.index))
            );
            d.startUnitById(id, next ? next.index : 0);
        }
    }
    function startLesson(_app: object, id: string, index: number, d: UnitSheetOpenDependencies): void {
        const found = d.findCourseUnit(id);
        if (!found || !d.isUnitUnlocked(found.level, found.unit)) return;
        const progress = d.getUnitProgressState(found.level, found.unit);
        if (!progress.completed || !Number.isInteger(index) || index < 0 || index >= progress.lessons.length) return;
        d.closeUnitSheet();
        d.startUnitById(id, index);
    }
    root.UnitSheetOpenActions = Object.freeze({ open, start, startLesson });
})(window as UnitSheetOpenActionsRoot);
