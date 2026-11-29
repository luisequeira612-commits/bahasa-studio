# BS-ADS — Bahasa Studio Autonomous Development System

Herramienta de desarrollo independiente de la aplicación educativa. Objetivo: coordinar planificación, agentes especializados, verificación y cambios GitHub con autonomía progresiva.

## Estado
- Fase 1 (Planner + Prompt Factory): integrada en `main`.
- Fase 2 (Project Memory): snapshot local de solo lectura en esta entrega.
- Sin proveedor IA, red, ejecución de comandos generados, escritura GitHub desde los scripts ni dependencias nuevas.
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

## Generar memoria del proyecto
```bash
node scripts/autonomous-memory.mjs --branch main --commit-sha "<sha-de-main>"
```

Salida predeterminada: `artifacts/autonomous/project-memory.json`. El snapshot calcula SHA-256 de los documentos fuente, extrae disponibilidad desde `LanguageManager` y recupera el orden aprobado desde `AGENTS.md`. Las fuentes ausentes y las contradicciones se reportan; no se inventan estados.

Opcionalmente puede incluirse un JSON exportado de GitHub:

```bash
node scripts/autonomous-memory.mjs --branch main --commit-sha "<sha>" --github-snapshot artifacts/autonomous/github-snapshot.json
```

El formato aceptado requiere `schemaVersion: 1`, `repository`, `defaultBranch`, `headSha` (40 caracteres hexadecimales) y puede incluir `openPullRequests` y `checks`. La entrada se etiqueta como no verificada criptográficamente; el programa no accede a la red ni afirma haber consultado GitHub. Sin snapshot externo, el resultado queda marcado como parcial.

Las rutas de entrada deben estar dentro del repositorio y las salidas dentro de `artifacts/autonomous/`. La memoria es un artefacto de auditoría, no una fuente de verdad por encima de los archivos vigentes.

## Límites
Esta fase genera planes, prompts y snapshots; no ejecuta tareas ni realiza operaciones GitHub. No conectar un modelo ni un ejecutor hasta implementar permisos mínimos, aislamiento, revisión de diffs y límites de coste. Ver [arquitectura](../docs/AUTONOMOUS_SYSTEM.md).
