# BS-ADS — prompts de revisión ligados al hash de cada propuesta

## Objetivo

Preparar los prompts de revisión independiente después de que el agente autor haya producido el lote. El generador calcula el SHA-256 de cada propuesta usando exactamente `JSON.stringify(proposal)`, el mismo método que usa `validateCurriculumReview`, y sustituye automáticamente los marcadores del prompt.

## Entrada

- `workflow`: el JSON `bs_ads_curriculum_workflow` creado a partir de la investigación.
- `batch`: el JSON `bs_ads_curriculum_batch` producido por el agente autor.

Ambos deben tener el mismo idioma/nivel, número de unidades y orden. Cada propuesta debe coincidir con el número, ID y título de la tarea correspondiente.

## Uso desde Android

1. Guarda el workflow JSON y el lote curricular JSON en la misma rama.
2. Abre Actions → **BS-ADS hash-bound independent review prompts** → Run workflow.
3. Introduce las rutas relativas de ambos JSON.
4. Descarga `bs-ads-hash-bound-review-prompts`.
5. Usa `README.txt` y envía cada archivo `unit-NNN-independent-review.txt` a un revisor distinto del autor.

CLI:

`npm run autonomous:review-packet -- --workflow artifacts/autonomous/workflows/curriculum-workflow-from-research.json --batch artifacts/autonomous/input/curriculum-batch.json`

Salida JSON: `artifacts/autonomous/reviews/hash-bound-review-packet.json`; prompts TXT en `artifacts/autonomous/reviews/prompt-pack/<run-id>/`.

## Controles y límites

- Comprueba orden e identidad de unidad (idioma, nivel, número, ID y título).
- Calcula SHA-256 sobre el JSON compacto exacto; inserta hash y propuesta JSON en el prompt. Rechaza marcadores ausentes o duplicados.
- Entradas dentro del repositorio, 2 MB máximo por archivo; salidas dentro de `artifacts/autonomous/reviews/`; rechaza symlinks externos.
- Workflow manual, branch-aware, `contents: read`, sin credenciales persistentes, proveedores ni red.
- No valida la verdad lingüística, no demuestra independencia real del revisor, no modifica propuestas ni escribe cursos. Mantiene `not_certified`; la revisión humana sigue siendo obligatoria.
