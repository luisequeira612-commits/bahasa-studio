(function (root: typeof globalThis & { DictionaryView?: Readonly<GuardiDictionaryViewApi> }) {
    'use strict';

    function createSpeakerIcon(document: Document): SVGSVGElement {
        const namespace = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(namespace, 'svg');
        svg.setAttribute('class', 'ui-icon lesson-speaker-icon');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('aria-hidden', 'true');

        const first = document.createElementNS(namespace, 'path');
        first.setAttribute('d', 'M4 10v4h4l5 4V6l-5 4H4Z');
        const second = document.createElementNS(namespace, 'path');
        second.setAttribute('d', 'M16 9.5a4 4 0 0 1 0 5M18.5 7a7 7 0 0 1 0 10');
        svg.appendChild(first);
        svg.appendChild(second);
        return svg;
    }

    function render(options: GuardiDictionaryViewOptions): void {
        const settings = options || {};
        const container = settings.container;
        if (!container) return;

        const document = container.ownerDocument || root.document;
        if (!document || typeof document.createElement !== 'function') return;
        if (typeof container.replaceChildren === 'function') container.replaceChildren();
        else container.textContent = '';

        const entries = Array.isArray(settings.entries) ? settings.entries : [];
        const locale = String(settings.locale || 'und');
        const onSpeak = typeof settings.onSpeak === 'function' ? settings.onSpeak : null;

        entries.forEach(entry => {
            if (!entry || entry.text == null || entry.translation == null) return;
            const word = String(entry.text);
            const translation = String(entry.translation);
            if (!word.trim() || !translation.trim()) return;

            const example = entry.example == null ? '' : String(entry.example);
            const exampleTranslation = entry.exampleTranslation == null
                ? '' : String(entry.exampleTranslation);

            const card = document.createElement('div');
            card.className = 'card';
            card.style.marginBottom = '8px';
            card.style.padding = '12px';

            const header = document.createElement('div');
            header.style.display = 'flex';
            header.style.justifyContent = 'space-between';
            header.style.alignItems = 'center';

            const term = document.createElement('strong');
            term.setAttribute('lang', locale);
            term.textContent = word;

            const speak = document.createElement('button');
            speak.type = 'button';
            speak.className = 'btn btn-outline btn-sm';
            speak.dataset.word = word;
            speak.setAttribute('aria-label', 'Escuchar ' + word);
            speak.appendChild(createSpeakerIcon(document));
            if (onSpeak) speak.addEventListener('click', () => onSpeak(word));

            header.appendChild(term);
            header.appendChild(speak);
            card.appendChild(header);

            const meaning = document.createElement('p');
            meaning.style.color = 'var(--accent)';
            meaning.style.fontSize = '0.9rem';
            meaning.textContent = translation;
            card.appendChild(meaning);

            if (example || exampleTranslation) {
                const exampleLine = document.createElement('p');
                exampleLine.style.fontSize = '0.8rem';
                exampleLine.style.color = 'var(--text-muted)';
                exampleLine.style.marginTop = '4px';
                exampleLine.appendChild(document.createTextNode('Ejemplo: '));

                if (example) {
                    const exampleText = document.createElement('span');
                    exampleText.setAttribute('lang', locale);
                    exampleText.textContent = example;
                    exampleLine.appendChild(exampleText);
                }
                if (example && exampleTranslation) {
                    exampleLine.appendChild(document.createTextNode(' '));
                }
                if (exampleTranslation) {
                    exampleLine.appendChild(document.createTextNode('(' + exampleTranslation + ')'));
                }
                card.appendChild(exampleLine);
            }

            container.appendChild(card);
        });
    }

    function filterCards(document: Document | null | undefined, query: string): void {
        if (!document || typeof document.querySelectorAll !== 'function') return;
        const normalizedQuery = String(query || '').toLowerCase();
        document.querySelectorAll('#dictContainer .card').forEach(card => {
            const element = card as HTMLElement;
            element.style.display = (element.innerText || '').toLowerCase().includes(normalizedQuery) ? 'block' : 'none';
        });
    }

    root.DictionaryView = { render, filterCards };
})(typeof window !== 'undefined' ? window : globalThis);