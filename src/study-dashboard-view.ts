(function (root: typeof globalThis & { StudyDashboardView?: Readonly<GuardiStudyDashboardViewApi> }) {
    'use strict';
    function render(model: GuardiStudyDashboardModel = {}): void {
        if (!root.document) return;
        const document = root.document;
        const setText = (id: string, value: string): void => {
            const node = document.getElementById(id);
            if (node) node.textContent = value;
        };
        const streak = document.getElementById('studyStreakText');
        if (streak) {
            streak.dataset.fullLabel = model.streakLabel || '';
            streak.textContent = model.streakLabel || '';
        }
        setText('studyLongestStreakText', model.recordLabel || '');
        const goalSelect = document.getElementById('dailyXpGoal') as HTMLSelectElement | null;
        if (goalSelect && goalSelect.value !== String(model.goal)) goalSelect.value = String(model.goal);
        const xpText = document.getElementById('studyDailyXpText');
        const xpLabel = (model.earned as number) >= (model.goal as number)
            ? 'Meta: ' + model.earned + ' XP hoy'
            : 'Meta: ' + model.earned + '/' + model.goal + ' XP';
        if (xpText) {
            xpText.dataset.fullLabel = xpLabel;
            xpText.textContent = xpLabel;
        }
        const xpFill = document.getElementById('studyDailyXpFill');
        const xpBar = xpFill && xpFill.parentElement;
        if (xpFill) xpFill.style.width = model.percent + '%';
        if (xpBar) xpBar.setAttribute('aria-valuenow', String(model.percent));
        setText('studyDailyGoalStatus', model.goalStatus || '');
        setText('studyLessonsTodayText', model.lessonsLabel || '');
        setText('studyReviewsTodayText', model.reviewsLabel || '');
        (model.skills || []).forEach(skill => setText(skill.id, skill.text));
    }
    root.StudyDashboardView = Object.freeze({ render });
})(window as typeof globalThis & { StudyDashboardView?: Readonly<GuardiStudyDashboardViewApi> });
