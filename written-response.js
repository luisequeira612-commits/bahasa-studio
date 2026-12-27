const WrittenResponse = (() => {
    const STORAGE_KEY = 'bahasaStudioWrittenAnswerReviewLog';
    const LIMIT = 300;
    function normalize(value, _language = 'pt-BR') {
        let text = String(value ?? '').normalize('NFKC').toLowerCase();
        text = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');
        text = text.replace(/[‘’‛ʼ＇\x60]/g, "'").replace(/[“”„‟«»"]/g, ' ');
        text = text.replace(/[.,!?¿¡;:…()[\]{}]/g, ' ').replace(/\s+/g, ' ').trim();
        return text.replace(/'/g, '');
    }
    function singleWordDifference(input, expected) {
        const words = (value) => String(value ?? '').replace(/[.,!?¿¡;:…()[\]{}]/g, ' ').trim().split(/\s+/).filter(Boolean);
        const inputWords = words(input);
        const expectedWords = words(expected);
        if (!inputWords.length || inputWords.length !== expectedWords.length)
            return null;
        let mismatch = -1;
        for (let index = 0; index < inputWords.length; index++) {
            if (normalize(inputWords[index]) === normalize(expectedWords[index]))
                continue;
            if (mismatch !== -1)
                return null;
            mismatch = index;
        }
        return mismatch === -1 ? null : { input: inputWords[mismatch], expected: expectedWords[mismatch] };
    }
    function oneCharacterApart(a, b) {
        if (a === b || Math.abs(a.length - b.length) > 1 || Math.min(a.length, b.length) < 5)
            return false;
        let i = 0, j = 0, edits = 0;
        while (i < a.length && j < b.length) {
            if (a[i] === b[j]) {
                i++;
                j++;
                continue;
            }
            if (++edits > 1)
                return false;
            if (a.length > b.length)
                i++;
            else if (b.length > a.length)
                j++;
            else {
                i++;
                j++;
            }
        }
        if (i < a.length || j < b.length)
            edits++;
        return edits === 1;
    }
    function optionalVariants(answer, words, language) {
        let variants = [answer];
        for (const optional of (Array.isArray(words) ? words : []).map((word) => normalize(word, language)).filter(Boolean)) {
            const expanded = [];
            for (const value of variants) {
                expanded.push(value);
                const without = value.split(' ').filter(token => token !== optional).join(' ');
                if (without !== value)
                    expanded.push(without);
            }
            variants = [...new Set(expanded)];
        }
        return variants;
    }
    function compare(input, exercise) {
        const language = exercise.answerLanguage || exercise.answerLocale || (exercise.type === 'translate_target_es' ? 'es' : (LanguageManager.getLocale(LanguageManager.getActiveLanguage()) || 'pt-BR'));
        const normalizedInput = normalize(input, language);
        const acceptedAnswers = Array.isArray(exercise.acceptedAnswers) ? exercise.acceptedAnswers : [];
        const alternatives = acceptedAnswers
            .filter((item) => typeof item === 'string' || (!!item && typeof item.text === 'string' && (!item.status || item.status === 'approved')))
            .map(item => typeof item === 'string' ? item : item.text);
        const candidates = [typeof exercise.answer === 'string' ? exercise.answer : '', ...alternatives]
            .flatMap(answer => optionalVariants(normalize(answer, language), exercise.optionalWords, language)).filter(Boolean);
        if (candidates.includes(normalizedInput))
            return { status: 'correct', normalizedInput, expected: exercise.answer || '' };
        const inputWords = normalizedInput.split(' ').filter(Boolean);
        for (const candidate of candidates) {
            const expectedWords = candidate.split(' ').filter(Boolean);
            if (inputWords.length !== expectedWords.length)
                continue;
            let changed = -1;
            for (let i = 0; i < inputWords.length; i++) {
                if (inputWords[i] === expectedWords[i])
                    continue;
                if (changed !== -1 || !oneCharacterApart(inputWords[i], expectedWords[i])) {
                    changed = -2;
                    break;
                }
                changed = i;
            }
            if (changed >= 0)
                return { status: 'typo', normalizedInput, expected: candidate, correction: candidate };
        }
        const difference = singleWordDifference(input, exercise.answer);
        return { status: 'incorrect', normalizedInput, expected: exercise.answer || '', ...(difference ? { difference } : {}) };
    }
    function read() {
        try {
            const value = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
            return Array.isArray(value) ? value : [];
        }
        catch (_error) {
            return [];
        }
    }
    function record(entry) {
        try {
            const entries = read();
            const old = entries.find(item => item.exerciseId === entry.exerciseId && item.normalizedText === entry.normalizedText && item.type === entry.type);
            const date = entry.date || new Date().toISOString();
            if (old) {
                old.count = (Number(old.count) || 1) + 1;
                old.date = date;
                old.originalText = entry.originalText;
            }
            else
                entries.push({ ...entry, date, count: 1 });
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.slice(-LIMIT)));
        }
        catch (_error) { }
    }
    function recordResult(result, entry) {
        if (result.status === 'correct')
            return;
        record({ ...entry, type: result.status === 'typo' ? 'accepted-typo' : 'rejected' });
    }
    function recordIssue(entry) {
        record({ ...entry, type: 'reported-issue', issueCategory: 'exercise-content', normalizedText: '' });
    }
    function clear() { try {
        window.localStorage.removeItem(STORAGE_KEY);
    }
    catch (_error) { } }
    function exportLog() {
        try {
            const blob = new Blob([JSON.stringify(read(), null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = 'bahasa-studio-respuestas-y-errores.json';
            document.body.appendChild(link);
            link.click();
            link.remove();
            URL.revokeObjectURL(url);
        }
        catch (_error) { }
    }
    function clearWithConfirmation() {
        try {
            if (window.confirm('¿Borrar el registro local de respuestas y errores reportados? Esta acción no afecta tu progreso.'))
                clear();
        }
        catch (_error) { }
    }
    return { STORAGE_KEY, LIMIT, normalize, compare, read, record, recordResult, recordIssue, clear, exportLog, clearWithConfirmation };
})();
window.WrittenResponse = WrittenResponse;
