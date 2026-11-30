# BS-ADS — ensamblar propuestas de autoría en un batch

## Objetivo

Después de que el agente autor devuelva un JSON `curriculum_unit` por unidad, reunir los archivos, emparejarlos con el workflow por `unitId` y generar el `bs_ads_curriculum_batch` en el orden original, sin copiar manualmente cada unidad a un array.

## Entrada

- El JSON `bs_ads_curriculum_workflow` generado desde investigación.
- Un directorio con un archivo JSON por propuesta `curriculum_unit`.

El nombre de archivo no determina la unidad; se usa `proposal.unit.id`.

## Uso desde Android

1. Guarda el workflow JSON y cada propuesta JSON en una carpeta de la misma rama.
2. Abre Actions → **BS-ADS assemble authored curriculum batch** → Run workflow.
3. Introduce la ruta del workflow y del directorio de propuestas.
4. Para hacer ambos pasos en una sola ejecución, abre Actions → **BS-ADS authoring to hash-bound review packet** → Run workflow.
5. Introduce la misma ruta del workflow y el directorio de propuestas. Descarga el artefacto `bs-ads-authoring-to-review-<run-id>`: contiene el informe de ensamblaje, el batch y, solo si el ensamblaje pasa, el paquete JSON de revisión hash-bound y los prompts TXT por unidad.
6. Si prefieres ejecutar solo el ensamblaje, conserva el workflow **BS-ADS assemble authored curriculum batch** descrito abajo.

CLI:

`npm run autonomous:author-batch-assemble -- --workflow artifacts/autonomous/workflows/curriculum-workflow-from-research.json --proposals-dir artifacts/autonomous/input/proposals`

Salida por ejecución: `artifacts/autonomous/workflows/authored-batch/<run-id>/assembly-report.json` y, solo si todo coincide, `curriculum-batch.json`.

## Controles

- Empareja por `unitId`; restaura el orden del workflow.
- Comprueba idioma, nivel, número, ID y título de cada unidad.
- Bloquea archivos faltantes, duplicados, desconocidos, JSON inválidos o identidad/scope discrepantes.
- Directorio y archivos deben estar dentro del repo y no ser symlinks; máximo 20 archivos, 256 KB por archivo y 2 MB total.
- No ejecuta validación lingüística ni determinista; eso ocurre después de la revisión editorial hash-bound.

## Límites

Offline, sin proveedores/red, sin escritura de cursos, commits, PR ni publicación. Conserva `not_certified`; la revisión independiente y los gates posteriores siguen siendo obligatorios.
