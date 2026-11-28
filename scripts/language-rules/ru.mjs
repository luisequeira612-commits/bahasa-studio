export function checkTarget(target) {
  if (typeof target !== 'string' || !target.trim()) return [];
  const hasLetters = /[\p{L}]/u.test(target);
  const hasCyrillic = /[\u0400-\u04FF]/u.test(target);
  if (hasLetters && !hasCyrillic) return [{
    code: 'RU_TARGET_WITHOUT_CYRILLIC',
    message: 'Comprueba que la forma rusa esté escrita en cirílico; una sigla o préstamo puede ser una excepción válida.'
  }];
  return [];
}
