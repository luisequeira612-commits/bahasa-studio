(function (global) {
    'use strict';
    /**
     * @typedef {object} SrsRecord
     * @property {number} [attempts]
     * @property {number} [correct]
     * @property {number} [incorrect]
     * @property {number} [lastReviewed]
     * @property {number} [interval]
     * @property {number} [repetition]
     * @property {number} [efactor]
     * @property {number | null} [nextReview]
     * @property {boolean} [savedForReview]
     * @property {number | null} [markedAt]
     * @property {number | null} [lastQuality]
     * @property {string} [wordId]
     * @property {unknown} [key: string]
     */
    // Mirrored snapshots count once; distinct legacy histories add their counters.
    /** @param {unknown} records @param {string} wordId @returns {(SrsRecord & { wordId: string }) | null} */
    function merge(records, wordId) {
        if (!Array.isArray(records) || records.length === 0) return null;
        /** @type {SrsRecord[]} */
        const validRecords = records.filter(item => item && typeof item === 'object' && !Array.isArray(item));
        if (validRecords.length === 0) return null;
        const unique = new Map();
        for (const item of validRecords) {
            const signature = JSON.stringify([
                item.attempts || 0, item.correct || 0, item.incorrect || 0,
                item.lastReviewed ?? null, item.interval || 0, item.repetition || 0,
                item.efactor ?? 2.5, item.nextReview ?? null,
                item.savedForReview === true, item.markedAt ?? null, item.lastQuality ?? null
            ]);
            if (!unique.has(signature)) unique.set(signature, item);
        }
        const histories = [...unique.values()];
        const latest = histories.reduce((best, item) =>
            (item.lastReviewed || 0) > (best.lastReviewed || 0) ? item : best, histories[0]);
        const latestStatus = histories.reduce((best, item) => {
            const bestAt = Number.isSafeInteger(best.markedAt) && best.markedAt >= 0
                ? best.markedAt : (best.lastReviewed || 0);
            const itemAt = Number.isSafeInteger(item.markedAt) && item.markedAt >= 0
                ? item.markedAt : (item.lastReviewed || 0);
            return itemAt > bestAt ? item : best;
        }, histories[0]);
        return {
            ...latest,
            wordId,
            savedForReview: latestStatus.savedForReview === true,
            lastQuality: latestStatus.lastQuality ?? latest.lastQuality,
            attempts: histories.reduce((sum, item) => sum + (item.attempts || 0), 0),
            correct: histories.reduce((sum, item) => sum + (item.correct || 0), 0),
            incorrect: histories.reduce((sum, item) => sum + (item.incorrect || 0), 0)
        };
    }
    global.SRSRecords = Object.freeze({ merge });
})(window);
