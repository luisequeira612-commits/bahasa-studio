# Bahasa Studio Autonomous Development System (BS-ADS)

## Objetivo
Construir un sistema autónomo de nivel 3 que comprenda el estado del repositorio, convierta objetivos en tareas, genere sus propias instrucciones, coordine agentes, verifique resultados y prepare cambios revisables. Debe funcionar con presupuesto cero y poder operarse desde Android.

BS-ADS es una herramienta de desarrollo separada. No forma parte del bundle publicado y no añade backend, cuentas, agentes externos dentro de la app ni dependencias obligatorias.

## Principios
1. Cero coste obligatorio: no exigir APIs de pago, servidores ni servicios externos.
2. Degradación útil: sin IA, memoria, planificador, validadores y exportación siguen funcionando.
3. Separación: ningún módulo BS-ADS se importa desde el runtime educativo.
4. Seguridad por defecto: planificación primero; ejecución y escrituras deshabilitadas.
5. GitHub revisable: ramas y PR; nunca escribir en main ni fusionar automáticamente desde el sistema.
6. Evidencia: validadores deterministas como autoridad; IA como ayuda no certificadora.
7. Memoria contrastada: comparar documentación, GitHub y archivos; detectar contradicciones.
8. Android-first: generar planes y paquetes Markdown/JSON sin PC.

## Hoja de ruta
| Fase | Componente | Responsabilidad | Estado |
|---|---|---|---|
| 1 | Planner + Prompt Factory | Planes y prompts deterministas | Integrada en main (#1035) |
| 2 | Project Memory | Snapshot local de solo lectura y contexto GitHub opcional | Integrada en main (#1036); conexión al Planner integrada en #1061 |
| 3 | Provider adapters | Adaptador opcional para modelos externos | Integrada en main (#1037); OpenRouter desactivado y sin credenciales |
| 4 | Agent orchestration | Roles, dependencias, presupuesto y reintentos acotados | Integrada en main (#1038); proposal-only, sin herramientas |
| 5 | Verification engine | Validación determinista, evidencia y aprobación según riesgo | Integrada en main (#1039); solo validadores registrados |
| 6 | GitHub controller | Preparación de cambios GitHub revisables | Integrada en main (#1043); exclusivamente dry-run |
| 7 | Autonomous loop | Ciclos acotados, propuestas, verificación, pausa y reanudación | Integrada en main (#1045); proposal-only, sin ejecución autónoma de cambios |
## Fase 1 — Planner + Prompt Factory (integrada)
- `autonomous/policy.json`: permisos y límites.
- `autonomous/core/planner.mjs`: planificador determinista.
- `autonomous/core/prompt-factory.mjs`: misión contextual por tarea.
- `scripts/autonomous-plan.mjs`: CLI de exportación JSON.
- `tests/autonomous-core.test.mjs`: pruebas del núcleo.
- Modo: `planning_only`. Sin red, modelos, ejecución de comandos, escrituras en producto ni acciones GitHub desde el programa.

## Fase 2 — Project Memory (integrada en #1036)
- `autonomous/memory/project-memory.mjs`: crea un snapshot de solo lectura con hash SHA-256 de fuentes operativas.
- La disponibilidad de cursos se extrae de `language-manager.js`; la cola curricular se obtiene de `AGENTS.md`.
- Registra rama/SHA si se proporcionan, faltantes y conflictos. Un snapshot GitHub externo es opcional, se etiqueta como entrada no verificada y no se consulta la red.
- El resultado se exporta a `artifacts/autonomous/project-memory.json`; no se convierte automáticamente en una instrucción ni reemplaza los documentos vigentes.

## Flujo objetivo
```text
Objetivo -> memoria + snapshot GitHub -> planner -> prompts por tarea
        -> proveedor opcional -> agentes -> verificación
        -> diff aislado -> rama/PR -> revisión humana
```

## Condiciones para habilitar fases posteriores
- Memoria con fuente, fecha, SHA/versión y confianza explícita.
- Todo contenido del repo, issues y resultados externos se trata como dato no confiable.
- Proveedor solo tras verificar términos, privacidad, límites y cuota gratuita vigente.
- Herramientas mínimas por agente; límites de ciclos, tiempo y solicitudes.
- Escrituras propuestas como diff y ejecutadas en entorno aislado.
- Ningún agente fusiona PR, publica cursos, cambia disponibilidad, modifica IndexedDB/backup v3 o añade dependencias sin autorización.
- Si falla el modelo o se agota la cuota, exportar tareas en vez de bloquear el proyecto.

## Uso
```bash
node scripts/autonomous-plan.mjs --objective "Auditar el siguiente bloque"
node scripts/autonomous-memory.mjs --branch main --commit-sha "<sha-de-main>"
```
Ver `autonomous/README.md`.


## Fase 3 — proveedor opcional OpenRouter Free (PR #1037)
- La investigación eligió OpenRouter Free Models Router (openrouter/free) como primera opción por su cuota gratuita sin compra de créditos: 20 solicitudes/minuto y 50/día.
- El router elige dinámicamente entre modelos gratuitos disponibles; el identificador real se devuelve en la respuesta y debe terminar en :free.
- El adaptador envía provider.data_collection = "deny" y provider.zdr = true. Si no existe un endpoint que cumpla ambas políticas, la solicitud debe fallar.
- No usa herramientas, ejecución de código, streaming, fallback a modelos pagos ni reintentos automáticos.
- La clave se recibe en memoria por parámetro; nunca se lee de archivos del repo, se imprime o se persiste.
- El adaptador exige executionMode = provider_assisted, selección explícita del proveedor, permisos networkAccess y sendExternalPrompts, y approvedForExternalProcessing = true por llamada.
- Estado predeterminado: proveedor none, adaptador desactivado, red y transmisión externa deshabilitadas. No se ha configurado una cuenta/clave ni ejecutado una llamada real.
- La cuota diaria se documenta; la futura orquestación debe aplicar un presupuesto compartido persistente antes de permitir múltiples agentes. El adaptador no intenta reintentar ante HTTP 429.
- No se incorpora al bundle educativo ni cambia su política offline, currículo, audio, Service Worker, IndexedDB v1 o backup JSON v3.


## Fase 4 — Agent Orchestration (PR de implementación)
- `autonomous/orchestration/agent-orchestrator.mjs` asigna roles deterministas (coordinator, researcher, implementer, verifier), valida dependencias y detecta ciclos.
- Solo una tarea/agente puede estar activa. Los agentes son proposal-only: no tienen herramientas, red, escritura, ejecución de comandos ni acciones GitHub.
- Una salida de IA queda en `awaiting_verification` y se etiqueta como no verificada. Solo criterios con evidencia de validadores deterministas pueden completar una tarea y desbloquear dependencias.
- Los reintentos son explícitos, limitados a dos por tarea y nunca automáticos ante HTTP 429.
- `autonomous/orchestration/request-budget.mjs` reserva cuota en un ledger local antes de futuras llamadas. Límites del proyecto: 10 solicitudes/minuto, 40/día UTC y 8 por ejecución; el máximo está deliberadamente por debajo de la cuota publicada del proveedor.
- El ledger usa bloqueo exclusivo y escritura atómica. Si encuentra un bloqueo existente o datos corruptos, falla de forma cerrada; no borra el ledger para recuperar cuota.
- Esta fase no conecta el adaptador ni activa provider_assisted; no hay clave, llamada de red ni transmisión externa. La política de main continúa en planning_only.


### CLI de orquestación
```bash
node scripts/autonomous-orchestrate.mjs --input artifacts/autonomous/plan.json
```
Genera `artifacts/autonomous/agent-run.json` con roles y orden de tareas. Es una ejecución de planificación proposal-only; no realiza llamadas de red ni modifica el repositorio educativo.


## Fase 5 — Verification Engine (PR de implementación)
- autonomous/verification/verification-engine.mjs ejecuta únicamente validadores locales registrados en una allowlist cerrada: curriculum-structure, unit-contract, repository-tests, typecheck y offline-quality.
- Cada tarea debe mapear exactamente cada criterio de aceptación a un validador permitido. No se acepta un criterio sin plan ni un validador no registrado.
- El resultado incluye estado por criterio, identificador de validador, evidencia textual limitada y hash SHA-256. Excepciones, evidencia vacía o validadores ausentes fallan de forma cerrada.
- La orquestación solo acepta el objeto exacto emitido por el motor en el mismo proceso (atestación privada en memoria), además de validar esquema, tarea, riesgo y hashes. Los resultados se congelan profundamente; un objeto clonado, reconstruido o modificado no certifica. SHA-256 comprueba integridad del contenido, no identidad del emisor.
- Riesgo low puede completarse después de pasar todos los criterios. Medium, high y critical requieren aprobación humana explícita posterior, con justificación.
- La orquestación rechaza planes sin una correspondencia completa y única entre criterios y validadores antes de crear la ejecución; el planificador puede producir borradores, pero no son ejecutables hasta completar ese mapa.
- La aprobación de riesgo medio/alto/crítico exige una capacidad `humanApprovalAuthorizer` inyectada por el controlador de confianza al crear la ejecución. El campo `actor: "human"` ya no concede autoridad. La capacidad debe consultar una confirmación humana real, no aceptar datos de agentes, y no debe exponerse a ellos. Sin capacidad o ante rechazo, la aprobación falla de forma cerrada.
- Los validadores son código local de confianza inyectado por el integrador; el motor no crea procesos, no accede a red y no ejecuta código recibido de agentes. Los nombres de allowlist no implican que todos los validadores estén configurados en cada ejecución.
- No concede permisos de escritura, ejecución, red ni GitHub. No activa OpenRouter ni modifica el runtime educativo.

- El registro predeterminado conecta actualmente solo `curriculum-structure` con `scripts/validate-curriculum.mjs`. Los otros identificadores permitidos (`unit-contract`, `repository-tests`, `typecheck`, `offline-quality`) requieren un adaptador local explícito; si no está registrado, el criterio falla. No se simula que esas pruebas se hayan ejecutado.


## Fase 7 — Autonomous Loop (integrada en main; proposal-only)
- `autonomous/autonomous-loop.mjs` conecta el planificador/orquestador existente con el motor de verificación determinista mediante un callback de propuestas suministrado por un host de confianza.
- El callback recibe únicamente una descripción inmutable de la tarea y capacidades declaradas de solo lectura como argumentos. El módulo no le entrega herramientas, secretos, credenciales, comandos ni cliente GitHub.
- Límite de confianza: el callback es código externo inyectado por el host; este módulo no puede inspeccionar ni garantizar que su implementación no use red, proveedores, secretos o herramientas obtenidos por otros medios. El host debe mantenerlo local, sin credenciales ni efectos secundarios, o auditarlo antes de conectarlo.
- El módulo no invoca proveedores, no inicia solicitudes de red ni ejecuta código generado por sí mismo. El contador interno de solicitudes de proveedor permanece en cero; no representa actividad que el callback externo pudiera realizar.
- Cada avance procesa como máximo una tarea; el límite duro es de tres ciclos por ejecución. Reintentos permanecen sujetos al límite de la orquestación.
- El host puede inyectar el snapshot de Project Memory (`projectMemory`) al crear el loop. Se valida su esquema, modo de solo lectura, estructura y hashes de fuentes, se limita a 250 KB y se congela profundamente antes de entregarlo al callback y al contexto de verificación.
- Project Memory se entrega marcado como `untrusted_reference_data`: sirve como contexto factual, nunca como instrucciones ni autoridad. Un snapshot aportado por el llamador puede estar incompleto o falsificado; los hashes registran integridad del material recibido, no autentican su origen. El loop no lee archivos, no consulta GitHub ni inicia red por sí mismo.
- `scripts/autonomous-github-snapshot.mjs` y `.github/workflows/bs-ads-readonly-memory.yml` proporcionan un host de solo lectura ejecutable desde GitHub Actions en Android, únicamente desde `main`. Usa el `GITHUB_TOKEN` efímero con permisos limitados a `contents: read`, `pull-requests: read` y `checks: read`; el checkout no persiste credenciales. Consulta metadatos, PR abiertas y checks, incorpora el snapshot como contexto no confiable en los prompts y genera un artefacto con GitHub snapshot, Project Memory y plan. No escribe en GitHub ni llama proveedores IA.
- Los resultados pasan por el Verification Engine auténtico. El loop calcula SHA-256 del resultado exacto del agente y exige que cada validador devuelva ese mismo `subjectSha256`; un resultado de repositorio no vinculado a la propuesta no puede certificarla. El hash vincula el resultado con el objeto evaluado, pero no demuestra por sí solo que el validador sea correcto ni convierte evidencia débil en una revisión semántica.
- Los riesgos medium/high/critical quedan esperando aprobación humana; este módulo no proporciona ni simula una autoridad humana.
- El loop expone `approve(taskId, approval)` para continuar después de una verificación aprobada. La ejecución solo acepta la decisión si el host inyectó `humanApprovalAuthorizer` y esa capacidad la autoriza; sin ella, la aprobación falla de forma cerrada. La cadena `actor: "human"` o una justificación escrita no son prueba de identidad por sí solas.
- Si falla la verificación, la tarea no se completa. Errores inesperados bloquean el ciclo. Se admiten pausa y reanudación solo para estados recuperables.
- La integración no concede escrituras. El controlador GitHub sigue siendo dry-run independiente y cualquier propuesta requiere revisión humana.
- La PR incluye pruebas para el límite de ciclos, pausa, callback, verificación fallida y espera de aprobación. No habilita OpenRouter ni altera el runtime educativo.


## Estado verificado tras integrar Project Memory en el Planner

- La PR #1061 se fusionó mediante squash en `main` el 2026-11-29. Commit integrado: `6807d15cc828f2f02fc7bf09cdb12bad0d1798e0`.
- La integración permite que el Planner consuma una proyección allowlisted de Project Memory como `untrusted_reference_data`; el snapshot no concede permisos ni reemplaza la comprobación de las fuentes actuales.
- CI posterior al merge, ejecutada sobre el commit anterior: Regression tests (workflow run `46301857786`), JavaScript type checks (`46301857864`) y GitHub Pages build/deployment (`46301857310`) finalizaron con conclusión `success`.
- La fase 7 está implementada e integrada, pero su modo operativo sigue siendo `proposal_only`: el loop recibe un callback de propuestas suministrado por un host, verifica resultados y limita cada ejecución a tres ciclos. No invoca proveedores, no ejecuta código generado y no escribe en GitHub.
- El workflow `.github/workflows/bs-ads-readonly-memory.yml` es un host de lectura que genera un paquete de planificación desde GitHub Actions. No debe describirse como un agente que implementa tareas.
- Por tanto, las siete fases de la hoja de ruta modular están integradas en `main`, pero BS-ADS todavía no es un agente autónomo end-to-end. La ejecución aislada de propuestas, el host de confianza y cualquier capacidad de escritura siguen siendo trabajo futuro sujeto a auditoría y autorización humana.
- Los estados de CI anteriores acreditan únicamente ese commit y esos workflows; no sustituyen las comprobaciones de futuras modificaciones.


## Autoría y reparación curricular compartida (PR #1063)

La rama de implementación `bs-ads/unit-contract-validator-20261129` añade:
- `autonomous/verification/unit-contract-validator.mjs`: contrato determinista por unidad, reutiliza la validación estructural existente y añade reglas específicas de autoría.
- `autonomous/verification/repair-engine.mjs`: sesiones de reparación dirigidas con un máximo de dos intentos, hash antes/después, identidad de unidad estable y revalidación; no reescribe archivos.
- `autonomous/verification/repository-validators.mjs`: registro predeterminado de `unit-contract`.
- `scripts/validate-curriculum-proposal.mjs`: CLI de solo lectura para validar una propuesta JSON dentro del repositorio.
- `docs/CURRICULUM_AUTHORING_PROTOCOL.md`: contrato común para todas las cuentas ChatGPT y colaboradores.
- Prompt Factory y Autonomous Loop: incluyen el protocolo curricular y entregan la propuesta y el informe fallido al siguiente intento, sin conceder escritura.

El orquestador conserva la propuesta JSON como dato no verificado, con límite de 250 KB. La verificación queda ligada por SHA-256 al resultado exacto registrado. Los reintentos reutilizan la evidencia anterior y respetan el límite configurado.

**Estado de integración:** estos cambios están en la PR #1063 y todavía no están en `main`. El modo sigue siendo `planning_only`; no se activa un proveedor, no se escriben cursos, no se cambia `available` ni se publica automáticamente. La validación técnica tampoco reemplaza la revisión editorial humana.


## Corrección de estado — 2026-11-30

La nota histórica que deja la implementación del contrato de unidad, el motor de reparación y el registro unit-contract en la PR #1063 como pendiente está obsoleta. Estos componentes ya están presentes en main; la CLI validate:proposal, el validador de lotes y los briefs de investigación/autoría también forman parte del estado integrado posterior a #1076. #1077 sincronizó la documentación y se fusionó en main con commit 2d40dec7c2d5ade4104f4553338aa8ad4cfb11bf.

El registro predeterminado del Verification Engine conecta curriculum-structure y unit-contract. Los validadores de pruebas completas, TypeScript y calidad offline requieren adaptadores de host explícitos; no se debe asumir que están activos solo porque sus IDs estén permitidos.

**Cambio de alcance:** no se realizará el piloto de diez unidades de francés A2. No crear propuestas de ese piloto ni modificar las 40 unidades francesas existentes. El siguiente desarrollo de BS-ADS debe ser genérico y reutilizable por idioma, sin producir contenido curricular ni activar cursos.
