export function checkTarget(target) {
  if (typeof target !== 'string' || !target.trim()) return [];
  const hasLetters = /[\p{L}]/u.test(target);
  const hasJapaneseScript = /[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]/u.test(target);
  if (hasLetters && !hasJapaneseScript) return [{
    code: 'JA_TARGET_WITHOUT_JAPANESE_SCRIPT',
    message: 'Comprueba que la forma japonesa use kana o kanji; una sigla internacional puede ser una excepción válida.'
  }];
  return [];
}
