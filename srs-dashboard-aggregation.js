(function (root) {
    'use strict';
    function aggregateSrsRecords(records, validWordIds, vocabularyById) {
        const result = new Map();
        for (const candidate of records) {
            if (!candidate || typeof candidate !== 'object')
                continue;
            const item = candidate;
            if (!item.val || !validWordIds.has(item.key))
                continue;
            const word = vocabularyById.get(item.key);
            const key = String(word && word.text || '').trim().toLocaleLowerCase();
            if (!key)
                continue;
            let aggregate = result.get(key);
            if (!aggregate) {
                aggregate = {
                    attempts: 0,
                    correct: 0,
                    incorrect: 0,
                    repetition: 0,
                    savedForReview: false,
                    lastQuality: null,
                    lastQualityReviewedAt: null,
                    seenStates: new Set()
                };
                result.set(key, aggregate);
            }
            const value = item.val;
            aggregate.savedForReview = aggregate.savedForReview || value.savedForReview === true;
            const signature = JSON.stringify([
                value.attempts || 0, value.correct || 0, value.incorrect || 0,
                value.lastReviewed ?? null, value.interval || 0, value.repetition || 0,
                value.efactor ?? 2.5, value.nextReview ?? null, value.lastQuality ?? null
            ]);
            if (aggregate.seenStates.has(signature))
                continue;
            aggregate.seenStates.add(signature);
            const attempts = root.SrsAggregationUtils.normalizeSrsCount(value.attempts);
            aggregate.attempts += attempts;
            aggregate.correct += Math.min(root.SrsAggregationUtils.normalizeSrsCount(value.correct), attempts);
            aggregate.incorrect += Math.min(root.SrsAggregationUtils.normalizeSrsCount(value.incorrect), attempts);
            aggregate.repetition = Math.max(aggregate.repetition, root.SrsAggregationUtils.normalizeSrsCount(value.repetition));
            aggregate.lastReviewed = root.SrsAggregationUtils.earliestValidTimestamp(aggregate.lastReviewed, value.lastReviewed);
            root.SrsAggregationUtils.updateLatestSrsQuality(
                aggregate,
                value
            );
        }
        return result;
    }
    root.SrsDashboardAggregation = Object.freeze({ aggregateSrsRecords });
})(window);
