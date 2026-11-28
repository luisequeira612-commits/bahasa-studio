import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateRepository } from './validate-curriculum.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LANGUAGE_CODE = /^[a-z]{2}(?:-[A-Za-z]{2})?$/;

function languageFromIssuePath(issuePath) {
  if (typeof issuePath !== 'string') return null;
  const code = issuePath.split('/')[0];
  return LANGUAGE_CODE.test(code) ? code : null;
}

function countSeverity(issues, severity) {
  return issues.filter(item => item.severity === severity).length;
}

function formatIssue(item) {
  return '- **' + item.severity.toUpperCase() + ' · ' + item.code + '** — `' +
    item.path + '`: ' + item.message;
}

export function buildLanguageReports(report) {
  const languageCodes = new Set((report.levels || []).map(item => item.language));
  for (const item of report.issues || []) {
    const code = languageFromIssuePath(item.path);
    if (code) languageCodes.add(code);
  }

  const reports = [];
  for (const language of [...languageCodes].sort()) {
    const levels = (report.levels || [])
      .filter(item => item.language === language)
      .sort((a, b) => a.level.localeCompare(b.level));
    const issues = (report.issues || [])
      .filter(item => languageFromIssuePath(item.path) === language)
      .sort((a, b) => {
        const severity = (a.severity === 'error' ? 0 : 1) - (b.severity === 'error' ? 0 : 1);
        return severity || a.path.localeCompare(b.path) || a.code.localeCompare(b.code);
      });
    const errors = countSeverity(issues, 'error');
    const warnings = countSeverity(issues, 'warning');
    const lines = [
      '# Informe de validación curricular: ' + language,
      '',
      '> Informe estructural automático. No equivale a revisión nativa ni certifica gramática, naturalidad o adecuación MCER.',
      '',
      '## Resumen',
      '',
      '- Niveles inspeccionados: **' + levels.length + '**',
      '- Unidades encontradas: **' + levels.reduce((sum, item) => sum + item.units, 0) + '**',
      '- Unidades publicadas declaradas: **' + levels.reduce((sum, item) => sum + item.published, 0) + '**',
      '- Errores bloqueantes: **' + errors + '**',
      '- Advertencias informativas: **' + warnings + '**',
      '- Resultado estructural: **' + (errors ? 'REQUIERE CORRECCIÓN' : 'SIN ERRORES BLOQUEANTES') + '**',
      '',
      '## Cobertura por nivel',
      '',
      '| Nivel | Unidades encontradas | Unidades publicadas |',
      '|---|---:|---:|',
      ...(levels.length
        ? levels.map(item => '| ' + item.level + ' | ' + item.units + ' | ' + item.published + ' |')
        : ['| Sin niveles inspeccionados | 0 | 0 |']),
      '',
      '## Errores bloqueantes',
      '',
      ...(issues.filter(item => item.severity === 'error').length
        ? issues.filter(item => item.severity === 'error').map(formatIssue)
        : ['No se encontraron errores bloqueantes.']),
      '',
      '## Advertencias informativas',
      '',
      ...(issues.filter(item => item.severity === 'warning').length
        ? issues.filter(item => item.severity === 'warning').map(formatIssue)
        : ['No se encontraron advertencias.']),
      '',
      '## Interpretación',
      '',
      '- Los errores señalan incumplimientos estructurales que requieren corrección.',
      '- Las advertencias requieren revisión humana; algunas reglas lingüísticas son heurísticas y pueden producir falsos positivos.',
      '- El validador no modifica el contenido ni determina por sí solo si un curso está listo para publicarse.',
      ''
    ];
    reports.push({ language, filename: language + '.md', content: lines.join('\n') });
  }
  return reports;
}

export function renderIndexReport(report, languageReports) {
  const summary = report.summary || {};
  const lines = [
    '# Informes de validación curricular',
    '',
    '> Reportes estructurales automáticos; no son una revisión nativa ni una certificación lingüística.',
    '',
    '## Resumen global',
    '',
    '- Idiomas con datos inspeccionados: **' + (summary.languages ?? languageReports.length) + '**',
    '- Niveles: **' + (summary.levels ?? 0) + '**',
    '- Unidades: **' + (summary.units ?? 0) + '**',
    '- Entradas de vocabulario: **' + (summary.vocab ?? 0) + '**',
    '- Errores bloqueantes: **' + (summary.errors ?? 0) + '**',
    '- Advertencias informativas: **' + (summary.warnings ?? 0) + '**',
    '',
    '## Informes por idioma',
    '',
    '| Idioma | Niveles | Unidades | Errores | Advertencias | Informe |',
    '|---|---:|---:|---:|---:|---|'
  ];
  for (const item of languageReports) {
    const levels = (report.levels || []).filter(level => level.language === item.language);
    const issues = (report.issues || []).filter(issue => languageFromIssuePath(issue.path) === item.language);
    lines.push('| ' + item.language + ' | ' + levels.length + ' | ' +
      levels.reduce((sum, level) => sum + level.units, 0) + ' | ' +
      countSeverity(issues, 'error') + ' | ' + countSeverity(issues, 'warning') +
      ' | [' + item.filename + '](' + item.filename + ') |');
  }
  if (!languageReports.length) lines.push('| Sin informes por idioma | 0 | 0 | 0 | 0 | — |');
  lines.push('', '## Alcance y límites', '',
    '- Los informes cubren los manifiestos y bloques que el validador común pudo inspeccionar.',
    '- El currículo legacy de indonesio se omite en esta fase porque sus manifiestos usan adaptadores históricos separados.',
    '- Un nivel ausente del informe no debe interpretarse como un nivel completo o publicable.',
    '- Las advertencias lingüísticas son señales de revisión, no correcciones automáticas.',
    '');
  return lines.join('\n');
}

export function generateReports(report, outputDir) {
  const languageReports = buildLanguageReports(report);
  fs.mkdirSync(outputDir, { recursive: true });
  for (const item of languageReports) {
    fs.writeFileSync(path.join(outputDir, item.filename), item.content, 'utf8');
  }
  fs.writeFileSync(path.join(outputDir, 'index.md'), renderIndexReport(report, languageReports), 'utf8');
  return languageReports;
}

function main(args) {
  const outputIndex = args.indexOf('--output-dir');
  const outputDir = outputIndex >= 0 && args[outputIndex + 1]
    ? path.resolve(process.cwd(), args[outputIndex + 1])
    : path.join(ROOT, 'artifacts', 'curriculum-validation');
  const report = validateRepository();
  const generated = generateReports(report, outputDir);
  process.stdout.write('Informes Markdown generados: ' + generated.length +
    ' idiomas + índice en ' + path.relative(process.cwd(), outputDir) + '.\n');
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : '';
if (invokedPath === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
