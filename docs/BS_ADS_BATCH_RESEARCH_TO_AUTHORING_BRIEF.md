# BS-ADS — research results → batch authoring brief

## Objetivo

Cerrar el paso manual entre una investigación por lotes ya realizada y el contrato único de autoría. Convierte entre 1 y 20 resultados de investigación en sus briefs individuales y los combina, conservando el orden e identidad exactos de las tareas.

## Entrada

Un JSON con:
- `batchResearchBrief`: `bs_ads_agent_batch_research_brief` producido por `npm run autonomous:batch-research-brief`.
- `researchResults`: un `bs_ads_agent_unit_research_result` por cada tarea, en el mismo orden. Cada resultado debe conservar idioma, variante, nivel, número/ID/título/objetivo exactos.

## Uso desde Android

1. Guarda el brief de investigación y los resultados consultados en un solo JSON de entrada en tu rama.
2. Abre Actions → **BS-ADS batch research to authoring brief** → Run workflow.
3. Introduce la ruta relativa del JSON.
4. Descarga `bs-ads-batch-authoring-brief-from-research`.

CLI:

`npm run autonomous:batch-brief-from-research -- --input artifacts/autonomous/input/batch-research-results.json`

Salida predeterminada: `artifacts/autonomous/research/batch-unit-brief-from-research.json`.

## Controles

- Exige un resultado por tarea, en el mismo orden, y verifica idioma/variante/nivel y número/ID/título/objetivo exactos.
- Reutiliza los validadores de investigación→brief individual y brief de autoría por lotes.
- Rechaza candidatos duplicados dentro de una unidad, evidencia incompleta y cualquier intento de elevar `candidate_unverified` / `not_checked`.
- Entradas dentro del repositorio; salida solo dentro de `artifacts/autonomous/research/`; límite de 2 MB.
- Workflow manual, branch-aware, `contents: read`, sin credenciales persistentes, red, proveedores ni dependencias nuevas.

## Límites

No investiga, no genera vocabulario, no corrige resultados, no certifica fuentes ni licencias, no escribe cursos y no publica. Conserva `not_certified`, `ingestionAllowed: false` y `publicationAllowed: false`. La revisión lingüística, de variante, MCER, independencia y licencias sigue siendo humana.
