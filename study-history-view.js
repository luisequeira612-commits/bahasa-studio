(function () {
    'use strict';

    window.renderStudyHistoryView = function (StudyHistory) {
                        const chart = document.getElementById('studyHistoryChart');
                        const summary = document.getElementById('studyHistorySummary');
                        const empty = document.getElementById('studyHistoryEmpty');
                        if (!chart || typeof StudyHistory === 'undefined') return;
                        const days = StudyHistory.getRecentDays(14, new Date());
                        const activeDays = days.filter(day => day.xp || day.lessons || day.reviews || day.attempts || day.sessions);
                        chart.replaceChildren();
                        if (!activeDays.length) {
                            if (summary) summary.textContent = 'Todavía no hay actividad histórica.';
                            if (empty) empty.hidden = false;
                            chart.setAttribute('aria-label', 'Aún no hay actividad registrada en los últimos 14 días.');
                            return;
                        }
                        if (empty) empty.hidden = true;
                        const recent = days.slice(-7);
                        const totals = recent.reduce((result, day) => {
                            result.xp += day.xp;
                            result.lessons += day.lessons;
                            result.reviews += day.reviews;
                            result.attempts += day.attempts;
                            result.correct += day.correct;
                            result.sessions += day.sessions;
                            return result;
                        }, { xp: 0, lessons: 0, reviews: 0, attempts: 0, correct: 0, sessions: 0 });
                        const accuracy = totals.attempts ? Math.round(totals.correct / totals.attempts * 100) : null;
                        if (summary) summary.textContent = 'Últimos 7 días: ' + totals.xp + ' XP · ' + totals.lessons + ' lecciones · ' +
                            totals.reviews + ' repasos · ' + totals.attempts + ' respuestas puntuadas · ' +
                            totals.sessions + ' sesiones de escritura/conversación' +
                            (accuracy === null ? '.' : ' · ' + accuracy + '% de acierto.');
                        const maxXp = Math.max(1, ...days.map(day => day.xp));
                        days.forEach(day => {
                            const column = document.createElement('div');
                            column.className = 'study-history-day';
                            const bar = document.createElement('span');
                            bar.className = 'study-history-bar';
                            const hasNonXpActivity = day.lessons || day.reviews || day.attempts || day.sessions;
                            if (!day.xp && hasNonXpActivity) bar.classList.add('study-history-bar--activity-only');
                            bar.style.height = day.xp
                                ? Math.max(8, Math.round(day.xp / maxXp * 100)) + '%'
                                : (hasNonXpActivity ? '8%' : '2%');
                            const date = new Date(day.date + 'T12:00:00');
                            const label = document.createElement('span');
                            label.className = 'study-history-day-label';
                            label.textContent = String(date.getDate());
                            column.title = day.date + ': ' + day.xp + ' XP, ' + day.lessons + ' lecciones, ' +
                                day.reviews + ' repasos, ' + day.attempts + ' respuestas puntuadas, ' +
                                day.sessions + ' sesiones de escritura/conversación.';
                            column.setAttribute('aria-label', column.title);
                            column.append(bar, label);
                            chart.append(column);
                        });
                        chart.setAttribute('aria-label', 'XP de los últimos 14 días; las marcas grises indican actividad sin XP. ' +
                            activeDays.length + ' días con actividad. ' + totals.xp + ' XP durante los últimos 7 días.');
    };
})();
