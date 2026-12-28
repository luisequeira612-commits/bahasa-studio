'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

test('lesson vocabulary hint follows the active course without hardcoding Indonesian', () => {
    const runtime = fs.readFileSync(path.join(__dirname, '..', 'lesson-engine.js'), 'utf8');
    const expected = '💡 Toca una palabra en ${getLessonApp().escapeHtml(languageName.toLowerCase())} para consultar su significado sin salir de la lección.';
    assert.ok(
        runtime.includes(expected),
        'the lesson hint should use the active course language rather than a fixed Indonesian label'
    );
    assert.equal(
        runtime.includes('Toca una palabra en indonesio para consultar su significado sin salir de la lección.'),
        false,
        'the old Indonesian-only hint must not return'
    );
});
