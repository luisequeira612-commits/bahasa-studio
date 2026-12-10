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

async function openLearningPath(viewport = { width: 360, height: 800 }) {
  const serverInfo = await startServer();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport,
    serviceWorkers: 'block',
    reducedMotion: 'reduce'
  });
  const page = await context.newPage();
  await page.goto(serverInfo.url, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof App !== 'undefined' && typeof DB !== 'undefined' && DB.db);
  await page.waitForSelector('.learning-unit-node.node-current');
  return { ...serverInfo, browser, context, page };
}

async function closeLearningPath(fixture) {
  await fixture.context.close();
  await fixture.browser.close();
  await new Promise(resolve => fixture.server.close(resolve));
}

test('collapsible path keeps the current section open and exposes accessible controls for other sections', async () => {
  const fixture = await openLearningPath();
  const { page } = fixture;

  try {
    const sections = page.locator('#courseContainer .unit-path-section');
    assert.ok(await sections.count() >= 2, 'A1 must render multiple eight-unit sections');

    const currentSection = page.locator('#courseContainer .unit-path-section:has(.learning-unit-node.node-current)');
    assert.equal(await currentSection.count(), 1, 'exactly one section contains the current unit');

    const currentToggle = currentSection.locator('.unit-section-toggle');
    assert.equal(await currentToggle.count(), 1, 'each section heading exposes a dedicated disclosure control');
    assert.equal(await currentToggle.getAttribute('aria-expanded'), 'true');
    assert.equal(await currentToggle.getAttribute('aria-disabled'), 'true', 'the current section cannot be collapsed');
    const currentStageId = await currentToggle.getAttribute('aria-controls');
    assert.ok(currentStageId, 'the current section toggle identifies its controlled stage');
    assert.equal(await page.locator('#' + currentStageId).isVisible(), true);

    const otherSection = sections.filter({ hasNot: page.locator('.learning-unit-node.node-current') }).first();
    const otherToggle = otherSection.locator('.unit-section-toggle');
    assert.equal(await otherToggle.count(), 1);
    assert.equal(await otherToggle.getAttribute('aria-expanded'), 'false');
    const otherStageId = await otherToggle.getAttribute('aria-controls');
    assert.ok(otherStageId);
    assert.equal(await page.locator('#' + otherStageId).isVisible(), false, 'non-current sections start collapsed');

    await otherToggle.click();
    assert.equal(await otherToggle.getAttribute('aria-expanded'), 'true');
    assert.equal(await page.locator('#' + otherStageId).isVisible(), true);
    await otherToggle.press('Enter');
    assert.equal(await otherToggle.getAttribute('aria-expanded'), 'false', 'keyboard activation collapses an expanded section');
    assert.equal(await page.locator('#' + otherStageId).isVisible(), false);

    const toolsButton = otherSection.locator('.unit-tools-trigger');
    assert.equal(await toolsButton.isVisible(), true, 'tools remain available while the stage is collapsed');
    await toolsButton.click();
    await page.waitForFunction(() => !document.getElementById('learningToolsSheetOverlay').hidden);
    await page.locator('.learning-sheet-close[aria-label="Cerrar herramientas"]').click();
    await page.waitForFunction(() => document.getElementById('learningToolsSheetOverlay').hidden);

    assert.equal(await currentToggle.isDisabled(), true, 'the current section control remains disabled');
    assert.equal(await currentToggle.getAttribute('aria-expanded'), 'true', 'the current section remains expanded');
    assert.equal(await page.locator('#' + currentStageId).isVisible(), true);
  } finally {
    await closeLearningPath(fixture);
  }
});

test('emergency unit jump opens the destination section before scrolling to the current unit', async () => {
  const fixture = await openLearningPath();
  const { page } = fixture;

  try {
    const targetUnitId = await page.evaluate(() => CourseData.levels.find(level => level.id === 'A1').units[8].id);
    await page.evaluate(unitId => {
      localStorage.setItem('bahasaStudioUnitSkipId', unitId);
      App.selectedLearningLevel = 'A1';
      App.renderCourseRoute();
      App.scrollToCurrentUnit(false);
    }, targetUnitId);

    const currentNode = page.locator('#courseContainer .learning-unit-node.node-current');
    assert.equal(await currentNode.getAttribute('data-unit-id'), targetUnitId);
    const destinationSection = page.locator('#courseContainer .unit-path-section:has(.learning-unit-node.node-current)');
    const destinationToggle = destinationSection.locator('.unit-section-toggle');
    assert.equal(await destinationToggle.getAttribute('aria-expanded'), 'true');
    assert.equal(await destinationToggle.getAttribute('aria-disabled'), 'true');
    const stageId = await destinationToggle.getAttribute('aria-controls');
    assert.equal(await page.locator('#' + stageId).isVisible(), true);
    assert.equal(await currentNode.isVisible(), true, 'the emergency destination is visible after the scroll');
  } finally {
    await closeLearningPath(fixture);
  }
});

test('jump-to-current returns to a visible current node without leaving its section collapsed', async () => {
  const fixture = await openLearningPath({ width: 390, height: 740 });
  const { page } = fixture;

  try {
    await page.evaluate(() => {
      window.scrollTo(0, document.documentElement.scrollHeight);
      App.updateJumpToCurrentVisibility();
    });
    const jumpButton = page.locator('#jumpToCurrentUnitBtn');
    await page.waitForFunction(() => !document.getElementById('jumpToCurrentUnitBtn').hidden);
    await jumpButton.click();

    const currentNode = page.locator('#courseContainer .learning-unit-node.node-current');
    await page.waitForFunction(() => {
      const node = document.querySelector('#courseContainer .learning-unit-node.node-current');
      if (!node) return false;
      const rect = node.getBoundingClientRect();
      return rect.top >= 0 && rect.bottom <= window.innerHeight;
    });
    const section = page.locator('#courseContainer .unit-path-section:has(.learning-unit-node.node-current)');
    const toggle = section.locator('.unit-section-toggle');
    assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
    assert.equal(await currentNode.isVisible(), true);
  } finally {
    await closeLearningPath(fixture);
  }
});
