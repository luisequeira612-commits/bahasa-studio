export interface VerificationIssue {
  severity: 'error' | 'warning';
  path: string;
  code: string;
  message: string;
}

const isRecord = (value: unknown): value is Record<string, unknown> => value !== null && typeof value === 'object' && !Array.isArray(value);
const nonEmpty = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0;
const normalizeLocator = (value: string) => value.normalize('NFC').trim().replace(/\/+$/, '');

const CURRENT_STATUSES = new Set(['not_checked', 'cross_checked', 'verified_primary']);
const LEGACY_STATUS_ALIASES = new Set(['cross_checked_secondary']);

function add(issues: VerificationIssue[], severity: VerificationIssue['severity'], path: string, code: string, message: string): void {
  issues.push({ severity, path, code, message });
}

function sourceLocator(source: Record<string, unknown>): string | null {
  const locator = nonEmpty(source.url) ? source.url : source.reference;
  return nonEmpty(locator) ? normalizeLocator(locator) : null;
}

function validSourceIdentity(source: unknown): source is Record<string, unknown> {
  return isRecord(source) && nonEmpty(source.name) &&
    (nonEmpty(source.url) || nonEmpty(source.reference));
}

export function validateVerificationContract(verification: unknown, basePath = 'verification'): VerificationIssue[] {
  const issues: VerificationIssue[] = [];
  if (!isRecord(verification) || !nonEmpty(verification.status)) {
    add(issues, 'error', basePath, 'VERIFICATION_INVALID',
      'verification debe ser un objeto con status como texto no vacío.');
    return issues;
  }

  const status = verification.status;
  const sources = verification.sources;
  if (sources !== undefined && !Array.isArray(sources)) {
    add(issues, 'error', basePath + '.sources', 'VERIFICATION_SOURCES_INVALID',
      'sources debe ser un array.');
    return issues;
  }

  if (LEGACY_STATUS_ALIASES.has(status)) {
    add(issues, 'warning', basePath + '.status', 'VERIFICATION_STATUS_LEGACY_ALIAS',
      'cross_checked_secondary es un alias histórico; usa cross_checked en contenido nuevo.');
  } else if (!CURRENT_STATUSES.has(status)) {
    add(issues, 'warning', basePath + '.status', 'VERIFICATION_STATUS_UNKNOWN',
      'El estado no pertenece al contrato actual; se conserva por compatibilidad y requiere revisión.');
  }

  (Array.isArray(sources) ? sources : []).forEach((source, index) => {
    if (typeof source === 'string' && nonEmpty(source)) return; // Historical free-text references remain readable.
    if (!validSourceIdentity(source) ||
        !['primary', 'secondary', 'corpus_documentation'].includes(source.kind as string) ||
        (source.kind === 'secondary' && source.independent !== true)) {
      add(issues, 'warning', basePath + '.sources[' + index + ']',
        'VERIFICATION_SOURCE_INVALID',
        'La fuente debe incluir name, kind (primary, secondary o corpus_documentation) y url o reference; las fuentes secundarias requieren independent: true.');
    }
  });

  const sourceObjects = (Array.isArray(sources) ? sources : []).filter(validSourceIdentity);
  if (status === 'cross_checked' || LEGACY_STATUS_ALIASES.has(status)) {
    const independentSecondary = sourceObjects.filter(source =>
      source.kind === 'secondary' && source.independent === true && sourceLocator(source)
    );
    const distinct = new Set(independentSecondary.map(sourceLocator));
    if (distinct.size < 2) {
      add(issues, 'error', basePath + '.sources', 'VERIFICATION_EVIDENCE_INSUFFICIENT',
        'cross_checked requiere al menos dos fuentes secundarias independientes, identificadas y distintas.');
    }
  }

  if (status === 'verified_primary' &&
      !sourceObjects.some(source => source.kind === 'primary' && sourceLocator(source))) {
    add(issues, 'error', basePath + '.sources', 'VERIFICATION_PRIMARY_SOURCE_REQUIRED',
      'verified_primary requiere registrar al menos una fuente primaria identificable; solo el dueño puede asignar este estado.');
  }

  return issues;
}
