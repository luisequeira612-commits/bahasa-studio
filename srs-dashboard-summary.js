(function (root) {
    'use strict';
    function buildSummary(records, totalVocabulary) {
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
})(window);
