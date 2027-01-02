type StudyLanguageSelectorViewApi = Readonly<{
    render(documentRef: Document, active: GuardiLanguageConfig | null): void;
}>;
type StudyLanguageSelectorViewRoot = typeof globalThis & {
    StudyLanguageSelectorView?: StudyLanguageSelectorViewApi;
};

(function (root: StudyLanguageSelectorViewRoot) {
    'use strict';

    function render(documentRef: Document, active: GuardiLanguageConfig | null): void {
        if (!active) return;
        const trigger = documentRef.getElementById('studyLanguageTrigger');
        const flag = documentRef.getElementById('studyLanguageFlag');
        const name = documentRef.getElementById('studyLanguageName');
        if (flag) flag.textContent = active.flag;
        if (name) name.textContent = active.name;
        if (trigger) {
            const label = 'Cambiar idioma de estudio. ' + active.name + ' actual';
            trigger.setAttribute('aria-label', label);
            trigger.setAttribute('title', label);
        }
    }

    root.StudyLanguageSelectorView = Object.freeze({ render });
})(window as StudyLanguageSelectorViewRoot);
