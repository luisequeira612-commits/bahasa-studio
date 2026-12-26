(function (root) {
    'use strict';

    /** @param {unknown} value @returns {number} */
    function normalizeSrsCount(value) {
        return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0 ? value : 0;
    }

    /** @param {GuardiSrsQualityAggregate | null | undefined} aggregate @param {GuardiSrsQualityRecord | null | undefined} record @returns {GuardiSrsQualityAggregate | null | undefined} */
    function updateLatestSrsQuality(aggregate, record) {
        if (!aggregate || typeof aggregate !== 'object' || Array.isArray(aggregate) ||
            !record || typeof record !== 'object' || Array.isArray(record)) return aggregate;
        const reviewedAt = typeof record.lastReviewed === 'number' && Number.isSafeInteger(record.lastReviewed) && record.lastReviewed >= 0
            ? record.lastReviewed
            : null;
        if (reviewedAt === null) return aggregate;
        const currentReviewedAt = typeof aggregate.lastQualityReviewedAt === 'number' &&
            Number.isSafeInteger(aggregate.lastQualityReviewedAt) && aggregate.lastQualityReviewedAt >= 0
            ? aggregate.lastQualityReviewedAt : null;
        if (currentReviewedAt === null || reviewedAt >= currentReviewedAt) {
            aggregate.lastQuality = typeof record.lastQuality === 'number' && Number.isSafeInteger(record.lastQuality) &&
                record.lastQuality >= 0 && record.lastQuality <= 5 ? record.lastQuality : null;
            aggregate.lastQualityReviewedAt = reviewedAt;
        }
        return aggregate;
    }

    /** @param {unknown} current @param {unknown} candidate @returns {number | null} */
    function earliestValidTimestamp(current, candidate) {
        const validCurrent = typeof current === 'number' && Number.isSafeInteger(current) && current >= 0 ? current : null;
        const validCandidate = typeof candidate === 'number' && Number.isSafeInteger(candidate) && candidate >= 0 ? candidate : null;
        if (validCurrent === null) return validCandidate;
        if (validCandidate === null) return validCurrent;
        return Math.min(validCurrent, validCandidate);
    }

    root.SrsAggregationUtils = Object.freeze({
        normalizeSrsCount,
        updateLatestSrsQuality,
        earliestValidTimestamp
    });
})(typeof window !== 'undefined' ? window : globalThis);
