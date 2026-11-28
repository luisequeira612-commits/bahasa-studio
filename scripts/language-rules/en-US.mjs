const COMMON_MISSPELLINGS = new Map([
  ['alot', 'a lot'], ['definately', 'definitely'], ['seperate', 'separate'],
  ['recieve', 'receive'], ['occured', 'occurred'], ['untill', 'until'],
  ['wich', 'which'], ['thier', 'their'], ['becuase', 'because']
]);

export function checkTarget(target) {
  if (typeof target !== 'string' || !target.trim()) return [];
  const findings = [];
  for (const token of target.match(/[A-Za-z]+/g) || []) {
    const expected = COMMON_MISSPELLINGS.get(token.toLowerCase());
    if (expected) findings.push({
      code: 'EN_US_POSSIBLE_MISSPELLING',
      message: 'Comprueba la posible errata «' + token + '»; la forma habitual es «' + expected + '».'
    });
  }
  return findings;
}
