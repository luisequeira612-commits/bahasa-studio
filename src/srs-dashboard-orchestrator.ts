interface SrsDashboardOrchestratorVocabulary {
    id?: string;
    text?: string;
    [key: string]: unknown;
}
interface SrsDashboardOrchestratorLesson {
    index: number;
    title: string;
    exercises?: unknown[];
}
interface SrsDashboardOrchestratorSkillLesson {
    unitId: string;
    lessonIndex: number;
    unitTitle: string;
    title: string;
    exercises: unknown[];
}
interface SrsDashboardOrchestratorUnit {
    id: string;
    title: string;
    vocab?: unknown[];
}
interface SrsDashboardOrchestratorLevel {
    id: string;
    units: SrsDashboardOrchestratorUnit[];
}
interface SrsDashboardOrchestratorProgress {
    allLessonsComplete: boolean;
    requiresAssessment: boolean;
    approved: boolean;
}
interface SrsDashboardOrchestratorSummary {
    totalVocab: number;
    trackedVocab: number;
    mastered: number;
    masteredPercent: number;
    attempts: number;
    accuracyLabel: string;
    needsPractice: number;
    savedForReview: number;
}
interface SrsDashboardOrchestratorDependencies {
    getDueItems(): Promise<unknown[]>;
    getAllSrsRecords(): Promise<unknown[]>;
    getLearningLevels(): SrsDashboardOrchestratorLevel[];
    getUniqueLearningVocabulary(): SrsDashboardOrchestratorVocabulary[];
    getActiveLanguage(): string;
    listLanguages(): Array<{ code: string }>;
    adaptVocabulary(value: unknown, language: string): SrsDashboardOrchestratorVocabulary | null;
    legacySrsIdAliases: Readonly<Record<string, string>>;
    aggregateSrsRecords(records: readonly unknown[], validIds: ReadonlySet<string>, vocabularyById: ReadonlyMap<string, SrsDashboardOrchestratorVocabulary>): Map<string, unknown>;
    buildSummary(records: readonly unknown[], totalVocabulary: number): SrsDashboardOrchestratorSummary;
    buildReviewWordLists(entries: readonly (readonly [string, unknown])[], vocabulary: readonly SrsDashboardOrchestratorVocabulary[]): { weakWords: unknown[]; isolatedWords: unknown[] };
    weakestSkill(skillStats: unknown): { key: string } | null;
    selectSkillLesson?(skillKey: string, lessons: readonly SrsDashboardOrchestratorSkillLesson[]): unknown;
    getUnitProgress(level: SrsDashboardOrchestratorLevel, unit: SrsDashboardOrchestratorUnit): SrsDashboardOrchestratorProgress;
    isUnitUnlocked(level: SrsDashboardOrchestratorLevel, unit: SrsDashboardOrchestratorUnit, completedUnits: readonly string[], completedLessons: readonly string[]): boolean;
    buildUnitLessons(unit: SrsDashboardOrchestratorUnit): SrsDashboardOrchestratorLesson[];
    unitLessonProgressKey(unitId: string, lessonIndex: number): string;
    a2ReleaseEnabled: boolean;
}
interface SrsDashboardOrchestratorAppState {
    studyActivity: { skillStats?: unknown; todayXp?: number; dailyGoal?: number } | null;
    completedUnits: string[];
    completedLessons: string[];
    renderAdaptiveRecommendation(input: Record<string, unknown>): void;
}
type SrsDashboardOrchestratorApi = Readonly<{
    update(documentRef: Document, app: SrsDashboardOrchestratorAppState, dependencies: SrsDashboardOrchestratorDependencies): Promise<void>;
}>;
type SrsDashboardOrchestratorRoot = typeof globalThis & { SrsDashboardOrchestrator?: SrsDashboardOrchestratorApi };

(function (root: SrsDashboardOrchestratorRoot) {
    'use strict';

    async function update(
        documentRef: Document,
        app: SrsDashboardOrchestratorAppState,
        dependencies: SrsDashboardOrchestratorDependencies
    ): Promise<void> {
        const due = await dependencies.getDueItems();
        const count = documentRef.getElementById('srsCountText');
        if (count) count.innerText = String(due.length);
        const sessionControls = documentRef.getElementById('srsSessionControls') as HTMLElement | null;
        if (sessionControls) sessionControls.hidden = due.length === 0;

        const levels = dependencies.getLearningLevels();
        const language = dependencies.getActiveLanguage();
        const allVocabulary = levels.flatMap(level => level.units.flatMap(unit => unit.vocab || []));
        const vocabularyById = new Map<string, SrsDashboardOrchestratorVocabulary>();
        for (const raw of allVocabulary) {
            if (!raw || typeof raw !== 'object') continue;
            const id = (raw as { id?: unknown }).id;
            if (typeof id !== 'string' || !id) continue;
            const adapted = dependencies.adaptVocabulary(raw, language);
            if (adapted) vocabularyById.set(id, adapted);
        }
        const uniqueVocabulary = dependencies.getUniqueLearningVocabulary()
            .map(word => dependencies.adaptVocabulary(word, language))
            .filter((word): word is SrsDashboardOrchestratorVocabulary => Boolean(word));
        const allIds = new Set<string>([
            ...allVocabulary.flatMap(value => {
                if (!value || typeof value !== 'object') return [];
                const id = (value as { id?: unknown }).id;
                return typeof id === 'string' && id ? [id] : [];
            }),
            ...Object.keys(dependencies.legacySrsIdAliases)
        ]);
        for (const [legacyId, canonicalId] of Object.entries(dependencies.legacySrsIdAliases)) {
            const canonicalWord = vocabularyById.get(canonicalId);
            if (canonicalWord) vocabularyById.set(legacyId, canonicalWord);
        }

        const srsByWord = dependencies.aggregateSrsRecords(
            await dependencies.getAllSrsRecords(), allIds, vocabularyById
        );
        const allSrs = [...srsByWord.values()];
        const summary = dependencies.buildSummary(allSrs, uniqueVocabulary.length);
        const setText = (id: string, value: string | number): void => {
            const element = documentRef.getElementById(id);
            if (element) element.innerText = String(value);
        };
        setText('statTotalVocab', summary.totalVocab);
        setText('statTrackedVocab', summary.trackedVocab);
        setText('statMastered', summary.mastered);
        setText('statMasteredPercent', summary.masteredPercent + '%');
        const masteredProgress = documentRef.getElementById('statMasteredProgress');
        if (masteredProgress) {
            (masteredProgress as HTMLElement).style.width = summary.masteredPercent + '%';
            masteredProgress.parentElement?.setAttribute('aria-valuenow', String(summary.masteredPercent));
        }
        setText('statAttempts', summary.attempts);
        setText('statAccuracy', summary.accuracyLabel);
        setText('statNeedsPractice', summary.needsPractice);
        setText('statSavedForReview', summary.savedForReview);

        const { weakWords, isolatedWords } = dependencies.buildReviewWordLists(
            Array.from(srsByWord.entries()), uniqueVocabulary
        );
        let nextLesson: { unitId: string; lessonIndex: number; unitTitle: string; title: string } | null = null;
        let nextAssessment: { unitId: string; unitTitle: string } | null = null;
        let skillLesson: unknown = null;
        const weakestSkill = dependencies.weakestSkill(app.studyActivity && app.studyActivity.skillStats);
        const skillLessons: SrsDashboardOrchestratorSkillLesson[] = [];
        const a1Level = levels.find(level => level.id === 'A1');
        const nextA1Unit = a1Level && a1Level.units.find(unit => !app.completedUnits.includes(unit.id));
        for (const level of levels) {
            if (level.id === 'A2' && !dependencies.a2ReleaseEnabled) continue;
            if (level.id !== 'A1' && level.id !== 'A2') continue;
            for (const unit of level.units) {
                if (app.completedUnits.includes(unit.id)) continue;
                const unitProgress = dependencies.getUnitProgress(level, unit);
                if (!dependencies.isUnitUnlocked(level, unit, app.completedUnits, app.completedLessons)) continue;
                if (level.id === 'A1' && (!nextA1Unit || unit.id !== nextA1Unit.id)) continue;
                if (unitProgress.allLessonsComplete && unitProgress.requiresAssessment && !unitProgress.approved) {
                    if (!nextAssessment) nextAssessment = { unitId: unit.id, unitTitle: unit.title };
                    continue;
                }
                const unfinishedLessons = dependencies.buildUnitLessons(unit).filter(entry =>
                    !app.completedLessons.includes(dependencies.unitLessonProgressKey(unit.id, entry.index)));
                if (!unfinishedLessons.length) continue;
                const first = unfinishedLessons[0];
                if (!nextLesson) {
                    nextLesson = { unitId: unit.id, lessonIndex: first.index, unitTitle: unit.title, title: first.title };
                }
                if (weakestSkill && Array.isArray(first.exercises)) {
                    skillLessons.push({
                        unitId: unit.id,
                        lessonIndex: first.index,
                        unitTitle: unit.title,
                        title: first.title,
                        exercises: first.exercises
                    });
                }
            }
        }
        if (weakestSkill && dependencies.selectSkillLesson) {
            skillLesson = dependencies.selectSkillLesson(weakestSkill.key, skillLessons);
        }
        const activeLanguage = dependencies.getActiveLanguage();
        app.renderAdaptiveRecommendation({
            dueCount: due.length,
            weakWords,
            isolatedWords,
            nextLesson,
            nextAssessment,
            skillLesson,
            language: activeLanguage,
            supportedLanguages: dependencies.listLanguages().map(({ code }) => code),
            skillStatsByLanguage: {
                [activeLanguage]: app.studyActivity && app.studyActivity.skillStats
            },
            todayXp: app.studyActivity && app.studyActivity.todayXp,
            dailyGoal: app.studyActivity && app.studyActivity.dailyGoal
        });
    }

    root.SrsDashboardOrchestrator = Object.freeze({ update });
})(window as SrsDashboardOrchestratorRoot);
