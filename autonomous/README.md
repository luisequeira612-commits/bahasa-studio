# BS-ADS — Bahasa Studio Autonomous Development System

Herramienta de desarrollo independiente de la aplicación educativa. Objetivo: coordinar planificación, agentes especializados, verificación y cambios GitHub con autonomía progresiva.

## Estado
- Fase 1 (Planner + Prompt Factory): integrada en `main`.
- Fase 2 (Project Memory): snapshot local de solo lectura en esta entrega.
- Adaptador OpenRouter Free disponible en modo opt-in, pero desactivado por defecto; sin red ni transmisión externa hasta aprobación explícita.
- Sin ejecución de comandos generados, escritura GitHub desde los scripts ni dependencias nuevas.
- No modifica el runtime publicado, currículo, Service Worker, IndexedDB v1 ni backup JSON v3.

## Generar un plan
Desde la raíz del repositorio, con Node.js:

```bash
node scripts/autonomous-plan.mjs --objective "Auditar el siguiente idioma"
```

Para tareas concretas, pasa un JSON con `objective`, `context` y `tasks`:

```json
{
  "objective": "Preparar el siguiente bloque",
  "context": {"estado": "solo lectura"},
  "tasks": [{
    "title": "Auditar el estado",
    "description": "Comparar manifiesto, currículo y pruebas",
    "acceptanceCriteria": ["Informe con evidencia"],
    "risk": "low"
  }]
}
```

```bash
node scripts/autonomous-plan.mjs --input autonomous/request.json
```

Salida predeterminada: `artifacts/autonomous/plan.json`.

### Usar Project Memory al planificar (opcional)
Primero genera el snapshot local y después pásalo al Planner:

```bash
node scripts/autonomous-memory.mjs --branch main --commit-sha "<sha-de-main>"
node scripts/autonomous-plan.mjs --objective "Auditar el currículo de francés B1" --project-memory artifacts/autonomous/project-memory.json
```

También funciona junto con `--input`, siempre que el JSON de entrada no incluya ya `context.projectMemory`. La ruta del snapshot debe permanecer dentro del repositorio y el archivo no puede superar 250000 caracteres. Sin `--project-memory`, el comportamiento anterior se conserva.

El Planner valida el esquema de solo lectura y proyecta únicamente campos permitidos: catálogo, disponibilidad, cola aprobada, restricciones declaradas, estado de integridad y referencias de evidencia. El snapshot completo y sus campos arbitrarios no se copian al prompt. La proyección se etiqueta `untrusted_reference_data`; no concede permisos, no prueba publicación y nunca reemplaza la comprobación de las fuentes actuales. Si la memoria es parcial o el snapshot de GitHub es `provided_unverified`, el plan debe señalar esas limitaciones.

## Descomposición determinista de objetivos

Cuando la entrada no incluye una lista explícita de tareas, el Planner genera una descomposición local según el tipo de objetivo:

- Auditoría/diagnóstico: alcance y evidencia, arquitectura y seguridad, currículo/catálogo, pruebas/CI, priorización y recomendación.
- Mejora/optimización: línea base, brechas, alternativas y plan de implementación/verificación.
- Currículo/idiomas: estado curricular, progresión, calidad y propuesta verificable.
- Otros objetivos: alcance, investigación, descomposición y validación.

La selección se basa en reglas y plantillas locales; no usa IA, red ni proveedores. Cada tarea tiene criterios de aceptación y dependencias explícitas. Las propuestas que puedan conducir a cambios requieren aprobación humana; el modo permanece en `planning_only`. Si se suministra `tasks` explícitamente, el Planner conserva esas tareas en lugar de sustituirlas.

## Generar memoria del proyecto
```bash
node scripts/autonomous-memory.mjs --branch main --commit-sha "<sha-de-main>"
```

Salida predeterminada: `artifacts/autonomous/project-memory.json`. El snapshot calcula SHA-256 de los documentos fuente, extrae disponibilidad desde `LanguageManager` y recupera el orden aprobado desde `AGENTS.md`. Las fuentes ausentes y las contradicciones se reportan; no se inventan estados.

### Generar memoria y plan desde Android (GitHub Actions)
1. Abre el repositorio en GitHub desde el navegador del teléfono.
2. Entra en **Actions** y selecciona **BS-ADS read-only project snapshot**.
3. Pulsa **Run workflow**, escribe el objetivo y ejecuta el flujo.
4. Descarga el artefacto `bs-ads-readonly-planning-packet`; contiene el snapshot de GitHub, Project Memory y el plan JSON.

El workflow solo se ejecuta desde `main`. Usa únicamente `GITHUB_TOKEN` con permisos `contents: read`, `pull-requests: read` y `checks: read`; el checkout no persiste credenciales. Solo hace solicitudes GET y genera artefactos; no crea ramas, PRs, commits ni cambios en el repositorio. El snapshot se incorpora al contexto de cada prompt, etiquetado como dato no confiable. No requiere PC, API key ni proveedor de IA. Es una forma de actualizar contexto y producir un paquete de planificación, no una ejecución autónoma de cambios.


Opcionalmente puede incluirse un JSON exportado de GitHub:

```bash
node scripts/autonomous-memory.mjs --branch main --commit-sha "<sha>" --github-snapshot artifacts/autonomous/github-snapshot.json
```

El formato aceptado requiere `schemaVersion: 1`, `repository`, `defaultBranch`, `headSha` (40 caracteres hexadecimales) y puede incluir `openPullRequests` y `checks`. La entrada se etiqueta como no verificada criptográficamente; el programa no accede a la red ni afirma haber consultado GitHub. Sin snapshot externo, el resultado queda marcado como parcial.

Las rutas de entrada deben estar dentro del repositorio y las salidas dentro de `artifacts/autonomous/`. La memoria es un artefacto de auditoría, no una fuente de verdad por encima de los archivos vigentes.

## Proveedor IA opcional (fase 3)

Se añade un adaptador inicial para OpenRouter Free Models Router. No se activa ni realiza llamadas por defecto.

- Modelo solicitado fijo: openrouter/free; el modelo realmente elegido debe terminar en :free.
- Cuota documentada sin comprar créditos: 20 solicitudes/minuto y 50 solicitudes/día.
- Exige data_collection = "deny" y zdr = true; si no hay proveedor compatible, debe fallar.
- Requiere configurar expresamente executionMode = "provider_assisted", provider.default = "openrouter-free", provider.openrouterFree.enabled = true, permissions.networkAccess = true, permissions.sendExternalPrompts = true y aprobar cada envío con approvedForExternalProcessing = true.
- La clave se pasa en memoria a la función; nunca se guarda en el repositorio. El adaptador no hace reintentos, no invoca herramientas y no ejecuta código.
- En la configuración actual permanece desactivado: proveedor none, sin clave, sin red y sin transmisión externa.

El router elige modelos gratuitos de forma dinámica; la calidad y disponibilidad pueden variar. Las respuestas de IA nunca certifican contenido ni sustituyen las pruebas deterministas.

## Límites
Esta fase genera planes, prompts, snapshots y ofrece un adaptador opcional; no ejecuta tareas, no escribe en GitHub ni cambia el runtime educativo. La futura orquestación debe añadir presupuesto persistente compartido, aislamiento de herramientas y revisión de diffs antes de cualquier ejecución. Ver [arquitectura](../docs/AUTONOMOUS_SYSTEM.md).


## Orquestación de agentes (fase 4)
- Los roles se asignan según el tipo de tarea; todos tienen capacidades solo de lectura y propuesta.
- Las dependencias deben formar un DAG válido. La ejecución se serializa (un agente activo).
- Las respuestas de agentes son datos no confiables y quedan pendientes de verificación. Ningún agente puede declarar una tarea completada.
- La verificación debe ser determinista y aportar evidencia para cada criterio de aceptación antes de desbloquear tareas dependientes.
- Máximo dos reintentos por tarea, controlados por el orquestador; no se reintenta automáticamente un HTTP 429.
- El ledger local reserva antes de futuras llamadas y limita el consumo a 10/minuto, 40/día UTC y 8 por ejecución. El ledger no puede conocer llamadas hechas fuera de este programa, por lo que no garantiza el saldo total de la cuenta.
- La política sigue en `planning_only`; no hay llamadas de red, claves, herramientas, ejecución ni escrituras.


### Crear una ejecución de agentes en modo propuesta
Después de generar un plan, crea una ejecución local sin llamar a modelos ni modificar archivos del producto:

```bash
node scripts/autonomous-orchestrate.mjs --input artifacts/autonomous/plan.json
```

Salida: `artifacts/autonomous/agent-run.json`. También acepta `--run-id` y `--output` (siempre dentro de `artifacts/autonomous/`). La ejecución enumera roles, dependencias y tareas listas; no invoca agentes ni proveedores.


## Verification Engine (fase 5)
- autonomous/verification/verification-engine.mjs valida cada criterio mediante un validador local allowlisted y registra evidencia con SHA-256.
- El registro de validadores es cerrado; el agente no puede registrar validadores ni presentar su propia salida como evidencia.
- Los resultados incompletos, excepciones, ausencia de evidencia o validador no configurado fallan de forma cerrada. La orquestación exige además la atestación privada del objeto original emitido por el motor en el mismo proceso; clonar o reconstruir el JSON no conserva confianza.
- Riesgo low puede completarse tras pasar las verificaciones; medium/high/critical requiere aprobación humana explícita con justificación.
- La orquestación rechaza antes de iniciar cualquier tarea los planes sin un mapeo completo y único de criterio a validador.
- La aprobación no se autentica mediante `actor: "human"`: cada ejecución que admita aprobación debe recibir `humanApprovalAuthorizer` desde el controlador de confianza de la aplicación. La función solo aprueba si ese callback confirma la acción; sin capacidad o con rechazo, falla de forma cerrada. El callback debe estar conectado a una interacción humana real y nunca exponerse a los agentes.
- Los validadores se inyectan desde código local de confianza; esta fase no activa proveedor, red ni ejecución de comandos.

- El registro predeterminado conecta `curriculum-structure` con `scripts/validate-curriculum.mjs` y `unit-contract` con el validador de propuestas por unidad. Los identificadores `repository-tests`, `typecheck` y `offline-quality` requieren un adaptador local explícito; si no está registrado, el criterio falla. No se simula que esas pruebas se hayan ejecutado.


## Paquete de investigación lingüística desde Android

El workflow **BS-ADS linguistic research packet** permite generar un paquete común sin PC ni API key:
1. GitHub → Actions → BS-ADS linguistic research packet → Run workflow.
2. Seleccionar idioma/variante; opcionalmente filtrar tipos de recurso.
3. Descargar el artefacto `bs-ads-<idioma>-research-packet`.

Usa `contents: read`, checkout sin credenciales persistentes y no hace red lingüística, descargas de datasets ni commits. El paquete orienta la búsqueda; el agente debe abrir fuentes reales y registrar la URL exacta, fecha y licencia.


## Planificación especializada de investigación lingüística

Si el objetivo menciona fuentes lingüísticas, diccionarios, corpus, Tatoeba, Wiktionary, Leipzig, OPUS o investigación léxica, el Planner genera siete tareas con un DAG explícito:
- delimitar idioma, variante y tipos de evidencia;
- seleccionar candidatos del registro;
- investigar referencias lexicográficas/gramaticales y corpus en paralelo;
- revisar licencia y reutilización;
- triangular evidencia y documentar desacuerdos;
- emitir un paquete con brechas pendientes.

La revisión de licencias y la triangulación quedan clasificadas como riesgo medio y requieren aprobación humana cuando corresponda. El plan sigue en `planning_only`: no activa red, ingestión, publicación ni escritura curricular. Ver [contrato del planificador de investigación](../docs/BS_ADS_LINGUISTIC_RESEARCH_PLANNER.md).

## Ensamblar propuestas de autoría sin copiar JSON manualmente

Después de que el agente autor devuelva un archivo `curriculum_unit` por unidad, reúne los archivos en una carpeta y genera el batch en el orden original del workflow:

```bash
npm run autonomous:author-batch-assemble -- --workflow artifacts/autonomous/workflows/curriculum-workflow-from-research.json --proposals-dir artifacts/autonomous/input/proposals
```

Desde Android: **Actions → BS-ADS assemble authored curriculum batch**. El ensamblador empareja por `unitId`, verifica idioma/nivel/número/ID/título y produce `curriculum-batch.json` solo si todas las unidades coinciden. Ese batch alimenta directamente el generador de prompts de revisión hash-bound.

## Paquete final para integración humana

Después de que el ensamblador entregue un informe `passed`, crea un paquete descargable con un JSON por unidad, manifiesto de hashes y el informe original de gates:

```bash
npm run autonomous:curriculum-handoff -- --assembly-report artifacts/autonomous/reviews/reviewed-curriculum-batch-assembly.json
```

Desde Android: **Actions → BS-ADS package validated curriculum for human review**. Solo genera un paquete si vuelve a ejecutar y confirma ambos gates. No modifica los archivos de idioma, no crea commits ni publica; el resultado requiere revisión humana y una PR manual.

## Ensamblar revisiones y ejecutar los gates

Cuando los revisores hayan devuelto un JSON por unidad, guarda todos los archivos en una carpeta y ejecuta una sola acción:

```bash
npm run autonomous:reviewed-batch-assemble -- --batch artifacts/autonomous/input/curriculum-batch.json --reviews-dir artifacts/autonomous/input/reviews
```

Desde Android: **Actions → BS-ADS assemble reviewed curriculum batch**. El ensamblador empareja por `unitId`, recupera el orden del batch y ejecuta primero el gate editorial por hash; la validación determinista solo corre si todas las revisiones pasan. Faltantes, duplicados, archivos desconocidos o JSON inválidos bloquean el gate y dejan el informe descargable.

## Paquete de revisión con hash automático

Cuando el autor haya entregado el lote, liga los prompts de revisión a las propuestas exactas sin calcular hashes a mano:

```bash
npm run autonomous:review-packet -- --workflow artifacts/autonomous/workflows/curriculum-workflow-from-research.json --batch artifacts/autonomous/input/curriculum-batch.json
```

Desde Android: **Actions → BS-ADS hash-bound independent review prompts**. El generador comprueba idioma, nivel, orden, número, ID y título de cada unidad; calcula el mismo SHA-256 compacto que usa el validador editorial y genera un TXT por unidad con hash y JSON de propuesta insertados. Después, el revisor devuelve un JSON `bs_ads_curriculum_review` por unidad. El hash no prueba independencia ni verdad lingüística.

## Workflow completo desde resultados de investigación

Para generar los prompts de autoría y revisión directamente desde el JSON de investigación por lotes, sin ejecutar por separado el puente a brief y el generador de prompts:

```bash
npm run autonomous:curriculum-workflow-from-research -- --input artifacts/autonomous/input/batch-research-results.json
```

Desde Android: **Actions → BS-ADS research to curriculum workflow** → Run workflow. Descarga `bs-ads-research-to-curriculum-workflow`, con un prompt de autoría y otro de revisión independiente por unidad y el contrato de ensamblaje. Reutiliza los validadores existentes; no llama modelos, no transmite prompts ni escribe cursos. Conserva `candidate_unverified`, `not_checked` y `not_certified`.

### Paquete TXT para copiar prompts desde Android

El mismo workflow también incluye `README.txt` y dos archivos TXT independientes por unidad: `unit-NNN-draft.txt` y `unit-NNN-independent-review.txt`. Abre cada archivo directamente desde el ZIP del artefacto y copia el prompt completo; el JSON original sigue incluido para conservar el contrato y la estructura.

Los nombres de archivo se construyen solo con el número de unidad validado. No se usan títulos ni IDs recibidos como rutas. El paquete no cambia el estado de verificación ni sustituye la revisión humana.

## Puente de resultados de investigación a autoría por lotes

Después de ejecutar la investigación por lotes y consultar las páginas exactas, se puede convertir el conjunto de resultados en un solo brief de autoría sin construir manualmente cada brief individual:

```bash
npm run autonomous:batch-brief-from-research -- --input artifacts/autonomous/input/batch-research-results.json
```

El JSON contiene `batchResearchBrief` y `researchResults`, uno por tarea y en el mismo orden. El puente comprueba idioma, variante, nivel, número, ID, título y objetivo de cada unidad; reutiliza los validadores individuales y el builder de briefs por lotes. La salida `artifacts/autonomous/research/batch-unit-brief-from-research.json` se puede entregar al agente de autoría.

Desde Android: **Actions → BS-ADS batch research to authoring brief** → Run workflow. El flujo solo lee el JSON de entrada y sube el artefacto; no investiga, no llama modelos ni escribe cursos. Mantiene candidatos `candidate_unverified` / `not_checked` y `not_certified`.

## Brief de autoría por lotes (fase de preparación)

`autonomous/curriculum/agent-batch-unit-brief.mjs` combina entre 1 y 20 briefs individuales ya preparados en un contrato único para que un agente redacte un lote `bs_ads_curriculum_batch`. Exige mismo idioma/variante/nivel, identidad de unidades única y orden ascendente; advierte sobre lemas repetidos entre unidades sin bloquear automáticamente polisemia o reutilización pedagógica.

```bash
npm run autonomous:batch-brief -- --input artifacts/autonomous/unit-briefs.json
```

La entrada JSON contiene `unitBriefs` con briefs completos generados previamente por `buildAgentUnitBrief`. La salida predeterminada es `artifacts/autonomous/batch-unit-brief.json`. El CLI no investiga, genera lecciones, llama modelos ni escribe cursos.

Desde Android también se puede usar **Actions → BS-ADS batch authoring brief** y descargar el artefacto resultante. El workflow recibe JSON como entrada, usa permisos `contents: read` y no persiste credenciales ni escribe en GitHub. La documentación completa está en [BS-ADS batch authoring](../docs/BS_ADS_AGENT_BATCH_AUTHORING.md).
