'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

test('multilingual audio workflow exposes German as a selectable language', () => {
  const workflow = fs.readFileSync(path.join(__dirname, '..', '.github', 'workflows', 'audio.yml'), 'utf8');
  assert.match(workflow, /options:\s*\[all,\s*en,\s*it,\s*fr,\s*de\]/);
  assert.match(workflow, /options:\s*\['10',\s*'50',\s*'150',\s*'200',\s*'250',\s*'300',\s*'450',\s*'600'\]/);
});
