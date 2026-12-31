type StudyDashboardCoordinatorDependencies = Readonly<{
    activityApi: Pick<GuardiStudyActivityApi, 'normalize' | 'currentStreak'>;
    skillModel: StudyDashboardModelApi;
    dashboardView?: GuardiStudyDashboardViewApi | null;
    renderHistory(): void;
    applyTopbarChipLabels(): void;
}>;
type StudyDashboardCoordinatorApi = Readonly<{
    render(activity: GuardiStudyActivity, now: Date, dependencies: StudyDashboardCoordinatorDependencies): GuardiStudyActivity;
}>;
type StudyDashboardCoordinatorRoot = typeof globalThis & {
    StudyDashboardCoordinator?: StudyDashboardCoordinatorApi;
};

(function (root: StudyDashboardCoordinatorRoot) {
    'use strict';

    function render(
        activity: GuardiStudyActivity,
        now: Date,
        dependencies: StudyDashboardCoordinatorDependencies
    ): GuardiStudyActivity {
        const normalized = dependencies.activityApi.normalize(activity, now);
        dependencies.renderHistory();

        const streak = dependencies.activityApi.currentStreak(normalized, now);
        const goal = normalized.dailyGoal;
        const earned = normalized.todayXp;
        const percent = goal > 0 ? Math.min(100, Math.round(earned / goal * 100)) : 0;
        const skillLabels = dependencies.skillModel.buildSkillLabels(normalized.skillStats);

        if (dependencies.dashboardView) {
            dependencies.dashboardView.render({
                streakLabel: streak + (streak === 1 ? ' día' : ' días'),
                recordLabel: 'Récord: ' + normalized.longestStreak +
                    (normalized.longestStreak === 1 ? ' día' : ' días'),
                goal,
                earned,
                percent,
                goalStatus: earned >= goal ? '¡Objetivo diario cumplido!' :
                    'Te faltan ' + (goal - earned) + ' XP para alcanzar tu objetivo.',
                lessonsLabel: normalized.todayLessons +
                    (normalized.todayLessons === 1 ? ' lección hoy' : ' lecciones hoy'),
                reviewsLabel: normalized.todayReviews +
                    (normalized.todayReviews === 1 ? ' tarjeta repasada hoy' : ' tarjetas repasadas hoy'),
                skills: skillLabels
            });
        }

        dependencies.applyTopbarChipLabels();
        return normalized;
    }

    root.StudyDashboardCoordinator = Object.freeze({ render });
})(window as StudyDashboardCoordinatorRoot);
