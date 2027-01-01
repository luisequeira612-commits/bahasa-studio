/** 
 * Shared structural types for Guardi's existing multi-language runtime.
 * These describe current compatibility shapes; they do not define new runtime data.
 */
type GuardiLanguageCode = 'pt-BR' | 'en' | 'it' | 'fr' | 'de' | 'nl' | 'ru' | 'ja' | 'ko';
type GuardiCefrLevel = 'A1' | 'A2' | 'B1' | 'B2';
type GuardiVoiceStatus = 'configured' | 'candidate' | 'unverified';
type GuardiWritingSystem = 'latin' | 'cyrillic' | 'japanese' | 'hangul';
type GuardiReadingAid = 'none' | 'optional';
type GuardiAudioPolicy = 'recorded' | 'device_speech' | 'planned' | 'none';

/** Canonical vocabulary evidence states. verified_primary is owner-assigned only. */
type GuardiVerificationStatus = 'not_checked' | 'cross_checked' | 'verified_primary';
/** Read-only compatibility alias for older records; new content should use cross_checked. */
type GuardiLegacyVerificationStatus = 'cross_checked_secondary';
type GuardiVerificationSourceKind = 'primary' | 'secondary' | 'corpus_documentation';

interface GuardiVerificationSource {
    readonly kind: GuardiVerificationSourceKind;
    readonly name: string;
    readonly url?: string;
    readonly reference?: string;
    /** Required as true for a source to count toward cross_checked. */
    readonly independent?: boolean;
    readonly accessedAt?: string;
}

interface GuardiVocabularyVerification {
    readonly status: GuardiVerificationStatus | GuardiLegacyVerificationStatus;
    /** Historical free-text references remain readable; structured evidence is required for cross_checked. */
    readonly sources?: readonly (string | GuardiVerificationSource)[];
}

interface GuardiCurriculumVocabulary {
    readonly id?: string;
    readonly target?: string;
    readonly verification?: GuardiVocabularyVerification;
    readonly [key: string]: unknown;
}

interface GuardiPiperVoiceConfig {
    readonly engine: 'piper';
    readonly model: string;
    readonly repository: string;
    readonly modelPath: string;
    readonly revision: string;
    readonly attribution: string;
}

interface GuardiValidationResult {
    readonly valid: boolean;
    readonly errors: readonly string[];
}

interface GuardiLanguageConfig {
    readonly code: GuardiLanguageCode;
    readonly locale: string;
    readonly name: string;
    readonly flag: string;
    readonly writingSystem: GuardiWritingSystem;
    readonly readingAid: GuardiReadingAid;
    readonly audioPolicy: GuardiAudioPolicy;
    readonly piper: Readonly<GuardiPiperVoiceConfig>;
    /** Backward-compatible alias derived from piper.model. */
    readonly piperVoice: string;
    readonly voiceStatus: GuardiVoiceStatus;
    readonly audioPath: string;
    readonly curriculum: Readonly<Partial<Record<GuardiCefrLevel, string>>>;
    /** Levels required before the app shell and study engines initialize. */
    readonly initialLevels?: readonly GuardiCefrLevel[];
    readonly audioMode?: 'recorded' | 'speechSynthesis';
    readonly audioFormat?: 'mp3' | 'opus';
    readonly voiceFallbackLocales?: readonly string[];
    readonly testPhrase?: string;
    readonly available: boolean;
}

interface GuardiLanguageManagerOptions {
    read?: () => unknown | Promise<unknown>;
    write?: (code: GuardiLanguageCode) => void | Promise<void>;
    onChange?: (code: GuardiLanguageCode) => void;
}

interface GuardiLanguageManagerApi {
    readonly STORAGE_KEY: string;
    readonly LANGUAGES: Readonly<Record<GuardiLanguageCode, GuardiLanguageConfig>>;
    init(options?: GuardiLanguageManagerOptions | null): Promise<GuardiLanguageCode>;
    setActiveLanguage(code: string, options?: { persist?: boolean }): Promise<GuardiLanguageCode>;
    getActiveLanguage(): GuardiLanguageCode;
    getLanguage(code: string): GuardiLanguageConfig | null;
    getLocale(code: string): string | null;
    isSupported(code: string): boolean;
    isAvailable(code: string): boolean;
    list(): readonly GuardiLanguageConfig[];
    validateLanguageConfig(value: unknown): GuardiValidationResult;
    validateLanguageCatalog(entries: unknown): GuardiValidationResult;
}

interface GuardiCurriculumDescriptor {
    readonly language: string;
    readonly level: GuardiCefrLevel;
    readonly path: string;
    readonly exportName: string | null;
}

interface GuardiContentDescriptor {
    readonly language: string;
    readonly level: GuardiCefrLevel;
    readonly path: string;
}

interface GuardiCurriculumBlockDescriptor {
    readonly id: string;
    readonly path: string;
    readonly units: readonly number[];
}

interface GuardiCurriculumManifest {
    readonly id?: string;
    readonly language?: string;
    readonly title: string;
    readonly totalUnits: number;
    readonly publishedUnits: readonly number[];
    readonly blocks: readonly GuardiCurriculumBlockDescriptor[];
}

interface GuardiCurriculumUnit {
    readonly unitNumber?: number;
    readonly vocab?: readonly GuardiCurriculumVocabulary[];
    readonly [key: string]: unknown;
}

interface GuardiCurriculum {
    readonly id?: string;
    readonly title?: string;
    readonly language?: string;
    readonly totalUnits?: number;
    readonly units?: readonly GuardiCurriculumUnit[];
    readonly [key: string]: unknown;
}

interface GuardiCurriculumBlock {
    readonly units: readonly GuardiCurriculumUnit[];
}

interface GuardiAdaptedVocabulary {
    readonly id: string | null;
    readonly text: string | null;
    readonly translation: string | null;
    readonly example: string | null;
    readonly exampleTranslation: string | null;
    readonly [key: string]: unknown;
}

interface GuardiMatchingPair {
    readonly target: string;
    readonly translation: string;
}

declare var LanguageManager: GuardiLanguageManagerApi;
declare var GUARDI_CURRICULA: Record<string, Partial<Record<GuardiCefrLevel, GuardiCurriculum>>> | undefined;
declare var GUARDI_CURRICULUM_MANIFESTS: Record<string, Partial<Record<GuardiCefrLevel, GuardiCurriculumManifest>>> | undefined;
declare var GUARDI_CURRICULUM_BLOCKS: Record<string, Partial<Record<GuardiCefrLevel, Record<string, GuardiCurriculumBlock>>>> | undefined;

interface Window {
    LanguageManager: GuardiLanguageManagerApi;
    GUARDI_CURRICULA?: Record<string, Partial<Record<GuardiCefrLevel, GuardiCurriculum>>>;
    GUARDI_CURRICULUM_MANIFESTS?: Record<string, Partial<Record<GuardiCefrLevel, GuardiCurriculumManifest>>>;
    GUARDI_CURRICULUM_BLOCKS?: Record<string, Partial<Record<GuardiCefrLevel, Record<string, GuardiCurriculumBlock>>>>;
}

interface GuardiProgressNamespaceApi {
    readonly supportedLanguages: readonly GuardiLanguageCode[];
    readonly progressSettings: readonly string[];
    storageKey(store: string, key: unknown, language?: string): string;
    belongsToLanguage(store: string, key: unknown, language?: string): boolean;
    logicalKey(store: string, key: unknown, language?: string): string;
    filterRecords(store: string, records: unknown, language?: string): unknown[];
}

interface Window {
    ProgressNamespace: GuardiProgressNamespaceApi;
}

interface GuardiTopbarUiApi {
    applyTopbarChipLabels(doc: Document, win: Window): void;
    updateTopbarChipSpacing(doc: Document, win: Window): void;
}

interface Window {
    GuardiTopbarUI: Readonly<GuardiTopbarUiApi>;
}

interface GuardiDictionaryEntry {
    text: string;
    translation: string;
    example?: string;
    exampleTranslation?: string;
}

interface GuardiDictionaryViewOptions {
    container: HTMLElement | null;
    entries?: readonly GuardiDictionaryEntry[];
    locale?: string;
    onSpeak?: (word: string) => void;
}

interface GuardiDictionaryViewApi {
    render(options: GuardiDictionaryViewOptions): void;
    filterCards(doc: Document | null | undefined, query: string): void;
}

interface Window {
    DictionaryView: Readonly<GuardiDictionaryViewApi>;
}

interface GuardiStudyDashboardSkill {
    readonly id: string;
    readonly text: string;
}

interface GuardiStudyDashboardModel {
    readonly streakLabel?: string;
    readonly recordLabel?: string;
    readonly goal?: number;
    readonly earned?: number;
    readonly percent?: number;
    readonly goalStatus?: string;
    readonly lessonsLabel?: string;
    readonly reviewsLabel?: string;
    readonly skills?: readonly GuardiStudyDashboardSkill[];
}

interface GuardiStudyDashboardViewApi {
    render(model?: GuardiStudyDashboardModel): void;
}

interface Window {
    StudyDashboardView: Readonly<GuardiStudyDashboardViewApi>;
}


interface GuardiStudyHistoryDay {
    date: string;
    xp: number;
    lessons: number;
    reviews: number;
    attempts: number;
    correct: number;
    sessions: number;
}

interface GuardiStudyHistoryApi {
    readonly maxDays: number;
    storageKey(language?: string): string;
    record(kind: string, amount: number, now?: Date | number | string | null, language?: string): boolean;
    recordSkill(skill: string, isCorrect: boolean, now?: Date | number | string | null, language?: string): boolean;
    recordSession(skill: string, now?: Date | number | string | null, language?: string): boolean;
    getRecentDays(count?: number, now?: Date | number | string | null, language?: string): GuardiStudyHistoryDay[];
    clear(language?: string): boolean;
    clearAll(): boolean;
}

interface Window {
    StudyHistory?: GuardiStudyHistoryApi;
    renderStudyHistoryView?: (studyHistory: GuardiStudyHistoryApi | null) => void;
}


interface GuardiCurrentUnitJumpViewApi {
    updateVisibility(doc?: Document): void;
    populateSelect(doc: Document | null | undefined, levels: readonly GuardiCourseLevel[], a2ReleaseEnabled: boolean): void;
}

interface Window {
    CurrentUnitJumpView: Readonly<GuardiCurrentUnitJumpViewApi>;
}

type GuardiRecommendationAction = 'review' | 'assessment' | 'reinforce' | 'lesson' | 'writing' | 'none';

interface GuardiWeakestSkill {
    readonly key: string;
    readonly label: string;
    readonly attempts: number;
    readonly accuracy: number;
}

interface GuardiAdaptiveRecommendation {
    readonly type?: GuardiAdaptiveRecommendationType;
    readonly title?: string;
    readonly description?: string;
    readonly label?: string;
    readonly action: GuardiRecommendationAction;
    readonly unitId?: string;
    readonly lessonIndex?: number;
    readonly wordIds?: readonly string[];
}


type GuardiAdaptiveRecommendationType = 'review-due' | 'complete-unit-assessment' | 'reinforce-weak' | 'review-isolated' | 'reinforce-skill' | 'reinforce-writing' | 'continue-lesson' | 'maintenance';

interface GuardiAdaptiveRecommendationWord {
    readonly id: string;
    readonly term: string;
    readonly lastQuality?: number;
    readonly incorrect?: number;
    readonly savedForReview?: boolean;
}

interface GuardiAdaptiveRecommendationLesson {
    readonly unitId?: string;
    readonly unitTitle?: string;
    readonly title?: string;
    readonly lessonIndex?: number;
}

interface GuardiAdaptiveRecommendationInput {
    readonly skillStats?: GuardiAdaptiveSkillProfile | null;
    readonly skillStatsByLanguage?: Record<string, GuardiAdaptiveSkillProfile> | null;
    readonly language?: string;
    readonly supportedLanguages?: readonly string[];
    readonly dueCount?: number;
    readonly weakWords?: readonly GuardiAdaptiveRecommendationWord[];
    readonly isolatedWords?: readonly GuardiAdaptiveRecommendationWord[];
    readonly nextAssessment?: GuardiAdaptiveRecommendationLesson | null;
    readonly skillLesson?: GuardiAdaptiveRecommendationLesson | null;
    readonly nextLesson?: GuardiAdaptiveRecommendationLesson | null;
}

interface GuardiAdaptiveRecommendationPolicyApi {
    recommend(input?: GuardiAdaptiveRecommendationInput | null): GuardiAdaptiveRecommendation;
    buildCards(input?: GuardiAdaptiveRecommendationInput | null): GuardiAdaptiveRecommendationCard[];
}

interface GuardiAdaptiveRecommendationCard {
    readonly hostId: string;
    readonly visible: boolean;
    readonly variant: 'review' | 'recommendation';
    readonly showEmptyState: boolean;
    readonly reviewCount: number;
    readonly weakestSkill: GuardiWeakestSkill | null;
    readonly recommendation: GuardiAdaptiveRecommendation;
}

interface GuardiAdaptiveRecommendationViewApi {
    render(options?: {
        readonly cards?: readonly GuardiAdaptiveRecommendationCard[];
        readonly onAction?: (action: GuardiRecommendationAction, recommendation: GuardiAdaptiveRecommendation) => void | Promise<void>;
    }): void;
}

interface Window {
    AdaptiveRecommendationView: Readonly<GuardiAdaptiveRecommendationViewApi>;
    AdaptiveRecommendationPolicy: Readonly<GuardiAdaptiveRecommendationPolicyApi>;
}


interface GuardiUnitProgressUtilsApi {
    unitLessonProgressKey(unitId: string | number | null | undefined, lessonIndex: number): string;
    isUnitAssessmentPassed(correct: number, total: number): boolean;
}

interface GuardiExerciseShuffleApi {
    shuffleArray<T>(items: readonly T[] | null | undefined, random?: () => number): T[];
    shuffleOrderWords(words: readonly string[], correctOrder?: readonly string[] | null, random?: () => number): string[];
}

interface GuardiAudioTextHashApi {
    hashText(text: unknown): string | null;
}

interface GuardiTapTranslationPromptParserApi {
    parseTranslationPrompt(prompt: unknown, language: string): { label: string; phrase: string };
    parseMeaningPrompt(prompt: unknown): { label: string; phrase: string } | null;
}

interface GuardiPronunciationTextUtilsApi {
    normalizeRecognizedSpeech(value: unknown, locale?: string): string;
}

interface Window {
    UnitProgressUtils: Readonly<GuardiUnitProgressUtilsApi>;
    ExerciseShuffle: Readonly<GuardiExerciseShuffleApi>;
    AudioTextHash: Readonly<GuardiAudioTextHashApi>;
    TapTranslationPromptParser: Readonly<GuardiTapTranslationPromptParserApi>;
    PronunciationTextUtils: Readonly<GuardiPronunciationTextUtilsApi>;
}


interface GuardiWritingPracticeTask {
    readonly id: string;
    readonly level: 'A1' | 'A2';
    readonly title: string;
    readonly situation: string;
    readonly checklist: readonly string[];
    readonly example: string;
    readonly vocabulary?: readonly string[];
}

interface GuardiWritingPracticeApi {
    readonly tasks: readonly GuardiWritingPracticeTask[];
    getAvailableTasks(): GuardiWritingPracticeTask[];
    getTask(taskId: string): GuardiWritingPracticeTask | null;
    showView(viewId: string): void;
    open(): void;
    close(): void;
    renderList(): void;
    renderTask(taskId: string): void;
}

interface Window {
    WritingPracticeTasks: readonly GuardiWritingPracticeTask[];
    WritingPractice?: GuardiWritingPracticeApi;
}


interface GuardiNavigationPillsViewApi {
    render(doc?: Document | null): void;
}

interface Window {
    NavigationPillsView: Readonly<GuardiNavigationPillsViewApi>;
}


interface GuardiLearningLevelSheetEntry {
    readonly id: string;
    readonly completed?: number;
    readonly total?: number;
    readonly selected?: boolean;
    readonly disabled?: boolean;
}

interface GuardiLearningLevelSheetOptions {
    readonly content?: HTMLElement | null;
    readonly levels?: readonly GuardiLearningLevelSheetEntry[];
    readonly onSelect?: (levelId: string) => void;
}

interface GuardiLearningLevelSheetViewApi {
    render(options?: GuardiLearningLevelSheetOptions): boolean;
}

interface Window {
    renderLearningLevelSheetView: GuardiLearningLevelSheetViewApi['render'];
}


interface GuardiAudioVoice {
    readonly name?: string;
    readonly lang?: string;
    readonly voiceURI?: string;
}

interface GuardiAudioVoiceLanguage {
    readonly locale?: string;
    readonly voiceFallbackLocales?: readonly string[];
}

interface GuardiAudioVoiceUtilsApi {
    matchesActiveLanguage(voice: GuardiAudioVoice | null | undefined, language: GuardiAudioVoiceLanguage | null | undefined): boolean;
    voicePriority(voice: GuardiAudioVoice | null | undefined, language: GuardiAudioVoiceLanguage | null | undefined): number;
    getActiveLanguageVoices(voices: readonly GuardiAudioVoice[] | null | undefined, language: GuardiAudioVoiceLanguage | null | undefined): GuardiAudioVoice[];
    voiceKey(voice: GuardiAudioVoice): string;
}

interface Window {
    AudioVoiceUtils: GuardiAudioVoiceUtilsApi;
}


type GuardiAdaptiveSkillKey = 'recognition' | 'translation' | 'listening' | 'sentenceBuilding' | 'writing';

interface GuardiAdaptiveSkillStats {
    readonly attempts?: number;
    readonly correct?: number;
}

interface GuardiAdaptiveSkillProfile {
    readonly recognition?: GuardiAdaptiveSkillStats;
    readonly translation?: GuardiAdaptiveSkillStats;
    readonly listening?: GuardiAdaptiveSkillStats;
    readonly sentenceBuilding?: GuardiAdaptiveSkillStats;
    readonly writing?: GuardiAdaptiveSkillStats;
    readonly [key: string]: GuardiAdaptiveSkillStats | undefined;
}

interface GuardiAdaptiveSkillLessonExercise {
    readonly type?: string;
    readonly audioText?: unknown;
}

interface GuardiAdaptiveSkillLesson {
    readonly unitId: string;
    readonly lessonIndex: number;
    readonly unitTitle?: string;
    readonly title?: string;
    readonly exercises: readonly (GuardiAdaptiveSkillLessonExercise | null | undefined)[];
}

interface GuardiAdaptiveWeakestSkill {
    readonly key: GuardiAdaptiveSkillKey;
    readonly label: string;
    readonly attempts: number;
    readonly precision: number;
    readonly accuracy: number;
    readonly order: number;
}

interface GuardiAdaptiveSkillLessonSelection {
    readonly unitId: string;
    readonly lessonIndex: number;
    readonly unitTitle?: string;
    readonly title?: string;
}

interface GuardiAdaptiveSkillUtilsApi {
    skillStatsForLanguage(
        profiles: Record<string, GuardiAdaptiveSkillProfile> | null | undefined,
        language: string,
        supportedLanguages: readonly string[] | null | undefined
    ): GuardiAdaptiveSkillProfile;
    weakestSkill(value: GuardiAdaptiveSkillProfile | null | undefined): Omit<GuardiAdaptiveWeakestSkill, 'order'> | null;
    selectSkillLesson(
        skill: GuardiAdaptiveSkillKey,
        lessons: readonly (GuardiAdaptiveSkillLesson | null | undefined)[] | null | undefined
    ): GuardiAdaptiveSkillLessonSelection | null;
}

interface Window {
    AdaptiveSkillUtils: Readonly<GuardiAdaptiveSkillUtilsApi>;
    LanguageValidation: Readonly<{ validateLanguageConfig(value: unknown): GuardiValidationResult; validateLanguageCatalog(entries: unknown): GuardiValidationResult }>;
}


type GuardiStudySkillKey = 'recognition' | 'translation' | 'listening' | 'sentenceBuilding' | 'writing' | 'conversation';

interface GuardiStudySkillStats {
    attempts: number;
    correct: number;
    incorrect: number;
    sessions: number;
}

type GuardiStudySkillStatsMap = Record<GuardiStudySkillKey, GuardiStudySkillStats>;

interface GuardiStudyActivityRecordsApi {
    readonly skillKeys: readonly GuardiStudySkillKey[];
    dateKey(value?: Date | number | string | null): string;
    isDateKey(value: unknown): boolean;
    previousDateKey(value?: Date | number | string | null): string;
    isObject(value: unknown): value is Record<string, unknown>;
    safeCount(value: unknown): value is number;
    defaultSkillStats(): GuardiStudySkillStatsMap;
    normalizeSkillStats(value: unknown): GuardiStudySkillStatsMap;
}

declare var StudyActivityRecords: Readonly<GuardiStudyActivityRecordsApi>;

interface Window {
    StudyActivityRecords: Readonly<GuardiStudyActivityRecordsApi>;
}


interface GuardiStudyHistoryDay {
    date: string;
    xp: number;
    lessons: number;
    reviews: number;
    attempts: number;
    correct: number;
    sessions: number;
}

interface GuardiStudyHistoryRecordsApi {
    validDateKey(value: unknown): value is string;
    safeCount(value: unknown): value is number;
    emptyDay(date: string): GuardiStudyHistoryDay;
    normalizeDay(value: unknown): GuardiStudyHistoryDay | null;
}

declare var StudyHistoryRecords: Readonly<GuardiStudyHistoryRecordsApi>;

interface Window {
    StudyHistoryRecords: Readonly<GuardiStudyHistoryRecordsApi>;
}


type GuardiStudyDailyGoal = 20 | 30 | 50 | 100;

interface GuardiStudyActivity {
    dailyGoal: GuardiStudyDailyGoal;
    todayDate: string;
    todayXp: number;
    todayLessons: number;
    todayReviews: number;
    lastStudyDate: string | null;
    currentStreak: number;
    longestStreak: number;
    skillStats: GuardiStudySkillStatsMap;
}

interface GuardiStudyActivityApi {
    readonly dailyGoals: readonly GuardiStudyDailyGoal[];
    readonly skillKeys: readonly GuardiStudySkillKey[];
    dateKey(value?: Date | number | string | null): string;
    createDefault(now?: Date | number | string | null): GuardiStudyActivity;
    normalize(value: unknown, now?: Date | number | string | null): GuardiStudyActivity;
    record(value: unknown, kind: 'points' | 'lesson' | 'review', amount: unknown, now?: Date | number | string | null): GuardiStudyActivity;
    setGoal(value: unknown, goal: unknown, now?: Date | number | string | null): GuardiStudyActivity;
    skillForExercise(type: unknown, hasAudio?: boolean): GuardiStudySkillKey | null;
    recordSkill(value: unknown, skill: GuardiStudySkillKey, isCorrect: boolean, now?: Date | number | string | null): GuardiStudyActivity;
    recordSkillSession(value: unknown, skill: 'writing' | 'conversation', now?: Date | number | string | null): GuardiStudyActivity;
    validateBackup(value: unknown, now?: Date | number | string | null): GuardiStudyActivity;
    currentStreak(value: unknown, now?: Date | number | string | null): number;
}

interface Window {
    StudyActivity: GuardiStudyActivityApi;
}


interface GuardiStudyLanguageSheetLanguage {
    readonly code: string;
    readonly name: string;
    readonly flag: string;
    readonly available: boolean;
}

interface GuardiStudyLanguageSheetProgress {
    readonly total?: number;
    readonly completed?: number;
    readonly percent?: number;
}

interface GuardiStudyLanguageSheetLevel {
    readonly id: string;
}

interface GuardiStudyLanguageSheetContext {
    readonly languages?: readonly (GuardiStudyLanguageSheetLanguage | null | undefined)[];
    readonly active?: GuardiStudyLanguageSheetLanguage | null;
    readonly level?: GuardiStudyLanguageSheetLevel | null;
    readonly progress?: GuardiStudyLanguageSheetProgress | null;
    readonly onSelect?: (languageCode: string) => void;
}

interface Window {
    renderStudyLanguageSheetView(context?: GuardiStudyLanguageSheetContext | null): boolean;
}


/** Vocabulary entry indexed by the word-meaning popup. */
interface GuardiWordMeaningEntry {
    readonly id: string;
    readonly text: string;
    readonly translation: string;
    readonly example: string;
    readonly exampleTranslation: string;
    readonly locale: string;
}

interface GuardiTapTranslationTextUtilsApi {
    normToken(value: unknown, locale?: string): string;
}

interface GuardiSrsEngineApi {
    activeQueue: GuardiSrsQueueItem[];
    currentIndex: number;
    sessionStats: { correct: number; incorrect: number };
    sessionNumber: number;
    maxSessionItems: number;
    isGrading: boolean;
    getA1Vocabulary(): GuardiSrsWord[];
    markForReview(wordId: string): Promise<boolean>;
    recordAttempt(wordId: string, quality: number): Promise<void>;
    getDuplicateWordIds(wordId: string): Promise<string[]>;
    getMergedSrsItem(wordId: string): Promise<GuardiMutableSrsRecord | null>;
    saveAttemptForDuplicateWords(wordId: string, item: GuardiMutableSrsRecord): Promise<void>;
    getDueItems(): Promise<GuardiSrsDueItem[]>;
    startSession(wordIds?: string[] | null): Promise<void>;
    renderCard(): void;
    exitSession(): void;
    updateDashboardAfterExit(): Promise<void>;
    revealAnswer(): void;
    submitGrade(grade: number): Promise<void>;
}

interface GuardiAppSrsViewApi {
    updateSrsView: () => void | Promise<void>;
    recordStudyActivity: (kind: string, amount: number) => Promise<unknown>;
    addXp: (amount: number) => void;
}

interface Window {
    TapTranslationTextUtils: Readonly<GuardiTapTranslationTextUtilsApi>;
    SRSEngine?: GuardiSrsEngineApi;
    getTapTranslationVocabulary?: () => GuardiAdaptedVocabulary[];
    refreshWordTranslationIndex?: () => void;
}

declare var TapTranslationTextUtils: Readonly<GuardiTapTranslationTextUtilsApi>;
declare var SRSEngine: GuardiSrsEngineApi | undefined;
declare var App: GuardiAppSrsViewApi | undefined;


interface GuardiSrsQualityAggregate {
    lastQuality?: number | null;
    lastQualityReviewedAt?: number;
    [key: string]: unknown;
}

interface GuardiSrsQualityRecord {
    readonly lastReviewed?: number;
    readonly lastQuality?: number;
}

interface GuardiSrsAggregationUtilsApi {
    normalizeSrsCount(value: unknown): number;
    updateLatestSrsQuality(
        aggregate: GuardiSrsQualityAggregate | null | undefined,
        record: GuardiSrsQualityRecord | null | undefined
    ): GuardiSrsQualityAggregate | null | undefined;
    earliestValidTimestamp(current: unknown, candidate: unknown): number | null;
}

interface Window {
    SrsAggregationUtils: Readonly<GuardiSrsAggregationUtilsApi>;
}


interface GuardiSrsRecord {
    readonly attempts?: number;
    readonly correct?: number;
    readonly incorrect?: number;
    readonly lastReviewed?: number | null;
    readonly interval?: number;
    readonly repetition?: number;
    readonly efactor?: number;
    readonly nextReview?: number | null;
    readonly savedForReview?: boolean;
    readonly markedAt?: number | null;
    readonly lastQuality?: number | null;
    readonly wordId?: string;
}

type GuardiMutableSrsRecord = { -readonly [Key in keyof GuardiSrsRecord]: GuardiSrsRecord[Key] };

interface GuardiSrsRecordsApi {
    merge(records: unknown, wordId: string): (GuardiSrsRecord & { readonly wordId: string }) | null;
}

interface Window {
    SRSRecords: Readonly<GuardiSrsRecordsApi>;
}


interface GuardiWrittenResponseExercise {
    readonly type?: string;
    readonly answer?: string;
    readonly answerLanguage?: string;
    readonly answerLocale?: string;
    readonly acceptedAnswers?: readonly (string | { readonly text: string; readonly status?: string })[];
    readonly optionalWords?: readonly string[];
}

interface GuardiWrittenResponseResult {
    readonly status: 'correct' | 'typo' | 'incorrect';
    readonly normalizedInput: string;
    readonly expected: string;
    readonly correction?: string;
    readonly difference?: { readonly input: string; readonly expected: string };
}

interface GuardiWrittenResponseLogEntry {
    exerciseId?: string;
    normalizedText?: string;
    type?: string;
    count?: number;
    date?: string;
    originalText?: string;
    [key: string]: unknown;
}

interface GuardiWrittenResponseApi {
    readonly STORAGE_KEY: string;
    readonly LIMIT: number;
    normalize(value: unknown, language?: string): string;
    compare(input: unknown, exercise: GuardiWrittenResponseExercise): GuardiWrittenResponseResult;
    read(): GuardiWrittenResponseLogEntry[];
    record(entry: GuardiWrittenResponseLogEntry): void;
    recordResult(result: GuardiWrittenResponseResult, entry: GuardiWrittenResponseLogEntry): void;
    recordIssue(entry: GuardiWrittenResponseLogEntry): void;
    clear(): void;
    exportLog(): void;
    clearWithConfirmation(): void;
}

interface Window {
    WrittenResponse: Readonly<GuardiWrittenResponseApi>;
}


/** Additional browser APIs used by the audio and tap-translation runtime. */
interface GuardiTapTranslationTextUtilsApi {
    escapeHtml(value: unknown): string;
    wordTokens(value: unknown): RegExpMatchArray[];
    normToken(value: unknown, locale?: string): string;
}

interface GuardiAppSrsViewApi {
    recordSkillSession?: (skill: 'writing' | 'conversation') => GuardiStudyActivity;
}

interface GuardiAudioEngineApi {
    synth: SpeechSynthesis | null;
    voices: GuardiAudioVoice[];
    activeLanguageVoice: GuardiAudioVoice | null;
    selectedVoice: GuardiAudioVoice | null;
    voicePreference: string;
    currentAudio: HTMLAudioElement | null;
    rate: number;
    lessonLabelObserver?: MutationObserver;
    getLanguageConfig(): GuardiLanguageConfig;
    matchesActiveLanguage(voice: GuardiAudioVoice): boolean;
    voicePriority(voice: GuardiAudioVoice): number;
    getActiveLanguageVoices(): GuardiAudioVoice[];
    voiceKey(voice: GuardiAudioVoice): string;
    hashText(text: unknown): string | null;
    stopCurrentAudio(): void;
    setRate(value: unknown, persist?: boolean): boolean;
    renderVoiceOptions(): void;
    updateVoiceStatus(): void;
    refreshVoices(): void;
    setVoice(value: unknown, persist?: boolean): boolean;
    localizeCourseLabels(): void;
    observeCourseLabels(): void;
    init(): void;
    speakWithDeviceVoice(text: string): boolean;
    playRecorded(text: string): boolean;
    speak(text: unknown): boolean;
    testVoice(): boolean;
}

interface GuardiPronunciationRecognitionResult {
    readonly isFinal: boolean;
    readonly length: number;
    [index: number]: { readonly transcript: string };
}

interface GuardiPronunciationRecognitionEvent {
    readonly results: ArrayLike<GuardiPronunciationRecognitionResult>;
}

interface GuardiSpeechRecognitionLike {
    lang: string;
    continuous: boolean;
    interimResults: boolean;
    maxAlternatives: number;
    onresult: ((event: GuardiPronunciationRecognitionEvent) => void) | null;
    onerror: ((event: { error: string }) => void) | null;
    onend: (() => void) | null;
    start(): void;
    abort(): void;
}

type GuardiSpeechRecognitionConstructor = new () => GuardiSpeechRecognitionLike;

interface GuardiPronunciationEngineApi {
    stop(): void;
    start(targetText: string, status: HTMLElement, button?: HTMLButtonElement | null): void;
}

interface Window {
    AudioEngine: GuardiAudioEngineApi;
    PronunciationEngine: GuardiPronunciationEngineApi;
    SpeechRecognition?: GuardiSpeechRecognitionConstructor;
    webkitSpeechRecognition?: GuardiSpeechRecognitionConstructor;
}


interface GuardiCourseUnit {
    id: string;
    title: string;
    lessons?: readonly unknown[];
    vocab?: readonly unknown[];
    [key: string]: unknown;
}

interface GuardiCourseLevel {
    id: string;
    units: readonly GuardiCourseUnit[];
    totalUnits?: number;
    [key: string]: unknown;
}

interface GuardiCourseUnitProgress {
    completed: boolean;
    lessons: readonly GuardiUnitLesson[];
    completedLessonCount: number;
    allLessonsComplete: boolean;
    requiresAssessment: boolean;
    approved: boolean;
}

interface GuardiCourseRouteViewContext {
    selectedLearningLevel?: string;
    recentlyCompletedUnitId?: string | null;
    getVisibleLearningUnits(level: GuardiCourseLevel): readonly GuardiCourseUnit[];
    populateEmergencyUnitSelect(): void;
    updateJumpToCurrentVisibility(): void;
    openUnitSheet(unitId: string, trigger: EventTarget | null): void;
}

declare var CourseData: { levels: readonly GuardiCourseLevel[] };
declare var A2_RELEASE_ENABLED: boolean;
declare function getLearningLevels(): GuardiCourseLevel[];
declare var CurriculumLoader: { adaptVocabulary(word: unknown, language: string): GuardiAdaptedVocabulary | null };
declare var LessonEngine: GuardiLessonEngineApi;


interface Window {
    getTapTranslationVocabulary?: () => GuardiAdaptedVocabulary[];
    renderTapTranslationSentence?: (phrase: unknown, language: string) => string;
    parseTapTranslationPrompt?: (prompt: unknown, language: string) => { label: string; phrase: string };
    parseTapMeaningPrompt?: (prompt: unknown) => { label: string; phrase: string } | null;
}

/** Existing IndexedDB facade used by runtime settings. */
interface GuardiBackupDatabaseData {
    language: string;
    srs: readonly { key: string; val: unknown }[];
    xp: unknown;
    completedUnits: unknown;
    completedLessons?: unknown;
    customUnits: unknown;
    syllabusPos: unknown;
    studyActivity?: unknown;
}

interface GuardiDatabaseApi {
    readonly dbName: string;
    readonly version: 1;
    db: IDBDatabase | null;
    activeLanguage: string;
    setActiveLanguage(code: string): void;
    scopedKey(store: string, key: unknown, language?: string): string;
    belongsToLanguage(store: string, key: unknown, language?: string): boolean;
    logicalKey(store: string, key: unknown, language?: string): string;
    init(): Promise<void>;
    set(store: string, key: unknown, value: unknown): Promise<void>;
    get(store: string, key: unknown): Promise<unknown>;
    getAll(store: string): Promise<GuardiSrsDueItem[]>;
    setMany(store: string, records: readonly { key: unknown; val: unknown }[]): Promise<void>;
    delete(store: string, key: unknown): Promise<void>;
    replaceBackupData(data: GuardiBackupDatabaseData): Promise<void>;
}
declare var DB: GuardiDatabaseApi;
declare function adaptSrsVocabulary(word: unknown, language: string): GuardiSrsWord | null;

interface Window {
    renderCourseRouteView: (this: GuardiCourseRouteViewContext) => void;
}

interface Window {
    skipWaiting(): Promise<void>;
    clients: Clients;
}

interface Window {
    PronunciationTextUtils: Readonly<{
        normalizeRecognizedSpeech(value: unknown, locale?: string): string;
    }>;
    ExerciseShuffle: Readonly<{
        shuffleArray<T>(items: readonly T[] | null | undefined, random?: () => number): T[];
        shuffleOrderWords(words: readonly string[], correctOrder?: readonly string[] | null, random?: () => number): string[];
    }>;
    UnitProgressUtils: Readonly<{
        unitLessonProgressKey(unitId: string | number | null | undefined, lessonIndex: number): string;
        isUnitAssessmentPassed(correct: number, total: number): boolean;
    }>;
}

interface GuardiSrsRecord { attempts?: number; correct?: number; incorrect?: number; lastReviewed?: number | null; interval?: number; repetition?: number; efactor?: number; nextReview?: number | null; savedForReview?: boolean; markedAt?: number | null; lastQuality?: number | null; wordId?: string; }
interface GuardiSrsRecordsApi { merge(records: unknown, wordId: string): (GuardiSrsRecord & { wordId: string }) | null; }
interface GuardiStudyHistoryRecordsApi { normalizeDay(value: unknown): GuardiStudyHistoryDay | null; emptyDay(date: string): GuardiStudyHistoryDay; safeCount(value: unknown): boolean; }
interface GuardiAdaptiveSkillUtilsApi {
 skillStatsForLanguage(profiles: unknown, language: string, supportedLanguages: readonly string[]): GuardiAdaptiveSkillProfile;
 weakestSkill(value: unknown): Omit<GuardiAdaptiveWeakestSkill, 'order'> | null;
 selectSkillLesson(skill: string, lessons: unknown): { unitId: string; lessonIndex: number; unitTitle?: string; title?: string } | null;
}
interface Window {
 SRSRecords: Readonly<GuardiSrsRecordsApi>;
 StudyHistoryRecords: Readonly<GuardiStudyHistoryRecordsApi>;
 StudyHistory?: GuardiStudyHistoryApi;
 AdaptiveSkillUtils: Readonly<GuardiAdaptiveSkillUtilsApi>;
}

interface GuardiSrsReviewHistory {
    attempts: number;
    incorrect: number;
    repetition: number;
    savedForReview: boolean;
    lastReviewed?: number | null;
    lastQuality: number | null;
}
type GuardiSrsReviewHistoryEntry = readonly [string, GuardiSrsReviewHistory];
interface GuardiSrsReviewWord {
    id: string | null;
    term: string;
    incorrect: number;
    attempts: number;
    repetition: number;
    savedForReview: boolean;
    lastQuality: number | null;
}
interface GuardiSrsReviewPrioritizationApi {
    rankSrsWordHistory(entries: readonly GuardiSrsReviewHistoryEntry[]): GuardiSrsReviewHistoryEntry[];
    buildSrsReviewWordLists(entries: readonly GuardiSrsReviewHistoryEntry[], vocabulary: readonly GuardiAdaptedVocabulary[]): {
        weakWords: GuardiSrsReviewWord[];
        isolatedWords: GuardiSrsReviewWord[];
    };
}
interface Window {
    SrsReviewPrioritization: Readonly<GuardiSrsReviewPrioritizationApi>;
}

interface GuardiSrsVocabularyUtilsApi {
    adaptSrsVocabulary(
        word: unknown,
        language: string,
        adaptVocabulary: (word: unknown, language: string) => GuardiAdaptedVocabulary | null
    ): GuardiAdaptedVocabulary | null;
    getUniqueLearningVocabulary(
        levels: readonly GuardiCourseLevel[],
        language: string,
        adaptVocabulary: (word: unknown, language: string) => GuardiAdaptedVocabulary | null
    ): unknown[];
}
interface Window {
    SrsVocabularyUtils: Readonly<GuardiSrsVocabularyUtilsApi>;
}

declare var UnitProgressUtils: Readonly<{
    unitLessonProgressKey(unitId: string | number | null | undefined, lessonIndex: number): string;
    isUnitAssessmentPassed(correct: number, total: number): boolean;
}>;
declare var ExerciseShuffle: Readonly<{
    shuffleArray<T>(items: T[]): T[];
    shuffleOrderWords(words: readonly string[], correctOrder?: readonly string[] | null, random?: () => number): string[];
}>;




interface GuardiLessonExercise {
    id?: string;
    vocabId?: string;
    type?: string;
    prompt?: string;
    options?: string[];
    answer?: string | number;
    correctOrder?: string[];
    modelAnswer?: string;
    pairs?: GuardiMatchingPair[];
    words?: string[];
    audioText?: string;
    explanation?: string;
    answerLocale?: string;
    targetLocale?: string;
    direction?: string;
    hint?: string;
    _auditExerciseId?: string;
    _firstAttempted?: boolean;
    _r?: boolean;
}
interface GuardiLessonAppApi {
    xp: number;
    completedLessons: string[];
    completedUnits: string[];
    studyActivity: GuardiStudyActivity;
    switchView(view: string): void;
    recordSkillActivity(skill: GuardiStudySkillKey, isCorrect: boolean): Promise<unknown>;
    escapeHtml(value: unknown): string;
    markUnitCompleted(unitId: string): Promise<void>;
    addXp(amount: number): void;
    recordStudyActivity(kind: string, amount: number): Promise<unknown>;
    renderCourseRoute(): void;
}
interface GuardiLessonCurriculumLoaderApi {
    adaptExercise(exercise: unknown, language: string): GuardiLessonExercise | null;
    adaptMatchingPairs(vocabulary: readonly unknown[], language: string): GuardiMatchingPair[];
    adaptVocabulary(word: unknown, language: string): GuardiAdaptedVocabulary | null;
}
interface GuardiLessonSrsEngineApi {
    recordAttempt(wordId: string, quality: number): Promise<void>;
}
interface GuardiLessonEngineApi {
    currentUnit: GuardiCourseUnit;
    currentLesson: GuardiUnitLesson;
    queue: GuardiLessonExercise[];
    retry: GuardiLessonExercise[];
    intro: boolean;
    assessmentMode: boolean;
    assessmentCorrect: number;
    stepIndex: number;
    lessonIndex: number;
    selectedOption: number | null;
    userOrder: string[];
    matchSelection: { target: number | null; esp: number | null };
    matchSolved: Set<number>;
    matchMistakes: number;
    sessionXpStart: number;
    sessionExerciseCount: number;
    sessionAnswered: number;
    sessionCorrect: number;
    startUnitAssessment(unitId: string): void;
    startUnitById(id: string, requestedLessonIndex?: number): void;
    startUnit(unit: GuardiCourseUnit, lessonIndex?: number): void;
    requestExit(): void;
    vibrateFeedback(): void;
    exit(): void;
    recordFirstAttempt(exercise: GuardiLessonExercise, isCorrect: boolean): void;
    correctAnswerText(exercise: GuardiLessonExercise): string;
    reportCurrentExercise(button: HTMLButtonElement): void;
    sessionSummaryMarkup(): string;
    renderIntro(): void;
    renderStep(): void;
    stopPronunciationPractice(): void;
    startPronunciationPractice(): void;
    selectMc(index: number, button: HTMLButtonElement): void;
    pickWord(word: string, element: HTMLElement): void;
    selectMatch(side: 'target' | 'esp', index: number, button: HTMLButtonElement): void;
    checkMc(): void;
    checkTranslate(): void;
    checkWriting(): void;
    rateWriting(isCorrect: boolean): void;
    checkOrder(): void;
    showFeedback(isCorrect: boolean, explanation?: string, feedbackMessage?: string): void;
    nextStep(): void;
    finishUnit(): Promise<void>;
}
interface GuardiCourseUnit {
    grammar?: string;
    unitNumber?: number;
}
declare function getLevels(): GuardiCourseLevel[];
declare function getUnitProgressState(level: GuardiCourseLevel, unit: GuardiCourseUnit): GuardiCourseUnitProgress;
declare function isUnitUnlocked(level: GuardiCourseLevel, unit: GuardiCourseUnit): boolean;
declare function getGuidedWritingChecklist(exercise: GuardiLessonExercise, unit: GuardiCourseUnit | null): string[];
declare function syncLearningLevelAfterUnitCompletion(unitId: string): void;
declare function isA1Complete(completedUnits: readonly string[]): boolean;
declare function isB1Complete(completedUnits: readonly string[]): boolean;
declare function isPublishedB2Unit(unit: GuardiCourseUnit, level: GuardiCourseLevel): boolean;

interface GuardiAssessmentItem { id?: string; }


interface StudyDashboardModelApi {
    buildSkillLabels(data: Readonly<Record<string, unknown>>): Array<{ id: string; text: string }>;
}
interface Window {
    StudyDashboardModel: Readonly<StudyDashboardModelApi>;
}


interface NetworkStatusViewApi {
    render(documentRef: Document, online: boolean): void;
}
interface Window {
    NetworkStatusView: Readonly<NetworkStatusViewApi>;
}


interface GuardiCourseLevelPolicyApi {
    isLevelComplete(levels: readonly GuardiCourseLevel[], levelId: string, completedUnits: unknown): boolean;
    isPublishedB2Unit(unit: GuardiCourseUnit, level: GuardiCourseLevel): boolean;
    getLearningLevels<TLevel extends GuardiCourseLevel>(levels: readonly TLevel[], a2ReleaseEnabled: boolean): TLevel[];
    findCourseUnit(levels: readonly GuardiCourseLevel[], unitId: string): { level: GuardiCourseLevel; unit: GuardiCourseUnit } | null;
    getVisibleLearningUnits(level: GuardiCourseLevel | null | undefined): readonly GuardiCourseUnit[];
    getLearningLevelProgress(
        level: GuardiCourseLevel | null | undefined,
        getUnitProgressState: (level: GuardiCourseLevel, unit: GuardiCourseUnit) => GuardiCourseUnitProgress
    ): { total: number; completed: number; percent: number };
    getUnitUnlockMessage(level: GuardiCourseLevel, unit: GuardiCourseUnit, levels: readonly GuardiCourseLevel[]): string;
}
interface Window {
    CourseLevelPolicy: Readonly<GuardiCourseLevelPolicyApi>;
}


interface GuardiBackupValidationDependencies {
    isLanguageAvailable(language: string): boolean;
    levels: readonly {
        units: readonly { vocab?: readonly { id: string }[] }[];
    }[];
    legacySrsIdAliases: Readonly<Record<string, unknown>>;
    validateStudyActivity(value: unknown, now: Date): unknown;
    now?: () => Date;
    nowMs?: () => number;
}
interface GuardiValidatedBackupSrsValue {
    savedForReview: boolean;
    interval: number;
    repetition: number;
    efactor: number;
    nextReview: number;
    attempts: number;
    correct: number;
    incorrect: number;
    lastReviewed: number | null;
}
interface GuardiValidatedBackup {
    version: 3;
    language: string;
    xp: number;
    completedUnits: string[];
    completedLessons: string[];
    customUnits: unknown[];
    syllabusPos: number;
    srs: Array<{ key: string; val: GuardiValidatedBackupSrsValue }>;
    studyActivity: unknown;
}
interface GuardiBackupValidationApi {
    validateBackup(parsed: unknown, dependencies: GuardiBackupValidationDependencies): GuardiValidatedBackup;
}
interface Window {
    BackupValidation: Readonly<GuardiBackupValidationApi>;
}


interface GuardiBackupExportInput {
    language: string;
    xp: number;
    completedUnits: readonly string[];
    completedLessons: readonly string[];
    studyActivity: unknown;
    srs: readonly unknown[];
    exportedAt: string;
}
interface GuardiBackupExportPayload {
    readonly version: 3;
    readonly language: string;
    readonly customUnits: [];
    readonly syllabusPos: 0;
    readonly xp: number;
    readonly completedUnits: readonly string[];
    readonly completedLessons: readonly string[];
    readonly studyActivity: unknown;
    readonly srs: readonly unknown[];
    readonly exportedAt: string;
}
interface GuardiBackupExportApi {
    createBackupPayload(input: GuardiBackupExportInput): GuardiBackupExportPayload;
}
interface Window {
    BackupExport: Readonly<GuardiBackupExportApi>;
}

interface GuardiSrsDashboardAggregationApi {
    aggregateSrsRecords(
        records: readonly unknown[],
        validWordIds: ReadonlySet<string>,
        vocabularyById: ReadonlyMap<string, { text?: unknown } | null | undefined>
    ): Map<string, GuardiSrsWordAggregate>;
}
interface GuardiSrsWordAggregate {
    attempts: number;
    correct: number;
    incorrect: number;
    repetition: number;
    savedForReview: boolean;
    lastQuality: number | null;
    lastQualityReviewedAt: number | null;
    lastReviewed?: number | null;
    seenStates: Set<string>;
}
interface Window {
    SrsDashboardAggregation: Readonly<GuardiSrsDashboardAggregationApi>;
}

interface GuardiSrsDashboardSummaryInput {
    readonly attempts: number;
    readonly correct: number;
    readonly incorrect: number;
    readonly repetition: number;
    readonly savedForReview: boolean;
}
interface GuardiSrsDashboardSummary {
    readonly totalVocab: number;
    readonly trackedVocab: number;
    readonly mastered: number;
    readonly masteredPercent: number;
    readonly attempts: number;
    readonly correct: number;
    readonly accuracyLabel: string;
    readonly needsPractice: number;
    readonly savedForReview: number;
}
interface GuardiSrsDashboardSummaryApi {
    buildSummary(records: readonly GuardiSrsDashboardSummaryInput[], totalVocabulary: number): GuardiSrsDashboardSummary;
}
interface Window {
    SrsDashboardSummary: Readonly<GuardiSrsDashboardSummaryApi>;
}

interface GuardiUnitPathNoticeViewApi {
    render(documentRef: Document, message: string): void;
    hide(documentRef: Document): void;
}
interface Window {
    UnitPathNoticeView: Readonly<GuardiUnitPathNoticeViewApi>;
}


interface LearningToolPanelViewApi {
    toggle(documentRef: Document, id: string): void;
}
interface Window {
    LearningToolPanelView: Readonly<LearningToolPanelViewApi>;
}


interface LearningLevelSelectionLevel { id: string; units?: readonly unknown[]; [key: string]: unknown; }
interface LearningLevelSelectionCurriculum extends LearningLevelSelectionLevel { units: readonly unknown[]; }
interface LearningLevelSelectionApi {
    select(input: {
        levels: readonly LearningLevelSelectionLevel[]; levelId: string; a2ReleaseEnabled: boolean;
        loads: Map<string, Promise<LearningLevelSelectionCurriculum>>;
        getRequestId(): number; setRequestId(value: number): void;
        getActiveLanguage(): string;
        loadCurriculum(language: string, levelId: string): Promise<LearningLevelSelectionCurriculum>;
        setLoadedLevel(index: number, curriculum: LearningLevelSelectionCurriculum): void;
        getStatusElement(): HTMLElement | null; renderSheet(): void; setSelectedLevel(levelId: string): void;
        closeSheet(): void; renderRoute(): void; scrollToCurrentUnit(): void;
    }): Promise<boolean>;
}
interface Window { LearningLevelSelection: Readonly<LearningLevelSelectionApi>; }

interface GuardiBackupImportActionsApi {
    importProgress(input: {
        event: Event;
        validateBackup(parsed: unknown): GuardiValidatedBackup;
        confirmRestore(): boolean;
        replaceBackupData(backup: GuardiValidatedBackup): Promise<unknown>;
        setActiveLanguage(language: string): Promise<unknown>;
        applyBackup(backup: GuardiValidatedBackup): void;
        alert(message: string): void;
        reload(): void;
    }): void;
}
interface Window { BackupImportActions: Readonly<GuardiBackupImportActionsApi>; }

interface GuardiBackupExportActionsApi {
    exportProgress(input: {
        getState(): {
            language: string;
            xp: number;
            completedUnits: readonly string[];
            completedLessons: readonly string[];
            studyActivity: unknown;
            exportedAt: string;
        };
        getSrs(): Promise<readonly unknown[]>;
        createBackupPayload(input: {
            language: string;
            xp: number;
            completedUnits: readonly string[];
            completedLessons: readonly string[];
            studyActivity: unknown;
            srs: readonly unknown[];
            exportedAt: string;
        }): unknown;
        download(payload: unknown): void;
    }): Promise<void>;
}
interface Window { BackupExportActions: Readonly<GuardiBackupExportActionsApi>; }

interface GuardiResetDataActionsApi {
    resetAllData(input: {
        confirmReset(): boolean;
        clearStudyHistory(): void;
        deleteDatabase(): IDBOpenDBRequest;
        reload(): void;
    }): void;
}
interface Window { ResetDataActions: Readonly<GuardiResetDataActionsApi>; }

interface GuardiUnitJumpActionsApi {
    confirmUnitJump(input: {
        unitId: string | null;
        findCourseUnit(unitId: string): { level: { id: string }; unit: { id: string; title: string } } | null;
        a2ReleaseEnabled: boolean;
        showNotice(message: string): void;
        confirm(message: string): boolean;
        saveSkipId(unitId: string): void;
        setSelectedLevel(levelId: string): void;
        switchToRoute(): void;
        renderCourseRoute(): void;
        findReturnTrigger(unitId: string): unknown;
        openUnitSheet(unitId: string, returnTrigger: unknown): void;
    }): void;
}
interface Window { UnitJumpActions: Readonly<GuardiUnitJumpActionsApi>; }

interface GuardiCurriculumAccessApi {
    getLevels(levels: unknown): unknown[];
    isA1Complete(levels: unknown[], completedUnits: unknown): boolean;
    isB1Complete(levels: unknown[], completedUnits: unknown): boolean;
    isPublishedB2Unit(unit: unknown, level: unknown): boolean;
    getLearningLevels(levels: unknown[], a2ReleaseEnabled: boolean): unknown[];
    adaptSrsVocabulary(word: unknown, language: string, adaptVocabulary: (word: unknown) => unknown): unknown;
    getUniqueLearningVocabulary(levels: unknown[], language: string, adaptVocabulary: (word: unknown) => unknown, getUnique: (levels: unknown[], language: string, adapt: (word: unknown) => unknown) => unknown): unknown;
}
interface Window { CurriculumAccess: Readonly<GuardiCurriculumAccessApi>; }
