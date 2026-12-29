(function (root) {
    'use strict';
    function rankSrsWordHistory(entries) {
        return entries
            .filter(([, item]) => (item.incorrect > 0 || item.savedForReview) && item.repetition < 4)
            .slice()
            .sort((a, b) => {
            const savedPriority = Number(b[1].savedForReview) - Number(a[1].savedForReview);
            if (savedPriority)
                return savedPriority;
            const errorRateA = a[1].attempts > 0 ? a[1].incorrect / a[1].attempts : 0;
            const errorRateB = b[1].attempts > 0 ? b[1].incorrect / b[1].attempts : 0;
            if (errorRateA !== errorRateB)
                return errorRateB - errorRateA;
            if (a[1].repetition !== b[1].repetition)
                return a[1].repetition - b[1].repetition;
            const reviewedA = Number.isFinite(a[1].lastReviewed) ? a[1].lastReviewed || 0 : 0;
            const reviewedB = Number.isFinite(b[1].lastReviewed) ? b[1].lastReviewed || 0 : 0;
            if (reviewedA !== reviewedB)
                return reviewedA - reviewedB;
            return b[1].incorrect - a[1].incorrect;
        });
    }
    function buildSrsReviewWordLists(entries, vocabulary) {
        const ranked = rankSrsWordHistory(entries);
        const toWord = ([term, history]) => {
            const word = vocabulary.find(entry => String(entry.text || '').trim().toLocaleLowerCase() === term);
            return word ? {
                id: word.id,
                term: word.text || '',
                incorrect: history.incorrect,
                attempts: history.attempts,
                repetition: history.repetition,
                savedForReview: history.savedForReview,
                lastQuality: history.lastQuality
            } : null;
        };
        const weakWords = ranked
            .filter(([, item]) => item.savedForReview || item.incorrect >= 2 &&
            (!Number.isSafeInteger(item.lastQuality) || (item.lastQuality ?? 0) < 3))
            .slice(0, 5).map(toWord).filter((word) => word !== null);
        const isolatedWords = ranked
            .filter(([, item]) => !item.savedForReview && item.incorrect === 1 &&
            (!Number.isSafeInteger(item.lastQuality) || (item.lastQuality ?? 0) < 3))
            .slice(0, 5).map(toWord).filter((word) => word !== null);
        return { weakWords, isolatedWords };
    }
    root.SrsReviewPrioritization = Object.freeze({ rankSrsWordHistory, buildSrsReviewWordLists });
})(window);
