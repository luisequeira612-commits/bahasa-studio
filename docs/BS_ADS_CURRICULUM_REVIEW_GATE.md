# BS-ADS: validación de revisiones curriculares

## Propósito

Comprobar que una revisión editorial cumple el contrato, cubre todos los criterios y corresponde al hash exacto de la propuesta examinada. Evita reutilizar accidentalmente una revisión antigua después de modificar la unidad.

## Contrato de entrada

- `kind: bs_ads_curriculum_review`
- `proposalSha256`: SHA-256 de `JSON.stringify(proposal)` codificado en UTF-8, sin pretty-print.

Para calcularlo y sustituir el marcador `{{PROPOSAL_SHA256}}` del prompt en Node/Android:

```bash
node --input-type=module -e 'import{readFile}from"node:fs/promises";import{createHash}from"node:crypto";const p=JSON.parse(await readFile(process.argv[1],"utf8"));console.log(createHash("sha256").update(JSON.stringify(p),"utf8").digest("hex"))' artifacts/proposals/unit.json
```

Para obtenerlo en Android/Node y sustituir el marcador `{{PROPOSAL_SHA256}}` del prompt de revisión:

```bash
node --input-type=module -e 'import{readFile}from"node:fs/promises";import{createHash}from"node:crypto";const p=JSON.parse(await readFile(process.argv[1],"utf8"));console.log(createHash("sha256").update(JSON.stringify(p),"utf8").digest("hex"))' artifacts/proposals/unit.json
```
- `unitId`, `language` y `level`: deben coincidir con la propuesta.
- `criteria`: los diez IDs definidos por `AGENT_CURRICULUM_REVIEW_CRITERIA`, exactamente una vez.
- Cada criterio tiene `status` (`pass`, `needs_revision` o `unverified`), `findings` y `evidence`.
- Cada evidencia contiene URL HTTP(S) exacta, fecha real `accessedAt` y afirmación `supports`.
- Cada hallazgo contiene `severity`, `path`, `explanation` y `suggestedFix`.
- Incluye `blockingIssues`, `unresolvedQuestions` y `conciseReviewerSummary`.

## Gate

- `ready_for_deterministic_validation`: diez criterios completos en pass, evidencia registrada y cero hallazgos, bloqueos o preguntas pendientes.
- `revision_required`: un criterio pide corrección o existe un hallazgo de severidad error.
- `human_review_required`: hay criterios unverified, advertencias, bloqueos/preguntas o errores estructurales/de correspondencia.

Un resultado distinto de `passed` no puede avanzar al validador determinista como si la revisión estuviera completa. El comando devuelve código de salida 1 cuando el gate no pasa.

## Uso

```bash
npm run autonomous:review-validate -- --proposal artifacts/proposals/unit.json --review artifacts/reviews/unit-review.json
```

El reporte se escribe en `artifacts/autonomous/reviews/validation-report.json`. Se puede cambiar con `--output`, siempre dentro de `artifacts/autonomous/reviews/`.

## Límites

El validador no modifica entradas ni cursos, no accede a red ni llama modelos. La validación demuestra únicamente integridad estructural y vínculo por hash. No demuestra independencia real del revisor, verdad de las fuentes, naturalidad, corrección gramatical, adecuación MCER, derechos de licencia ni certificación. El resultado siempre conserva `certification: not_certified`.
