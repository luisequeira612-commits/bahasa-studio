# BS-ADS — paquete de integración para revisión humana

## Objetivo

Convertir un informe aprobado de ensamblaje/revisión/validación en un paquete descargable con un archivo JSON por unidad, manifiesto de hashes e informe de gates. Es un handoff para revisión humana; no modifica archivos curriculares ni crea commits o PR.

## Entrada

Un `bs_ads_reviewed_curriculum_batch_assembly` con:
- `status: passed` y `gate: deterministic_validation_passed`.
- Revisión editorial pasada.
- Validación determinista `valid` y cero errores.
- Batch y revisiones en el orden exacto, con hashes coincidentes.

## Uso desde Android

1. Ejecuta **BS-ADS assemble reviewed curriculum batch** y descarga el informe.
2. Guarda el JSON del informe en una rama.
3. Abre Actions → **BS-ADS package validated curriculum for human review** → Run workflow.
4. Introduce la ruta del informe.
5. Descarga `bs-ads-curriculum-human-integration-handoff`.

CLI:

`npm run autonomous:curriculum-handoff -- --assembly-report artifacts/autonomous/reviews/reviewed-curriculum-batch-assembly.json`

Salida: `artifacts/autonomous/releases/handoff-report.json` y `candidate/<run-id>/` con:
- `manifest.json`: scope, hash del batch, hash de cada propuesta/revisión y resultados de validación.
- `unit-NNN.json`: una propuesta por unidad.
- `gate-report.json`: informe de ensamblaje, revisión y validación original.
- `README.txt`: instrucciones de revisión humana.

## Seguridad y límites

- Solo genera archivos bajo `artifacts/autonomous/releases/`; nunca modifica los archivos fuente del currículo.
- Exige que ambos gates hayan pasado y vuelve a comprobar los hashes por unidad.
- Estado `ready_for_human_integration_review`, no "publicado" ni "certificado".
- `humanApprovalRequired: true`, `mergeAllowed: false`, `publicationAllowed: false`.
- Workflow manual, branch-aware, `contents: read`, sin credenciales persistentes, proveedores ni red.
- No demuestra corrección lingüística, naturalidad, adecuación MCER, independencia del revisor, verdad de fuentes ni derechos de licencia. El usuario debe revisar y crear cualquier PR de integración manualmente.
