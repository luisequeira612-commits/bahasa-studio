'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const engine = fs.readFileSync(path.join(root, 'srs-engine.js'), 'utf8');

test('SRS engine is loaded as a module before the inline application runtime', () => {
    const moduleTag = html.indexOf('<script src="./srs-engine.js"></script>');
    const inlineRuntime = html.indexOf('<script>', moduleTag);
    assert.ok(moduleTag >= 0, 'SRS engine module is included');
    assert.ok(html.indexOf('<script src="./srs-records.js"></script>') < moduleTag, 'SRS record merger loads first');
    assert.ok(inlineRuntime > moduleTag, 'SRS engine loads before the inline runtime');
    assert.doesNotMatch(html, /const SRSEngine\s*=/);
});

test('SRS engine preserves legacy vocabulary aliases and public operations', () => {
    for (const id of ['v24', 'v25', 'v26', 'v27', 'v28', 'v33', 'v39', 'v109', 'v110', 'v117', 'v118', 'v121', 'v123']) {
        assert.ok(engine.includes(id + ':'), 'missing legacy alias ' + id);
    }
    for (const method of ['markForReview', 'recordAttempt', 'getDuplicateWordIds', 'getMergedSrsItem',
        'saveAttemptForDuplicateWords', 'getDueItems', 'startSession', 'renderCard', 'exitSession',
        'updateDashboardAfterExit', 'revealAnswer', 'submitGrade']) {
        assert.match(engine, new RegExp(method + '\\s*\\('));
    }
});
