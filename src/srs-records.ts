(function (global: Window) {
    'use strict';
    interface SrsRecord {
        attempts?: number; correct?: number; incorrect?: number; lastReviewed?: number;
        interval?: number; repetition?: number; efactor?: number; nextReview?: number | null;
        savedForReview?: boolean; markedAt?: number | null; lastQuality?: number | null; wordId?: string;
    }
    type MergedSrsRecord = SrsRecord & { wordId: string };
    function merge(records: unknown, wordId: string): MergedSrsRecord | null {
        if (!Array.isArray(records) || records.length === 0) return null;
        const validRecords = records.filter((item): item is SrsRecord =>
            !!item && typeof item === 'object' && !Array.isArray(item));
        if (validRecords.length === 0) return null;
        const unique = new Map<string, SrsRecord>();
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
            const bestAt = Number.isSafeInteger(best.markedAt) && (best.markedAt as number) >= 0
                ? best.markedAt as number : (best.lastReviewed || 0);
            const itemAt = Number.isSafeInteger(item.markedAt) && (item.markedAt as number) >= 0
                ? item.markedAt as number : (item.lastReviewed || 0);
            return itemAt > bestAt ? item : best;
        }, histories[0]);
        return {
            ...latest, wordId,
            savedForReview: latestStatus.savedForReview === true,
            lastQuality: latestStatus.lastQuality ?? latest.lastQuality,
            attempts: histories.reduce((sum, item) => sum + (item.attempts || 0), 0),
            correct: histories.reduce((sum, item) => sum + (item.correct || 0), 0),
            incorrect: histories.reduce((sum, item) => sum + (item.incorrect || 0), 0)
        };
    }
    global.SRSRecords = Object.freeze({ merge });
})(window);
