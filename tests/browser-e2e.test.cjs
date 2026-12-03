const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const crypto = require('node:crypto');
const path = require('node:path');
const { test, before, after } = require('node:test');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
let browser;

before(async () => {
  browser = await chromium.launch({ headless: true });
});

after(async () => {
  if (browser) await browser.close();
});

function startServer(overrides = {}) {
  const server = http.createServer((req, res) => {
    const pathname = new URL(req.url, 'http://127.0.0.1').pathname;
    const requested = pathname === '/' ? 'index.html' : decodeURIComponent(pathname.slice(1));
    const filename = path.resolve(root, requested);
    if (!filename.startsWith(root + path.sep) && filename !== path.join(root, 'index.html')) {
      res.writeHead(403).end('Forbidden');
      return;
    }
    fs.readFile(filename, (err, content) => {
      if (err) {
        res.writeHead(404).end('Not found');
        return;
      }
      const override = overrides[pathname];
      const responseContent = typeof override === 'function' ? override(content) : (override ?? content);
      const ext = path.extname(filename);
      const types = {
        '.html': 'text/html; charset=utf-8',
        '.js': 'text/javascript; charset=utf-8',
        '.json': 'application/json; charset=utf-8',
        '.css': 'text/css; charset=utf-8',
        '.svg': 'image/svg+xml'
      };
      res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream' });
      res.end(responseContent);
    });
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      resolve({ server, url: `http://127.0.0.1:${address.port}/` });
    });
  });
}
async function openLearningTool(page, drawerId) {
  const toolIds = ['aiGeneratorDrawer', 'writingPracticeDrawer', 'conversationPracticeDrawer'];
  const index = toolIds.indexOf(drawerId);
  if (index < 0) throw new Error('Unknown learning tool drawer: ' + drawerId);
  await page.locator('.unit-tools-trigger').first().click();
  await page.waitForFunction(() => !document.getElementById('learningToolsSheetOverlay').hidden);
  await page.locator('.learning-tool-sheet-row').nth(index).click();
  await page.waitForFunction(id => document.getElementById(id).open, drawerId);
}


test('real Chromium preserves progress on reload and safely imports valid/invalid backups', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();
  const dialogs = [];
  page.on('dialog', async dialog => {
    dialogs.push({ type: dialog.type(), message: dialog.message() });
    await dialog.accept();
  });

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db, null, { timeout: 15000 });

    await page.evaluate(async () => {
      await DB.set('settings', 'userXp', 12);
      await DB.set('settings', 'completedUnits', ['a1_u1']);
      await DB.set('srs', 'v27', {
        attempts: 3, correct: 2, incorrect: 1, interval: 6, repetition: 2,
        efactor: 2.5, nextReview: Date.now() + 86400000, lastReviewed: Date.now()
      });
      await DB.set('srs', 'v49', {
        attempts: 1, correct: 1, incorrect: 0, interval: 1, repetition: 1,
        efactor: 2.5, nextReview: Date.now() + 86400000, lastReviewed: Date.now()
      });
      // A backup for the active Indonesian course must not erase other
      // languages' namespaced SRS or course-specific settings.
      await DB.set('srs', 'pt-BR::v27', {
        attempts: 5, correct: 4, incorrect: 1, interval: 3, repetition: 1,
        efactor: 2.3, nextReview: Date.now() + 172800000, lastReviewed: Date.now()
      });
      await DB.set('srs', 'en::v27', {
        attempts: 8, correct: 6, incorrect: 2, interval: 5, repetition: 2,
        efactor: 2.1, nextReview: Date.now() + 259200000, lastReviewed: Date.now()
      });
      await DB.set('settings', 'pt-BR::userXp', 321);
    });

    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => App.xp === 12 && App.completedUnits.includes('a1_u1'));
    assert.equal(await page.evaluate(() => DB.get('settings', 'userXp')), 12);
    assert.deepEqual(await page.evaluate(() => DB.get('settings', 'completedUnits')), ['a1_u1']);
    assert.equal((await page.evaluate(() => DB.get('srs', 'v27'))).attempts, 3);

    const validBackup = {
      version: 3,
      xp: 77,
      completedUnits: ['a1_u2'],
      completedLessons: ['a1_u2::lesson-0'],
      customUnits: [],
      syllabusPos: 0,
      studyActivity: {
        dailyGoal: 50, todayDate: new Date().toISOString().slice(0, 10), todayXp: 25,
        todayLessons: 1, todayReviews: 3, lastStudyDate: new Date().toISOString().slice(0, 10),
        currentStreak: 4, longestStreak: 7
      },
      srs: [{
        key: 'v27',
        val: {
          attempts: 9, correct: 8, incorrect: 1, interval: 6, repetition: 2,
          efactor: 2.5, nextReview: Date.now() + 86400000, lastReviewed: Date.now(),
          savedForReview: true
        }
      }]
    };
    const navigation = page.waitForNavigation({ waitUntil: 'domcontentloaded' });
    await page.locator('#importFile').setInputFiles({
      name: 'bahasa_studio_backup.json', // legacy filename remains importable; validation uses JSON contents
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(validBackup))
    });
    await navigation;
    await page.waitForFunction(() => App.xp === 77 && App.completedUnits.includes('a1_u2'));
    assert.equal(await page.evaluate(() => DB.get('settings', 'userXp')), 77);
    assert.deepEqual(await page.evaluate(() => DB.get('settings', 'completedUnits')), ['a1_u2']);
    assert.equal((await page.evaluate(() => DB.get('settings', 'studyActivity'))).dailyGoal, 50,
      'backup restoration should preserve the daily XP goal');
    assert.equal((await page.evaluate(() => DB.get('settings', 'studyActivity'))).todayXp, 25,
      'backup restoration should preserve daily XP progress');
    const restoredSrs = await page.evaluate(() => DB.get('srs', 'v27'));
    assert.equal(restoredSrs.attempts, 9);
    assert.equal(restoredSrs.savedForReview, true,
      'restoring a backup must preserve the manual saved-for-review marker');
    assert.equal(await page.evaluate(() => DB.get('srs', 'v49')), null,
      'successful restore should replace old SRS records rather than leave stale entries');
    assert.equal((await page.evaluate(() => DB.get('srs', 'pt-BR::v27'))).attempts, 5,
      'restoring Indonesian data must preserve Portuguese namespaced SRS records');
    assert.equal((await page.evaluate(() => DB.get('srs', 'en::v27'))).attempts, 8,
      'restoring Indonesian data must preserve English namespaced SRS records');
    assert.equal(await page.evaluate(() => DB.get('settings', 'pt-BR::userXp')), 321,
      'restoring Indonesian data must preserve other languages course-specific settings');

    const beforeAbort = await page.evaluate(async () => ({
      xp: await DB.get('settings', 'userXp'),
      completed: await DB.get('settings', 'completedUnits'),
      studyActivity: await DB.get('settings', 'studyActivity'),
      srs: await DB.get('srs', 'v27')
    }));
    const abortResult = await page.evaluate(async () => {
      const database = DB.db;
      const realTransaction = database.transaction.bind(database);
      database.transaction = function (...args) {
        const tx = realTransaction(...args);
        if (Array.isArray(args[0]) && args[0].includes('srs') && args[0].includes('settings')) {
          const objectStore = tx.objectStore.bind(tx);
          tx.objectStore = function (name) {
            const store = objectStore(name);
            if (name === 'settings') queueMicrotask(() => {
              try { tx.abort(); } catch (_) {}
            });
            return store;
          };
        }
        return tx;
      };
      try {
        await DB.replaceBackupData({
          version: 3, xp: 88, completedUnits: ['a1_u3'], customUnits: [],
          syllabusPos: 0,
          srs: [{ key: 'v27', val: {
            attempts: 12, correct: 11, incorrect: 1, interval: 10, repetition: 3,
            efactor: 2.5, nextReview: Date.now() + 86400000, lastReviewed: Date.now()
          }}]
        });
        return { rejected: false };
      } catch (error) {
        return { rejected: true, message: String(error && error.message || error) };
      } finally {
        database.transaction = realTransaction;
      }
    });
    assert.equal(abortResult.rejected, true, 'real IndexedDB transaction abort must reject restoration');
    const afterAbort = await page.evaluate(async () => ({
      xp: await DB.get('settings', 'userXp'),
      completed: await DB.get('settings', 'completedUnits'),
      studyActivity: await DB.get('settings', 'studyActivity'),
      srs: await DB.get('srs', 'v27')
    }));
    assert.deepEqual(afterAbort, beforeAbort,
      'real IndexedDB abort must roll back both settings and SRS changes');

    const previousState = await page.evaluate(async () => ({
      xp: await DB.get('settings', 'userXp'),
      completed: await DB.get('settings', 'completedUnits'),
      studyActivity: await DB.get('settings', 'studyActivity'),
      srs: await DB.get('srs', 'v27')
    }));
    const dialogCountBeforeInvalidImport = dialogs.length;
    await page.locator('#importFile').setInputFiles({
      name: 'invalid-backup.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify({ version: 2, xp: 1 }))
    });
    await page.waitForFunction(() => document.querySelector('#importFile').value === '');
    assert.match(dialogs.slice(dialogCountBeforeInvalidImport).map(item => item.message).join(' '), /Error/i);
    const afterInvalid = await page.evaluate(async () => ({
      xp: await DB.get('settings', 'userXp'),
      completed: await DB.get('settings', 'completedUnits'),
      studyActivity: await DB.get('settings', 'studyActivity'),
      srs: await DB.get('srs', 'v27')
    }));
    assert.deepEqual(afterInvalid, previousState,
      'invalid import must not modify settings or SRS progress');
    assert.ok(dialogs.some(item => item.message.includes('restaurar esta copia')),
      'valid import should have asked for confirmation');
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('audio engine plays bundled Indonesian MP3 before using browser voice API', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();

  await page.addInitScript(() => {
    window.__spokenUtterances = [];
    window.__playedAudio = [];
    window.Audio = function (src) {
      this.src = src;
      this.playbackRate = 1;
      this.play = () => {
        window.__playedAudio.push({ src: this.src, rate: this.playbackRate });
        return Promise.resolve();
      };
      this.pause = () => {};
    };
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: {
        cancel() {},
        getVoices() { return [{ lang: 'id-ID', name: 'Mock Indonesian' }]; },
        speak(utterance) {
          window.__spokenUtterances.push({
            text: utterance.text,
            lang: utterance.lang,
            rate: utterance.rate,
            voice: utterance.voice ? utterance.voice.name : null
          });
        },
        onvoiceschanged: null
      }
    });
    window.SpeechSynthesisUtterance = function (text) { this.text = text; };
  });

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof AudioEngine !== 'undefined');
    await page.evaluate(async () => {
      // Seed and read the persisted preference before playback; app startup may
      // restore it asynchronously after AudioEngine first becomes available.
      await DB.set('settings', 'audioPlaybackRate', 0.85);
      const persistedRate = await DB.get('settings', 'audioPlaybackRate');
      AudioEngine.setRate(persistedRate, false);
      AudioEngine.init();
      AudioEngine.speak('Selamat pagi');
    });
    const result = await page.evaluate(() => ({
      utterances: window.__spokenUtterances,
      played: window.__playedAudio,
      configuredRate: AudioEngine.rate
    }));
    const hash = crypto.createHash('sha1').update('selamat pagi', 'utf8').digest('hex').slice(0, 12);
    assert.equal(result.utterances.length, 0, 'a bundled recording must be preferred over device TTS');
    assert.equal(result.played.length, 1);
    assert.equal(result.played[0].src, './audio/id/' + hash + '.mp3');
    assert.equal(result.played[0].rate, result.configuredRate,
      'bundled playback must respect the active persisted playback-rate preference');
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('tap-to-translate shows a vocabulary meaning and example in the lesson', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    await page.evaluate(() => LessonEngine.startUnitById('a1_u1'));
    await page.locator('#exerciseArea .card strong').first().waitFor();
    await page.locator('#exerciseArea .card strong').first().click();

    await page.locator('#wordMeaningPopup:not([hidden])').waitFor();
    assert.equal(await page.locator('#wordMeaningTerm').innerText(), 'Saya');
    assert.equal(await page.locator('#wordMeaningText').innerText(), 'Yo');
    assert.match(await page.locator('#wordMeaningExample').innerText(), /Saya makan\./);
    assert.match(await page.locator('#wordMeaningExample').innerText(), /Yo como\./);

    // The close control dismisses a known word's meaning.
    await page.locator('#wordMeaningClose').click();
    await page.waitForFunction(() => document.querySelector('#wordMeaningPopup')?.hidden === true);

    // Reopen a known word, then ensure an unknown word dismisses stale meaning.
    await page.locator('#exerciseArea .card strong').first().click();
    await page.locator('#wordMeaningPopup:not([hidden])').waitFor();
    await page.evaluate(() => {
      const target = document.querySelector('#exerciseArea .card');
      const unknown = document.createElement('span');
      unknown.id = 'unknownTapTranslationWord';
      unknown.textContent = 'zqvnotaword';
      target.append(' ', unknown);
    });
    await page.locator('#unknownTapTranslationWord').click();
    await page.waitForFunction(() => document.querySelector('#wordMeaningPopup')?.hidden === true);
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('lesson translation hints are tappable, contextual, and stay within a mobile viewport', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({
    serviceWorkers: 'block',
    viewport: { width: 320, height: 720 },
    isMobile: true,
    hasTouch: true
  });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);

    await page.evaluate(() => {
      const vocabulary = getUniqueLearningVocabulary();
      const greeting = vocabulary.find(word => word.id === 'v14');
      const pronoun = vocabulary.find(word => word.id === 'v2');
      LessonEngine.startUnit({
        id: 'tap-translation-test',
        title: 'Prueba de ayuda al toque',
        grammar: 'Prueba automatizada.',
        vocab: [greeting, pronoun].filter(Boolean),
        exercises: [{
          vocabId: 'v14',
          type: 'translate_es_id',
          prompt: 'Traduce al indonesio: «Encantado/a de conocerte»',
          answer: 'Senang bertemu denganmu',
          explanation: 'Prueba de expresión completa.'
        }, {
          vocabId: 'v2',
          type: 'translate_es_id',
          prompt: 'Traduce: «tú»',
          answer: 'Kamu',
          explanation: 'Prueba de palabra individual.'
        }, {
          vocabId: 'v14',
          type: 'translate_es_id',
          prompt: 'Traduce: setenta',
          answer: 'Tujuh puluh',
          explanation: 'La equivalencia existe en un ejercicio del curso.'
        }]
      });
    });
    await page.getByRole('button', { name: 'Comenzar' }).click();

    const phrase = page.getByRole('button', { name: 'Ver traducción de Encantado/a de conocerte' });
    await phrase.waitFor();
    await phrase.tap();
    const bubble = page.locator('#tapTranslationBubble');
    await bubble.waitFor({ state: 'visible' });
    assert.equal(await page.locator('#tapTranslationText').innerText(), 'Senang bertemu denganmu');

    const geometry = await page.evaluate(() => {
      const el = document.querySelector('#tapTranslationBubble');
      const rect = el.getBoundingClientRect();
      return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom,
        width: window.innerWidth, height: window.innerHeight };
    });
    assert.ok(geometry.left >= 0 && geometry.right <= geometry.width,
      'translation bubble must remain horizontally inside the viewport');
    assert.ok(geometry.top >= 0 && geometry.bottom <= geometry.height,
      'translation bubble must remain vertically inside the viewport');

    // Exercise the difficult case where the tapped phrase sits at the bottom edge.
    await phrase.tap();
    await page.waitForFunction(() => document.querySelector('#tapTranslationBubble').hidden);
    await page.evaluate(() => {
      const button = document.querySelector('.tap-translation-word');
      button.style.position = 'fixed';
      button.style.left = '100px';
      button.style.bottom = '0px';
      button.style.zIndex = '1300';
    });
    await phrase.tap();
    await bubble.waitFor({ state: 'visible' });
    const edgeGeometry = await page.evaluate(() => {
      const rect = document.querySelector('#tapTranslationBubble').getBoundingClientRect();
      return { top: rect.top, bottom: rect.bottom, height: window.innerHeight };
    });
    assert.ok(edgeGeometry.top >= 0 && edgeGeometry.bottom <= edgeGeometry.height,
      'translation bubble must stay inside the viewport even when the word is at the bottom edge');
    await page.evaluate(() => {
      const button = document.querySelector('.tap-translation-word');
      button.style.position = '';
      button.style.left = '';
      button.style.bottom = '';
      button.style.zIndex = '';
    });

    await phrase.tap();
    await page.waitForFunction(() => document.querySelector('#tapTranslationBubble').hidden);
    await phrase.tap();
    await bubble.waitFor({ state: 'visible' });
    await page.locator('#textAnswer').tap();
    await page.locator('#textAnswer').fill('Senang bertemu denganmu');
    await page.waitForFunction(() => document.querySelector('#tapTranslationBubble').hidden);
    assert.equal(await page.locator('#textAnswer').inputValue(), 'Senang bertemu denganmu',
      'the hint must not interfere with typing the answer');

    await page.evaluate(() => { LessonEngine.stepIndex = 1; LessonEngine.renderStep(); });
    const pronoun = page.getByRole('button', { name: 'Ver traducción de tú' });
    await pronoun.tap();
    await bubble.waitFor({ state: 'visible' });
    assert.equal(await page.locator('#tapTranslationText').innerText(), 'Kamu',
      'the current lesson vocabulary should disambiguate a short translation');

    await page.evaluate(() => { LessonEngine.stepIndex = 2; LessonEngine.renderStep(); });
    const numberPhrase = page.getByRole('button', { name: 'Ver traducción de setenta' });
    await numberPhrase.tap();
    await bubble.waitFor({ state: 'visible' });
    assert.equal(await page.locator('#tapTranslationText').innerText(), 'Tujuh puluh',
      'a full phrase may reuse the answer already authored in a course exercise');

    await page.evaluate(() => {
      const dia = getUniqueLearningVocabulary().find(word => word.id === 'v3');
      LessonEngine.startUnit({
        id: 'tap-translation-id-test',
        title: 'Prueba de ayuda al toque en indonesio',
        grammar: 'Prueba automatizada.',
        vocab: [dia].filter(Boolean),
        exercises: [{
          vocabId: 'v3',
          type: 'mc',
          prompt: '¿Qué significa «dia»?',
          options: ['Yo', 'Tú', 'Él / ella'],
          answer: 2,
          explanation: 'Dia puede significar él o ella.'
        }]
      });
    });
    await page.getByRole('button', { name: 'Comenzar' }).click();
    const indonesianWord = page.getByRole('button', { name: 'Ver traducción de dia' });
    await indonesianWord.tap();
    await bubble.waitFor({ state: 'visible' });
    assert.equal(await page.locator('#tapTranslationText').innerText(), 'Él / ella');
    assert.equal(await page.locator('.tap-translation-speaker').count(), 1,
      'Indonesian prompts retain a touch-friendly audio control');

    // Keyboard users can activate a word and dismiss its hint with Escape.
    // Close the touch-opened bubble first so Enter opens it rather than toggling it closed.
    await indonesianWord.tap();
    await page.waitForFunction(() => document.querySelector('#tapTranslationBubble').hidden);
    await indonesianWord.focus();
    await page.keyboard.press('Enter');
    await bubble.waitFor({ state: 'visible' });
    assert.equal(await page.locator('#tapTranslationText').innerText(), 'Él / ella');
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => document.querySelector('#tapTranslationBubble').hidden);

    await indonesianWord.tap();
    await bubble.waitFor({ state: 'visible' });
    await page.locator('#actionArea').tap();
    await page.waitForFunction(() => document.querySelector('#tapTranslationBubble').hidden);
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('service worker upgrades an old installed cache without clearing local progress', async () => {
  const currentIndex = fs.readFileSync(path.join(root, 'index.html'));
  const currentWorker = fs.readFileSync(path.join(root, 'service-worker.js'));
  const currentCacheMatch = currentWorker.toString().match(/const CACHE_NAME = '([^']+)'/);
  assert.ok(currentCacheMatch, 'the current service worker should declare its cache version');
  const currentCacheName = currentCacheMatch[1];
  const oldCacheName = currentCacheName.replace(/-v(\d+)\.(\d+)\.(\d+)$/, (_, major, minor, patch) =>
    `-v${major}.${minor}.${Number(patch) - 1}`);
  assert.notEqual(oldCacheName, currentCacheName, 'the simulated installed worker must use an older cache');
  const oldIndex = Buffer.from(currentIndex.toString().replace('<head>', '<head>\\n<!-- legacy-app-shell -->'));
  const oldWorker = Buffer.from(currentWorker.toString().replace(currentCacheName, oldCacheName));
  let servedVersion = 'old';
  const { server, url } = await startServer({
    '/': () => servedVersion === 'old' ? oldIndex : currentIndex,
    '/index.html': () => servedVersion === 'old' ? oldIndex : currentIndex,
    '/service-worker.js': () => servedVersion === 'old' ? oldWorker : currentWorker
  });
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller), null, { timeout: 15000 });
    await page.evaluate(async () => {
      await DB.set('settings', 'completedUnits', ['a2_u1']);
      await DB.set('settings', 'completedLessons', ['a2_u1::0']);
      await navigator.serviceWorker.ready;
    });
    await page.waitForFunction(async (cacheName) => (await caches.keys()).includes(cacheName), oldCacheName, { timeout: 15000 });
    assert.equal(await page.locator('html').evaluate(node => node.innerHTML.includes('legacy-app-shell')), true,
      'the first launch should use the simulated older installed shell');

    servedVersion = 'new';
    await page.evaluate(async () => {
      const controllerChanged = new Promise((resolve, reject) => {
        const timeout = setTimeout(() => reject(new Error('Service worker update did not claim the page within 15 seconds')), 15000);
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          clearTimeout(timeout);
          resolve();
        }, { once: true });
      });
      const registration = await navigator.serviceWorker.getRegistration();
      await registration.update();
      await controllerChanged;
    });
    await page.waitForFunction(async ({ current, old }) => {
      const keys = await caches.keys();
      return keys.includes(current) && !keys.includes(old);
    }, { current: currentCacheName, old: oldCacheName }, { timeout: 15000 });

    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined');
    assert.equal(await page.locator('html').evaluate(node => node.innerHTML.includes('legacy-app-shell')), false,
      'the next launch should use the new app shell');
    assert.deepEqual(await page.evaluate(() => DB.get('settings', 'completedUnits')), ['a2_u1']);
    assert.deepEqual(await page.evaluate(() => DB.get('settings', 'completedLessons')), ['a2_u1::0']);
    assert.equal(await page.evaluate(() => navigator.serviceWorker.controller !== null), true);
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('service worker serves the app and all Italian/French curriculum levels offline', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => 'serviceWorker' in navigator);
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
    });
    await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller), { timeout: 10000 });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined');

    await context.setOffline(true);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined');
    assert.equal(await page.title(), 'Guardi');
    assert.equal(await page.locator('body').isVisible(), true);
    assert.equal(await page.evaluate(() => typeof ConversationEngine !== 'undefined' && typeof StudyActivity !== 'undefined'), true,
      'the conversation and study activity modules must be available from the service-worker cache offline');
    const offlineStyles = await page.evaluate(() => {
      const stylesheet = document.querySelector('link[rel="stylesheet"][href="./styles.css"]');
      return {
        loaded: Boolean(stylesheet && stylesheet.sheet),
        fontFamily: getComputedStyle(document.body).fontFamily,
        backgroundColor: getComputedStyle(document.body).backgroundColor
      };
    });
    assert.equal(offlineStyles.loaded, true,
      'the extracted stylesheet must remain loaded after an offline navigation');
    assert.match(offlineStyles.fontFamily, /system-ui/,
      'the body font rule from styles.css must be applied offline');
    assert.equal(offlineStyles.backgroundColor, 'rgb(255, 255, 255)',
      'the active red-and-white theme background from styles.css must be applied offline');

    const offlineCourses = await page.evaluate(async () => {
      const catalog = {
        it: { A1: 24, A2: 24, B1: 50, B2: 50 },
        fr: { A1: 24, A2: 40, B1: 50, B2: 50 }
      };
      const report = [];
      for (const [language, levels] of Object.entries(catalog)) {
        for (const [level, totalUnits] of Object.entries(levels)) {
          const unitNumbers = Array.from({ length: totalUnits }, (_, index) => index + 1);
          const curriculum = await window.CurriculumLoader.loadUnits(language, level, unitNumbers);
          const invalidUnits = curriculum.units.filter(unit =>
            !Array.isArray(unit.lessons) || unit.lessons.length !== 5 ||
            unit.lessons.some(lesson => !Array.isArray(lesson.exercises) || lesson.exercises.length !== 12)
          );
          report.push({
            language,
            level,
            expectedUnits: totalUnits,
            loadedUnits: curriculum.units.length,
            invalidUnits: invalidUnits.length
          });
        }
      }
      return report;
    });
    assert.equal(offlineCourses.length, 8,
      'all four Italian and all four French levels must load after disconnecting the network');
    for (const course of offlineCourses) {
      assert.equal(course.loadedUnits, course.expectedUnits,
        course.language + ' ' + course.level + ' must load every declared unit offline');
      assert.equal(course.invalidUnits, 0,
        course.language + ' ' + course.level + ' must preserve five lessons and twelve exercises per lesson offline');
    }

    const offlineCurricula = await page.evaluate(async () => {
      const courses = [
        ['it', 'A1', 24], ['it', 'A2', 24], ['it', 'B1', 50], ['it', 'B2', 50],
        ['fr', 'A1', 24], ['fr', 'A2', 40], ['fr', 'B1', 50], ['fr', 'B2', 50]
      ];
      const loaded = [];
      for (const [language, level, unitCount] of courses) {
        const curriculum = await CurriculumLoader.loadUnits(
          language,
          level,
          Array.from({ length: unitCount }, (_, index) => index + 1)
        );
        loaded.push({
          language,
          level,
          units: curriculum.units.length,
          lessons: curriculum.units.reduce((count, unit) => count + (unit.lessons || []).length, 0)
        });
      }
      return loaded;
    });
    assert.deepEqual(offlineCurricula.map(course => course.units), [24, 24, 50, 50, 24, 40, 50, 50],
      'all Italian and French A1-B2 units must load from the service-worker cache offline');
    assert.deepEqual(offlineCurricula.map(course => course.lessons), [120, 120, 250, 250, 120, 200, 250, 250],
      'all Italian and French lessons must be reachable offline');
  } finally {
    await context.setOffline(false);
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('vocabulary mastery percentage uses unique words and requires four successful spaced reviews', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof SRSEngine !== 'undefined' && DB && DB.db);
    const sample = await page.evaluate(() => getUniqueLearningVocabulary().slice(0, 3).map(word => word.id));
    await page.evaluate(async ids => {
      const now = Date.now();
      await DB.set('srs', ids[0], {
        attempts: 4, correct: 4, incorrect: 0, interval: 30, repetition: 4,
        efactor: 2.5, nextReview: now + 86400000, lastReviewed: now
      });
      await DB.set('srs', ids[1], {
        attempts: 4, correct: 4, incorrect: 0, interval: 30, repetition: 4,
        efactor: 2.5, nextReview: now + 86400000, lastReviewed: now
      });
      await DB.set('srs', ids[2], {
        attempts: 3, correct: 3, incorrect: 0, interval: 6, repetition: 3,
        efactor: 2.5, nextReview: now + 86400000, lastReviewed: now
      });
    }, sample);

    await page.evaluate(async () => {
      App.switchView('srs');
      await App.updateSrsView();
    });
    const expected = await page.evaluate(() => {
      const total = getUniqueLearningVocabulary().length;
      return Math.round(2 / total * 100) + '%';
    });
    assert.equal(await page.locator('#statTotalVocab').innerText(),
      String(await page.evaluate(() => getUniqueLearningVocabulary().length)));
    assert.equal(await page.locator('#statMastered').innerText(), '2',
      'only words with four or more successful reviews should count as consolidated');
    assert.equal(await page.locator('#statMasteredPercent').innerText(), expected);
    assert.equal(await page.locator('#statMasteredProgress').evaluate(node => node.style.width), expected);
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('daily XP goals and study streaks persist across reloads', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof StudyActivity !== 'undefined' && DB && DB.db && App.studyActivity !== null);

    await page.evaluate(() => App.addXp(10));
    await page.waitForFunction(async () => {
      const activity = await DB.get('settings', 'studyActivity');
      return activity && activity.todayXp === 10 && activity.currentStreak === 1;
    });
    assert.equal(await page.locator('#studyStreakText').innerText(), '1 día');
    assert.equal(await page.locator('#studyDailyXpText').innerText(), 'Meta: 10/30 XP');

    await page.locator('.nav-btn').filter({ hasText: 'Perfil' }).click();
    await page.locator('#dailyXpGoal').selectOption('50');
    await page.waitForFunction(async () => (await DB.get('settings', 'studyActivity')).dailyGoal === 50);
    await page.evaluate(async () => {
      await App.recordStudyActivity('lesson', 0);
      await App.recordStudyActivity('review', 0);
    });
    await page.waitForFunction(async () => {
      const activity = await DB.get('settings', 'studyActivity');
      return activity && activity.todayLessons === 1 && activity.todayReviews === 1;
    });

    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && App.studyActivity && App.studyActivity.dailyGoal === 50);
    await page.locator('.nav-btn').filter({ hasText: 'Perfil' }).click();
    assert.equal(await page.locator('#dailyXpGoal').inputValue(), '50');
    assert.equal(await page.locator('#studyDailyXpText').innerText(), 'Meta: 10/50 XP');
    await page.evaluate(() => App.addXp(45));
    await page.waitForFunction(() => App.studyActivity && App.studyActivity.todayXp === 55);
    assert.equal(await page.locator('#studyDailyXpText').innerText(), 'Meta: 55 XP hoy');
    assert.match(await page.locator('#levelProgressRing').getAttribute('aria-label'), /nivel A1 seleccionado/);
    assert.equal(await page.locator('#studyStreakText').innerText(), '1 día');
    assert.equal(await page.locator('#studyLessonsTodayText').innerText(), '1 lección hoy');
    assert.equal(await page.locator('#studyReviewsTodayText').innerText(), '1 tarjeta repasada hoy');
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('learning screen keeps level selector and current unit visible at 360px and opens all three tools', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block', viewport: { width: 360, height: 780 } });
  const page = await context.newPage();
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && DB && DB.db &&
      document.querySelector('#courseContainer .learning-unit-node[data-path-state="current"]'));
    const layout = await page.evaluate(() => {
      const selector = document.getElementById('learningLevelTrigger').getBoundingClientRect();
      const current = document.querySelector('#courseContainer .learning-unit-node[data-path-state="current"]').getBoundingClientRect();
      return { height: innerHeight, selector: { top: selector.top, bottom: selector.bottom },
        current: { top: current.top, bottom: current.bottom }, scrollY };
    });
    assert.ok(layout.selector.top >= 0 && layout.selector.bottom <= layout.height,
      'the A1–B2 selector should fit in the first 360px-wide viewport');
    assert.ok(layout.current.top >= 0 && layout.current.bottom <= layout.height,
      'the current unit should be visible without a manual scroll');

    await openLearningTool(page, 'aiGeneratorDrawer');
    assert.equal(await page.locator('#aiGeneratorDrawer').evaluate(node => node.open), true);
    await page.locator('#syllabusSelector').waitFor({ state: 'visible' });
    await page.getByRole('button', { name: 'Generar siguiente lección' }).waitFor({ state: 'visible' });

    await openLearningTool(page, 'writingPracticeDrawer');
    await page.getByRole('button', { name: 'Abrir cuaderno de escritura' }).click();
    await page.waitForFunction(() => document.getElementById('view-writing-practice').classList.contains('active'));
    await page.getByRole('button', { name: 'Volver al curso' }).click();
    await page.waitForFunction(() => document.getElementById('view-route').classList.contains('active'));

    await openLearningTool(page, 'conversationPracticeDrawer');
    await page.getByRole('button', { name: 'Practicar conversaciones' }).waitFor({ state: 'visible' });
    assert.equal(await page.locator('#conversationPracticeDrawer').evaluate(node => node.open), true);
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('all A1 and A2 practical conversations support guided replies without changing learner progress', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();
  await page.addInitScript(() => { window.__conversationXssProbe = 0; });

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof ConversationEngine !== 'undefined' &&
      typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    const xpBefore = await page.evaluate(() => App.xp);
    const srsBefore = await page.evaluate(async () => (await DB.getAll('srs')).length);

    await openLearningTool(page, 'conversationPracticeDrawer');
    await page.getByRole('button', { name: 'Practicar conversaciones' }).click();
    assert.equal(await page.locator('[data-conversation-start]').count(), 9,
      'all six A1 and three A2 everyday situations should be available');

    const scenarioIds = ['greetings', 'restaurant', 'shopping', 'travel', 'friends', 'help',
      'organizar-evento', 'pengalaman-kerja', 'layanan-digital'];
    for (let scenarioIndex = 0; scenarioIndex < scenarioIds.length; scenarioIndex++) {
      const scenarioId = scenarioIds[scenarioIndex];
      await page.locator('[data-conversation-start="' + scenarioId + '"]').click();

      for (let turnIndex = 0; turnIndex < 3; turnIndex++) {
        if (scenarioIndex === 0 && turnIndex === 0) {
          const responsePayload = '<img src=x onerror="window.__conversationXssProbe=1">';
          await page.locator('[data-conversation-free]').click();
          await page.locator('#conversationFreeResponse').fill(responsePayload);
          await page.locator('[data-conversation-free-example]').click();
          const freeResponseProbe = await page.evaluate(() => {
            const area = document.getElementById('conversationPracticeArea');
            return {
              text: area.textContent,
              images: area.querySelectorAll('img[src="x"]').length,
              handlers: area.querySelectorAll('[onerror]').length,
              executed: window.__conversationXssProbe
            };
          });
          assert.ok(freeResponseProbe.text.includes(responsePayload),
            'the learner response should remain visible as text');
          assert.equal(freeResponseProbe.images, 0);
          assert.equal(freeResponseProbe.handlers, 0);
          assert.equal(freeResponseProbe.executed, 0);
          await page.locator('[data-conversation-guided]').click();

          await page.locator('[data-conversation-choice][data-correct="false"]').first().click();
          assert.match(await page.locator('#conversationFeedback').innerText(), /La respuesta adecuada es/,
            'an incorrect response should explain the better phrase');
        } else {
          await page.locator('[data-conversation-choice][data-correct="true"]').click();
        }
        await page.locator('[data-conversation-next]').click();
      }

      await page.getByRole('heading', { name: 'Conversación completada' }).waitFor();
      const expectedScore = scenarioIndex === 0 ? '2/2' : '3/3';
      assert.match(await page.locator('#conversationResultScore').innerText(), new RegExp(expectedScore),
        scenarioId + ' should calculate the correct conversation score');
      if (scenarioIndex === 0) {
        assert.match(await page.locator('#conversationPracticeArea').innerText(), /1 respuesta\(s\) libre\(s\) practicada\(s\)/,
          'the free response should be counted separately from the guided score');
      }
      if (scenarioIndex < scenarioIds.length - 1) {
        await page.locator('[data-conversation-back]').click();
      }
    }

    assert.equal(await page.evaluate(() => App.xp), xpBefore,
      'conversation practice should not award XP before the motivation stage');
    assert.equal(await page.evaluate(async () => (await DB.getAll('srs')).length), srsBefore,
      'conversation practice should not modify spaced-repetition records');
    await page.locator('#conversationPracticeArea [data-conversation-exit]').click();
    await page.waitForFunction(() => document.getElementById('view-route').classList.contains('active'));
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('main navigation opens each primary view and dictionary search filters Indonesian and Spanish text', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);

    const views = [
      { label: 'Aprender', id: 'route' },
      { label: 'Repasar', id: 'srs' },
      { label: 'Tutor', id: 'ai' },
      { label: 'Perfil', id: 'profile' }
    ];

    for (const view of views) {
      await page.locator('.nav-btn').filter({ hasText: view.label }).click();
      await page.locator('#view-' + view.id).waitFor({ state: 'visible' });
      assert.equal(await page.locator('#view-' + view.id).evaluate(el => el.classList.contains('active')), true,
        view.label + ' should activate its corresponding view');
    }

    // Secondary destinations remain available from their requested parent tabs.
    await page.locator('#view-profile button[onclick*="assessment"]').click();
    await page.locator('#view-assessment').waitFor({ state: 'visible' });
    await page.locator('#view-assessment button[onclick*="profile"]').click();
    await page.locator('#view-profile').waitFor({ state: 'visible' });
    await page.locator('#view-profile button[onclick*="settings"]').click();
    await page.locator('#view-settings').waitFor({ state: 'visible' });
    await page.locator('#view-settings button[onclick*="profile"]').click();
    await page.locator('#view-profile').waitFor({ state: 'visible' });

    // Dictionary is opened from Tutor rather than as a fifth bottom tab.
    await page.locator('.nav-btn').filter({ hasText: 'Tutor' }).click();
    await page.locator('#view-ai button[onclick*="dict"]').click();
    await page.locator('#view-dict').waitFor({ state: 'visible' });
    await page.locator('#dictSearch').fill('');
    const cards = page.locator('#dictContainer .card');
    assert.ok(await cards.count() > 0, 'dictionary should render vocabulary cards');

    await page.locator('#dictSearch').fill('Saya');
    const indonesianMatches = await cards.evaluateAll(items =>
      items.filter(card => getComputedStyle(card).display !== 'none' && card.innerText.includes('Saya')).length
    );
    assert.ok(indonesianMatches > 0, 'dictionary search should find Indonesian headwords/examples');

    await page.locator('#dictSearch').fill('Yo');
    const spanishMatches = await cards.evaluateAll(items =>
      items.filter(card => getComputedStyle(card).display !== 'none' && card.innerText.includes('Yo')).length
    );
    assert.ok(spanishMatches > 0, 'dictionary search should find Spanish translations/examples');

    await page.locator('#dictSearch').fill('zqvnotaword');
    const noMatches = await cards.evaluateAll(items =>
      items.filter(card => getComputedStyle(card).display !== 'none').length
    );
    assert.equal(noMatches, 0, 'unknown search should hide all non-matching dictionary cards');
    assert.deepEqual(pageErrors, [], 'navigation and dictionary search should not throw browser errors');
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('optional Indonesian pronunciation practice compares browser recognition without grading progress', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();

  await page.addInitScript(() => {
    window.__recognitionStarts = 0;
    window.SpeechRecognition = class {
      start() { window.__recognitionStarts++; window.__mockRecognition = this; }
      abort() { this.aborted = true; }
    };
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: { cancel() {}, getVoices() { return [{ lang: 'id-ID', name: 'Mock Indonesian' }]; }, speak() {}, onvoiceschanged: null }
    });
    window.SpeechSynthesisUtterance = function (text) { this.text = text; };
  });

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    await page.evaluate(() => LessonEngine.startUnit({
      id: 'pronunciation-test',
      title: 'Prueba de pronunciación',
      grammar: 'Prueba automatizada.',
      vocab: [{ id: 'pronunciation-word', idn: 'Pagi', esp: 'Mañana', ex: 'Selamat pagi.', exEsp: 'Buenos días.' }],
      exercises: [{
        vocabId: 'pronunciation-word', type: 'mc', prompt: 'Escucha y elige el significado',
        audioText: 'Selamat pagi', options: ['Buenos días', 'Buenas noches'], answer: 0, explanation: 'Buenos días.'
      }]
    }));
    await page.getByRole('button', { name: 'Comenzar' }).click();
    await page.getByRole('button', { name: 'Practicar pronunciación' }).click();
    await page.waitForFunction(() => window.__recognitionStarts === 1);
    assert.match(await page.locator('#pronunciationStatus').innerText(), /Escuchando/);
    await page.evaluate(() => {
      const interim = [{ transcript: 'Selamat' }];
      interim.isFinal = false;
      window.__mockRecognition.onresult({ results: [interim] });
      const partialFinal = [{ transcript: 'Selamat' }];
      partialFinal.isFinal = true;
      const nextInterim = [{ transcript: 'pagi' }];
      nextInterim.isFinal = false;
      window.__mockRecognition.onresult({ results: [partialFinal, nextInterim] });
    });
    assert.match(await page.locator('#pronunciationStatus').innerText(), /Te escucho: “Selamat pagi”/);
    await page.evaluate(() => {
      const firstFinal = [{ transcript: 'Selamat' }];
      firstFinal.isFinal = true;
      const lastFinal = [{ transcript: 'pagi' }];
      lastFinal.isFinal = true;
      window.__mockRecognition.onresult({ results: [firstFinal, lastFinal] });
      window.__mockRecognition.onend();
    });
    assert.match(await page.locator('#pronunciationStatus').innerText(), /frase reconocida coincide/);
    assert.equal(await page.evaluate(() => PronunciationEngine.activeRecognition === null), true);
    assert.equal(await page.evaluate(() => App.state?.xp || 0), 0,
      'speaking practice must not award XP or grade the exercise');
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('pronunciation practice degrades gracefully when speech recognition is unavailable', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();
  await page.addInitScript(() => {
    window.SpeechRecognition = undefined;
    window.webkitSpeechRecognition = undefined;
  });

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    await page.evaluate(() => LessonEngine.startUnit({
      id: 'pronunciation-fallback-test',
      title: 'Prueba alternativa',
      grammar: 'Prueba automatizada.',
      vocab: [{ id: 'fallback-word', idn: 'Pagi', esp: 'Mañana', ex: 'Selamat pagi.', exEsp: 'Buenos días.' }],
      exercises: [{
        vocabId: 'fallback-word', type: 'mc', prompt: 'Escucha y elige',
        audioText: 'Selamat pagi', options: ['Buenos días', 'Buenas noches'], answer: 0, explanation: 'Buenos días.'
      }]
    }));
    await page.getByRole('button', { name: 'Comenzar' }).click();
    await page.getByRole('button', { name: 'Practicar pronunciación' }).click();
    assert.match(await page.locator('#pronunciationStatus').innerText(), /no ofrece reconocimiento de voz/);
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('grading a listening answer immediately stops active microphone recognition', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();
  await page.addInitScript(() => {
    window.SpeechRecognition = class {
      start() { window.__activeRecognition = this; }
      abort() { window.__recognitionAborted = true; }
    };
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: { cancel() {}, getVoices() { return []; }, speak() {}, onvoiceschanged: null }
    });
    window.SpeechSynthesisUtterance = function (text) { this.text = text; };
  });

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    await page.evaluate(() => LessonEngine.startUnit({
      id: 'recognition-stop-test', title: 'Prueba de cierre', grammar: 'Prueba.',
      vocab: [{ id: 'stop-word', idn: 'Pagi', esp: 'Mañana', ex: 'Selamat pagi.', exEsp: 'Buenos días.' }],
      exercises: [{
        vocabId: 'stop-word', type: 'mc', prompt: 'Escucha', audioText: 'Selamat pagi',
        options: ['Buenos días', 'Buenas noches'], answer: 0, explanation: 'Correcto.'
      }]
    }));
    await page.getByRole('button', { name: 'Comenzar' }).click();
    await page.getByRole('button', { name: 'Practicar pronunciación' }).click();
    await page.waitForFunction(() => !!window.__activeRecognition);
    await page.getByRole('button', { name: 'Buenos días' }).click();
    await page.getByRole('button', { name: 'Comprobar' }).click();
    assert.equal(await page.evaluate(() => window.__recognitionAborted), true);
    assert.equal(await page.evaluate(() => PronunciationEngine.activeRecognition === null), true);
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('listen-and-type exercises support optional pronunciation practice against the spoken answer', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();

  await page.addInitScript(() => {
    window.__recognitionStarts = 0;
    window.SpeechRecognition = class {
      start() { window.__recognitionStarts++; window.__mockRecognition = this; }
      abort() { this.aborted = true; }
    };
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: { cancel() {}, getVoices() { return [{ lang: 'id-ID', name: 'Mock Indonesian' }]; }, speak() {}, onvoiceschanged: null }
    });
    window.SpeechSynthesisUtterance = function (text) { this.text = text; };
  });

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    await page.evaluate(() => LessonEngine.startUnit({
      id: 'listen-pronunciation-test',
      title: 'Prueba de escucha y pronunciación',
      grammar: 'Prueba automatizada.',
      vocab: [{ id: 'listen-pronunciation-word', idn: 'Pagi', esp: 'Mañana', ex: 'Selamat pagi.', exEsp: 'Buenos días.' }],
      exercises: [{
        vocabId: 'listen-pronunciation-word', type: 'listen',
        prompt: 'Escucha y escribe la frase', answer: 'Selamat pagi',
        explanation: 'Buenos días.'
      }]
    }));
    await page.getByRole('button', { name: 'Comenzar' }).click();
    await page.getByRole('button', { name: 'Practicar pronunciación' }).click();
    await page.waitForFunction(() => window.__recognitionStarts === 1);
    assert.match(await page.locator('#pronunciationStatus').innerText(), /Escuchando/);

    await page.evaluate(() => {
      const finalResult = [{ transcript: 'Selamat pagi' }];
      finalResult.isFinal = true;
      window.__mockRecognition.onresult({ results: [finalResult] });
      window.__mockRecognition.onend();
    });
    assert.match(await page.locator('#pronunciationStatus').innerText(), /frase reconocida coincide/);
    assert.equal(await page.evaluate(() => PronunciationEngine.activeRecognition === null), true);
    assert.equal(await page.evaluate(() => App.xp), 0,
      'pronunciation practice must not award XP or grade the listening exercise');
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('voice test plays a bundled recording when no Indonesian voice is installed', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();

  await page.addInitScript(() => {
    window.__spokenUtterances = [];
    window.__playedAudio = [];
    window.Audio = function (src) {
      this.src = src;
      this.playbackRate = 1;
      this.play = () => {
        window.__playedAudio.push(this.src);
        return Promise.resolve();
      };
      this.pause = () => {};
    };
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: {
        cancel() {},
        getVoices() { return []; },
        speak(utterance) { window.__spokenUtterances.push(utterance); },
        onvoiceschanged: null
      }
    });
    window.SpeechSynthesisUtterance = function (text) { this.text = text; };
  });

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof AudioEngine !== 'undefined');
    await page.evaluate(() => {
      AudioEngine.init();
      AudioEngine.testVoice();
    });
    const result = await page.evaluate(() => ({
      utterances: window.__spokenUtterances,
      played: window.__playedAudio,
      status: document.getElementById('voiceTestStatus').textContent
    }));
    const hash = crypto.createHash('sha1').update('terima kasih', 'utf8').digest('hex').slice(0, 12);
    assert.equal(result.utterances.length, 0);
    assert.deepEqual(result.played, ['./audio/id/' + hash + '.mp3']);
    assert.match(result.status, /Probando una grabación incluida/i);
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('A1 lesson progress is sequential and the final exam gates the next unit at 80 percent', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db &&
      Array.isArray(App.completedLessons) && Array.isArray(App.completedUnits) &&
      document.querySelector('.learning-unit-node[data-unit-id="a1_u1"]'));

    const firstNode = page.locator('.learning-unit-node[data-unit-id="a1_u1"]');
    const secondNode = page.locator('.learning-unit-node[data-unit-id="a1_u2"]');
    assert.equal(await firstNode.getAttribute('data-path-state'), 'current');
    assert.equal(await secondNode.getAttribute('data-path-state'), 'locked');

    await firstNode.click();
    await page.locator('#unitBottomSheet').waitFor({ state: 'visible' });
    assert.ok((await page.locator('#unitSheetContent').innerText()).includes('0/5'));
    await page.getByRole('button', { name: 'Empezar lección 1' }).click();
    await page.evaluate(() => { window.confirm = () => true; });
    await page.getByRole('button', { name: 'Salir de la lección' }).click();
    assert.equal(await page.evaluate(() => App.completedLessons.includes('a1_u1::0')), false,
      'leaving a lesson early must not record it as completed');

    await page.evaluate(async () => {
      App.completedLessons = ['a1_u1::0'];
      await DB.set('settings', 'completedLessons', App.completedLessons);
      App.closeUnitSheet();
      App.renderCourseRoute();
    });
    await firstNode.click();
    assert.ok((await page.locator('#unitSheetContent').innerText()).includes('1/5'));
    assert.ok(await page.getByRole('button', { name: 'Empezar lección 2' }).isVisible());

    await page.evaluate(async () => {
      const lessons = buildUnitLessons(CourseData.levels.find(level => level.id === 'A1').units[0]);
      App.completedLessons = lessons.map(lesson => 'a1_u1::' + lesson.index);
      await DB.set('settings', 'completedLessons', App.completedLessons);
      App.closeUnitSheet();
      App.renderCourseRoute();
    });
    await firstNode.click();
    await page.getByRole('button', { name: 'Hacer evaluación final' }).click();

    const answerCurrentQuestion = async correct => {
      const details = await page.evaluate(() => {
        const item = LessonEngine.queue[LessonEngine.stepIndex];
        return { answer: item.answer, options: item.options.length };
      });
      const selected = correct ? details.answer : (details.answer + 1) % details.options;
      await page.locator('.option-btn').nth(selected).click();
      await page.getByRole('button', { name: 'Comprobar' }).click();
      await page.getByRole('button', { name: 'Continuar' }).click();
    };

    const questionCount = await page.evaluate(() => LessonEngine.queue.length);
    const wrongCount = Math.ceil(questionCount * 0.3);
    for (let i = 0; i < questionCount; i++) await answerCurrentQuestion(i >= wrongCount);
    await page.waitForFunction(() => document.getElementById('exerciseArea').innerText.includes('Sigue practicando'));
    assert.equal(await page.evaluate(() => App.completedUnits.includes('a1_u1')), false);
    assert.equal(await secondNode.getAttribute('data-path-state'), 'locked');

    await page.getByRole('button', { name: 'Repetir prueba' }).click();
    const retryQuestionCount = await page.evaluate(() => LessonEngine.queue.length);
    for (let i = 0; i < retryQuestionCount; i++) await answerCurrentQuestion(true);
    await page.waitForFunction(() => document.getElementById('exerciseArea').innerText.includes('Prueba superada'));
    assert.match(await page.locator('#exerciseArea').innerText(), /Prueba superada/);
    assert.equal(await page.evaluate(() => App.completedUnits.includes('a1_u1')), true);
    const persistedApproval = await page.evaluate(async () => DB.get('settings', 'completedUnits'));
    assert.deepEqual(persistedApproval, ['a1_u1'],
      'passing the final assessment must persist unit approval in IndexedDB');

    await page.getByRole('button', { name: 'Continuar al camino' }).click();
    await page.waitForFunction(() => document.querySelector('.learning-unit-node[data-unit-id="a1_u2"]')?.dataset.pathState === 'current');
    assert.equal(await secondNode.getAttribute('data-path-state'), 'current');

    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => App.completedUnits.includes('a1_u1') &&
      document.querySelector('.learning-unit-node[data-unit-id="a1_u2"]')?.dataset.pathState === 'current');
    assert.equal(await secondNode.getAttribute('data-path-state'), 'current',
      'the next unit must remain unlocked after reloading the app');
    assert.deepEqual(await page.evaluate(async () => DB.get('settings', 'completedUnits')), ['a1_u1'],
      'the approved unit must remain persisted after reload');
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('Indonesian device voice selection persists and is used only when a recording is unavailable', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();
  await page.addInitScript(() => {
    window.__spokenVoices = [];
    window.__audioPlayback = { played: [], fail: true };
    window.Audio = function (src) {
      this.src = src;
      this.playbackRate = 1;
      this.play = () => {
        window.__audioPlayback.played.push(this.src);
        if (window.__audioPlayback.fail) {
          if (this.onerror) this.onerror();
          return Promise.reject(new Error('recording unavailable in this test'));
        }
        return Promise.resolve();
      };
      this.pause = () => {};
    };
    const voices = [
      { name: 'Mock Indonesian A', lang: 'id-ID', voiceURI: 'mock-id-a' },
      { name: 'Mock Indonesian B', lang: 'id-ID', voiceURI: 'mock-id-b' },
      { name: 'Mock English', lang: 'en-US', voiceURI: 'mock-en' }
    ];
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: {
        cancel() {},
        getVoices() { return voices; },
        speak(utterance) { window.__spokenVoices.push(utterance.voice ? utterance.voice.voiceURI : null); },
        onvoiceschanged: null
      }
    });
    window.SpeechSynthesisUtterance = function (text) { this.text = text; };
  });

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    await page.waitForFunction(() => document.querySelectorAll('#audioVoiceSelect option').length === 3);
    await page.locator('.nav-btn').filter({ hasText: 'Perfil' }).click();
    await page.locator('#view-profile button[onclick*="settings"]').click();
    const options = await page.locator('#audioVoiceSelect option').allTextContents();
    assert.deepEqual(options, [
      'Automática (recomendada)',
      'Mock Indonesian A (id-ID)',
      'Mock Indonesian B (id-ID)'
    ]);
    await page.locator('#audioVoiceSelect').selectOption('mock-id-b');
    await page.evaluate(() => AudioEngine.speak('frase de respaldo sin clip'));
    await page.waitForFunction(() => window.__spokenVoices.length === 1);
    assert.deepEqual(await page.evaluate(() => window.__spokenVoices), ['mock-id-b']);
    await page.waitForFunction(async () => (await DB.get('settings', 'audioVoiceURI')) === 'mock-id-b');
    assert.equal(await page.locator('#audioVoiceSelect').inputValue(), 'mock-id-b');
    assert.match(await page.locator('#audioVoiceStatus').innerText(), /Voz del dispositivo disponible como respaldo: Mock Indonesian B/);

    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    await page.waitForFunction(() => document.querySelectorAll('#audioVoiceSelect option').length === 3);
    await page.locator('.nav-btn').filter({ hasText: 'Perfil' }).click();
    await page.locator('#view-profile button[onclick*="settings"]').click();
    assert.equal(await page.locator('#audioVoiceSelect').inputValue(), 'mock-id-b',
      'the selected Indonesian voice should be restored after reload');
    await page.evaluate(() => AudioEngine.speak('frase de respaldo sin clip'));
    await page.waitForFunction(() => window.__spokenVoices.length === 1);
    assert.deepEqual(await page.evaluate(() => window.__spokenVoices), ['mock-id-b']);
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('voice selector remains optional when no Indonesian device voice exists', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();
  await page.addInitScript(() => {
    window.__audioPlayback = { played: [], fail: true };
    window.Audio = function (src) {
      this.src = src;
      this.playbackRate = 1;
      this.play = () => {
        window.__audioPlayback.played.push(this.src);
        if (this.onerror) this.onerror();
        return Promise.reject(new Error('recording unavailable in this test'));
      };
      this.pause = () => {};
    };
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: {
        cancel() {},
        getVoices() { return [{ name: 'Mock English', lang: 'en-US', voiceURI: 'mock-en' }]; },
        speak() {},
        onvoiceschanged: null
      }
    });
    window.SpeechSynthesisUtterance = function (text) { this.text = text; };
  });

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    assert.equal(await page.locator('#audioVoiceSelect option').count(), 1);
    assert.equal(await page.locator('#audioVoiceSelect').inputValue(), 'auto');
    assert.ok((await page.locator('#audioVoiceStatus').innerText()).includes('La app incluye grabaciones pregrabadas para indonesio'));
    await page.evaluate(() => AudioEngine.speak('frase sin grabación disponible'));
    await page.waitForFunction(() => document.getElementById('audioVoiceStatus').textContent.includes('El navegador intentará reproducir esta frase en indonesio'));
    assert.equal(await page.evaluate(() => AudioEngine.selectedVoice === null), true);
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('Indonesian voices discovered asynchronously refresh the selector', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();
  await page.addInitScript(() => {
    let voices = [];
    window.__publishIndonesianVoices = () => {
      voices = [{ name: 'Late Indonesian', lang: 'id-ID', voiceURI: 'late-id' }];
      window.speechSynthesis.onvoiceschanged();
    };
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: {
        cancel() {},
        getVoices() { return voices; },
        speak() {},
        onvoiceschanged: null
      }
    });
    window.SpeechSynthesisUtterance = function (text) { this.text = text; };
  });

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    assert.equal(await page.locator('#audioVoiceSelect option').count(), 1);
    await page.evaluate(() => window.__publishIndonesianVoices());
    await page.waitForFunction(() => document.querySelectorAll('#audioVoiceSelect option').length === 2);
    assert.equal(await page.locator('#audioVoiceSelect option').nth(1).textContent(), 'Late Indonesian (id-ID)');
    assert.match(await page.locator('#audioVoiceStatus').innerText(), /Voz del dispositivo disponible como respaldo: Late Indonesian/);
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('guided A1 writing records self-assessment without awarding XP before lesson completion', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof LessonEngine !== 'undefined' && typeof DB !== 'undefined' && DB.db && App && App.studyActivity !== null && Array.isArray(App.completedUnits) && Array.isArray(App.completedLessons));

    await page.evaluate(async () => {
      const level = CourseData.levels.find(entry => entry.id === 'A1');
      App.completedUnits = level.units.slice(0, 7).map(unit => unit.id);
      await DB.set('settings', 'completedUnits', App.completedUnits);
      App.renderCourseRoute();
    });

    await page.evaluate(() => {
      const unit = CourseData.levels.find(level => level.id === 'A1').units.find(entry => entry.id === 'a1_u8');
      const lessons = buildUnitLessons(unit);
      const lessonIndex = lessons.findIndex(lesson => lesson.exercises.some(
        exercise => exercise.prompt === 'Escribe dos frases sobre tu rutina.'
      ));
      if (lessonIndex < 0) throw new Error('The existing A1 routine-writing activity was not assigned to a lesson');
      App.completedLessons = lessons.slice(0, lessonIndex).map(lesson => unit.id + '::' + lesson.index);
      DB.set('settings', 'completedLessons', App.completedLessons);
      LessonEngine.startUnit(unit, lessonIndex);
      const index = LessonEngine.queue.findIndex(exercise => exercise.prompt === 'Escribe dos frases sobre tu rutina.');
      if (index < 0) throw new Error('The existing A1 routine-writing activity was not found in its lesson');
      LessonEngine.intro = false;
      LessonEngine.stepIndex = index;
      LessonEngine.renderStep();
    });

    assert.match(await page.locator('#exerciseArea').innerText(), /Escritura guiada/);
    assert.match(await page.locator('[data-guided-writing-checklist]').innerText(), /al menos dos frases completas/);
    assert.match(await page.locator('[data-guided-writing-checklist]').innerText(), /expresión temporal/);

    const before = await page.evaluate(() => App.xp);
    assert.equal(await page.evaluate(() => DB.get('srs', 'v44')), null,
      'rendering or drafting must not create an SRS attempt');

    await page.locator('#textAnswer').fill('Hoy estudio. Bebo agua todos los días.');
    await page.getByRole('button', { name: 'Revisar mi escritura' }).click();
    assert.match(await page.locator('[data-writing-review]').innerText(), /dos frases completas/);
    assert.match(await page.locator('#actionArea').innerText(), /Un ejemplo posible/);
    assert.match(await page.locator('#actionArea').innerText(), /no corrige automáticamente/);
    assert.equal(await page.evaluate(() => App.xp), before,
      'writing must not award XP before the learner explicitly self-assesses');

    await page.getByRole('button', { name: 'Sí, cumplí los criterios' }).click();
    assert.equal(await page.evaluate(() => App.xp), before,
      'guided writing must not award lesson XP before the lesson is completed for the first time');
    await page.waitForFunction(async () => {
      const record = await DB.get('srs', 'v44');
      return record && record.attempts === 1;
    });
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('free-writing notebook shows an example after a draft and never changes XP or SRS', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    const before = await page.evaluate(async () => ({
      xp: await DB.get('settings', 'userXp') || 0,
      srs: (await DB.getAll('srs')).length
    }));
    await openLearningTool(page, 'writingPracticeDrawer');
    await page.getByRole('button', { name: 'Abrir cuaderno de escritura' }).click();
    await page.getByRole('button', { name: 'Empezar a escribir' }).nth(1).click();
    await page.locator('#freeWritingDraft').fill('Hari ini saya di hotel. Besok saya pergi ke pantai.');
    await page.getByRole('button', { name: 'Mostrar ejemplo orientativo' }).click();
    await page.getByText('Un ejemplo posible').waitFor();
    assert.equal(await page.locator('#writingPracticeContent').getByText(/no ha sido validado por un hablante nativo/i).count(), 1);
    assert.equal(await page.evaluate(async () => (await DB.get('settings', 'userXp')) || 0), before.xp);
    assert.equal(await page.evaluate(async () => (await DB.getAll('srs')).length), before.srs);
    assert.equal(await page.locator('#writingPracticeContent button').count(), 2);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    assert.equal(await page.locator('#freeWritingDraft').count(), 0);
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('storage persistence status is honest and the backup reminder stays available in profile', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();

  try {
    await page.addInitScript(() => {
      window.__persistCalls = 0;
      Object.defineProperty(navigator, 'storage', {
        configurable: true,
        value: {
          persist: async () => { window.__persistCalls += 1; throw new Error('permission denied'); },
          persisted: async () => false
        }
      });
    });
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && DB && DB.db &&
      document.querySelector('#storagePersistenceStatus')?.dataset.persisted === 'false');

    assert.equal(await page.evaluate(() => window.__persistCalls), 1,
      'the app should request persistence once during startup, without failing if denied');
    assert.match(await page.locator('#storagePersistenceStatus').innerText(), /no ha concedido persistencia/i);
    assert.equal(await page.locator('#view-route #backupReminderBanner').count(), 0,
      'the backup reminder should no longer take space in Aprender');

    await page.locator('.nav-btn').filter({ hasText: 'Perfil' }).click();
    await page.locator('#backupReminderBanner').waitFor({ state: 'visible' });
    assert.match(await page.locator('#backupReminderBanner').innerText(), /Recuerda exportar tu copia JSON/);
    assert.equal(await page.getByRole('button', { name: 'Exportar JSON' }).count(), 1);
    assert.equal(await page.getByRole('button', { name: 'Importar JSON' }).count(), 1);
    assert.equal(await page.getByRole('button', { name: 'Recordar en una semana' }).count(), 0);
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Exportar JSON' }).click();
    const download = await downloadPromise;
    assert.match(download.suggestedFilename(), /guardi-backup\.json/);
    await page.locator('#backupReminderBanner').waitFor({ state: 'visible' });
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('every lesson exercise exposes a report action connected to the existing response log', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof LessonEngine !== 'undefined' &&
      typeof App !== 'undefined' && DB && DB.db);
    await page.evaluate(() => {
      App.switchView('lesson');
      LessonEngine.currentUnit = { id: 'a1_u1', title: 'Saludos' };
      LessonEngine.currentLesson = { index: 0, title: 'Lección 1' };
      LessonEngine.lessonIndex = 0;
      LessonEngine.queue = [{
        type: 'mc', prompt: '¿Qué significa halo?',
        options: ['Hola', 'Adiós'], answer: 0,
        _auditExerciseId: 'a1_u1:lesson-1:exercise-1'
      }];
      LessonEngine.stepIndex = 0;
      LessonEngine.intro = false;
      LessonEngine.renderStep();
    });
    const reportButton = page.getByRole('button', { name: 'Reportar un error en este ejercicio' });
    await reportButton.click();
    await page.waitForFunction(() => WrittenResponse.read().some(entry =>
      entry.type === 'reported-issue' && entry.exerciseId === 'a1_u1:lesson-1:exercise-1'));
    const reportedButton = page.locator('.exercise-report-btn');
    assert.equal(await reportedButton.innerText(), '✓ Reportado');
    assert.equal(await reportedButton.isDisabled(), true);
    const record = await page.evaluate(() => WrittenResponse.read()[0]);
    assert.equal(record.unitTitle, 'Saludos');
    assert.equal(record.expectedAnswer, 'Hola');
    assert.equal(record.exerciseType, 'mc');
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('dark lesson theme keeps red accents, readable feedback and smooth progress', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof LessonEngine !== 'undefined' &&
      typeof App !== 'undefined' && DB && DB.db);
    await page.evaluate(() => {
      App.toggleTheme();
      App.switchView('lesson');
      LessonEngine.queue = [{
        type: 'mc', prompt: 'Elige la respuesta correcta',
        options: ['Sí', 'No'], answer: 0
      }];
      LessonEngine.stepIndex = 0;
      LessonEngine.intro = false;
      LessonEngine.renderStep();
    });
    const accent = await page.evaluate(() =>
      getComputedStyle(document.body).getPropertyValue('--accent').trim());
    assert.equal(accent, '#0067C6', 'the dark lesson theme should retain the approved blue brand accent');

    await page.locator('#view-lesson .option-btn').first().click();
    await page.locator('#view-lesson .option-btn.selected').waitFor();
    const selectedText = await page.locator('#view-lesson .option-btn.selected').evaluate(node =>
      getComputedStyle(node).color);
    assert.equal(selectedText, 'rgb(252, 239, 239)');

    await page.evaluate(() => LessonEngine.showFeedback(true, 'Explicación breve'));
    const feedback = await page.locator('#view-lesson #actionArea').evaluate(node => ({
      background: getComputedStyle(node).backgroundColor,
      text: getComputedStyle(node).color,
      animation: getComputedStyle(node).animationName
    }));
    assert.deepEqual(feedback, {
      background: 'rgb(23, 61, 42)',
      text: 'rgb(209, 250, 229)',
      animation: 'lesson-feedback-enter'
    });
    const progressTransition = await page.locator('.progress-fill').first().evaluate(node =>
      getComputedStyle(node).transitionDuration);
    assert.equal(progressTransition, '0.3s');
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('lesson word preview cards fit narrow mobile screens and pronunciation control stays touch-sized', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ viewport: { width: 320, height: 640 }, serviceWorkers: 'block' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof LessonEngine !== 'undefined' &&
      typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    await page.evaluate(() => LessonEngine.startUnitById('a1_u1', 0));
    await page.locator('#view-lesson.active').waitFor();

    const cards = await page.locator('.lesson-word-card').evaluateAll(nodes => nodes.map(node => {
      const main = node.querySelector('.lesson-word-card-main');
      const rect = node.getBoundingClientRect();
      return {
        right: rect.right,
        scrollWidth: node.scrollWidth,
        clientWidth: node.clientWidth,
        textScrollWidth: main.scrollWidth,
        textClientWidth: main.clientWidth
      };
    }));
    assert.ok(cards.length > 0, 'the lesson preview should show its new vocabulary cards');
    assert.ok(cards.every(card => card.right <= 320 && card.scrollWidth <= card.clientWidth + 1 &&
      card.textScrollWidth <= card.textClientWidth + 1),
    'vocabulary cards and their text should stay inside a 320px mobile viewport');

    await page.evaluate(() => {
      LessonEngine.queue = [{
        type: 'mc', prompt: 'Escucha y elige', audioText: 'Halo',
        options: ['Hola', 'Adiós'], answer: 0
      }];
      LessonEngine.stepIndex = 0;
      LessonEngine.intro = false;
      LessonEngine.renderStep();
    });
    const pronunciationSize = await page.locator('.pronunciation-practice-btn').evaluate(node => {
      const rect = node.getBoundingClientRect();
      return { width: rect.width, height: rect.height };
    });
    assert.deepEqual(pronunciationSize, { width: 48, height: 48 },
      'the pronunciation control should remain a compact, touch-friendly icon button');
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('lesson uses a full-screen flow, confirmation, feedback sheet and session summary', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof LessonEngine !== 'undefined' &&
      typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    await page.evaluate(() => LessonEngine.startUnitById('a1_u1', 0));
    await page.locator('#view-lesson.active').waitFor();

    assert.equal(await page.locator('body').evaluate(node => node.classList.contains('lesson-active')), true);
    assert.equal(await page.locator('.nav-bottom').evaluate(node => getComputedStyle(node).display), 'none');
    assert.equal(await page.locator('body').evaluate(node => getComputedStyle(node).overflow), 'hidden');

    await page.evaluate(() => { window.confirm = () => false; });
    await page.getByRole('button', { name: 'Salir de la lección' }).click();
    assert.equal(await page.locator('#view-lesson').evaluate(node => node.classList.contains('active')), true,
      'cancelling the exit confirmation should keep the lesson open');

    await page.evaluate(() => {
      window.__vibrationCalls = [];
      Object.defineProperty(navigator, 'vibrate', {
        configurable: true,
        value: duration => { window.__vibrationCalls.push(duration); return true; }
      });
    });
    await page.getByRole('button', { name: 'Comenzar lección' }).click();
    const questionLayout = await page.evaluate(() => ({
      quiz: getComputedStyle(document.querySelector('#view-lesson .quiz-container')).justifyContent,
      content: getComputedStyle(document.querySelector('#view-lesson #exerciseArea > div:first-child')).justifyContent
    }));
    assert.deepEqual(questionLayout, { quiz: 'flex-start', content: 'flex-start' },
      'the question and choices should begin near the top without an empty vertical gap');
    const checkButton = page.getByRole('button', { name: 'Comprobar' });
    assert.equal(await checkButton.isDisabled(), true,
      'multiple-choice answers cannot be checked before selecting an option');
    const defaultOptionStyle = await page.locator('.option-btn').first().evaluate(node => {
      const style = getComputedStyle(node);
      return { background: style.backgroundColor, border: style.borderTopColor };
    });
    assert.deepEqual(defaultOptionStyle, { background: 'rgb(255, 255, 255)', border: 'rgb(209, 213, 219)' });
    const correctOption = await page.evaluate(() => LessonEngine.queue[0].answer);
    await page.locator('.option-btn').nth(correctOption).click();
    await page.locator('#view-lesson .option-btn.selected').waitFor();
    const selectedOptionStyle = await page.locator('#view-lesson .option-btn.selected').evaluate(node => {
      const style = getComputedStyle(node);
      return { background: style.backgroundColor, border: style.borderTopColor };
    });
    assert.notEqual(selectedOptionStyle.background, defaultOptionStyle.background,
      'the selected option must use a distinct tinted background');
    assert.equal(selectedOptionStyle.border, 'rgb(0, 103, 198)');
    assert.equal(await checkButton.isEnabled(), true,
      'selecting an option enables the check action');
    await checkButton.click();
    await page.locator('#actionArea.lesson-feedback-sheet.correct').waitFor();
    const expectedAnswer = await page.evaluate(() => LessonEngine.correctAnswerText(LessonEngine.queue[0]));
    assert.equal(await page.locator('#actionArea .lesson-correct-answer').innerText(), 'Respuesta: ' + expectedAnswer);
    assert.deepEqual(await page.evaluate(() => window.__vibrationCalls), [24]);

    await page.getByRole('button', { name: 'Continuar' }).click();
    await page.waitForFunction(() => LessonEngine.stepIndex === 1);
    await page.locator('#textAnswer').fill('respuesta incorrecta');
    await page.getByRole('button', { name: 'Comprobar' }).click();
    await page.locator('#actionArea.lesson-feedback-sheet.wrong').waitFor();
    assert.deepEqual(await page.evaluate(() => window.__vibrationCalls), [24, 24]);
    await page.getByRole('button', { name: 'Continuar' }).click();
    await page.waitForFunction(() => LessonEngine.stepIndex === 2);
    await page.evaluate(() => LessonEngine.finishUnit());
    await page.locator('.lesson-results-card').waitFor();
    const summary = await page.locator('.lesson-results-card').innerText();
    assert.match(summary, /XP ganado/);
    assert.match(summary, /Precisión/);
    assert.match(summary, /Días de racha/);

    await page.evaluate(() => { window.confirm = () => true; });
    await page.getByRole('button', { name: 'Salir de la lección' }).click();
    await page.waitForFunction(() => document.getElementById('view-route').classList.contains('active'));
    assert.equal(await page.locator('body').evaluate(node => node.classList.contains('lesson-active')), false);
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('priority 3 adds written sentence completion and tap-to-match practice without curriculum edits', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block', viewport: { width: 360, height: 800 } });
  const page = await context.newPage();
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    await page.evaluate(() => LessonEngine.startUnit({
      id: 'priority3-test',
      custom: true,
      title: 'Prueba de variedad',
      grammar: 'Ejercicio de prueba.',
      vocab: [
        { id: 'p3v1', idn: 'Saya', esp: 'Yo', ex: 'Saya makan.', exEsp: 'Yo como.' },
        { id: 'p3v2', idn: 'Makan', esp: 'Comer', ex: 'Saya makan.', exEsp: 'Yo como.' },
        { id: 'p3v3', idn: 'Air', esp: 'Agua', ex: 'Saya minum air.', exEsp: 'Yo bebo agua.' }
      ],
      exercises: [{
        vocabId: 'p3v1', type: 'mc', prompt: 'Completa: «Saya ___ makan»',
        options: ['bukan', 'tidak', 'ini'], answer: 1,
        explanation: 'Tidak niega una acción como makan.'
      }]
    }));
    assert.equal(await page.evaluate(() => LessonEngine.queue[0].type), 'fill',
      'sentence-completion multiple choice should be presented as a short written response');
    await page.getByRole('button', { name: 'Comenzar lección' }).click();
    await page.getByRole('textbox', { name: 'Respuesta en el idioma objetivo' }).fill('tidak');
    await page.getByRole('button', { name: 'Comprobar' }).click();
    await page.locator('#actionArea.lesson-feedback-sheet.correct').waitFor();
    assert.match(await page.locator('#actionArea').innerText(), /Tidak niega una acción/);
    await page.getByRole('button', { name: 'Continuar' }).click();

    const matchIndex = await page.evaluate(() => LessonEngine.queue.findIndex(item => item.type === 'match'));
    assert.ok(matchIndex >= 0, 'a lesson with at least three unique vocabulary pairs should add one matching exercise');
    await page.evaluate(index => {
      LessonEngine.stepIndex = index;
      LessonEngine.renderStep();
    }, matchIndex);
    assert.equal(await page.locator('#matchTarget .match-option-btn').count(), 3);
    assert.equal(await page.locator('#matchTarget .match-option-btn').first().getAttribute('lang'), 'id-ID');
    assert.equal(await page.locator('#matchEsp .match-option-btn').first().getAttribute('lang'), 'es');
    assert.equal(await page.locator('#matchEsp .match-option-btn').count(), 3);
    for (let index = 0; index < 3; index++) {
      await page.locator('#matchTarget .match-option-btn[data-pair-index="' + index + '"]').click();
      await page.locator('#matchEsp .match-option-btn[data-pair-index="' + index + '"]').click();
      await page.waitForFunction(expected => LessonEngine.matchSolved.size === expected, index + 1);
    }
    await page.locator('#actionArea.lesson-feedback-sheet.correct').waitFor();
    assert.equal(await page.locator('.match-option-btn.solved').count(), 6);
    assert.deepEqual(pageErrors, [], 'new exercise types should not throw browser errors');
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('emergency jump opens locked A2/B1 units without recording progress and cannot bypass B2', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof LessonEngine !== 'undefined' && DB.db);
    const before = await page.evaluate(() => ({
      units: [...App.completedUnits],
      lessons: [...App.completedLessons]
    }));
    await page.evaluate(() => {
      App.populateEmergencyUnitSelect();
      const select = document.getElementById('emergencyUnitSelect');
      select.value = 'a2_u1';
      window.confirm = () => true;
      App.confirmUnitJump();
    });
    await page.locator('#unitBottomSheet').waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /Empezar lección 1/ }).click();
    await page.waitForFunction(() => LessonEngine.currentUnit && LessonEngine.currentUnit.id === 'a2_u1');
    const afterA2 = await page.evaluate(() => ({
      units: [...App.completedUnits],
      lessons: [...App.completedLessons]
    }));
    assert.deepEqual(afterA2, before, 'opening an emergency A2 lesson must not complete anything');

    await page.evaluate(() => {
      App.populateEmergencyUnitSelect();
      const select = document.getElementById('emergencyUnitSelect');
      select.value = 'b1_u1';
      App.confirmUnitJump();
    });
    await page.locator('#unitBottomSheet').waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /Empezar lección 1/ }).click();
    await page.waitForFunction(() => LessonEngine.currentUnit && LessonEngine.currentUnit.id === 'b1_u1');
    const afterB1 = await page.evaluate(() => ({
      units: [...App.completedUnits],
      lessons: [...App.completedLessons]
    }));
    assert.deepEqual(afterB1, before, 'opening an emergency B1 lesson must not complete anything');

    const b2Guard = await page.evaluate(() => {
      App.populateEmergencyUnitSelect();
      const select = document.getElementById('emergencyUnitSelect');
      const option = select.querySelector('option[value="b2_u1"]');
      const optionDisabled = Boolean(option && option.disabled);
      select.value = 'b2_u1';
      App.confirmUnitJump();
      const skipAfterAttempt = localStorage.getItem('bahasaStudioUnitSkipId');
      localStorage.setItem('bahasaStudioUnitSkipId', 'b2_u1');
      LessonEngine.currentUnit = null;
      LessonEngine.startUnitById('b2_u1');
      return {
        optionDisabled,
        skipAfterAttempt,
        currentUnit: LessonEngine.currentUnit && LessonEngine.currentUnit.id,
        units: [...App.completedUnits],
        lessons: [...App.completedLessons]
      };
    });
    assert.equal(b2Guard.optionDisabled, true, 'B2 must not be selectable through the emergency jump');
    assert.equal(b2Guard.skipAfterAttempt, 'b1_u1', 'attempting a B2 jump must not replace the valid B1 emergency jump');
    assert.equal(b2Guard.currentUnit, null, 'a stale B2 localStorage skip must not bypass the B2 guard');
    assert.deepEqual({ units: b2Guard.units, lessons: b2Guard.lessons }, before);
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('learning path keeps the real A1 one-of-five lesson state visible at a 360px viewport', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({
    viewport: { width: 360, height: 800 },
    serviceWorkers: 'block'
  });
  const page = await context.newPage();
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && App.completedUnits && document.querySelector('.learning-unit-node'));
    const initial = await page.evaluate(() => ({
      viewport: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      selectedLevel: document.getElementById('levelProgressLevel')?.textContent.trim(),
      currentUnit: document.querySelector('.learning-unit-node[data-path-state="current"]')?.dataset.unitId
    }));
    assert.equal(initial.viewport, 360);
    assert.ok(initial.documentWidth <= 360, 'learning screen should not overflow horizontally at 360px');
    assert.equal(initial.selectedLevel, 'A1');
    assert.equal(initial.currentUnit, 'a1_u1', 'a new learner should start at A1 Unit 1');

    await page.evaluate(async () => {
      await DB.set('settings', 'completedUnits', ['a1_u1', 'a1_u2']);
      await DB.set('settings', 'completedLessons', ['a1_u3::0']);
    });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() =>
      App.completedUnits.includes('a1_u2') &&
      App.completedLessons.includes('a1_u3::0') &&
      document.querySelector('.learning-unit-node[data-unit-id="a1_u3"][data-path-state="current"]')
    );

    const progress = await page.evaluate(() => ({
      current: document.querySelector('.learning-unit-node[data-unit-id="a1_u3"]')?.dataset.pathState,
      previous: [
        document.querySelector('.learning-unit-node[data-unit-id="a1_u1"]')?.dataset.pathState,
        document.querySelector('.learning-unit-node[data-unit-id="a1_u2"]')?.dataset.pathState
      ],
      next: document.querySelector('.learning-unit-node[data-unit-id="a1_u4"]')?.dataset.pathState,
      width: document.documentElement.scrollWidth
    }));
    assert.equal(progress.current, 'current');
    assert.deepEqual(progress.previous, ['completed', 'completed']);
    assert.equal(progress.next, 'locked');
    assert.ok(progress.width <= 360, 'partially completed path should fit a 360px viewport');

    await page.locator('.learning-unit-node[data-unit-id="a1_u3"]').click();
    await page.locator('#unitBottomSheet').waitFor({ state: 'visible' });
    const sheet = await page.locator('#unitSheetContent').innerText();
    assert.match(sheet, /1\/5/);
    assert.match(sheet, /Empezar lección 2/);
    assert.ok(pageErrors.length === 0, pageErrors.join('\\n'));
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('learning route and unit sheet controls meet 44px touch targets at 360px', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({
    viewport: { width: 360, height: 780 },
    serviceWorkers: 'block'
  });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    await page.waitForSelector('#courseContainer .learning-unit-node.node-current');

    const routeTargets = await page.evaluate(() => {
      const size = selector => {
        const element = document.querySelector(selector);
        if (!element) return null;
        const rect = element.getBoundingClientRect();
        return { width: rect.width, height: rect.height };
      };
      return {
        level: size('#learningLevelTrigger'),
        tool: size('.unit-tools-trigger'),
        currentNode: size('.learning-unit-node.node-current')
      };
    });
    for (const [name, size] of Object.entries(routeTargets)) {
      assert.ok(size && size.width >= 44 && size.height >= 44,
        name + ' must be at least 44x44px; got ' + JSON.stringify(size));
    }

    await page.locator('#aiGeneratorDrawer').evaluate(element => { element.open = true; });
    const generatorButton = await page.locator('#aiGeneratorDrawer .btn-sm').boundingBox();
    assert.ok(generatorButton && generatorButton.height >= 44,
      'the Aprender .btn-sm control must be at least 44px tall');

    await page.locator('#courseContainer .learning-unit-node.node-current').click();
    await page.waitForSelector('#unitSheetOverlay:not([hidden])');
    const sheetTargets = await page.evaluate(() => {
      const size = selector => {
        const element = document.querySelector(selector);
        if (!element) return null;
        const rect = element.getBoundingClientRect();
        return { width: rect.width, height: rect.height };
      };
      return {
        close: size('.unit-sheet-close'),
        primary: size('.unit-sheet-primary'),
        grammar: size('.unit-sheet-grammar-toggle')
      };
    });
    for (const [name, size] of Object.entries(sheetTargets)) {
      assert.ok(size && size.width >= 44 && size.height >= 44,
        'unit sheet ' + name + ' must be at least 44x44px; got ' + JSON.stringify(size));
    }

    const palette = await page.evaluate(() => {
      const read = className => {
        const node = document.createElement('button');
        node.className = className;
        node.textContent = '1';
        document.body.appendChild(node);
        const style = getComputedStyle(node);
        const result = { background: style.backgroundColor, color: style.color };
        node.remove();
        return result;
      };
      return {
        brandRed: getComputedStyle(document.documentElement).getPropertyValue('--brand-red').trim(),
        current: read('learning-unit-node node-current'),
        completed: read('learning-unit-node node-completed'),
        locked: read('learning-unit-node node-locked')
      };
    });
    assert.equal(palette.brandRed, '#0067C6');
    assert.equal(palette.current.background, 'rgb(0, 103, 198)');
    assert.equal(palette.current.color, 'rgb(255, 255, 255)');
    assert.equal(palette.completed.background, 'rgb(0, 78, 154)');
    assert.equal(palette.completed.color, 'rgb(255, 255, 255)');
    assert.equal(palette.locked.background, 'rgb(229, 231, 235)');
    assert.equal(palette.locked.color, 'rgb(55, 65, 81)');

    for (const view of ['srs', 'ai', 'dict']) {
      await page.evaluate(viewId => App.switchView(viewId), view);
      if (view === 'srs') {
        await page.evaluate(async () => {
          const word = getUniqueLearningVocabulary()[0];
          await SRSEngine.markForReview(word.id);
          await SRSEngine.startSession();
        });
        await page.locator('#srsPracticeArea').waitFor({ state: 'visible' });
      }
      const sizes = await page.locator(`#view-${view} button.btn-sm`).evaluateAll(buttons =>
        buttons.map(button => {
          const rect = button.getBoundingClientRect();
          return { width: rect.width, height: rect.height };
        })
      );
      assert.ok(sizes.length > 0, `${view} should expose compact controls`);
      for (const size of sizes) {
        assert.ok(size.width >= 44 && size.height >= 44,
          `${view} control must be at least 44x44px; got ${JSON.stringify(size)}`);
      }
    }
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('imported custom lesson content cannot inject executable markup into the unit sheet or lesson view', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();
  await page.addInitScript(() => { window.__xssProbe = 0; });

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => {
      const status = document.getElementById('storagePersistenceStatus');
      return Boolean(status && status.dataset.persisted !== undefined);
    }); // App.init has loaded custom units before the test injects its fixture.
    const invalidUnitId = 'ai_xss_probe" onclick="window.__xssProbe=2';
    const invalidIdRejected = await page.evaluate(id => {
      try {
        App.validateBackup({
          version: 3,
          xp: 0,
          customUnits: [{
            id,
            title: 'Invalid identifier probe',
            desc: '',
            grammar: '',
            vocab: [],
            exercises: []
          }]
        });
        return false;
      } catch (error) {
        return /Formato de copia no válido/.test(error.message);
      }
    }, invalidUnitId);
    assert.equal(invalidIdRejected, true, 'custom unit IDs containing HTML/JavaScript delimiters must be rejected');

    const unitId = 'ai_xss_probe';
    const payload = '<img src=x onerror="window.__xssProbe=1">';
    const sheet = await page.evaluate(({ unitId, payload }) => {
      const vocab = [
        { id: unitId + '_v0', idn: payload, esp: payload, ex: payload, exEsp: payload },
        { id: unitId + '_v1', idn: 'makan', esp: 'comer', ex: 'Saya makan', exEsp: 'Yo como' },
        { id: unitId + '_v2', idn: 'minum', esp: 'beber', ex: 'Saya minum', exEsp: 'Yo bebo' }
      ];
      const backup = App.validateBackup({
        version: 3,
        xp: 0,
        completedUnits: [],
        completedLessons: [],
        customUnits: [{
          id: unitId,
          custom: true,
          title: payload,
          desc: payload,
          grammar: payload,
          vocab,
          exercises: [{
            vocabId: vocab[0].id,
            type: 'translate_es_id',
            prompt: payload,
            explanation: payload,
            answer: payload
          }]
        }],
        syllabusPos: 0,
        srs: [],
        studyActivity: StudyActivity.createDefault()
      });
      CustomLessons.units = backup.customUnits;
      App.openUnitSheet(unitId);
      return {
        title: document.getElementById('unitSheetTitle').textContent,
        description: document.querySelector('#unitSheetContent .unit-sheet-description').textContent,
        images: document.querySelectorAll('#unitSheetContent img[src="x"]').length,
        handlers: document.querySelectorAll('#unitSheetContent [onerror]').length,
        executed: window.__xssProbe
      };
    }, { unitId, payload });

    assert.equal(sheet.title, payload);
    assert.equal(sheet.description, payload);
    assert.equal(sheet.images, 0);
    assert.equal(sheet.handlers, 0);
    assert.equal(sheet.executed, 0);

    await page.evaluate(unitId => {
      LessonEngine.startUnitById(unitId, 0);
      // startUnitById opens the lesson introduction first; advance explicitly to the exercise under test.
      LessonEngine.renderStep();
    }, unitId);
    await page.waitForFunction(expectedText => {
      const area = document.getElementById('exerciseArea');
      return Boolean(area && area.textContent.includes(expectedText));
    }, payload);
    const lesson = await page.evaluate(() => ({
      images: document.querySelectorAll('#exerciseArea img[src="x"]').length,
      handlers: document.querySelectorAll('#exerciseArea [onerror]').length,
      executed: window.__xssProbe,
      text: document.getElementById('exerciseArea').textContent
    }));
    assert.equal(lesson.images, 0);
    assert.equal(lesson.handlers, 0);
    assert.equal(lesson.executed, 0);
    assert.ok(lesson.text.includes(payload), 'the untrusted string should remain visible as text');
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('real JSON v3 import keeps untrusted custom lesson content inert across route, unit sheet and exercise renderers', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();
  page.on('dialog', dialog => dialog.accept());
  await page.addInitScript(() => { window.__xssProbe = 0; });

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' &&
      typeof StudyActivity !== 'undefined' && typeof DB !== 'undefined' && DB.db);

    const unitId = 'ai_import_xss_probe';
    const payload = '<img src=x onerror="window.__xssProbe=1">';
    const studyActivity = await page.evaluate(() => StudyActivity.createDefault());
    const vocab = [
      { id: unitId + '_v0', idn: payload, esp: payload, ex: payload, exEsp: payload },
      { id: unitId + '_v1', idn: payload + ' 2', esp: 'comer', ex: 'Saya makan', exEsp: 'Yo como' },
      { id: unitId + '_v2', idn: payload + ' 3', esp: 'beber', ex: 'Saya minum', exEsp: 'Yo bebo' }
    ];
    const backup = {
      version: 3,
      xp: 0,
      completedUnits: [],
      completedLessons: [],
      customUnits: [{
        id: unitId,
        custom: true,
        title: payload,
        desc: payload,
        grammar: payload,
        vocab,
        exercises: [
          { vocabId: vocab[0].id, type: 'mc', prompt: payload, explanation: payload,
            options: [payload, 'comer', 'beber'], answer: 0 },
          { vocabId: vocab[0].id, type: 'translate_es_id', prompt: payload,
            explanation: payload, answer: payload },
          { vocabId: vocab[0].id, type: 'listen', prompt: payload,
            explanation: payload, answer: payload },
          { vocabId: vocab[0].id, type: 'order', prompt: payload,
            explanation: payload, words: [payload, 'makan'], correctOrder: [payload, 'makan'] }
        ]
      }],
      syllabusPos: 0,
      srs: [],
      studyActivity
    };

    const navigation = page.waitForNavigation({ waitUntil: 'domcontentloaded' });
    await page.locator('#importFile').setInputFiles({
      name: 'xss-probe-backup.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(backup))
    });
    await navigation;
    await page.waitForFunction(id => Array.isArray(CustomLessons.units) &&
      CustomLessons.units.some(unit => unit.id === id), unitId);

    const route = await page.evaluate(expectedTitle => {
      App.renderCourseRoute();
      const nodes = [...document.querySelectorAll('.custom-unit-open-button')];
      return {
        title: nodes.find(node => node.textContent === expectedTitle)?.textContent || '',
        images: document.querySelectorAll('.custom-lessons-path img[src="x"]').length,
        handlers: document.querySelectorAll('.custom-lessons-path [onerror]').length,
        executed: window.__xssProbe
      };
    }, payload);
    assert.ok(route.title.includes(payload), 'the imported custom-unit title should remain visible as text');
    assert.equal(route.images, 0);
    assert.equal(route.handlers, 0);
    assert.equal(route.executed, 0);

    const sheet = await page.evaluate(id => {
      App.openUnitSheet(id);
      return {
        title: document.getElementById('unitSheetTitle').textContent,
        description: document.querySelector('#unitSheetContent .unit-sheet-description').textContent,
        grammar: document.getElementById('unitSheetGrammar').textContent,
        images: document.querySelectorAll('#unitSheetContent img[src="x"]').length,
        handlers: document.querySelectorAll('#unitSheetContent [onerror]').length,
        executed: window.__xssProbe
      };
    }, unitId);
    assert.equal(sheet.title, payload);
    assert.equal(sheet.description, payload);
    assert.equal(sheet.grammar, payload);
    assert.equal(sheet.images, 0);
    assert.equal(sheet.handlers, 0);
    assert.equal(sheet.executed, 0);

    await page.evaluate(id => LessonEngine.startUnitById(id, 0), unitId);
    const queue = await page.evaluate(() => LessonEngine.queue.map(exercise => exercise.type));
    for (let index = 0; index < queue.length; index++) {
      await page.evaluate(step => {
        LessonEngine.intro = false;
        LessonEngine.stepIndex = step;
        LessonEngine.renderStep();
      }, index);
      const rendered = await page.evaluate(() => {
        const area = document.getElementById('exerciseArea');
        return {
          text: area.textContent,
          html: area.innerHTML,
          attributes: [...area.querySelectorAll('[data-answer], [data-word], [data-audio]')]
            .map(node => node.getAttribute('data-answer') || node.getAttribute('data-word') || node.getAttribute('data-audio')),
          currentType: LessonEngine.queue[LessonEngine.stepIndex].type,
          currentAnswer: LessonEngine.queue[LessonEngine.stepIndex].answer,
          images: area.querySelectorAll('img[src="x"]').length,
          handlers: area.querySelectorAll('[onerror]').length,
          executed: window.__xssProbe
        };
      });
      assert.equal(rendered.images, 0, queue[index] + ' must not create an injected image');
      assert.equal(rendered.handlers, 0, queue[index] + ' must not create an injected event handler');
      assert.equal(rendered.executed, 0, queue[index] + ' must not execute the payload');
      if (queue[index] === 'listen') {
        assert.ok(String(rendered.currentAnswer).startsWith(payload),
          'the imported listen answer should reach the renderer');
        assert.ok(rendered.html.includes('data-answer='), 'listen should render its answer in a data attribute');
        assert.ok(rendered.html.includes('&lt;img'), 'listen answer markup should be HTML-escaped');
      } else if (queue[index] === 'translate_es_id') {
        assert.ok(String(rendered.currentAnswer).startsWith(payload),
          'the imported translation answer should reach the renderer');
        assert.ok(!rendered.html.includes(payload), 'translation payload must not be inserted as raw HTML');
      } else {
        assert.ok(rendered.text.includes(payload) || rendered.attributes.includes(payload),
          queue[index] + ' should preserve the untrusted content as text or an escaped data value');
      }
    }
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('lesson XP is awarded once on first completion, not on replay or abandonment', async () => {
  const { server, url } = await startServer();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof LessonEngine !== 'undefined' &&
      typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);

    const beginLesson = async lessonIndex => {
      await page.evaluate(index => LessonEngine.startUnitById('a1_u1', index), lessonIndex);
      await page.locator('#view-lesson.active').waitFor();
      await page.getByRole('button', { name: 'Comenzar lección' }).click();
    };
    const completeWithCorrectAnswers = async count => {
      const correctCount = await page.evaluate(requestedCount => {
        const firstAttempts = LessonEngine.queue.slice(0, requestedCount);
        firstAttempts.forEach(exercise => LessonEngine.recordFirstAttempt(exercise, true));
        return firstAttempts.length;
      }, count);
      assert.ok(correctCount > 0, 'the lesson should contain exercises to grade');
      await page.evaluate(() => LessonEngine.finishUnit());
      await page.locator('.lesson-results-card').waitFor();
      return correctCount;
    };
    const storedXp = () => page.evaluate(() => DB.get('settings', 'userXp'));

    await beginLesson(0);
    const firstAttemptCorrect = await completeWithCorrectAnswers(4);
    assert.equal(await storedXp(), firstAttemptCorrect,
      'the first completion should award one XP per first-attempt correct answer');

    const completedLessons = await page.evaluate(() => DB.get('settings', 'completedLessons'));
    assert.ok(completedLessons.some(key => key.includes('a1_u1') && key.endsWith('0')),
      'the first completion should persist its lesson marker');

    await page.evaluate(() => { window.confirm = () => true; });
    await page.getByRole('button', { name: 'Salir de la lección' }).click();
    await page.waitForFunction(() => document.getElementById('view-route').classList.contains('active'));

    await beginLesson(0);
    await completeWithCorrectAnswers(9);
    assert.equal(await storedXp(), firstAttemptCorrect,
      'replaying an already completed lesson must not award XP again');

    await page.getByRole('button', { name: 'Salir de la lección' }).click();
    await page.waitForFunction(() => document.getElementById('view-route').classList.contains('active'));

    await beginLesson(1);
    await page.evaluate(() => {
      LessonEngine.queue.slice(0, 2).forEach(exercise => LessonEngine.recordFirstAttempt(exercise, true));
    });
    assert.equal(await storedXp(), firstAttemptCorrect,
      'starting another lesson must not award XP before completion');
    await page.getByRole('button', { name: 'Salir de la lección' }).click();
    await page.waitForFunction(() => document.getElementById('view-route').classList.contains('active'));
    assert.equal(await storedXp(), firstAttemptCorrect,
      'abandoning an unfinished lesson must not award pending XP');
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});
