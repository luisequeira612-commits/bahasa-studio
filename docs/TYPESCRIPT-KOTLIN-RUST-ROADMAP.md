# Guardi: TypeScript, Kotlin and Rust migration roadmap

## Purpose

Move Guardi away from its large browser-side JavaScript entry point without interrupting the online-first product, course delivery, study progress, audio playback, or the current static deployment. This is a staged migration plan, not approval for a rewrite or a new backend.

## Current baseline

- The application is a static web app with classic scripts and browser globals. Existing modules expose APIs on `window` and are loaded explicitly by `index.html`.
- `package.json` pins TypeScript 5.9.3 and exposes `npm run typecheck`.
- `tsconfig.json` currently uses `allowJs`, `checkJs`, `noEmit`, `module: "none"`, and `strict: false`. Its explicit `files` list currently contains `types/guardi.d.ts`, `language-manager.js`, `curriculum-loader.js`, and `progress-namespace.js`.
- The shared declarations in `types/guardi.d.ts` describe compatibility shapes for the existing runtime. They are not proof that the whole application is type-checked.
- The application remains online-first: curriculum and course content are fetched online. Lightweight local progress, preferences, and performance caches remain in scope.

## Phase 1 — Finish safe JavaScript boundaries

1. Continue extracting cohesive, low-coupling modules from the large application entry point.
2. Preserve existing public globals and method signatures as compatibility facades while callers are migrated.
3. Keep persistence keys, IndexedDB records, backup JSON v3, course schemas, XP/SRS behavior, and audio cache semantics unchanged unless a separate approved migration explicitly addresses them.
4. Add direct unit tests for extracted modules and integration tests for their existing callers.
5. Avoid combining unrelated refactors, curriculum edits, and storage migrations in one pull request.

**Exit gate:** the remaining entry-point responsibilities are documented and materially smaller; core navigation, course loading, progress, dictionary, translation, audio, and study flows have regression coverage. No Android visual validation is claimed without a real device run.

## Phase 2 — Expand TypeScript coverage incrementally

1. Add stable structural types for one existing module at a time.
2. Include each newly typed module in the compiler project and keep `npm run typecheck` green.
3. Prefer explicit input/output types and narrow runtime guards at boundaries where curriculum or browser APIs can return incomplete data.
4. Convert leaf modules first, then their callers. Preserve classic-script loading and the current browser-global API until a separately tested module-system change is justified.
5. Enable stricter compiler options only after the relevant code is covered and the resulting diagnostics can be resolved without unsafe casts.
6. Do not rename or bulk-convert every `.js` file in a single PR.

**Exit gate:** all production application modules intended for the TypeScript phase are included in the compiler project; strictness is increased by measured increments; regression and browser tests pass on the exact PR head.

## Phase 3 — Android integration and Kotlin

1. First establish the web application boundary and select a minimal Android packaging approach (for example, Capacitor) in a separate decision.
2. Keep course content online; do not add account sync, a backend, or bulk offline downloads without explicit approval.
3. Use Kotlin only for native Android capabilities that the web layer cannot reliably provide, prioritizing device TTS/voice integration and lifecycle-safe platform services.
4. Define and test a narrow bridge contract between TypeScript and Kotlin. Keep the browser implementation usable when the native bridge is absent.
5. Verify permissions, accessibility, lifecycle behavior, and actual speech output on a physical Android device.

**Exit gate:** the packaged Android app passes a documented device checklist; native features degrade safely in a browser; no unapproved storage or account system is introduced.

## Phase 4 — Evaluate Rust only with evidence

Rust is not a planned rewrite target. Consider it only if profiling identifies a CPU- or memory-bound operation that materially harms user experience and cannot be adequately addressed in TypeScript/Kotlin.

Any proposal must include:
- a reproducible baseline and target-device benchmark;
- a comparison against a simpler optimized implementation;
- the expected binary, startup, memory, and maintenance costs;
- a narrow interface and fallback behavior;
- explicit approval before adding a Rust toolchain or native dependency.

If no measured bottleneck justifies it, do not add Rust.

## Pull-request and release rules

- Keep pull requests small, independently reviewable, and non-overlapping when developed in parallel.
- Run the relevant focused tests plus the full required CI checks.
- Merge only when all required checks are green for the exact current head SHA.
- Do not claim physical-device, accessibility, audio-quality, or performance validation unless it was actually performed.
- Avoid changing user data formats or deleting legacy data as a side effect of language migration.

## Non-goals

- A full rewrite of Guardi.
- Replacing the existing static app with a backend or account-based service.
- Making Rust mandatory.
- Reintroducing Gemini or another runtime AI chat provider.
- Requiring courses or audio to be downloadable for offline use.


## 2026-12-29 — Modelo de habilidades del panel de estudio
- Se extrae a TypeScript el formateo determinista de etiquetas de habilidades del dashboard.
- Se conservan umbral de 10 intentos y sesiones de escritura libre; no se toca persistencia ni historial.


## 2026-12-29 — Vista de estado de red
- La presentación de conectividad se extrae a TypeScript manteniendo `App.checkNetwork()` como fachada.
- Los eventos de red y la lectura de `navigator.onLine` permanecen en App; solo se delega el renderizado.


## 2026-12-29 — Modelo de progreso y desbloqueo de niveles
- En PR: se amplía CourseLevelPolicy con selección de unidades visibles, cálculo de progreso y mensajes de desbloqueo.
- App conserva los métodos de compatibilidad y delega las operaciones deterministas; el estado de finalización sigue viniendo de CourseProgression.
- Se mantienen el límite visual B2 de 60 unidades, el redondeo porcentual y los mensajes existentes; no cambia el desbloqueo ni el progreso persistido.


## 2026-12-29 — Validación de backups v3
- En PR: la validación del formato de backup v3 pasa a BackupValidation, con dependencias inyectadas para idioma, currículo, alias SRS y validación de actividad.
- App conserva validateBackup como fachada; el módulo no accede a IndexedDB ni modifica estado.
- Se añade la prueba de backup al conjunto de calidad y se cubren campos desconocidos, duplicados, rangos, aliases y fechas.


## 2026-12-29 — Serialización de backups v3
- En PR: BackupExport construye el payload v3 de forma determinista a partir del idioma, XP, unidades/lecciones completadas, actividad, SRS y fecha proporcionados por App.
- App conserva la descarga JSON y la lectura de IndexedDB; el módulo no obtiene estado global ni realiza operaciones de almacenamiento.
- Se añade una suite de calidad para el contrato, el orden de campos, referencias de datos y ausencia de mutaciones.


## 2026-12-29 — Vista de selección de unidad de emergencia
- En PR: CurrentUnitJumpView también construye las opciones del selector de salto de unidad, además de gestionar la visibilidad del botón de retorno.
- App conserva populateEmergencyUnitSelect como fachada; el módulo preserva selección, placeholder, límite de cinco unidades B2 y bloqueo de A2/B2 según disponibilidad.
- Se mantiene el uso de createElement/appendChild y no se introduce innerHTML.


## 2026-12-29 — Búsqueda de unidades del currículo
- En PR: CourseLevelPolicy incorpora findCourseUnit para resolver una unidad por ID y devolver su nivel y unidad originales.
- App conserva findCourseUnit como fachada; se mantiene el orden de búsqueda y se devuelve la primera coincidencia.
- Se añaden pruebas para coincidencias duplicadas, referencias originales y unidades inexistentes.


## 2026-12-29 — Filtrado del diccionario
- En PR: DictionaryView incorpora filterCards para aplicar el filtro de texto a las tarjetas existentes.
- App conserva filterDict como fachada y obtiene el texto del campo de búsqueda; la vista mantiene la búsqueda insensible a mayúsculas y la restauración de tarjetas con consulta vacía.
- Se añaden pruebas para coincidencias, ausencia de coincidencias, consulta vacía y documento ausente.


## 2026-12-29 — Modelo de tarjetas de recomendación adaptativa
- En PR: AdaptiveRecommendationPolicy incorpora buildCards para crear los tres modelos de tarjeta, su visibilidad, estado vacío, contador de repasos y habilidad más débil.
- App conserva el enrutamiento de acciones (repaso, refuerzo, evaluación, escritura y lección) y delega únicamente la construcción de modelos.
- Se añaden pruebas para prioridad, visibilidad, estado vacío y compatibilidad de las acciones.
