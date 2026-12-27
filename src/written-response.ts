const WrittenResponse = (() => {
    const STORAGE_KEY = 'bahasaStudioWrittenAnswerReviewLog';
    const LIMIT = 300;

    function normalize(value: unknown, _language = 'pt-BR'): string {
        let text = String(value ?? '').normalize('NFKC').toLowerCase();
        text = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');
        text = text.replace(/[‘’‛ʼ＇\x60]/g, "'").replace(/[“”„‟«»"]/g, ' ');
        text = text.replace(/[.,!?¿¡;:…()[\]{}]/g, ' ').replace(/\s+/g, ' ').trim();
        return text.replace(/'/g, '');
    }

    function singleWordDifference(input: unknown, expected: unknown): { input: string; expected: string } | null {
        const words = (value: unknown): string[] => String(value ?? '').replace(/[.,!?¿¡;:…()[\]{}]/g, ' ').trim().split(/\s+/).filter(Boolean);
        const inputWords = words(input);
        const expectedWords = words(expected);
        if (!inputWords.length || inputWords.length !== expectedWords.length) return null;
        let mismatch = -1;
        for (let index = 0; index < inputWords.length; index++) {
            if (normalize(inputWords[index]) === normalize(expectedWords[index])) continue;
            if (mismatch !== -1) return null;
            mismatch = index;
        }
        return mismatch === -1 ? null : { input: inputWords[mismatch], expected: expectedWords[mismatch] };
    }

    function oneCharacterApart(a: string, b: string): boolean {
        if (a === b || Math.abs(a.length - b.length) > 1 || Math.min(a.length, b.length) < 5) return false;
        let i = 0, j = 0, edits = 0;
        while (i < a.length && j < b.length) {
            if (a[i] === b[j]) { i++; j++; continue; }
            if (++edits > 1) return false;
            if (a.length > b.length) i++;
            else if (b.length > a.length) j++;
            else { i++; j++; }
        }
        if (i < a.length || j < b.length) edits++;
        return edits === 1;
    }

    function optionalVariants(answer: string, words: unknown, language: string): string[] {
        let variants = [answer];
        for (const optional of (Array.isArray(words) ? words : []).map((word: unknown) => normalize(word, language)).filter(Boolean)) {
            const expanded: string[] = [];
            for (const value of variants) {
                expanded.push(value);
                const without = value.split(' ').filter(token => token !== optional).join(' ');
                if (without !== value) expanded.push(without);
            }
            variants = [...new Set(expanded)];
        }
        return variants;
    }

    function compare(input: unknown, exercise: GuardiWrittenResponseExercise): GuardiWrittenResponseResult {
        const language = exercise.answerLanguage || exercise.answerLocale || (exercise.type === 'translate_target_es' ? 'es' : (LanguageManager.getLocale(LanguageManager.getActiveLanguage()) || 'pt-BR'));
        const normalizedInput = normalize(input, language);
        const acceptedAnswers = Array.isArray(exercise.acceptedAnswers) ? exercise.acceptedAnswers : [];
        const alternatives = acceptedAnswers
            .filter((item): item is string | { readonly text: string; readonly status?: string } =>
                typeof item === 'string' || (!!item && typeof item.text === 'string' && (!item.status || item.status === 'approved')))
            .map(item => typeof item === 'string' ? item : item.text);
        const candidates = [typeof exercise.answer === 'string' ? exercise.answer : '', ...alternatives]
            .flatMap(answer => optionalVariants(normalize(answer, language), exercise.optionalWords, language)).filter(Boolean);
        if (candidates.includes(normalizedInput)) return { status: 'correct', normalizedInput, expected: exercise.answer || '' };
        const inputWords = normalizedInput.split(' ').filter(Boolean);
        for (const candidate of candidates) {
            const expectedWords = candidate.split(' ').filter(Boolean);
            if (inputWords.length !== expectedWords.length) continue;
            let changed = -1;
            for (let i = 0; i < inputWords.length; i++) {
                if (inputWords[i] === expectedWords[i]) continue;
                if (changed !== -1 || !oneCharacterApart(inputWords[i], expectedWords[i])) { changed = -2; break; }
                changed = i;
            }
            if (changed >= 0) return { status: 'typo', normalizedInput, expected: candidate, correction: candidate };
        }
        const difference = singleWordDifference(input, exercise.answer);
        return { status: 'incorrect', normalizedInput, expected: exercise.answer || '', ...(difference ? { difference } : {}) };
    }

    function read(): GuardiWrittenResponseLogEntry[] {
        try {
            const value: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
            return Array.isArray(value) ? value as GuardiWrittenResponseLogEntry[] : [];
        } catch (_error) { return []; }
    }

    function record(entry: GuardiWrittenResponseLogEntry): void {
        try {
            const entries = read();
            const old = entries.find(item => item.exerciseId === entry.exerciseId && item.normalizedText === entry.normalizedText && item.type === entry.type);
            const date = entry.date || new Date().toISOString();
            if (old) {
                old.count = (Number(old.count) || 1) + 1;
                old.date = date;
                old.originalText = entry.originalText;
            } else entries.push({ ...entry, date, count: 1 });
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.slice(-LIMIT)));
        } catch (_error) { /* Logging must never interrupt a lesson. */ }
    }

    function recordResult(result: GuardiWrittenResponseResult, entry: GuardiWrittenResponseLogEntry): void {
        if (result.status === 'correct') return;
        record({ ...entry, type: result.status === 'typo' ? 'accepted-typo' : 'rejected' });
    }

    function recordIssue(entry: GuardiWrittenResponseLogEntry): void {
        record({ ...entry, type: 'reported-issue', issueCategory: 'exercise-content', normalizedText: '' });
    }

    function clear(): void { try { window.localStorage.removeItem(STORAGE_KEY); } catch (_error) { /* Storage is optional. */ } }

    function exportLog(): void {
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
        } catch (_error) { /* Export must not interrupt a lesson. */ }
    }

    function clearWithConfirmation(): void {
        try {
            if (window.confirm('¿Borrar el registro local de respuestas y errores reportados? Esta acción no afecta tu progreso.')) clear();
        } catch (_error) { /* Confirmation may be unavailable in embedded contexts. */ }
    }

    return { STORAGE_KEY, LIMIT, normalize, compare, read, record, recordResult, recordIssue, clear, exportLog, clearWithConfirmation };
})();
window.WrittenResponse = WrittenResponse;
