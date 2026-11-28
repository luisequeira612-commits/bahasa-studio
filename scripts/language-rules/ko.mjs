export function checkTarget(target) {
  if (typeof target !== 'string' || !target.trim()) return [];
  const hasLetters = /[\p{L}]/u.test(target);
  const hasHangul = /[\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F]/u.test(target);
  if (hasLetters && !hasHangul) return [{
    code: 'KO_TARGET_WITHOUT_HANGUL',
    message: 'Comprueba que la forma coreana esté escrita en hangul; una sigla o préstamo extranjero puede ser una excepción válida.'
  }];
  return [];
}
