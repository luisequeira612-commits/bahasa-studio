(function (root) {
    'use strict';
    function render(dependencies) {
        const container = dependencies.document.getElementById('dictContainer');
        const view = dependencies.getDictionaryView();
        if (!container || !view)
            return;
        const language = dependencies.getActiveLanguage();
        const locale = dependencies.getLocale(language) || 'und';
        const entries = dependencies.getUniqueLearningVocabulary()
            .map(rawWord => dependencies.adaptVocabulary(rawWord, language))
            .filter(word => word && word.text && word.translation);
        view.render({ container, entries, locale, onSpeak: (word) => dependencies.speak(word) });
    }
    function filter(query, dependencies) {
        const view = dependencies.getDictionaryView();
        if (!view)
            return;
        view.filterCards(dependencies.document, query);
    }
    root.DictionaryActions = Object.freeze({ render, filter });
})(window);
