interface GuardiSrsDashboardRecord {
    key: string;
    val?: GuardiSrsDashboardRecordValue | null;
}
interface GuardiSrsDashboardRecordValue {
    attempts?: unknown;
    correct?: unknown;
    incorrect?: unknown;
    repetition?: unknown;
    savedForReview?: unknown;
    lastReviewed?: unknown;
    interval?: unknown;
    efactor?: unknown;
    nextReview?: unknown;
    lastQuality?: unknown;
}
interface GuardiSrsWordAggregate {
    attempts: number;
    correct: number;
    incorrect: number;
    repetition: number;
    savedForReview: boolean;
    lastQuality: number | null;
    lastQualityReviewedAt: number | null;
    lastReviewed?: number | null;
    seenStates: Set<string>;
}
interface GuardiSrsDashboardAggregationApi {
    aggregateSrsRecords(
        records: readonly unknown[],
        validWordIds: ReadonlySet<string>,
        vocabularyById: ReadonlyMap<string, { text?: unknown } | null | undefined>
    ): Map<string, GuardiSrsWordAggregate>;
}
type SrsDashboardAggregationRoot = typeof globalThis & {
    SrsAggregationUtils: Readonly<GuardiSrsAggregationUtilsApi>;
    SrsDashboardAggregation?: Readonly<GuardiSrsDashboardAggregationApi>;
};
(function (root: SrsDashboardAggregationRoot) {
    'use strict';
    function aggregateSrsRecords(
        records: readonly unknown[],
        validWordIds: ReadonlySet<string>,
        vocabularyById: ReadonlyMap<string, { text?: unknown } | null | undefined>
    ): Map<string, GuardiSrsWordAggregate> {
        const result = new Map<string, GuardiSrsWordAggregate>();
        for (const candidate of records) {
            if (!candidate || typeof candidate !== 'object') continue;
            const item = candidate as GuardiSrsDashboardRecord;
            if (!item.val || !validWordIds.has(item.key)) continue;
            const word = vocabularyById.get(item.key);
            const key = String(word && word.text || '').trim().toLocaleLowerCase();
            if (!key) continue;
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
                    seenStates: new Set<string>()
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
            if (aggregate.seenStates.has(signature)) continue;
            aggregate.seenStates.add(signature);
            const attempts = root.SrsAggregationUtils.normalizeSrsCount(value.attempts);
            aggregate.attempts += attempts;
            aggregate.correct += Math.min(root.SrsAggregationUtils.normalizeSrsCount(value.correct), attempts);
            aggregate.incorrect += Math.min(root.SrsAggregationUtils.normalizeSrsCount(value.incorrect), attempts);
            aggregate.repetition = Math.max(aggregate.repetition, root.SrsAggregationUtils.normalizeSrsCount(value.repetition));
            aggregate.lastReviewed = root.SrsAggregationUtils.earliestValidTimestamp(aggregate.lastReviewed, value.lastReviewed);
            root.SrsAggregationUtils.updateLatestSrsQuality(
                aggregate as unknown as GuardiSrsQualityAggregate,
                value as GuardiSrsQualityRecord
            );
        }
        return result;
    }
    root.SrsDashboardAggregation = Object.freeze({ aggregateSrsRecords });
})(window as SrsDashboardAggregationRoot);
