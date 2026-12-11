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
    if (!filename.startsWith(root + path.sep) && filename !== path.join(root, 'index.html')) {
      res.writeHead(403).end('Forbidden');
      return;
    }
    fs.readFile(filename, (err, content) => {
      if (err) return res.writeHead(404).end('Not found');
      const ext = path.extname(filename);
      const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.json':'application/json; charset=utf-8', '.css':'text/css; charset=utf-8', '.svg':'image/svg+xml' };
      res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream' });
      res.end(content);
    });
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => resolve({
      server,
      url: 'http://127.0.0.1:' + server.address().port + '/'
    }));
  });
}

test('phase four learning screen works at 360px, preserves controls, sticky sections and unit sheet', async () => {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 360, height: 800 },
    serviceWorkers: 'block',
    reducedMotion: 'no-preference'
  });
  const page = await context.newPage();
  const artifacts = path.join(root, 'artifacts', 'phase-4');
  fs.mkdirSync(artifacts, { recursive: true });

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    await page.waitForSelector('.learning-unit-node.node-current');

    assert.equal(await page.locator('.current-unit-start-bubble').count(), 1);
    assert.equal(await page.locator('.current-unit-title').count(), 1);
    assert.match(await page.locator('#learningLevelTrigger').getAttribute('aria-label'), /A1 seleccionado/);
    assert.equal(await page.locator('.level-progress-chevron').isVisible(), true, 'the compact level chip keeps its chevron visible at 360px');
    assert.equal(await page.locator('.node-progress-value').getAttribute('stroke-dashoffset'), '207.35');
    assert.equal(await page.locator('.unit-path-section-banner h3').first().innerText(), 'Sección 1');

    await page.screenshot({ path: path.join(artifacts, 'learning-screen-360.png'), fullPage: true });
    await page.locator('.unit-path-stage').first().screenshot({ path: path.join(artifacts, 'current-node-bubble-and-ring.png') });

    const toolIds = ['aiGeneratorDrawer', 'writingPracticeDrawer', 'conversationPracticeDrawer'];
    for (const [index, id] of toolIds.entries()) {
      await page.locator('.unit-tools-trigger').first().click();
      await page.waitForFunction(() => !document.getElementById('learningToolsSheetOverlay').hidden);
      await page.locator('.learning-tool-sheet-row').nth(index).click();
      await page.waitForFunction(id => document.getElementById(id).open, id);
      assert.notEqual(await page.locator('#' + id).evaluate(el => getComputedStyle(el).display), 'none');
      await page.evaluate(id => App.toggleLearningTool(id), id);
    }

    await page.locator('.current-unit-start-bubble').click();
    await page.waitForFunction(() => !document.getElementById('unitSheetOverlay').hidden);
    assert.match(await page.locator('#unitSheetTitle').innerText(), /.+/);
    await page.screenshot({ path: path.join(artifacts, 'unit-bottom-sheet.png') });
    await page.locator('.unit-sheet-close').click();
    await page.waitForFunction(() => document.getElementById('unitSheetOverlay').hidden, null, { timeout: 2000 });

    await page.evaluate(() => window.scrollTo(0, 480));
    await page.waitForTimeout(120);
    const stickyTop = await page.locator('.unit-path-section-banner').first().evaluate(el => el.getBoundingClientRect().top);
    assert.ok(stickyTop >= 56 && stickyTop <= 60, 'first section banner should stick directly below the compact 58px top bar: ' + stickyTop);
    await page.screenshot({ path: path.join(artifacts, 'sticky-section-banner.png') });

    for (const [group, view] of [['review','srs'],['tutor','ai'],['profile','profile'],['learn','route']]) {
      await page.locator('.nav-btn[data-nav-group="' + group + '"]').click();
      assert.equal(await page.locator('.nav-btn.active').getAttribute('data-nav-group'), group);
      assert.equal(await page.locator('#view-' + view).evaluate(el => el.classList.contains('active')), true);
    }

    const cdp = await context.newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await page.evaluate(() => {
      App.selectLearningLevel('B1');
      window.scrollTo(0, 0);
    });
    const renderMs = await page.evaluate(() => {
      const start = performance.now();
      App.renderCourseRoute();
      return performance.now() - start;
    });
    assert.ok(renderMs < 3000, 'B1 50-unit render exceeded 3 seconds under 4x CPU throttle: ' + renderMs.toFixed(1) + 'ms');

    // The collapsible Path now keeps non-current stages closed. Expand the next
    // section so this sticky-handoff check has enough document height to scroll.
    await page.locator('.unit-path-section-banner').nth(1).locator('.unit-section-toggle').click();
    const secondBanner = page.locator('.unit-path-section-banner').nth(1);
    const secondDocumentTop = await secondBanner.evaluate(el => el.getBoundingClientRect().top + window.scrollY);
    await page.evaluate(y => window.scrollTo(0, y - 58), secondDocumentTop);
    await page.waitForTimeout(120);
    const secondTop = await secondBanner.evaluate(el => el.getBoundingClientRect().top);
    assert.ok(secondTop >= 56 && secondTop <= 60, 'next section banner should replace the previous sticky banner below the compact top bar: ' + secondTop);
    await page.screenshot({ path: path.join(artifacts, 'sticky-next-section-banner.png') });
    await cdp.detach();
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('phase four path geometry is collision-free at 360px across levels and zigzag positions', async () => {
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
    await page.waitForSelector('.learning-unit-node');
    const layouts = await page.evaluate(() => {
      const levels = CourseData.levels;
      const prerequisite = {
        A2: levels.find(level => level.id === 'A1').units.at(-1).id,
        B1: levels.find(level => level.id === 'A2').units.at(-1).id,
        B2: levels.find(level => level.id === 'B1').units.at(-1).id
      };
      const scenarios = [];
      for (const levelId of ['A1', 'A2', 'B1', 'B2']) {
        const level = levels.find(entry => entry.id === levelId);
        const indices = levelId === 'B2' ? [0] : level.units.length > 15 ? [0, 1, 2, 3, 7, 8, 15] : [0, 1, 2, 3, 7];
        for (const index of indices) {
          App.selectedLearningLevel = levelId;
          App.completedUnits = [
            ...(prerequisite[levelId] ? [prerequisite[levelId]] : []),
            ...level.units.slice(0, index).map(unit => unit.id)
          ];
          App.completedLessons = [];
          window.scrollTo(0, 0);
          App.renderCourseRoute();
          const current = [...document.querySelectorAll('#courseContainer .learning-unit-node')].find(node => node.dataset.pathState === 'current');
          const stage = current.closest('.unit-path-stage');
          const nodes = [...stage.querySelectorAll('.learning-unit-node')];
          const bubble = stage.querySelector('.current-unit-start-bubble');
          const title = stage.querySelector('.current-unit-title');
          const banner = current.closest('.unit-path-section').querySelector('.unit-path-section-banner');
          const rect = node => {
            const r = node.getBoundingClientRect();
            return { left:r.left, right:r.right, top:r.top, bottom:r.bottom, width:r.width, height:r.height };
          };
          const currentIndex = nodes.indexOf(current);
          const neighbors = [nodes[currentIndex - 1], nodes[currentIndex + 1]].filter(Boolean);
          const bubbleRect = rect(bubble);
          const titleRect = rect(title);
          const currentRect = rect(current);
          const ringRect = rect(current.querySelector('.node-progress-ring'));
          const ringGap = ringRect.top + 2.5 - bubbleRect.bottom;
          const horizontalBubbleClearance = neighbors.map(node => {
            const r = rect(node);
            return Math.max(r.left - bubbleRect.right, bubbleRect.left - r.right);
          });
          const horizontalTitleClearance = neighbors.map(node => {
            const r = rect(node);
            return Math.max(r.left - titleRect.right, titleRect.left - r.right);
          });
          const next = nodes[currentIndex + 1];
          const nextRect = next ? rect(next) : null;
          const recommendationInsideStage = Boolean(stage.querySelector('#adaptiveRecommendationLearn'));
          const nodeEdgeGaps = nodes.slice(1).map((node, i) => rect(node).top - rect(nodes[i]).bottom);
          scenarios.push({
            levelId, index, currentIndex, currentId:current.dataset.unitId,
            expectedId:level.units[index].id,
            documentWidth:document.documentElement.scrollWidth,
            stageWidth:current.parentElement.clientWidth,
            overflowing:[...document.querySelectorAll('body *')].map(el => { const r=el.getBoundingClientRect(); return {tag:el.tagName,id:el.id,cls:typeof el.className==='string'?el.className:'',left:Math.round(r.left),right:Math.round(r.right),width:Math.round(r.width)}; }).filter(item => item.width > 0 && (item.right > 360 || item.left < 0)).sort((a,b) => b.right-a.right).slice(0,12),
            bubble: bubbleRect, title:titleRect, node:currentRect,
            ringGap, horizontalBubbleClearance, horizontalTitleClearance, nodeEdgeGaps,
            recommendationInsideStage, nextNode:nextRect,
            titleNextGap:nextRect ? nextRect.top - titleRect.bottom : null,
            firstNodeGap:rect(nodes[0]).top - rect(banner).bottom,
            bannerGap:index === 0 ? bubbleRect.top - rect(banner).bottom : null,
            nodeSize:{width:currentRect.width,height:currentRect.height}
          });
        }
      }
      return scenarios;
    });

    assert.equal(layouts.length, 22);
    for (const layout of layouts) {
      assert.equal(layout.currentId, layout.expectedId, layout.levelId + ' current unit should be at zigzag index ' + layout.index);
      assert.ok(layout.documentWidth <= 360, layout.levelId + ' must not overflow horizontally: ' + JSON.stringify({
        documentWidth: layout.documentWidth, viewportWidth: 360, stageWidth: layout.stageWidth, overflowing: layout.overflowing
      }));
      assert.equal(layout.nodeSize.width, 56);
      assert.equal(layout.nodeSize.height, 56);
      assert.ok(layout.ringGap >= 10, layout.levelId + ' bubble must stay 10px clear of the outer ring');
      assert.ok(layout.horizontalBubbleClearance.every(gap => gap >= 9),
        layout.levelId + ' bubble must not overlap adjacent zigzag nodes: ' + JSON.stringify(layout.horizontalBubbleClearance));
      assert.ok(layout.horizontalTitleClearance.every(gap => gap >= 9),
        layout.levelId + ' title must not invade adjacent zigzag columns: ' + JSON.stringify(layout.horizontalTitleClearance));
      for (const [gapIndex, gap] of layout.nodeEdgeGaps.entries()) {
        const expectedGap = gapIndex === layout.currentIndex - 1 ? 74 :
          gapIndex === layout.currentIndex ? 56 : 18;
        assert.ok(Math.abs(gap - expectedGap) <= 1,
          layout.levelId + ' node edge gap should include only the current-title clearance: ' + gap);
      }
      assert.equal(layout.recommendationInsideStage, false,
        layout.levelId + ' recommendation must stay outside the unit path stage');
      if (layout.titleNextGap !== null) assert.ok(layout.titleNextGap >= 15,
        layout.levelId + ' next node must leave space below the one-line title');
      const expectedFirstNodeGap = layout.currentIndex === 0 ? 80 : 24;
      assert.ok(Math.abs(layout.firstNodeGap - expectedFirstNodeGap) <= 1,
        layout.levelId + ' first node should reserve the bubble clearance only when it is current');
      if (layout.bannerGap !== null) assert.ok(Math.abs(layout.bannerGap - 18) <= 1,
        layout.levelId + ' first bubble should have a visible 18px gap after the section banner');
    }

    const progress = await page.evaluate(() => {
      const level = CourseData.levels.find(entry => entry.id === 'A1');
      const current = level.units[2];
      App.selectedLearningLevel = 'A1';
      App.completedUnits = level.units.slice(0, 2).map(unit => unit.id);
      App.completedLessons = [current.id + '::0'];
      App.renderCourseRoute();
      const node = document.querySelector('.learning-unit-node.node-current');
      const ring = node.querySelector('.node-progress-value');
      const longest = CourseData.levels.flatMap(entry => entry.units).reduce((best, unit) =>
        String(unit.title || '').length > String(best.title || '').length ? unit : best);
      const originalTitle = current.title;
      current.title = longest.title;
      App.renderCourseRoute();
      const title = document.querySelector('.current-unit-title');
      const titleResult = {
        text:title.textContent,
        width:title.clientWidth,
        scrollWidth:title.scrollWidth,
        whiteSpace:getComputedStyle(title).whiteSpace,
        lineClamp:getComputedStyle(title).webkitLineClamp,
        height:title.getBoundingClientRect().height,
        overflow:getComputedStyle(title).overflow,
        textOverflow:getComputedStyle(title).textOverflow
      };
      current.title = originalTitle;
      App.renderCourseRoute();
      return {
        dashOffset:ring.getAttribute('stroke-dashoffset'),
        circumference:ring.getAttribute('stroke-dasharray'),
        lessonCount:buildUnitLessons(current).length,
        titleResult,
        fullTitle:originalTitle,
        unitId:current.id
      };
    });
    assert.equal(progress.circumference, '207.35');
    assert.ok(progress.lessonCount >= 2, 'the current unit should have multiple lessons');
    const expectedPercent = Math.round(100 / progress.lessonCount);
    const expectedOffset = Number(progress.circumference) * (1 - expectedPercent / 100);
    assert.ok(Math.abs(Number(progress.dashOffset) - expectedOffset) < 0.02,
      'one completed lesson should fill exactly its share of the ring: actual=' + progress.dashOffset + ', expected=' + expectedOffset + ', lessons=' + progress.lessonCount + ', unit=' + progress.fullTitle);
    assert.equal(progress.titleResult.whiteSpace, 'normal');
    assert.equal(progress.titleResult.lineClamp, '2');
    assert.ok(progress.titleResult.height <= 30, 'longest curriculum title must be clamped to two lines');
    assert.ok(progress.titleResult.width <= 106, 'the longest title must fit within the 106px column limit');
    assert.equal(progress.titleResult.overflow, 'hidden');
    assert.equal(progress.titleResult.textOverflow, 'ellipsis');
    assert.doesNotMatch(progress.titleResult.text, /^Unidad\s+\d+\s*:/i);
    const sheetTitle = await page.evaluate(id => {
      App.openUnitSheet(id);
      return document.getElementById('unitSheetTitle').textContent;
    }, progress.unitId);
    assert.equal(sheetTitle, progress.fullTitle,
      'the bottom sheet must retain the complete unit title');
    const sheetStyle = await page.evaluate(id => {
      App.openUnitSheet(id);
      const sheet = document.getElementById('unitBottomSheet');
      const track = document.querySelector('.unit-sheet-lesson-track');
      const fill = track.querySelector('.progress-fill');
      const description = document.querySelector('.unit-sheet-description');
      const primary = document.querySelector('.unit-sheet-primary');
      const secondary = document.querySelector('.unit-sheet-grammar-toggle');
      return {
        background:getComputedStyle(sheet).backgroundColor,
        text:getComputedStyle(sheet).color,
        description:getComputedStyle(description).color,
        border:getComputedStyle(sheet).borderTopWidth,
        bottomPadding:sheet.style.paddingBottom,
        trackBackground:getComputedStyle(track).backgroundColor,
        trackHeight:track.getBoundingClientRect().height,
        fillBackground:getComputedStyle(fill).backgroundColor,
        primaryBackground:getComputedStyle(primary).backgroundColor,
        secondaryBorder:getComputedStyle(secondary).borderTopWidth,
        trackContrast:(() => {
          const c=track.getBoundingClientRect();
          const color=getComputedStyle(track).backgroundColor.match(/[\d.]+/g).slice(0,3).map(Number);
          const lum=color.map(v=>{const x=v/255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4;});
          const l=lum[0]*.2126+lum[1]*.7152+lum[2]*.0722;
          return 1.05/(l+.05);
        })()
      };
    }, progress.unitId);
    assert.equal(sheetStyle.background, 'rgb(255, 255, 255)');
    assert.equal(sheetStyle.text, 'rgb(31, 41, 55)');
    assert.equal(sheetStyle.description, 'rgb(75, 85, 99)');
    assert.equal(sheetStyle.border, '1px');
    assert.match(sheetStyle.bottomPadding, /safe-area-inset-bottom/);
    assert.equal(sheetStyle.trackBackground, 'rgb(138, 148, 163)');
    assert.equal(sheetStyle.trackHeight, 8);
    assert.ok(sheetStyle.trackContrast >= 3, 'gray track must meet 3:1 contrast');
    assert.equal(sheetStyle.fillBackground, 'rgb(0, 103, 198)');
    assert.ok(sheetStyle.primaryBackground !== 'rgba(0, 0, 0, 0)');
    assert.ok(Number.parseFloat(sheetStyle.secondaryBorder) >= 1, 'secondary action must retain its outline');
    await page.evaluate(() => App.closeUnitSheet());

    const scrollCheck = await page.evaluate(() => {
      App.selectLearningLevel('A1');
      App.scrollToCurrentUnit(false);
      const current=document.querySelector('.learning-unit-node.node-current');
      const bubble=document.querySelector('.current-unit-start-bubble');
      const banner=current.closest('.unit-path-section').querySelector('.unit-path-section-banner');
      return { bubbleTop:bubble.getBoundingClientRect().top, bannerBottom:banner.getBoundingClientRect().bottom,
        nodeTop:current.getBoundingClientRect().top, nodeBottom:current.getBoundingClientRect().bottom,
        stickyTop:parseFloat(getComputedStyle(banner).top) };
    });
    assert.ok(scrollCheck.bubbleTop >= scrollCheck.bannerBottom + 10,
      'automatic scroll must leave the complete start bubble below the sticky banner: ' + JSON.stringify(scrollCheck));
    assert.ok(scrollCheck.nodeTop >= scrollCheck.bannerBottom + 50,
      'automatic scroll must leave the current node below the sticky banner: ' + JSON.stringify(scrollCheck));

    const contrast = await page.evaluate(() => {
      const rgb = value => value.match(/[\d.]+/g).slice(0, 3).map(Number);
      const lum = color => {
        const channels = rgb(color).map(v => {
          const c = v / 255;
          return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
        });
        return channels[0] * .2126 + channels[1] * .7152 + channels[2] * .0722;
      };
      const ratio = (a,b) => {
        const x=lum(a), y=lum(b);
        return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
      };
      const banner=document.querySelector('.unit-path-section-banner');
      const chip=document.querySelector('.topbar-chip');
      const active=document.querySelector('.nav-btn.active');
      const bannerStyle=getComputedStyle(banner);
      const chipStyle=getComputedStyle(chip);
      const topbarBackground=getComputedStyle(document.querySelector('.app-topbar')).backgroundColor;
      const effectiveChipBackground=style => style.backgroundColor === 'rgba(0, 0, 0, 0)'
        ? topbarBackground
        : style.backgroundColor;
      const chipBackground=effectiveChipBackground(chipStyle);
      const pill=active.querySelector('.nav-pill-content');
      const pillStyle=getComputedStyle(pill);
      const result={
        banner:ratio(bannerStyle.color,bannerStyle.backgroundColor),
        chip:ratio(chipStyle.color,chipBackground),
        activePill:ratio(pillStyle.color,pillStyle.backgroundColor),
        activeIcon:ratio(getComputedStyle(pill.querySelector('svg')).color,pillStyle.backgroundColor),
        navHeight:active.getBoundingClientRect().height,
        navHeights:[...document.querySelectorAll('.nav-btn')].map(button => button.getBoundingClientRect().height),
        chipIcon:ratio(getComputedStyle(chip.querySelector('svg')).color,chipBackground),
        chipGap:getComputedStyle(document.querySelector('.topbar-metrics')).gap
      };
      document.body.classList.add('dark-mode');
      const darkChip=getComputedStyle(chip);
      const darkChipBackground=effectiveChipBackground(darkChip);
      result.darkChip=ratio(darkChip.color,darkChipBackground);
      result.darkChipIcon=ratio(getComputedStyle(chip.querySelector('svg')).color,darkChipBackground);
      document.body.classList.remove('dark-mode');
      return result;
    });
    assert.ok(contrast.banner >= 4.5, 'petroleum banner text contrast: ' + contrast.banner);
    assert.ok(contrast.chip >= 4.5 && contrast.darkChip >= 4.5, 'topbar chip text contrast in both themes: ' + JSON.stringify(contrast));
    assert.ok(contrast.chipIcon >= 3 && contrast.darkChipIcon >= 3, 'topbar chip icons need 3:1 contrast: ' + JSON.stringify(contrast));
    assert.ok(contrast.activePill >= 4.5 && contrast.activeIcon >= 3, 'active tab pill contrast: ' + JSON.stringify(contrast));
    assert.equal(contrast.chipGap, '4px', 'topbar chips should have 4px separation at 360px');
    assert.ok(contrast.navHeight >= 44, 'bottom navigation touch target must be at least 44px high');
    assert.ok(contrast.navHeights.every(height => height === contrast.navHeights[0]), 'all bottom tabs must have the same height');
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('compact language picker is accessible, catalog-driven and fits the 360px learning header', async () => {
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

    assert.equal(await page.locator('#studyLanguageCard').count(), 0, 'large language card must be removed');
    assert.equal(await page.locator('#studyLanguageSelect').count(), 0, 'the old select must be removed');
    assert.equal(await page.locator('#studyLanguageTrigger').isVisible(), true);
    assert.equal(await page.locator('#studyLanguageTrigger').getAttribute('aria-label').then(value => /Portugués actual/.test(value)), true);
    assert.equal(await page.locator('#studyLanguageFlag').innerText(), '🇧🇷');
    assert.equal(await page.locator('#studyLanguageName').innerText(), 'Portugués',
      'the active language name must be visible beside its flag');
    assert.equal(await page.locator('#studyLanguageName').isVisible(), true);

    const header = await page.locator('.app-topbar').evaluate(el => {
      const metrics = el.querySelector('.topbar-metrics').getBoundingClientRect();
      const trigger = el.querySelector('#studyLanguageTrigger').getBoundingClientRect();
      const brandMark = el.querySelector('.brand-mark').getBoundingClientRect();
      return {
        width: el.getBoundingClientRect().width,
        scrollWidth: el.scrollWidth,
        metricsRight: metrics.right,
        languageRight: trigger.right,
        languageWidth: trigger.width,
        languageHeight: trigger.height,
        brandMarkWidth: brandMark.width,
        brandMarkHeight: brandMark.height,
        viewport: window.innerWidth
      };
    });
    assert.ok(header.width <= header.viewport, 'topbar must fit the viewport: ' + JSON.stringify(header));
    assert.ok(header.scrollWidth <= header.viewport, 'topbar must not overflow horizontally: ' + JSON.stringify(header));
    assert.ok(header.languageRight <= header.viewport, 'language chip must remain visible: ' + JSON.stringify(header));
    assert.ok(header.languageWidth >= 88 && header.languageHeight >= 48, 'language chip must show the language name and keep a comfortable touch target');
    assert.equal(header.brandMarkWidth, 32, 'the brand mark must retain its documented 32px width on compact screens');
    assert.equal(header.brandMarkHeight, 34, 'the brand mark must retain its documented 34px height on compact screens');

    for (const width of [390, 412]) {
      await page.setViewportSize({ width, height: 800 });
      await page.waitForFunction(() => {
        const compact = window.matchMedia('(max-width: 380px)').matches;
        const streak = document.getElementById('studyStreakText');
        const xp = document.getElementById('studyDailyXpText');
        return streak?.textContent.trim() === (compact ? '0' : '0 días') &&
          xp?.textContent.trim() === (compact ? '0/30 XP' : 'Meta: 0/30 XP');
      });
      const responsive = await page.locator('.app-topbar').evaluate(el => ({
        width: el.getBoundingClientRect().width,
        scrollWidth: el.scrollWidth,
        languageRight: document.getElementById('studyLanguageTrigger').getBoundingClientRect().right,
        viewport: window.innerWidth
      }));
      assert.ok(responsive.scrollWidth <= width && responsive.languageRight <= width,
        'language-first topbar must fit at ' + width + 'px: ' + JSON.stringify(responsive));
      assert.equal(await page.locator('#studyLanguageName').isVisible(), true,
        'active language name must remain visible at ' + width + 'px');
    }
    await page.setViewportSize({ width: 360, height: 800 });

    const route = await page.locator('.unit-path-section-banner').first().evaluate(el => {
      const recommendationElement = document.getElementById('adaptiveRecommendationLearn');
      const recommendation = recommendationElement.getBoundingClientRect();
      const learningElement = document.getElementById('adaptiveLearningRecommendationLearn');
      const learningRecommendation = learningElement.getBoundingClientRect();
      const node = document.querySelector('.learning-unit-node.node-current').getBoundingClientRect();
      return {
        top: el.getBoundingClientRect().top,
        bottom: el.getBoundingClientRect().bottom,
        recommendationVisible: !recommendationElement.hidden && getComputedStyle(recommendationElement).display !== 'none',
        recommendation: { height:recommendation.height, top:recommendation.top + window.scrollY, bottom:recommendation.bottom + window.scrollY },
        learningRecommendationVisible: !learningElement.hidden && getComputedStyle(learningElement).display !== 'none',
        learningRecommendation: { top:learningRecommendation.top + window.scrollY, bottom:learningRecommendation.bottom + window.scrollY },
        node: node.toJSON(),
        nodeDocumentTop: node.top + window.scrollY,
        scrollY: window.scrollY
      };
    });
    assert.equal(route.recommendationVisible, false,
      'Learn must not reserve space for the compact SRS card when there are no pending reviews: ' + JSON.stringify(route));
    assert.equal(route.learningRecommendationVisible, true,
      'Learn should show the independent adaptive learning recommendation: ' + JSON.stringify(route));
    assert.equal(route.recommendation.height, 0,
      'hidden SRS card must have zero height and reserve no space: ' + JSON.stringify(route));
    assert.ok(route.learningRecommendation.bottom <= route.nodeDocumentTop,
      'adaptive learning recommendation must not overlap the first unit node: ' + JSON.stringify(route));
    assert.ok(route.top >= 58 && route.top < 800,
      'unit path banner must remain directly below the top bar when no review card is needed: ' + JSON.stringify(route));
    assert.ok(route.node.top < 800 && route.node.bottom > 0, 'current unit must appear in the first mobile viewport');

    await page.locator('#studyLanguageTrigger').click();
    const overlay = page.locator('#studyLanguageSheetOverlay');
    await page.waitForFunction(() => !document.getElementById('studyLanguageSheetOverlay').hidden);
    assert.equal(await page.locator('#studyLanguageSheet').getAttribute('role'), 'dialog');
    assert.equal(await page.locator('#studyLanguageSheet').getAttribute('aria-modal'), 'true');
    assert.equal(await page.locator('#studyLanguageCurrentName').innerText(), 'Portugués');
    const currentProgress = await page.locator('#studyLanguageCurrentProgress').innerText();
    const levelChipPercent = await page.locator('#levelProgressPercent').innerText();
    assert.match(currentProgress, /^A1 · \d+% completado/);
    assert.ok(currentProgress.includes('A1 · ' + levelChipPercent + ' completado'),
      'language sheet and level chip must use the same active-course progress');
    assert.deepEqual(await page.locator('#studyLanguageUpcomingList .language-picker-name strong').allTextContents(),
      ['Alemán', 'Neerlandés', 'Ruso', 'Japonés', 'Coreano']);
    assert.equal(await page.locator('#studyLanguageAvailableSection').isHidden(), false,
      'Disponibles appears when published courses are ready');
    assert.deepEqual(await page.locator('#studyLanguageAvailableList .language-picker-name strong').allTextContents(),
      ['Portugués', 'Inglés', 'Italiano', 'Francés']);
    assert.equal(await page.locator('#studyLanguageUpcomingList .language-picker-row').count(), 5);
    assert.equal(await page.locator('#studyLanguageUpcomingList .language-picker-row button').count(), 0,
      'upcoming languages must not be interactive buttons');
    assert.equal(await page.locator('#studyLanguageUpcomingList input[type=radio]').count(), 0,
      'upcoming languages must not look like radio options');
    assert.equal(await page.locator('#studyLanguageUpcomingList .language-picker-soon').count(), 5);
    assert.equal(await page.locator('#studyLanguageUpcomingList .language-picker-soon').first().innerText(), 'Pronto');

    await page.locator('.learning-sheet-close[aria-label="Cerrar selector de idioma"]').click();
    await page.waitForFunction(() => document.getElementById('studyLanguageSheetOverlay').hidden);

    await page.locator('#studyLanguageTrigger').click();
    await page.waitForFunction(() => !document.getElementById('studyLanguageSheetOverlay').hidden);
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => document.getElementById('studyLanguageSheetOverlay').hidden);

    await page.locator('#studyLanguageTrigger').click();
    await page.waitForFunction(() => !document.getElementById('studyLanguageSheetOverlay').hidden);
    await overlay.click({ position: { x: 6, y: 6 } });
    await page.waitForFunction(() => document.getElementById('studyLanguageSheetOverlay').hidden);

    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
    assert.equal(await page.evaluate(() => LanguageManager.getActiveLanguage()), 'pt-BR',
      'active Brazilian Portuguese selection must persist after reload');
    assert.equal(await page.locator('#studyLanguageFlag').innerText(), '🇧🇷');
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('mobile streak and XP indicators remain readable but visually secondary', async () => {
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
    await page.waitForFunction(() => {
      const streak = document.getElementById('studyStreakText');
      const xp = document.getElementById('studyDailyXpText');
      return streak?.dataset.fullLabel === '0 días' && xp?.dataset.fullLabel === 'Meta: 0/30 XP';
    });

    for (const width of [360, 390, 412]) {
      await page.setViewportSize({ width, height: 800 });
      await page.waitForFunction(() => {
        const compact = window.matchMedia('(max-width: 380px)').matches;
        const streak = document.getElementById('studyStreakText');
        const xp = document.getElementById('studyDailyXpText');
        return streak?.textContent.trim() === (compact ? '0' : '0 días') &&
          xp?.textContent.trim() === (compact ? '0/30 XP' : 'Meta: 0/30 XP');
      });
      const metrics = await page.evaluate(() => {
        const streak = document.querySelector('.topbar-streak');
        const xp = document.querySelector('.topbar-xp');
        const style = el => {
          const css = getComputedStyle(el);
          return {
            background: css.backgroundColor,
            border: css.borderTopColor,
            color: css.color,
            fontSize: css.fontSize,
            fontWeight: css.fontWeight,
            minHeight: css.minHeight
          };
        };
        const streakText = document.getElementById('studyStreakText');
        const xpText = document.getElementById('studyDailyXpText');
        const streakChip = streakText.closest('.topbar-chip');
        const xpChip = xpText.closest('.topbar-chip');
        return {
          streakText: streakText.textContent.trim(),
          xpText: xpText.textContent.trim(),
          streakFullLabel: streakText.dataset.fullLabel || '',
          xpFullLabel: xpText.dataset.fullLabel || '',
          streakAriaLabel: streakChip?.getAttribute('aria-label') || '',
          xpAriaLabel: xpChip?.getAttribute('aria-label') || '',
          streakVisible: streak.getBoundingClientRect().width > 0,
          xpVisible: xp.getBoundingClientRect().width > 0,
          streakStyle: style(streak),
          xpStyle: style(xp),
          topbarWidth: document.querySelector('.app-topbar').scrollWidth,
          viewport: window.innerWidth
        };
      });

      // Narrow screens intentionally shorten visible labels; the complete labels remain available to assistive technology.
      const compact = width <= 380;
      assert.equal(metrics.streakText, compact ? '0' : '0 días');
      assert.equal(metrics.xpText, compact ? '0/30 XP' : 'Meta: 0/30 XP');
      assert.equal(metrics.streakFullLabel, '0 días');
      assert.equal(metrics.xpFullLabel, 'Meta: 0/30 XP');
      assert.equal(metrics.streakAriaLabel, 'Racha actual: 0 días');
      assert.equal(metrics.xpAriaLabel, 'XP de hoy frente a tu meta: Meta: 0/30 XP');
      assert.equal(metrics.streakVisible, true);
      assert.equal(metrics.xpVisible, true);
      assert.equal(metrics.streakStyle.background, 'rgba(0, 0, 0, 0)',
        'streak must not look like a prominent filled pill');
      assert.equal(metrics.xpStyle.background, 'rgba(0, 0, 0, 0)',
        'XP must not look like a prominent filled pill');
      assert.equal(metrics.streakStyle.color, 'rgb(91, 100, 114)');
      assert.equal(metrics.xpStyle.color, 'rgb(91, 100, 114)');
      assert.equal(metrics.streakStyle.fontWeight, '600');
      assert.equal(metrics.xpStyle.fontWeight, '600');
      assert.ok(metrics.topbarWidth <= width, 'activity indicators must not cause header overflow: ' + JSON.stringify(metrics));
    }
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('Learn pending review card fits one compact row and disappears when the queue is empty', async () => {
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
    await page.locator('.nav-btn[data-nav-group="learn"]').click();
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.evaluate(() => App.renderAdaptiveRecommendation({
      dueCount: 18,
      weakWords: [],
      isolatedWords: [],
      language: 'id',
      supportedLanguages: ['id'],
      skillStatsByLanguage: {
        id: {
          listening: { attempts: 10, correct: 8 },
          recognition: { attempts: 10, correct: 9 }
        }
      }
    }));

    const card = page.locator('#adaptiveRecommendationLearn');
    assert.equal(await card.isVisible(), true);
    assert.equal(await card.locator('.adaptive-review-card-title').innerText(), '18 palabras listas para repasar');
    assert.equal(await card.locator('.adaptive-review-card-focus').innerText(), 'Punto débil: escucha (80%)');
    assert.equal(await card.locator('button').innerText(), 'Repasar');

    const layout = await page.evaluate(() => {
      const card = document.getElementById('adaptiveRecommendationLearn');
      const topbar = document.querySelector('.app-topbar');
      const banner = document.querySelector('.unit-path-section-banner');
      const cardRect = card.getBoundingClientRect();
      const topbarRect = topbar.getBoundingClientRect();
      const bannerRect = banner.getBoundingClientRect();
      return {
        height: cardRect.height,
        topGap: cardRect.top - topbarRect.bottom,
        bannerGap: bannerRect.top - cardRect.bottom,
        rowDisplay: getComputedStyle(card.querySelector('.adaptive-review-card-row')).display,
        rowDirection: getComputedStyle(card.querySelector('.adaptive-review-card-row')).flexDirection
      };
    });
    assert.ok(layout.height >= 64 && layout.height <= 80, 'card height must stay between 64 and 80px: ' + JSON.stringify(layout));
    assert.ok(layout.topGap >= 12 && layout.topGap <= 16, 'card must leave 12–16px below the top bar: ' + JSON.stringify(layout));
    assert.ok(layout.bannerGap >= 12 && layout.bannerGap <= 16, 'card must leave 12–16px before the section banner: ' + JSON.stringify(layout));
    assert.equal(layout.rowDisplay, 'flex');
    assert.equal(layout.rowDirection, 'row');

    await page.evaluate(() => App.renderAdaptiveRecommendation({
      dueCount: 0,
      weakWords: [],
      isolatedWords: [],
      language: 'id',
      supportedLanguages: ['id'],
      skillStatsByLanguage: {}
    }));
    assert.equal(await card.isVisible(), false, 'card must disappear when no SRS reviews are due');
    assert.equal(await card.evaluate(el => el.getBoundingClientRect().height), 0, 'hidden card must not leave a blank gap');
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test('mobile level progress ring presents zero as a quiet, accessible starting state', async () => {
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
    await page.evaluate(() => App.renderCourseRoute());

    for (const width of [360, 390, 412, 768]) {
      await page.setViewportSize({ width, height: 800 });
      const ring = await page.evaluate(() => {
        const element = document.getElementById('levelProgressRing');
        const inner = document.getElementById('levelProgressPercent');
        const style = getComputedStyle(element);
        const innerStyle = getComputedStyle(inner);
        return {
          percent: inner.textContent.trim(),
          empty: element.classList.contains('is-empty'),
          background: style.backgroundImage,
          textColor: innerStyle.color,
          width: element.getBoundingClientRect().width,
          height: element.getBoundingClientRect().height,
          label: element.getAttribute('aria-label'),
          triggerLabel: document.getElementById('learningLevelTrigger').getAttribute('aria-label'),
          topbarWidth: document.querySelector('.app-topbar').scrollWidth,
          viewport: window.innerWidth
        };
      });

      assert.equal(ring.percent, '0%');
      assert.equal(ring.empty, true, 'zero progress must use the quiet empty-state treatment');
      assert.match(ring.background, /138, 148, 163/);
      assert.doesNotMatch(ring.background, /0, 103, 198/,
        'zero progress must not display a misleading filled accent segment');
      assert.equal(ring.textColor, 'rgb(123, 132, 146)');
      assert.equal(ring.width, 28);
      assert.equal(ring.height, 28);
      assert.match(ring.label, /0%/);
      assert.match(ring.triggerLabel, /0%/);
      assert.ok(ring.topbarWidth <= width, 'progress ring must not cause header overflow: ' + JSON.stringify(ring));
    }
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});
