# BS-ADS — brief de autoría curricular por lotes

## Propósito

`buildAgentBatchUnitBrief` combina entre 1 y 20 briefs individuales `bs_ads_agent_unit_brief` en un único contrato para que un agente redacte varias unidades compatibles en una sola propuesta `bs_ads_curriculum_batch`. Está pensado para cualquier idioma y nivel A1–B2; no crea contenido ni inicia un piloto de ningún curso.

## Flujo

1. Investigar las fuentes y preparar candidatos no verificados.
2. Crear cada brief individual con `buildAgentUnitBrief`.
3. Combinar los briefs en el mismo orden mediante `buildAgentBatchUnitBrief({ unitBriefs })`.
4. El agente devuelve un solo objeto `bs_ads_curriculum_batch` con exactamente una propuesta `curriculum_unit` por brief.
5. Validar el lote con `npm run validate:batch -- --input <ruta-relativa.json>`.
6. Corregir errores deterministas, revisar advertencias léxicas y someter el material a revisión lingüística/editorial y de licencia.

## Uso local

Entrada JSON:

```json
{
  "unitBriefs": [
    { "schemaVersion": 1, "kind": "bs_ads_agent_unit_brief" }
  ]
}
```

El ejemplo es esquemático: cada elemento debe ser un brief individual completo, con identidad de unidad, contexto y candidatos con evidencia. Ejecutar:

```bash
npm run autonomous:batch-brief -- --input artifacts/autonomous/unit-briefs.json
```

Salida predeterminada: `artifacts/autonomous/batch-unit-brief.json`. Tanto la entrada como la salida deben permanecer dentro del repositorio y la salida dentro de `artifacts/autonomous/`. El límite del builder es 250000 caracteres y 20 briefs.

## Uso desde Android

1. Abre GitHub → Actions → **BS-ADS batch authoring brief**.
2. Pulsa **Run workflow**.
3. Pega un objeto JSON con la propiedad `unitBriefs` en el campo de entrada.
4. Descarga el artefacto `bs-ads-batch-authoring-brief`.

El formulario de GitHub Actions tiene un límite de tamaño de entrada inferior al límite del builder; para lotes grandes usa la CLI en un checkout local. El workflow solo tiene `contents: read`, no persiste credenciales, no instala dependencias, no hace llamadas a modelos ni crea ramas, commits o PRs.

## Controles y límites

- Todos los briefs deben compartir idioma, variante y nivel.
- Los números de unidad deben estar en orden estrictamente creciente y los IDs/números no pueden repetirse.
- Los candidatos duplicados entre unidades se informan como advertencias, no como errores automáticos: la polisemia o una función pedagógica distinta pueden justificar la repetición.
- Se conserva el contexto `previousVocabIds` / `knownVocabIds` de cada unidad. No se permite tratar vocabulario futuro como conocido.
- Las licencias declaradas `open` requieren nombre o URL identificable. Eso no demuestra que la licencia cubra el material.
- El resultado sigue `not_certified`. No valida naturalidad, precisión semántica, pronunciación, adecuación MCER, independencia real de fuentes ni derechos de redistribución.
- No realiza investigación, llamadas de red, generación con IA, ejecución de código recibido, escrituras en cursos, publicación ni activación de idiomas.
- La revisión humana sigue siendo obligatoria antes de incorporar cualquier unidad.
