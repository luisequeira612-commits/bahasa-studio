html=open('index.html').read()
s=html.index('        function buildUnitAssessmentItems(unit) {')
e=html.index('        /* 3. AUDIO Y AUDIO FALLBACK */')
body=html[s:e].rstrip()+'\n'
body='\n'.join(l[8:] if l.startswith('        ') else l for l in body.split('\n'))
def rep(a,b,c=1):
    global body
    assert body.count(a)==c,(a,body.count(a))
    body=body.replace(a,b)
rep('buildUnitAssessmentItems(unit) {','buildUnitAssessmentItems(unit: GuardiCourseUnit | null | undefined): GuardiAssessmentItem[] {')
rep('buildUnitLessons(unit) {','buildUnitLessons(unit: GuardiCourseUnit | null | undefined): GuardiUnitLesson[] {')
rep('unit.vocab.map(word =>','(unit.vocab as readonly GuardiProgressionWord[]).map(word =>',2)
rep('.filter(entry => entry.vocabulary && entry.vocabulary.text && entry.vocabulary.translation);','.filter(isAdaptedEntry);',2)
rep('.flatMap(level => level.units)\n        .flatMap(entry => entry.vocab || []).map(word => [word.id, word]));','.flatMap(level => level.units)\n        .flatMap(entry => (entry.vocab || []) as readonly GuardiProgressionWord[]).map(word => [word.id, word] as const));')
rep('if (Array.isArray(unit.lessons) && unit.lessons.length) {\n        return unit.lessons.map','if (Array.isArray(unit.lessons) && unit.lessons.length) {\n        return (unit.lessons as readonly GuardiAuthoredLesson[]).map')
rep('.map(id => vocabularyById.get(id)).filter(Boolean)','.map(id => vocabularyById.get(id)).filter(isProgressionWord)',2)
rep('unit.exercises.slice() : [];','(unit.exercises as GuardiProgressionExercise[]).slice() : [];')
rep('newVocab: unit.vocab, reviewVocab: [],\n        vocab: unit.vocab, grammar: unit.grammar || \'\'','newVocab: unit.vocab as readonly GuardiProgressionWord[], reviewVocab: [],\n        vocab: unit.vocab as readonly GuardiProgressionWord[], grammar: (unit.grammar as string | undefined) || \'\'')
rep('function hasUnitFinalAssessment(level, unit) {','function hasUnitFinalAssessment(level: GuardiCourseLevel | null | undefined, unit: GuardiCourseUnit): boolean {')
rep('function getUnitProgressState(level, unit, completedUnits = App.completedUnits, completedLessons = App.completedLessons) {','function getUnitProgressState(level: GuardiCourseLevel | null | undefined, unit: GuardiCourseUnit,\n    completedUnits = progressionApp().completedUnits, completedLessons = progressionApp().completedLessons): GuardiCourseUnitProgress {')
rep('function getEmergencyUnitSkips() {','function getEmergencyUnitSkips(): string[] {')
rep('function isUnitUnlocked(level, unit, completedUnits = App.completedUnits, completedLessons = App.completedLessons, skipIds = getEmergencyUnitSkips()) {','function isUnitUnlocked(level: GuardiCourseLevel | null | undefined, unit: GuardiCourseUnit,\n    completedUnits = progressionApp().completedUnits, completedLessons = progressionApp().completedLessons,\n    skipIds = getEmergencyUnitSkips()): boolean {')
rep('function getCurrentLearningLevelId(completedUnits = App.completedUnits, completedLessons = App.completedLessons, skipIds = getEmergencyUnitSkips()) {','function getCurrentLearningLevelId(completedUnits = progressionApp().completedUnits,\n    completedLessons = progressionApp().completedLessons, skipIds = getEmergencyUnitSkips()): string {')
rep('function syncLearningLevelAfterUnitCompletion(unitId) {','function syncLearningLevelAfterUnitCompletion(unitId: string): boolean {')
rep('App.selectedLearningLevel =','progressionApp().selectedLearningLevel =')
head='''interface GuardiProgressionWord { id: string; [key: string]: unknown; }
interface GuardiProgressionExercise { vocabId?: string; [key: string]: unknown; }
interface GuardiAuthoredLesson {
    title?: string; objective?: string; grammar?: string;
    vocabIds?: string[]; reviewVocabIds?: string[]; exercises?: GuardiProgressionExercise[];
}
interface GuardiUnitLesson {
    index: number; title: string; grammar: string; exercises: GuardiProgressionExercise[];
    newVocab: readonly GuardiProgressionWord[]; reviewVocab: readonly GuardiProgressionWord[];
    vocab: readonly GuardiProgressionWord[];
}
interface GuardiAssessmentItem {
    vocabId: string; type: 'mc'; prompt: string; options: string[]; answer: number; explanation: string;
}
type GuardiAdaptedEntry = { word: GuardiProgressionWord; vocabulary: GuardiAdaptedVocabulary & { text: string; translation: string } };
type GuardiProgressionApp = { completedUnits: string[]; completedLessons: string[]; selectedLearningLevel: string };

function progressionApp(): GuardiProgressionApp {
    return App as unknown as GuardiProgressionApp;
}
function isAdaptedEntry(entry: { word: GuardiProgressionWord; vocabulary: GuardiAdaptedVocabulary | null }): entry is GuardiAdaptedEntry {
    return Boolean(entry.vocabulary && entry.vocabulary.text && entry.vocabulary.translation);
}
function isProgressionWord(word: GuardiProgressionWord | undefined): word is GuardiProgressionWord {
    return Boolean(word);
}

'''
open('src/course-progression.ts','w').write(head+body)
new=html[:s]+html[e:]
tag='    <script src="./unit-progress-utils.js"></script>\n'
assert new.count(tag)==1
new=new.replace(tag,tag+'    <script src="./course-progression.js"></script>\n')
open('index.html','w').write(new)
d=open('types/guardi.d.ts').read()
for l in ['declare function getCurrentLearningLevelId(): string;\n','declare function getUnitProgressState(level: GuardiCourseLevel, unit: GuardiCourseUnit): GuardiCourseUnitProgress;\n','declare function isUnitUnlocked(level: GuardiCourseLevel, unit: GuardiCourseUnit): boolean;\n','declare function getEmergencyUnitSkips(): string[];\n']:
    assert l in d; d=d.replace(l,'')
d+="""
declare var UnitProgressUtils: Readonly<{
    unitLessonProgressKey(unitId: string | number | null | undefined, lessonIndex: number): string;
    isUnitAssessmentPassed(correct: number, total: number): boolean;
}>;
declare var ExerciseShuffle: Readonly<{ shuffleArray<T>(items: T[]): T[] }>;
"""
a="    completedLessonCount: number;\n}"
assert d.count(a)==1
d=d.replace(a,"    completedLessonCount: number;\n    allLessonsComplete: boolean;\n    requiresAssessment: boolean;\n    approved: boolean;\n}")
open('types/guardi.d.ts','w').write(d)
def sub(f,a,b):
    s=open(f).read(); assert s.count(a)==1,(f,a); open(f,'w').write(s.replace(a,b))
f='tests/learning-path-progression.test.mjs'
sub(f,"const [indexSource, progressUtilsSource] = await Promise.all([","const [indexSource, progressUtilsSource, progressionSource] = await Promise.all([")
sub(f,"readFile(new URL('../unit-progress-utils.js', import.meta.url), 'utf8')","readFile(new URL('../unit-progress-utils.js', import.meta.url), 'utf8'),\n    readFile(new URL('../course-progression.js', import.meta.url), 'utf8')")
sub(f,"indexSource.slice(start, end) +","indexSource.slice(start, end) + progressionSource +")
f='tests/ui-redesign-phase-1.test.cjs'
s=open(f).read()
s=s.replace("assert.match(html, /function getUnitProgressState/);","assert.match(progressionSource, /function getUnitProgressState/);").replace("assert.match(html, /function isUnitUnlocked/);","assert.match(progressionSource, /function isUnitUnlocked/);")
i=s.index("test(")
s=s[:i]+"const progressionSource = fs.readFileSync(path.join(root, 'course-progression.js'), 'utf8');\n\n"+s[i:]
open(f,'w').write(s)
sub(f, "assert.match(html, /if \\(level\\.id === 'B2'\\)", "assert.match(progressionSource, /if \\(level\\.id === 'B2'\\)")
sub(f, "assert.match(html, /skipIds\\.includes", "assert.match(progressionSource, /skipIds\\.includes")
sub('tests/navigation-pills-view.test.cjs', r'unit-progress-utils\.js"><\/script>\s*<script>', r'unit-progress-utils\.js"><\/script>\s*<script src="\.\/course-progression\.js"><\/script>\s*<script>')
sub('tests/exercise-shuffle.test.cjs', "const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');", "const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8') +\n    fs.readFileSync(path.join(root, 'course-progression.js'), 'utf8');")
f='docs/WORK_STATE.md'
s=open(f).read(); i=s.index('\n## ')
entry="\n## Migración TypeScript — progresión del curso (27 dic 2026)\n\n- Extraídas del bloque inline de index.html las funciones de lecciones, evaluación final, desbloqueo y nivel actual a src/course-progression.ts (artefacto: course-progression.js). Sin cambios de comportamiento ni de persistencia.\n- Pendiente: el resto del inline (DB, SRSEngine, LessonEngine, App), scripts/*.mjs y tests/.\n"
open(f,'w').write(s[:i]+entry+s[i:])
