# Piloto BS-ADS — Francés A2 (10 unidades suplementarias)

## Alcance
- Rama: `experiment/french-a2-bs-ads-pilot-20261130`
- Base: `4dff7516e52921c11aeeab80e015fd64da0e4904`
- Propuestas: unidades experimentales 41–50, 10 unidades, 5 lecciones cada una, 12 candidatos léxicos por unidad.
- Total previsto: 50 lecciones y 120 candidatos léxicos.
- El currículo oficial A2 U1–U40, su manifiesto, runtime, IndexedDB v1 y backup JSON v3 no se modifican.
- Las propuestas viven únicamente en este directorio y no se cargan en la aplicación.

## Flujo BS-ADS utilizado
1. `scripts/linguistic-source-research-packet.mjs` + `buildLinguisticSourceResearchPacket`.
2. `buildAgentResearchBrief` para el alcance de investigación francés A2.
3. `buildAgentUnitBrief` para cada una de las diez unidades.
4. Planner + Prompt Factory mediante `scripts/autonomous-plan.mjs`.
5. `createRepairSession` para cada propuesta y generación de solicitudes de reparación si la validación falla.
6. Validación oficial individual con `validate:proposal` y conjunta con `validate:batch`.
7. Comparación adicional de lemas contra el vocabulario de las 40 unidades A2 existentes.

## Límite importante de BS-ADS
Los constructores producen briefs y contratos, no contenido curricular. La redacción de las propuestas fue realizada por el asistente siguiendo los briefs. El proveedor de IA de BS-ADS no se activó y no se habilitó escritura autónoma. Esta prueba mide el valor de briefs, contratos, validación y reparación; no demuestra generación autónoma end-to-end.

## Investigación y licencias
- Wiktionnaire: CC BY-SA 4.0, nombre y URL de licencia registrados. La lista lexical consultada es un recurso de vocabulario infantil, no una lista CEFR A2; se usa solo como evidencia de formas.
- TV5MONDE, OQLF y Council of Europe: licencia `unknown` en este piloto; no se copia texto, definiciones ni ejemplos.
- Glosas y ejemplos son originales. Los 120 candidatos permanecen `not_checked`.
- Ver `research.json` para URLs exactas, fecha, alcance de evidencia y limitaciones.

## Ejecución
El workflow `.github/workflows/french-a2-bs-ads-pilot.yml` solo se activa en esta rama. Ejecuta briefs, validación individual, validación conjunta, auditoría de duplicados, validación general, pruebas de calidad y typecheck. Los informes se publican como artefacto de GitHub Actions; no se crea PR ni se fusiona nada.

## Criterios de salida
- 10 propuestas JSON válidas.
- 5 lecciones explícitas por unidad.
- 15 ejercicios por unidad con cuatro tipos existentes.
- Cero colisiones de IDs y cero duplicados de lemas en el lote.
- Cero duplicados exactos o normalizados contra French A2 U1–U40.
- Todas las entradas de vocabulario siguen `not_checked`.
- La validación estructural no se presenta como verificación lingüística ni certificación CEFR.


## Contrato exacto de autoría
Los archivos de `proposals/` son borradores fuente con ejemplos léxicos auxiliares. Antes de validar, el runner crea copias normalizadas en `artifacts/bs-ads-pilot/normalized-proposals/`:
- Cada entrada de vocabulario queda exactamente en `id`, `target`, `esp` y `verification`.
- Las evidencias se reducen a los campos del contrato y las licencias abiertas conservan nombre oficial y URL.
- Los ejemplos se mantienen dentro de los ejercicios y lecciones; no se pierden al normalizar.
- La validación individual y la de lote se ejecutan sobre esas copias normalizadas, no sobre los borradores fuente.
