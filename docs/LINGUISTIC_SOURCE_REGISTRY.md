# Registro de fuentes lingüísticas de BS-ADS

**Estado:** catálogo inicial de investigación. No es una autorización de descarga, extracción, redistribución ni publicación.

## Archivos de referencia

- Datos: `data/linguistic-source-registry.json`
- Validador determinista: `scripts/linguistic-source-registry.mjs`
- Pruebas: `tests/autonomous-verification.test.mjs`
- Política de uso e ingestión: `docs/EXTERNAL_LINGUISTIC_SOURCES.md`

## Regla para todos los agentes y cuentas ChatGPT

Antes de usar una fuente para proponer vocabulario:

1. Buscar el recurso concreto en el registro, no solo el nombre del proveedor.
2. Confirmar que coincidan dataset, idioma, variante y versión.
3. Revisar la licencia del recurso exacto y separar consulta, procesamiento y redistribución.
4. Si el recurso no existe, proponer un registro nuevo con `approvalStatus: "pending_review"` y `ingestionAllowed: false`.
5. No cambiar un recurso a `approved_for_ingestion` ni activar `ingestionAllowed` sin revisión humana explícita y evidencia completa.
6. Registrar la procedencia de cada afirmación lingüística en la entrada léxica; el registro de datasets no sustituye esa evidencia por palabra.

## Estados

| Campo | Valores | Significado |
|---|---|---|
| `approvalStatus` | `pending_review` | Falta revisar el recurso exacto. |
| | `research_only` | Puede orientar investigación manual; no habilita importación. |
| | `blocked` | No usar para ingestión. |
| | `approved_for_ingestion` | Aprobación humana explícita para el alcance y versión descritos. |
| `license.status` | `open`, `permission_required`, `unknown`, `not_applicable` | Estado declarado de la licencia; no es una conclusión automática del validador. |
| `redistribution` | `allowed`, `restricted`, `prohibited`, `unknown` | Permiso de redistribución para el recurso exacto. |
| `ingestionAllowed` | `true` / `false` | Interruptor de ingestión, que permanece desactivado por defecto. |

## Requisitos para habilitar ingestión

El validador exige que un recurso marcado para ingestión tenga, como mínimo:

- `approvalStatus: "approved_for_ingestion"` y `ingestionAllowed: true`.
- Licencia abierta identificada por nombre o URL.
- `redistribution: "allowed"`.
- Fecha real `termsReviewedAt` y responsable `reviewedBy`.
- Versión concreta o fecha real `retrievedAt`.
- Instrucciones de atribución.
- Identificadores únicos, URL HTTP(S), idioma y variante declarados.

Si falta cualquiera de estas condiciones, el validador devuelve errores y la ingestión debe permanecer detenida. Una validación estructural correcta no demuestra que la licencia sea jurídicamente compatible ni que el dataset sea lingüísticamente fiable.

## Alcance de esta fase

- El registro inicial incluye perfiles de Wiktionary, Tatoeba, OPUS y Leipzig.
- OPUS y Leipzig se registran como catálogos: cada corpus o paquete debe tener su propio registro y licencia.
- Las oraciones Tatoeba y su audio son recursos distintos; el audio exige revisión por contribución.
- No hay descargas, scraping, llamadas de red, caché ni importación automática.
- No se incorporan corpus, dumps, audio ni grandes listas al repositorio.
- El validador solo revisa metadatos locales y no cambia estados ni concede permisos.

La siguiente fase podrá implementar adaptadores de consulta únicamente después de definir permisos, cuotas, caché, límites de tamaño y aprobación independiente. Las cuentas ChatGPT deben seguir el mismo registro y no inventar fuentes, licencias, fechas de consulta ni aprobaciones.
