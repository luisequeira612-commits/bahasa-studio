(function (root) {
    'use strict';
    function record(activity, kind, amount, now, activityApi, historyApi) {
        const next = activityApi.record(activity, kind, amount, now);
        if (historyApi)
            historyApi.record(kind, amount, now);
        return next;
    }
    function recordSkill(activity, skill, isCorrect, now, activityApi, historyApi) {
        const next = activityApi.recordSkill(activity, skill, isCorrect, now);
        if (historyApi)
            historyApi.recordSkill(skill, isCorrect, now);
        return next;
    }
    function recordSession(activity, skill, now, activityApi, historyApi) {
        const next = activityApi.recordSkillSession(activity, skill, now);
        if (historyApi)
            historyApi.recordSession(skill, now);
        return next;
    }
    function setGoal(activity, goal, now, activityApi) {
        return activityApi.setGoal(activity, goal, now);
    }
    root.StudyActivityActions = Object.freeze({ record, recordSkill, recordSession, setGoal });
})(window);
