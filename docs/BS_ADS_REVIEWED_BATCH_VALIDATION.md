# BS-ADS — validación encadenada de revisión y lote curricular

## Propósito

Conectar la revisión editorial ligada al SHA-256 de cada propuesta con la validación estructural determinista del lote. La validación curricular no se ejecuta si falta una revisión, hay un hash distinto, la revisión pide cambios o queda cualquier criterio sin resolver.

## Uso

```bash
npm run autonomous:reviewed-batch-validate -- \
  --batch artifacts/proposals/batch.json \
  --reviews artifacts/reviews/batch-reviews.json
```

El reporte se escribe en `artifacts/autonomous/reviews/reviewed-batch-validation-report.json`. Las entradas deben ser rutas relativas dentro del repositorio y el destino debe permanecer dentro de `artifacts/autonomous/reviews/`.

## Flujo y estados

1. Comprueba una revisión por propuesta, en el mismo orden, ligada al hash exacto de cada propuesta.
2. Si el gate editorial no pasa, devuelve `blocked`, conserva el estado (`revision_required` o `human_review_required`) y deja `deterministicValidation: null`.
3. Solo cuando todas las revisiones pasan, ejecuta el validador curricular del lote, incluidos contratos por unidad, referencias entre unidades, IDs repetidos y lemas candidatos repetidos.
4. Devuelve `passed` si no hay errores estructurales, o `needs_repair` si hay errores. Los avisos siguen visibles en el informe.

## Uso desde Android mediante GitHub Actions

1. Guarda el JSON del lote y el arreglo de revisiones en la rama del repositorio.
2. Abre **Actions → BS-ADS reviewed batch validation → Run workflow**.
3. Indica las rutas relativas de ambos archivos.
4. Descarga el artefacto `bs-ads-reviewed-batch-validation`; incluye el reporte combinado.
5. Si el gate no pasa, el workflow termina en rojo después de subir el informe para que puedas inspeccionar los bloqueos.

## Límites

La herramienta es offline y de solo lectura sobre las propuestas. No corrige contenido, no llama modelos, no navega, no escribe cursos, no crea commits ni publica. Los hashes prueban correspondencia con el contenido revisado, no identidad ni independencia del revisor. La validación determinista comprueba contratos y consistencia, no verdad lingüística, naturalidad, adecuación MCER, calidad de pronunciación, exactitud de las fuentes ni derechos de licencia. Siempre conserva `certification: not_certified`; la revisión humana independiente sigue siendo necesaria.
