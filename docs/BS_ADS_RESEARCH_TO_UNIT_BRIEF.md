# BS-ADS: research result → unit brief

## Objetivo

Cerrar el puente entre una investigación ya realizada y el contrato de autoría de una unidad, sin convertir automáticamente una fuente o una observación en contenido certificado.

Flujo seguro:

`fuente sugerida → página consultada → evidencia registrada → resultado de investigación → unit brief`

Nunca:

`fuente sugerida → curso`.

## Entrada

El normalizador acepta:

- `researchBrief`: un `bs_ads_agent_research_brief` existente.
- `researchResult`: un `bs_ads_agent_unit_research_result` con identidad de unidad, contexto de vocabulario y candidatos investigados.
- Cada candidato conserva `candidate_unverified` + `not_checked`.
- Cada evidencia incluye URL HTTP(S) de la página exacta, fecha real, rol de fuente, claims soportados, observación original, base de independencia y estado/licencia.

## Salida

Devuelve el contrato `bs_ads_agent_unit_brief` usado por la capa de autoría existente y añade `sourceResearch` con conteo de evidencia y gates de no certificación.

Queda listo para pasar a `buildAgentBatchUnitBrief`, pero todavía requiere revisión lingüística, CEFR, variante e independencia/licencia antes de autoría o publicación.

## Controles

- Rechaza claims que no estén en el research brief.
- Rechaza URLs no HTTP(S), fechas inválidas y evidencia sin observación.
- Rechaza fuentes secundarias que no declaren independencia.
- Rechaza duplicados exactos de `sourceId + pageUrl` dentro de un candidato.
- Mantiene `candidate_unverified`, `not_checked` y `not_certified`.
- No tiene acceso de red.
- No permite ingestión ni escritura de cursos.

## Uso desde Android

CLI:

`npm run autonomous:unit-brief-from-research -- --input artifacts/autonomous/input/unit-research-result.json`

El archivo de entrada es aportado por el agente de investigación; el puente solo valida y estructura sus datos.
