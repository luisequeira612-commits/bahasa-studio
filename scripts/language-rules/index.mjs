import * as ptBR from './pt-BR.mjs';
import * as enUS from './en-US.mjs';
import * as ru from './ru.mjs';
import * as ko from './ko.mjs';
import * as ja from './ja.mjs';

const RULES = Object.freeze({
  'pt-BR': ptBR,
  en: enUS,
  'en-US': enUS,
  ru,
  ko,
  ja
});

export function checkLanguageTarget(language, target) {
  const rules = RULES[language];
  return rules ? rules.checkTarget(target) : [];
}
