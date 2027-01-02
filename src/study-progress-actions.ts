type StudyProgressAppState = {
    xp: number;
    studyActivity: any;
};
type StudyProgressDependencies = {
    now(): Date;
    getActivityApi(): any;
    getHistoryApi(): any | null;
    getActivityActions(): any;
    getDashboardCoordinator(): any;
    getSkillModel(): any;
    getDashboardView(): any | null;
    persist(key: string, value: unknown): Promise<unknown>;
    updateUI(): void;
    applyTopbarChipLabels(): void;
    renderHistoryView?: (history: any | null) => void;
    logError(message: string, error: unknown): void;
};
type StudyProgressActionsApi = Readonly<{
    addXp(app: StudyProgressAppState, amount: number, dependencies: StudyProgressDependencies): void;
    recordStudyActivity(app: StudyProgressAppState, kind: 'points' | 'lesson' | 'review', amount: number, dependencies: StudyProgressDependencies): Promise<unknown>;
    recordSkillActivity(app: StudyProgressAppState, skill: any, isCorrect: boolean, dependencies: StudyProgressDependencies): Promise<unknown>;
    recordSkillSession(app: StudyProgressAppState, skill: 'writing' | 'conversation', dependencies: StudyProgressDependencies): Promise<unknown>;
    setDailyGoal(app: StudyProgressAppState, goal: unknown, dependencies: StudyProgressDependencies): void;
    renderStudyHistory(dependencies: StudyProgressDependencies): void;
    updateStudyDashboard(app: StudyProgressAppState, dependencies: StudyProgressDependencies): void;
}>;
type StudyProgressActionsRoot = typeof globalThis & { StudyProgressActions?: StudyProgressActionsApi };

(function (root: StudyProgressActionsRoot): void {
    'use strict';

    function recordStudyActivity(app: StudyProgressAppState, kind: 'points' | 'lesson' | 'review', amount: number, dependencies: StudyProgressDependencies): Promise<unknown> {
        app.studyActivity = dependencies.getActivityActions().record(
            app.studyActivity, kind, amount, dependencies.now(), dependencies.getActivityApi(), dependencies.getHistoryApi()
        );
        updateStudyDashboard(app, dependencies);
        return dependencies.persist('studyActivity', app.studyActivity);
    }

    function recordSkillActivity(app: StudyProgressAppState, skill: any, isCorrect: boolean, dependencies: StudyProgressDependencies): Promise<unknown> {
        const activityApi = dependencies.getActivityApi();
        if (!activityApi) return Promise.resolve();
        app.studyActivity = dependencies.getActivityActions().recordSkill(
            app.studyActivity, skill, isCorrect, dependencies.now(), activityApi, dependencies.getHistoryApi()
        );
        updateStudyDashboard(app, dependencies);
        return dependencies.persist('studyActivity', app.studyActivity);
    }

    function recordSkillSession(app: StudyProgressAppState, skill: 'writing' | 'conversation', dependencies: StudyProgressDependencies): Promise<unknown> {
        const activityApi = dependencies.getActivityApi();
        if (!activityApi) return Promise.resolve();
        app.studyActivity = dependencies.getActivityActions().recordSession(
            app.studyActivity, skill, dependencies.now(), activityApi, dependencies.getHistoryApi()
        );
        updateStudyDashboard(app, dependencies);
        return dependencies.persist('studyActivity', app.studyActivity);
    }

    function addXp(app: StudyProgressAppState, amount: number, dependencies: StudyProgressDependencies): void {
        app.xp += amount;
        dependencies.persist('userXp', app.xp).catch(error => dependencies.logError('No se pudo guardar la experiencia:', error));
        recordStudyActivity(app, 'points', amount, dependencies).catch(error => dependencies.logError('No se pudo guardar la actividad diaria:', error));
        dependencies.updateUI();
    }

    function setDailyGoal(app: StudyProgressAppState, goal: unknown, dependencies: StudyProgressDependencies): void {
        try {
            app.studyActivity = dependencies.getActivityActions().setGoal(
                app.studyActivity, Number(goal), dependencies.now(), dependencies.getActivityApi()
            );
            updateStudyDashboard(app, dependencies);
            dependencies.persist('studyActivity', app.studyActivity).catch(error => dependencies.logError('No se pudo guardar el objetivo diario:', error));
        } catch (error) {
            dependencies.logError('Objetivo diario no válido:', error);
            updateStudyDashboard(app, dependencies);
        }
    }

    function renderStudyHistory(dependencies: StudyProgressDependencies): void {
        if (typeof dependencies.renderHistoryView !== 'function') return;
        dependencies.renderHistoryView(dependencies.getHistoryApi());
    }

    function updateStudyDashboard(app: StudyProgressAppState, dependencies: StudyProgressDependencies): void {
        const activityApi = dependencies.getActivityApi();
        if (!activityApi || !app.studyActivity) return;
        app.studyActivity = dependencies.getDashboardCoordinator().render(app.studyActivity, dependencies.now(), {
            activityApi,
            skillModel: dependencies.getSkillModel(),
            dashboardView: dependencies.getDashboardView(),
            renderHistory: () => renderStudyHistory(dependencies),
            applyTopbarChipLabels: dependencies.applyTopbarChipLabels
        });
    }

    root.StudyProgressActions = Object.freeze({
        addXp, recordStudyActivity, recordSkillActivity, recordSkillSession,
        setDailyGoal, renderStudyHistory, updateStudyDashboard
    });
})(window as StudyProgressActionsRoot);
