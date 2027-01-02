'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const database = fs.readFileSync(path.join(root, 'db.js'), 'utf8');
const lessonEngine = fs.readFileSync(path.join(root, 'lesson-engine.js'), 'utf8');
const routeSource = fs.readFileSync(path.join(root, 'course-route-view.js'), 'utf8');
const appAndRouteSource = html + '\n' + routeSource;
const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');

const progressionSource = fs.readFileSync(path.join(root, 'course-progression.js'), 'utf8');

test('primary navigation exposes exactly four requested destinations', () => {
    const nav = html.match(/<nav class="nav-bottom"[\s\S]*?<\/nav>/);
    assert.ok(nav, 'primary navigation exists');
    const labels = [...nav[0].matchAll(/<span>(Aprender|Repasar|Ayuda|Perfil)<\/span>/g)].map(match => match[1]);
    assert.deepEqual(labels, ['Aprender', 'Repasar', 'Ayuda', 'Perfil']);
    assert.equal((nav[0].match(/class="nav-btn/g) || []).length, 4);
});

test('dictionary and settings remain reachable; the retired pilot assessment is absent', () => {
    assert.match(html, /onclick="App\.switchView\('dict'\)">Abrir diccionario/);
    assert.match(html, /id="view-dict"[\s\S]*?onclick="App\.switchView\('ai'\)">← Ayuda/);
    assert.doesNotMatch(html, /view-assessment|Evaluación piloto/);
    assert.match(html, /id="view-profile"[\s\S]*?switchView\('settings'\)[\s\S]*?Ajustes y datos/);
});

test('compact top bar keeps study activity values and selected-level progress ring', () => {
    assert.match(html, /class="app-topbar"/);
    assert.match(html, /id="studyStreakText"/);
    assert.match(html, /id="studyDailyXpText"/);
    assert.match(html, /id="learningLevelTrigger"[^>]*aria-label="Cambiar nivel/);
    assert.match(appAndRouteSource, /levelProgressRing\.style\.setProperty\(/);
    assert.match(html, /id="studyLongestStreakText"/);
    assert.match(html, /id="totalExpBadge"/);
});

test('learning route keeps the supported writing tool and retires Indonesian-only conversation and AI tools', () => {
    const routeStart = html.indexOf('<main id="view-route"');
    const routeEnd = html.indexOf('</main>', routeStart);
    assert.ok(routeStart >= 0 && routeEnd > routeStart, 'learning route exists');
    const route = html.slice(routeStart, routeEnd + '</main>'.length);
    assert.ok(html.includes("App.openLearningToolFromSheet('writingPracticeDrawer')"), 'writing practice has a compact sheet entry');
    assert.ok(route.includes('id="writingPracticeDrawer"'), 'writing practice keeps its panel');
    assert.ok(route.includes('Cuaderno de escritura'), 'writing practice remains available');
    assert.doesNotMatch(html, /conversationPracticeDrawer|Conversaciones prácticas/);
    assert.doesNotMatch(html, /aiGeneratorDrawer|Generador de lecciones con IA|AIGen|SYLLABUS/);
    assert.equal(route.split('<details class="feature-drawer learning-tool-panel"').length - 1, 1);
    assert.ok(route.includes('id="courseContainer"'));
    assert.ok(html.includes('openLearningToolFromSheet(id)'));
});

test('compact level button opens a sheet for all course levels and defaults from current progress', () => {
    assert.match(html, /id="learningLevelTrigger"[^>]*aria-haspopup="dialog"[^>]*aria-controls="learningLevelSheetOverlay"/);
    assert.match(html, /id="learningLevelSheetOverlay"/);
    const levelSheetSource = fs.readFileSync(path.join(root, 'learning-level-sheet.js'), 'utf8');
    assert.match(html, /CourseData\.levels\.map\(level =>/);
    assert.match(levelSheetSource, /learning-level-sheet-row/);
    assert.match(levelSheetSource, /aria-current/);
    const completionPath = path.join(root, 'unit-completion-actions.js');
    if (fs.existsSync(completionPath)) {
        const completionActions = fs.readFileSync(completionPath, 'utf8');
        assert.match(html, /window\.UnitCompletionActions\.complete\(/);
        assert.match(completionActions, /input\.setSelectedLevelId\(input\.getCurrentLevelId\(\)\)/);
    } else {
        assert.match(html, /selectedLearningLevel = getCurrentLearningLevelId\(\)/);
    }
    assert.match(html, /\.level-progress-trigger\s*\{[^}]*min-width:78px[^}]*min-height:44px/);
    assert.match(html, /const A2_RELEASE_ENABLED = true/);
});

test('unit path groups official levels in sections of eight and draws numbered, completed and locked nodes', () => {
    assert.match(appAndRouteSource, /offset \+= 8/);
    assert.match(appAndRouteSource, /visibleUnits\.slice\(offset, offset \+ 8\)/);
    assert.match(appAndRouteSource, /node\.dataset\.pathState = state/);
    assert.match(appAndRouteSource, /node\.innerHTML = '<svg class="node-state-icon"/);
    assert.match(appAndRouteSource, /node\.innerHTML = '<svg class="node-progress-ring"/);
    assert.match(progressionSource, /function getUnitProgressState/);
    assert.match(progressionSource, /function isUnitUnlocked/);
    assert.match(css, /\.learning-unit-node\.node-completed[\s\S]*?background: #16834b/);
    assert.match(css, /\.learning-unit-node\.node-current[\s\S]*?background: var\(--accent\)/);
    assert.match(css, /\.learning-unit-node\.node-locked[\s\S]*?background: #e5e7eb/);
    assert.match(css, /\.learning-unit-node\.node-available/);
});

test('B2 shows implemented U1–U5, keeps later units as placeholders and preserves development restrictions', () => {
    const routeSource = fs.readFileSync(path.join(root, 'course-route-view.js'), 'utf8');
    const jumpViewSource = fs.readFileSync(path.join(root, 'current-unit-jump-view.js'), 'utf8');
    assert.match(html, /getVisibleLearningUnits\(level\)\s*\{\s*return CourseLevelPolicy\.getVisibleLearningUnits\(level\);/);
    assert.match(jumpViewSource, /const availableUnits = level\.id === 'B2' \? level\.units\.slice\(0, 5\) : level\.units/);
    assert.match(routeSource, /unit-path-coming-soon/);
    assert.match(routeSource, /Las demás unidades B2 todavía no están implementadas/);
    assert.match(routeSource, /unit-path-coming-soon-circle/);
    assert.ok(css.includes('.unit-path-coming-soon .unit-path-coming-soon-circle'));
    assert.match(progressionSource, /if \(level\.id === 'B2'\) \{[\s\S]*?const previousLevel = levels\[levelIndex - 1\]/);
    assert.match(progressionSource, /skipIds\.includes\(unit\.id\)/);
});

test('unit bottom sheet includes title, description, lesson progress, lesson CTA and grammar', () => {
    assert.match(html, /id="unitBottomSheet"[^>]*role="dialog"/);
    const unitSheetActions = fs.readFileSync(path.join(root, 'unit-sheet-open-actions.js'), 'utf8');
    assert.match(unitSheetActions, /id="unitSheetTitle"/);
    assert.match(unitSheetActions, /unit\.desc/);
    assert.match(unitSheetActions, /progress\.completedLessonCount/);
    assert.match(unitSheetActions, /Empezar lección /);
    assert.match(unitSheetActions, /Ver gramática/);
    assert.match(html, /handleUnitSheetBackdrop\(event\)/);
    assert.match(html, /event\.changedTouches\[0\]\.clientY - this\.unitSheetTouchStart > 80/);
    assert.match(html, /event\.key === 'Escape'/);
});

test('emergency jump requires confirmation and stores only a local skip identifier', () => {
    assert.match(html, /id="emergencyUnitJump"/);
    assert.match(html, /window\.UnitJumpActions\.confirmUnitJump\(\{/);
    assert.match(html, /confirm: message => window\.confirm\(message\)/);
    const jumpActions = fs.readFileSync(path.join(root, 'unit-jump-actions.js'), 'utf8');
    assert.match(jumpActions, /input\.confirm\('¿Saltar a '/);
    assert.match(jumpActions, /input\.saveSkipId\(found\.unit\.id\)/);
    assert.match(html, /localStorage\.setItem\('bahasaStudioUnitSkipId'/);
    assert.match(html, /localStorage\.getItem\('bahasaStudioUnitSkipId'/);
    assert.doesNotMatch(html, /putSetting\('unitSkip|DB\.set\('settings', 'unitSkip/);
});

test('current unit auto-scroll and floating return button use the actual viewport state', () => {
    assert.match(html, /scrollToCurrentUnit\(true\)/);
    assert.match(html, /id="jumpToCurrentUnitBtn"/);
    const scrollSource = fs.readFileSync(path.join(root, 'current-unit-scroll-actions.js'), 'utf8');
    assert.match(scrollSource, /getBoundingClientRect\(\)/);
    assert.match(html, /window\.addEventListener\('scroll'/);
});

test('mobile path controls preserve 44px minimum targets and responsive 360–400px layout', () => {
    assert.match(css, /min-width: 44px/);
    assert.match(css, /min-height: 44px/);
    assert.match(css, /@media \(max-width: 380px\)/);
    assert.match(css, /env\(safe-area-inset-bottom\)/);
});

test('lesson progress and JSON v3 import/export fields remain unchanged', () => {
    assert.match(lessonEngine, /getLessonApp\(\)\.completedLessons\.push\(lessonKey\)/);
    assert.match(lessonEngine, /DB\.set\('settings', 'completedLessons', getLessonApp\(\)\.completedLessons\)/);
    assert.match(html, /completedLessons: this\.completedLessons/);
    assert.match(database, /putSetting\('completedLessons', data\.completedLessons \|\| \[\]\)/);
    assert.match(html, /bahasaStudioUnitSkipId/);
    const manifest = fs.readFileSync(path.join(root, 'manifest.json'), 'utf8');
    const serviceWorker = fs.readFileSync(path.join(root, 'service-worker.js'), 'utf8');
    assert.match(manifest, /"display":\s*"standalone"/);
    assert.match(serviceWorker, /bahasa-studio-v3\.8\./);
});

test('selected-level progress ring and 14-day study history remain available', () => {
    assert.match(html, /id="learningLevelTrigger"[^>]*aria-label="Cambiar nivel/);
    assert.match(html, /id="studyDailyXpText"/);
    assert.match(html, /id="studyHistoryDashboard"/);
    assert.match(html, /id="studyHistoryChart"/);
    assert.match(css, /\.study-history-chart/);
});
