type AdaptiveRecommendationPolicyApi = Readonly<{ buildCards(input: any): any[] }>;
type AdaptiveRecommendationViewApi = Readonly<{ render(input: { cards: any[]; onAction: (action: string, recommendation: any) => Promise<void> }): void }>;
type AdaptiveRecommendationDependencies = Readonly<{
    getPolicy(): AdaptiveRecommendationPolicyApi | null;
    getView(): AdaptiveRecommendationViewApi | null;
    switchToSrs(): void;
    startSession(wordIds?: readonly string[]): Promise<unknown>;
    markForReview(wordId: string): Promise<unknown>;
    updateSrsView(): Promise<unknown> | void;
    startUnitAssessment(unitId: string): void;
    openWriting(): void;
    startUnitById(unitId: string, lessonIndex: number): void;
}>;
type AdaptiveRecommendationActionsApi = Readonly<{ render(input: any, dependencies: AdaptiveRecommendationDependencies): void }>;
type AdaptiveRecommendationActionsRoot = Window & typeof globalThis & { AdaptiveRecommendationActions?: AdaptiveRecommendationActionsApi };

(function (root: AdaptiveRecommendationActionsRoot): void {
    'use strict';
    function render(input: any, dependencies: AdaptiveRecommendationDependencies): void {
        const policy = dependencies.getPolicy();
        const view = dependencies.getView();
        if (!policy || !view) return;
        view.render({
            cards: policy.buildCards(input),
            onAction: async (action, actionRecommendation) => {
                if (action === 'review') {
                    dependencies.switchToSrs();
                    await dependencies.startSession();
                } else if (actionRecommendation.action === 'reinforce') {
                    for (const wordId of actionRecommendation.wordIds) await dependencies.markForReview(wordId);
                    await dependencies.updateSrsView();
                    dependencies.switchToSrs();
                    await dependencies.startSession(actionRecommendation.wordIds);
                } else if (actionRecommendation.action === 'assessment') {
                    dependencies.startUnitAssessment(actionRecommendation.unitId);
                } else if (actionRecommendation.action === 'writing') {
                    dependencies.openWriting();
                } else if (actionRecommendation.action === 'lesson') {
                    dependencies.startUnitById(actionRecommendation.unitId, actionRecommendation.lessonIndex);
                }
            }
        });
    }
    root.AdaptiveRecommendationActions = Object.freeze({ render });
})(window as AdaptiveRecommendationActionsRoot);
