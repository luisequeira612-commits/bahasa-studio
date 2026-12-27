(function (root) {
    'use strict';
    function render({ cards = [], onAction = () => { } } = {}) {
        if (!root.document)
            return;
        const models = new Map();
        cards.forEach(card => models.set(card.hostId, card));
        root.document.querySelectorAll('[data-adaptive-recommendation]').forEach(host => {
            const element = host;
            const card = models.get(element.id);
            if (!card)
                return;
            element.replaceChildren();
            element.hidden = !card.visible;
            if (element.hidden)
                return;
            if (card.showEmptyState) {
                const mascot = root.document.createElement('img');
                mascot.src = './assets/guardi/guardi-normal.svg';
                mascot.width = 100;
                mascot.height = 100;
                mascot.alt = '';
                mascot.className = 'guardi-empty-illustration';
                const message = root.document.createElement('p');
                message.className = 'guardi-empty-message';
                message.textContent = 'Todo al día. Guardi está orgulloso.';
                element.append(mascot, message);
            }
            const isReview = card.variant === 'review', recommendation = card.recommendation;
            const heading = root.document.createElement('h3');
            heading.textContent = recommendation.title || '';
            const description = root.document.createElement('p');
            description.id = card.hostId + 'Description';
            let reviewRow = null;
            if (isReview) {
                reviewRow = root.document.createElement('div');
                reviewRow.className = 'adaptive-review-card-row';
                const copy = root.document.createElement('div');
                const primary = root.document.createElement('p');
                primary.className = 'adaptive-review-card-title';
                const strong = root.document.createElement('strong');
                strong.textContent = card.reviewCount + (card.reviewCount === 1 ? ' palabra lista para repasar' : ' palabras listas para repasar');
                primary.append(strong);
                copy.append(primary);
                copy.className = 'adaptive-review-card-copy';
                description.className = 'adaptive-review-card-focus';
                description.textContent = card.weakestSkill
                    ? 'Punto débil: ' + card.weakestSkill.label + ' (' + card.weakestSkill.accuracy + '%)'
                    : 'Punto débil: aún sin datos suficientes';
                copy.append(description);
                reviewRow.append(copy);
            }
            else {
                description.textContent = recommendation.description || '';
                description.style.color = 'var(--text-muted)';
            }
            const button = root.document.createElement('button');
            button.type = 'button';
            button.setAttribute('aria-describedby', description.id);
            button.className = 'btn';
            button.textContent = isReview ? 'Repasar' : (recommendation.label || '');
            const action = isReview ? 'review' : recommendation.action;
            button.disabled = action === 'none';
            button.addEventListener('click', async () => {
                button.disabled = true;
                try {
                    await onAction(action, recommendation);
                }
                catch (error) {
                    if (root.console && typeof root.console.error === 'function')
                        root.console.error('No se pudo iniciar la actividad recomendada:', error);
                    button.disabled = false;
                }
            });
            if (isReview) {
                reviewRow.append(button);
                element.append(reviewRow);
            }
            else
                host.append(heading, description, button);
        });
    }
    root.AdaptiveRecommendationView = Object.freeze({ render });
})(typeof window !== 'undefined' ? window : globalThis);
