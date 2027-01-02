(function (root) {
    'use strict';
    function recordStudyActivity(app, kind, amount, dependencies) {
        app.studyActivity = dependencies.getActivityActions().record(
            app.studyActivity, kind, amount, dependencies.now(), dependencies.getActivityApi(), dependencies.getHistoryApi()
        );
        updateStudyDashboard(app, dependencies);
        return dependencies.persist('studyActivity', app.studyActivity);
    }
    function recordSkillActivity(app, skill, isCorrect, dependencies) {
        var activityApi = dependencies.getActivityApi();
        if (!activityApi) return Promise.resolve();
        app.studyActivity = dependencies.getActivityActions().recordSkill(
            app.studyActivity, skill, isCorrect, dependencies.now(), activityApi, dependencies.getHistoryApi()
        );
        updateStudyDashboard(app, dependencies);
        return dependencies.persist('studyActivity', app.studyActivity);
    }
    function recordSkillSession(app, skill, dependencies) {
        var activityApi = dependencies.getActivityApi();
        if (!activityApi) return Promise.resolve();
        app.studyActivity = dependencies.getActivityActions().recordSession(
            app.studyActivity, skill, dependencies.now(), activityApi, dependencies.getHistoryApi()
        );
        updateStudyDashboard(app, dependencies);
        return dependencies.persist('studyActivity', app.studyActivity);
    }
    function addXp(app, amount, dependencies) {
        app.xp += amount;
        dependencies.persist('userXp', app.xp).catch(function (error) { dependencies.logError('No se pudo guardar la experiencia:', error); });
        recordStudyActivity(app, 'points', amount, dependencies).catch(function (error) { dependencies.logError('No se pudo guardar la actividad diaria:', error); });
        dependencies.updateUI();
    }
    function setDailyGoal(app, goal, dependencies) {
        try {
            app.studyActivity = dependencies.getActivityActions().setGoal(app.studyActivity, Number(goal), dependencies.now(), dependencies.getActivityApi());
            updateStudyDashboard(app, dependencies);
            dependencies.persist('studyActivity', app.studyActivity).catch(function (error) { dependencies.logError('No se pudo guardar el objetivo diario:', error); });
        } catch (error) {
            dependencies.logError('Objetivo diario no válido:', error);
            updateStudyDashboard(app, dependencies);
        }
    }
    function renderStudyHistory(dependencies) {
        if (typeof dependencies.renderHistoryView !== 'function') return;
        dependencies.renderHistoryView(dependencies.getHistoryApi());
    }
    function updateStudyDashboard(app, dependencies) {
        var activityApi = dependencies.getActivityApi();
        if (!activityApi || !app.studyActivity) return;
        app.studyActivity = dependencies.getDashboardCoordinator().render(app.studyActivity, dependencies.now(), {
            activityApi: activityApi,
            skillModel: dependencies.getSkillModel(),
            dashboardView: dependencies.getDashboardView(),
            renderHistory: function () { renderStudyHistory(dependencies); },
            applyTopbarChipLabels: dependencies.applyTopbarChipLabels
        });
    }
    root.StudyProgressActions = Object.freeze({
        addXp: addXp, recordStudyActivity: recordStudyActivity, recordSkillActivity: recordSkillActivity,
        recordSkillSession: recordSkillSession, setDailyGoal: setDailyGoal,
        renderStudyHistory: renderStudyHistory, updateStudyDashboard: updateStudyDashboard
    });
})(window);
