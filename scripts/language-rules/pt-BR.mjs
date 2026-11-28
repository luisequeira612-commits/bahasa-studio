const MISSING_DIACRITICS = new Map([
  ['voce', 'você'], ['nao', 'não'], ['tambem', 'também'], ['agua', 'água'],
  ['coracao', 'coração'], ['informacao', 'informação'], ['familia', 'família'],
  ['facil', 'fácil'], ['onibus', 'ônibus'], ['ingles', 'inglês'],
  ['portugues', 'português'], ['matematica', 'matemática'], ['musica', 'música'],
  ['ultimo', 'último'], ['numero', 'número'], ['possivel', 'possível']
]);

export function checkTarget(target) {
  if (typeof target !== 'string' || !target.trim()) return [];
  const findings = [];
  for (const token of target.match(/[\p{L}]+/gu) || []) {
    const expected = MISSING_DIACRITICS.get(token.toLocaleLowerCase('pt-BR'));
    if (expected) findings.push({
      code: 'PT_BR_POSSIBLE_MISSING_DIACRITIC',
      message: 'Confira a acentuação: a forma comum esperada pode ser «' + expected + '».'
    });
  }
  if (target !== target.normalize('NFC')) findings.push({
    code: 'PT_BR_UNICODE_NOT_NFC',
    message: 'O texto contém caracteres Unicode que não estão normalizados em NFC.'
  });
  return findings;
}
