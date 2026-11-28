# Incorporar un idioma a Guardi

Guía operativa para añadir un curso sin romper los cursos existentes, la experiencia offline ni los datos del usuario. La interfaz y las explicaciones permanecen en español.

## 1. Fuente de verdad y estado actual

- `language-manager.js` es la fuente runtime de los códigos, rutas, políticas de audio y disponibilidad.
- Estar registrado en el catálogo técnico no significa que un curso esté disponible.
- Solo `available: true` permite seleccionar el curso. No cambies esa bandera para probar un manifiesto vacío o incompleto.
- El README debe reflejar el estado real de `LanguageManager` y actualizarse en el mismo PR que publique o retire un curso.

**Estado verificado en `main` el 28 nov 2026:**

| Código | Curso | Disponibilidad |
|---|---|---|
| `pt-BR` | Portugués brasileño | Disponible A1–B2 |
| `en` | Inglés estadounidense (en-US) | Disponible A1–B2; sin audio |
| `id` | Indonesio | Disponible A1–B2 |
| `it`, `fr`, `de`, `nl`, `ru`, `ko`, `ja` | Idiomas restantes del catálogo | En preparación; no seleccionables |

La cola de idiomas nuevos aprobada es: **pt-BR → en → it → fr → de → nl → ru → ko → ja**. Indonesio es el curso histórico existente y no forma parte de esa cola. Completa A1, A2, B1 y B2 del idioma actual antes de iniciar el siguiente.

El audio se determina por la política y los recursos reales del idioma; una voz configurada o candidata no demuestra que existan clips offline. Actualmente PT-BR e indonesio tienen audio sintético pregenerado; inglés está publicado sin audio.

## 2. Antes de crear la rama

1. Lee `AGENTS.md`, `SKILL.md`, `MEMORY.md` y `docs/WORK_STATE.md`.
2. Comprueba el catálogo, `available`, las rutas curriculares y el estado real del curso en `language-manager.js`.
3. Comprueba que no haya otra PR de implementación abierta y respeta sus archivos reservados.
4. Confirma el código de idioma aprobado y que no se está duplicando una ruta o un curso existente.
5. Crea una rama basada en `main`; nunca trabajes directamente en `main`.

## 3. Crear el esqueleto

Usa el generador seguro:

```sh
npm run new-lang -- it
```

Sustituye `it` por un código ya registrado en el catálogo cerrado. El generador crea manifiestos de borrador y bloques vacíos A1–B2. No sobrescribe carpetas existentes, no añade contenido, no publica unidades y no cambia `available`.

Revisa cada archivo generado antes de escribir contenido. Los manifiestos deben declarar las unidades totales, las unidades publicadas y los bloques que realmente existen. Las rutas deben permanecer dentro de `languages/<codigo>/`.

## 4. Crear contenido curricular

- Trabaja por idioma y nivel, en bloques pequeños revisables.
- Cada unidad A1–B2 debe tener **5–6 lecciones didácticas explícitas y distintas**. Cada lección necesita título, objetivo, foco de uso/gramática, vocabulario intencional y práctica propia. Los bloques automáticos y repasos genéricos no cuentan.
- No inventes lecciones, vocabulario, ejemplos, fuentes, frecuencias ni etiquetas MCER para completar cifras.
- Comprueba IDs canónicos y solapamientos con todos los niveles anteriores del mismo idioma.
- Mantén el contrato runtime existente: ejercicios compatibles con el motor y referencias de vocabulario resolubles.
- Escribe ejemplos originales y traducciones fieles; conserva la escritura y diacríticos del idioma.
- No presentes una revisión estructural o de IA como revisión nativa, certificación MCER o validación de naturalidad.

Usa `docs/PROMPT_GENERAR_CONTENIDO.md` como plantilla y `docs/multilingual-curriculum-data-contract.md` como contrato de datos.

## 5. Registrar verificación con honestidad

Estados del vocabulario:

- `not_checked`: valor conservador por defecto; `sources: []` sigue siendo válido.
- `cross_checked`: exige al menos dos fuentes secundarias independientes, distintas y registradas con nombre, URL o referencia, `kind: 'secondary'` e `independent: true`.
- `verified_primary`: solo puede asignarlo el dueño tras revisar una fuente primaria oficial. La IA nunca lo asigna.

Ejemplo de dos fuentes secundarias:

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

## 6. Reglas lingüísticas y reportes

El validador común aplica reglas pequeñas por idioma cuando existen en `scripts/language-rules/`. Sus hallazgos lingüísticos son advertencias para revisión humana, no certificaciones ni reescrituras automáticas.

Ejecuta:

```sh
npm run validate
npm run validate:reports
```

El segundo comando genera un índice y reportes Markdown en `artifacts/curriculum-validation/`. Revisa errores bloqueantes, advertencias, rutas y cobertura por nivel. No ocultes ni conviertas automáticamente advertencias históricas en aprobaciones.

## 7. Audio y experiencia offline

El audio es opcional y no debe bloquear la creación de contenido si no existe una solución aprobada.

Si se incorpora audio:
- comprueba licencia, modelo, atribución, idioma/variante, calidad y tamaño;
- usa recursos pregenerados y empaquetados para el uso offline;
- mantén sincronizados los manifiestos, metadatos y hashes;
- no presupongas que el TTS del dispositivo tiene una voz instalada;
- no añadas servicios de pago, backend ni dependencias sin aprobación.

Para cualquier curso nuevo, verifica que una instalación limpia pueda cargar sin red todos los manifiestos y bloques declarados como disponibles. Incluye los recursos necesarios en el precache del Service Worker y añade una prueba E2E offline; visitar una unidad una vez online no demuestra que todo el curso esté precargado.

## 8. Pruebas obligatorias antes de publicar

Como mínimo, según el alcance del PR:

```sh
npm run validate
npm run validate:reports
npm run quality:tests
npm run quality:audit
npm run typecheck
```

Además:
- prueba carga de manifiestos/bloques y referencias de vocabulario;
- comprueba 5–6 lecciones explícitas en cada unidad del nivel;
- prueba selección, progreso, SRS, importación y exportación cuando el cambio pueda afectarlos;
- prueba instalación limpia y carga offline de todos los recursos declarados;
- revisa que IndexedDB siga en v1 y el backup siga siendo JSON v3;
- revisa accesibilidad y diseño móvil;
- verifica CI en el último commit, no en un commit anterior.

Un informe con cero errores estructurales no certifica gramática ni naturalidad.

## 9. Gate de disponibilidad y publicación

No marques un idioma como disponible hasta que:
- A1, A2, B1 y B2 tengan contenido real completo y manifiestos/bloques coherentes;
- todas las unidades cumplan 5–6 lecciones explícitas;
- el validador no tenga errores bloqueantes sin resolver;
- las advertencias estén revisadas o documentadas;
- las pruebas curriculares, de runtime y offline pasen;
- audio y limitaciones estén descritos con exactitud;
- el README refleje idioma, niveles y limitaciones reales.

Cuando se cumpla todo, actualiza `available` y el README en el mismo PR de publicación. No actives cursos incompletos ni cambies la disponibilidad como efecto secundario de una fase de infraestructura.

## 10. Integridad, PR y entrega

- No modificar IndexedDB v1, stores, claves históricas ni backup JSON v3; no hacer migraciones destructivas.
- No añadir backend, cuentas, costes ni dependencias no aprobadas.
- Mantén una PR de implementación abierta a la vez.
- La PR debe explicar objetivo, archivos, pruebas, riesgos, impacto en offline/datos y limitaciones lingüísticas; actualiza `MEMORY.md` y `docs/WORK_STATE.md`.
- La autorización vigente del dueño permite fusionar las PR de esta hoja de ruta cuando CI esté completamente verde en el último commit, no haya revisiones/comentarios pendientes y el diff haya sido revisado. No hace falta pedir aprobación individual para cada fusión; respeta cualquier instrucción específica posterior del dueño.
- Después de fusionar, verifica el estado de GitHub y actualiza el registro de continuidad.

## Referencias del repositorio

- `language-manager.js`
- `scripts/new-lang.mjs`
- `scripts/validate-curriculum.mjs`
- `scripts/verification-contract.mjs`
- `scripts/build-curriculum-validation-reports.mjs`
- `docs/WORK_STATE.md`
- `docs/PROMPT_GENERAR_CONTENIDO.md`
- `docs/multilingual-curriculum-data-contract.md`
