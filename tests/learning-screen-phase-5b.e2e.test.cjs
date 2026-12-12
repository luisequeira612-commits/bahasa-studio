'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { test } = require('node:test');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');

function startServer() {
  const server = http.createServer((req, res) => {
    const pathname = new URL(req.url, 'http://127.0.0.1').pathname;
    const requested = pathname === '/' ? 'index.html' : decodeURIComponent(pathname.slice(1));
    const filename = path.resolve(root, requested);
    if (!filename.startsWith(root + path.sep)) return res.writeHead(403).end();
    fs.readFile(filename, (err, content) => {
      if (err) return res.writeHead(404).end();
      const ext = path.extname(filename);
      const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.json':'application/json; charset=utf-8', '.css':'text/css; charset=utf-8', '.svg':'image/svg+xml' };
      res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream' });
      res.end(content);
    });
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => resolve({ server, url: 'http://127.0.0.1:' + server.address().port + '/' }));
  });
}

test('phase 5B learning screen is compact, blue and preserves all level/tool entry points', async () => {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db && typeof AdaptiveLearning !== 'undefined');
    await page.waitForSelector('.learning-unit-node.node-current');

    assert.equal(await page.locator('#learningLevelSelector').count(), 0, 'legacy level selector should be removed from the compact Phase 5B DOM');
    assert.equal(await page.locator('.learning-tools-row').count(), 0, 'legacy tools row should be removed from the compact Phase 5B DOM');
    assert.equal(await page.locator('.level-progress-trigger').getAttribute('aria-haspopup'), 'dialog');
    assert.ok((await page.locator('.level-progress-trigger').boundingBox()).height >= 44);
    const toolTriggers = page.locator('.unit-tools-trigger');
    assert.equal(await toolTriggers.count(), await page.locator('.unit-path-section-banner').count(), 'each section banner should expose its own tools trigger');
    for (const trigger of await toolTriggers.all()) assert.ok((await trigger.boundingBox()).height >= 44);

    const banner = page.locator('.unit-path-section-banner').first();
    const current = page.locator('.learning-unit-node.node-current').first();
    await page.waitForFunction(() => {
      const host = document.getElementById('adaptiveRecommendationLearn');
      return Boolean(host && host.hidden);
    });
    const recommendation = page.locator('#adaptiveRecommendationLearn');
    const recommendationPlacement = await recommendation.evaluate(el => {
      const route = document.getElementById('view-route');
      const course = document.getElementById('courseContainer');
      const cardBox = el.getBoundingClientRect();
      const courseBox = course.getBoundingClientRect();
      return {
        hiddenWithoutDueReviews: el.hidden,
        outsideUnitPath: !el.closest('.unit-path-stage'),
        beforeUnitList: Boolean(route && course && el.parentElement === route &&
          (el.compareDocumentPosition(course) & Node.DOCUMENT_POSITION_FOLLOWING)),
        noReservedSpace: cardBox.height === 0 && cardBox.bottom === cardBox.top,
        aboveUnitList: cardBox.bottom <= courseBox.top
      };
    });
    assert.equal(recommendationPlacement.hiddenWithoutDueReviews, true, 'Learn review card should be hidden when there are no due reviews');
    assert.equal(recommendationPlacement.outsideUnitPath, true, 'recommendation host should remain independent from the unit path');
    assert.equal(recommendationPlacement.beforeUnitList, true, 'recommendation host should remain before the unit list');
    assert.equal(recommendationPlacement.noReservedSpace, true, 'hidden recommendation must not reserve vertical space');
    assert.equal(recommendationPlacement.aboveUnitList, true, 'hidden review card must not overlap the unit list');

    const adaptiveRecommendation = page.locator('#adaptiveLearningRecommendationLearn');
    await page.waitForFunction(() => {
      const host = document.getElementById('adaptiveLearningRecommendationLearn');
      return Boolean(host && !host.hidden && host.querySelector('button:not(:disabled)'));
    });
    assert.match(await adaptiveRecommendation.locator('h3').innerText(), /Continúa con la siguiente lección/);
    assert.equal(await adaptiveRecommendation.locator('button').innerText(), 'Continuar aprendiendo');
    await adaptiveRecommendation.locator('button').click();
    await page.waitForFunction(() => document.getElementById('view-lesson').classList.contains('active'));
    assert.ok(await page.evaluate(() => Boolean(LessonEngine.currentLesson)), 'the recommended next lesson should actually open');
    await page.evaluate(() => App.switchView('route'));
    await page.waitForFunction(() => document.getElementById('view-route').classList.contains('active'));
    await page.waitForSelector('.learning-unit-node.node-current');

    const before = await current.boundingBox();
    const bannerBox = await banner.boundingBox();
    console.log('[phase5B 360x740] first current node y=' + before.y.toFixed(1) + 'px (' + (before.y / 740 * 100).toFixed(1) + '% viewport height); banner=' + bannerBox.height.toFixed(1) + 'px');
    assert.ok(before.y < 0.5 * 740, 'first current node should remain in the upper half of the viewport below the standalone recommendation: ' + before.y);
    assert.ok(bannerBox.height <= 72, 'section banner must stay within 72px');

    const levelRows = page.locator('.learning-level-sheet-row');
    await page.locator('.level-progress-trigger').click();
    await page.waitForSelector('#learningLevelSheetOverlay:not([hidden])');
    const levelSheet = page.locator('#learningLevelSheet');
    const levelClose = levelSheet.locator('.learning-sheet-close');
    const levelSheetBox = await levelSheet.boundingBox();
    const levelCloseBox = await levelClose.boundingBox();
    const chipBox = await page.locator('#learningLevelTrigger').boundingBox();
    const levelBannerBox = await page.locator('.unit-path-section-banner').first().boundingBox();
    assert.ok(levelCloseBox.width >= 44 && levelCloseBox.height >= 44, 'level-sheet close target must be at least 44×44px');
    assert.ok(levelCloseBox.x >= levelSheetBox.x && levelCloseBox.y >= levelSheetBox.y && levelCloseBox.x + levelCloseBox.width <= levelSheetBox.x + levelSheetBox.width && levelCloseBox.y + levelCloseBox.height <= levelSheetBox.y + levelSheetBox.height, 'level-sheet close button must stay inside the sheet');
    assert.ok(levelSheetBox.y > Math.max(chipBox.y + chipBox.height, levelBannerBox.y + levelBannerBox.height), 'level sheet must not cover the topbar chip or section banner');
    const safeBottom = await levelSheet.evaluate(el => ({ padding:parseFloat(getComputedStyle(el).paddingBottom), bottom:el.getBoundingClientRect().bottom }));
    const lastLevelRowBox = await levelRows.nth(3).boundingBox();
    assert.ok(safeBottom.padding >= 22, 'level sheet must retain bottom breathing room');
    assert.ok(safeBottom.bottom - (lastLevelRowBox.y + lastLevelRowBox.height) >= safeBottom.padding - 1, 'last level row must remain above safe bottom padding');
    const progressLabels = await Promise.all([0,1,2,3].map(i => levelRows.nth(i).locator('small').innerText()));
    assert.deepEqual(progressLabels, ['0 de 24 unidades', '0 de 30 unidades', '0 de 36 unidades', '0 de 40 unidades']);
    assert.equal(await levelRows.count(), 4);
    const languageBadge = page.locator('#learningLevelLanguageLabel');
    assert.equal(await languageBadge.innerText(), 'Portugués');
    assert.equal(await languageBadge.getAttribute('aria-label'), 'Idioma: Portugués');
    assert.equal(await languageBadge.evaluate(el => el.tagName), 'SPAN', 'the language label must be informational, not a control');
    assert.equal(await languageBadge.getAttribute('role'), null);
    assert.equal(await languageBadge.getAttribute('tabindex'), null);
    const labelLayout = await page.evaluate(() => {
      const heading = document.getElementById('learningLevelSheetTitle').getBoundingClientRect();
      const title = document.createRange();
      title.selectNodeContents(document.getElementById('learningLevelSheetTitle').firstChild);
      const titleBox = title.getBoundingClientRect();
      const badge = document.getElementById('learningLevelLanguageLabel').getBoundingClientRect();
      const close = document.querySelector('#learningLevelSheet .learning-sheet-close').getBoundingClientRect();
      const style = getComputedStyle(document.getElementById('learningLevelLanguageLabel'));
      return {
        heading: { x:heading.x, y:heading.y, width:heading.width, right:heading.right },
        title: { x:titleBox.x, y:titleBox.y, right:titleBox.right },
        badge: { x:badge.x, y:badge.y, right:badge.right, height:badge.height },
        close: { x:close.x, y:close.y, right:close.right },
        background: style.backgroundColor, color: style.color, border: style.borderWidth,
        shadow: style.boxShadow, radius: style.borderRadius
      };
    });
    const contrast = (foreground, background) => {
      const luminance = value => {
        const channels = value.match(/[\d.]+/g).slice(0,3).map(Number).map(channel => {
          const normalized = channel / 255;
          return normalized <= .04045 ? normalized / 12.92 : ((normalized + .055) / 1.055) ** 2.4;
        });
        return .2126 * channels[0] + .7152 * channels[1] + .0722 * channels[2];
      };
      const values = [luminance(foreground), luminance(background)].sort((a,b) => b-a);
      return (values[0] + .05) / (values[1] + .05);
    };
    const labelContrast = contrast(labelLayout.color, labelLayout.background);
    console.log('[phase5B language label 360x740] ' + JSON.stringify({ ...labelLayout, contrast:labelContrast.toFixed(2) + ':1' }));
    assert.equal(labelLayout.background, 'rgb(244, 245, 247)');
    assert.equal(labelLayout.color, 'rgb(91, 100, 114)');
    assert.equal(labelLayout.border, '0px');
    assert.equal(labelLayout.shadow, 'none');
    assert.ok(labelContrast >= 4.5, 'language label text contrast must be at least 4.5:1');
    assert.ok(labelLayout.badge.x >= labelLayout.title.right + 7, 'badge must not collide with title text');
    assert.ok(labelLayout.badge.right <= labelLayout.close.x - 2, 'badge must not collide with close button');
    assert.ok(Math.abs(labelLayout.badge.y - labelLayout.title.y) < 8, 'badge should share the title line at 360px');
    console.log('[phase5B 360x740] levels: ' + JSON.stringify(await levelRows.allInnerTexts()));
    for (let i = 0; i < 4; i++) assert.ok((await levelRows.nth(i).boundingBox()).height >= 44);
    assert.ok((await page.locator('.learning-level-sheet-row.selected').count()) === 1);
    const a2Progress = await page.locator('.learning-level-sheet-row').nth(1).locator('small').innerText();
    assert.match(a2Progress, /^\d+ de 30 unidades$/);
    await page.locator('.learning-level-sheet-row').nth(1).click();
    await page.waitForFunction(() => document.getElementById('learningLevelSheetOverlay').hidden);
    await page.waitForSelector('.learning-unit-node');
    assert.equal(await page.locator('#levelProgressLevel').innerText(), 'A2', 'the compact selector should switch the selected level to A2');

    await page.locator('.unit-tools-trigger').first().click();
    await page.waitForSelector('#learningToolsSheetOverlay:not([hidden])');
    const toolsSheet = page.locator('#learningToolsSheet');
    const toolsClose = toolsSheet.locator('.learning-sheet-close');
    const toolsSheetBox = await toolsSheet.boundingBox();
    const toolsCloseBox = await toolsClose.boundingBox();
    const toolsBannerBox = await page.locator('.unit-path-section-banner').first().boundingBox();
    assert.ok(toolsCloseBox.width >= 44 && toolsCloseBox.height >= 44, 'tools-sheet close target must be at least 44×44px');
    assert.ok(toolsCloseBox.x >= toolsSheetBox.x && toolsCloseBox.y >= toolsSheetBox.y && toolsCloseBox.x + toolsCloseBox.width <= toolsSheetBox.x + toolsSheetBox.width && toolsCloseBox.y + toolsCloseBox.height <= toolsSheetBox.y + toolsSheetBox.height, 'tools-sheet close button must stay inside the sheet');
    assert.ok(toolsSheetBox.y > Math.max(chipBox.y + chipBox.height, toolsBannerBox.y + toolsBannerBox.height), 'tools sheet must not cover the topbar chip or section banner');
    assert.equal(await page.locator('.learning-tool-sheet-row').count(), 1);
    console.log('[phase5B 360x740] tools: ' + JSON.stringify(await page.locator('.learning-tool-sheet-row strong').allInnerTexts()));
    for (const row of await page.locator('.learning-tool-sheet-row').all()) assert.ok((await row.boundingBox()).height >= 44);
    await page.locator('.learning-tool-sheet-row').first().click();
    await page.waitForFunction(() => document.getElementById('learningToolsSheetOverlay').hidden);
    await page.waitForFunction(() => document.getElementById('writingPracticeDrawer').open);
    assert.equal(await page.locator('#writingPracticeDrawer').evaluate(el => el.open), true);
    await page.locator('#writingPracticeDrawer').evaluate(el => el.open = false);

    const colors = await page.evaluate(() => {
      App.selectedLearningLevel = 'A1';
      App.renderCourseRoute();
      return {
      brand: getComputedStyle(document.documentElement).getPropertyValue('--brand-red').trim(),
      current: getComputedStyle(document.querySelector('.learning-unit-node.node-current')).backgroundColor,
      completed: (() => {
        const node = document.createElement('div');
        node.className = 'learning-unit-node node-completed';
        document.body.appendChild(node);
        const color = getComputedStyle(node).backgroundColor;
        node.remove();
        return color;
      })(),
      banner: getComputedStyle(document.querySelector('.unit-path-section-banner')).backgroundColor,
      lessonProgress: getComputedStyle(document.querySelector('#view-lesson .progress-fill')).backgroundColor
      };
    });
    assert.equal(colors.brand, '#0067C6');
    assert.ok(colors.current.includes('0, 103, 198'));
    assert.ok(colors.completed.includes('0, 78, 154'));
    assert.ok(colors.banner.includes('0, 78, 154'));

    const speakerCount = await page.locator('.lesson-speaker-icon').count();
    assert.ok(speakerCount >= 2, 'lesson speaker controls should use inline SVG icons');
    assert.equal(await page.locator('text=🔊').count(), 0);
    assert.equal(await page.locator('.nav-btn.active').getAttribute('data-nav-group'), 'learn');
    for (const group of ['learn','review','tutor','profile']) {
      const button = page.locator('.nav-btn[data-nav-group="' + group + '"]');
      await button.click();
      assert.equal(await button.evaluate(el => el.classList.contains('active')), true);
      const activeIcon = button.locator('svg');
      const activeStyle = await activeIcon.evaluate(el => ({ background:getComputedStyle(el).backgroundColor, fill:getComputedStyle(el).fill, stroke:getComputedStyle(el).stroke, color:getComputedStyle(el).color }));
      assert.equal(activeStyle.background, 'rgba(0, 0, 0, 0)', group + ' active icon must not have its own background');
      assert.equal(activeStyle.fill, 'none', group + ' active icon must remain outline-only');
      assert.equal(activeStyle.stroke, 'rgb(0, 74, 145)');
      for (const nav of await page.locator('.nav-btn:not(.active)').all()) {
        const inactiveBackground = await nav.locator('svg').evaluate(el => getComputedStyle(el).backgroundColor);
        assert.equal(inactiveBackground, 'rgba(0, 0, 0, 0)', 'inactive icons must not have their own background');
      }
    }
    await page.locator('.nav-btn[data-nav-group="learn"]').click();
    const compactTopbar = await page.evaluate(() => ({
      right: document.querySelector('.app-topbar').getBoundingClientRect().right,
      logoRight: document.querySelector('.app-topbar .logo').getBoundingClientRect().right,
      leftPadding: document.querySelector('.app-topbar .logo').getBoundingClientRect().left - document.querySelector('.app-topbar').getBoundingClientRect().left,
      trigger: (() => { const r=document.querySelector('#learningLevelTrigger').getBoundingClientRect(); return {left:r.left,right:r.right,width:r.width,height:r.height}; })(),
      streak: document.getElementById('studyStreakText').textContent,
      xp: document.getElementById('studyDailyXpText').textContent,
      ariaStreak: document.querySelector('.topbar-streak').getAttribute('aria-label'),
      ariaXp: document.querySelector('.topbar-xp').getAttribute('aria-label'),
      levelChevron: getComputedStyle(document.querySelector('.level-progress-chevron')).display,
      levelBorder: getComputedStyle(document.querySelector('#learningLevelTrigger')).borderTopWidth,
      levelBorderColor: getComputedStyle(document.querySelector('#learningLevelTrigger')).borderTopColor,
      ringTrack: getComputedStyle(document.querySelector('#levelProgressRing')).backgroundImage
    }));
    assert.equal(compactTopbar.streak, '0');
    assert.equal(compactTopbar.xp, '0/30 XP');
    assert.equal(compactTopbar.levelChevron, 'block');
    assert.ok(compactTopbar.trigger.height >= 44);
    assert.ok(compactTopbar.logoRight <= compactTopbar.trigger.left, 'Guardi brand must fit beside the level chip at 360px');
    assert.equal(compactTopbar.levelBorderColor, 'rgb(138, 148, 163)', 'chip border must reach at least 3:1 against white');
    assert.ok(compactTopbar.ringTrack.includes('138, 148, 163'), 'progress ring track must reach at least 3:1 against white');
    assert.ok(compactTopbar.trigger.right <= 346, 'level chip must keep 14px right margin: ' + compactTopbar.trigger.right);
    assert.equal(compactTopbar.ariaStreak, 'Racha actual: 0 días');
    assert.equal(compactTopbar.ariaXp, 'XP de hoy frente a tu meta: Meta: 0/30 XP');
    await page.evaluate(() => App.addXp(10));
    await page.waitForFunction(async () => {
      const activity = await DB.get('settings', 'studyActivity');
      return activity && activity.todayXp === 10 && activity.currentStreak === 1;
    });
    assert.equal(await page.locator('#studyStreakText').innerText(), '1');
    assert.equal(await page.locator('#studyDailyXpText').innerText(), '10/30 XP');
    assert.equal(await page.locator('.topbar-streak').getAttribute('aria-label'), 'Racha actual: 1 día');
    assert.equal(await page.locator('.topbar-xp').getAttribute('aria-label'), 'XP de hoy frente a tu meta: Meta: 10/30 XP');
    const brandFit = await page.evaluate(() => {
      const logo = document.querySelector('.app-topbar .logo span');
      logo.textContent = 'Guardi';
      const chip = document.querySelector('#learningLevelTrigger').getBoundingClientRect();
      const logoBox = document.querySelector('.app-topbar .logo').getBoundingClientRect();
      const rightEdge = document.querySelector('.app-topbar').getBoundingClientRect().right;
      const leftEdge = document.querySelector('.app-topbar').getBoundingClientRect().left;
      return { logoRight:logoBox.right, chipLeft:chip.left, chipRight:chip.right, rightMargin:rightEdge-chip.right, leftMargin:logoBox.left-leftEdge };
    });
    assert.ok(brandFit.logoRight <= brandFit.chipLeft, 'Guardi brand and level chip must not overlap at 360px');
    assert.ok(Math.abs(brandFit.rightMargin - 14) <= 1, 'right margin must match 14px logo margin: ' + brandFit.rightMargin);
    assert.ok(Math.abs(brandFit.leftMargin - 14) <= 1);
    assert.equal(await page.locator('.unit-tools-trigger').first().getAttribute('aria-label'), 'Herramientas');
    assert.ok((await page.locator('.unit-tools-trigger').first().boundingBox()).width >= 44);
    const toolsIcon = page.locator('.unit-tools-trigger').first().locator('svg');
    assert.equal(await toolsIcon.locator('rect').count(), 4, 'tools icon must be a 2×2 grid');
    assert.equal(await toolsIcon.evaluate(el => getComputedStyle(el).fill), 'none');
    assert.equal(await toolsIcon.evaluate(el => getComputedStyle(el).stroke), 'rgb(255, 255, 255)');
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('tap translation controls meet touch target sizes at 360px', async () => {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    const sizes = await page.evaluate(() => {
      const previousUnit = LessonEngine.currentUnit;
      LessonEngine.currentUnit = {
        vocab: [
          { id: 'touch-saya', target: 'Eu', esp: 'Yo' },
          { id: 'touch-makan', target: 'como', esp: 'comer' }
        ]
      };
      const host = document.createElement('div');
      host.style.cssText = 'position:fixed;left:10px;top:10px;width:340px;visibility:hidden;';
      host.innerHTML = window.renderTapTranslationSentence('Eu como', 'pt-BR');
      document.body.append(host);
      LessonEngine.currentUnit = previousUnit;

      const box = element => {
        const rect = element.getBoundingClientRect();
        return { width: rect.width, height: rect.height };
      };
      const speaker = host.querySelector('.tap-translation-speaker');
      const words = Array.from(host.querySelectorAll('.tap-translation-word'));
      const phrase = host.querySelector('.tap-translation-phrase');
      return {
        speaker: speaker ? box(speaker) : null,
        words: words.map(box),
        phraseWidth: phrase ? phrase.getBoundingClientRect().width : 0,
        hostWidth: host.getBoundingClientRect().width,
        horizontalOverflow: host.scrollWidth > host.clientWidth
      };
    });

    assert.ok(sizes.speaker, 'Indonesian sentence should include its audio button');
    assert.ok(sizes.speaker.width >= 48 && sizes.speaker.height >= 48,
      'sentence audio target must be at least 48×48px: ' + JSON.stringify(sizes.speaker));
    assert.equal(sizes.words.length, 2, 'both known words should expose translation controls');
    for (const word of sizes.words) {
      assert.ok(word.width >= 44 && word.height >= 44,
        'each word translation target must be at least 44×44px: ' + JSON.stringify(word));
    }
    assert.ok(sizes.phraseWidth <= sizes.hostWidth, 'translation phrase must fit the 340px mobile container');
    assert.equal(sizes.horizontalOverflow, false, 'translation sentence must not create horizontal overflow');
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('tap translation controls meet touch target sizes at 320px', async () => {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 320, height: 640 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    const sizes = await page.evaluate(() => {
      const previousUnit = LessonEngine.currentUnit;
      LessonEngine.currentUnit = {
        vocab: [
          { id: 'compact-touch-saya', target: 'Eu', esp: 'Yo' },
          { id: 'compact-touch-makan', target: 'como', esp: 'comer' }
        ]
      };
      const host = document.createElement('div');
      host.style.cssText = 'position:fixed;left:10px;top:10px;width:300px;visibility:hidden;';
      host.innerHTML = window.renderTapTranslationSentence('Eu como', 'pt-BR');
      document.body.append(host);
      LessonEngine.currentUnit = previousUnit;

      const box = element => {
        const rect = element.getBoundingClientRect();
        return { left: rect.left, right: rect.right, width: rect.width, height: rect.height };
      };
      const speaker = host.querySelector('.tap-translation-speaker');
      const words = Array.from(host.querySelectorAll('.tap-translation-word'));
      const phrase = host.querySelector('.tap-translation-phrase');
      return {
        viewportWidth: window.innerWidth,
        host: box(host),
        speaker: speaker ? box(speaker) : null,
        words: words.map(box),
        phrase: phrase ? box(phrase) : null,
        hostScrollWidth: host.scrollWidth,
        hostClientWidth: host.clientWidth,
        documentWidth: document.documentElement.scrollWidth
      };
    });

    assert.equal(sizes.viewportWidth, 320);
    assert.ok(sizes.host.left >= 0 && sizes.host.right <= 320,
      'translation container must stay inside a 320px viewport: ' + JSON.stringify(sizes));
    assert.ok(sizes.speaker, 'Indonesian sentence should include its audio button at 320px');
    assert.ok(sizes.speaker.width >= 48 && sizes.speaker.height >= 48,
      'sentence audio target must remain at least 48×48px at 320px: ' + JSON.stringify(sizes.speaker));
    assert.equal(sizes.words.length, 2, 'both known words should expose translation controls at 320px');
    for (const [index, word] of sizes.words.entries()) {
      assert.ok(word.width >= 44 && word.height >= 44,
        'word translation target ' + index + ' must remain at least 44×44px at 320px: ' + JSON.stringify(word));
      assert.ok(word.left >= 0 && word.right <= 320,
        'word translation target ' + index + ' must stay inside the viewport');
    }
    assert.ok(sizes.phrase && sizes.phrase.width <= sizes.host.width,
      'translation phrase must fit the 300px content area: ' + JSON.stringify(sizes));
    assert.ok(sizes.hostScrollWidth <= sizes.hostClientWidth,
      'translation sentence must not overflow its 300px container: ' + JSON.stringify(sizes));
    assert.ok(sizes.documentWidth <= 320,
      'translation controls must not introduce document-level horizontal overflow: ' + JSON.stringify(sizes));
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('primary bottom navigation exposes four accessible touch targets at 360px', async () => {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);

    const navigation = page.locator('nav.nav-bottom');
    const buttons = navigation.locator('button.nav-btn');
    assert.equal(await navigation.getAttribute('aria-label'), 'Navegación principal');
    assert.equal(await buttons.count(), 4, 'main navigation should keep its four destinations');
    assert.deepEqual((await buttons.allInnerTexts()).map(label => label.trim()), ['Aprender', 'Repasar', 'Tutor', 'Perfil']);

    const layout = await page.evaluate(() => {
      const nav = document.querySelector('nav.nav-bottom');
      const navRect = nav.getBoundingClientRect();
      const buttons = Array.from(nav.querySelectorAll('button.nav-btn'));
      return {
        viewportWidth: window.innerWidth,
        nav: { left: navRect.left, right: navRect.right, top: navRect.top, bottom: navRect.bottom, height: navRect.height },
        buttons: buttons.map(button => {
          const rect = button.getBoundingClientRect();
          return { width: rect.width, height: rect.height, left: rect.left, right: rect.right, bottom: rect.bottom };
        }),
        horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth
      };
    });

    assert.equal(layout.nav.left, 0, 'navigation should align with the left viewport edge');
    assert.equal(layout.nav.right, layout.viewportWidth, 'navigation should span the viewport');
    assert.ok(layout.nav.height >= 48, 'navigation bar should remain at least 48px tall');
    for (const [index, button] of layout.buttons.entries()) {
      assert.ok(button.width >= 44 && button.height >= 44,
        'navigation target ' + index + ' must be at least 44×44px: ' + JSON.stringify(button));
      assert.ok(button.left >= 0 && button.right <= layout.viewportWidth,
        'navigation target ' + index + ' must stay inside the viewport');
    }
    assert.equal(layout.horizontalOverflow, false, 'bottom navigation must not create horizontal overflow');
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('learning action sheets keep keyboard focus inside and restore it on Escape', async () => {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);

    const levelTrigger = page.locator('#learningLevelTrigger');
    await levelTrigger.click();
    const levelSheet = page.locator('#learningLevelSheet');
    const levelClose = levelSheet.locator('.learning-sheet-close');
    const levelRows = levelSheet.locator('.learning-level-sheet-row');
    await page.waitForFunction(() => document.activeElement?.classList.contains('learning-sheet-close'));
    await page.keyboard.press('Shift+Tab');
    assert.equal(await page.evaluate(() => document.activeElement?.className), 'learning-level-sheet-row', 'Shift+Tab from the close button should wrap to the last level');
    assert.equal(await page.evaluate(() => document.activeElement?.textContent.includes('B2')), true);
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'Cerrar selector de nivel', 'Tab from the last level should wrap to close');
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => document.getElementById('learningLevelSheetOverlay').hidden);
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'learningLevelTrigger', 'Escape should restore focus to the level trigger');

    const toolsTrigger = page.locator('.unit-tools-trigger').first();
    await toolsTrigger.click();
    const toolsSheet = page.locator('#learningToolsSheet');
    await page.waitForFunction(() => document.activeElement?.classList.contains('learning-sheet-close'));
    await page.keyboard.press('Shift+Tab');
    assert.equal(await page.evaluate(() => document.activeElement?.className), 'learning-tool-sheet-row', 'Shift+Tab from tools close should wrap to the last tool');
    assert.equal(await page.evaluate(() => document.activeElement?.textContent.includes('Cuaderno')), true);
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'Cerrar herramientas');
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => document.getElementById('learningToolsSheetOverlay').hidden);
    assert.equal(await page.evaluate(() => document.activeElement?.classList.contains('unit-tools-trigger')), true, 'Escape should restore focus to the originating tools trigger');
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('unit detail sheet contains keyboard focus and restores its trigger on Escape', async () => {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);

    const unitTrigger = page.locator('#courseContainer .learning-unit-node[data-path-state="current"]').first();
    await unitTrigger.click();

    await page.waitForFunction(() => document.activeElement?.classList.contains('unit-sheet-close'));
    await page.keyboard.press('Shift+Tab');
    assert.equal(await page.evaluate(() => document.activeElement?.className), 'btn btn-outline unit-sheet-grammar-toggle',
      'Shift+Tab from close should wrap to the last unit-sheet action');
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement?.className), 'unit-sheet-close',
      'Tab from the last action should wrap to close');
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement?.className), 'btn unit-sheet-primary',
      'Tab from close should reach the primary unit action');
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => document.getElementById('unitSheetOverlay').hidden);
    assert.equal(await page.evaluate(() => document.activeElement?.dataset.unitId), await unitTrigger.getAttribute('data-unit-id'),
      'Escape should restore focus to the unit that opened the sheet');
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('translation bubble exposes expanded state and supports keyboard open and Escape close', async () => {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const page = await context.newPage();
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    await page.waitForFunction(() => document.getElementById('tapTranslationBubble')?.dataset.initialized === 'true');
    await page.evaluate(() => {
      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.id = 'keyboardTranslationTrigger';
      trigger.className = 'tap-translation-word';
      trigger.dataset.translation = 'casa';
      trigger.dataset.vocabId = 'keyboard-a11y-test';
      trigger.textContent = 'rumah';
      trigger.style.cssText = 'position:fixed;left:12px;top:100px;z-index:9999;';
      document.body.insertBefore(trigger, document.getElementById('tapTranslationBubble'));
      trigger.focus();
    });

    const trigger = page.locator('#keyboardTranslationTrigger');
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'keyboardTranslationTrigger',
      'The synthetic word button must retain focus before keyboard activation');
    await page.evaluate(() => {
      window.__keyboardBubbleEvents = [];
      const snapshot = type => {
        const trigger = document.getElementById('keyboardTranslationTrigger');
        const bubble = document.getElementById('tapTranslationBubble');
        window.__keyboardBubbleEvents.push({
          type, time: Number(performance.now().toFixed(1)),
          activeElement: document.activeElement?.id || document.activeElement?.tagName || null,
          bubbleHidden: bubble?.hidden,
          triggerExpanded: trigger?.getAttribute('aria-expanded')
        });
      };
      // Capture transient state changes as well as events that could dismiss the bubble.
      const bubble = document.getElementById('tapTranslationBubble');
      const trigger = document.getElementById('keyboardTranslationTrigger');
      new MutationObserver(records => {
        for (const record of records) {
          window.__keyboardBubbleEvents.push({
            type: 'mutation', time: Number(performance.now().toFixed(1)),
            target: record.target.id,
            attribute: record.attributeName,
            oldValue: record.oldValue,
            newValue: record.target.getAttribute(record.attributeName),
            bubbleHidden: bubble.hidden,
            triggerExpanded: trigger.getAttribute('aria-expanded')
          });
        }
      }).observe(bubble, { attributes: true, attributeOldValue: true, attributeFilter: ['hidden', 'class'] });
      new MutationObserver(records => {
        for (const record of records) window.__keyboardBubbleEvents.push({
          type: 'trigger-mutation', time: Number(performance.now().toFixed(1)),
          attribute: record.attributeName, oldValue: record.oldValue,
          newValue: trigger.getAttribute(record.attributeName),
          bubbleHidden: bubble.hidden
        });
      }).observe(trigger, { attributes: true, attributeOldValue: true, attributeFilter: ['aria-expanded'] });
      window.addEventListener('keydown', event => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        snapshot('window-keydown-after-app');
        window.__keyboardBubbleEvents.at(-1).key = event.key;
        window.__keyboardBubbleEvents.at(-1).defaultPrevented = event.defaultPrevented;
      }, true);
      document.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          snapshot('document-keydown');
          window.__keyboardBubbleEvents.at(-1).key = event.key;
          window.__keyboardBubbleEvents.at(-1).defaultPrevented = event.defaultPrevented;
        }
      }, true);
      document.addEventListener('click', event => {
        snapshot('click');
        Object.assign(window.__keyboardBubbleEvents.at(-1), {
          detail: event.detail, target: event.target?.id || event.target?.tagName || null
        });
      }, true);
      document.addEventListener('pointerdown', event => {
        snapshot('pointerdown');
        window.__keyboardBubbleEvents.at(-1).target = event.target?.id || event.target?.tagName || null;
      }, true);
      window.addEventListener('scroll', () => snapshot('window-scroll'), true);
      window.addEventListener('resize', () => snapshot('window-resize'), true);
    });
    await trigger.press('Enter');
    await page.waitForTimeout(150);
    const bubble = page.locator('#tapTranslationBubble');
    const keyboardState = await page.evaluate(() => ({
      activeElementId: document.activeElement?.id || null,
      triggerExpanded: document.getElementById('keyboardTranslationTrigger')?.getAttribute('aria-expanded'),
      bubbleHidden: document.getElementById('tapTranslationBubble')?.hidden,
      initialized: document.getElementById('tapTranslationBubble')?.dataset.initialized,
      events: window.__keyboardBubbleEvents || [],
      expandedWords: Array.from(document.querySelectorAll('.tap-translation-word[aria-expanded="true"]'))
        .map(element => ({ id: element.id || null, text: element.textContent }))
    }));
    keyboardState.pageErrors = pageErrors;
    console.log('[translation-bubble-keyboard-diagnostic]', JSON.stringify(keyboardState));
    assert.equal(keyboardState.bubbleHidden, false,
      'Enter should open the translation bubble; state: ' + JSON.stringify(keyboardState));
    assert.equal(await trigger.getAttribute('aria-expanded'), 'true',
      'Enter should expand the focused word button; state: ' + JSON.stringify(keyboardState));
    assert.equal(await trigger.getAttribute('aria-controls'), 'tapTranslationBubble');
    await page.evaluate(() => window.dispatchEvent(new Event('scroll')));
    assert.equal(await bubble.isVisible(), true,
      'Scrolling while the keyboard trigger retains focus should keep the bubble open');
    assert.equal(await trigger.getAttribute('aria-expanded'), 'true',
      'A scroll with keyboard focus should preserve the expanded state');
    assert.equal(await bubble.getAttribute('aria-label'), 'Traducción y repaso');
    assert.equal(await page.locator('#tapTranslationText').getAttribute('aria-live'), 'polite');

    await page.keyboard.press('Escape');
    await page.waitForFunction(() => document.getElementById('tapTranslationBubble')?.hidden === true);
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false');
    assert.equal(await page.evaluate(() => document.activeElement?.classList.contains('tap-translation-word')), true,
      'Escape should leave keyboard focus on the word that opened the bubble');
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('translation popups restore keyboard focus to their originating content', async () => {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);

    await page.evaluate(() => {
      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.id = 'fixtureTranslationTrigger';
      trigger.className = 'tap-translation-word';
      trigger.dataset.translation = 'comer';
      trigger.dataset.vocabId = 'fixture-word';
      trigger.textContent = 'makan';
      trigger.style.cssText = 'position:fixed;left:12px;top:100px;z-index:9999;';
      document.body.insertBefore(trigger, document.getElementById('tapTranslationBubble'));
    });

    const translationTrigger = page.locator('#fixtureTranslationTrigger');
    await translationTrigger.click();
    const bubble = page.locator('#tapTranslationBubble');
    const saveTranslation = page.locator('#tapTranslationSave');
    await page.waitForFunction(() => !document.getElementById('tapTranslationBubble').hidden);
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'tapTranslationSave',
      'Tab should move from the translation trigger into its save action');
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => document.getElementById('tapTranslationBubble').hidden);
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'fixtureTranslationTrigger',
      'Escape should restore focus to the translation word that opened the bubble');

    const meaningFixture = await page.evaluate(() => {
      const vocabulary = getUniqueLearningVocabulary().find(word =>
        word && word.id && word.target && word.esp && !String(word.target).trim().includes(' ')
      );
      if (!vocabulary) return null;
      const card = document.createElement('div');
      card.className = 'flashcard';
      card.style.cssText = 'position:fixed;left:12px;top:160px;width:300px;min-height:60px;z-index:9999;';
      const paragraph = document.createElement('p');
      paragraph.id = 'fixtureMeaningTrigger';
      paragraph.textContent = vocabulary.target;
      card.appendChild(paragraph);
      document.body.appendChild(card);
      window.refreshWordTranslationIndex();
      return { term: vocabulary.target };
    });
    assert.ok(meaningFixture, 'the local vocabulary should provide a single-word meaning fixture');

    const meaningTrigger = page.locator('#fixtureMeaningTrigger');
    await meaningTrigger.click({ position: { x: 12, y: 10 } });
    const meaningPopup = page.locator('#wordMeaningPopup');
    await page.waitForFunction(() => !document.getElementById('wordMeaningPopup').hidden);
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'wordMeaningClose',
      'opening a word meaning should move focus into the dialog');
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => document.getElementById('wordMeaningPopup').hidden);
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'fixtureMeaningTrigger',
      'Escape should restore focus to the text that opened the meaning dialog');
    assert.equal(await meaningTrigger.getAttribute('tabindex'), '-1',
      'the text should remain programmatically focusable so restored focus is retained');
    assert.equal(await bubble.isHidden(), true);
    assert.equal(await saveTranslation.getAttribute('hidden'), null,
      'the save action should remain configured for the next opening');
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('Tutor and dictionary controls expose accessible names and announce new chat messages', async () => {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);

    assert.equal(await page.locator('#chatInput').getAttribute('aria-label'), 'Escribe tu consulta al tutor');
    assert.equal(await page.locator('#apiKeyInput').getAttribute('aria-label'), 'Clave opcional de Gemini API');
    assert.equal(await page.locator('#dictSearch').getAttribute('aria-label'), 'Buscar en el idioma del curso y en español');

    const chatLog = page.locator('#chatBox');
    assert.equal(await chatLog.getAttribute('role'), 'log');
    assert.equal(await chatLog.getAttribute('aria-live'), 'polite');
    assert.equal(await chatLog.getAttribute('aria-relevant'), 'additions text');
    assert.equal(await chatLog.getAttribute('aria-label'), 'Conversación con el tutor');

    await page.evaluate(async () => {
      App.apiKey = '';
      const input = document.getElementById('chatInput');
      input.value = 'olá';
      await App.sendAiMessage();
    });
    await page.waitForFunction(() => {
      const messages = document.querySelectorAll('#chatBox .msg.ai');
      return messages.length > 1 && messages[messages.length - 1].textContent.trim().length > 0;
    });
    assert.match(await chatLog.innerText(), /Modo Tutor Local/);
    assert.ok((await chatLog.locator('.msg.ai').last().innerText()).trim().length > 0);
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('closing accessible sheets by their close controls restores the originating keyboard focus', async () => {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);

    const levelTrigger = page.locator('#learningLevelTrigger');
    await levelTrigger.focus();
    await levelTrigger.press('Space');
    await page.waitForFunction(() => !document.getElementById('learningLevelSheetOverlay').hidden);
    const levelClose = page.locator('#learningLevelSheet .learning-sheet-close');
    await levelClose.click();
    await page.waitForFunction(() => document.getElementById('learningLevelSheetOverlay').hidden);
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'learningLevelTrigger',
      'closing the level sheet should return focus to its trigger');

    const toolsTrigger = page.locator('.unit-tools-trigger').first();
    await toolsTrigger.focus();
    await toolsTrigger.press('Enter');
    await page.waitForFunction(() => !document.getElementById('learningToolsSheetOverlay').hidden);
    await page.locator('#learningToolsSheet .learning-sheet-close').click();
    await page.waitForFunction(() => document.getElementById('learningToolsSheetOverlay').hidden);
    assert.equal(await page.evaluate(() => document.activeElement?.classList.contains('unit-tools-trigger')), true,
      'closing the tools sheet should return focus to its originating trigger');

    const unitTrigger = page.locator('#courseContainer .learning-unit-node[data-path-state="current"]').first();
    const unitId = await unitTrigger.getAttribute('data-unit-id');
    await unitTrigger.focus();
    await unitTrigger.press('Enter');
    await page.waitForFunction(() => !document.getElementById('unitSheetOverlay').hidden);
    await page.locator('#unitSheetOverlay .unit-sheet-close').click();
    await page.waitForFunction(() => document.getElementById('unitSheetOverlay').hidden);
    assert.equal(await page.evaluate(() => document.activeElement?.dataset.unitId), unitId,
      'closing the unit sheet should return focus to the selected unit');

    await page.evaluate(() => {
      const vocabulary = getUniqueLearningVocabulary().find(word =>
        word && word.id && word.target && word.esp && !String(word.target).trim().includes(' ')
      );
      if (!vocabulary) return;
      const card = document.createElement('div');
      card.className = 'flashcard';
      card.style.cssText = 'position:fixed;left:12px;top:160px;width:300px;min-height:60px;z-index:9999;';
      const trigger = document.createElement('p');
      trigger.id = 'closeMeaningTrigger';
      trigger.textContent = vocabulary.target;
      card.appendChild(trigger);
      document.body.appendChild(card);
      window.refreshWordTranslationIndex();
    });
    const meaningTrigger = page.locator('#closeMeaningTrigger');
    assert.equal(await meaningTrigger.count(), 1, 'the local vocabulary should provide a meaning-popup fixture');
    await meaningTrigger.click({ position: { x: 12, y: 10 } });
    await page.waitForFunction(() => !document.getElementById('wordMeaningPopup').hidden);
    await page.locator('#wordMeaningClose').click();
    await page.waitForFunction(() => document.getElementById('wordMeaningPopup').hidden);
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'closeMeaningTrigger',
      'closing the meaning popup should return focus to the originating text');
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('learning screen remains usable without horizontal overflow at 320px', async () => {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 320, height: 640 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    await page.waitForSelector('.learning-unit-node.node-current');

    const initialLayout = await page.evaluate(() => {
      const box = selector => {
        const rect = document.querySelector(selector).getBoundingClientRect();
        return { left: rect.left, right: rect.right, width: rect.width, height: rect.height };
      };
      return {
        viewport: window.innerWidth,
        documentWidth: document.documentElement.scrollWidth,
        logo: box('.app-topbar .logo'),
        levelTrigger: box('#learningLevelTrigger'),
        navigation: Array.from(document.querySelectorAll('nav.nav-bottom .nav-btn')).map(button => {
          const rect = button.getBoundingClientRect();
          return { left: rect.left, right: rect.right, width: rect.width, height: rect.height };
        })
      };
    });

    assert.equal(initialLayout.viewport, 320);
    assert.ok(initialLayout.documentWidth <= initialLayout.viewport,
      'learning screen must not overflow horizontally at 320px: ' + JSON.stringify(initialLayout));
    assert.ok(initialLayout.logo.right <= initialLayout.levelTrigger.left,
      'brand and level selector must not overlap at 320px: ' + JSON.stringify(initialLayout));
    assert.ok(initialLayout.levelTrigger.height >= 44);
    assert.ok(initialLayout.levelTrigger.right <= 320);
    assert.equal(initialLayout.navigation.length, 4);
    for (const [index, target] of initialLayout.navigation.entries()) {
      assert.ok(target.width >= 44 && target.height >= 44,
        'bottom navigation target ' + index + ' must remain at least 44×44px: ' + JSON.stringify(target));
      assert.ok(target.left >= 0 && target.right <= 320,
        'bottom navigation target ' + index + ' must stay inside the viewport');
    }

    await page.locator('#learningLevelTrigger').click();
    await page.waitForSelector('#learningLevelSheetOverlay:not([hidden])');
    const sheetLayout = await page.evaluate(() => {
      const sheet = document.getElementById('learningLevelSheet').getBoundingClientRect();
      const close = document.querySelector('#learningLevelSheet .learning-sheet-close').getBoundingClientRect();
      const overlay = document.getElementById('learningLevelSheetOverlay').getBoundingClientRect();
      return {
        documentWidth: document.documentElement.scrollWidth,
        sheet: { left: sheet.left, right: sheet.right, width: sheet.width },
        close: { left: close.left, right: close.right, width: close.width, height: close.height },
        overlay: { left: overlay.left, right: overlay.right }
      };
    });
    assert.ok(sheetLayout.sheet.left >= 0 && sheetLayout.sheet.right <= 320,
      'level sheet must fit inside a 320px viewport: ' + JSON.stringify(sheetLayout));
    assert.ok(sheetLayout.close.width >= 44 && sheetLayout.close.height >= 44,
      'level-sheet close target must remain at least 44×44px: ' + JSON.stringify(sheetLayout.close));
    assert.ok(sheetLayout.documentWidth <= 320,
      'opening the level sheet must not introduce horizontal overflow: ' + JSON.stringify(sheetLayout));
    await page.locator('#learningLevelSheet .learning-sheet-close').click();
    await page.waitForFunction(() => document.getElementById('learningLevelSheetOverlay').hidden);
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'learningLevelTrigger');

    const toolsTrigger = page.locator('.unit-tools-trigger').first();
    await toolsTrigger.click();
    await page.waitForSelector('#learningToolsSheetOverlay:not([hidden])');
    const toolsLayout = await page.evaluate(() => {
      const sheet = document.getElementById('learningToolsSheet').getBoundingClientRect();
      const close = document.querySelector('#learningToolsSheet .learning-sheet-close').getBoundingClientRect();
      const rows = Array.from(document.querySelectorAll('#learningToolsSheet .learning-tool-sheet-row')).map(row => {
        const rect = row.getBoundingClientRect();
        return { width: rect.width, height: rect.height, left: rect.left, right: rect.right };
      });
      return {
        documentWidth: document.documentElement.scrollWidth,
        sheet: { left: sheet.left, right: sheet.right, top: sheet.top, bottom: sheet.bottom },
        close: { left: close.left, right: close.right, width: close.width, height: close.height },
        rows
      };
    });
    assert.ok(toolsLayout.sheet.left >= 0 && toolsLayout.sheet.right <= 320,
      'tools sheet must fit inside a 320px viewport: ' + JSON.stringify(toolsLayout));
    assert.ok(toolsLayout.close.width >= 44 && toolsLayout.close.height >= 44,
      'tools-sheet close target must remain at least 44×44px: ' + JSON.stringify(toolsLayout.close));
    assert.equal(toolsLayout.rows.length, 1, 'the current learning tool should remain available at 320px');
    for (const [index, row] of toolsLayout.rows.entries()) {
      assert.ok(row.width >= 44 && row.height >= 44,
        'tools-sheet row ' + index + ' must remain at least 44×44px: ' + JSON.stringify(row));
      assert.ok(row.left >= 0 && row.right <= 320,
        'tools-sheet row ' + index + ' must stay inside the viewport');
    }
    assert.ok(toolsLayout.documentWidth <= 320,
      'opening the tools sheet must not introduce horizontal overflow: ' + JSON.stringify(toolsLayout));
    await page.locator('#learningToolsSheet .learning-sheet-close').click();
    await page.waitForFunction(() => document.getElementById('learningToolsSheetOverlay').hidden);
    assert.equal(await page.evaluate(() => document.activeElement?.classList.contains('unit-tools-trigger')), true,
      'closing the tools sheet at 320px must restore focus to its originating trigger');
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('Aprender review card starts the existing SRS session when due reviews exist', async () => {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    await page.evaluate(() => {
      // switchView starts updateSrsView without awaiting it. Observe that first
      // refresh so it cannot race with the deterministic recommendation below.
      window.__srsViewRefreshCount = 0;
      const originalUpdateSrsView = App.updateSrsView.bind(App);
      App.updateSrsView = async (...args) => {
        try {
          return await originalUpdateSrsView(...args);
        } finally {
          window.__srsViewRefreshCount += 1;
        }
      };
    });
    await page.locator('.nav-btn[data-nav-group="learn"]').click();
    await page.waitForFunction(() => window.__srsViewRefreshCount >= 1);
    await page.evaluate(() => {
      window.__startedReviewSession = false;
      window.__openedReviewView = false;
      const originalSwitchView = App.switchView.bind(App);
      App.switchView = (viewId, button) => {
        if (viewId === 'srs') window.__openedReviewView = true;
        return originalSwitchView(viewId, button);
      };
      SRSEngine.startSession = async () => {
        window.__startedReviewSession = true;
      };
      return App.renderAdaptiveRecommendation({
        dueCount: 18,
        weakWords: [],
        isolatedWords: [],
        language: 'id',
        supportedLanguages: ['id'],
        skillStatsByLanguage: {
          id: { listening: { attempts: 10, correct: 8 } }
        }
      });
    });

    const action = page.locator('#adaptiveRecommendationLearn button');
    assert.equal(await action.innerText(), 'Repasar');
    await action.click();
    await page.waitForFunction(() => window.__startedReviewSession === true && window.__openedReviewView === true);
    assert.deepEqual(await page.evaluate(() => ({
      started: window.__startedReviewSession,
      openedReview: window.__openedReviewView,
      activeView: document.querySelector('.app-view.active')?.id
    })), { started: true, openedReview: true, activeView: 'view-srs' });
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('Aprender stops recommending a word after its latest SRS grade is Bien despite older errors', async () => {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    await page.locator('.nav-btn[data-nav-group="learn"]').click();

    await page.evaluate(async () => {
      const now = Date.now();
      await DB.set('srs', 'ptbr_a1_u1_v01', {
        attempts: 5, correct: 2, incorrect: 3, interval: 1, repetition: 1,
        efactor: 2.5, nextReview: now + 86400000, lastReviewed: now, lastQuality: 3
      });
      await App.updateSrsView();
    });

    const card = page.locator('#adaptiveLearningRecommendationLearn');
    await page.waitForFunction(() => {
      const host = document.getElementById('adaptiveLearningRecommendationLearn');
      return Boolean(host && !host.hidden && host.querySelector('button:not(:disabled)'));
    });
    const successfulGradeText = await card.innerText();
    assert.match(successfulGradeText, /Continúa con la siguiente lección/);
    assert.doesNotMatch(successfulGradeText, /Practicar estas palabras/i,
      'a latest grade of Bien (3) must suppress the old error-based recommendation');

    await page.evaluate(async () => {
      const record = await DB.get('srs', 'ptbr_a1_u1_v01');
      record.lastQuality = 2;
      record.lastReviewed = Date.now() + 1;
      await DB.set('srs', 'ptbr_a1_u1_v01', record);
      await App.updateSrsView();
    });
    await page.waitForFunction(() => {
      const host = document.getElementById('adaptiveLearningRecommendationLearn');
      return Boolean(host && !host.hidden && /Practicar estas palabras/.test(host.innerText));
    });
    const unsuccessfulGradeText = await card.innerText();
    assert.match(unsuccessfulGradeText, /eu/i,
      'a latest grade below Bien must keep the word eligible for reinforcement');
    assert.match(unsuccessfulGradeText, /Practicar estas palabras/);
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('Aprender reinforcement starts a session containing only the recommended words', async () => {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    await page.locator('.nav-btn[data-nav-group="learn"]').click();

    const seeded = await page.evaluate(async () => {
      const a1 = CourseData.levels.find(level => level.id === 'A1');
      const words = a1.units.flatMap(unit => unit.vocab || []);
      const selected = words.slice(0, 2);
      const selectedIds = new Set(selected.map(word => word.id));
      const unrelated = words.find(word => word && !selectedIds.has(word.id));
      if (selected.length !== 2 || !unrelated) throw new Error('A1 must supply three distinct SRS words');
      const now = Date.now();
      for (const word of selected) {
        await DB.set('srs', word.id, {
          attempts: 4, correct: 1, incorrect: 3, interval: 1, repetition: 1,
          efactor: 2.5, nextReview: now + 86400000, lastReviewed: now - 86400000, lastQuality: 2
        });
      }
      await App.updateSrsView();
      return { selectedIds: selected.map(word => word.id), unrelatedId: unrelated.id };
    });

    const card = page.locator('#adaptiveLearningRecommendationLearn');
    await page.waitForFunction(() => {
      const host = document.getElementById('adaptiveLearningRecommendationLearn');
      return Boolean(host && !host.hidden && /Practicar estas palabras/.test(host.innerText));
    });
    assert.match(await card.innerText(), /Practicar estas palabras/);

    // Add an unrelated due card after the recommendation is rendered. The click
    // must still start only the selected reinforcement set, not every due item.
    await page.evaluate(async unrelatedId => {
      await DB.set('srs', unrelatedId, {
        attempts: 2, correct: 1, incorrect: 1, interval: 1, repetition: 1,
        efactor: 2.5, nextReview: Date.now() - 1000,
        lastReviewed: Date.now() - 86400000, lastQuality: 2, savedForReview: false
      });
    }, seeded.unrelatedId);

    await card.locator('button').click();
    await page.waitForFunction(() => SRSEngine.activeQueue && SRSEngine.activeQueue.length > 0);
    const session = await page.evaluate(() => ({
      ids: SRSEngine.activeQueue.map(item => item.vocab.id),
      progress: document.getElementById('srsProgressText')?.innerText || '',
      activeView: document.querySelector('.app-view.active')?.id
    }));
    assert.deepEqual([...session.ids].sort(), [...seeded.selectedIds].sort(),
      'reinforcement must exclude unrelated due reviews from its selected session');
    assert.equal(session.ids.length, 2);
    assert.equal(session.activeView, 'view-srs');
    assert.match(session.progress, /Tarjeta 1 de 2/);
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('Aprender recommends and opens the final assessment when all lessons in the current A1 unit are complete', async () => {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    await page.waitForSelector('.learning-unit-node.node-current');
    const seeded = await page.evaluate(async () => {
      const a1 = CourseData.levels.find(level => level.id === 'A1');
      const unit = a1 && a1.units[0];
      if (!unit || !buildUnitAssessmentItems(unit).length) throw new Error('A1 first unit must have a final assessment');
      App.completedUnits = [];
      App.completedLessons = buildUnitLessons(unit).map(lesson => unitLessonProgressKey(unit.id, lesson.index));
      await DB.set('settings', 'completedUnits', App.completedUnits);
      await DB.set('settings', 'completedLessons', App.completedLessons);
      await App.updateSrsView();
      return { unitId: unit.id, completedLessons: App.completedLessons.length };
    });

    const card = page.locator('#adaptiveLearningRecommendationLearn');
    await page.waitForFunction(() => {
      const host = document.getElementById('adaptiveLearningRecommendationLearn');
      return Boolean(host && !host.hidden && host.querySelector('button:not(:disabled)'));
    });
    assert.match(await card.locator('h3').innerText(), /prueba final de la unidad/i);
    assert.equal(await card.locator('button').innerText(), 'Hacer prueba final');
    await card.locator('button').click();
    await page.waitForFunction(() => document.getElementById('view-lesson').classList.contains('active') && LessonEngine.assessmentMode);
    assert.equal(await page.evaluate(() => LessonEngine.currentUnit.id), seeded.unitId);
    assert.ok(seeded.completedLessons > 0);
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('completed unit sheet lets the learner open any completed lesson directly', async () => {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    await page.locator('.nav-btn[data-nav-group="learn"]').click();

    const seeded = await page.evaluate(async () => {
      const level = CourseData.levels.find(entry => entry.id === 'A1');
      const unit = level && level.units[2];
      if (!unit) throw new Error('A1 Unit 3 must exist');
      const lessons = buildUnitLessons(unit);
      if (lessons.length !== 5) throw new Error('A1 Unit 3 must expose five lessons, found ' + lessons.length);
      App.completedUnits = level.units.slice(0, 3).map(entry => entry.id);
      App.completedLessons = lessons.map(lesson => unitLessonProgressKey(unit.id, lesson.index));
      await DB.set('settings', 'completedUnits', App.completedUnits);
      await DB.set('settings', 'completedLessons', App.completedLessons);
      App.openUnitSheet(unit.id);
      return { unitId: unit.id, lessonCount: lessons.length };
    });

    const choices = page.locator('#unitSheetContent .unit-sheet-review-option');
    await page.waitForFunction(() => !document.getElementById('unitSheetOverlay').hidden);
    assert.equal(await choices.count(), seeded.lessonCount);
    assert.match(await page.locator('.unit-sheet-review-choices > p').innerText(), /Elige una lección para repasar/);
    assert.equal(await page.locator('#unitSheetContent .unit-sheet-primary').count(), 0);

    await choices.nth(4).click();
    await page.waitForFunction(() => document.getElementById('view-lesson').classList.contains('active'));
    const opened = await page.evaluate(() => ({
      unitId: LessonEngine.currentUnit.id,
      lessonIndex: LessonEngine.currentLesson.index,
      lessonTitle: LessonEngine.currentLesson.title,
      completedCount: App.completedLessons.length
    }));
    assert.equal(opened.unitId, seeded.unitId);
    assert.equal(opened.lessonIndex, 4, 'the fifth lesson should open directly');
    assert.equal(opened.completedCount, seeded.lessonCount, 'opening a review must not clear completed lessons');
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('phase 5B responsive header and action sheets remain usable from 360px to tablet width', async () => {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 360, height: 800 },
    serviceWorkers: 'block',
    reducedMotion: 'reduce'
  });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    await page.waitForSelector('.learning-unit-node.node-current');

    for (const width of [360, 390, 412, 768]) {
      await page.setViewportSize({ width, height: 800 });
      const header = await page.evaluate(() => {
        const topbar = document.querySelector('.app-topbar');
        const language = document.getElementById('studyLanguageTrigger').getBoundingClientRect();
        const level = document.getElementById('learningLevelTrigger').getBoundingClientRect();
        return {
          viewport: window.innerWidth,
          documentWidth: document.documentElement.scrollWidth,
          topbarWidth: topbar.scrollWidth,
          topbarClientWidth: topbar.clientWidth,
          language: { right: language.right, width: language.width, height: language.height },
          level: { right: level.right, width: level.width, height: level.height },
          languageNameVisible: getComputedStyle(document.getElementById('studyLanguageName')).display !== 'none'
        };
      });
      assert.ok(header.documentWidth <= width, 'document must not overflow at ' + width + 'px: ' + JSON.stringify(header));
      assert.ok(header.topbarWidth <= header.topbarClientWidth + 1, 'topbar must not overflow at ' + width + 'px: ' + JSON.stringify(header));
      assert.ok(header.language.right <= width + 1 && header.language.height >= 44,
        'language trigger must remain visible and touchable at ' + width + 'px: ' + JSON.stringify(header));
      assert.ok(header.level.right <= width + 1 && header.level.height >= 44,
        'level trigger must remain visible and touchable at ' + width + 'px: ' + JSON.stringify(header));
      if (width <= 420) assert.equal(header.languageNameVisible, true,
        'active language name must remain visible at compact width ' + width);

      for (const config of [
        { trigger: '#studyLanguageTrigger', overlay: '#studyLanguageSheetOverlay', sheet: '#studyLanguageSheet' },
        { trigger: '#learningLevelTrigger', overlay: '#learningLevelSheetOverlay', sheet: '#learningLevelSheet' }
      ]) {
        await page.locator(config.trigger).click();
        await page.waitForFunction(selector => !document.querySelector(selector).hidden, config.overlay);
        const geometry = await page.locator(config.sheet).evaluate(el => {
          const box = el.getBoundingClientRect();
          const close = el.querySelector('.learning-sheet-close').getBoundingClientRect();
          return {
            left: box.left, right: box.right, top: box.top, bottom: box.bottom,
            width: box.width, height: box.height,
            close: { left: close.left, right: close.right, top: close.top, bottom: close.bottom, width: close.width, height: close.height }
          };
        });
        assert.ok(geometry.width > 0 && geometry.height > 0, 'action sheet must be visible at ' + width + 'px');
        assert.ok(geometry.left >= -1 && geometry.right <= width + 1,
          'action sheet must fit horizontally at ' + width + 'px: ' + JSON.stringify(geometry));
        assert.ok(geometry.top >= -1 && geometry.bottom <= 801,
          'action sheet must fit the viewport vertically at ' + width + 'px: ' + JSON.stringify(geometry));
        assert.ok(geometry.close.width >= 44 && geometry.close.height >= 44,
          'sheet close control must keep a 44px touch target at ' + width + 'px: ' + JSON.stringify(geometry));
        assert.ok(geometry.close.left >= geometry.left && geometry.close.right <= geometry.right &&
          geometry.close.top >= geometry.top && geometry.close.bottom <= geometry.bottom,
          'sheet close control must remain inside its dialog at ' + width + 'px');
        await page.locator(config.sheet + ' .learning-sheet-close').click();
        await page.waitForFunction(selector => document.querySelector(selector).hidden, config.overlay);
      }
    }
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('compact topbar styles remain consistent after redundant 380px override removal', async () => {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 360, height: 800 },
    serviceWorkers: 'block',
    reducedMotion: 'reduce'
  });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);

    const compactStyles = [];
    for (const width of [360, 380, 390, 412]) {
      await page.setViewportSize({ width, height: 800 });
      compactStyles.push(await page.evaluate(() => {
        const logo = getComputedStyle(document.querySelector('.app-topbar .logo'));
        const mark = getComputedStyle(document.querySelector('.app-topbar .brand-mark'));
        const trigger = getComputedStyle(document.getElementById('studyLanguageTrigger'));
        const name = getComputedStyle(document.getElementById('studyLanguageName'));
        return {
          logoFlexBasis: logo.flexBasis,
          logoMinWidth: logo.minWidth,
          logoGap: logo.gap,
          markWidth: mark.width,
          markHeight: mark.height,
          languageMinWidth: trigger.minWidth,
          languagePaddingLeft: trigger.paddingLeft,
          languagePaddingRight: trigger.paddingRight,
          languageGap: trigger.gap,
          languageNameMaxWidth: name.maxWidth,
          languageNameFontSize: name.fontSize
        };
      }));
    }

    for (const styles of compactStyles.slice(1)) {
      assert.deepEqual(styles, compactStyles[0],
        'the 360–412px header must use one consistent compact style set');
    }
    assert.equal(compactStyles[0].logoFlexBasis, '32px');
    assert.equal(compactStyles[0].markWidth, '32px');
    assert.equal(compactStyles[0].markHeight, '34px');
    assert.equal(compactStyles[0].languageMinWidth, '92px');
    assert.equal(compactStyles[0].languagePaddingLeft, '7px');
    assert.equal(compactStyles[0].languagePaddingRight, '7px');
    assert.equal(compactStyles[0].languageGap, '5px');
    assert.equal(compactStyles[0].languageNameMaxWidth, '54px');
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('380px topbar cascade keeps only effective compact declarations', async () => {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 360, height: 800 },
    serviceWorkers: 'block',
    reducedMotion: 'reduce'
  });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    for (const width of [360, 380]) {
      await page.setViewportSize({ width, height: 800 });
      const styles = await page.evaluate(() => {
        const logo = getComputedStyle(document.querySelector('.app-topbar .logo'));
        const logoName = getComputedStyle(document.querySelector('.app-topbar .logo span'));
        const chip = getComputedStyle(document.querySelector('.topbar-chip'));
        const chipIcon = getComputedStyle(document.querySelector('.topbar-chip .ui-icon'));
        const level = getComputedStyle(document.getElementById('learningLevelTrigger'));
        return {
          logoFlexBasis: logo.flexBasis,
          logoMinWidth: logo.minWidth,
          logoNameDisplay: logoName.display,
          chipFontSize: chip.fontSize,
          chipIconWidth: chipIcon.width,
          levelMinWidth: level.minWidth,
          levelPaddingLeft: level.paddingLeft,
          levelGap: level.gap
        };
      });
      assert.equal(styles.logoFlexBasis, '32px');
      assert.equal(styles.logoMinWidth, '32px');
      assert.equal(styles.logoNameDisplay, 'none');
      assert.equal(styles.chipFontSize, '10.24px');
      assert.equal(styles.chipIconWidth, '12px');
      assert.equal(styles.levelMinWidth, '70px');
      assert.equal(styles.levelPaddingLeft, '4px');
      assert.equal(styles.levelGap, '3px');
    }
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});
