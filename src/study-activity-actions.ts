type StudyActivityActionsHistoryApi = Pick<GuardiStudyHistoryApi, 'record' | 'recordSkill' | 'recordSession'>;
type StudyActivityActionsApi = Readonly<{
    record(activity: GuardiStudyActivity, kind: 'points' | 'lesson' | 'review', amount: number, now: Date, activityApi: GuardiStudyActivityApi, historyApi?: StudyActivityActionsHistoryApi | null): GuardiStudyActivity;
    recordSkill(activity: GuardiStudyActivity, skill: GuardiStudySkillKey, isCorrect: boolean, now: Date, activityApi: GuardiStudyActivityApi, historyApi?: StudyActivityActionsHistoryApi | null): GuardiStudyActivity;
    recordSession(activity: GuardiStudyActivity, skill: 'writing' | 'conversation', now: Date, activityApi: GuardiStudyActivityApi, historyApi?: StudyActivityActionsHistoryApi | null): GuardiStudyActivity;
    setGoal(activity: GuardiStudyActivity, goal: number, now: Date, activityApi: GuardiStudyActivityApi): GuardiStudyActivity;
}>;
type StudyActivityActionsRoot = typeof globalThis & { StudyActivityActions?: StudyActivityActionsApi };

(function (root: StudyActivityActionsRoot) {
    'use strict';

    function record(activity: GuardiStudyActivity, kind: 'points' | 'lesson' | 'review', amount: number, now: Date, activityApi: GuardiStudyActivityApi, historyApi?: StudyActivityActionsHistoryApi | null): GuardiStudyActivity {
        const next = activityApi.record(activity, kind, amount, now);
        if (historyApi) historyApi.record(kind, amount, now);
        return next;
    }

    function recordSkill(activity: GuardiStudyActivity, skill: GuardiStudySkillKey, isCorrect: boolean, now: Date, activityApi: GuardiStudyActivityApi, historyApi?: StudyActivityActionsHistoryApi | null): GuardiStudyActivity {
        const next = activityApi.recordSkill(activity, skill, isCorrect, now);
        if (historyApi) historyApi.recordSkill(skill, isCorrect, now);
        return next;
    }

    function recordSession(activity: GuardiStudyActivity, skill: 'writing' | 'conversation', now: Date, activityApi: GuardiStudyActivityApi, historyApi?: StudyActivityActionsHistoryApi | null): GuardiStudyActivity {
        const next = activityApi.recordSkillSession(activity, skill, now);
        if (historyApi) historyApi.recordSession(skill, now);
        return next;
    }

    function setGoal(activity: GuardiStudyActivity, goal: number, now: Date, activityApi: GuardiStudyActivityApi): GuardiStudyActivity {
        return activityApi.setGoal(activity, goal, now);
    }

    root.StudyActivityActions = Object.freeze({ record, recordSkill, recordSession, setGoal });
})(window as StudyActivityActionsRoot);
