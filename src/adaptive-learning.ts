(function (root: Window) {
    'use strict';



    const srsAggregation = root.SrsAggregationUtils;
    if (!srsAggregation) throw new Error('SrsAggregationUtils must load before AdaptiveLearning.');

    const skillUtils = root.AdaptiveSkillUtils;
    if (!skillUtils) throw new Error('AdaptiveSkillUtils must load before AdaptiveLearning.');
    const skillStatsForLanguage = skillUtils.skillStatsForLanguage;
    const weakestSkill = skillUtils.weakestSkill;
    const selectSkillLesson = skillUtils.selectSkillLesson;

    const recommendationPolicy = root.AdaptiveRecommendationPolicy;
    if (!recommendationPolicy) throw new Error('AdaptiveRecommendationPolicy must load before AdaptiveLearning.');


    (root as Window & { AdaptiveLearning?: unknown }).AdaptiveLearning = Object.freeze({ recommend: recommendationPolicy.recommend, weakestSkill, selectSkillLesson, normalizeSrsCount: srsAggregation.normalizeSrsCount, earliestValidTimestamp: srsAggregation.earliestValidTimestamp, updateLatestSrsQuality: srsAggregation.updateLatestSrsQuality, skillStatsForLanguage });
})(typeof window !== 'undefined' ? window : globalThis as unknown as Window);
