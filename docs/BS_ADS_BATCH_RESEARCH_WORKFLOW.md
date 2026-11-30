# BS-ADS: briefs de investigación por lotes

## Objetivo

Preparar en una sola operación tareas de investigación independientes para entre 1 y 20 unidades del mismo idioma, variante y nivel. Cada unidad conserva su objetivo y sus categorías de evidencia; el generador reutiliza un único paquete local de fuentes sin confundir fuentes sugeridas con evidencia consultada.

## Entrada

El JSON de entrada contiene:

- `researchPacket`: salida de `npm run sources:plan -- --language <código>`, sin editar sus indicadores de solo lectura.
- `language`, `variant` y `level`: alcance común.
- `units`: lista ordenada con `unitNumber`, `unitId`, `title`, `objective`, `researchGoal` y `claims` por unidad.

Ejemplo abreviado:

```json
{
  "language": "it",
  "variant": "Italiano estándar",
  "level": "A1",
  "researchPacket": {},
  "units": [
    {
      "unitNumber": 4,
      "unitId": "it-a1-u04",
      "title": "La casa",
      "objective": "Describir espacios domésticos",
      "researchGoal": "Investigar vocabulario frecuente de la casa y usos cotidianos.",
      "claims": ["form", "meaning", "usage", "frequency"]
    }
  ]
}
```

Categorías admitidas: `form`, `meaning`, `usage`, `register`, `frequency`, `grammar`, `regional_variant`, `pronunciation` y `spelling`.

## Uso desde Android

1. Genera el paquete local de fuentes desde **Actions → BS-ADS linguistic research packet** o mediante `npm run sources:plan -- --language it`.
2. Prepara un JSON con el paquete y las tareas de cada unidad; guárdalo en la rama elegida, por ejemplo `artifacts/autonomous/input/italian-a1-u04-u06-research.json`.
3. Abre **Actions → BS-ADS batch research brief → Run workflow**.
4. Selecciona esa rama e introduce la ruta del JSON.
5. Descarga el artefacto `bs-ads-batch-research-brief`.

CLI equivalente:

```bash
npm run autonomous:batch-research-brief -- --input artifacts/autonomous/input/italian-a1-u04-u06-research.json
```

## Salida y siguiente paso

La salida `bs_ads_agent_batch_research_brief` contiene un brief de investigación por unidad, en orden, con sus objetivos, claims, fuentes sugeridas, formato de evidencia y límites. Cada agente consulta las páginas exactas con sus herramientas autorizadas y registra URL, fecha real, relación de independencia y licencia. Después, los resultados manuales alimentan `buildAgentUnitBrief`, `buildAgentBatchUnitBrief` y el workflow de autoría/revisión ya existente.

El generador no navega, no llama proveedores, no descarga ni copia contenido, no ejecuta prompts y no escribe cursos. Los candidatos siguen `candidate_unverified` / `not_checked`; la revisión lingüística, de variante, MCER e independencia sigue siendo humana. No se concede permiso de ingestión ni publicación.
