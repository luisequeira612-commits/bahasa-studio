# BS-ADS — revisión editorial de lotes

## Propósito

Permite validar de una vez las revisiones editoriales de un lote de 1–20 propuestas curriculares. Cada revisión debe corresponder a la propuesta exacta mediante SHA-256; el orden de las revisiones debe coincidir con el orden de las propuestas.

## Entrada

- `--batch`: JSON `bs_ads_curriculum_batch` con idioma, nivel y entre 1 y 20 propuestas.
- `--reviews`: arreglo JSON con exactamente una revisión `bs_ads_curriculum_review` por propuesta, en el mismo orden.
- Cada revisión conserva los diez criterios, evidencia, hallazgos y estados definidos por el validador individual.

## Uso

```bash
npm run autonomous:review-validate-batch -- --batch artifacts/proposals/batch.json --reviews artifacts/reviews/batch-reviews.json
```

Salida predeterminada: `artifacts/autonomous/reviews/batch-validation-report.json`. La salida personalizada debe permanecer dentro de `artifacts/autonomous/reviews/`; las entradas deben permanecer dentro del repositorio.

## Estados

- `ready_for_deterministic_validation`: todas las revisiones pasan y el lote no tiene problemas de identidad/alcance.
- `revision_required`: al menos una revisión exige corrección.
- `human_review_required`: falta una revisión, hay evidencia incompleta, dudas, advertencias o problemas de identidad/alcance.

El informe resume cuántas unidades pasan, requieren corrección o revisión humana y expone los hallazgos por unidad. Un lote nunca pasa por tener solo algunas revisiones aprobadas.

## Límites

La herramienta es offline y no modifica propuestas ni cursos. Comprueba estructura, correspondencia por hash y consistencia del lote; no demuestra independencia del revisor, veracidad de las fuentes, naturalidad, corrección lingüística, adecuación MCER ni derechos de licencia. Conserva `certification: not_certified`. La revisión humana independiente sigue siendo obligatoria.
