'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const dashboard = html.slice(html.indexOf('updateStudyDashboard() {'), html.indexOf('async markUnitCompleted', html.indexOf('updateStudyDashboard() {')));

test('skill profile labels fewer than ten attempts as preliminary data', () => {
  assert.match(dashboard, /stats\.attempts < 10/);
  assert.match(dashboard, /datos iniciales \(mínimo 10\)/);
});

test('skill profile only displays an accuracy percentage after ten attempts', () => {
  assert.match(dashboard, /stats\.attempts < 10/);
  assert.match(dashboard, /resultCounts \+ ' · ' \+ accuracy \+ '% acierto'/);
  assert.match(dashboard, /'Sin intentos'/);
});

test('writing sessions remain visible even before scored writing attempts exist', () => {
  assert.match(dashboard, /key === 'writing' && stats\.sessions/);
  assert.match(dashboard, /prácticas libres/);
});

test('skill accuracy always exposes its correct and incorrect attempt counts', () => {
  assert.match(dashboard, /stats\.correct \+ ' aciertos · ' \+ stats\.incorrect \+ ' errores'/);
  assert.match(dashboard, /resultCounts \+ ' · datos iniciales \(mínimo 10\)'/);
  assert.match(dashboard, /resultCounts \+ ' · ' \+ accuracy \+ '% acierto'/);
});

test('writing free-practice sessions and conversation sessions remain separate from scored attempts', () => {
  assert.match(dashboard, /skillStats\.conversation/);
  assert.match(dashboard, /conversation\.attempts/);
  assert.match(dashboard, /respuestas guiadas/);
  assert.match(dashboard, /sesiones completadas/);
});
