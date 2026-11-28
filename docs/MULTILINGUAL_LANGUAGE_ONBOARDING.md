# Checklist de incorporación de idiomas — Guardi

**Estado:** guía operativa para futuras incorporaciones. No habilita idiomas ni publica currículo por sí misma.  
**Actualizado:** 28 de noviembre de 2026.

## Propósito y reglas

Esta guía convierte los contratos multiidioma existentes en una secuencia repetible para preparar, validar y publicar cursos sin comprometer los cursos existentes ni los datos del usuario.

- Mantener la interfaz, navegación e instrucciones en español.
- Todo código y dato nuevo debe ser independiente del idioma; conservar solo adaptadores legacy documentados.
- Secuencia aprobada: **pt-BR → en → it → fr → de → nl → ru → ko → ja**. Indonesio (id) es el curso histórico existente, no forma parte de esa cola.
- Completar A1, A2, B1 y B2 del idioma actual antes de comenzar el siguiente.
- El catálogo técnico no equivale a disponibilidad. No activar cursos incompletos ni alterar disponibilidad como efecto secundario de una fase de infraestructura.
- Preservar IndexedDB v1, backup JSON v3, compatibilidad legacy, funcionamiento offline y coste cero. Sin cuentas, backend, APIs pagadas ni dependencias nuevas sin aprobación.
- Las pruebas estructurales y E2E validan software y datos; no certifican naturalidad, pronunciación nativa ni equivalencia MCER.

## Fuente de verdad y estado observado

- `language-manager.js` es la fuente runtime de códigos, rutas, políticas de audio y disponibilidad.
- Solo `available: true` permite seleccionar un curso. El README debe reflejar el estado real del catálogo.
- Una ruta, locale o voz candidata no demuestra que el audio exista ni que esté validado.

**Estado observado en main el 28-11-2026** (contrastar siempre antes de cada cambio):

| Código | Curso | Estado runtime |
|---|---|---|
| pt-BR | Portugués brasileño | Disponible A1–B2 |
| en | Inglés estadounidense (en-US) | Disponible A1–B2; sin audio |
| id | Indonesio | Disponible; A1–A2 legacy |
| it, fr, de, nl, ru, ko, ja | Idiomas restantes | En preparación; no seleccionables |

La cola de idiomas nuevos no incluye indonesio. PT-BR e indonesio tienen audio sintético pregenerado; inglés está publicado sin audio.

**Nota de consistencia sobre inglés:** el estado runtime de `language-manager.js` y el README indican `en.available: true`, y el usuario confirmó que el selector muestra inglés. Una directiva anterior en `AGENTS.md` todavía indica mantenerlo en `available: false` hasta aprobar su publicación. Esta guía registra el estado observado, pero no resuelve esa contradicción ni autoriza cambiar la disponibilidad. No modificar el estado de inglés desde una tarea de documentación; reconciliar la directiva con el dueño en un cambio separado.

## 1. Antes de crear una rama

1. Lee `AGENTS.md`, `SKILL.md`, `MEMORY.md` y `docs/WORK_STATE.md`.
2. Comprueba el catálogo, `available`, las rutas curriculares y el README en `main`.
3. Revisa PRs abiertas y archivos reservados; no edites archivos de otra IA ni hagas push a su rama.
4. Confirma que el código del idioma pertenece a la secuencia aprobada y que no duplica una ruta existente.
5. Crea una rama basada en el último `main`; nunca trabajes directamente en `main`.

## 2. Crear el esqueleto

Usa el generador seguro:

```sh
npm run new-lang -- it
```

Sustituye it por un código ya registrado en el catálogo cerrado. El generador crea manifiestos de borrador y bloques vacíos A1–B2. No sobrescribe carpetas existentes, no añade contenido, no publica unidades y no cambia `available`.

Revisa cada archivo generado. Los manifiestos deben declarar unidades, unidades publicadas y bloques que realmente existen; las rutas deben permanecer dentro de `languages/<codigo>/`.

## 3. Crear contenido curricular

- Trabaja por idioma y nivel, en lotes pequeños y revisables.
- Cada unidad A1–B2 debe tener **5–6 lecciones didácticas explícitas y distintas**. Cada lección necesita objetivo y práctica propios. Los bloques automáticos, tandas de ejercicios y repasos genéricos no cuentan.
- No inventes lecciones, vocabulario, ejemplos, fuentes, frecuencias ni etiquetas MCER para completar cifras.
- Comprueba IDs canónicos y solapamientos con todos los niveles anteriores del mismo idioma.
- Mantén el contrato runtime existente: ejercicios compatibles con el motor y referencias de vocabulario resolubles.
- Escribe ejemplos originales y traducciones fieles; conserva la escritura y los diacríticos del idioma.
- No presentes una revisión estructural o de IA como revisión nativa, certificación MCER o validación de naturalidad.

Usa `docs/PROMPT_GENERAR_CONTENIDO.md` como plantilla y `docs/multilingual-curriculum-data-contract.md` como contrato de datos.

## 4. Registrar verificación con honestidad

- `not_checked`: estado conservador por defecto; fuentes vacías u omitidas siguen siendo válidas.
- `cross_checked`: requiere al menos dos fuentes secundarias independientes, identificadas con nombre y URL/referencia, `kind: 'secondary'` e `independent: true`.
- `verified_primary`: reservado al dueño tras revisar una fuente primaria oficial. La IA nunca lo asigna.

Ejemplo estructural de evidencia secundaria (los nombres son ilustrativos, no fuentes reales):

```js
verification: {
  status: 'cross_checked',
  sources: [
    { kind: 'secondary', name: 'Diccionario A', url: 'https://example.org/a', independent: true },
    { kind: 'secondary', name: 'Gramática B', reference: 'Autor, título, edición y página', independent: true }
  ]
}
```

Dos URLs distintas no demuestran por sí solas independencia real: esa evaluación requiere criterio editorial. Las referencias históricas en texto se conservan, pero no bastan para justificar `cross_checked`. No migres trackers o currículos históricos en masa.

## 5. Validación lingüística y reportes

Las reglas de `scripts/language-rules/` son heurísticas acotadas. Sus hallazgos son advertencias para revisión humana, no certificaciones ni reescrituras automáticas.

```sh
npm run validate
npm run validate:reports
```

Revisa errores estructurales, advertencias, rutas, duplicados y cobertura por nivel. No ocultes hallazgos históricos ni conviertas advertencias en aprobaciones. Un informe con cero errores estructurales no certifica gramática ni naturalidad.

## 6. Audio y experiencia offline

El audio es opcional y no debe bloquear la creación de contenido si no existe una solución aprobada. Si se incorpora:

- comprueba licencia, procedencia, modelo, atribución, idioma/variante, calidad y tamaño;
- usa recursos pregenerados y empaquetados para uso offline;
- mantén sincronizados manifiestos, metadatos y hashes;
- no presupongas que el TTS del dispositivo tiene una voz instalada;
- no añadas servicios de pago, backend ni dependencias sin aprobación.

Para cada curso que se marque disponible, verifica que una instalación limpia pueda cargar sin red todos los manifiestos y bloques publicados. Incluye los recursos en el precache del Service Worker y añade una prueba E2E offline. Visitar una unidad online no demuestra que todo el curso esté precargado.

## 7. Pruebas antes de publicar

Según el alcance, ejecuta como mínimo:

```sh
npm run validate
npm run validate:reports
npm run quality:tests
npm run quality:audit
npm run typecheck
```

Además:
- prueba manifiestos, bloques, referencias de vocabulario y cobertura de todas las unidades;
- comprueba 5–6 lecciones explícitas por unidad;
- prueba selección, progreso, SRS, importación y exportación cuando puedan verse afectados;
- prueba instalación limpia y carga offline de todos los recursos publicados;
- confirma que IndexedDB siga en v1 y el backup siga siendo JSON v3;
- revisa accesibilidad y diseño móvil;
- comprueba CI en el último commit, no en uno anterior.

No se debe asumir un límite fijo de unidades en el cargador: revisar el contrato y las pruebas vigentes de `CurriculumLoader.loadUnits` para el tamaño real del nivel. No sortear manifiestos incompletos ni declarar un nivel completo si faltan unidades publicadas.

## 8. Gate de disponibilidad y publicación

No marques un curso como disponible hasta que:
- A1, A2, B1 y B2 tengan contenido real completo y manifiestos/bloques coherentes;
- todas las unidades cumplan 5–6 lecciones explícitas;
- el validador no tenga errores bloqueantes sin resolver;
- las advertencias estén revisadas o documentadas;
- las pruebas curriculares, runtime y offline pasen;
- audio y limitaciones estén descritos con exactitud;
- el README refleje idioma, niveles y limitaciones reales.

Cuando se cumpla todo, actualiza `available` y el README en el mismo PR de publicación. No actives cursos incompletos ni cambies disponibilidad como efecto secundario de infraestructura.

## 9. Integridad, PR y entrega

- No modificar IndexedDB v1, stores, claves históricas ni backup JSON v3; no hacer migraciones destructivas.
- No añadir backend, cuentas, costes ni dependencias no aprobadas.
- Mantén una sola PR de implementación abierta a la vez, salvo autorización explícita distinta del dueño.
- La PR debe explicar objetivo, archivos, pruebas, riesgos, impacto offline/datos y limitaciones lingüísticas; actualiza `MEMORY.md` y `docs/WORK_STATE.md`.
- El dueño autorizó fusionar automáticamente las PR de esta hoja de ruta cuando CI esté completamente verde en el último commit, no haya revisiones/comentarios pendientes y el diff haya sido revisado. Respeta cualquier excepción específica posterior del dueño, incluida una aprobación separada para publicar un curso.
- Después de fusionar, verifica el estado de GitHub y actualiza el registro de continuidad.

## Referencias del repositorio

- `language-manager.js`
- `curriculum-loader.js`
- `scripts/new-lang.mjs`
- `scripts/validate-curriculum.mjs`
- `scripts/verification-contract.mjs`
- `scripts/build-curriculum-validation-reports.mjs`
- `docs/WORK_STATE.md`
- `docs/PROMPT_GENERAR_CONTENIDO.md`
- `docs/multilingual-curriculum-data-contract.md`
- `docs/multilingual-curriculum-adapter-contract.md`
