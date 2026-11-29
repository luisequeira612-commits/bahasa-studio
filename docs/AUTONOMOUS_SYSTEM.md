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
| 1 | Planner + Prompt Factory | Planes y prompts sin proveedor IA | Integrada en main |
| 2 | Project Memory | Snapshot verificable de fuentes locales y GitHub opcional | En PR |
| 3 | Provider adapters | Modelos opt-in, primero opciones gratuitas y sus límites | Pendiente |
| 4 | Agent orchestration | Roles, dependencias y reintentos acotados | Pendiente |
| 5 | Verification engine | Validadores existentes y criterios de aceptación | Pendiente |
| 6 | GitHub controller | Rama/PR con permisos mínimos y aprobación | Pendiente |
| 7 | Autonomous loop | Ciclos acotados, recuperación y pausa segura | Pendiente |

## Fase 1 — Planner + Prompt Factory (integrada)
- `autonomous/policy.json`: permisos y límites.
- `autonomous/core/planner.mjs`: planificador determinista.
- `autonomous/core/prompt-factory.mjs`: misión contextual por tarea.
- `scripts/autonomous-plan.mjs`: CLI de exportación JSON.
- `tests/autonomous-core.test.mjs`: pruebas del núcleo.
- Modo: `planning_only`. Sin red, modelos, ejecución de comandos, escrituras en producto ni acciones GitHub desde el programa.

## Fase 2 — Project Memory (esta PR)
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
