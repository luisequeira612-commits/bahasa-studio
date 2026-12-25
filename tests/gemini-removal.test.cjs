'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const serviceWorker = fs.readFileSync(path.join(root, 'service-worker.js'), 'utf8');
const workflow = fs.readFileSync(path.join(root, '.github/workflows/regression.yml'), 'utf8');

test('published app has no AI provider client, endpoint, key UI, or chat handler', () => {
  assert.doesNotMatch(html, /gemini-request\.js|GeminiRequest|generativelanguage\.googleapis\.com|sendAiMessage|saveApiKey|forgetApiKey|apiKeyInput/);
  assert.match(html, /<h1>Ayuda de estudio<\/h1>/);
  assert.match(html, /App\.switchView\('route'\)/);
  assert.match(html, /App\.switchView\('dict'\)/);
  assert.doesNotMatch(serviceWorker, /gemini|generativelanguage/i);
  assert.doesNotMatch(workflow, /gemini-request\.test\.cjs|gemini-request\.js/);
});

test('startup removes only the obsolete Gemini credential', () => {
  assert.match(html, /await DB\.delete\('settings', 'geminiApiKey'\)/);
  assert.doesNotMatch(html, /DB\.get\('settings', 'geminiApiKey'\)|DB\.set\('settings', 'geminiApiKey'/);

  const start = html.indexOf('const DB = {');
  const end = html.indexOf('/* 2. CURRÍCULOS POR IDIOMA:', start);
  assert.ok(start >= 0 && end > start, 'DB wrapper block must exist');
  const dbSource = html.slice(start, end);
  const db = vm.runInNewContext(dbSource + '\nDB', {
    Promise, Error,
    ProgressNamespace: { storageKey: (_store, key) => String(key) }
  });

  const settings = new Map([
    ['geminiApiKey', 'obsolete-secret'],
    ['activeLanguage', 'pt-BR'],
    ['audioPlaybackRate', 0.85]
  ]);
  const progress = new Map([['completedUnits', ['u1']]]);
  let transactionArgs;
  db.db = {
    transaction: (...args) => {
      transactionArgs = args;
      return {
        objectStore: store => ({
          delete: key => (store === 'settings' ? settings : progress).delete(key)
        }),
        set oncomplete(handler) { queueMicrotask(handler); },
        set onerror(_) {},
        set onabort(_) {}
      };
    }
  };

  return db.delete('settings', 'geminiApiKey').then(() => {
    assert.deepEqual(transactionArgs, ['settings', 'readwrite']);
    assert.equal(settings.has('geminiApiKey'), false);
    assert.equal(settings.get('activeLanguage'), 'pt-BR');
    assert.equal(settings.get('audioPlaybackRate'), 0.85);
    assert.deepEqual(progress.get('completedUnits'), ['u1']);
  });
});
