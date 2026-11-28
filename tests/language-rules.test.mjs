import test from 'node:test';
import assert from 'node:assert/strict';
import { checkTarget as checkPtBR } from '../scripts/language-rules/pt-BR.mjs';
import { checkTarget as checkEnglish } from '../scripts/language-rules/en-US.mjs';
import { checkTarget as checkRussian } from '../scripts/language-rules/ru.mjs';
import { checkTarget as checkKorean } from '../scripts/language-rules/ko.mjs';
import { checkTarget as checkJapanese } from '../scripts/language-rules/ja.mjs';
import { checkLanguageTarget } from '../scripts/language-rules/index.mjs';

test('Brazilian Portuguese flags a small curated set of likely missing diacritics', () => {
  assert.ok(checkPtBR('voce').some(item => item.code === 'PT_BR_POSSIBLE_MISSING_DIACRITIC'));
  assert.deepEqual(checkPtBR('você, não, água'), []);
});

test('Brazilian Portuguese reports non-NFC text without rewriting it', () => {
  assert.ok(checkPtBR('cafe\u0301').some(item => item.code === 'PT_BR_UNICODE_NOT_NFC'));
});

test('English flags only a curated list of common spelling mistakes', () => {
  assert.ok(checkEnglish('definately').some(item => item.code === 'EN_US_POSSIBLE_MISSPELLING'));
  assert.deepEqual(checkEnglish('definitely, receive, separate'), []);
});

test('Russian script check allows Cyrillic and warns on romanized-only text', () => {
  assert.deepEqual(checkRussian('привет'), []);
  assert.ok(checkRussian('privet').some(item => item.code === 'RU_TARGET_WITHOUT_CYRILLIC'));
});

test('Korean script check requires Hangul but does not reject mixed text', () => {
  assert.deepEqual(checkKorean('안녕하세요'), []);
  assert.deepEqual(checkKorean('K-pop 한류'), []);
  assert.ok(checkKorean('annyeong').some(item => item.code === 'KO_TARGET_WITHOUT_HANGUL'));
});

test('Japanese script check accepts kana, kanji and mixed writing, including katakana', () => {
  assert.deepEqual(checkJapanese('ひらがな'), []);
  assert.deepEqual(checkJapanese('漢字'), []);
  assert.deepEqual(checkJapanese('コンピューター'), []);
  assert.deepEqual(checkJapanese('AI・日本語'), []);
  assert.ok(checkJapanese('nihongo').some(item => item.code === 'JA_TARGET_WITHOUT_JAPANESE_SCRIPT'));
});

test('language registry returns no rule for languages outside this phase', () => {
  assert.deepEqual(checkLanguageTarget('id', 'terima kasih'), []);
  assert.deepEqual(checkLanguageTarget('fr', 'bonjour'), []);
});
