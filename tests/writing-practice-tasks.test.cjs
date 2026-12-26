'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '..', 'writing-practice-tasks.js'), 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox);
const tasks = sandbox.window.WritingPracticeTasks;
test('catalogue contains four A1 and four A2 prompts', () => {
 assert.equal(tasks.filter(task => task.level === 'A1').length, 4);
 assert.equal(tasks.filter(task => task.level === 'A2').length, 4);
});
test('task identifiers are unique and all prompts have the required content', () => {
 assert.equal(new Set(tasks.map(task => task.id)).size, tasks.length);
 for (const task of tasks) {
  assert.ok(task.title && task.situation && task.example);
  assert.ok(Array.isArray(task.checklist) && task.checklist.length >= 3);
 }
});
test('A2 prompts retain vocabulary support and examples', () => {
 for (const id of ['budget','online-meeting','compare-decisions']) {
  const task = tasks.find(item => item.id === id);
  assert.ok(task && task.level === 'A2');
  assert.ok(Array.isArray(task.vocabulary) && task.vocabulary.length > 0);
 }
});
test('catalogue remains frozen', () => assert.equal(Object.isFrozen(tasks), true));

test('catalogue entries and nested reference lists are immutable', () => {
 for (const task of tasks) {
  assert.equal(Object.isFrozen(task), true, task.id);
  assert.equal(Object.isFrozen(task.checklist), true, task.id + ' checklist');
  if (task.vocabulary) assert.equal(Object.isFrozen(task.vocabulary), true, task.id + ' vocabulary');
 }
});
