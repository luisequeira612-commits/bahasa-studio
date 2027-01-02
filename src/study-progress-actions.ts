interface GuardiStudyProgressAppState {
    xp: number;
    studyActivity: GuardiStudyActivity;
}
interface GuardiStudyProgressDependencies {
    activityAvailable: boolean;
    recordActivity(activity: GuardiStudyActivity, kind: 'points' | 'lesson' | 'review', amount: number, now: Date): GuardiStudyActivity;
    recordSkill(activity: GuardiStudyActivity, skill: GuardiStudySkillKey, isCorrect: boolean, now: Date): GuardiStudyActivity;
    recordSession(activity: GuardiStudyActivity, skill: 'writing' | 'conversation', now: Date): GuardiStudyActivity;
    setGoal(activity: GuardiStudyActivity, goal: number, now: Date): GuardiStudyActivity;
    persistXp(xp: number): Promise<unknown>;
    persistActivity(activity: GuardiStudyActivity): Promise<unknown>;
    updateDashboard(): void;
    updateUI(): void;
    onXpSaveError(error: unknown): void;
    onActivitySaveError(error: unknown): void;
    onGoalSaveError(error: unknown): void;
    onGoalError(error: unknown): void;
}
type GuardiStudyProgressActionsApi = Readonly<{
    addXp(app: GuardiStudyProgressAppState, amount: number, dependencies: GuardiStudyProgressDependencies): void;
    recordActivity(app: GuardiStudyProgressAppState, kind: 'points' | 'lesson' | 'review', amount: number, dependencies: GuardiStudyProgressDependencies): Promise<unknown>;
    recordSkill(app: GuardiStudyProgressAppState, skill: GuardiStudySkillKey, isCorrect: boolean, dependencies: GuardiStudyProgressDependencies): Promise<unknown>;
    recordSession(app: GuardiStudyProgressAppState, skill: 'writing' | 'conversation', dependencies: GuardiStudyProgressDependencies): Promise<unknown>;
    setGoal(app: GuardiStudyProgressAppState, goal: unknown, dependencies: GuardiStudyProgressDependencies): void;
}>;
type GuardiStudyProgressActionsRoot = typeof globalThis & { StudyProgressActions?: GuardiStudyProgressActionsApi };

(function (root: GuardiStudyProgressActionsRoot): void {
    'use strict';

    function persistActivity(app: GuardiStudyProgressAppState, dependencies: GuardiStudyProgressDependencies): Promise<unknown> {
        dependencies.updateDashboard();
        return dependencies.persistActivity(app.studyActivity);
    }

    function recordActivity(
        app: GuardiStudyProgressAppState,
        kind: 'points' | 'lesson' | 'review',
        amount: number,
        dependencies: GuardiStudyProgressDependencies
    ): Promise<unknown> {
        app.studyActivity = dependencies.recordActivity(app.studyActivity, kind, amount, new Date());
        return persistActivity(app, dependencies);
    }

    function recordSkill(
        app: GuardiStudyProgressAppState,
        skill: GuardiStudySkillKey,
        isCorrect: boolean,
        dependencies: GuardiStudyProgressDependencies
    ): Promise<unknown> {
        if (!dependencies.activityAvailable) return Promise.resolve();
        app.studyActivity = dependencies.recordSkill(app.studyActivity, skill, isCorrect, new Date());
        return persistActivity(app, dependencies);
    }

    function recordSession(
        app: GuardiStudyProgressAppState,
        skill: 'writing' | 'conversation',
        dependencies: GuardiStudyProgressDependencies
    ): Promise<unknown> {
        if (!dependencies.activityAvailable) return Promise.resolve();
        app.studyActivity = dependencies.recordSession(app.studyActivity, skill, new Date());
        return persistActivity(app, dependencies);
    }

    function addXp(app: GuardiStudyProgressAppState, amount: number, dependencies: GuardiStudyProgressDependencies): void {
        app.xp += amount;
        void dependencies.persistXp(app.xp).catch(dependencies.onXpSaveError);
        void recordActivity(app, 'points', amount, dependencies).catch(dependencies.onActivitySaveError);
        dependencies.updateUI();
    }

    function setGoal(app: GuardiStudyProgressAppState, goal: unknown, dependencies: GuardiStudyProgressDependencies): void {
        try {
            app.studyActivity = dependencies.setGoal(app.studyActivity, Number(goal), new Date());
            dependencies.updateDashboard();
            void dependencies.persistActivity(app.studyActivity).catch(dependencies.onGoalSaveError);
        } catch (error) {
            dependencies.onGoalError(error);
            dependencies.updateDashboard();
        }
    }

    root.StudyProgressActions = Object.freeze({ addXp, recordActivity, recordSkill, recordSession, setGoal });
})(window as GuardiStudyProgressActionsRoot);
