(function (root) {
    'use strict';
    function render(input, dependencies) {
        const policy = dependencies.getPolicy();
        const view = dependencies.getView();
        if (!policy || !view)
            return;
        view.render({
            cards: policy.buildCards(input),
            onAction: async (action, actionRecommendation) => {
                if (action === 'review') {
                    dependencies.switchToSrs();
                    await dependencies.startSession();
                }
                else if (actionRecommendation.action === 'reinforce') {
                    for (const wordId of actionRecommendation.wordIds)
                        await dependencies.markForReview(wordId);
                    await dependencies.updateSrsView();
                    dependencies.switchToSrs();
                    await dependencies.startSession(actionRecommendation.wordIds);
                }
                else if (actionRecommendation.action === 'assessment') {
                    dependencies.startUnitAssessment(actionRecommendation.unitId);
                }
                else if (actionRecommendation.action === 'writing') {
                    dependencies.openWriting();
                }
                else if (actionRecommendation.action === 'lesson') {
                    dependencies.startUnitById(actionRecommendation.unitId, actionRecommendation.lessonIndex);
                }
            }
        });
    }
    root.AdaptiveRecommendationActions = Object.freeze({ render });
})(window);
