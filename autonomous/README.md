# BS-ADS — Bahasa Studio Autonomous Development System

Herramienta de desarrollo independiente de la aplicación educativa. Objetivo: coordinar planificación, agentes especializados, verificación y cambios GitHub con autonomía progresiva.

## Primera entrega
- Planificación determinista a partir de un objetivo y tareas opcionales.
- Generación automática de prompts específicos por tarea.
- Política explícita de permisos y límites.
- CLI local que exporta un plan JSON.
- Sin proveedor IA, red, ejecución de comandos generados, escritura GitHub ni dependencias nuevas.
- No modifica el runtime publicado.

## Uso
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

Salida predeterminada: `artifacts/autonomous/plan.json`. Las rutas de entrada y salida deben estar dentro del repositorio.

Esta fase genera planes y prompts; no los ejecuta. No conectar un modelo ni un ejecutor hasta implementar permisos mínimos, aislamiento, revisión de diffs y límites de coste. Ver [arquitectura](../docs/AUTONOMOUS_SYSTEM.md).
