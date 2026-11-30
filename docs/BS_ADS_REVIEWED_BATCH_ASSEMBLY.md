# BS-ADS — ensamblar revisiones JSON y ejecutar los gates del lote

## Objetivo

Después de que revisores independientes devuelvan un JSON `bs_ads_curriculum_review` por unidad, reunir automáticamente los archivos, emparejarlos por `unitId`, restaurar el orden exacto de las propuestas y ejecutar el gate editorial seguido de la validación determinista.

## Entrada

- Un `bs_ads_curriculum_batch` JSON.
- Un directorio con uno a veinte archivos JSON de revisión, uno por unidad. El nombre de archivo no determina el emparejamiento; se usa `review.unitId`.

## Uso desde Android

1. Guarda el batch curricular en tu rama.
2. Guarda cada JSON de revisión en un directorio (por ejemplo, `artifacts/autonomous/input/reviews/`).
3. Abre Actions → **BS-ADS assemble reviewed curriculum batch** → Run workflow.
4. Introduce la ruta del batch y del directorio de revisiones.
5. Descarga `bs-ads-reviewed-curriculum-batch-assembly`.

CLI:

`npm run autonomous:reviewed-batch-assemble -- --batch artifacts/autonomous/input/curriculum-batch.json --reviews-dir artifacts/autonomous/input/reviews`

Salida: `artifacts/autonomous/reviews/reviewed-curriculum-batch-assembly.json`, con el input ordenado, validación editorial y validación determinista cuando corresponda.

## Controles

- Empareja por `unitId`, no por nombre de archivo; restaura orden de batch.
- Bloquea archivos faltantes, duplicados, desconocidos o JSON inválidos; en esos casos no ejecuta validación determinista.
- El gate existente bloquea si el hash no coincide o la revisión requiere cambios/revisión humana.
- Solo cuando todas las revisiones pasan se ejecuta `validateCurriculumBatch`.
- Directorio y archivos de entrada deben estar dentro del repo y no ser symlinks; máximo 20 archivos, 256 KB por archivo y 2 MB total. Salida solo bajo `artifacts/autonomous/reviews/`.

## Límites

Offline, sin proveedores, red ni escritura curricular. No demuestra independencia real del revisor ni verdad lingüística, adecuación MCER, fiabilidad de fuentes o derechos de licencia. Conserva `not_certified`; la revisión humana sigue siendo obligatoria.
