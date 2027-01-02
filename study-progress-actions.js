(function (root) {
    'use strict';
    function persistActivity(app, dependencies) {
        dependencies.updateDashboard();
        return dependencies.persistActivity(app.studyActivity);
    }
    function recordActivity(app, kind, amount, dependencies) {
        app.studyActivity = dependencies.recordActivity(app.studyActivity, kind, amount, new Date());
        return persistActivity(app, dependencies);
    }
    function recordSkill(app, skill, isCorrect, dependencies) {
        if (!dependencies.activityAvailable) return Promise.resolve();
        app.studyActivity = dependencies.recordSkill(app.studyActivity, skill, isCorrect, new Date());
        return persistActivity(app, dependencies);
    }
    function recordSession(app, skill, dependencies) {
        if (!dependencies.activityAvailable) return Promise.resolve();
        app.studyActivity = dependencies.recordSession(app.studyActivity, skill, new Date());
        return persistActivity(app, dependencies);
    }
    function addXp(app, amount, dependencies) {
        app.xp += amount;
        dependencies.persistXp(app.xp).catch(dependencies.onXpSaveError);
        recordActivity(app, 'points', amount, dependencies).catch(dependencies.onActivitySaveError);
        dependencies.updateUI();
    }
    function setGoal(app, goal, dependencies) {
        try {
            app.studyActivity = dependencies.setGoal(app.studyActivity, Number(goal), new Date());
            dependencies.updateDashboard();
            dependencies.persistActivity(app.studyActivity).catch(dependencies.onGoalSaveError);
        } catch (error) {
            dependencies.onGoalError(error);
            dependencies.updateDashboard();
        }
    }
    root.StudyProgressActions = Object.freeze({ addXp: addXp, recordActivity: recordActivity, recordSkill: recordSkill, recordSession: recordSession, setGoal: setGoal });
})(window);
