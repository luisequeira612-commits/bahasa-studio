# BS-ADS — revisión editorial seguida de validación determinista por lotes

## Objetivo

Ejecutar una sola puerta segura para un lote de 1–20 propuestas: primero comprueba que exista una revisión editorial aprobada por cada propuesta y que cada SHA-256 coincida con el contenido exacto; solo entonces ejecuta el validador curricular determinista.

## CLI

`npm run autonomous:reviewed-batch-validate -- --batch artifacts/autonomous/input/curriculum-batch.json --reviews artifacts/autonomous/input/curriculum-reviews.json`

La salida predeterminada es `artifacts/autonomous/reviews/batch-validation-report.json`. Las entradas deben ser rutas relativas dentro del repositorio, cada archivo no puede superar 2 MB y la salida personalizada debe permanecer dentro de `artifacts/autonomous/reviews/`.

## Estados

- `blocked`: falta una revisión, el orden/identidad no coincide, un criterio requiere revisión o el hash no corresponde. `deterministicValidation` queda en `null`; no se ejecuta el validador curricular.
- `needs_repair`: las revisiones pasan, pero la validación determinista encuentra errores estructurales.
- `passed`: todas las revisiones pasan y la validación determinista informa cero errores. Las advertencias permanecen en el informe.

## Uso desde Android

1. Guarda el JSON del lote y el arreglo de revisiones en la rama que quieres validar.
2. Abre Actions → **BS-ADS reviewed batch validation** → Run workflow.
3. Introduce las dos rutas relativas y ejecuta el workflow sobre esa rama.
4. Descarga el artefacto `bs-ads-reviewed-batch-validation`, incluso cuando el gate rechaza el lote.

El workflow tiene permisos `contents: read`, no instala dependencias ni usa proveedores, red, secretos o escritura GitHub. Sube el informe antes de devolver un resultado fallido cuando la validación rechaza el lote.

## Límites

No modifica entradas ni cursos, no corrige contenido, no navega, no llama modelos y no publica. El hash vincula la revisión con el contenido serializado de la propuesta, pero no demuestra independencia real del revisor ni verdad lingüística, naturalidad, adecuación MCER, fiabilidad de fuentes o derechos de licencia. Conserva `certification: not_certified`.
