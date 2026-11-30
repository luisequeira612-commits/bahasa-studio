# BS-ADS: creación de unidades por agentes

## Flujo común

1. Generar el paquete de fuentes desde Android o con `npm run sources:plan -- --language <code>`.
2. Crear un brief de investigación con `buildAgentResearchBrief`; consultar páginas reales con herramientas autorizadas y registrar URL exacta, fecha y evidencia.
3. Preparar candidatos originales con estado `candidate_unverified` y `verification: not_checked`. No convertir pistas de fuentes en hechos verificados.
4. Crear el brief de unidad con `buildAgentUnitBrief`, pasando idioma, variante, nivel, número/ID, objetivo, contexto de vocabulario anterior, candidatos y el brief de investigación coincidente.
5. El agente redacta una propuesta JSON `curriculum_unit` con 5-6 lecciones reales, vocabulario y ejercicios compatibles con el esquema existente.
6. En un checkout local, validar con `npm run validate:proposal -- --input <ruta-relativa.json>`. Corregir los errores deterministas y volver a ejecutar.
7. Someter la propuesta a revisión lingüística/editorial y de licencia. Solo después se prepara una PR de contenido separada.

## Qué automatiza y qué no

El brief reduce la variación entre agentes y evita que cada cuenta invente su propio formato, contexto o criterios. Reutiliza el contrato de autoría existente y dirige los errores estructurales al validador común. No genera por sí solo la lección, no consulta fuentes, no certifica exactitud lingüística, no decide licencias y no escribe archivos.

El validador local comprueba el contrato estructural, referencias, IDs, contexto y recuento de lecciones. No puede determinar si una frase suena natural, si una traducción conserva el sentido o si una unidad corresponde realmente al nivel MCER. La revisión humana sigue siendo necesaria para esos aspectos.

## Salida esperada

El agente devuelve un objeto con `kind: "curriculum_unit"`, `language`, `level`, `unit` y `context`. La unidad incluye `id`, `unitNumber`, `vocab`, `lessons` y `exercises`. Cada entrada de `vocab` usa exactamente `id`, `target`, `esp` y `verification`; esta última contiene `status: not_checked` y `sources` con `name`, `kind`, `url`, `accessedAt`, `supports` y `license` con `status: open` solo cuando se identifique el nombre o la URL de la licencia. `kind` admite `primary`, `secondary` y `corpus_documentation`; la documentación de corpus no cuenta para `cross_checked` ni para `verified_primary`. Si no se puede identificar, usa `status: unknown`; el contrato bloquea las declaraciones `open` sin identificador. Esta comprobación valida metadatos declarados, no demuestra que la licencia cubra el material ni concede derechos de uso. Debe conservar los IDs previos y utilizar solo vocabulario candidato investigado, sin elevar artificialmente el estado de verificación.

## Límites

- Sin cambios automáticos en cursos, runtime, IndexedDB v1, backup JSON v3, audio o Service Worker.
- Sin proveedor de IA, claves, backend, red ni descargas activadas por este builder.
- Sin escrituras o publicación por el agente como resultado de generar el brief.
- Los ejemplos y glosas deben ser originales; no copiar definiciones o corpus protegidos.


## Validar lotes de unidades (10 propuestas u otros lotes)

Para revisar varias unidades nuevas juntas, sin incorporarlas al curso:

```bash
npm run validate:batch -- --input artifacts/proposals/<language>-<level>-batch.json
```

El archivo debe tener `kind: "bs_ads_curriculum_batch"`, `language`, `level` y un array `proposals` de 1 a 20 objetos `curriculum_unit`. Cada propuesta conserva su propio `context`. El validador ejecuta el contrato individual de cada unidad y añade controles cruzados para IDs de unidad, números de unidad e IDs de vocabulario repetidos. También avisa si una forma léxica normalizada aparece en más de una unidad; esa alerta requiere revisión porque la polisemia o una función pedagógica distinta pueden justificar la repetición.

El informe separa errores y advertencias por lote y por unidad. No cambia el JSON de entrada ni los archivos del curso, no asigna verificación lingüística y no aprueba licencias. El límite de 20 propuestas mantiene acotado el trabajo; para cualquier lote, conserva una propuesta JSON aislada y no la incorpores al curso hasta completar la revisión humana.


## Validar la revisión editorial ligada a una propuesta

Después de recibir una revisión, guarda el JSON con `proposalSha256` calculado sobre `JSON.stringify(proposal)` en UTF-8, la identidad de unidad y los diez criterios del workflow. Cada criterio declara `pass`, `needs_revision` o `unverified`; la evidencia usa `url`, `accessedAt` y `supports`. Un criterio `pass` sin evidencia no es aceptado.

```bash
npm run autonomous:review-validate -- --proposal artifacts/proposals/unit.json --review artifacts/reviews/unit-review.json
```

El informe se guarda bajo `artifacts/autonomous/reviews/`. Solo pasa a `ready_for_deterministic_validation` si los diez criterios están presentes una sola vez, ligados al hash exacto, con evidencia estructurada y sin hallazgos, bloqueos o preguntas pendientes. Errores de revisión requieren reparación; criterios no verificados, advertencias o metadatos inconsistentes exigen revisión humana.

Este gate valida el contrato y la correspondencia con la propuesta; no prueba independencia real, corrección lingüística, adecuación MCER, exactitud de fuentes ni derechos de licencia. Nunca certifica ni publica una unidad.
