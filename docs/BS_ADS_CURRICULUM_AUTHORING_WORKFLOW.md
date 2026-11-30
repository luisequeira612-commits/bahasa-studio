# BS-ADS: flujo de autoría curricular por lotes

## Objetivo

Convertir briefs de unidades ya investigados en instrucciones listas para el agente que redacta el contenido y para un segundo agente que lo revisa de forma independiente. La herramienta evita repetir manualmente las reglas de autoría en cada unidad y mantiene el contexto correcto entre unidades.

## Uso desde código

```js
import { buildAgentBatchUnitBrief } from "../autonomous/curriculum/agent-batch-unit-brief.mjs";
import { buildAgentCurriculumWorkflow } from "../autonomous/curriculum/agent-curriculum-workflow.mjs";

const batchBrief = buildAgentBatchUnitBrief({ unitBriefs });
const workflow = buildAgentCurriculumWorkflow({ batchBrief });
```

El resultado contiene, por unidad:

- `draftPrompt`: contrato de autoría completo, identidad fija, vocabulario candidato y contexto previo.
- `independentReviewPrompt`: rúbrica de revisión separada, con espacio para insertar el JSON generado.
- Orden estable para reunir las propuestas en el lote original.

## Flujo recomendado

1. Preparar investigación y briefs por unidad; las fuentes del registro son pistas, no pruebas.
2. Construir un brief de lote de 1–20 unidades del mismo idioma, variante y nivel.
3. Construir el workflow. Enviar cada `draftPrompt` al agente autor, conservando la salida JSON completa.
4. Pasar cada propuesta a un revisor independiente usando `independentReviewPrompt`. El revisor no debe ser el mismo proceso que redactó el contenido.
5. Resolver errores y dudas respaldados por evidencia; conservar los hallazgos no resueltos como `unverified`.
6. Ejecutar `npm run validate:proposal -- --input <ruta>` por propuesta y `npm run validate:batch -- --input <ruta>` para el lote final.
7. Reparar solo errores deterministas, con identidad estable y un máximo de dos intentos dirigidos por unidad.
8. Revisar manualmente las dudas lingüísticas, MCER, regionales y de licencia antes de cualquier PR curricular.

## Reglas incluidas en los prompts

- 5–6 lecciones explícitas, distintas y progresivas.
- 14–22 ejercicios por unidad, al menos cuatro tipos compatibles con el runtime, cinco ejercicios con frases completas y una producción guiada.
- Vocabulario nuevo limitado a los candidatos del brief; verificación inicial `not_checked`.
- Contexto previo copiado sin adelantar vocabulario de unidades posteriores.
- Ejemplos y glosas originales, sin copiar definiciones o frases de corpus.
- Revisión separada de significado, gramática, MCER, naturalidad, variante, repetición léxica, objetivos, ejercicios, procedencia/licencias y esquema runtime.

## Límites y garantías

Este builder prepara prompts; no genera texto por sí solo, no llama a proveedores, no navega, no transmite prompts, no escribe archivos, no crea ramas ni publica contenido. No añade dependencias. El proveedor OpenRouter Free continúa desactivado y requiere autorización explícita independiente para cualquier procesamiento externo.

La revisión asistida por IA tampoco equivale a certificación lingüística oficial. Los validadores estructurales comprueban contratos y consistencia, no la verdad de una traducción ni la naturalidad de una frase. Ningún resultado se marca como certificado automáticamente.

## CLI y pruebas

El builder se importa desde `autonomous/curriculum/agent-curriculum-workflow.mjs`. Sus pruebas están en `tests/agent-curriculum-workflow.test.mjs` y se ejecutan mediante `npm run quality:tests`.
