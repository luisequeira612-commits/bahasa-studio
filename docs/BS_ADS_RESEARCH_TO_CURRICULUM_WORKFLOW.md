# BS-ADS — research results → curriculum workflow en una operación

## Objetivo

Generar los prompts de autoría y revisión editorial independiente directamente desde los resultados de investigación de un lote, sin tener que ejecutar y descargar por separado el puente a brief de autoría y el workflow de prompts.

## Entrada

Un único JSON con:
- `batchResearchBrief`: `bs_ads_agent_batch_research_brief`.
- `researchResults`: exactamente un `bs_ads_agent_unit_research_result` por tarea, en el mismo orden.

El generador comprueba el scope y la identidad exacta de cada unidad y reutiliza los builders existentes de investigación→brief y brief→workflow.

## Uso desde Android

1. Guarda el JSON de entrada en una rama.
2. Abre Actions → **BS-ADS research to curriculum workflow** → Run workflow.
3. Introduce la ruta relativa del JSON.
4. Descarga `bs-ads-research-to-curriculum-workflow`.

CLI:

`npm run autonomous:curriculum-workflow-from-research -- --input artifacts/autonomous/input/batch-research-results.json`

Salida predeterminada: `artifacts/autonomous/workflows/curriculum-workflow-from-research.json`.

## Salida

Un workflow `bs_ads_curriculum_workflow` con un prompt de autoría y un prompt de revisión independiente por unidad, ordenados y ligados a sus briefs. Incluye el contrato de ensamblaje, criterios de calidad, límites de seguridad y conteo de evidencia.

## Seguridad y límites

Workflow manual y branch-aware, permisos `contents: read`, checkout sin credenciales persistentes, entrada dentro del repo y salida solo en `artifacts/autonomous/workflows/` (máximo 2 MB). No llama proveedores, no transmite prompts, no navega, no escribe cursos, no crea commits y no publica. Mantiene `candidate_unverified`, `not_checked`, `not_certified`; la revisión humana de idioma, variante, MCER, independencia y licencias sigue siendo obligatoria.
