interface GuardiSrsDashboardSummaryInput {
    readonly attempts: number;
    readonly correct: number;
    readonly incorrect: number;
    readonly repetition: number;
    readonly savedForReview: boolean;
}
interface GuardiSrsDashboardSummary {
    readonly totalVocab: number;
    readonly trackedVocab: number;
    readonly mastered: number;
    readonly masteredPercent: number;
    readonly attempts: number;
    readonly correct: number;
    readonly accuracyLabel: string;
    readonly needsPractice: number;
    readonly savedForReview: number;
}
interface GuardiSrsDashboardSummaryApi {
    buildSummary(records: readonly GuardiSrsDashboardSummaryInput[], totalVocabulary: number): GuardiSrsDashboardSummary;
}
type SrsDashboardSummaryRoot = typeof globalThis & {
    SrsDashboardSummary?: Readonly<GuardiSrsDashboardSummaryApi>;
};
(function (root: SrsDashboardSummaryRoot) {
    'use strict';
    function buildSummary(
        records: readonly GuardiSrsDashboardSummaryInput[],
        totalVocabulary: number
    ): GuardiSrsDashboardSummary {
        const attempts = records.reduce((sum, item) => sum + item.attempts, 0);
        const correct = records.reduce((sum, item) => sum + item.correct, 0);
        const mastered = records.filter(item => item.repetition > 3).length;
        const totalVocab = Number.isSafeInteger(totalVocabulary) && totalVocabulary > 0 ? totalVocabulary : 0;
        const masteredPercent = totalVocab ? Math.round(mastered / totalVocab * 100) : 0;
        return {
            totalVocab,
            trackedVocab: records.length,
            mastered,
            masteredPercent,
            attempts,
            correct,
            accuracyLabel: attempts ? Math.round(correct / attempts * 100) + '%' : '—',
            needsPractice: records.filter(item => item.incorrect > 0 && item.repetition < 4).length,
            savedForReview: records.filter(item => item.savedForReview).length
        };
    }
    root.SrsDashboardSummary = Object.freeze({ buildSummary });
})(window as SrsDashboardSummaryRoot);
