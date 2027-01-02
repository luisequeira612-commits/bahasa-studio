type DictionaryActionsDependencies = Readonly<{ document: Document; getActiveLanguage(): string; getLocale(language: string): string | null; getUniqueLearningVocabulary(): readonly any[]; adaptVocabulary(value: any, language: string): any; getDictionaryView(): any | null; speak(word: string): void; }>;
type DictionaryActionsApi = Readonly<{ render(dependencies: DictionaryActionsDependencies): void; filter(query: string, dependencies: DictionaryActionsDependencies): void; }>;
type DictionaryActionsRoot = Window & typeof globalThis & { DictionaryActions?: DictionaryActionsApi };
(function (root: DictionaryActionsRoot): void {
    'use strict';
    function render(dependencies: DictionaryActionsDependencies): void {
        const container = dependencies.document.getElementById('dictContainer');
        const view = dependencies.getDictionaryView();
        if (!container || !view) return;
        const language = dependencies.getActiveLanguage();
        const locale = dependencies.getLocale(language) || 'und';
        const entries = dependencies.getUniqueLearningVocabulary()
            .map(rawWord => dependencies.adaptVocabulary(rawWord, language))
            .filter(word => word && word.text && word.translation);
        view.render({ container, entries, locale, onSpeak: (word: string) => dependencies.speak(word) });
    }
    function filter(query: string, dependencies: DictionaryActionsDependencies): void {
        const view = dependencies.getDictionaryView();
        if (!view) return;
        view.filterCards(dependencies.document, query);
    }
    root.DictionaryActions = Object.freeze({ render, filter });
})(window as DictionaryActionsRoot);
