(function () {
    'use strict';
    window.renderStudyLanguageSheetView = function (context?: GuardiStudyLanguageSheetContext | null): boolean {
        const { languages, active, level, progress, onSelect } = context || {};
        const currentFlag = document.getElementById('studyLanguageCurrentFlag');
        const currentName = document.getElementById('studyLanguageCurrentName');
        const currentProgress = document.getElementById('studyLanguageCurrentProgress');
        const progressBar = document.getElementById('studyLanguageCurrentProgressBar');
        const availableSection = document.getElementById('studyLanguageAvailableSection');
        const availableList = document.getElementById('studyLanguageAvailableList');
        const upcomingList = document.getElementById('studyLanguageUpcomingList');
        const status = document.getElementById('studyLanguageSheetStatus');
        if (!active || !Array.isArray(languages) || !availableList || !upcomingList) return false;
        const rawProgress = progress && typeof progress === 'object' ? progress : {};
        const total = typeof rawProgress.total === 'number' && Number.isSafeInteger(rawProgress.total) && rawProgress.total >= 0 ? rawProgress.total : 0;
        const completedValue = typeof rawProgress.completed === 'number' && Number.isSafeInteger(rawProgress.completed) && rawProgress.completed >= 0
            ? rawProgress.completed : 0;
        const safeProgress = {
            total,
            completed: Math.min(total, completedValue),
            percent: typeof rawProgress.percent === 'number' && Number.isFinite(rawProgress.percent)
                ? Math.max(0, Math.min(100, rawProgress.percent)) : 0
        };
        if (currentFlag) currentFlag.textContent = active.flag;
        if (currentName) currentName.textContent = active.name;
        if (currentProgress) {
            currentProgress.textContent = (level ? level.id : '—') + ' · ' + safeProgress.percent +
                '% completado · ' + safeProgress.completed + '/' + safeProgress.total + ' unidades';
        }
        if (progressBar) progressBar.style.width = safeProgress.percent + '%';
        availableList.replaceChildren();
        upcomingList.replaceChildren();
        const validLanguages = languages.filter((language): language is GuardiStudyLanguageSheetLanguage =>
            Boolean(language && typeof language === 'object' && typeof language.code === 'string' &&
                typeof language.name === 'string' && typeof language.flag === 'string' &&
                typeof language.available === 'boolean'));
        const available = validLanguages.filter(language => language.available);
        const upcoming = validLanguages.filter(language => !language.available);
        if (availableSection) availableSection.hidden = available.length < 2;
        available.forEach(language => {
            const row = document.createElement('button');
            row.type = 'button';
            row.className = 'language-picker-row' + (language.code === active.code ? ' is-current' : '');
            row.setAttribute('aria-current', language.code === active.code ? 'true' : 'false');
            row.setAttribute('aria-label', language.name +
                (language.code === active.code ? ', idioma actual' : ', seleccionar idioma'));
            const name = document.createElement('span');
            name.className = 'language-picker-name';
            const flag = document.createElement('span');
            flag.className = 'language-picker-flag';
            flag.setAttribute('aria-hidden', 'true');
            flag.textContent = language.flag;
            const label = document.createElement('strong');
            label.textContent = language.name;
            name.append(flag, label);
            const state = document.createElement('span');
            state.className = 'language-picker-state';
            state.textContent = language.code === active.code ? 'Actual' : 'Listo';
            row.append(name, state);
            row.addEventListener('click', () => {
                if (typeof onSelect === 'function') onSelect(language.code);
            });
            availableList.appendChild(row);
        });
        upcoming.forEach(language => {
            const row = document.createElement('div');
            row.className = 'language-picker-row is-upcoming';
            row.setAttribute('aria-disabled', 'true');
            const name = document.createElement('span');
            name.className = 'language-picker-name';
            const flag = document.createElement('span');
            flag.className = 'language-picker-flag';
            flag.setAttribute('aria-hidden', 'true');
            flag.textContent = language.flag;
            const label = document.createElement('strong');
            label.textContent = language.name;
            name.append(flag, label);
            const soon = document.createElement('span');
            soon.className = 'language-picker-soon';
            soon.textContent = 'Pronto';
            row.append(name, soon);
            upcomingList.appendChild(row);
        });
        if (status) status.textContent = '';
        return true;
    };
})();
