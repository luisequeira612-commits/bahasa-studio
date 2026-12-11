# Continuidad de modularización UX de Guardi

**Actualizado:** 10 de diciembre de 2026  
**Estado:** modularización incremental en curso; microtarea 116 integrada y microtarea 129 (selección asíncrona de niveles) en validación.  
**Alcance:** modularización de `index.html` y mejoras UX. Esta hoja no sustituye las reglas generales de `AGENTS.md`, `SKILL.md` ni el estado curricular.

## Continuidad técnica — 10 de diciembre de 2026

- La PR #1295 integró el contrato `initialLevels` con CI completo en verde. La microtarea 129 prepara el selector para descriptores de niveles aún no cargados: carga mediante `CurriculumLoader.load()`, evita que respuestas antiguas cambien la selección y presenta errores recuperables.
- Esta preparación no equivale todavía a lazy loading efectivo de B1/B2: el currículo indonesio continúa embebido en `index.html` y el registro indonesio solo declara A1/A2. La extracción curricular se mantiene como fase separada para poder verificar integridad antes de retirar el contenido inline.
- No cambiar el contrato de navegación, los motores de aprendizaje, el Service Worker ni la caché de audio en esta microtarea.

## Objetivo

Reducir progresivamente la concentración de markup, lógica de pantallas y overrides CSS en `index.html`, sin reescribir la aplicación ni alterar sus motores. El destino previsto es un `index.html` más pequeño que conserve el shell (head, layout principal, topbar, navegación inferior y carga de módulos), mientras que los componentes de interfaz se separan en archivos dentro de `ui/` y los estilos específicos pasan a CSS externo.

La prioridad es mantener la aplicación ligera, móvil-first, gratuita y funcional offline, también en teléfonos Android de gama media.

## Límites que no deben cruzarse

- No modificar currículos, idiomas, audio, IndexedDB v1, backup JSON v3, motores de aprendizaje ni validaciones curriculares como parte de esta fase.
- No cambiar la disponibilidad ni el contenido de ningún curso.
- No añadir dependencias, frameworks ni backend.
- No reordenar ni refactorizar motores existentes como efecto colateral.
- No editar archivos que estén siendo modificados por PRs activas de otras tareas.
- Cada implementación debe ser pequeña, en rama propia y con PR; antes de tocar archivos compartidos hay que revisar solapamientos y comunicar al dueño los archivos afectados.
- La auditoría y este documento no autorizan por sí solos la extracción de código: cada microtarea de implementación debe quedar delimitada antes de ejecutarse.

## Diagnóstico verificado

1. El problema arquitectónico principal identificado es la concentración de UI: markup, lógica de pantallas y overrides CSS en `index.html`. No es principalmente un problema de arquitectura de datos.
2. `styles.css` ya existe; no se debe crear un segundo sistema de estilos.
3. `service-worker.js` usa una lista explícita `ASSETS` y un `CACHE_NAME`. Todo nuevo recurso local de UI debe añadirse a esa lista y requiere revisar la versión del caché. `AUDIO_CACHE_NAME` es independiente y queda fuera de alcance.
4. La navegación está protegida por contratos existentes: cuatro botones inferiores (Aprender, Repasar, Tutor y Perfil), vistas con clase `.app-view`, y el método `App.switchView`. No alterar estos contratos sin actualizar pruebas y revisar todos sus consumidores.
5. `App.switchView` mezcla activación de vistas, ARIA, sincronización de pills, actualización SRS, render del recorrido y scroll. No moverlo como bloque sin separar responsabilidades y revisar sus llamadas.
6. `syncNavigationPills()` manipula estructura y estilos de los botones inferiores; su comportamiento visual y accesible debe conservarse.
7. La topbar contiene marca Guardi, racha, XP, selector de idioma y selector de nivel. La lógica de cálculo de XP/racha/progreso permanece en `App`; solo la presentación responsive de etiquetas/espaciado es candidata a extracción.
8. `updateStudyDashboard()` actualiza datos de estudio y perfil; no debe trasladarse al módulo visual de topbar. Puede invocar una función de presentación después de actualizar los datos.
9. El tamaño de la marca Guardi previsto por CSS y pruebas es 32×34 px. El estilo inline actual de 22×22 px entra en conflicto; al extraer topbar debe conservarse el tamaño contractual de 32×34 y comprobarse el layout móvil.
10. `App.init()` inicializa base de datos, gestor de idiomas, currículos, audio, ajustes y vistas. La futura extracción debe evitar cambios en el orden de inicialización de motores.
11. El Service Worker se registra desde `index.html`; no se identificó una necesidad de cambiar ese flujo para la primera extracción.
12. La inicialización no tiene actualmente una pantalla global de error/reintento. Ese trabajo pertenece a una fase posterior de shell y no debe mezclarse con la extracción de topbar.
13. El shell actual no tiene un contenedor loading/ready/error independiente. No crearlo durante la primera microtarea de extracción.
14. Hay diez vistas principales bajo `.app-view`; las ventanas de selector y el sheet de unidades tienen dependencias y no deben moverse sin auditoría específica.

## UX priorizada

### P0
- Estado vacío de Repasar.
- Onboarding de primera visita.
- Lista de lecciones dentro del sheet de unidad.
- Reducir la separación vertical del Path móvil aproximadamente un 20–30 %, validando legibilidad.
- Un único CTA primario en Aprender.

### P1/P2, después de P0
- Progreso A1.
- Presentación de títulos bloqueados.
- Introducción breve.
- Perfil en dos capas.
- Ajustes para escritorio.
- Feedback de audio.
- Microcopy de bloqueos.

## Primera extracción candidata: topbar

Propuesta técnica pendiente de implementación:

- Crear `ui/topbar.js` como script clásico con IIFE y API pequeña, por ejemplo `window.GuardiTopbar`.
- Separar únicamente el ajuste responsive de espaciado y las etiquetas compactas/ARIA.
- Mantener dentro de `App` los cálculos y datos de racha, XP, idioma y nivel.
- Inicializar una sola vez; listener de `matchMedia` idempotente y compatible con `addEventListener('change')` y fallback `addListener()`.
- No usar MutationObserver: `App` ya conoce los momentos en que cambian los datos.
- Si `matchMedia` no existe, mostrar las etiquetas completas.
- No añadir lógica de desmontaje mientras la topbar no se sustituya dinámicamente.
- Mantener el tamaño de marca 32×34 px y validar que no invada el selector de nivel en pantallas de 360 px.

Esta propuesta no significa que el archivo ya exista ni que la extracción esté implementada.

## Archivos y contratos que habría que revisar en esa extracción

- `index.html`: cargar el módulo y sustituir las llamadas de presentación por la API del módulo.
- `ui/topbar.js`: nuevo archivo.
- `service-worker.js`: añadir el recurso a `ASSETS` e incrementar `CACHE_NAME`; no tocar `AUDIO_CACHE_NAME`.
- `.github/workflows/regression.yml`: incluir el nuevo archivo en el artefacto de preview si el workflow mantiene una lista explícita.
- `tests/pt-br-curriculum.e2e.test.cjs`: revisar dos referencias hardcoded a la versión actual del caché.
- `tests/preview-artifact.test.cjs` ya detecta scripts locales referenciados por HTML que falten del artefacto; evitar duplicar esa comprobación.
- `tests/service-worker-install.test.cjs` ya valida recursos declarados en `ASSETS`; evitar crear una prueba redundante.
- Mantener las pruebas existentes de topbar, navegación, selector de nivel, XP y layout móvil.

## Coordinación y archivos protegidos

En la consulta de PRs abiertas del 9 dic 2026 se observaron varias ramas curriculares y de audio. En particular:

- En la auditoría inicial, PR #1204 seguía abierta y en draft. **Estado actualizado en la microtarea 60:** fue cerrada sin fusionarse el 9 dic 2026; ya no bloquea por sí misma cambios sobre `index.html` o `service-worker.js`. Aun así, hay que revisar el HEAD actual antes de extraer código.
- PR #1177 y #1166 siguen abiertas y modifican `docs/WORK_STATE.md`.
- PR #1207, #1214, #1222 y #1225 siguen abiertas y modifican `MEMORY.md`.
- Por tanto, esta documentación se prepara en un archivo independiente para no competir con esas ramas. No se deben editar ahora `MEMORY.md` ni `docs/WORK_STATE.md` desde una rama paralela mientras esas PRs sigan activas.

Antes de la implementación, volver a consultar el estado de las PRs y los archivos que cambian. No asumir que la lista anterior sigue vigente indefinidamente.

## Verificación requerida por cada microtarea

1. Revisar el diff exacto y confirmar que solo contiene el cambio previsto.
2. Ejecutar las pruebas específicas de la zona afectada.
3. Ejecutar la regresión/quality suite aplicable.
4. Comprobar carga en móvil y comportamiento offline cuando se afecte HTML, CSS, assets o Service Worker.
5. Confirmar que IndexedDB v1, backup JSON v3, currículos, idiomas y audio no cambiaron.
6. Registrar qué fue probado y qué solo se revisó por lectura; no declarar pruebas que no se ejecutaron.

## Próxima microtarea

**Microtarea 58 — solo lectura:** inspeccionar el diff de PR #1204, especialmente sus cambios en `index.html`, `service-worker.js` y `.github/workflows/regression.yml`, para determinar qué bloques se solapan con la futura extracción de topbar. No fusionar, cerrar ni modificar esa PR. Tras esa inspección, actualizar el plan de archivos protegidos antes de iniciar cualquier implementación.

## Registro de progreso

- Auditoría de modularización: hallazgos técnicos y UX P0/P1/P2 documentados en esta hoja.
- Implementación de módulos UI: no iniciada.
- Extracción de topbar: propuesta, no implementada.
- Cambios de código realizados por esta fase hasta el 9 dic 2026: ninguno.


## Registro de continuidad — microtarea 58 (9 dic 2026)

**Estado:** completada en modo solo lectura. No se modificó ninguna rama curricular ni la PR #1204.

### Revisión de PR #1204 y solapamientos

- PR #1204 sigue abierta y en draft, con base `main`; su alcance es extraordinariamente amplio: 1.139 archivos, 105.468 adiciones y 2.624 eliminaciones en el momento de la consulta.
- Entre los archivos compartidos relevantes para una futura modularización aparecen `index.html`, `service-worker.js`, `.github/workflows/regression.yml`, `tests/service-worker-install.test.cjs`, `docs/WORK_STATE.md` y `MEMORY.md`. No modifica `styles.css` ni crea `ui/topbar.js`.
- El cambio de `index.html` se limita al panel de audio: texto genérico de clips, botón para preparar B2 y actualización de créditos/procedencia. No se observó un cambio de topbar en el diff de esta PR.
- `service-worker.js` agrega el precache de los manifiestos y bloques curriculares de italiano/francés (120 adiciones y 2 eliminaciones); `tests/service-worker-install.test.cjs` agrega una prueba de esos recursos (29 líneas).
- `.github/workflows/regression.yml` cambia el límite/ejecución de quality tests y añade jobs de integridad de audio y calidad italiana/francesa (53 adiciones, 2 eliminaciones).
- `docs/WORK_STATE.md` añade 11 líneas y `MEMORY.md` añade 5 líneas. Ambos siguen siendo archivos compartidos y deben evitarse desde esta rama de documentación.
- El listado completo de la PR contiene 960 archivos bajo `audio/`, 47 bajo `tests/` y 2 bajo `docs/`; además incluye currículos de alemán, italiano y francés, scripts/configuración de audio y otros archivos de runtime. No revisar ni copiar su contenido como parte de esta fase UX.

### Consecuencia para la modularización

- Mantener `index.html` y `service-worker.js` protegidos mientras #1204 siga abierta, salvo que una nueva inspección confirme que la PR ya se integró o que el dueño autorice una coordinación explícita.
- No tocar `.github/workflows/regression.yml` ni `tests/service-worker-install.test.cjs` en paralelo con #1204.
- La futura extracción de topbar deberá coordinarse con la resolución de #1204 y revisar de nuevo el diff contra el HEAD actualizado de `main`; no basta con la inspección de hoy.
- La rama de continuidad conserva un único archivo documental nuevo, `docs/UX_MODULARIZATION_STATE.md`; no modifica `docs/WORK_STATE.md`, `MEMORY.md` ni código.

### Estado de coordinación observado

- Se observaron 18 PR abiertas en el repositorio al 9 dic 2026, incluida #1245 (esta documentación). La lista cambia con el tiempo y debe volver a consultarse antes de cada tarea.
- La PR #1245 contiene un único archivo añadido: `docs/UX_MODULARIZATION_STATE.md`. Sigue en draft y todavía no está integrada en `main`.

### Próxima microtarea

**Microtarea 59 — solo lectura:** consultar de nuevo las 18 PR abiertas y localizar todas las que modifican `index.html`, `styles.css`, `service-worker.js`, `.github/workflows/regression.yml`, `tests/service-worker-install.test.cjs` o los archivos de documentación compartidos. Registrar los solapamientos por PR antes de proponer cualquier extracción. No modificar, cerrar ni fusionar ninguna PR.


## Registro de continuidad — microtarea 59 (9 dic 2026)

**Estado:** completada. Auditoría de los 18 PR abiertos; solo lectura. Se actualizó únicamente este documento en la rama de documentación. No se tocaron código, cursos, audio, workflows, PR ni archivos compartidos.

### Resultado de la auditoría de solapamientos

| PR | Archivos compartidos relevantes | Observación para UX |
|---|---|---|
| #1245 | Solo añade este documento | Rama de continuidad UX; sigue draft. |
| #1225 | `.github/workflows/regression.yml`, `MEMORY.md` | Alemán B2 U28–30; 614 archivos en total; PR apilada sobre #1224. |
| #1224 | `.github/workflows/regression.yml` | Alemán B2 U25–27; apilada sobre `curriculum/german-b2-unit-01-03`. |
| #1222 | `.github/workflows/regression.yml`, `MEMORY.md` | Alemán B1 U40–45; apilada sobre #1221. |
| #1221 | `.github/workflows/regression.yml` | Alemán B1 U37–39; apilada sobre #1220. |
| #1220 | `.github/workflows/regression.yml` | Alemán B1 U34–36; apilada sobre #1219. |
| #1219 | `.github/workflows/regression.yml` | Alemán B1 U31–33; apilada sobre #1218. |
| #1218 | `.github/workflows/regression.yml` | Alemán B1 U28–30; apilada sobre #1217. |
| #1217 | `.github/workflows/regression.yml` | Alemán B1 U25–27; apilada sobre #1214. |
| #1216 | `package.json` | Expansión de alemán A1/A2; apilada sobre la rama de publicación it/fr. |
| #1214 | `.github/workflows/regression.yml`, `MEMORY.md` | Alemán B1/B2 U1–24; 1.586 archivos en total; PR apilada sobre #1213. |
| #1213 | `.github/workflows/regression.yml` | Alemán A2; apilada sobre la rama de publicación it/fr. |
| #1207 | `MEMORY.md` | Correcciones de referencias y opciones de PT-BR. |
| #1206 | Ninguno de los archivos objetivo UX | Publicación it/fr; revisar estado antes de cualquier trabajo futuro relacionado con esos cursos. |
| #1204 | `index.html`, `service-worker.js`, `.github/workflows/regression.yml`, `tests/service-worker-install.test.cjs`, `docs/WORK_STATE.md`, `MEMORY.md` | En el momento de la auditoría inicial: 1.139 archivos. Fue cerrada sin fusionarse el 9 dic 2026; ver microtarea 60. |
| #1200 | Ninguno de los archivos objetivo UX | Expansión de lecciones PT-BR A2–B2. |
| #1177 | `docs/WORK_STATE.md`, `package.json` | Italiano B1 U39–40; PR curricular abierta. |
| #1166 | `docs/WORK_STATE.md`, `package.json` | Italiano B1 U29–30; PR curricular abierta. |

### Hallazgos específicos de archivos UX

- `index.html`: entre los 18 PR abiertos, el único cambio detectado es #1204 (3 adiciones y 2 eliminaciones, limitadas al panel de audio y créditos). No se detectó extracción de topbar ni modularización de pantallas.
- `service-worker.js`: solo #1204 (120 adiciones y 2 eliminaciones), por precarga de italiano/francés.
- `tests/service-worker-install.test.cjs`: solo #1204 (29 líneas añadidas), para verificar esa precarga.
- `styles.css`: no aparece modificado en ninguno de los 18 PR abiertos.
- `.github/workflows/regression.yml`: aparece en #1225, #1224, #1222, #1221, #1220, #1219, #1218, #1217, #1214, #1213 y #1204. No tocar mientras se coordinan esas PR.
- `docs/WORK_STATE.md`: aparece en #1177 y #1166, además de #1204.
- `MEMORY.md`: aparece en #1225, #1222, #1214, #1207 y #1204.
- `package.json`: aparece en #1216, #1177 y #1166.
- No se encontró `ui/topbar.js` en los archivos modificados por los PR abiertos.

### Riesgo de integración y reglas de coordinación

1. **Bloqueo principal:** no editar ni extraer desde `index.html` o `service-worker.js` hasta resolver/coordinar #1204. Si #1204 se actualiza, repetir la auditoría de su diff antes de actuar.
2. **CSS:** aunque `styles.css` no está tocado por los PR abiertos consultados, revisar el HEAD de `main` y el estado de la rama antes de crear o mover estilos; la ausencia de solapamiento hoy no garantiza que siga así.
3. **CI:** evitar `.github/workflows/regression.yml` por la cadena de PR alemanas y #1204.
4. **Documentación compartida:** no editar `docs/WORK_STATE.md` ni `MEMORY.md` desde esta rama. Mantener el contexto UX en `docs/UX_MODULARIZATION_STATE.md`.
5. **PR apiladas:** las PR alemanas #1213–#1225 tienen bases encadenadas. No reordenar, fusionar ni cerrar ninguna; respetar el orden y el trabajo de quien las mantiene.
6. No hacer cherry-pick, rebase, merge, cierre ni actualización de PR ajenas como parte de la auditoría UX.

### Próxima microtarea

**Microtarea 60:** completada; ver el registro actualizado al final del documento. La siguiente microtarea es la 61.


## Registro de continuidad — microtarea 60 (9 dic 2026)

**Estado:** completada en modo solo lectura. No se modificó código de la aplicación ni se intervino en PR ajenas.

### Estado actual verificado

- PR abiertas: **0** en la consulta del 9 dic 2026.
- PR #1245 (este documento): fusionada en `main`; el archivo de continuidad está disponible en la rama principal.
- PR #1204 (`release/italian-french-courses-20261203`): cerrada el 9 dic 2026 **sin fusionarse**. No tiene revisiones ni comentarios de issue/review registrados. Por tanto, ya no es un bloqueo activo para `index.html` ni `service-worker.js`.
- PR #1206: cerrada sin fusionarse; su diff tocaba solo `README.md`, `language-manager.js` y dos pruebas.
- PR #1205: fusionada; habilitó italiano y francés con audio incluido. PR #1208 también está fusionada y corresponde a CI de generación de audio.
- `index.html` en `main`: 1.984.544 caracteres; no contiene una integración de `GuardiTopbar` ni se encontró el módulo `ui/topbar.js` en el archivo.
- `styles.css` y `service-worker.js` existen en `main`. Sus estados actuales deben tratarse como base nueva; la auditoría de PR abiertas anterior ya no describe el estado actual.

### Conclusión

La antigua restricción por #1204 queda retirada porque la PR fue cerrada sin merge. Esto **no autoriza todavía una extracción de código**: antes hay que inspeccionar el HTML y CSS actuales, localizar el bloque topbar y sus dependencias, y verificar cómo se cargan scripts y assets offline. La primera extracción sigue siendo candidata, no una decisión de implementación.

### Próxima microtarea

**Microtarea 61 — solo lectura:** inspeccionar únicamente la topbar actual en `index.html` y los selectores/reglas relevantes de `styles.css`. Identificar límites del markup, dependencias JS, estilos y accesibilidad. No editar código, no cambiar el Service Worker y no tocar motores, currículos ni audio.


## Registro de continuidad — microtarea 61 (9 dic 2026)

**Estado:** completada en modo solo lectura. Se inspeccionaron `index.html` y `styles.css` en `main`; no se modificó código.

### Límites y dependencias de la topbar

- El markup principal está en `index.html`, líneas 124–134: `.app-topbar`, marca Guardi, métricas de racha/XP, selector de idioma y selector de nivel.
- Los controles no son componentes visuales aislados: los botones conservan IDs consumidos por `App` y manejadores inline `App.openStudyLanguageSheet()` y `App.openLearningLevelSheet()`. No cambiar IDs ni contratos de eventos durante una extracción.
- `studyStreakText` y `studyDailyXpText` se actualizan desde `App.updateStudyDashboard()` (aprox. línea 19822); luego `App.applyTopbarChipLabels()` adapta el texto. Los datos y cálculos deben permanecer en `App`.
- `App.updateTopbarChipSpacing()` (aprox. línea 19524) se ejecuta durante `App.init()` (aprox. línea 19386). Ajusta el gap con `matchMedia('(max-width: 380px)')`, registra listener con `addEventListener` o fallback `addListener`, llama a `applyTopbarChipLabels()` y reduce la marca a 22×22 mediante estilos inline.
- `App.applyTopbarChipLabels()` depende de los nodos de racha/XP, `dataset.fullLabel`, `.closest('.topbar-chip')`, y actualiza `title`, `aria-label` y el texto compacto. No duplicar este comportamiento en un módulo nuevo.
- El progreso circular y nivel se calculan en la lógica de renderizado del curso (aprox. líneas 20241–20257), que actualiza `--level-progress`, texto y etiquetas accesibles. La bandera de idioma también se actualiza desde la lógica de idioma/curso. No trasladar esos cálculos a UI.
- El selector de idioma y el selector de nivel abren hojas modales existentes. Su flujo, foco, estado y navegación quedan fuera del alcance de una extracción de topbar puramente visual.

### Hallazgos CSS

- `styles.css` contiene reglas base y responsive de topbar: aprox. líneas 174–176, 229–231 y 947–967; también define su posición sticky en torno a la línea 404.
- `index.html` contiene un bloque grande `<style id="learning-phase-5b-overrides">` inmediatamente después de cargar `styles.css`. Incluye overrides de topbar, selector de nivel, selector de idioma y reglas móviles (aprox. líneas 24–110).
- Por orden de cascada, ese bloque inline posterior puede sobrescribir reglas de `styles.css`. Hay reglas repetidas para `.app-topbar`, `.app-topbar .logo` y `.topbar-metrics`; además existen dos conjuntos de reglas `max-width:380px` dentro del propio bloque inline. No mover reglas a ciegas ni crear otro archivo CSS.
- La marca tiene tamaños en conflicto según la fuente: atributos HTML 32×34, CSS externo 23×23 y ajuste inline de JS 22×22. Debe resolverse con prueba visual y no como parte de una extracción sin cambios de comportamiento.

### Decisión

La topbar **no está lista para extraer completa**. Una extracción segura debe separar primero presentación pura, preservar los IDs y eventos existentes, y mantener en `App` cálculos, renderizado de progreso, selección de idioma/nivel y estado de actividad. Antes de crear `ui/topbar.js`, hace falta una especificación de contratos y una estrategia para consolidar los overrides duplicados, con pruebas de regresión móvil y accesibilidad.

### Próxima microtarea

**Microtarea 62 — solo lectura:** rastrear el orden real de carga de scripts y los contratos de inicialización de `App` para determinar si un módulo clásico independiente podría inicializarse sin cambiar el orden de `App.init()`. No editar código, CSS, Service Worker ni pruebas.


## Registro de continuidad — microtarea 62 (9 dic 2026)

**Estado:** completada en modo solo lectura. Se inspeccionó el orden de scripts y el ciclo de inicialización en `index.html` de `main`. No se modificó código, CSS, Service Worker ni pruebas.

### Orden de carga observado

- Los scripts encontrados en el HTML no declaran `type="module"`, `defer` ni `async`; son scripts clásicos y bloqueantes en el orden del documento.
- En el `head` se carga `gemini-request.js` (línea 119).
- En el `body`, antes del controlador principal, se cargan `language-manager.js`, `progress-namespace.js`, `curriculum-a1.js`, `curriculum-a2.js` y `curriculum-loader.js` (líneas 574–578). Después hay una comprobación inline de los currículos y se cargan `audio-engine.js` y `pronunciation-engine.js` (líneas 579–586).
- El bloque inline principal empieza en la línea 587 y declara `const App = { ... }` en torno a la línea 19317. En ese mismo bloque registra `window.addEventListener('DOMContentLoaded', () => App.init())` (línea 20945).
- Después de registrar ese listener, el documento todavía carga dos bloques inline para traducción emergente y, al final, los scripts clásicos `conversation-engine.js`, `study-history.js`, `study-activity.js`, `offline-audio-manager.js`, `adaptive-learning.js` y `writing-practice.js` (líneas 20960–21390).
- Al ser scripts clásicos sin `async`/ `defer`, el parser ejecuta los scripts externos finales antes de disparar `DOMContentLoaded`. Por ello, el callback registrado para `App.init()` se ejecuta después de que esos scripts se hayan cargado y evaluado correctamente.

### Contrato de acceso a App

- `App` está declarado como `const` en el ámbito léxico global del bloque inline principal. No se encontró una asignación `window.App` ni `globalThis.App`.
- Los manejadores inline del HTML usan `App...` y pueden resolver esa vinculación léxica global. Sin embargo, un archivo JavaScript externo independiente no puede acceder directamente a una variable global léxica declarada con `const` como si fuera una propiedad de `window`.
- Por tanto, añadir `ui/topbar.js` como script clásico no le permitiría invocar directamente `App` ni depender de `window.App` tal como está hoy. Tampoco conviene convertir el controlador principal a módulo ES: cambiaría el contrato de los manejadores inline y requeriría una migración mayor.
- No se debe exponer toda la aplicación globalmente solo para extraer la topbar. Si una futura extracción necesita comunicación con el controlador, deberá definirse una API pequeña y explícita (por ejemplo, un objeto de interfaz dedicado en `window`) y conservar los IDs/eventos actuales. Esa decisión requiere una microtarea de diseño y pruebas antes de tocar código.
- La posición de carga de un futuro módulo visual debe decidirse junto con su contrato: cargarlo después del controlador no le da acceso a `const App`; cargarlo antes tampoco. Su inicialización debe evitar duplicar el ciclo de vida que hoy gestiona `App.init()`.

### Decisión

La carga actual es secuencial y el inicio de `App.init()` ocurre en `DOMContentLoaded`, después de evaluar los scripts posteriores del documento. El principal obstáculo para un módulo externo no es el orden de carga, sino que `App` no está expuesto como propiedad de `window`. Mantener intacto el orden actual es obligatorio para esta fase. No crear todavía `ui/topbar.js` ni modificar `App`.

### Próxima microtarea

**Microtarea 63 — solo lectura:** construir un mapa mínimo de ciclo de vida y contratos para una futura extracción visual de topbar: qué elementos puede renderizar un módulo sin conocer `App`, qué acciones deben seguir siendo delegadas al controlador y qué API explícita mínima haría falta. No editar código ni CSS.


## Registro de continuidad — microtarea 63 (9 dic 2026)

**Estado:** completada en modo solo lectura. Se revisaron el markup de la topbar y los puntos concretos donde `App.init()`, el dashboard y el renderizado del curso actualizan sus elementos. No se modificó código ni CSS.

### Mapa de responsabilidades

| Elemento / comportamiento | Responsabilidad que debe conservarse |
| --- | --- |
| Marca Guardi y estructura visual de topbar | HTML/CSS; candidata a extracción visual cuando se resuelva la cascada |
| Texto de racha y XP | `App.updateStudyDashboard()` calcula los valores y conserva el estado; un módulo UI podría limitarse a presentarlos |
| Etiquetas compactas para pantallas de hasta 380 px | Presentación; hoy está en `App.applyTopbarChipLabels()` y puede trasladarse solo si se preservan `dataset.fullLabel`, `title` y `aria-label` |
| Ajuste responsive del espacio entre chips y tamaño de marca | Presentación; hoy está en `App.updateTopbarChipSpacing()`, con listener de media query |
| Bandera e idioma activo | `LanguageManager` y `App` resuelven el idioma; la UI solo muestra la bandera y etiquetas ya resueltas |
| Nivel, unidades completadas y porcentaje | `App.renderCourseRoute()` calcula el progreso; la UI solo refleja porcentaje, nivel y atributos accesibles |
| Abrir selector de idioma | Debe seguir delegado a `App.openStudyLanguageSheet()` y conservar `studyLanguageTrigger`, `aria-haspopup` y `aria-controls` |
| Abrir selector de nivel | Debe seguir delegado a `App.openLearningLevelSheet()` y conservar `learningLevelTrigger`, `aria-haspopup` y `aria-controls` |

### Ciclo de vida que no debe alterarse

1. El HTML declara los nodos de la topbar antes del controlador principal.
2. `App.init()` espera la base de datos y la inicialización del idioma, resuelve el currículo y carga el estado de actividad.
3. En el tramo final de inicialización, llama a `updateUI()`, `syncNavigationPills()`, `updateTopbarChipSpacing()` y `renderCourseRoute()`, en ese orden actual.
4. `updateStudyDashboard()` puede actualizar racha/XP posteriormente y vuelve a aplicar las etiquetas compactas.
5. `renderCourseRoute()` actualiza la bandera, el nivel, el porcentaje y los atributos accesibles cada vez que se representa la ruta.

No cambiar este orden ni hacer que un módulo visual inicialice la base de datos, consulte currículos o calcule progreso.

### API mínima propuesta para evaluar (no implementada)

Si se decide extraer la presentación, una interfaz pequeña podría exponerse como `window.GuardiTopbar`, desde un script clásico cargado antes de que se dispare `DOMContentLoaded`. La API candidata sería:

- `init()`: conectar el comportamiento responsive una sola vez y preparar la presentación compacta.
- `updateActivity({ streakLabel, xpLabel })`: recibir texto ya calculado por `App` y actualizar los nodos de racha/XP, preservando etiquetas completas y accesibilidad.
- `updateCourse({ flag, level, percent, completed, total, languageName })`: recibir datos ya calculados por `App` y actualizar únicamente la representación visual y sus atributos accesibles.
  
Los métodos que abren los selectores **no** deben migrarse a este módulo. Los botones pueden conservar sus manejadores inline actuales mientras no se acuerde explícitamente otra estrategia. Tampoco se debe exponer `App` entero en `window`; el controlador llamaría a la API UI cuando corresponda. Antes de implementar, habrá que comprobar que no se dupliquen los listeners responsive y que las llamadas funcionen aunque algún nodo opcional no exista.

Esta propuesta es un contrato de diseño preliminar, no una instrucción para implementarlo literalmente. Debe validarse contra todas las llamadas actuales, el CSS efectivo y pruebas de accesibilidad/responsive.

### Decisión de alcance

La futura extracción debe ser incremental: primero aislar la presentación responsive y las funciones de formato de etiquetas, sin cambiar el markup ni los eventos de los botones. La actualización de progreso puede evaluarse como segundo paso separado, porque hoy forma parte de `renderCourseRoute()` y depende de datos del currículo. No extraer cálculos, persistencia, selección de idioma/nivel, ni flujos de hojas modales.

### Próxima microtarea

**Microtarea 64 — solo lectura:** rastrear todas las referencias a `updateTopbarChipSpacing()`, `applyTopbarChipLabels()` y los IDs de topbar para confirmar si existen consumidores adicionales fuera de los puntos ya revisados. No editar código ni CSS.


## Registro de continuidad — microtarea 64 (9 dic 2026)

**Estado:** completada en modo solo lectura. Se buscaron referencias a los métodos de topbar y a sus IDs en `index.html`, otros archivos fuente y pruebas del repositorio. No se modificó código ni CSS.

### Referencias de producción confirmadas

- `updateTopbarChipSpacing()`: solo aparece en su definición y en una llamada dentro de `App.init()`.
- `applyTopbarChipLabels()`: aparece en su definición, en el callback responsive de `updateTopbarChipSpacing()` y en `App.updateStudyDashboard()`.
- `studyStreakText` y `studyDailyXpText`: se declaran en el markup y se consultan en las funciones de formato y dashboard; no se identificaron consumidores adicionales de producción.
- `studyLanguageTrigger`: además del controlador principal, tiene un consumidor externo en `audio-engine.js` (`localizeCourseLabels()`), que actualiza su `aria-label`. Este es un contrato adicional que una extracción debe preservar.
- `studyLanguageFlag`: se actualiza desde `App.renderStudyLanguageSelector()` y `App.renderCourseRoute()`.
- `learningLevelTrigger` y los nodos `levelProgressRing`, `levelProgressPercent` y `levelProgressLevel`: su actualización de producción se concentra en `App.renderCourseRoute()`, además de la apertura del selector de nivel.
- No se encontró una segunda implementación de `updateTopbarChipSpacing()` ni de `applyTopbarChipLabels()` en otros archivos fuente.

### Contratos de pruebas detectados

Las pruebas existentes dependen directamente del markup y de los IDs; por tanto, no son selectores internos prescindibles:

- `tests/learning-screen-phase-4.test.mjs`: comprueba atributos accesibles y el cálculo/representación del progreso.
- `tests/learning-screen-phase-4.e2e.test.cjs`: comprueba visibilidad, etiqueta accesible, bandera, apertura de selector y persistencia del idioma mostrado.
- `tests/learning-screen-phase-5b.e2e.test.cjs`: comprueba dimensiones, texto de racha/XP, nivel, foco tras cerrar el selector y presentación responsive.
- `tests/ui-redesign-phase-1.test.cjs`: comprueba existencia de los nodos y contratos ARIA.
- `tests/xp-rewards.test.cjs` y `tests/browser-e2e.test.cjs`: comprueban texto XP, racha y atributos del progreso.
- `tests/language-manager.test.cjs`: comprueba la ubicación del selector, sus relaciones ARIA y la actualización del progreso.

### Implicación para la extracción

La API candidata `window.GuardiTopbar` debe coordinarse también con `audio-engine.js`: no puede asumir que es el único escritor de `aria-label` en el botón de idioma. La extracción no debe cambiar IDs, mover el selector de vista, eliminar nodos ni modificar la semántica de foco/accesibilidad sin actualizar y ejecutar las pruebas pertinentes.

No se ejecutaron pruebas en esta microtarea; solo se inspeccionaron sus contratos en el código fuente.

### Decisión

La extracción de presentación responsive sigue siendo la candidata de menor riesgo, pero aún no debe implementarse. Antes se necesita definir qué función será la única responsable de cada atributo accesible, especialmente el `aria-label` de `studyLanguageTrigger`, y cómo convivirá con `AudioEngine.localizeCourseLabels()`.

### Próxima microtarea

**Microtarea 65 — solo lectura:** inspeccionar el flujo de cambio de idioma y el ciclo de vida de `AudioEngine.localizeCourseLabels()` para documentar cuándo escribe el `aria-label` del selector y establecer una regla de propiedad sin modificar comportamiento.


## Registro de continuidad — microtarea 65 (9 dic 2026)

**Estado:** completada en modo solo lectura. Se inspeccionó el ciclo de vida de `AudioEngine.localizeCourseLabels()`, su observador y el flujo de selección/cambio de idioma. No se modificó código, CSS ni pruebas.

### Secuencia confirmada

1. Durante `App.init()`, después de resolver el idioma activo, cargar sus currículos y llamar a `renderStudyLanguageSelector()`, se ejecuta `AudioEngine.init()`.
2. `AudioEngine.init()` llama inmediatamente a `observeCourseLabels()`.
3. `observeCourseLabels()` ejecuta primero `localizeCourseLabels()` y después instala un `MutationObserver` sobre `#exerciseArea` (childList, subtree y characterData).
4. Cada localización actualiza el texto de ayuda contextual del área de ejercicios y también escribe el `aria-label` de `#studyLanguageTrigger`.
5. `App.renderStudyLanguageSelector()` ya escribe ese mismo `aria-label` y actualiza la bandera. Por tanto, existen dos escritores de producción para un único atributo.
6. Al cambiar idioma, `App.setStudyLanguage(code)` llama a `LanguageManager.setActiveLanguage(code)` y recarga la página. La siguiente inicialización vuelve a resolver el idioma y ejecuta ambos localizadores para el idioma nuevo.
7. Si el cambio falla antes de recargar, App vuelve a renderizar el selector y la hoja; AudioEngine no es el responsable de ese flujo.

### Propiedad recomendada del contrato

- **Topbar y controles accesibles:** propiedad de App/controlador de idioma (y, tras la futura extracción, de una única API de presentación invocada por App). Esto incluye el `aria-label` de `studyLanguageTrigger`, bandera, nivel y progreso.
- **AudioEngine:** propiedad exclusiva de las etiquetas de ayuda dentro de `#exerciseArea` y su observación de cambios de contenido. No debería escribir atributos de los controles de topbar.
- La escritura del `aria-label` desde AudioEngine es redundante: produce el mismo texto que `App.renderStudyLanguageSelector()`, pero el MutationObserver puede repetirla cuando cambia el contenido del área de ejercicios. Conviene eliminar esa responsabilidad solo en una microtarea de implementación separada, con pruebas.
- La futura API `GuardiTopbar` no debe ser llamada desde el observador del área de ejercicios. App debe pasarle los datos del idioma ya resueltos.

### Límites y verificaciones pendientes

- La selección de idioma actual provoca recarga completa; no hay evidencia en el flujo inspeccionado de una actualización SPA en caliente.
- Los tests de `audio-engine.test.cjs` verifican actualmente el `aria-label` escrito por AudioEngine. Si se traslada la propiedad a App, habrá que ajustar esa prueba y añadir/verificar una prueba de integración que garantice el nombre accesible del botón después de inicializar la app.
- No se ejecutaron pruebas en esta microtarea; fue inspección estática de código y contratos.

### Decisión

La regla de propiedad queda definida: **App/GuardiTopbar será el único escritor del `aria-label` de `studyLanguageTrigger`; AudioEngine solo localizará el texto de ayuda del área de ejercicios.** No aplicar todavía el cambio hasta preparar una microtarea pequeña que incluya actualización de pruebas y revisión de posibles escritores adicionales.

### Próxima microtarea

**Microtarea 66 — solo lectura:** inspeccionar las pruebas de AudioEngine y de integración del selector para concretar el cambio mínimo de contrato y los casos de regresión que deben cubrirse antes de separar la responsabilidad del `aria-label`. No editar código ni ejecutar cambios.


## Registro de continuidad — microtarea 66 (9 dic 2026)

**Estado:** completada en modo solo lectura. Se inspeccionaron pruebas unitarias de AudioEngine y pruebas de integración del selector. No se modificó código ni se ejecutaron pruebas.

### Contratos de pruebas actuales

- `tests/audio-engine.test.cjs`: el helper `createEngine()` simula `#studyLanguageTrigger`; la prueba de localización comprueba tanto el texto de ayuda de `#exerciseArea` como el `aria-label` del selector. Esa segunda aserción acopla una prueba unitaria de audio a la topbar.
- `tests/learning-screen-phase-4.e2e.test.cjs`: comprueba que el selector está visible, que el nombre accesible contiene el idioma activo y que la bandera coincide. Es el punto de integración adecuado para verificar que App sigue proporcionando el nombre accesible tras inicializarse.
- `tests/learning-screen-phase-4.test.mjs`: protege el contrato inicial del markup y el progreso accesible del nivel.
- `tests/language-manager.test.cjs`: protege ubicación, estructura y relaciones ARIA del selector y hoja modal.
- `tests/browser-e2e.test.cjs`: invoca `AudioEngine.init()` para comprobar reproducción, pero no necesita validar el nombre accesible del selector.

### Detalle importante: App tiene más de un escritor interno

La inspección del código principal encontró dos métodos de App que actualizan el atributo:
- `renderStudyLanguageSelector()`: establece el nombre accesible con el idioma activo.
- `renderCourseRoute()`: establece un nombre más completo que también incluye nivel y porcentaje de progreso.

Por tanto, la regla correcta no es que un único método de App escriba siempre el atributo, sino que **App conserva la propiedad exclusiva del atributo**. No simplificar el texto extendido de progreso ni sobrescribirlo desde un módulo visual sin decidir primero cuál es el contrato deseado.

### Cambio mínimo recomendado para una futura microtarea de implementación

1. En `audio-engine.js`, quitar únicamente la búsqueda de `studyLanguageTrigger` y la escritura de su `aria-label` dentro de `localizeCourseLabels()`. Mantener intacta la localización del texto dentro de `exerciseArea` y el `MutationObserver`.
2. En `tests/audio-engine.test.cjs`, eliminar la dependencia del mock de topbar y las dos aserciones de `aria-label`; conservar las comprobaciones del texto contextual para Portugués e Indonesio.
3. Mantener como prueba de integración el E2E que verifica el idioma accesible activo y la bandera. Comprobar también el nombre extendido del botón de nivel, sin cambiar el contrato si ya está cubierto por pruebas existentes.
4. Ejecutar al menos las pruebas unitarias de AudioEngine y los tests de selector/idioma afectados; después ejecutar el conjunto de pruebas relevante antes de fusionar.

### Riesgos y límites

- El E2E de fase 4 espera que el nombre accesible contenga el idioma activo; App debe seguir actualizándolo durante inicialización.
- El texto final de `aria-label` puede ser el extendido de `renderCourseRoute()`, no solo «Cambiar idioma de estudio. [idioma] actual». Evitar pruebas frágiles de igualdad exacta donde el contrato solo exige incluir el idioma y el progreso.
- No se ha verificado en ejecución el comportamiento propuesto; esta microtarea solo identifica el cambio y sus pruebas.

### Próxima microtarea

**Microtarea 67 — solo lectura:** revisar el bloque completo de actualización ARIA en `renderCourseRoute()` y las pruebas existentes del nivel para especificar qué atributos deben seguir siendo propiedad de App y cuáles puede recibir la futura API visual. No tocar código.


## Registro de continuidad — microtarea 67 (9 dic 2026)

**Estado:** completada en modo solo lectura. Se inspeccionó el bloque completo de progreso de nivel en `App.renderCourseRoute()` y sus pruebas existentes. No se modificó código ni se ejecutaron pruebas.

### Contratos ARIA y presentación confirmados

En `renderCourseRoute()`, App calcula `levelTotal`, `levelCompleted` y `levelPercent` a partir de las unidades visibles y su estado de finalización. A continuación actualiza:

- `#levelProgressRing`: propiedad CSS `--level-progress` y `aria-label` descriptivo con nivel, unidades completadas, total y porcentaje.
- `#levelProgressPercent`: texto visible del porcentaje.
- `#levelProgressLevel`: identificador del nivel visible.
- `#learningLevelTrigger`: nombre accesible del botón con nivel seleccionado y progreso de unidades.
- `#studyLanguageTrigger`: nombre accesible con idioma activo, nivel y porcentaje.

El markup inicial del anillo incluye `role="img"` y `aria-hidden="true"`; el botón exterior `#learningLevelTrigger` conserva el nombre accesible completo y las relaciones de diálogo. No cambiar esta semántica como parte de una extracción visual.

### Pruebas existentes y huecos

- `tests/learning-screen-phase-4.test.mjs` verifica que el anillo se deriva de unidades completadas, se actualiza la propiedad CSS y no persiste progreso desde el renderizado.
- `tests/learning-screen-phase-4.e2e.test.cjs` verifica que el botón de nivel tiene un nombre accesible que contiene «A1 seleccionado», y que la hoja de idioma y el chip de nivel reflejan el mismo porcentaje.
- `tests/language-manager.test.cjs` verifica que el porcentaje del chip se actualiza desde el nivel activo y la estructura accesible de la hoja de idioma.
- No se encontró una aserción E2E explícita del `aria-label` de `#levelProgressRing`, ni del texto completo de `#learningLevelTrigger` con unidades y porcentaje. Son posibles refuerzos futuros, no requisitos para extraer el CSS.

### Propiedad recomendada para modularizar

- **App conserva la autoridad semántica y de datos:** calcula nivel, unidades completadas, total y porcentaje; decide el texto accesible de los botones y el anillo.
- **GuardiTopbar (futuro módulo de presentación) puede aplicar valores ya calculados:** actualizar la variable CSS de progreso y los textos visibles de porcentaje/nivel, además de estilos responsive.
- El módulo visual no debe consultar IndexedDB, calcular progreso, cambiar nivel, persistir datos ni escribir nombres accesibles basados en cálculos propios.
- Para evitar escritores duplicados, App debe seguir siendo responsable de `aria-label` de ambos botones y del anillo; si se delega la escritura DOM de estos atributos a una API, App deberá pasarle los textos accesibles ya construidos y documentar explícitamente esa transferencia. No debe existir doble propiedad.

### Decisión

La futura extracción se limita a presentación responsive y aplicación de valores ya calculados. Los atributos ARIA y el contenido semántico permanecen bajo autoridad de App. Mantener intactos IDs, roles, `aria-hidden`, `aria-haspopup`, `aria-controls` y los contratos de diálogo.

### Próxima microtarea

**Microtarea 68 — solo lectura:** revisar los selectores CSS de anillo, botón de nivel y métricas responsive, identificar reglas duplicadas/sobrescritas entre `styles.css` y los overrides inline, y delimitar un primer bloque CSS extraíble sin alterar la cascada. No editar estilos.


## Registro de continuidad — microtarea 68 (9 dic 2026)

**Estado:** completada en modo solo lectura. Se compararon los selectores topbar en `styles.css` y el bloque inline `<style id="learning-phase-5b-overrides">` de `index.html`. No se modificaron estilos ni se ejecutaron pruebas.

### Hallazgos de cascada

1. **Primera capa en `styles.css` (Fase 1):** define `.app-topbar` (min-height 58px, padding 8px 14px, gap 10px), `.app-topbar .logo`, `.topbar-metrics` (gap 9px), racha/XP y un `.daily-goal-ring` de 36px. El breakpoint `max-width:360px` cambia padding, tipografía y tamaño del anillo diario.
2. **Segunda capa en `styles.css`:** redefine parcialmente `.app-topbar`, logo y métricas; añade `.topbar-chip`, `.level-progress-wrap`, `.level-progress-ring`, su interior y `.level-progress-level`. El breakpoint `max-width:380px` reduce gaps, tipografía, chips y anillo de nivel.
3. **Capa posterior inline en `index.html`:** `learning-phase-5b-overrides` vuelve a definir color/fondo de topbar, geometría y colores del botón de nivel, anillo y texto interior. También contiene varias reglas `max-width:380px` que vuelven a cambiar padding, gap, tamaños, flexibilidad, truncado y distribución de métricas.
4. El bloque inline no es exclusivamente de topbar: también contiene reglas de otras partes del camino de aprendizaje, hojas y controles. No debe moverse completo como una unidad.
5. Hay valores que se pisan de forma material: el anillo de nivel pasa de 36px en `styles.css` a 28px inline; su interior pasa de 27px a 21px. En móvil, las reglas de `max-width:380px` de ambas capas y las reglas inline posteriores vuelven a modificar tamaños y espacios. La cascada final depende del orden y especificidad, no solo del primer valor declarado.
6. La regla de `max-width:360px` de Fase 1 afecta también `.app-topbar` y `.topbar-metrics`; luego hay reglas `max-width:380px` en la capa de topbar y en el bloque inline. No consolidar breakpoints sin comparar visualmente 360px, 380px y anchos superiores.

### Delimitación del primer bloque extraíble

**No está listo para extraerse directamente.** El candidato más pequeño y coherente para una futura extracción es el conjunto de reglas de presentación de topbar de la segunda capa de `styles.css`:
- `.brand-mark`
- `.app-topbar` y `.app-topbar .logo`
- `.topbar-metrics`, `.topbar-chip` y su icono
- `.level-progress-wrap`, `.level-progress-ring`, interior y etiqueta
- su media query `max-width:380px`

Pero primero hay que resolver explícitamente las anulaciones del bloque inline para esos mismos selectores y determinar qué reglas antiguas de Fase 1 siguen siendo necesarias. No mover el bloque inline completo ni borrar reglas aparentemente duplicadas sin una matriz de valores finales por ancho.

### Decisión y límites

- La topbar tiene al menos tres capas de estilo activas; la segunda y la inline se solapan de forma directa.
- No cambiar ahora CSS, HTML, orden de carga, breakpoints, colores ni dimensiones.
- Antes de extraer, elaborar una matriz de cascada para 360px, 380px y escritorio, y revisar el markup real de los botones para no confundir `.level-progress-wrap` con `.level-progress-trigger` ni el anillo diario con el anillo del nivel.
- Mantener el CSS en `styles.css`; no crear una hoja nueva ni añadir dependencias.

### Próxima microtarea

**Microtarea 69 — solo lectura:** inspeccionar el markup exacto de topbar y contrastarlo con las reglas inline y externas para elaborar la matriz de cascada (360px, 380px y escritorio). Identificar reglas activas, anuladas y reglas de otros componentes que comparten el bloque inline. No editar archivos.


## Registro de continuidad — microtarea 69 (9 dic 2026)

**Estado:** completada en modo solo lectura. Se contrastó el markup real de `<header class="app-topbar">` con las reglas externas e inline. No se modificó código ni CSS; no se ejecutaron pruebas.

### Markup y contratos confirmados

Orden real dentro de `.app-topbar`:
1. Marca: `.logo`, imagen `.brand-mark` (atributos HTML width 32 y height 34) y texto Guardi.
2. Contenedor `.topbar-metrics`, con `aria-label="Tu actividad y progreso"`.
3. Chip de racha `.topbar-chip.topbar-streak`, icono SVG decorativo y `#studyStreakText`.
4. Chip XP `.topbar-chip.topbar-xp`, icono SVG decorativo y `#studyDailyXpText`.
5. Botón idioma `#studyLanguageTrigger.topbar-language-trigger`, con `aria-haspopup="dialog"`, `aria-controls` y bandera decorativa.
6. Botón nivel `#learningLevelTrigger.level-progress-wrap.level-progress-trigger`, con `aria-haspopup="dialog"`, `aria-controls`, anillo `#levelProgressRing`, porcentaje `#levelProgressPercent`, nivel `#levelProgressLevel` y chevron decorativo.

Esto confirma que `.level-progress-wrap` y `.level-progress-trigger` son el mismo botón; el anillo diario `.daily-goal-ring` de reglas antiguas no aparece en este markup de topbar. No eliminar estilos históricos sin revisar otras pantallas/markup.

### Matriz de cascada (orden de origen y overrides identificados)

| Elemento | Escritorio (>380px) | 380px | 360px |
|---|---|---|---|
| `.app-topbar` | Fase 1: padding 8px 14px, gap 10px; segunda capa mantiene min-height 58px; inline fija fondo blanco | Inline: padding horizontal 14px y gap 6px | Igual que 380px; la regla externa max-width 360px fija padding horizontal 9px, pero inline posterior con max-width 380px lo vuelve a 14px |
| `.app-topbar .logo` | Fase 1 font-size 1rem; segunda capa gap 6px; inline solo color | Inline font-size .9rem, gap 4px y texto truncable | Inline conserva .9rem/gap 4px; max-width 360px externo fija .86rem/gap 4px, pero inline posterior prevalece en font-size |
| `.topbar-metrics` | Segunda capa gap 6px; inline no cambia gap fuera de móvil | Inline gap 4px !important, flex y min-width 0 | Igual que 380px; max-width 360px externo gap 5px y font-size .68rem, pero gap inline !important prevalece |
| `.topbar-chip` | Segunda capa: min-height 34px, padding 5px 7px, font-size .72rem | Inline fija min-width 0, gap 3px, font-size .72rem | Igual; reglas max-width 360px externas no redefinen el chip |
| `.level-progress-trigger` | Inline: min-width 78px, height/min-height 44px, borde, padding, fondo y distribución | Inline: min-width 78px, padding inline 6px y gap 4px | Más adelante, inline max-width 360px reduce min-width a 70px, padding 4px y gap 3px |
| `.level-progress-ring` / interior | Segunda capa CSS 36px/27px; inline posterior 28px/21px | Igual, no hay reducción adicional de anillo en regla inline max-width 380px | Igual, salvo que no se identificó regla posterior específica de anillo a 360px |
| `.level-progress-level` | Segunda capa min-width 18px; inline agrega flex/color/peso | Igual | Igual |

*La matriz refleja las declaraciones encontradas y su orden; no sustituye una inspección computada en navegador. Algunas propiedades no están redefinidas en todas las capas.*

### Otras reglas dentro del bloque inline

El bloque `learning-phase-5b-overrides` contiene reglas de camino de aprendizaje, recomendación adaptativa, nodos, barras de progreso, hojas, botones y navegación inferior. No es un archivo de topbar ni se puede extraer íntegramente. Sus reglas responsive max-width 380px y max-width 360px incluyen estilos de otros componentes además de topbar.

### Conclusiones para la extracción

- La topbar real no utiliza `.daily-goal-ring`; ese selector es legado o pertenece a otra vista. No incluirlo en el primer módulo sin comprobar sus otros usos.
- El primer candidato sigue siendo el bloque específico de topbar de `styles.css`, pero sus valores de anillo y responsive se encuentran anulados o modificados por reglas inline.
- El bloque inline tiene reglas de topbar dispersas (base, max-width 380px y max-width 360px); no se pueden retirar solo por mover las reglas externas.
- Mantener todos los IDs, handlers inline, roles, atributos ARIA y el orden del markup. No tocar el SVG ni cambiar dimensiones del logo en esta fase.
- Para extraer de forma segura, primero se deberá acordar un único conjunto final de valores para escritorio, 380px y 360px y luego consolidar la cascada con pruebas visuales en navegador. La lectura de archivos no permite confirmar estilos computados reales.

### Próxima microtarea

**Microtarea 70 — solo lectura:** localizar todas las apariciones de los selectores de topbar en `index.html` y `styles.css`, incluyendo reglas posteriores y estilos dinámicos JS, y comprobar si los estilos de marca, chips, idioma y nivel se reutilizan fuera del header. Determinar dependencias antes de extraer. No editar código.


## Registro de continuidad — microtarea 70 (9 dic 2026)

**Estado:** completada en modo solo lectura. Se rastrearon las clases/IDs de topbar en el HTML, CSS y JavaScript inline. No se modificó código ni se ejecutaron pruebas.

### Reutilización y alcance de selectores

- `.app-topbar`: aparece en el único header principal; sus reglas de `styles.css` son específicas de esa barra, aunque también hay una regla de posición sticky y overrides inline.
- `.brand-mark`: el markup del header usa una sola imagen de marca. Hay dos bloques de reglas en `styles.css`: uno de tamaño 23×23 y otro posterior de 32×34 con `object-fit`. Además, `App.updateTopbarChipSpacing()` cambia dinámicamente el tamaño a 22×22. No se identificó uso del selector en otros componentes.
- `.topbar-metrics`, `.topbar-chip`, `.topbar-streak`, `.topbar-xp`: corresponden a los dos chips de actividad dentro del header. No se identificó markup de reutilización fuera de él.
- `.topbar-language-trigger`: solo se usa en el botón de idioma de la barra; sus reglas están en el bloque inline de `index.html`, no en `styles.css`.
- `.level-progress-trigger`, `.level-progress-wrap`, `.level-progress-ring`, `.level-progress-ring-inner`, `.level-progress-level` y `.level-progress-chevron`: el markup los usa dentro del botón de nivel. No se identificó otro componente que reutilice esas clases.
- `.daily-goal-ring` y su interior aparecen en reglas CSS históricas, pero no en el markup actual de topbar; no incluirlos en el futuro módulo sin rastrear por separado sus posibles usos en otras vistas.

### Dependencias JavaScript confirmadas

Los IDs del header tienen usos funcionales, no solo visuales:

- `studyStreakText` y `studyDailyXpText`: `App.applyTopbarChipLabels()` guarda/usa `dataset.fullLabel`, actualiza etiquetas compactas, `title` y `aria-label`. `App.updateStudyDashboard()` escribe los valores de racha y XP. Hay otras vistas que leen el XP para mostrar estadísticas; no extraer ni renombrar estos IDs.
- `studyLanguageTrigger` y `studyLanguageFlag`: `App.renderStudyLanguageSelector()` actualiza bandera y nombre accesible; el botón abre la hoja y es usado para devolver el foco. `renderCourseRoute()` también actualiza su `aria-label`.
- `learningLevelTrigger`: abre la hoja de nivel, sirve como destino de retorno de foco y recibe el nombre accesible construido por `renderCourseRoute()`.
- `levelProgressRing`, `levelProgressPercent`, `levelProgressLevel`: `renderCourseRoute()` actualiza la variable CSS, el porcentaje y el nivel desde progreso calculado.
- `updateTopbarChipSpacing()`: instala el comportamiento responsive, llama a la lógica de etiquetas compactas y modifica tamaño de la marca. La extracción visual no debe duplicar listeners ni mover cálculos.
- AudioEngine ya se identificó en la microtarea 65 como escritor histórico del aria-label del selector de idioma; la decisión documentada es que App mantenga propiedad exclusiva del atributo.

### Riesgos y decisión

1. Aunque las clases visuales parecen exclusivas del header, los IDs y los métodos JS participan en navegación, accesibilidad, retorno de foco, estadísticas y progreso.
2. La marca tiene tres tamaños potenciales entre HTML/CSS/JS (32×34, 23×23 y 22×22). No normalizarla sin prueba visual y revisión del comportamiento responsive.
3. El módulo futuro puede encapsular solo estilos y presentación, pero no debe sustituir ni duplicar `App.updateTopbarChipSpacing()`, `applyTopbarChipLabels()`, `renderStudyLanguageSelector()` ni `renderCourseRoute()` en esta primera fase.
4. No se encontró reutilización visual externa suficiente para bloquear una extracción de CSS; sí existen dependencias funcionales fuertes que obligan a preservar markup, IDs, handlers, ARIA y propiedad App.
5. No crear todavía `ui/topbar.js`; falta definir la estrategia de coexistencia entre estilos externos/inline y el controlador responsive actual.

### Próxima microtarea

**Microtarea 71 — solo lectura:** inspeccionar `App.updateTopbarChipSpacing()` y `App.applyTopbarChipLabels()` completas, con sus listeners y dependencias, para separar qué es formato/presentación de lo que es estado/accesibilidad. Proponer el contrato mínimo de una futura API sin implementarla. No editar código.


## Registro de continuidad — microtarea 71 (9 dic 2026)

**Estado:** completada en modo solo lectura. Se inspeccionaron completas `App.updateTopbarChipSpacing()` y `App.applyTopbarChipLabels()`, sus llamadas y las escrituras de etiquetas. Sin cambios de código ni ejecución de pruebas.

### Comportamiento actual

- `updateTopbarChipSpacing()` se invoca una sola vez desde `App.init()`. Busca `.topbar-metrics`; si no existe, sale. Crea un `MediaQueryList` para 380 px, aplica gap 4 px en compacto y 8 px fuera de compacto, llama a `applyTopbarChipLabels()` y registra listener `change` (con fallback antiguo `addListener`). También fuerza la marca a 22×22 px.
- No hay limpieza del listener, pero la llamada actual es única durante el init normal. No debe convertirse en una inicialización repetida sin prevenir listeners duplicados.
- `applyTopbarChipLabels()` lee el estado de media query y los nodos de racha/XP. Conserva el texto completo en `dataset.fullLabel`, escribe `title` y `aria-label` en el chip padre y muestra una versión compacta:
  - Racha: elimina el sufijo «día/días».
  - XP: elimina el prefijo «Meta:».
- La operación es idempotente mientras `dataset.fullLabel` sea la fuente completa: no recorta repetidamente el texto compacto.
- `App.updateStudyDashboard()` actualiza la racha y escribe `dataset.fullLabel`; también actualiza XP y su etiqueta completa, y después llama a `applyTopbarChipLabels()`.
- `updateTopbarChipSpacing()` y `applyTopbarChipLabels()` no son llamadas desde otros módulos. El primer método solo se llama en init; el segundo se llama desde el listener responsive y desde la actualización del dashboard.

### Separación de responsabilidades

**Debe permanecer en App:**
- Cálculo de racha, XP y meta.
- Producción de las etiquetas completas y su idioma.
- Momento en que los datos de actividad cambian.
- Propiedad semántica de los nombres accesibles, si se decide conservar los prefijos actuales.

**Puede pasar a una capa de presentación:**
- Leer el breakpoint 380 px y reaccionar a cambios.
- Ajustar el gap visual de métricas.
- Mostrar etiqueta compacta frente a etiqueta completa.
- Aplicar el tamaño responsive de la marca, aunque el valor 22×22 requiere resolver antes el conflicto con tamaños CSS/HTML.
- Mantener el texto completo en tooltip/nombre accesible, sin cambiar sus contratos.

### Contrato mínimo recomendado (propuesta, no implementada)

Una futura API pequeña, independiente de `App`, podría exponer:

1. `init({ metrics, brandMark, streakNode, xpNode })`: conecta una sola vez el breakpoint y aplica el estado inicial. Debe ser segura ante nodos ausentes y evitar listeners duplicados.
2. `setActivity({ streakLabel, xpLabel })`: recibe etiquetas completas ya calculadas por App y actualiza la presentación según el breakpoint. No calcula racha ni XP.
3. La capa conserva los textos completos y genera las variantes compactas; App sigue siendo fuente de datos. Los prefijos de accesibilidad y el idioma deben quedar definidos explícitamente, no inferidos de un texto previamente truncado.

No se recomienda exponer métodos globales adicionales ni transferir a la capa de presentación datos de actividad, cálculos o estado persistente. Antes de implementar, confirmar si `title`/ `aria-label` deben vivir en el chip padre y cubrirlo con pruebas unitarias de formato y una prueba responsive/integración.

### Riesgos abiertos

- La marca tiene tamaño HTML 32×34, CSS 23×23 y JS 22×22. No elegir un único valor sin validación visual.
- `dataset.fullLabel` se escribe en App y se lee/escribe en la función de presentación. La futura API debe evitar dos fuentes de verdad y no perder el texto completo al alternar breakpoints.
- El gap 4/8 px en JS compite con reglas CSS responsive, algunas con `!important`. La extracción no debe borrar ni mover reglas antes de resolver la cascada.
- No se inspeccionó navegador real ni se ejecutaron pruebas visuales; el comportamiento descrito deriva de código fuente.

### Próxima microtarea

**Microtarea 72 — solo lectura:** revisar las pruebas existentes de racha/XP y responsive/topbar; determinar qué cubren, qué falta para extraer la presentación con seguridad y proponer pruebas mínimas. No modificar tests ni código.


## Registro de continuidad — microtarea 72 (9 dic 2026)

**Estado:** completada en modo solo lectura. Se revisaron pruebas unitarias y E2E que protegen topbar, actividad diaria y XP. No se modificaron tests ni código; no se ejecutó la suite.

### Cobertura existente

1. `tests/ui-redesign-phase-1.test.cjs`
   - Comprueba estructuralmente header, IDs de racha/XP, botón de nivel y existencia del anillo.
   - No verifica la transformación compacta, el guardado de etiqueta completa ni el listener responsive.

2. `tests/learning-screen-phase-5b.e2e.test.cjs`
   - En viewport móvil de 360 px verifica racha/XP compactos, nombres accesibles completos, tamaño mínimo del botón de nivel, ajuste de marca y márgenes.
   - Añade XP y verifica que los valores compactos y los aria-label se actualicen.
   - Es la cobertura más directa para la presentación de chips en móvil.

3. `tests/learning-screen-phase-4.e2e.test.cjs`
   - En 360 px verifica contraste de chips en tema claro/oscuro, contraste de iconos, separación de 4 px y ausencia de desbordamiento horizontal.
   - También comprueba dimensiones mínimas del selector de idioma.

4. `tests/browser-e2e.test.cjs`
   - Verifica persistencia de racha, XP y meta diaria tras recargar.
   - Comprueba que el texto completo de XP se actualiza al cambiar la meta y al superar el objetivo.
   - Es prueba de estado/datos, no de la capa responsive.

5. `tests/xp-rewards.test.cjs`
   - Protege el flujo de `App.updateStudyDashboard()`, lectura de XP/meta, escritura de DOM y atributos ARIA del progreso diario.
   - No cubre el comportamiento visual compacto.

6. `tests/learning-screen-phase-4.test.mjs`
   - Protege estructura del header y la responsabilidad de `renderCourseRoute()` sobre progreso.
   - No cubre el cambio de breakpoint ni el comportamiento del listener.

### Evaluación

La cobertura actual es suficiente para afirmar que existen protecciones E2E importantes para el aspecto móvil a 360 px, la accesibilidad de los chips, el contraste y la persistencia de XP/racha. No es suficiente todavía para extraer el controlador responsive sin añadir pruebas específicas.

Huecos concretos:
- No se encontró una prueba que compare ambos lados del breakpoint (380 px frente a 381 px).
- No se encontró una prueba que cambie el viewport después del init y verifique que el listener actualiza gap y etiquetas.
- No se protege explícitamente que `dataset.fullLabel` conserve el valor completo después de compactar, expandir y volver a compactar.
- No hay prueba unitaria aislada de las transformaciones de racha y XP.
- No se protege que una segunda llamada a init no registre listeners duplicados; hoy el método se llama una vez desde App.init, pero la futura API debe mantener esa garantía.

### Pruebas mínimas recomendadas antes/durante extracción

1. Prueba unitaria de formato: racha «1 día»/«2 días» y XP «Meta: 10/30 XP» producen «1»/«2» y «10/30 XP», manteniendo intacta la etiqueta completa.
2. Prueba E2E en 360 px y 381 px: comprobar formato compacto/normal y gap correspondiente (4/8 px según la lógica actual).
3. Prueba E2E de resize después de inicializar: 381 → 360 → 381; comprobar que se alternan etiquetas sin pérdida ni acumulación de prefijos/sufijos.
4. Prueba de idempotencia de init: inicializar dos veces la capa de presentación no debe duplicar listeners ni efectos.
5. Mantener las pruebas existentes de #5b, contraste, accesibilidad, persistencia y XP sin debilitarlas.

Las pruebas 1 y 4 pueden pertenecer al futuro módulo visual si se crea como script clásico; las pruebas 2 y 3 deben ser integración/browser. La persistencia de XP y el cálculo de racha permanecen en los tests de App, fuera del módulo de presentación.

### Decisión y próxima microtarea

No extraer todavía. Antes, concretar el plan de pruebas y revisar cómo se cargan/ejecutan los scripts y harness E2E para incorporar un módulo clásico sin alterar el orden de inicialización. No tocar `package.json`, Service Worker ni scripts en esta fase.

**Microtarea 73 — solo lectura:** inspeccionar el harness de pruebas y los scripts de `index.html` para determinar el punto de carga seguro de un futuro `ui/topbar.js`, la forma de aislarlo en pruebas y si el Service Worker requeriría cambios. No crear archivos ni editar código.


## Punto de control anti-repetición (9 dic 2026)

El usuario expresó preocupación por repetir investigaciones ya realizadas. Se confirma que las microtareas 61–72 están registradas en este documento, pero el recorrido reciente ha permanecido demasiado tiempo en la topbar y algunas comprobaciones se solapan.

**Corrección de continuidad:**
- Microtareas 61–69: auditoría inicial de markup, CSS, carga de scripts, ciclo de vida, ARIA, pruebas y cascada.
- Microtareas 70–72: profundización de selectores, funciones responsive y cobertura de pruebas.
- La microtarea 62 ya documentó el orden real de carga de scripts en `index.html`; por tanto, no volver a repetir esa inspección como parte de la microtarea 73.
- La microtarea 73 queda reducida a revisar únicamente el harness de pruebas para saber cómo aislar una futura prueba del controlador de topbar. Si el harness ya está cubierto por los tests consultados, cerrar la auditoría de topbar sin crear más tareas de análisis redundantes.
- Después de ese punto, cambiar a la siguiente área prioritaria de UX/modularización identificada en el plan general, no seguir ampliando la auditoría de topbar salvo que aparezca un bloqueo concreto.

**Regla para las próximas microtareas:** antes de iniciar una inspección, consultar este registro y reutilizar los hallazgos previos. Cada tarea nueva debe producir una decisión nueva, una modificación pequeña verificable o cerrar explícitamente una incertidumbre; no repetir inventarios ya documentados.

## Registro de continuidad — microtarea 73 (9 dic 2026)

**Estado:** completada. Se revisó únicamente el harness de pruebas de los dos E2E señalados y la configuración de scripts de prueba. No se inspeccionó de nuevo la carga de scripts de `index.html`, no se modificó código y no se ejecutaron pruebas.

### Resultado del harness

- Los tests usan el runner integrado `node:test` (`node:assert/strict`) y Playwright con Chromium; no hace falta añadir framework ni dependencia.
- `tests/learning-screen-phase-5b.e2e.test.cjs` levanta un servidor HTTP local, crea contextos con viewports definidos (360×740 y 320×640, entre otros) y contiene pruebas E2E de la UI.
- `tests/browser-e2e.test.cjs` usa hooks `before/after` para compartir el navegador Chromium y también crea contextos con viewports móviles.
- En los dos archivos revisados no se encontró una llamada a `page.setViewportSize()` ni otra prueba que cambie activamente el viewport después de inicializar la aplicación. La escucha de `resize` que aparece en el test #5b registra eventos para una comprobación de layout; no demuestra por sí sola que el cambio de breakpoint esté probado.
- El harness existente permite añadir una prueba aislada con `node:test` y otra de integración con Playwright. La ejecución individual puede hacerse con `node --test <archivo>`; incorporar el nuevo archivo a la lista explícita de `quality:tests` de `package.json` sería una decisión separada de integración CI, no necesaria para diseñar el test.

### Decisión: auditoría de topbar cerrada

La incertidumbre sobre el harness queda resuelta. Se conserva como requisito futuro, si se implementa la extracción, añadir pruebas para el formato completo/compacto, idempotencia y transición real 381 → 360 → 381. No se justifica seguir inspeccionando topbar ni crear más microtareas documentales sobre ella ahora.

La propuesta `ui/topbar.js` sigue sin implementarse. No se cambió `index.html`, `styles.css`, `service-worker.js`, `package.json` ni ningún test.

### Próxima microtarea

**Microtarea 74 — solo lectura, nueva prioridad P0:** inspeccionar únicamente el estado actual de la vista Repasar cuando no hay revisiones pendientes. Determinar qué ve el usuario, qué acción principal ofrece y qué pruebas ya protegen ese estado. No tocar motores SRS, datos de revisión, navegación ni código. La meta es decidir si existe una mejora UX concreta y pequeña, no reabrir la auditoría de topbar.

## Registro de continuidad — microtarea 74 (9 dic 2026)

**Estado:** completada en modo solo lectura. Se inspeccionó el markup de `#view-srs`, `App.updateSrsView()`, `App.renderAdaptiveRecommendation()` y las pruebas SRS/adaptativas relacionadas. No se modificó código ni se ejecutaron pruebas.

### Hallazgo UX concreto

- El dashboard SRS mantiene visibles el selector `#srsSessionSize` y el botón `#startSrsBtn` («Repasar ahora»), incluso cuando `due.length === 0`.
- `SRSEngine.startSession()` detecta que la cola está vacía, muestra un `alert()` («¡Todo al día! No hay palabras pendientes para repasar…») y retorna sin iniciar sesión.
- `App.updateSrsView()` ya conoce el número exacto de tarjetas pendientes y actualiza `#srsCountText`; por tanto, la presentación de controles puede adaptarse al estado sin modificar el motor SRS, su cola ni el almacenamiento.
- El contenedor `#adaptiveRecommendation` ya contempla el estado `dueCount === 0` y crea un mensaje de «Todo al día» con ilustración. **Matiz importante:** las reglas CSS ocultan esa ilustración/mensaje cuando la tarjeta contiene un botón de recomendación accionable. En ese caso la recomendación de continuar aprendiendo puede ocupar correctamente el primer plano.
- La navegación y la recomendación de siguiente lección son flujos existentes; no deben cambiarse en esta mejora.

### Cobertura de pruebas encontrada

- `tests/adaptive-learning.test.cjs` comprueba el comportamiento del mensaje/ilustración y la separación de recomendaciones; también protege que el resumen compacto de repaso en Aprender se oculte cuando no hay revisiones pendientes.
- `tests/vocabulary-review.e2e.test.cjs` cubre colas con tarjetas pendientes, inicio/abandono de sesión, límites de tarjetas, reintentos y aislamiento por idioma. En los casos revisados no cubre la interacción de `#startSrsBtn` con cero tarjetas.
- No se encontró una prueba que compruebe que el selector y el botón del dashboard SRS se ocultan/deshabilitan cuando no hay tarjetas pendientes, ni que pulsar el botón vacío no produzca una alerta redundante.

### Decisión y alcance propuesto

La mejora pequeña es sincronizar los controles de sesión con el contador:
1. Cuando hay tarjetas pendientes, mantener selector y botón exactamente como hoy.
2. Cuando no hay tarjetas pendientes, ocultar o deshabilitar los controles que no tienen una acción posible; mantener visible la recomendación de siguiente paso si existe.
3. No llamar al motor ni mostrar una alerta al usuario desde un botón que la interfaz presenta como no disponible.
4. No modificar el algoritmo SM-2, `getDueItems()`, datos SRS, backups, navegación ni recomendaciones de Aprender.

La opción preferida para la siguiente microtarea es agrupar visualmente selector y botón en un contenedor controlable, con estado accesible coherente, y verificar ambos estados con una prueba E2E. Antes de editar, revisar el init de `updateSrsView()` y el test harness ya existente para elegir el cambio mínimo. Archivos candidatos: `index.html` y `tests/vocabulary-review.e2e.test.cjs`; `tests/adaptive-learning.test.cjs` solo si hace falta proteger el contrato de markup. No tocar motores ni CSS salvo que el diff demuestre que es imprescindible.

### Próxima microtarea

**Microtarea 75 — implementación pequeña, sujeta a revisión del init:** hacer que los controles de sesión del dashboard SRS solo estén disponibles cuando existan tarjetas pendientes, conservando el CTA de siguiente paso y los contratos actuales. Primero comprobar el ciclo de actualización inicial; después modificar únicamente los archivos imprescindibles y añadir una prueba E2E para cero tarjetas y otra para una cola con tarjetas. No tocar motores, SRS persistente, navegación ni Service Worker.


## Registro de continuidad — microtarea 75 (9 dic 2026)

**Estado:** implementación pequeña preparada en PR draft #1247. Se comprobó el ciclo de actualización: `App.init()` invoca `updateSrsView()`, y esta misma función vuelve a ejecutarse al entrar en Repasar, por lo que puede gobernar la visibilidad sin introducir listeners ni tocar el motor.

### Cambio propuesto

- Se agruparon el selector de tarjetas y el botón «Repasar ahora» en `#srsSessionControls`, oculto inicialmente.
- `App.updateSrsView()` lo muestra cuando `due.length > 0` y lo oculta cuando la cola está vacía.
- Se conserva el contador, la recomendación adaptativa y el comportamiento de sesión cuando sí hay tarjetas.
- Se añadió una prueba E2E que comprueba el estado vacío y la reaparición de controles al insertar una tarjeta vencida.

### Alcance y verificación

- PR: https://github.com/luisequeira612-commits/bahasa-studio/pull/1247
- Rama: `fix/srs-empty-dashboard-controls-20261209`
- Archivos: `index.html`, `tests/vocabulary-review.e2e.test.cjs`.
- No se modificó `SRSEngine`, SM-2, datos persistentes, navegación, recomendaciones ni Service Worker.
- Los archivos se releen desde GitHub y se verificó la presencia del wrapper, la actualización dinámica y el test.
- **No se ejecutaron pruebas** en este entorno; queda pendiente CI/revisión del PR.

### Próxima microtarea

**Microtarea 76:** revisar el diff de #1247 y comprobar que el wrapper oculto no altera estilos ni accesibilidad del dashboard. Si CI está disponible, comprobar el resultado de la prueba E2E añadida. No ampliar el alcance funcional hasta cerrar esta verificación.


## Registro de continuidad — microtarea 76 (9 dic 2026)

**Estado:** revisión del diff completada; CI parcialmente ejecutada, todavía en curso al momento de la consulta.

### Revisión del diff y accesibilidad

- PR #1247 sigue abierta y draft; GitHub informa `mergeable: true`.
- El diff solo añade el contenedor `#srsSessionControls`, la asignación de su propiedad `hidden` según `due.length`, y una prueba E2E.
- El contenedor no tiene clase visual propia ni cambia el orden de los elementos internos; los IDs, el label asociado al select y el texto del botón se conservan.
- Se inspeccionaron los selectores `[hidden]` de `styles.css` y los estilos inline de `index.html`. No se encontró una regla global que fuerce a mostrar este nuevo contenedor; las reglas específicas existentes afectan a otros componentes.
- El atributo HTML `hidden` mantiene los controles fuera del flujo visual y de navegación accesible mientras no haya tarjetas. Cuando `due.length > 0`, se retira el estado oculto y los controles nativos vuelven a estar disponibles.

### Estado de CI

- **JavaScript type checks:** success.
- **Regression tests:** workflow en curso; el job principal aún estaba instalando Chromium y no había llegado a ejecutar la batería de pruebas.
- Por tanto, no declarar la prueba E2E aprobada todavía. No se solicitó re-run ni se alteró el workflow.

### Decisión

No se detectó motivo para ampliar el diff. #1247 queda pendiente de que CI termine y de revisión antes de quitar el estado draft o fusionar. No se ha fusionado ni cerrado.

### Próxima microtarea

**Microtarea 77 — onboarding de primera visita, solo lectura:** localizar el flujo real que ve una persona al abrir Guardi sin progreso previo y determinar si existe un CTA claro para comenzar. Revisar únicamente markup, inicialización y pruebas directamente relacionadas con primera visita. No modificar código ni reabrir la auditoría SRS/topbar. El resultado debe identificar una fricción concreta y una intervención mínima, o cerrar la prioridad si el flujo ya está resuelto.


## Registro de continuidad — microtarea 77 (9 dic 2026)

**Estado:** completada en modo solo lectura. Se inspeccionó la experiencia de arranque con datos nuevos, la ruta inicial, el sheet de unidad y los tests existentes. No se modificó código ni se ejecutaron pruebas.

### Flujo de primera visita observado en el código

1. La aplicación inicia con `#view-route` y el destino Aprender seleccionado.
2. Si no existe progreso guardado, `App.init()` carga `completedUnits` y `completedLessons` como arrays vacíos, luego renderiza el Path.
3. El primer nodo disponible queda como unidad actual y recibe un botón visible **«EMPEZAR»**, con `aria-label` que indica la unidad y que abre sus detalles.
4. Ese botón abre el sheet de unidad; allí se muestran descripción, progreso de lecciones y el CTA **«Empezar lección 1»**.
5. El usuario puede iniciar la primera lección sin configurar cuenta, API key ni perfil. La navegación principal conserva Aprender como destino activo.

### Cobertura existente

- `tests/learning-screen-phase-4.e2e.test.cjs` crea un contexto de navegador nuevo, espera el nodo actual y verifica que existe un único botón de inicio; después lo pulsa y comprueba que abre el sheet.
- `tests/learning-screen-phase-4.test.mjs` protege la existencia del botón y su vínculo con `openUnitSheet()`.
- `tests/ui-redesign-phase-1.test.cjs` protege los cuatro destinos de navegación y la estructura del Path.
- `tests/guardi-assets.test.mjs` protege el mensaje de bienvenida del Tutor y los recursos visuales; no existe una pantalla/tutorial de bienvenida obligatoria para Aprender.

### Decisión UX

No se justifica añadir ahora un modal, carrusel de onboarding o pantalla intermedia. El primer paso ya está contextualizado mediante el CTA «EMPEZAR» en la primera unidad y un segundo CTA explícito «Empezar lección 1» dentro del sheet. Añadir una capa más podría retrasar innecesariamente el acceso al curso, especialmente en móvil.

La prioridad **Onboarding de primera visita queda cerrada sin cambio de runtime**. Como mejora futura opcional, podría reforzarse el microcopy junto al Path, pero no hay evidencia suficiente para introducirlo ahora.

### Próxima microtarea

**Microtarea 78 — lista de lecciones en el sheet de unidad, solo lectura:** revisar cómo `openUnitSheet()` presenta las lecciones antes y después de completar una unidad, identificar si el usuario puede anticipar el contenido de cada lección y qué pruebas protegen el flujo. No modificar el motor de lecciones, progreso, evaluaciones ni navegación. Proponer un ajuste pequeño solo si existe fricción demostrable.


## Registro de continuidad — microtarea 78 (9 dic 2026)

**Estado:** auditoría de lista de lecciones completada; no se modificó runtime ni se ejecutaron pruebas.

### Hallazgo

- `buildUnitLessons(unit)` produce objetos con `index` y `title`; en lecciones authored usa el título definido en el curso y fallback `Lección N`. Por tanto, la UI puede mostrar títulos sin alterar contenido, orden ni motor.
- En `App.openUnitSheet()`, cuando la unidad no está completada, el sheet muestra descripción, progreso y CTA de la siguiente lección, pero no muestra los títulos de las restantes.
- En unidades completadas sí aparecen títulos en los botones de repaso, mediante `lesson.title`.
- La prueba E2E `tests/learning-screen-phase-5b.e2e.test.cjs` protege la selección directa de lecciones completadas; `tests/browser-e2e.test.cjs` protege el avance secuencial, el CTA de siguiente lección y la evaluación final. No hay una aserción que exija mostrar el temario antes de completar.

### Fricción y propuesta mínima

**Fricción confirmada:** antes de empezar, el estudiante no puede anticipar los temas/títulos de todas las lecciones de la unidad desde el sheet; solo ve el número de progreso y la siguiente acción.

**Propuesta (no implementada):** añadir una sección nativa plegable, inicialmente cerrada, titulada «Contenido de la unidad», con una lista numerada de `progress.lessons` usando `lesson.title`. Debe ser informativa, no interactiva: sin enlaces ni posibilidad de saltar lecciones. El CTA actual y la secuencia se mantienen intactos. El estado cerrado evita alargar el sheet en móviles; el propio `.unit-bottom-sheet` ya tiene `max-height: min(82dvh, 760px)` y `overflow-y: auto`.

### Protección necesaria si se aprueba implementación

- E2E a 360 px: sección cerrada por defecto, títulos disponibles al expandir, lista completa y CTA secuencial sin cambios.
- Comprobar que una unidad completada conserva sus botones actuales de repaso y no duplica una lista interactiva.
- Comprobar accesibilidad nativa del control de expansión y que el sheet sigue siendo desplazable en viewport bajo.

No se propone añadir dependencias, tocar datos de curso, cambiar `buildUnitLessons`, ni alterar progreso o navegación.

### Próxima microtarea

**Microtarea 79:** inspección de la prioridad P0 «reducir espacio vertical del Path móvil 20–30%». Localizar métricas y bloques que más contribuyen a la altura, y verificar si la compresión puede ser localizada sin cambiar geometría de nodos, botones táctiles ni sticky banners. Solo lectura; no editar CSS hasta identificar un objetivo medible y su prueba de no-regresión.


## Registro de continuidad — microtarea 79 (9 dic 2026)

**Estado:** inspección de densidad vertical del Path completada en solo lectura. No se modificó CSS ni runtime y no se ejecutaron pruebas.

### Métricas actuales observadas

- Cada sección agrupa hasta 8 unidades.
- Diámetro base del nodo: 56 px; nodo actual: 56 px inline (con anillo SVG de 76 px).
- Paso vertical entre nodos: `nodeStep = nodeDiameter + 18`, es decir, 74 px.
- Reserva extra para el CTA de unidad actual: `currentBubbleClearance = 56` px.
- Reserva extra para el título de unidad actual: `currentTitleExtra = 38` px.
- Inicio de la secuencia: `nodeRadius + 24` px; altura final de stage: `stageBottom + 16` px.
- Margen inferior de cada sección: 22 px.
- Banner: padding vertical de 13 px por lado.
- Los nodos tienen área CSS base 56×56 px y mínimo táctil 44×44 px; no conviene reducirla sin prueba específica.
- La geometría y colisiones a 360 px ya están cubiertas en `tests/learning-screen-phase-4.e2e.test.cjs` para varios niveles y posiciones zigzag. El mismo test protege el sticky banner y el tamaño mínimo de botones de herramientas se verifica en `tests/learning-screen-phase-5b.e2e.test.cjs`.

### Conclusión

La altura dominante está en el paso vertical repetido de 74 px, más las reservas puntuales del CTA y título de la unidad actual. Reducir solo márgenes de sección o padding del banner no puede conseguir una reducción global de 20–30%; el margen de 22 px se paga una vez por cada bloque de ocho unidades, no por cada nodo.

No es seguro perseguir el objetivo del 20–30% encogiendo nodos ni quitando las reservas del CTA/título: se arriesga colisión, legibilidad o zonas táctiles. Un ajuste pequeño de `nodeStep` podría ahorrar altura, pero necesita medir distancias reales entre nodos y repetir las pruebas geométricas en 360 px antes de adoptarlo. No hay todavía evidencia para afirmar que un cambio CSS aislado alcance el objetivo completo.

### Decisión y siguiente paso

Mantener el objetivo 20–30% como aspiración, no como criterio obligatorio que justifique degradar la interacción. Próxima microtarea: crear una comparación medible de alturas del Path en viewport móvil (A1, A2, B1 y B2; primer bloque y bloques intermedios) y evaluar un prototipo temporal de reducción moderada del paso vertical, sin guardar cambios de runtime. Si no mantiene las separaciones y accesibilidad, descartar la compresión global y buscar densidad mediante secciones plegables, no mediante nodos más pequeños.


## Registro de continuidad — microtarea 80 (9 dic 2026)

**Estado:** comparación geométrica calculada a partir del algoritmo y de los umbrales E2E existentes; no se alteró runtime y no se ejecutó un navegador local.

### Restricciones geométricas confirmadas

La prueba `tests/learning-screen-phase-4.e2e.test.cjs` cubre 22 escenarios de A1–B2 a 360 px, exige nodos de 56×56 px, evita overflow horizontal, exige al menos 9 px de separación horizontal para CTA/títulos, al menos 10 px entre burbuja y anillo, al menos 15 px entre título actual y siguiente nodo y protege la posición del banner sticky.

También fija las separaciones verticales esperadas entre bordes de nodos: 18 px en pares ordinarios, 74 px antes de la unidad actual y 56 px después de ella. El paso base de centros es 74 px; la reserva de título explica el incremento especial alrededor de la unidad actual.

### Estimación de compresión

En un bloque completo de ocho nodos, la secuencia base ocupa aproximadamente 614 px de alto de stage (sin contar banner ni margen de sección). Reducir el paso entre centros de 74 a 68 px bajaría las separaciones ordinarias de 18 a 12 px. En siete intervalos, el ahorro máximo aproximado sería 42 px, alrededor del 6,8 % de la altura del stage. No se debe reducir la reserva de CTA/título ni los diámetros para aumentar ese ahorro.

Para alcanzar 20 % solo reduciendo las siete separaciones ordinarias habría que eliminar prácticamente los 18 px completos entre nodos, dejando nodos contiguos; no es una opción aceptable. Por tanto, el objetivo 20–30 % no es alcanzable de forma segura mediante un simple ajuste global del paso.

### Decisión

No crear un cambio runtime de compresión global. Se descarta reducir el paso a 68 px sin una ejecución real de las pruebas y se descarta perseguir 20–30 % a costa de separaciones. La geometría actual tiene protecciones específicas y no hay evidencia de que un ajuste menor produzca una mejora suficientemente grande.

Para reducir la altura total del recorrido sin comprimir nodos, la hipótesis con más potencial es permitir plegar secciones completas del Path que no contienen la unidad actual, manteniendo expandida la sección actual y conservando acceso claro al resto. Esto sí requiere diseño y pruebas de navegación/accesibilidad; no se implementa en esta microtarea.

### Estado PR #1247

Durante esta microtarea se volvió a consultar la PR #1247: permanece abierta y draft. Los jobs `test` y `Offline quality reports` finalizaron con éxito; el job de regresión completó todos sus pasos de pruebas y terminó correctamente. JavaScript type checks también había concluido con éxito en la comprobación anterior. No se fusionó ni se quitó el estado draft.

### Próxima microtarea

**Microtarea 81:** auditoría de viabilidad de secciones plegables del Path. Revisar cómo se renderizan los bloques de ocho unidades, qué secciones podrían plegarse sin ocultar la unidad actual ni interferir con sticky banners, saltos de emergencia, navegación por nivel o accesibilidad. Solo lectura y propuesta concreta; no implementar hasta validar todos los puntos.


## Registro de continuidad — microtarea 81 (9 dic 2026)

**Estado:** auditoría de viabilidad de secciones plegables completada; solo lectura, sin cambios runtime ni pruebas ejecutadas.

### Estructura y dependencias observadas

- `renderCourseRoute()` crea bloques `.unit-path-section` de hasta ocho unidades. Cada bloque contiene un banner sticky y un `.unit-path-stage` con nodos, CTA y título de la unidad actual.
- El encabezado de sección actualmente combina título/rango, progreso, botón de herramientas y barra de progreso. No hay estado expandido/plegado ni implementación de colapso encontrada.
- La unidad actual se calcula globalmente antes de crear los bloques, priorizando el salto de emergencia pendiente; en caso contrario, la primera unidad desbloqueada no completada.
- `selectLearningLevel()` vuelve a renderizar el Path y después llama `scrollToCurrentUnit(false)`.
- `scrollToCurrentUnit()` busca la unidad actual y su banner para posicionarla debajo de la barra superior; el bloque que contiene la unidad actual debe permanecer expandido.
- `updateJumpToCurrentVisibility()` localiza el nodo actual para decidir si muestra el botón flotante «Ir a mi unidad». Si se colapsa el bloque actual, el cálculo deja de representar una posición visible y la acción de salto puede quedar rota.
- Los banners usan `position: sticky` (override móvil a 58 px) y las pruebas verifican su posición debajo de la topbar. El colapso debe conservar el banner y su botón de herramientas, no ocultar el encabezado entero.
- El botón de herramientas debe seguir accesible también en secciones plegadas.
- Los saltos de emergencia influyen en qué unidad se considera actual; por tanto, el bloque correspondiente debe abrirse al renderizar, incluso si no es el primer bloque.

### Diseño viable para prototipo

- Mantener el banner sticky visible en todos los bloques.
- Convertir solo el control del título/rango en un botón de expansión con `aria-expanded` y `aria-controls`; conservar el botón independiente de herramientas.
- Renderizar el bloque que contiene la unidad actual expandido; los demás bloques podrían iniciar plegados para reducir el recorrido inicial.
- Al expandir otro bloque, no colapsar automáticamente el actual: permitir comparación/exploración sin perder la unidad en curso.
- El contenido plegable debe contener únicamente el stage; el encabezado/progreso y el acceso a herramientas permanecen visibles.
- Al cambiar de nivel o idioma, reconstruir el estado de expansión con la unidad actual abierta. Evitar persistencia adicional en IndexedDB/localStorage en primera iteración.

### Riesgos y pruebas obligatorias antes de aprobar

1. E2E 360 px: unidad actual visible y expandida al cargar; CTA y título no quedan ocultos.
2. E2E con salto de emergencia: sección de destino expandida y `scrollToCurrentUnit()` posiciona correctamente el nodo.
3. E2E botón flotante: al desplazarse, «Ir a mi unidad» sigue apareciendo y llevando a un nodo visible.
4. E2E accesibilidad: botón con nombre comprensible, `aria-expanded` sincronizado y `aria-controls` apuntando al stage correcto; Enter/Espacio funcionan por semántica nativa.
5. Sticky: encabezados de secciones sucesivas siguen quedando debajo de la topbar; el botón de herramientas conserva al menos 44 px.
6. Regresión de cambio de nivel/idioma y navegación: el bloque actual no queda plegado después del rerender.
7. Contenido: ninguna unidad desaparece de forma permanente; el usuario puede abrir todas las secciones.

### Decisión

La idea es técnicamente viable, pero aún no se implementa. Puede reducir la altura inicial visible y la longitud de desplazamiento necesaria para explorar la unidad actual, aunque no reduce la altura total del curso cuando se expanden todos los bloques. No se debe presentar como ahorro global permanente del 20–30 %.

La implementación futura debe ser una microtarea aislada en rama propia, con pruebas E2E específicas y cambios limitados a markup/render del Path, CSS asociado y tests. Revisar el Service Worker solo si se crea un archivo nuevo; evitar crear archivos nuevos en esta primera iteración.

### Próxima microtarea

**Microtarea 82:** preparar el contrato de comportamiento y la prueba E2E para el prototipo plegable (incluyendo unidad actual, salto de emergencia, sticky y botón flotante). Antes de editar runtime, verificar si el encabezado puede recibir el botón de expansión sin romper el botón de herramientas ni el layout responsive. Presentar alcance exacto y comenzar con test primero en rama separada.


## Revisión UX adicional del usuario — 9 dic 2026

**Estado:** observaciones aceptadas para el plan de implementación; todavía no implementadas. Esta sección amplía y concreta el inventario UX existente. No sustituye las auditorías técnicas previas ni autoriza cambios de runtime por sí sola.

### Hallazgos confirmados por revisión visual/funcional

#### Barra superior y progreso
- En móvil, los chips de racha («0 días») y experiencia («0/30 XP») compiten visualmente con el nombre/selector del idioma.
- El anillo «0% A1» no aclara si representa progreso del nivel completo o de la sección/unidad.
- En desktop ancho (referencia: 1920 px), el contenido del Path queda visualmente perdido por el exceso de espacio lateral. La composición debe tener un ancho de lectura controlado y una distribución que aproveche el viewport sin estirar nodos ni textos.

#### Path de unidades
- Conservar la metáfora de recorrido: resulta familiar y motivadora.
- Conservar la información de sección (por ejemplo, 0/8), el estado desbloqueado de la primera unidad y el CTA «Empezar».
- Hay demasiado espacio vertical entre nodos y el usuario debe desplazarse mucho para ver poca información.
- Las unidades bloqueadas muestran el candado, pero no el título; se pierde orientación sobre lo que viene después.
- El banner «Continúa con la siguiente lección», el Path y el sheet pueden presentar tres llamadas a la misma acción.
- En desktop, el Path se percibe como un corredor estrecho rodeado de espacio vacío.

#### Sheet de unidad
- Mantener título, descripción, progreso de lecciones y acciones claras; «Ver gramática» debe continuar como acción secundaria.
- Mostrar el itinerario completo de lecciones antes de entrar, en lugar de revelar solo el total (p. ej. 0/5).
- Añadir una estimación de duración por unidad cuando exista un cálculo fiable (p. ej. «~8 min»); no inventar tiempos.

#### Introducción de lección
- Mantener explicación en español, vocabulario con ejemplos y audio, y la indicación de que se puede tocar una palabra en indonesio.
- Reducir la sucesión de bloques de texto antes del primer ejercicio para disminuir fatiga.
- Diferenciar claramente el speaker global y los controles de audio por tarjeta; evitar controles redundantes o ambiguos.
- Añadir una acción explícita para saltar la introducción cuando el usuario repite una lección, sin saltar automáticamente contenido pedagógico en la primera visita.

#### Navegación, repaso, tutor y perfil
- Conservar la bottom nav de cuatro destinos: Aprender, Repasar, Tutor y Perfil.
- Si Repasar tiene cero pendientes, mostrar un estado educativo: «Nada pendiente · vuelve tras 1 lección» (o copy equivalente validado), explicando cuándo volverán a aparecer tarjetas. No dejar una pantalla vacía ni modificar SM-2.
- Mantener Tutor/IA/Gemini como funciones disponibles, pero reducir su competencia visual con el flujo básico del principiante; no presentar herramientas avanzadas como paso obligatorio.
- Dividir Perfil en dos capas: «Progreso» simple para el uso cotidiano y «Ajustes avanzados» para backups, audio, reset, evaluación y herramientas técnicas. Preservar exportación/importación JSON, audio offline, créditos de voces y transparencia sobre Gemini opcional/coste $0.

#### Onboarding
- Añadir una primera experiencia breve y clara: elegir o confirmar idioma → explicar qué es Guardi y dónde se guarda el progreso → iniciar primera lección.
- El mensaje de almacenamiento debe ser honesto y explícito: el progreso se guarda en este dispositivo (almacenamiento local); no sugerir sincronización en la nube si no existe.
- El indonesio puede seguir siendo el idioma predeterminado actual, pero debe quedar visible la posibilidad de cambiarlo desde el selector superior.

### Decisiones de diseño y criterios de aceptación

1. **Jerarquía móvil:** el idioma debe ser el elemento dominante de la topbar; racha y XP pasan a segundo plano mediante tamaño, agrupación o presentación compacta. No eliminar información útil ni cambiar los cálculos de XP/racha.
2. **Progreso inequívoco:** etiquetar el alcance del indicador (nivel completo, sección o unidad) con texto accesible; no depender solo del anillo o color.
3. **Densidad del Path:** no reducir los nodos ni sus áreas táctiles por debajo de los contratos ya protegidos por E2E. La compresión global del 20–30 % ya fue descartada como objetivo obligatorio. Evaluar primero el patrón de secciones plegables de las microtareas 81–82 y mantener abierta la sección de la unidad actual.
4. **Unidades bloqueadas:** mostrar título abreviado y estado bloqueado con contraste/opacity suficiente para lectura; el contenido bloqueado no debe parecer interactivo ni permitir acceso.
5. **CTA único:** establecer una sola acción primaria coherente («Continuar» o «Empezar», según el estado). Banner, nodo y sheet deben apoyar esa acción sin duplicar botones primarios con el mismo destino.
6. **Desktop:** definir un ancho máximo de lectura y una composición responsive para 1280–1920 px; evitar tanto el corredor estrecho como el estiramiento de controles. Verificar también tablet y móvil.
7. **Sheet:** listar todas las lecciones en orden, indicar progreso individual y mostrar duración solo si se puede derivar de datos fiables. «Ver gramática» sigue siendo secundaria.
8. **Intro:** priorizar el primer ejercicio; condensar texto, clarificar el alcance de cada speaker y permitir «Saltar introducción» solo cuando la lección ya fue iniciada/completada anteriormente (regla exacta por definir con el estado existente).
9. **Repaso vacío:** enseñar el valor del sistema y la condición para que vuelvan las tarjetas; no cambiar algoritmo, datos ni calendario SM-2.
10. **Principiante primero:** Tutor y herramientas IA no deben competir con la ruta principal; mantener su acceso sin convertirlas en onboarding ni CTA principal.
11. **Perfil progresivo:** separar vista resumida de progreso de ajustes avanzados sin eliminar funciones ni alterar formatos de backup/audio.
12. **Onboarding honesto:** explicar almacenamiento local, idioma activo y cómo cambiarlo; no prometer sincronización entre dispositivos.

### Orden de implementación acordado

- **Bloque 1 — orientación inicial:** onboarding y estado vacío educativo de Repasar; mantener coherencia con la PR #1247 (controles SRS ocultos cuando no hay tarjetas) y evitar cambios al motor SM-2.
- **Bloque 2 — Aprender:** claridad de topbar/progreso, Path (secciones plegables, títulos bloqueados, CTA único) y layout desktop.
- **Bloque 3 — preparación de unidad/lección:** lista de lecciones y duración fiable en el sheet; intro breve, audio comprensible y skip para repetición.
- **Bloque 4 — navegación avanzada:** separar Perfil/Progreso de Ajustes avanzados y reducir prominencia de Tutor/IA para principiantes.

La prioridad concreta de cada microtarea se confirmará tras inspeccionar el estado actual de main, las PR abiertas y las pruebas existentes. No duplicar tests que ya cubren los contratos.

### Límites de implementación

- No tocar currículos, idiomas, manifiestos, audio, IndexedDB v1, backup JSON v3, algoritmo SM-2 ni lógica de motores para resolver problemas puramente visuales.
- No cambiar index.html, styles.css, service-worker.js, CI ni tests compartidos sin revisar antes las PR abiertas y comunicar los archivos afectados.
- Mantener compatibilidad offline, bajo consumo, PWA sin dependencias nuevas y uso en Android de gama media.
- Implementar cada ajuste en una microtarea pequeña, rama propia y PR; verificar móvil y desktop, accesibilidad, navegación y offline según el área afectada.
- Estado inicial de esta revisión: documentación/planificación únicamente. Ninguna de las mejoras anteriores debe marcarse como implementada hasta que exista cambio, prueba y verificación registrados.

### Continuidad

La revisión visual del usuario queda incorporada al plan. La microtarea técnica siguiente registrada en la secuencia existente sigue siendo la **microtarea 82: preparar contrato de comportamiento y prueba E2E para el prototipo plegable del Path**. Antes de ejecutarla, volver a revisar PR abiertas y sus archivos; #1247 está abierta y modifica index.html y tests/vocabulary-review.e2e.test.cjs, por lo que cualquier solapamiento debe evaluarse primero.


## Microtarea 82 — contrato E2E del Path plegable (9 dic 2026)

**Estado:** contrato y pruebas E2E iniciales preparados en modo test-first. No se modificó `index.html`, CSS ni runtime. Las pruebas no se ejecutaron en este entorno; deben ejecutarse en CI/entorno con Playwright y navegador instalado. Se espera que fallen contra la implementación actual porque todavía no existen controles `.unit-section-toggle` ni estado plegable.

### Archivos afectados en esta microtarea

- Nuevo: `tests/learning-path-collapsible-sections.e2e.test.cjs`.
- Documentación: `docs/UX_MODULARIZATION_STATE.md`.
- Sin cambios a `index.html`, `styles.css`, `service-worker.js`, cursos, almacenamiento, SRS ni manifiestos.

Comando de ejecución aislada:
`node --test tests/learning-path-collapsible-sections.e2e.test.cjs`

### Contrato de comportamiento acordado

1. Cada `.unit-path-section` conserva siempre visible su `.unit-path-section-banner`; solo se pliega/despliega el `.unit-path-stage`.
2. El título/rango de sección será un control de divulgación semántico `button.unit-section-toggle`, con `aria-expanded` sincronizado y `aria-controls` apuntando al ID único del stage correspondiente.
3. La sección que contiene `.learning-unit-node.node-current` inicia expandida y no se puede plegar. El control conserva estado expandido y comunica la restricción con `aria-disabled="true"`; el manejador debe impedir el colapso por ratón, Enter o Espacio.
4. Las demás secciones del Path oficial inician plegadas. El usuario puede expandir varias secciones; abrir una no obliga a cerrar otra.
5. El encabezado y su botón `.unit-tools-trigger` permanecen disponibles en secciones plegadas. El control de herramientas es hermano del botón de divulgación, nunca anidado dentro de él.
6. Cada sección conserva progreso, rango y acceso a herramientas en el banner. El botón de divulgación debe tener nombre accesible que identifique sección y rango.
7. El salto de emergencia determina la unidad actual antes de decidir qué sección abrir; la sección de destino debe estar expandida antes de ejecutar `scrollToCurrentUnit(false)` y abrir el sheet.
8. La acción «Ir a mi unidad» debe encontrar una unidad visible: la sección actual nunca puede quedar plegada y el scroll debe seguir posicionando la unidad debajo del banner sticky.
9. Los estados de expansión se reconstruyen al cambiar de nivel/idioma o volver a renderizar. En esta primera versión no se añade persistencia a localStorage/IndexedDB.
10. El contenido de todas las unidades sigue disponible al expandir las secciones; plegar no cambia desbloqueo, progreso, currículo ni navegación.

### Cobertura E2E preparada

- Estado inicial: sección actual expandida; secciones no actuales plegadas.
- Accesibilidad: `aria-expanded`, `aria-controls`, nombre del control y activación por teclado.
- Restricción: la sección actual no puede plegarse.
- Herramientas: el botón de herramientas sigue visible y funcional en un banner cuyo stage está plegado.
- Salto de emergencia: una unidad destino en una sección posterior hace que esa sección sea la actual y permanezca expandida.
- Salto flotante: «Ir a mi unidad» vuelve a una unidad actual visible y su sección permanece expandida.

### Riesgos y límites detectados

- No se debe aplicar `hidden` al banner ni al contenedor completo de sección: se perderían sticky, progreso y herramientas.
- El botón de herramientas debe permanecer fuera del botón de divulgación para evitar controles interactivos anidados.
- El ID de cada stage debe ser único por render y no colisionar con secciones personalizadas IA.
- `updateJumpToCurrentVisibility()` mide la visibilidad del nodo actual; el estado plegable debe garantizar que ese nodo existe en layout antes de calcular su rectángulo.
- `confirmUnitJump()` persiste el salto de emergencia en localStorage y vuelve a renderizar; la selección de sección expandida debe derivarse del currentUnit calculado, no de un índice fijo ni de la primera sección.
- Respetar `prefers-reduced-motion`; el colapso no debe exigir animación.
- Mantener los nodos de 56×56 px y áreas táctiles actuales. No reducir geometría para lograr densidad.

### Verificación pendiente y siguiente microtarea

Las pruebas nuevas son un contrato test-first y todavía no están verdes. No se afirma que la funcionalidad esté implementada ni verificada. En la microtarea 83 se implementará el mínimo cambio de markup/render y comportamiento para satisfacer el contrato, después de revisar el diff de PR abiertas y confirmar que no hay cambios concurrentes en `index.html`. A continuación se ejecutarán estas pruebas nuevas y la regresión `tests/learning-screen-phase-4.e2e.test.cjs` en CI. Si el test revela que un detalle del contrato contradice el comportamiento real o la accesibilidad, corregir el contrato antes de relajar una protección existente.


### Nota de coordinación con PR abierta #1247

Se inspeccionó el diff de #1247. Su cambio en `index.html` se limita al contenedor de controles SRS y a la actualización de `App.updateSrsView()`; también añade una prueba en `tests/vocabulary-review.e2e.test.cjs`. No toca el render del Path ni el test nuevo de secciones plegables. Aun así, como #1247 y la futura microtarea 83 comparten el archivo grande `index.html`, no editar ese archivo en paralelo. Antes de microtarea 83, esperar a que #1247 se integre/cierre o coordinar explícitamente una base actualizada; después volver a inspeccionar el diff y aplicar el cambio mínimo sobre la versión más reciente.


### Microtarea 83 — preparación de implementación y bloqueo de concurrencia

Inspección adicional de `index.html` en la rama documental:

- `App.renderCourseRoute()` calcula `currentUnit` antes del bucle que genera secciones de ocho unidades.
- Cada sección se construye con `.unit-path-section`, un banner `.unit-path-section-banner` y un stage `.unit-path-stage`; el stage se agrega al final mediante `section.appendChild(stage)`.
- El encabezado actual se crea con `section.innerHTML`; el botón `.unit-tools-trigger` es hermano de los elementos del encabezado y el progreso.
- Los nodos tienen 56×56 px; el paso vertical se calcula con `nodeStep = nodeDiameter + 18`. No cambiar estas dimensiones en la microtarea 83.
- La unidad actual se deriva primero del salto de emergencia `bahasaStudioUnitSkipId` y luego de la primera unidad desbloqueada no completada. Por ello, el índice de la sección actual debe calcularse a partir de `currentUnit.id` y del bloque `units` que se está renderizando; nunca asumir que la primera sección es la actual.
- `App.scrollToCurrentUnit(smooth = true)` y `App.updateJumpToCurrentVisibility()` ya existen. La sección actual debe iniciar expandida en cada render para que ambos métodos midan un nodo visible; no hace falta modificar el algoritmo de scroll salvo que las pruebas demuestren un fallo.

#### Implementación mínima prevista cuando se libere index.html

1. Generar un ID estable y único por sección/render para cada `.unit-path-stage`.
2. En el encabezado, añadir un `button.unit-section-toggle` accesible que controle el stage con `aria-controls` y `aria-expanded`; conservar el título, rango, contador y barra de progreso.
3. Mantener `.unit-tools-trigger` como botón hermano, nunca anidado dentro del disclosure.
4. Marcar la sección que contiene `currentUnit` como expandida; marcar las demás como plegadas inicialmente. No cerrar automáticamente otras secciones al abrir una.
5. Para la sección actual, exponer `aria-disabled="true"` y rechazar el colapso en el manejador; no usar el atributo HTML `disabled`, para que el motivo pueda explicarse a tecnologías de asistencia.
6. Cambiar solo la visibilidad del stage con el atributo `hidden`; añadir una regla CSS explícita `.unit-path-stage[hidden] { display: none !important; }` si el CSS existente sobreescribe el comportamiento nativo de `hidden`.
7. Mantener el comportamiento de expansión transitorio por render; no persistirlo en localStorage/IndexedDB en esta primera versión.
8. Verificar que secciones de lecciones personalizadas IA, placeholders B2 y banners sticky no reciban accidentalmente el comportamiento de las secciones oficiales si no forman parte del contrato.

#### Bloqueo antes de editar

Al 9 dic 2026, PR #1247 sigue abierta y en draft. Su diff toca `index.html` y `tests/vocabulary-review.e2e.test.cjs`; aunque el cambio de `index.html` se limita al dashboard SRS, editar el mismo archivo grande en paralelo aumenta el riesgo de conflicto y de sobrescribir cambios. Por la regla del proyecto de ramas pequeñas basadas en main actualizado, **no iniciar la modificación de runtime de la microtarea 83 hasta que #1247 se integre/cierre y se vuelva a inspeccionar main y las PR abiertas**. No crear una rama dependiente de la rama de otra PR ni asumir que #1247 ya está integrada.

La microtarea 83 queda preparada técnicamente, pero no implementada. Próxima acción: revisar estado de #1247; si está integrada, actualizar la rama de trabajo desde main y aplicar solo el cambio de markup/render/CSS descrito arriba. Si sigue abierta, continuar únicamente con inspección o tareas aisladas que no requieran `index.html`.


#### Revisión de CI — 9 dic 2026 (continuación)

- PR #1247 mantiene estado abierto y draft, con `mergeable: true`; su commit actual es `ac74da0138d5f5788b37a382b90ad523811e9b0b`.
- Para ese commit, GitHub Actions informa **Regression tests: success** y **JavaScript type checks: success**. Esto reduce el bloqueo técnico, pero no significa que la PR esté integrada.
- PR #1246 conserva el commit `ae7965b70a24c9ab0e59d547c0089cf160bf5288`; JavaScript type checks: success y Regression tests: in_progress al momento de esta revisión.
- Decisión de seguridad: no cambiar el estado de draft ni fusionar PRs en nombre del usuario. Tampoco apilar la microtarea 83 sobre la rama de #1247, porque el flujo acordado es crear la implementación desde `main` actualizado después de resolver la PR concurrente.
- Próxima acción concreta: esperar a que #1247 sea integrada o cerrada; después comparar su resultado con `main`, revisar nuevamente las PR abiertas y crear la rama de runtime desde el nuevo `main`.


#### Revisión de continuidad y CI — 9 dic 2026 (actualización)

**Estado comprobado en GitHub:**

- PR abiertas del repositorio en esta consulta: **2** — #1246 y #1247.
- #1246 sigue abierta, en draft y sin fusionar. HEAD: `d4a58cd7c8b46aa6284bb3b4506b51e6fda5099c`. Checks del HEAD: **Regression tests: success** y **JavaScript type checks: success**.
- #1247 sigue abierta, en draft y sin fusionar. HEAD: `ac74da0138d5f5788b37a382b90ad523811e9b0b`. Checks del HEAD: **Regression tests: success** y **JavaScript type checks: success**.
- #1247 continúa cambiando `index.html` y `tests/vocabulary-review.e2e.test.cjs`; #1246 cambia únicamente este documento y `tests/learning-path-collapsible-sections.e2e.test.cjs`.

**Decisión de coordinación:** los checks verdes no equivalen a integración. No se fusiona ni se cambia el estado draft sin autorización. La microtarea 83 (runtime del Path plegable) sigue bloqueada para evitar dos ramas concurrentes sobre `index.html`. Cuando #1247 se integre o cierre, volver a consultar PRs, actualizar `main`, comparar el diff y crear una rama nueva desde el HEAD actualizado.

**Próxima acción:** esperar la resolución de #1247; no crear una microtarea de runtime paralela ni duplicar las pruebas ya preparadas en la microtarea 82.



#### Revisión de continuidad y CI — 9 dic 2026 (estado actualizado)

**Consulta de GitHub posterior al registro anterior:**

- PR abiertas: **2** — #1246 y #1247; ambas siguen abiertas y en draft.
- #1246 HEAD: `625dbc1f1745d4322b8fa1a0eb19a6a89312a246`. GitHub Actions: **Regression tests: success** y **JavaScript type checks: success**.
- #1247 HEAD: `ac74da0138d5f5788b37a382b90ad523811e9b0b`. GitHub Actions: **Regression tests: success** y **JavaScript type checks: success**.
- #1246 conserva el alcance documental/test-first: `docs/UX_MODULARIZATION_STATE.md` y `tests/learning-path-collapsible-sections.e2e.test.cjs`.
- #1247 conserva cambios en `index.html` y `tests/vocabulary-review.e2e.test.cjs`.

**Corrección de continuidad:** el registro anterior indicaba que Regression tests de #1246 seguía en ejecución y citaba el HEAD anterior `d4a58cd7c8b46aa6284bb3b4506b51e6fda5099c`. Ese estado quedó superado por el HEAD `625dbc1...`, cuyos dos checks ya terminaron correctamente.

**Decisión:** CI verde no equivale a merge. No cambiar estado draft ni fusionar PRs sin autorización. La microtarea 83 continúa bloqueada mientras #1247 siga abierta, porque comparte `index.html`; no crear ramas apiladas ni repetir trabajo test-first.

**Siguiente paso real:** esperar a que #1247 se integre o cierre. Después consultar de nuevo PRs, inspeccionar `main` actualizado y el diff exacto antes de crear una rama nueva para la microtarea 83. No se crea trabajo artificial mientras no haya una tarea aislada que aporte valor sin tocar archivos protegidos.

## Microtarea 83 — implementación del Path plegable (9 dic 2026)

**Estado:** implementación inicial preparada en rama nueva desde el `main` actualizado tras fusionar #1247.

- Base: `5842b60e3ee0bb9e8e7eef8cdb1519ef39a84753` (merge de #1247).
- Rama: `feat/guardi-collapsible-learning-path-20261209`.
- Archivos: `index.html`, `styles.css`, `tests/learning-path-collapsible-sections.e2e.test.cjs` y este documento.
- El banner y el botón de herramientas permanecen visibles; solo se oculta el stage.
- La sección que contiene `currentUnit` inicia abierta y no admite colapso; las demás inician cerradas y se pueden abrir/cerrar independientemente.
- El botón disclosure expone `aria-expanded`, `aria-controls`, nombre accesible con sección/rango y `aria-disabled=true` para la sección actual. Enter y Espacio usan la activación nativa de button.
- El ID del stage deriva del nivel y número de sección. No se añade persistencia local.
- Si no hay unidad actual (por ejemplo, nivel completado), la primera sección inicia abierta pero sigue siendo plegable.
- Se mantienen intactos el cálculo de `currentUnit`, los nodos de 56 px, el salto de emergencia, las herramientas, la navegación y el algoritmo de scroll.
- Se añade regla CSS explícita para que `hidden` no sea anulado por estilos de layout.

**Verificación:** el E2E específico `learning-path-collapsible-sections.e2e.test.cjs` pasó en CI para el commit `6c0110b`. Typecheck e informes de calidad offline también pasaron. La regresión general detectó un fallo de contrato de hash CSS en `tests/curriculum-extraction.test.js`: los estilos nuevos del disclosure cambiaron el hash de `styles.css` de `7800ca18` a `747e03d2`. Se actualizó el hash esperado en el commit `aa93c7b`; falta esperar y revisar la nueva ejecución completa de CI. No declarar esta microtarea terminada hasta que esa ejecución pase. El contrato E2E se incorporó desde la rama documental #1246; dicha PR queda abierta y desfasada un commit, sin modificarla ni cerrarla.

**Coordinación:** #1247 fue fusionada con squash; commit `5842b60e3ee0bb9e8e7eef8cdb1519ef39a84753`. La consulta posterior mostró #1246 como única PR abierta; no se fusiona ni cierra sin autorización.

- Se añadió un paso explícito en `.github/workflows/regression.yml` para ejecutar `tests/learning-path-collapsible-sections.e2e.test.cjs`. Antes de este cambio, el workflow no incluía ese archivo; por tanto, los checks verdes de #1246 no habían ejecutado el contrato nuevo.


## Registro de continuidad — validación de microtarea 83 (9 dic 2026)

**Estado:** corrección de una prueba de integridad; nueva CI pendiente.

- Commit revisado: `6c0110b058757852d8378fbf2e2a668900e91a4a`.
- Comprobaciones aprobadas en ese commit: `typecheck`, `Offline quality reports` y el paso E2E `Run collapsible learning path browser tests`.
- La regresión general falló en `tests/curriculum-extraction.test.js`, prueba `the extracted stylesheet stays linked and its canonical content hash remains pinned`.
- Causa exacta: el test esperaba `7800ca18`, correspondiente al CSS anterior; el CSS de la rama produjo `747e03d2` por las nuevas reglas de disclosure del Path. La comparación de `styles.css` contra `main` confirmó que el cambio de hash corresponde al bloque nuevo `.unit-path-stage[hidden]`, `.unit-section-toggle` y estados de foco/disabled; no se modificó el contenido curricular.
- Corrección aplicada: commit `aa93c7b6379f49162f93fe1aef9e8defe09f68ff`, actualiza el hash contractual a `747e03d2` en `tests/curriculum-extraction.test.js`. No cambia el CSS ni el comportamiento de la aplicación.
- PR #1248 permanece abierta y en draft. No fusionar hasta que la nueva ejecución de regresión, typecheck y quality reports quede aprobada.
- Un workflow separado `compare-tts-en-it-fr.yml` había mostrado un fallo en el mismo head anterior; no se ha establecido que sea causado por esta microtarea. Revisar su estado/alcance antes de considerar la PR lista para integrar.

### Próximo paso

Consultar los checks del nuevo HEAD `aa93c7b`. Si la regresión vuelve a fallar, inspeccionar el error real antes de modificar nada. Si todos los checks requeridos pasan, revisar el diff final, actualizar este registro con resultados y dejar la PR lista para revisión; no fusionarla automáticamente.

## Reconciliación documental — microtarea 84 (9 dic 2026)

**Estado:** historial preservado y actualización de implementación incorporada; validación global de CI aún en curso.

- Se conserva íntegramente el documento de continuidad de la rama #1246 (auditoría UX, microtareas y decisiones históricas).
- Se incorpora el registro de implementación de la microtarea 83 y la corrección del hash CSS desde la rama #1248, sin sustituir el historial anterior.
- Las dos ramas quedan con la misma versión reconciliada de este documento para evitar que una futura integración restaure un estado documental antiguo.
- La prueba E2E compartida se normaliza a la versión de #1248, que comprueba explícitamente que el control de la sección actual está deshabilitado y permanece expandido. Se conserva la cobertura de secciones plegables, teclado, herramientas, salto de emergencia y salto a la unidad actual.
- En la ejecución de regresión del HEAD `21d75d4fbdfb5d92b4ef4af4c79c0954d1a85df5`, el paso E2E del Path figura como completado con éxito. El job `test` seguía `in_progress`, con el paso `Run local quality tests` en ejecución y pasos posteriores pendientes. El job `Offline quality reports` terminó con éxito. No se declara la regresión completa aprobada.
- No se fusionó, cerró ni cambió el estado draft de ninguna PR. No se modificaron currículos, audio ni motores de aprendizaje.

**Siguiente paso:** esperar el resultado final de CI en #1248, inspeccionar cualquier fallo por su log y revisar el diff final de ambas PR antes de solicitar revisión o integración.


## Coordinación de PR — cierre de #1246 (10 dic 2026)

**Estado:** #1246 cerrada sin fusionar por decisión de mantenimiento; #1248 continúa como PR principal de la implementación del Path plegable.

- Se verificó que #1246 estaba abierta, en draft y contenía únicamente `docs/UX_MODULARIZATION_STATE.md` y `tests/learning-path-collapsible-sections.e2e.test.cjs`.
- Esos dos archivos ya estaban reconciliados e idénticos en #1248; la implementación runtime y los cambios de integración de pruebas están en #1248.
- Se cerró #1246 sin fusionarla. Sus commits e historial siguen disponibles en GitHub; no se borraron ramas ni contenido.
- #1248 permanece abierta, en draft y sin fusionar. Es la única PR que debe seguirse para esta implementación.
- No se considera aprobada para merge hasta que finalice la regresión completa y se revisen los checks requeridos.

**Siguiente paso:** continuar supervisando la ejecución de CI de #1248; el job `test` todavía estaba en curso y el paso `Run real-browser end-to-end tests` seguía ejecutándose al registrar esta nota.


## Validación de CI — microtarea 85 (10 dic 2026)

**Estado:** checks aprobados en el HEAD `84bf845feb3bee02bafc2ddeb1b61e37caab6dd5`; revisión del diff completada. La PR sigue en draft y no se ha fusionado.

- `typecheck`: success (workflow run `48436409355`).
- `test`: success (workflow run `48436409424`).
- `Offline quality reports`: success (workflow run `48436409424`).
- Dentro de la regresión general también pasaron `Run collapsible learning path browser tests`, `Run real-browser end-to-end tests`, `Run assessment page browser tests` y `Run regression tests`.
- Se revisaron los siete archivos del diff. El cambio de runtime queda limitado a la creación del control de disclosure y el ocultamiento/visualización del stage; los estilos se limitan al estado oculto y al foco/controles. La prueba E2E cubre estado inicial, accesibilidad, teclado, herramientas en secciones plegadas, salto de emergencia y retorno a la unidad actual.
- El test Phase 4 existente ahora expande explícitamente la segunda sección antes de verificar el sticky handoff, adaptándose al comportamiento plegado.
- La rama está 12 commits por delante y 0 por detrás de `main`; base `5842b60e3ee0bb9e8e7eef8cdb1519ef39a84753`.
- No se tocaron currículos, audio, IndexedDB, SM-2 ni Service Worker.
- No se fusiona automáticamente: mantener #1248 en draft hasta revisión final y decisión de integración.

**Siguiente paso:** registrar esta validación y ejecutar nuevamente CI para el nuevo commit documental; después comprobar los checks de ese HEAD antes de cambiar el estado de la PR.


## Integración de Path plegable — microtarea 86 (10 dic 2026)

**Estado: completada e integrada en `main`.**

- Se verificó nuevamente la PR #1248 antes de integrar: abierta, mergeable y con 13 commits sobre la base revisada.
- Los workflows del HEAD `377ec1585436b6211c61f4b8c4916a23b003388a` terminaron con éxito: `JavaScript type checks` y `Regression tests`. La regresión incluyó las pruebas E2E del Path plegable, navegador real y evaluación.
- Se cambió la PR de draft a ready-for-review y se integró mediante squash merge, usando el HEAD esperado para evitar integrar una revisión distinta.
- GitHub confirmó `merged: true`. Commit de integración: `a5af7c141f3f75a95b6a4037c7e7ea761c9e1850`.
- PR #1248 queda cerrada y fusionada. La PR #1246 continúa cerrada sin merge.
- El comportamiento plegable queda en `main`. No se modificaron currículos, audio, IndexedDB, SM-2 ni Service Worker en esta integración.

### Próximo paso

Comenzar la fase de modularización real con una microtarea de solo lectura: inventariar la estructura de `index.html`, identificar bloques y dependencias, y proponer el primer límite de extracción sin modificar código. No iniciar extracción hasta documentar riesgos y pruebas de regresión.


## Inventario inicial de `index.html` — microtarea 87 (10 dic 2026)

**Estado: auditoría de solo lectura completada; no se modificó código de la aplicación.**

- Versión inspeccionada en `main`: blob `8a7ba56378b2f6066fa6dc7f815bc9f7ebb0e722`.
- Tamaño: aproximadamente 1,986,182 caracteres y 21,409 líneas.
- La página ya carga módulos externos para Gemini, gestión de idioma, namespace de progreso, currículos A1/A2 y su loader, audio, pronunciación, conversación, historial, actividad, audio offline, aprendizaje adaptativo y práctica de escritura.
- Hay una hoja de estilos externa (`styles.css`) y un bloque `<style>` adicional de aproximadamente 14,149 caracteres / 93 líneas.
- El script inline principal comienza en la línea 589 y ocupa aproximadamente 1,902,306 caracteres / 20,374 líneas; concentra la mayor parte del archivo y contiene lógica de aplicación, lecciones, progreso, evaluación y renderizado.
- Después del script principal existen dos IIFE inline más pequeños: traducción contextual (aprox. 15,519 caracteres / 256 líneas, desde la línea 20,976) y traducción al tocar palabras (aprox. 9,005 caracteres / 168 líneas, desde la línea 21,233). Aunque están delimitados, consultan APIs globales de idioma, currículo, lecciones y audio; no deben extraerse sin mapear sus dependencias y orden de carga.
- Se detectaron IDs repetidos en el texto fuente (`actionArea`, `pronunciationStatus`, `textAnswer`). El recuento estático puede incluir plantillas HTML generadas desde JavaScript, por lo que no se declara todavía un defecto DOM. Debe comprobarse en runtime antes de corregirlos.

### Evaluación y siguiente microtarea

No conviene empezar por mover el script principal de casi 1.9 MB: el acoplamiento y el riesgo de regresión son elevados. El primer candidato de extracción a estudiar es el subsistema de traducción contextual/tap-to-translate, por estar agrupado en dos IIFE al final del documento; antes hay que documentar con precisión sus globals, eventos, DOM requerido, orden de inicialización, audio y pruebas existentes. La próxima microtarea será ese mapa de dependencias, todavía sin cambios de runtime.


## Mapa de dependencias de traducción contextual — microtarea 88 (10 dic 2026)

**Estado: mapa estático completado; no se modificó código de runtime.**

### Subsistema A: frase interactiva y burbuja de traducción (primer bloque inline, aprox. líneas 20,976–21,231)

- API global expuesta: `window.getTapTranslationVocabulary`, `window.renderTapTranslationSentence`, `window.parseTapTranslationPrompt`, `window.parseTapMeaningPrompt`.
- Dependencias de idioma/currículo: `LanguageManager.getActiveLanguage/getLocale`, `getLearningLevels`, `CurriculumLoader.adaptVocabulary`, `CourseData.levels` (fallback legacy solo para indonesio), `LessonEngine.currentUnit`.
- DOM requerido: `#tapTranslationBubble`, `#tapTranslationText`, `#tapTranslationSave`; la frase renderizada usa `.tap-translation-word` y `.tap-translation-speaker`.
- Interacciones: click delegado, Enter/Espacio, Escape, pointerdown en `#actionArea`, resize/scroll, posicionamiento con viewport y restauración de foco. El botón de guardar llama `SRSEngine.markForReview` y opcionalmente `App.updateSrsView`; el audio llama `AudioEngine.speak`.
- La burbuja registra listeners una sola vez con `data-initialized` al DOMContentLoaded (o inmediatamente si el documento ya está listo).

### Subsistema B: popup de significado al tocar texto (segundo bloque inline, aprox. líneas 21,233–21,400)

- Dependencias de idioma/currículo: `LanguageManager`, `window.getTapTranslationVocabulary`, `CurriculumLoader.adaptVocabulary` a través del proveedor compartido; reconstruye el índice antes de buscar.
- DOM requerido: `#wordMeaningPopup`, `#wordMeaningTerm`, `#wordMeaningText`, `#wordMeaningExample`, `#wordMeaningClose`, `#wordMeaningSave`.
- Captura texto con `document.caretRangeFromPoint` o `caretPositionFromPoint`; usa `Node.TEXT_NODE`, zonas `#exerciseArea, #dictContainer, #chatBox, .flashcard` y elementos textuales concretos.
- Interacciones: click en texto, cierre con Escape/botón, foco/restauración, actualización del índice; expone `window.refreshWordTranslationIndex` para vocabulario añadido dinámicamente. Guardar usa `SRSEngine.markForReview` y opcionalmente `App.updateSrsView`.

### Orden de carga y riesgos

- Los dos bloques son IIFE inline al final de `index.html`, después del script principal y antes de los scripts externos de conversación/historial/actividad/audio offline/aprendizaje adaptativo/escritura.
- La inicialización se aplaza a DOMContentLoaded mientras el parser sigue cargando los scripts externos posteriores. No cambiar el orden sin pruebas de arranque: el popup puede consultar globals y la interfaz puede crear contenido dinámico.
- El primer bloque contiene las funciones de renderizado usadas por el script principal; el segundo consume el proveedor global del primero y publica el hook de refresco. Por eso no son dos módulos completamente independientes.
- Los dos subsistemas comparten SRS, App y LanguageManager de forma opcional o directa. El audio solo pertenece al renderizado de frase del subsistema A; no debe arrastrarse al módulo del popup B.
- El popup B construye su índice al iniciar y lo refresca al click y mediante `refreshWordTranslationIndex`; no eliminar ni renombrar ese contrato sin localizar los consumidores.

### Pruebas existentes localizadas

- `tests/pt-br-audio-tap.test.cjs`: prueba aislada del proveedor de vocabulario, renderizado de frases PT-BR y apertura de la burbuja.
- `tests/learning-screen-phase-5b.e2e.test.cjs`: interacción real, teclado, foco y actualización de índice para contenido dinámico.
- `tests/browser-e2e.test.cjs`: cobertura de frase interactiva y popup de significado.
- `tests/vocabulary-review.e2e.test.cjs`: guardar palabra desde la frase y flujo SRS.
- `tests/regression.test.cjs`: contratos estructurales de popup, caret API y hook de refresco.
- `tests/indonesian-language-markup.test.cjs`: locale neutral, traducción y ejemplos multilingües.
- `tests/curriculum-extraction.test.js`: protege explícitamente código de traducción/SRS durante extracción curricular.

### Límite recomendado para la primera extracción

Extraer primero el bloque B (popup de significado al tocar texto) a un archivo dedicado, conservando exactamente el contrato `window.refreshWordTranslationIndex` y la inicialización DOMContentLoaded. No mover todavía el proveedor `getTapTranslationVocabulary`, el renderizador de frases ni la burbuja A, porque B depende de ese proveedor y el bloque A contiene APIs consumidas desde el script principal. La extracción debe ser un movimiento mecánico sin cambios de lógica, con inclusión explícita del nuevo script en `index.html` y revisión del Service Worker/precache para que funcione offline. Antes de abrir PR, localizar el manifiesto/precache y los tests que asumen bloques inline.

**Siguiente microtarea 89:** auditoría de solo lectura del Service Worker/precache, scripts incluidos en el despliegue y fixtures de pruebas que leen `index.html`; confirmar cómo registrar un nuevo archivo JS sin romper offline ni CI. No extraer código todavía.


## Auditoría de despliegue offline y pruebas consumidoras — microtarea 89 (10 dic 2026)

**Estado: auditoría de solo lectura completada; sin cambios en runtime ni Service Worker.**

- El Service Worker activo es `service-worker.js`; la lista `ASSETS` precarga los scripts de aplicación y currículos. Actualmente incluye `conversation-engine.js`, `study-history.js`, `study-activity.js`, `adaptive-learning.js`, `writing-practice.js`, `audio-engine.js` y `pronunciation-engine.js`, pero no existe aún un archivo dedicado para el popup de significado.
- La prueba `tests/service-worker-install.test.cjs` comprueba que todos los recursos locales de `ASSETS` existen en el repositorio. Si se crea el nuevo JS, deberá añadirse al precache y esta prueba verificará su existencia.
- `tests/regression.test.cjs` carga y analiza los scripts inline extraídos de `index.html`; también protege la lista de assets precargados. Hay que añadir una comprobación del nuevo `<script src>` y mantener el parseo del resto de bloques.
- `tests/pt-br-audio-tap.test.cjs` encuentra el script inline que contiene `window.getTapTranslationVocabulary`; no se debe mover ese proveedor ni el primer subsistema en esta extracción.
- `tests/learning-screen-phase-5b.e2e.test.cjs` verifica apertura, teclado, foco y refresco de vocabulario dinámico. `tests/browser-e2e.test.cjs` y `tests/vocabulary-review.e2e.test.cjs` cubren interacción y guardado SRS. `tests/indonesian-language-markup.test.cjs` verifica locale y ejemplos dinámicos.
- `tests/curriculum-extraction.test.js` protege explícitamente IndexedDB, SRS, backup y código de traducción; debe seguir pasando sin cambios funcionales.
- El Service Worker usa caché versionada (`bahasa-studio-v3.8.168` en la versión inspeccionada). No cambiar la versión/cache name salvo que la política de despliegue lo requiera; el nuevo archivo sí debe estar en `ASSETS` para disponibilidad offline.
- La prueba de instalación usa una lista ASSETS dinámica y comprueba cada ruta, mientras que `tests/regression.test.cjs` mantiene una lista explícita de assets críticos; ambos contratos deben actualizarse de forma coherente.

### Secuencia segura propuesta para la extracción

1. Crear `word-meaning-popup.js` copiando mecánicamente el segundo IIFE, manteniendo la misma API global `window.refreshWordTranslationIndex`, selectores DOM, eventos, comportamiento de foco y dependencias.
2. Sustituir solo ese bloque inline por `<script src="./word-meaning-popup.js"></script>` en la misma posición relativa (después del script principal y antes de scripts externos posteriores), para preservar el orden de carga.
3. Añadir `./word-meaning-popup.js` a `service-worker.js` dentro de `ASSETS` y actualizar las aserciones explícitas de `tests/regression.test.cjs`.
4. Adaptar las pruebas que extraen código inline: la nueva lógica debe cargarse desde el archivo externo en los harnesses pertinentes; no debilitar ni borrar pruebas existentes.
5. Ejecutar suite específica, regresión completa, typecheck y pruebas E2E; revisar que el nuevo JS se sirve y funciona tras instalar/actualizar la app offline.

**Decisión:** el primer candidato sigue siendo el subsistema B (popup de significado). La auditoría confirma que el riesgo offline es controlable, pero también que los tests tienen acoplamiento al HTML inline. La próxima microtarea puede preparar la extracción en una rama/PR pequeña, sin mezclar cambios de currículo, SRS ni audio.


## Extracción del popup de significado — microtarea 90 (10 dic 2026)

**Estado: implementación preparada en rama; pendiente de CI y revisión antes de integrar.**

- Se crea `word-meaning-popup.js` mediante extracción mecánica del segundo IIFE inline de `index.html`; no se cambia la lógica, los selectores, el contrato `window.refreshWordTranslationIndex`, el flujo SRS, ni la inicialización DOMContentLoaded.
- `index.html` carga el nuevo archivo en la misma posición relativa: después del proveedor/renderizador de traducción interactiva y antes de `conversation-engine.js` y los demás módulos posteriores.
- `service-worker.js` incorpora el nuevo recurso a `ASSETS` para instalación y disponibilidad offline. Se conserva la versión de caché existente; la instalación ya actualiza los recursos con recarga de red.
- Las pruebas de regresión pasan a analizar el archivo extraído como JavaScript independiente y mantienen las aserciones de comportamiento. La prueba de extracción curricular comprueba ahora el nuevo archivo sin afirmar que el código permanezca inline. La prueba de instalación verifica el precache del módulo.
- No se mueve `getTapTranslationVocabulary`, `renderTapTranslationSentence`, la burbuja de frase interactiva ni código de audio. No se modifican currículos, IndexedDB, SRS ni motores de audio.

### Archivos afectados

- `index.html`
- `word-meaning-popup.js` (nuevo)
- `service-worker.js`
- `tests/regression.test.cjs`
- `tests/curriculum-extraction.test.js`
- `tests/service-worker-install.test.cjs`
- `docs/UX_MODULARIZATION_STATE.md`

### Verificación pendiente

- Typecheck y validación sintáctica.
- Regresión completa y prueba de instalación del Service Worker.
- Pruebas Chromium de traducción al tocar palabras, guardado SRS, teclado/foco y contenido dinámico.
- Confirmar que el archivo nuevo se solicita correctamente y está disponible tras instalar la app offline.

**Siguiente microtarea 91:** revisar resultados CI y, si todo pasa, integrar esta extracción; luego elegir el siguiente límite modular pequeño sin tocar el script principal masivo.


### Resultado CI inicial y corrección — microtarea 91

- Typecheck: aprobado.
- Regresión principal: 86/86 aprobadas.
- Informes offline: aprobados.
- Suite `indonesian-language-markup`: detectó dos aserciones que aún buscaban `termNode.lang` y `original.lang` dentro de `index.html`.
- Diagnóstico: pruebas desactualizadas por la extracción, no un fallo del comportamiento del módulo. La prueba se actualizó para inspeccionar el contenido combinado de `index.html` y `word-meaning-popup.js`, conservando la verificación del locale dinámico.
- El job se detuvo tras ese fallo, por lo que varias pruebas posteriores quedaron omitidas y aún deben ejecutarse en la siguiente ronda de CI.
- No integrar hasta que la nueva ejecución confirme regresión completa, suite de marcado multilingüe, instalación offline y pruebas de navegador.


### Ajuste de artefacto de vista previa — microtarea 91 (10 dic 2026)

- La nueva ejecución de regresión superó sintaxis, regresión principal, marcado multilingüe, instalación del Service Worker y las pruebas de Path plegable.
- Falló únicamente el contrato de cobertura del artefacto de vista previa: el workflow empaquetaba los scripts referenciados por `index.html`, pero no incluía el nuevo `word-meaning-popup.js`.
- Se corrigió `.github/workflows/regression.yml` en esta misma rama para incluir el módulo en la lista del artefacto descargable. Commit: `f563908b27cc6904e3b74a9786ef002c29866b04`.
- La suite se detuvo en ese fallo, por lo que los pasos posteriores quedaron omitidos. La nueva CI del commit correctivo debe confirmar la suite completa, pruebas E2E y paquete de vista previa antes de integrar.
- No se modificó el comportamiento de la aplicación ni el contenido curricular.


### Corrección adicional de pruebas — microtarea 91 (10 dic 2026)

- La CI posterior superó 104 pasos y falló en `tests/curriculum-extraction.test.js`: la prueba ya comprobaba el nuevo `<script src>` y `buildTapTranslationIndex`, pero el archivo de prueba no había cargado `word-meaning-popup.js` en una variable local.
- Se añadió la lectura explícita del módulo con `fs.readFileSync(require.resolve('../word-meaning-popup.js'), 'utf8')`; no se cambió el código de producción ni se debilitó la aserción.
- Commit correctivo: `7f7b720f416a92eb9c1b3fc3b94099fed7587a01`.
- **Estado:** nueva ejecución de CI pendiente. La PR #1250 permanece en draft y no debe fusionarse hasta que todas las pruebas omitidas por el fallo anterior se ejecuten y pasen, incluidas accesibilidad, interacción móvil, E2E y paquete de vista previa.


### Cierre confirmado de microtarea 91 — PR #1250 integrada (10 dic 2026)

**Estado: COMPLETADA Y FUSIONADA.**

- La CI final del commit `57c2ad386a83e473504bedc0a1b261d0106e96c6` terminó con éxito en ambos trabajos: `test` y `Offline quality reports`.
- Se ejecutaron y aprobaron todos los pasos del job `test`, incluidos regresión, marcado multilingüe, instalación offline, integridad curricular, accesibilidad/interacción móvil, E2E de navegador y empaquetado de vista previa.
- La revisión de hilos no encontró comentarios pendientes.
- La PR #1250 se marcó como lista y se integró mediante squash.
- Commit de merge en `main`: `139076775210990c29c15a6bb773365659cba0be`.
- La PR #1249 permanece cerrada como duplicada; #1250 queda cerrada como integrada.
- Se conserva el alcance: extracción del popup de significado a `word-meaning-popup.js`, con precache offline y sin cambios curriculares, audio, IndexedDB o SRS.

**Siguiente paso:** verificar `main` tras la integración y auditar el siguiente límite modular candidato antes de crear otra microtarea. No extraer otro bloque grande sin revisar dependencias y pruebas acopladas.


## Microtarea 92 — auditoría inicial del subsistema A de traducción contextual (10 dic 2026)

**Estado: auditoría de solo lectura iniciada; no se modificó runtime.**

### Confirmaciones
- Tras integrar #1250, el único bloque contextual inline restante es el subsistema A, de unas 250 líneas: proveedor de vocabulario, selección de candidatos, renderizado de frases, parseo de prompts y burbuja interactiva.
- Expone cuatro contratos globales: `window.getTapTranslationVocabulary`, `window.renderTapTranslationSentence`, `window.parseTapTranslationPrompt` y `window.parseTapMeaningPrompt`.
- El proveedor depende de `LanguageManager`, `getLearningLevels` y `CurriculumLoader.adaptVocabulary`; la selección de candidatos añade `LessonEngine.currentUnit` y un fallback legacy limitado a indonesio (`CourseData.levels`).
- El renderizado produce botones accesibles `.tap-translation-word`, control de audio `.tap-translation-speaker` y llama a `AudioEngine.speak` desde el markup generado.
- La burbuja requiere `#tapTranslationBubble`, `#tapTranslationText` y `#tapTranslationSave`; gestiona click delegado, Enter/Espacio, Escape, pointerdown en `#actionArea`, resize/scroll, posicionamiento y restauración de foco. El guardado depende de `SRSEngine.markForReview` y opcionalmente `App.updateSrsView`.
- La inicialización depende de DOMContentLoaded y del orden de carga; el script externo de `word-meaning-popup.js` ya se carga inmediatamente después de este bloque, por lo que su proveedor global debe seguir disponible antes de inicializar el popup.

### Acoplamientos de pruebas detectados
- `tests/pt-br-audio-tap.test.cjs` extrae el módulo buscando el `<script>` inline que contiene `window.getTapTranslationVocabulary`; habrá que cambiar el harness para leer el archivo externo.
- `tests/indonesian-language-markup.test.cjs` localiza por offsets dentro de `index.html` `function translationCandidates(sourceLanguage)` y `window.parseTapTranslationPrompt`; deberá inspeccionar el módulo externo sin perder sus aserciones de idioma neutral y fallback indonesio.
- `tests/learning-screen-phase-5b.e2e.test.cjs` y `tests/vocabulary-review.e2e.test.cjs` consumen `window.renderTapTranslationSentence` en Chromium; deben seguir probando el contrato público y la carga del archivo.
- `tests/written-response.test.cjs` también protege la presencia/uso de `renderTapTranslationSentence`.
- La búsqueda de código encontró consumidores adicionales en pruebas, pero no se considera inventario completo: antes de mover el bloque hay que buscar todos los cuatro símbolos y revisar referencias dinámicas/plantillas dentro de `index.html`.

### Decisión provisional
No extraer todavía. La siguiente microtarea debe completar el inventario de consumidores de los cuatro contratos, confirmar el orden de carga y revisar si el fallback indonesio está protegido por pruebas dedicadas. Mantener la extracción mecánica; no refactorizar algoritmo, vocabulario, audio ni UI en el mismo PR.


### Microtarea 92 — segunda pasada: inventario de contratos y fallback (10 dic 2026)

**Estado: auditoría ampliada; runtime sin cambios.**

#### Consumidores confirmados en `index.html`
- El script principal consume `window.parseTapMeaningPrompt` y `window.renderTapTranslationSentence` al renderizar ejercicios con significado (aprox. líneas 18575–18577).
- También consume `window.parseTapTranslationPrompt` y `window.renderTapTranslationSentence` al renderizar ejercicios de traducción (aprox. líneas 18614–18618).
- Los cuatro contratos se definen en el bloque A (aprox. líneas 20985–21104). El archivo `word-meaning-popup.js` se carga inmediatamente después del bloque A (línea 21233); por tanto, el proveedor `getTapTranslationVocabulary` debe existir antes de que el popup inicialice y construya su índice.
- El contrato `window.parseTapMeaningPrompt` no aparece en resultados de búsqueda de código fuera de `index.html`/documentación, pero su consumidor inline sí está confirmado; la búsqueda de GitHub no sustituye la inspección completa del archivo.

#### Fallback legacy indonesio
- `translationCandidates('es')` agrega ejercicios authored de `CourseData.levels` solo cuando el idioma activo es `id`; filtra el tipo `translate_es_id`, parsea el prompt y usa `answer` como destino.
- El filtro especial de B2 conserva únicamente IDs `b2_u1`–`b2_u60`. No se aplica a otros idiomas.
- El fallback existe para frases cuyo texto fuente no está representado como una entrada exacta de vocabulario. El registro histórico relacionado está en `docs/TAP_TRANSLATION_PENDING_REVIEW.md`; sus equivalencias están descritas como pendientes de revisión lingüística, no como traducciones certificadas.
- No se encontró una prueba dedicada que ejecute `translationCandidates` y demuestre que una frase legacy indonesa se convierte en un botón traducible, ni que el mismo fallback quede excluido para otros idiomas. La prueba actual `tests/indonesian-language-markup.test.cjs` solo comprueba estructuralmente que existe la condición `activeLanguage === 'id'` y los campos neutrales; no valida el comportamiento del fallback.

#### Matriz de consumidores/pruebas
- `tests/pt-br-audio-tap.test.cjs`: extrae el script inline por `window.getTapTranslationVocabulary`; el harness valida vocabulario PT-BR, renderizado y apertura de burbuja. Debe pasar a cargar el módulo externo cuando se extraiga.
- `tests/indonesian-language-markup.test.cjs`: corta el texto de `index.html` por offsets de `translationCandidates` y `parseTapTranslationPrompt`; habrá que inspeccionar el archivo del módulo externo conservando las aserciones actuales y añadiendo una prueba de comportamiento del fallback.
- `tests/learning-screen-phase-5b.e2e.test.cjs` y `tests/vocabulary-review.e2e.test.cjs`: consumidores Chromium del contrato público; no deben acoplarse al archivo físico, sino comprobar que la API está disponible tras cargar la aplicación. La segunda prueba además valida guardado SRS de una palabra.
- `tests/written-response.test.cjs`: aserción estructural de presencia de `renderTapTranslationSentence`; debe apuntar a la fuente modular después de la extracción, sin eliminar la protección.
- `word-meaning-popup.js`: dependencia de runtime directa del proveedor global `window.getTapTranslationVocabulary`; su orden de carga debe mantenerse.

#### Decisión técnica actualizada
No extraer aún. Antes de crear la rama de extracción, añadir una prueba de comportamiento del fallback legacy indonesio y una prueba de aislamiento que demuestre que no se filtra a PT-BR/otros idiomas. Después, preparar una extracción mecánica del bloque A con carga en la misma posición relativa, precache del Service Worker y actualización de los harnesses que hoy leen el script inline. No cambiar algoritmo, contenido, audio, UI ni contratos públicos en esa PR.


### Microtarea 93 — cobertura de comportamiento del fallback legacy indonesio (10 dic 2026)

**Estado: completada; PR #1251 fusionada.**

- PR: https://github.com/luisequeira612-commits/bahasa-studio/pull/1251
- Rama: `test/indonesian-tap-legacy-fallback-20261210`.
- Commit de corrección de harness: `4d962db69aee9dbe809ff62ad462d0f6ac998bc9`; merge squash en `main`: `2fbff2653c7bdaa82638d8cdfbfab6f585d33692`.
- Único archivo modificado: `tests/indonesian-language-markup.test.cjs`; runtime y datos curriculares sin cambios.
- La prueba ejecuta el script inline de traducción contextual en un contexto VM aislado y verifica: respuestas authored `translate_es_id` disponibles en indonesio; exclusión de otros tipos y respuestas vacías; aislamiento del fallback frente a PT-BR; y límite B2 U1–U60 (U61 excluida).
- Se corrigió la expresión regular del harness para reconocer correctamente etiquetas `<script>` y sus cierres. La CI del HEAD final aprobó los tres checks: `test`, `typecheck` y `Offline quality reports`. No quedaron hilos de revisión pendientes; la rama estaba actualizada respecto a `main` y mergeable.

#### Siguiente microtarea 94 — preparación final de extracción del subsistema A
- Auditar los cuatro contratos públicos y todos sus consumidores, incluyendo pruebas que hoy extraen el script desde `index.html`.
- Revisar orden de carga respecto a `word-meaning-popup.js`, registro/precache del Service Worker y pruebas de navegador.
- Definir cambios mínimos a los harnesses `pt-br-audio-tap`, `indonesian-language-markup` y `written-response`; preservar las aserciones existentes.
- Todavía no modificar runtime en esta preparación. La extracción posterior debe ser mecánica, conservar APIs, comportamiento, DOM, listeners, audio y orden de carga; no mezclar refactor de algoritmo ni cambios de contenido/UI.


### Microtarea 94 — preparación final de extracción del subsistema A (10 dic 2026)

**Estado: auditoría de solo lectura completada; no se modificó runtime.**

#### Inventario de contratos y consumidores
- Definiciones dentro de `index.html`: `getTapTranslationVocabulary` (línea aprox. 20985), `renderTapTranslationSentence` (21046), `parseTapTranslationPrompt` (21095) y `parseTapMeaningPrompt` (21104).
- Consumidores del motor principal: ejercicios de significado (aprox. 18575–18577) y ejercicios de traducción (18614–18618). Ambos permanecerán en `index.html` y usarán las mismas APIs globales.
- `word-meaning-popup.js` consume `window.getTapTranslationVocabulary`; en HTML se carga inmediatamente después del bloque A. No invertir ese orden.
- E2E `tests/learning-screen-phase-5b.e2e.test.cjs` usa el renderizador real y prueba frase, palabras, speaker y locale. `tests/vocabulary-review.e2e.test.cjs` también consume el contrato. Mantener pruebas E2E como consumidoras de API, sin atarlas a la ruta del módulo.

#### Archivos de prueba que requieren adaptación
- `tests/pt-br-audio-tap.test.cjs`: extrae el bloque inline por regex y ejecuta el script en VM; deberá leer `tap-translation.js` directamente. Conservar harness de vocabulario PT-BR y apertura de burbuja.
- `tests/indonesian-language-markup.test.cjs`: actualmente concatena `index.html` y `word-meaning-popup.js`; sus aserciones de `translationCandidates` y constructor de índice usan offsets del HTML. Tras extraer, concatenar el módulo nuevo en el texto de inspección o inspeccionar explícitamente ese archivo. El harness VM debe cargar el archivo externo, no buscar un script inline. Mantener la cobertura nueva de fallback #1251.
- `tests/written-response.test.cjs`: su aserción de presencia de `renderTapTranslationSentence` está en la línea aprox. 144; debe inspeccionar el archivo del módulo nuevo o verificar el consumidor/contrato sin eliminar la protección.
- Los tests de navegador ya cargan la aplicación completa; comprobar que el módulo externo se carga correctamente en la misma posición.

#### Carga offline y alcance de la extracción
- El Service Worker real es `service-worker.js` (no existe `sw.js`). El array `ASSETS` está declarado cerca de la línea 81 y contiene `./word-meaning-popup.js`; añadir `./tap-translation.js` en ese mismo inventario para precache offline.
- El bloque A ocupa aproximadamente líneas 20980–21230 y termina justo antes de `<script src="./word-meaning-popup.js"></script>`. El nuevo archivo debe ser una IIFE autocontenida con los mismos contratos `window.*`, preservando dependencias globales y la inicialización DOMContentLoaded/readyState.
- CSS y markup de la burbuja permanecen en `index.html`; no moverlos en esta microtarea. No cambiar estilos, textos, vocabulario, algoritmos, audio, SRS ni comportamiento del popup.
- `package.json` ya incluye las pruebas unitarias y E2E correspondientes; no se requiere añadir un script de test nuevo.

#### Decisión / próximo paso
La extracción está preparada. La siguiente microtarea puede realizar una extracción mecánica en una rama pequeña: crear `tap-translation.js` copiando el IIFE actual sin reescritura; reemplazar el bloque inline por `<script src="./tap-translation.js"></script>` en la misma ubicación; añadir el archivo a `service-worker.js` ASSETS; adaptar únicamente los harnesses que leen el inline; conservar contratos, orden y pruebas existentes. Ejecutar CI completa antes del merge. No mezclar limpieza ni refactor adicional.


### Microtarea 95 — extracción mecánica de traducción contextual (10 dic 2026)

**Estado: implementación realizada en PR #1252; CI final pendiente tras corregir el artefacto de preview.**

- PR: https://github.com/luisequeira612-commits/bahasa-studio/pull/1252
- Rama: `refactor/extract-tap-translation-20261210`.
- Módulo nuevo: `tap-translation.js`. Se trasladó el IIFE que define los contratos `window.getTapTranslationVocabulary`, `window.renderTapTranslationSentence`, `window.parseTapTranslationPrompt` y `window.parseTapMeaningPrompt`.
- `index.html` conserva los consumidores inline y carga `tap-translation.js` en la posición original del bloque, inmediatamente antes de `word-meaning-popup.js`; se mantiene el orden de dependencia del proveedor de vocabulario.
- `service-worker.js` incluye el nuevo archivo en `ASSETS` y actualiza la versión del caché para que la extracción siga disponible offline.
- Harnesses adaptados: `tests/indonesian-language-markup.test.cjs`, `tests/pt-br-audio-tap.test.cjs`, `tests/regression.test.cjs` y `tests/written-response.test.cjs`. Se conserva la cobertura de fallback legacy indonesio incorporada en #1251.
- Alcance: extracción mecánica; no se modificaron algoritmos de traducción, contenido curricular, vocabulario, audio, SRS, DOM de la burbuja ni estilos.
- Archivos de PR: `index.html`, `service-worker.js`, `tap-translation.js`, cuatro harnesses de prueba y `.github/workflows/regression.yml`.
- Validación inicial del HEAD anterior: `typecheck` y `Offline quality reports` pasaron; el job `test` falló en `preview-artifact.test.cjs` porque el artefacto descargable no incluía el nuevo script. El resto de las pruebas ejecutadas antes de ese paso pasó.
- Corrección aplicada en el commit `fda7d17c611fb0bdb1070834d3c5e8d071b33f27`: se añadió `tap-translation.js` a la lista de archivos del artefacto estático en `.github/workflows/regression.yml`. La nueva ejecución de CI se encuentra pendiente/en curso; no declarar la PR lista para merge hasta que los checks del HEAD final estén verdes.

#### Siguiente paso
Esperar la CI del HEAD `fda7d17c`, revisar que regresión, typecheck y reportes offline terminen correctamente y que el PR siga mergeable. Si todo pasa, integrar #1252 con squash. Después, auditar el siguiente bloque de UI candidato antes de extraerlo; no encadenar otra extracción sin inventario de dependencias y pruebas.


### Microtarea 96 — adaptación del guardrail B2 al módulo extraído (10 dic 2026)

**Estado: corrección aplicada; CI del HEAD actual pendiente.**

- La segunda CI de #1252 confirmó que el problema del artefacto quedó resuelto y que typecheck y Offline quality reports pasaron.
- La suite quality:tests encontró un guardrail estructural que todavía buscaba el fallback indonesio dentro de index.html: tests/load-inline-b2-curriculum.test.mjs, prueba «tap translation fallback includes only implemented B2 U1–U60 authored exercises».
- El comportamiento de runtime no falló. La prueba estaba acoplada a la ubicación física anterior al refactor.
- Se adaptó loadCurricula() para leer también tap-translation.js, y la prueba ahora inspecciona el módulo extraído manteniendo las mismas garantías: fallback indonesio presente, iteración de niveles/unidades y límite B2 U1–U60.
- Commit: 4325f9867622dc35954f6b3ecf18d7972755cc79.
- CI disparada para el HEAD actual: regresión y typecheck en cola al registrar esta nota. No fusionar hasta obtener checks verdes.

#### Próximo paso
Verificar la CI de 4325f98. Si aparece otro guardrail que dependa de la ubicación inline, adaptarlo para inspeccionar el módulo nuevo sin debilitar la cobertura. Cuando todos los checks requeridos pasen, hacer squash merge de #1252 y continuar con la auditoría del siguiente bloque.



### Microtarea 97 — integración de traducción contextual y cierre de #1252 (10 dic 2026)

**Estado: completada e integrada en `main`.**

- PR #1252: https://github.com/luisequeira612-commits/bahasa-studio/pull/1252
- Rama: `refactor/extract-tap-translation-20261210`.
- HEAD validado: `adfd6384fe447158cab3225c74ef73b476acbf23`.
- Squash merge: `b2529796366a708c4ec26ec07f97cac7eee10eaa`.
- GitHub confirma PR cerrada con `merged=true`; el HEAD de `main` coincide con el commit de integración.
- Checks del HEAD final: `test` (regresión) SUCCESS, `typecheck` SUCCESS y `Offline quality reports` SUCCESS.
- Se conservan los contratos globales y el orden de carga de `tap-translation.js` antes de `word-meaning-popup.js`; el Service Worker precachea el módulo.
- Las notas de las microtareas 95 y 96 describen correctamente los problemas encontrados durante el trabajo, pero sus estados «pendiente» quedaron superados por este cierre.
- El workflow `.github/workflows/compare-tts-en-it-fr.yml` es manual (`workflow_dispatch`), no forma parte de los tres checks de esta PR. Su ejecución separada terminó en failure y no debe confundirse con la validación de #1252; revisar ese run por separado antes de volver a usar la comparación TTS.

#### Estado de fases actualizado
- Fase 1 — auditoría arquitectónica y contratos: completada en lo esencial.
- Fase 2 — extracción progresiva de componentes: en curso; #1252 integrada. Siguiente paso: inventariar el siguiente bloque UI y sus dependencias antes de abrir otra extracción pequeña.
- Fase 3 — UX móvil: pendiente; aplicar las mejoras acordadas para jerarquía visual del idioma, chips de días/XP y anillo de progreso.
- Fase 4 — validación global, documentación, rendimiento y preparación para escalar: pendiente.

**Regla para la siguiente microtarea:** no mover lógica de aprendizaje, currículo, audio o SRS; seleccionar un bloque UI autocontenido, mapear sus consumidores y pruebas, extraer mecánicamente y conservar el comportamiento. No iniciar otra extracción hasta registrar su alcance y riesgos.



### Microtarea 98 — auditoría del siguiente bloque UI candidato (10 dic 2026)

**Estado: auditoría completada; extracción todavía no iniciada.**

- Tras integrar #1252, se volvió a inspeccionar `index.html`: sigue teniendo aproximadamente 1.96 MB y un bloque inline principal de unas 20,374 líneas. Ya carga 16 módulos externos, pero conserva ese bloque monolítico.
- Siguiente candidato seleccionado: método `App.renderCourseRoute()`, aproximadamente líneas 20227–20433 de `index.html` en el HEAD revisado. Renderiza el mapa/ruta de unidades, progreso del nivel, nodos, secciones plegables y lecciones IA personalizadas.
- Tamaño y acoplamiento: unas 207 líneas. No contiene escrituras a IndexedDB ni cambios directos de currículo/SRS; consume contratos existentes y coordina con métodos de App.
- Dependencias de contexto de App detectadas: `selectedLearningLevel`, `getVisibleLearningUnits()`, `populateEmergencyUnitSelect()`, `recentlyCompletedUnitId`, `openUnitSheet()` y `updateJumpToCurrentVisibility()`.
- Dependencias globales leídas por el método: `CourseData`, `A2_RELEASE_ENABLED`, `LanguageManager`, `getCurrentLearningLevelId()`, `getUnitProgressState()`, `getEmergencyUnitSkips()`, `isUnitUnlocked()` y `CustomLessons`.
- Extracción propuesta: nuevo `course-route-view.js` con una función global que conserva el contexto mediante `call(this)`; el método de App quedaría como delegador fino. Cargar el módulo antes del bloque inline principal y añadirlo al precache de `service-worker.js`. No alterar el markup, CSS, textos, reglas de desbloqueo, progreso ni eventos.
- Pruebas a adaptar:
  - `tests/learning-screen-phase-4.test.mjs` inspecciona directamente el cuerpo del método para validar el anillo de progreso, la geometría de nodos, burbuja y títulos. Tras extraer, deberá inspeccionar el módulo nuevo y seguir comprobando que el método de App delega.
  - `tests/learning-screen-phase-4.e2e.test.cjs` y `tests/learning-path-collapsible-sections.e2e.test.cjs` ejercitan el comportamiento real en navegador; deben seguir pasando sin cambiar sus expectativas.
  - `tests/learning-path-progression.test.mjs` extrae helpers de progresión desde `index.html`, antes del bloque de audio; confirmar que la nueva carga externa no afecta su rango ni su harness.
  - Revisar además `tests/learning-screen-phase-3.test.mjs` y la lista ASSETS del Service Worker para evitar pruebas acopladas a ubicación física.
- Riesgo principal: el test estructural de fase 4 depende de que el cuerpo de renderizado esté dentro de `index.html`. Adaptarlo al módulo nuevo sin debilitar las aserciones. Las pruebas E2E son la protección de comportamiento.
- No se abrió PR ni se modificó código en esta microtarea. La siguiente tarea será la extracción mecánica aislada de este método, después de adaptar los guardrails anteriores.

#### Fases actuales
- Fase 1 — auditoría arquitectónica y contratos: completada en lo esencial.
- Fase 2 — extracción progresiva: en curso; #1252 integrada. Siguiente bloque auditado y acotado: `App.renderCourseRoute()`.
- Fase 3 — UX móvil: pendiente; después de estabilizar las extracciones, aplicar la jerarquía visual acordada para idioma, chips de días/XP y anillo de progreso.
- Fase 4 — validación global, documentación y rendimiento: pendiente.


### Microtarea 99 — extracción mecánica de `App.renderCourseRoute()` (10 dic 2026)

**Estado: implementación preparada en PR en curso; validación CI pendiente.**

- Se extrae únicamente el cuerpo de `App.renderCourseRoute()` a `course-route-view.js`, expuesto como `window.renderCourseRouteView`; el método de `App` queda como delegador mediante `.call(this)` para conservar el contexto y las dependencias existentes.
- El nuevo script se carga antes del script inline principal, sin cambiar la secuencia de inicialización de `App` ni los consumidores.
- `service-worker.js` precachea `course-route-view.js` y avanza la versión de caché a `bahasa-studio-v3.8.169`.
- `tests/learning-screen-phase-4.test.mjs` inspecciona el módulo extraído para conservar los guardrails del anillo de progreso, geometría, nodos, burbuja, secciones y ausencia de escrituras de progreso. Las E2E mantienen el comportamiento real de navegador.
- Se incorpora el nuevo módulo al artefacto estático de preview para que la descarga reproducible incluya todos los scripts requeridos.
- Alcance limitado a extracción mecánica; sin cambios intencionales a markup generado, CSS, texto, desbloqueo, progreso, currículo, audio, SRS o almacenamiento.
- No fusionar hasta que regresión, typecheck, Offline quality reports y cobertura del artefacto preview estén verdes.


### Microtarea 100 — adaptación de contratos de pruebas tras extracción (10 dic 2026)

**Estado: correcciones aplicadas en PR #1253; nueva ejecución de CI pendiente.**

- La primera regresión del branch detectó acoplamientos estructurales que todavía buscaban el renderizador dentro de `index.html`; se actualizan los harnesses para leer `course-route-view.js` y mantener las mismas aserciones de progresión, UI y geometría.
- `tests/regression.test.cjs` incorpora el nuevo módulo al entorno de sintaxis/inspección y verifica su referencia en HTML y Service Worker.
- `tests/load-inline-b2-curriculum.test.mjs` inspecciona el módulo extraído para conservar los guardrails de B2 U1–U60.
- `tests/learning-screen-phase-4.test.mjs` comprueba el contrato del módulo, el anillo y la delegación de App sin depender de su antigua ubicación física.
- Los tests PT-BR A2 y B1 dejan de fijar la versión exacta del cache namespace y aceptan cualquier patch version `3.8.x`; continúan comprobando la presencia de los assets de currículo.
- La extracción de runtime permanece mecánica; no se relajan reglas de progreso ni currículo. No fusionar hasta CI completo en el HEAD final.


### Microtarea 101 — adaptación del guardrail del selector de idioma (10 dic 2026)

**Estado: corrección aplicada en PR #1253; CI del nuevo HEAD pendiente.**

- La ejecución completa de regresión del HEAD anterior pasó sus 908 pruebas, pero el job falló después en `tests/language-manager.test.cjs`: el guardrail de la pantalla principal buscaba en `index.html` la actualización de `levelProgressPercent`, cuyo código ahora vive correctamente en `course-route-view.js` tras la extracción.
- Se actualizó el test para leer el módulo extraído y comprobar allí la misma expresión; se conserva la expectativa funcional, sin relajarla ni cambiar runtime.
- Commit de corrección: `43564066f8d804b390e06218f112ad62af2b3bd8` (HEAD de PR #1253).
- Typecheck y Offline quality reports del HEAD anterior estaban verdes; la regresión quedó bloqueada únicamente por este guardrail estructural. Esperar CI completa del nuevo HEAD antes de fusionar.


### Microtarea 102 — guardrails de liberación A2 tras extracción (10 dic 2026)

**Estado: corrección aplicada en PR #1253; CI del HEAD actualizado pendiente.**

- La nueva regresión encontró otra dependencia estructural en `tests/a2-curriculum.test.cjs`: el test de divulgación beta y liberación A2 buscaba el bloque `if (level.id === 'A2')` solo en `index.html`.
- Ese bloque está ahora en `course-route-view.js`. Se añadió el módulo extraído a la fuente inspeccionada por el test y se mantuvieron todas las aserciones originales (release flag, selector, etiqueta beta, requisitos de desbloqueo y secuencia de unidades).
- No se modificó currículo, progreso ni runtime. Commit de adaptación: `fd0ff7968d02b7b537b151e82784a9e962183a2f`.
- Repetir CI completa en el nuevo HEAD; no fusionar hasta que todos los checks requeridos estén verdes.


### Microtarea 103 — guardrail B1 del aviso de desarrollo B2 (10 dic 2026)

**Estado: corrección aplicada en PR #1253; pendiente CI del nuevo HEAD.**

- La regresión del HEAD `275b99c662d759d9e6c544e9f682be7bc5824efb` completó 34/35 grupos del job de tests. Falló únicamente `tests/b1-curriculum-readiness.test.cjs`: el test de progresión B1/B2 buscaba en `index.html` la condición que muestra el aviso cuando B2 está incompleto.
- La condición vive en `course-route-view.js` tras la extracción de `App.renderCourseRoute()`. Se cambió solo la fuente inspeccionada por esa aserción; se conserva la expresión completa y la comprobación del selector `unit-path-coming-soon`, junto con las pruebas de desbloqueo secuencial B1/B2.
- No se modificó runtime, currículo ni reglas de progresión. Commit: `bf4b6e730e8d32d4c2801c0b6e8d1c16c6693f17`.
- En el HEAD anterior, typecheck y Offline quality reports estaban verdes; la regresión falló solo por este guardrail estructural. Esperar nueva CI completa del HEAD actualizado antes de fusionar.


### Microtarea 104 — precisión del patrón B2 en guardrail B1 (10 dic 2026)

- La CI del HEAD `757dd86881d48ead121d5c7c3a378ce714d0da8b` confirmó typecheck y Offline quality reports verdes; regresión falló solo en la aserción del aviso B2 del test B1.
- El test ya inspeccionaba `course-route-view.js`, pero la regex introducida en microtarea 103 tenía un paréntesis de cierre y un espacio extra respecto a la condición real `... : 60)) {`. Se corrigió únicamente el patrón para reflejar exactamente el código fuente; no se cambió ni omitió ninguna aserción de progresión ni runtime.
- Commit: `7cfa80019ef1abf16788b427243310f6dcf6eff0`. Esperar CI completa del HEAD resultante antes de fusionar #1253.


### Microtarea 105 — guardrail de catálogo tras extracción de ruta (10 dic 2026)

- La regresión falló en `tests/curriculum-release-gates.test.cjs`: una aserción buscaba la declaración `visibleUnits` dentro de `index.html`, aunque la función renderizadora ya fue extraída a `course-route-view.js`.
- Se cambió solo el archivo inspeccionado por esa aserción. Se conserva la expresión completa `const visibleUnits = level ? this.getVisibleLearningUnits(level) : [];` y el resto de las protecciones de liberación curricular.
- No se alteró comportamiento de runtime ni contenido. Commit: `786c7dc70fb6eb10b5c739c3a646503ab89acbc9`.
- Esperar CI completa del nuevo HEAD antes de integrar #1253.


### Microtarea 106 — historial de estudio desacoplado (10 dic 2026)

- **Estado:** implementación en rama `refactor/extract-study-history-view-20261210`; pendiente CI y revisión antes de integrar.
- PR #1253 ya está integrada: `course-route-view.js` separa la ruta del curso y el wrapper conserva `App.renderCourseRoute()`.
- Siguiente extracción pequeña: `App.renderStudyHistory()` pasa a `study-history-view.js`; el método App delega sin cambiar la interfaz pública.
- Se preservan el gráfico de 14 días, totales de los últimos 7 días, precisión, sesiones de escritura/conversación, estados vacíos y atributos accesibles. El módulo de persistencia `study-history.js` no se toca.
- Integración offline prevista mediante Service Worker `v3.8.170`, script explícito y artefacto de preview. UX móvil visual y validación global siguen pendientes.



### Microtarea 107 — cierre de la extracción del historial y transición a UX móvil (10 dic 2026)

**Estado: PR #1254 fusionada; validación completa aprobada.**

#### Cierre de PR #1253 — ruta del curso
- Merge commit en \`main\`: \`de3ec34b275c07db09e0a563865db1e8925e854b\`.
- GitHub muestra tres checks aprobados en el evento de merge.
- El último HEAD validado quedó documentado como \`0e3bfaed432d7b216688bc292718d30b41e71b2e\`; no usar los commits intermedios fallidos de las microtareas 100–105 como estado final.

#### Cierre de PR #1254 — historial de estudio
- PR: https://github.com/luisequeira612-commits/bahasa-studio/pull/1254
- Rama: \`refactor/extract-study-history-view-20261210\`.
- HEAD revisado: \`c3fc37762d1aa38837333157bf09b350fc17c25b\`.
- Squash merge: \`bcd0e2636262d7b4309b76d7de28b10bb37ebb59\`; GitHub confirma PR cerrada y fusionada.
- CI del HEAD final: \`JavaScript type checks\` SUCCESS, \`Regression tests\` SUCCESS y \`Offline quality reports\` SUCCESS. La regresión incluye pruebas de historial local, pruebas E2E móviles, currículo, Service Worker y cobertura del artefacto de preview.
- Nuevo módulo \`study-history-view.js\`; \`App.renderStudyHistory()\` queda como delegador y se conserva la API \`StudyHistory\`.
- Se conserva gráfico de 14 días, resumen de 7 días, precisión, sesiones, estado vacío y atributos accesibles.
- \`service-worker.js\` precachea el nuevo módulo y usa caché \`bahasa-studio-v3.8.170\`; el artefacto de preview también lo incluye.
- No se modificó persistencia, cálculo de XP, SRS ni contenido curricular. Los tests PT-BR que verifican la versión del caché se actualizaron a 3.8.170 sin alterar sus validaciones de currículo.

#### Estado de fases y siguiente foco
- Fase 1 — auditoría arquitectónica/contratos: completada en lo esencial.
- Fase 2 — modularización incremental: dos extracciones consecutivas recientes integradas (\`course-route-view.js\` y \`study-history-view.js\`); la modularización global de \`index.html\` no se declara terminada.
- Fase 3 — UX móvil: siguiente foco activo. Implementar las mejoras acordadas para jerarquía del idioma, menor competencia visual de los chips de días/XP y claridad del anillo de progreso, preservando los cálculos, contratos accesibles y funcionamiento offline.
- Fase 4 — validación global, rendimiento y preparación de Guardi 1.0: pendiente.
- La auditoría arquitectónica de topbar (microtareas 61–73) está cerrada. No repetirla ni reabrir la extracción \`ui/topbar.js\` como tarea automática; el trabajo UX pendiente es visual y debe tratarse por separado.
- Se consultó el endpoint de PR abiertas después de fusionar #1254: no había PR abiertas en ese momento. Volver a comprobar antes de editar archivos compartidos.

**Siguiente microtarea:** especificar el cambio visual móvil con criterios de aceptación concretos y después implementarlo en un diff pequeño, sin cambiar el motor de progreso, datos, navegación ni accesibilidad.

### Microtarea 108 — jerarquía del idioma activo (PR #1257)
- **Estado:** fusionada en `main`; merge commit `306543ad1ab8d96366eac073a0c58a6e7e6cf722`.
- La cabecera muestra bandera + nombre activo, sincronizado desde `LanguageManager`; se conserva el diálogo y su etiqueta accesible.
- En móvil hasta 420 px se prioriza el idioma sobre el texto de marca, conservando el isotipo 32×34 px.
- Type checks y regresión completa aprobados en el HEAD final `abf74db2eb115e9f4e505fd9e60a41ec8382ac7f`.

### Microtarea 109 — jerarquía secundaria de racha y XP
- **Estado:** completada y fusionada en `main` mediante squash. PR #1258; merge commit `21e0b1ee9aaa1a472891df0572a324af0ead0845`.
- Type checks y regresión completa aprobados en el HEAD `80261fca796bb96e7efc53585dbc907b0328114f`; informes de calidad offline aprobados.
- Hasta 420 px, los chips de racha y XP pasan a fondo transparente, sin borde ni sombra, con tipografía e iconos más discretos; sus valores siguen visibles.
- Se amplía E2E para comprobar textos, presencia, estilo secundario y ausencia de overflow a 360, 390 y 412 px. La comprobación de contraste ahora compone el fondo transparente con el fondo efectivo de la cabecera.
- No se cambian los cálculos ni la fuente de datos de XP/racha, ni la presentación del idioma/nivel fuera de la jerarquía acordada.
- Siguiente: microtarea 110 (anillo de progreso y estado 0%), en implementación.


### Microtarea 110 — anillo de progreso y estado 0%
- **Estado:** implementación preparada en rama `ux/mobile-progress-ring-zero-state-20261210`; pendiente CI.
- Se mantiene el anillo de 28 px, el porcentaje central, el selector de nivel y el tamaño táctil del botón.
- A 0%, la pista se muestra en gris claro y el porcentaje en gris secundario; el azul de progreso no aparece hasta que existe progreso real.
- La clase `is-empty` se actualiza a partir de `levelPercent` ya calculado por `renderCourseRouteView()`. No se cambian fórmulas, persistencia, niveles ni datos.
- E2E cubre 360, 390, 412 y 768 px, verifica 0%, colores, dimensiones, etiquetas accesibles y ausencia de overflow.
- Archivos: `index.html`, `course-route-view.js`, `tests/learning-screen-phase-4.e2e.test.cjs`, `docs/UX_MOBILE_PHASE.md` y este registro.
- Próximo: validar CI; si está verde, fusionar #110 y continuar con #111 (estado de usuario nuevo/progreso cero).


### Microtareas UX móvil 110–112 (10 dic 2026)
- **#110 completada:** PR #1259 fusionada en `main`, squash `d4e5a60b0224fe1dbb5d1bff497f9ff0814655b1`. Type checks, regresión completa e informes offline aprobados. El anillo a 0% usa estilo neutral y mantiene el contraste gráfico mínimo.
- **#111 cerrada sin cambio de runtime:** se reutiliza la auditoría previa de primera visita (microtarea 77). La primera unidad ya ofrece `EMPEZAR` y su sheet `Empezar lección 1`; los niveles sin contenido muestran `Próximamente`. No añadir onboarding redundante.
- **#112 en curso:** se amplía la cobertura E2E en rama `test/ux-responsive-sheets-20261210` para 360/390/412/768 px, cabecera y selectores de idioma/nivel, límites del viewport y targets de cierre de 44×44 px. Sin cambios de runtime.
- **Siguiente:** completar CI de #112; después realizar revisión visual integrada #113 y continuar extracciones modulares pequeñas.


### Regresión y corrección de expectativa semántica — microtarea 112
- La ejecución sobre el HEAD `34f1685` falló en el subtest `mobile streak and XP indicators remain readable but visually secondary`: la expectativa de la prueba pedía `0` a 360 px, pero el DOM conservaba correctamente `0 días`.
- La captura `learning-screen-360.png` muestra que el CSS reduce visualmente el espacio de los indicadores; el contenido semántico completo sigue en el DOM. No se debe confundir el recorte visual con un cambio del texto.
- En el HEAD `746a6d0` la prueba valida `0 días` y `Meta: 0/30 XP` completos en 360/390/412 px. No se modifica runtime ni se debilitan las comprobaciones de jerarquía, accesibilidad, visibilidad u overflow.
- Estado: corrección aplicada; typecheck y Offline quality reports aprobados en el HEAD actual. La regresión completa debe terminar y ejecutar también la nueva prueba responsive antes de fusionar.


### Cierre de microtarea UX 112 y avance de 113 (10 dic 2026)
- **#112 completada:** PR #1260 fusionada mediante squash en `fe9c0ea0abfaa4551dc3c3db7b7c5a1733a5c4c4`. Typecheck, regresión completa, Phase 4, Phase 5B, E2E real e informes offline aprobados en el HEAD final.
- Se validaron selectores de idioma/nivel, overflow, viewport, targets táctiles y cierre de action sheets en 360, 390, 412 y 768 px.
- **#113 en curso:** rama `ux/topbar-css-consolidation-20261210`. Se elimina un bloque `@media(max-width:380px)` exactamente redundante con el bloque `max-width:420px`; se añade E2E que compara estilos calculados a 360/380/390/412 px.
- La primera regla `max-width:380px` se mantiene intacta porque contiene propiedades únicas de layout. No se realiza limpieza general ni se toca runtime.
- **Siguiente:** validar CI de #113; si los estilos calculados y las capturas se mantienen, fusionar y continuar la auditoría de los overrides únicos restantes.


### Microtarea UX 114 — auditoría de cascada compacta (10 dic 2026)
- Rama `ux/topbar-override-audit-20261210`, basada en el merge de #1261.
- Se eliminan solo declaraciones del primer bloque `max-width:380px` que la cascada posterior ya reemplazaba; se preservan propiedades únicas de distribución y flexibilidad.
- E2E añadido para fijar estilos calculados de logo, nombre, chip/icono y botón de nivel a 360/380 px.
- Sin cambios de runtime ni de markup. Esperar CI completa antes de integrar.



### Microtarea 115 — auditoría del siguiente módulo de presentación (10 dic 2026)

**Estado: auditoría completada; extracción propuesta para la microtarea 116.**

- Tras cerrar #1262, se verificó que no hay PR abiertas y que `main` parte del merge `f07747aa9d74f24079d897fd29677febfec7298d`.
- Se revisó `App.renderStudyLanguageSheet()` como candidato siguiente. La función construye la lista de idiomas disponibles y próximos, sincroniza el idioma activo y el progreso del nivel, asigna etiquetas ARIA y conecta las filas disponibles con `App.setStudyLanguage()`.
- Límites de extracción: mover solo la construcción/presentación DOM a `study-language-sheet.js`; conservar `App.renderStudyLanguageSheet()` como wrapper y mantener en `App` la selección/cambio de idioma, recarga y apertura/cierre del action sheet.
- Dependencias explícitas del módulo: instancia `App` (nivel seleccionado, progreso y callback de selección), `LanguageManager` (catálogo/idioma activo) y `CourseData` (niveles). No acceder a IndexedDB ni modificar datos.
- Contratos a preservar: IDs `studyLanguageCurrentFlag`, `studyLanguageCurrentName`, `studyLanguageCurrentProgress`, `studyLanguageCurrentProgressBar`, `studyLanguageAvailableSection`, `studyLanguageAvailableList`, `studyLanguageUpcomingList`, `studyLanguageSheetStatus`; filas disponibles como botones; filas próximas con `aria-disabled="true"`; sección de disponibles oculta si hay menos de dos idiomas.
- Cobertura existente: `tests/language-manager.test.cjs` comprueba la estructura y el catálogo; `tests/learning-screen-phase-4.e2e.test.cjs` y `tests/learning-screen-phase-5b.e2e.test.cjs` verifican el diálogo, accesibilidad y uso móvil. Se adaptarán las aserciones estructurales a la ubicación externa y se añadirá guardrail de precache/preview.
- Integración offline: añadir el nuevo script al orden de carga, `service-worker.js` (`ASSETS`) y artefacto de preview; revisar los tests que fijan la versión del app-shell cache antes de incrementarla. No tocar `AUDIO_CACHE_NAME`.
- No se selecciona `App.updateStudyDashboard()`: combina normalización/estado, cálculo de racha/XP y presentación, por lo que su extracción ahora aumentaría el riesgo y el acoplamiento.
- Sin cambios de runtime en esta auditoría. La microtarea 116 será una extracción mecánica, pequeña y protegida por regresión completa; no mover el gestor de idiomas, currículos, progreso, audio ni persistencia.


### Microtarea 116 — extracción del selector de idioma de estudio (10 dic 2026)

**Estado:** implementación en rama `refactor/extract-study-language-sheet-20261210`; pendiente CI completa y revisión del diff.

- Se extrae la construcción/presentación DOM de `App.renderStudyLanguageSheet()` a `study-language-sheet.js`.
- `App.renderStudyLanguageSheet()` permanece como wrapper: obtiene catálogo/idioma activo, nivel y progreso, y entrega esos datos junto con el callback `setStudyLanguage`.
- El módulo no accede a IndexedDB, no cambia el idioma activo y no recarga la aplicación; la selección sigue en `App.setStudyLanguage()`.
- Se preservan los IDs de DOM, texto de progreso, lista de idiomas disponibles/próximos, ocultamiento de sección con menos de dos idiomas, botones accesibles, `aria-current`, `aria-disabled` y estado de error.
- Se añade prueba unitaria de renderizado, selección por callback, estado vacío y disponibilidad; se adapta la prueba de catálogo a la ubicación nueva.
- Integración offline: nuevo script en HTML, precache Service Worker y artefacto preview; caché de app-shell avanza de `v3.8.170` a `v3.8.171`. `AUDIO_CACHE_NAME` no cambia.
- No se modifican catálogo de idiomas, cursos, currículo, progreso, navegación, audio, IndexedDB, backup ni persistencia.
- Validar type checks, regresión completa, Phase 4, Phase 5B, pruebas E2E, preview y calidad offline antes de fusionar.

**Siguiente microtarea:** esperar CI; si todo pasa, fusionar #1264 y auditar el siguiente bloque aislado sin reabrir la auditoría de topbar.


### Cierre de microtarea 116 — selector de idioma extraído (10 dic 2026)

- PR #1264 fusionada mediante squash en `main`; commit de integración `217090d378f90060bdaacd525b309b27214694a2`.
- Nuevo módulo `study-language-sheet.js`; `App.renderStudyLanguageSheet()` conserva el wrapper y la selección/cambio de idioma permanece en `App.setStudyLanguage()`.
- CI del HEAD de PR `db109e67493b554e0f5f70eb3455321bc2dc1364`: JavaScript type checks y Regression tests SUCCESS. CI post-merge en `main`: test/regresión y Offline quality reports SUCCESS; type checks SUCCESS.
- La comparación manual TTS EN/IT/FR falló en dos ejecuciones independientes y no forma parte de los checks de esta extracción. No modificar ni reabrir el pipeline de audio como efecto colateral.
- App-shell cache actualizado a `bahasa-studio-v3.8.171`; `AUDIO_CACHE_NAME` permanece intacto.

### Microtarea 117 — auditoría del selector de nivel (10 dic 2026)

**Estado: auditoría de solo lectura completada; candidata aprobada para extracción mecánica en microtarea 118.**

- Candidato: `App.renderLearningLevelSheet()` en `index.html` (aprox. 18 líneas), actualmente responsable de actualizar la etiqueta del idioma y construir los botones de nivel.
- Separación propuesta: crear `learning-level-sheet-view.js` con una API global pequeña `window.renderLearningLevelSheetView(data)`; el módulo recibe datos ya preparados y un callback explícito, sin acceder a `App`, `CourseData`, persistencia ni motores globales.
- `App` conserva el cálculo de progreso mediante `getLearningLevelProgress(level)`, el nivel seleccionado, la regla de liberación A2 (`A2_RELEASE_ENABLED`) y la acción `selectLearningLevel(level.id)`. El wrapper prepara las filas y pasa `languageLabel`, `levels`, `selectedLevelId`, `onSelect` y el estado `disabled` ya resuelto.
- Contratos DOM: mantener `#learningLevelLanguageLabel`, `#learningLevelSheetContent`, clase `.learning-level-sheet-row`, botones de 44 px mínimo, `aria-current`, disabled para A2 cuando la bandera de liberación lo exija, texto de progreso con singular/plural y checkmark decorativo `aria-hidden`. El overlay, foco, apertura/cierre y selección continúan en `App`.
- CSS de las filas permanece donde está; no se introduce un segundo sistema de estilos. El módulo no necesita cambiar markup del shell ni navegación.
- Pruebas afectadas: `tests/ui-redesign-phase-1.test.cjs` contiene aserciones estructurales que hoy buscan el bucle y la construcción de filas dentro de `index.html`; deberán inspeccionar el nuevo módulo manteniendo la misma cobertura. `tests/learning-screen-phase-5b.e2e.test.cjs` ya cubre interacción real y cambio de nivel; conservarla como prueba de integración. Añadir prueba unitaria del módulo para idioma, lista vacía, seleccionado, A2 deshabilitado, singular/plural y callback.
- Integración offline para la microtarea 118: incluir el script en `index.html` antes del uso, añadirlo a `service-worker.js` (`ASSETS`) e incrementar app-shell cache de `v3.8.171` a `v3.8.172`; nunca cambiar `AUDIO_CACHE_NAME`. Revisar el artefacto preview en `.github/workflows/regression.yml` y las pruebas que fijan la versión anterior.
- Fuera de alcance: currículos, datos de idioma, liberación de cursos, motores, navegación, audio, IndexedDB, backup, XP/SRS y estilos visuales.
- Estado de PR: la consulta del 10 dic 2026 devolvió cero PR abiertas. La microtarea 118 debe partir del `main` actualizado y volver a comprobar solapamientos antes de tocar archivos compartidos.

**Siguiente microtarea:** 118 — extracción mecánica de `App.renderLearningLevelSheet()` a `learning-level-sheet-view.js`, en rama propia y PR pequeña; no fusionar hasta CI completa verde.


### Microtarea 118 — extracción del selector de nivel (PR #1265, 10 dic 2026)

**Estado:** implementación en revisión; CI de regresión y type checks ejecutándose en el HEAD actualizado.

- Rama: `refactor/extract-learning-level-sheet-20261210`; HEAD actual al iniciar la validación: `c75d1143f951169d5d46eac32c0a122f6bf805b3`.
- Extrae la construcción DOM a `learning-level-sheet.js`; App conserva cálculo de progreso, nivel activo, bloqueo A2 y selección mediante `selectLearningLevel`.
- Usa nodos DOM y `textContent` para los IDs/progreso; conserva botones, clase, `aria-current`, check decorativo y callback explícito.
- Añade prueba unitaria, precache de Service Worker, artefacto preview y caché de app-shell `v3.8.172`; audio cache no cambia.
- Durante revisión se corrigió una aserción estructural antigua en `tests/ui-redesign-phase-1.test.cjs`, que aún buscaba la construcción de filas dentro de `index.html`; ahora inspecciona el módulo extraído y conserva los guardrails.
- La rama se sincronizó con el main que incluye #1266 y se reconciliaron `docs/UX_MODULARIZATION_STATE.md` y `docs/WORK_STATE.md` para mantener la numeración: microtarea 117 = auditoría; microtarea 118 = extracción.
- Sin cambios en currículo, idiomas, audio, persistencia, IndexedDB, backup, motores ni cálculos.

**Validación pendiente:** regresión completa, type checks, Phase 4/5B, E2E, preview y Offline quality reports en el HEAD final.


### Cierre microtarea 118 — selector de nivel (PR #1265, 10 dic 2026)

**Estado: fusionada.**

- PR #1265 fusionada por squash; commit `f32e152e72e52a27480b32041b5842891007a69e`.
- Regresión completa: 118/118 pasos, SUCCESS. JavaScript type checks: SUCCESS. PR mergeable, sin reviews ni hilos pendientes y base actualizada.
- La extracción deja el cálculo del progreso, selección, liberación A2 y callback en App; `learning-level-sheet.js` se ocupa de construir la vista. Se preservan ARIA, botones, CSS, precache y pruebas.
- La consulta inmediata posterior al merge aún no devolvió ejecuciones `push` para el nuevo SHA; comprobar CI post-merge en una consulta posterior. No confundir ese retraso de publicación con un fallo.

### Microtarea 119 — auditoría de App.renderAdaptiveRecommendation() (10 dic 2026)

**Estado: auditoría inicial completada; extracción todavía no iniciada.**

- Candidato: `App.renderAdaptiveRecommendation(input)` en `index.html`; el método se invoca desde el flujo que prepara `dueCount`, `weakWords`, `isolatedWords`, `nextLesson`, `nextAssessment`, `skillLesson`, idioma, estadísticas y XP/objetivo diario.
- El método actual mezcla cuatro capas: cálculo mediante `AdaptiveLearning.recommend()`, normalización de repasos y selección de habilidad débil; decisiones de visibilidad para los hosts `adaptiveRecommendation`, `adaptiveRecommendationLearn` y `adaptiveLearningRecommendationLearn`; construcción DOM de tarjetas; y acciones asíncronas que invocan SRS, LessonEngine, WritingPractice y ConversationEngine.
- Frontera recomendada: App conserva todo el cálculo y la orquestación asíncrona de acciones. Un futuro módulo `adaptive-recommendation-view.js` recibe un view-model ya resuelto (estado visible por tarjeta, título, descripción, texto del botón, recuento de repaso, foco/habilidad débil y metadatos de recomendación) y un callback explícito `onAction(action, recommendation)`.
- El módulo visual no debe leer `AdaptiveLearning`, `App`, `SRSEngine`, `LessonEngine`, `WritingPractice`, `ConversationEngine`, almacenamiento ni estado global. No debe decidir qué recomendación corresponde ni iniciar acciones.
- Preservar IDs de los tres hosts, condición de visibilidad de cada tarjeta, ilustración vacía de Guardi en la tarjeta general cuando `dueCount === 0`, mensajes de repaso singular/plural, descripción de habilidad débil, `aria-describedby`, botón disabled para acción none y callback de acción.
- Preservar la semántica de error: al fallar una acción, la capa App registra el error y permite reintentar habilitando el botón; la vista puede recibir el estado disabled/reenable mediante callback o actualización de view-model sin duplicar lógica de negocio.
- Pruebas: añadir unit tests del módulo para las tres variantes de host, estados ocultos, tarjeta vacía, singular/plural, atributos ARIA, acción none y callback. Mantener las pruebas E2E actuales de flujo de aprendizaje/SRS y adaptar únicamente guardrails estructurales si apuntan al HTML.
- Integración offline: añadir script al orden de carga, precache del Service Worker y artefacto preview; incrementar solo app-shell cache y no `AUDIO_CACHE_NAME`. Revisar todos los tests que fijan versión de caché.
- Fuera de alcance: cambiar el algoritmo adaptativo, SRS, XP, estadísticas, currículo, motores, navegación, persistencia, audio o diseño visual.
- Rama de documentación: `docs/audit-adaptive-recommendation-20261210`; PR docs-only #1267. La implementación de microtarea 119 debe partir del main actualizado en una PR independiente tras cerrar esta auditoría documental.


### Microtarea 119 — extracción de vista de recomendaciones adaptativas (10 dic 2026)

**Estado: implementación en rama `refactor/extract-adaptive-recommendation-view-20261210`; CI pendiente.**

- Nuevo módulo `adaptive-recommendation-view.js` dedicado a DOM y presentación. App conserva `AdaptiveLearning.recommend()`, normalización SRS, estadísticas, reglas de visibilidad y orquestación de SRSEngine/LessonEngine/WritingPractice/ConversationEngine.
- Se preservan tres hosts, estado vacío de Guardi, singular/plural, punto débil, `aria-describedby`, disabled y reintento tras error.
- Añadidas pruebas unitarias del módulo y actualización de guardrails estructurales. Integración en HTML, Service Worker, preview; app-shell `v3.8.173`, audio cache intacta.
- Fuera de alcance: algoritmo adaptativo, SRS, XP, currículo, motores, navegación, persistencia y audio.


### Seguimiento CI — guardrails de caché de microtarea 119 (10 dic 2026)

- La CI de #1268 falló en seis aserciones heredadas que esperaban `bahasa-studio-v3.8.172`, aunque el Service Worker correctamente usa `v3.8.173`.
- #1269 actualiza solo esos seis tests; no toca contenido didáctico ni lógica de caché. Verificar regresión completa tras integrar la corrección en la rama de #1268.


### Cierre microtarea 119 y auditoría inicial siguiente — 10 dic 2026

**Microtarea 119 completada e integrada.** PR #1268 se fusionó en `main` con el HEAD validado `c302f1ae8dbd858f46e2d89cf65f3dac0a121667`; commit de integración `5f7ef9150c92060a48f95a0497252f05ba2d7a86`. La corrección #1269 quedó integrada previamente en la rama de #1268. En el HEAD final pasaron los tres checks: regresión completa (incluye Phase 4/5B, accesibilidad, E2E y preview), typecheck y Offline quality reports. No se modificó `AUDIO_CACHE_NAME`, currículo, SRS ni persistencia.

**Estado de coordinación:** consulta posterior al merge: cero PR abiertas. La rama principal estaba en el mismo commit de integración; no queda una extracción UX pendiente de validación.

### Microtarea 120 — auditoría inicial de la frontera de presentación del dashboard de estudio

**Estado:** inspección inicial completada; sin cambios de runtime.

- Candidato a estudiar: `App.updateStudyDashboard()` en `index.html`. La función combina normalización/estado mediante `StudyActivity`, cálculo de racha/objetivo/XP/estadísticas, llamada a `renderStudyHistory()` y escritura de textos/valores ARIA en varios nodos del dashboard.
- La frontera segura no es extraer el método completo. App debe conservar normalización, cálculos, estado, persistencia y llamadas a `StudyHistory`; solo la presentación DOM podría recibir un view-model explícito en un módulo pequeño.
- `study-activity.js` y su API de dominio no deben modificarse. Las pruebas `tests/study-activity.test.cjs` protegen la lógica de actividad; `tests/skill-profile-evidence.test.cjs` y `tests/xp-rewards.test.cjs` contienen aserciones estructurales que hoy inspeccionan `updateStudyDashboard()` dentro de `index.html` y requerirían adaptación sin perder las garantías sobre mínimos de intentos, aciertos/errores, sesiones, XP y progreso diario.
- No se implementa todavía: falta inventariar todos los consumidores de los IDs del dashboard, estilos responsive, guardrails adicionales, orden de scripts, precache de Service Worker y artefacto de preview. La siguiente microtarea debe cerrar ese mapa y definir las pruebas del view-model antes de crear una rama de runtime.
- Evitar extraer `updateStudyDashboard()` como bloque, mover cálculos de `StudyActivity`, alterar XP/racha, tocar IndexedDB/backup o mezclar cambios visuales.

**Fase actual:** Fase 2, modularización incremental; la extracción adaptativa 119 está integrada. Fase 3, UX móvil, tiene implementadas las mejoras principales de jerarquía de cabecera/anillo y cobertura responsive, pero queda revisión visual integrada y otras mejoras UX priorizadas. Fase 4, validación global, rendimiento y preparación Guardi 1.0, pendiente.


### Microtarea 120 — extracción de vista del dashboard de estudio (10 dic 2026)

**Completada e integrada mediante PR #1271.**

- PR #1271 fusionada el 10 dic 2026; merge commit `693f1f951d4e61260f2d8007f9f8ccec18a08d69`; HEAD validado `9ca51d3b39a3ed6b55957a7a4060a640db8aa481`.
- Regresión completa (119/119 pasos), E2E, evaluación, accesibilidad móvil y preview: SUCCESS. `typecheck` y `Offline quality reports`: SUCCESS.
- Sin cambios a `AUDIO_CACHE_NAME`, StudyActivity, StudyHistory, XP, racha, backup ni currículo.

- Nuevo módulo `study-dashboard-view.js` dedicado exclusivamente a actualizar nodos DOM del panel de actividad: racha, récord, selector de objetivo, XP diario, barra/ARIA, estado de meta, lecciones, repasos, estadísticas de habilidades y resumen de conversación.
- App mantiene normalización de `StudyActivity`, cálculo de racha, XP/objetivo/porcentaje, umbral de diez intentos, conteos de aciertos/errores, prácticas libres y sesiones de conversación; mantiene `renderStudyHistory()`, `applyTopbarChipLabels()`, persistencia y callbacks.
- Inventario DOM revisado: `studyStreakText`, `studyLongestStreakText`, `dailyXpGoal`, `studyDailyXpText`, `studyDailyXpFill` y su barra ARIA, `studyDailyGoalStatus`, `studyLessonsTodayText`, `studyReviewsTodayText`, `studySkillRecognitionText`, `studySkillTranslationText`, `studySkillListeningText`, `studySkillSentenceText`, `studySkillWritingText` y `studySkillConversationText`. El chip superior conserva actualización en App mediante `applyTopbarChipLabels()`.
- `renderStudyHistory()` permanece independiente en `study-history-view.js`; no se duplica ni se incorpora al nuevo renderer.
- Pruebas nuevas cubren etiquetas, selector de meta, progreso y aria-valuenow, objetivo cumplido, detalles de habilidades/conversación y nodos opcionales ausentes. Guardrails de perfil alineados al umbral real de diez intentos; tests XP comprueban la frontera App/view.
- Módulo añadido al orden de scripts, precache offline y artefacto de preview. `AUDIO_CACHE_NAME` intacta; sin cambios a StudyActivity, StudyHistory, XP, racha, backup ni currículo.

**Validación final:** todos los checks obligatorios del HEAD de la PR pasaron y la extracción quedó integrada. La ejecución post-merge de `.github/workflows/compare-tts-en-it-fr.yml` terminó en failure sin jobs reportados; es un workflow auxiliar separado de la regresión de la PR y requiere diagnóstico independiente, sin atribuirlo a esta extracción.


### Microtarea 121 — auditoría de la vista del diccionario (10 dic 2026)

**Estado: auditoría inicial completada; sin cambios de runtime.**

- Candidato recomendado: `App.renderDict()` en `index.html`. Actualmente obtiene el idioma activo, resuelve el locale, recorre `getUniqueLearningVocabulary()`, adapta cada entrada mediante `CurriculumLoader.adaptVocabulary()`, filtra registros incompletos, escapa contenido y construye tarjetas HTML con palabra, traducción, ejemplo y botón de pronunciación.
- Frontera segura: App conserva selección del idioma, obtención/adaptación del vocabulario y validación de registros. Un futuro módulo `dictionary-view.js` recibe entradas ya preparadas, locale y callback `onSpeak`, y se ocupa exclusivamente de crear/actualizar el DOM.
- El renderer no debe leer `LanguageManager`, `CurriculumLoader`, `getUniqueLearningVocabulary()`, `App`, almacenamiento ni estado global. No debe adaptar currículo ni decidir qué palabras se incluyen.
- Preservar el host `dictContainer`, tarjetas/clases y estilos actuales, atributos `lang`, escape de texto, traducción, ejemplo y traducción de ejemplo opcionales, botón de pronunciación y su accesibilidad. Preferir nodos DOM/textContent y callback explícito en vez de interpolar texto del currículo en HTML o depender de `onclick` inline.
- `App.filterDict()` y el input `dictSearch` quedan fuera de esta extracción: mantener filtrado por palabra o traducción, evento `oninput`, y comportamiento de mostrar/ocultar tarjetas.
- Call sites que deben conservar actualización del diccionario: guardado y eliminación de lecciones personalizadas (`CustomLessons.save/remove`), además de cualquier navegación/cambio de idioma que ya invoque `App.renderDict()`. Antes de implementar, confirmar todos los call sites con búsqueda global y probar idioma activo y vocabulario personalizado.
- Pruebas propuestas: entradas completas e incompletas; HTML peligroso en palabra/traducción/ejemplo; locale/atributo `lang`; ejemplo sin traducción y viceversa; callback de audio y ausencia de inline handlers; host ausente; filtrado que sigue funcionando tras renderizar.
- Integración offline: añadir el módulo al orden de scripts y precache de Service Worker, sumar test y cobertura al artefacto preview. Incrementar solo app-shell cache y mantener `AUDIO_CACHE_NAME` intacta.
- Fuera de alcance: cambios a currículo, traducciones, motor de audio, `AudioEngine`, búsqueda/filtro UX, estilos globales, SRS, XP o persistencia.
- No se inicia la implementación en esta auditoría. La futura PR runtime debe partir del `main` actualizado y ser independiente.

**Incidencia auxiliar pendiente:** el run `48476074127` de `compare-tts-en-it-fr.yml` terminó con conclusión `failure` y cero jobs expuestos por el endpoint de GitHub; el workflow actual declara `workflow_dispatch` y no se obtuvo evidencia de un paso fallido. No ejecutar ni reintentar la generación pesada de TTS sin investigar primero el motivo/evento. Mantenerla separada de la extracción UX.


### Microtarea 121 — implementación de dictionary view (10 dic 2026)

**Estado: implementación en PR pendiente de CI.**

- Nuevo módulo `dictionary-view.js` construye las tarjetas del diccionario con nodos DOM y `textContent`; evita interpolar vocabulario o traducciones dentro de `innerHTML` y elimina el `onclick` inline del botón de pronunciación.
- App conserva `LanguageManager`, `getUniqueLearningVocabulary()`, adaptación mediante `CurriculumLoader.adaptVocabulary()`, filtrado de entradas y callback a `AudioEngine.speak()`. `App.filterDict()` y `dictSearch` no se modifican.
- Se mantienen `dictContainer`, clases/estilos, `lang`, traducción, ejemplos opcionales, botón accesible y refresco tras guardar/eliminar lecciones personalizadas.
- Añadidas pruebas de render, entradas incompletas, contenido HTML como texto, callback de audio, ausencia de handlers inline, filtro y los dos call sites de refresco.
- Módulo incluido en carga de `index.html`, precache de Service Worker, pruebas de precache y artefacto preview. App-shell cache cambia de `v3.8.173` a `v3.8.174`; `AUDIO_CACHE_NAME` permanece `guardi-audio-v2`.
- Sin cambios a currículo, traducciones, audio almacenado, SRS, XP ni persistencia. La extracción no mueve adaptación de vocabulario ni lógica de búsqueda.

**Validación pendiente:** test específico, regresión completa, typecheck, accesibilidad/E2E, preview y Offline quality reports en el HEAD final. No fusionar sin checks verdes.


**Diagnóstico y corrección de CI (10 dic 2026):**

- La primera regresión del HEAD inicial pasó 896/908 pruebas; los 12 fallos fueron aserciones heredadas que aún exigían la app-shell cache `v3.8.173`, no fallos del renderer.
- Corregidos los 12 guardrails afectados: seis bloques A2, cuatro bloques B2 y dos bloques U19-U24. Todos apuntan ahora a `v3.8.174`.
- HEAD corregido: `f2b38e64d015ec285e6a39377c090855cd4d7ad0`. Los 12 archivos afectados fueron releídos y verificados.
- Type checks y Offline quality reports fueron SUCCESS en el HEAD previo. Aún falta una ejecución de regresión/E2E en el HEAD corregido; mantener #1274 sin fusionar hasta que todos los checks obligatorios estén verdes.
- No se modificó `AUDIO_CACHE_NAME`, contenido curricular ni archivos de audio.


## Continuidad Guardi — cierre microtarea 121 (10 dic 2026)

- La extracción de la vista del diccionario quedó integrada en `main` mediante PR #1275; PR #1274 fue cerrada como sustituida. No repetir esta extracción.
- `dictionary-view.js` construye las tarjetas con nodos DOM y `textContent`; App conserva idioma activo, adaptación/filtrado del vocabulario y orquestación de pronunciación. Se mantienen búsqueda, ejemplos, traducciones, locale y refresco tras guardar/eliminar lecciones personalizadas.
- La rama corregida usa app-shell cache `v3.8.174`; `AUDIO_CACHE_NAME=guardi-audio-v2` permanece intacta. Sin cambios a currículo, audio almacenado, SRS, XP ni persistencia.
- Corrección de CI: 12 guardrails de caché que aún esperaban `v3.8.173` fueron alineados con `v3.8.174`. En el HEAD corregido, regresión y type checks fueron SUCCESS; Offline quality reports también SUCCESS. La validación PR de #1275 reportó SUCCESS para test y Offline quality reports. Tras el merge, los workflows de regresión y type checks en push fueron SUCCESS.
- Incidencia separada: `compare-tts-en-it-fr.yml` volvió a terminar en failure sin jobs expuestos, en el push post-merge. No atribuirlo al renderer ni lanzar generación TTS pesada; investigar el trigger, configuración y logs disponibles primero.
- PR abiertas observadas al cerrar la microtarea: cero.
- Próximo paso: microtarea 122, auditoría de la siguiente frontera de presentación en `index.html`. Primero inventariar candidatos, consumidores DOM, contratos de tests, carga de scripts, precache y preview; después elegir una extracción pequeña. No mezclar con la incidencia TTS.

**Fase actual:** Fase 2 — modularización incremental. Microtarea 121 completada e integrada. Fase 3 — revisión visual UX móvil integrada — pendiente. Fase 4 — validación global, rendimiento y preparación Guardi 1.0 — pendiente.


## Guardi — microtarea 122: auditoría de navegación inferior (10 dic 2026)

**Estado: auditoría completada; sin cambios de runtime.**

- Siguiente candidato recomendado: extraer exclusivamente la presentación de `App.syncNavigationPills()` a `navigation-pills-view.js`. El método actual crea/reutiliza `.nav-pill-content`, envuelve los hijos originales, aplica estilos inline a botón/píldora/icono y ajusta line-height de la etiqueta.
- Frontera: App conserva el estado activo, `aria-current`, activación de vistas, agrupación de navegación, actualización SRS, render de ruta y scroll dentro de `switchView()`. El módulo visual solo aplica el tratamiento DOM/estilos sobre los botones ya marcados como activos.
- Call sites confirmados: `App.init()` y `App.switchView()`; ambos deben seguir invocando el wrapper `App.syncNavigationPills()` para conservar el contrato actual. No mover ni reescribir `switchView()`.
- La función actual es idempotente respecto a la estructura: si existe `.nav-pill-content`, no vuelve a envolver los hijos. La nueva vista debe conservar esa propiedad, tolerar botones/nodos ausentes y actualizar estilos en cada llamada según la clase `.active` actual.
- Contratos visuales que deben mantenerse: altura y área táctil del botón; alineación centrada; pill con ancho máximo, padding, radio y gap actuales; fondo/texto azul claro solo para activo; icono SVG con dimensiones y stroke actuales; etiqueta con line-height 1.1. No cambiar colores, medidas ni CSS responsive en esta extracción.
- Tests actuales: `tests/learning-screen-phase-4.test.mjs` inspecciona actualmente el código inline de `index.html` para los estilos activo/inactivo; mover esas aserciones al nuevo módulo sin debilitarlas. `tests/learning-screen-phase-4.e2e.test.cjs` y `tests/learning-screen-phase-5b.e2e.test.cjs` protegen contraste, geometría y navegación en navegador; conservarlos y ejecutar ambos.
- Pruebas nuevas propuestas: estructura envuelta una sola vez tras dos renderizados; estilos activos/inactivos; estilos de SVG y etiqueta; botones sin SVG/etiqueta; ausencia de `nav-bottom` sin excepción. No usar `innerHTML` ni introducir listeners nuevos.
- Integración: añadir script clásico antes del controlador inline principal; exponer API visual pequeña bajo `window` sin exponer `App`; añadir el archivo a `service-worker.js` y avanzar solo app-shell cache de `v3.8.174` a `v3.8.175`. Mantener `AUDIO_CACHE_NAME=guardi-audio-v2` intacta. Localizar también el artefacto/preview de UI y añadir el módulo y test si su manifiesto enumera archivos explícitamente.
- Fuera de alcance: markup de los cuatro botones, eventos inline, rutas/vistas, ARIA de navegación, SRS, scroll, CSS global, progreso, audio y persistencia.

**Decisión:** esta es una extracción pequeña y de bajo acoplamiento, apta para la microtarea 123 tras partir de `main` actualizado. No iniciar todavía cambios de runtime dentro de esta auditoría.

**Fase actual:** Fase 2 — modularización incremental. Microtarea 121 integrada; microtarea 122 auditada. Fase 3 — revisión visual integrada — pendiente. Fase 4 — validación global, rendimiento y preparación Guardi 1.0 — pendiente.


## Guardi — microtarea 123: extracción de navegación inferior (10 dic 2026)

**Estado: implementación en PR; CI pendiente.**

- Rama: `refactor/extract-navigation-pills-view-20261210`.
- Nuevo módulo `navigation-pills-view.js`: conserva exclusivamente el render visual de las píldoras de navegación inferior. `App.syncNavigationPills()` queda como wrapper y delega al módulo.
- App conserva estado activo, `aria-current`, `switchView()`, selección de vista, actualización SRS y scroll. No se cambia markup ni listeners de navegación.
- El renderer conserva el wrapper idempotente `.nav-pill-content`, estilos de botón/píldora/icono/etiqueta y reevalúa la clase `.active` en cada render.
- Script cargado antes del controlador inline principal; módulo incluido en Service Worker y preview estático. App-shell cache sube de `v3.8.174` a `v3.8.175`; `AUDIO_CACHE_NAME=guardi-audio-v2` intacta.
- Añadido `tests/navigation-pills-view.test.cjs`; las aserciones de presentación de `tests/learning-screen-phase-4.test.mjs` se trasladan al módulo, manteniendo los E2E existentes de Phase 4/5B. Se añade el test al workflow y el módulo al manifiesto de preview y guardrail de precache.
- Alineadas las expectativas de versión de caché de los 12 guardrails PT-BR y la prueba E2E de caché offline; no se cambia contenido curricular ni audio.
- Pendiente: CI completa sobre el HEAD final, incluida regresión, typecheck, Phase 4/5B, browser E2E, preview y Offline quality reports. No fusionar hasta verificar los checks verdes y el diff final.
- Sin cambios a SRS, XP, progreso, datos de navegación, currículo, archivos de audio ni persistencia.

**Fase actual:** Fase 2 — modularización incremental; microtarea 123 en implementación/validación. Fase 3 — revisión visual integrada — pendiente. Fase 4 — validación global, rendimiento y preparación Guardi 1.0 — pendiente.


## Guardi — cierre microtarea 123 y auditoría microtarea 124 (10 dic 2026)

### Microtarea 123 — completada e integrada

- PR #1278 `refactor: extract navigation pills view` fusionada mediante squash en `main`; merge commit `fca4b81fc7f24f8d50f8a65ea2722db23ccea5d7`.
- HEAD validado: `f7817c6448ac10f3cd4bf101029cd69dd18142e5`. Regresión: SUCCESS (121/121 pasos); JavaScript type checks: SUCCESS; Offline quality reports: SUCCESS. Sin fallos ni review threads pendientes.
- `navigation-pills-view.js` posee solo el render visual de las píldoras. App conserva navegación, estado activo, ARIA, `switchView()`, SRS y scroll.
- App-shell cache `v3.8.175`; `AUDIO_CACHE_NAME=guardi-audio-v2` intacta. No se modificó audio, currículo, SRS, XP ni persistencia.

### Microtarea 124 — auditoría de la siguiente frontera

**Estado: auditoría inicial; no se autoriza extracción todavía.**

- Se revisó `App.renderStudyLanguageSelector()` como candidato visual. No es una extracción segura todavía: el botón `#studyLanguageTrigger` tiene dos escritores de producción para `aria-label`: App actualiza el nombre accesible y `audio-engine.js` (`localizeCourseLabels()`) también lo escribe desde su localización/observación del área de ejercicios.
- `studyLanguageFlag` también tiene más de un escritor: `App.renderStudyLanguageSelector()` y `App.renderCourseRoute()`. Además, `studyLanguageTrigger` tiene un consumidor externo en AudioEngine. Una extracción sin resolver propiedad de atributos podría introducir regresiones de accesibilidad o carreras de actualización.
- Decisión: aplazar este candidato. Antes de moverlo, mapear todos los escritores/lectores de `studyLanguageTrigger`, `studyLanguageFlag`, su `aria-label`, `title`, `aria-haspopup` y `aria-controls`; definir un único propietario para cada atributo y preservar los tests de `audio-engine.test.cjs` y Phase 4 E2E.
- No tocar aún AudioEngine ni cambiar su responsabilidad de localización. Tampoco modificar el selector, markup, estilos, idioma activo o recarga.
- Próximo trabajo de auditoría: identificar otra frontera puramente visual con un único propietario DOM y sin escritores externos; comprobar call sites, tests, carga de scripts, precache y preview antes de elegirla. No repetir diccionario ni navegación inferior.

**Fase actual:** Fase 2 — modularización incremental. Microtarea 123 integrada; microtarea 124 en auditoría. Fase 3 — revisión visual UX móvil integrada — pendiente. Fase 4 — validación global, rendimiento y preparación Guardi 1.0 — pendiente.


## Continuidad Guardi — microtarea 124 completada; microtarea 125 definida (10 dic 2026)

- El selector de idioma de estudio se aplaza por propiedad compartida de `aria-label` y bandera entre App y AudioEngine; no tocarlo aún.
- Candidato elegido: extraer exclusivamente `App.updateJumpToCurrentVisibility()` a `current-unit-jump-view.js`. Es una operación de presentación DOM sin estado propio: alterna `#jumpToCurrentUnitBtn.hidden` según ruta activa, existencia del nodo actual y su rectángulo frente al viewport.
- Consumidores: wrapper App llamado desde `scrollToCurrentUnit()`, renderer `course-route-view.js` y test E2E de ruta plegable. Mantener el wrapper y el comportamiento actual.
- Microtarea 125 incluirá test unitario de nodos ausentes y visibilidad, conservará el E2E actual, añadirá el script al entrypoint, precache y preview, y avanzará solo app-shell cache. Audio cache, CSS, markup, scroll, currículo y persistencia quedan fuera de alcance.
- Estado: microtarea 124 auditada y cerrada; microtarea 125 lista para implementación. No se modificó runtime en esta auditoría.


## Guardi — microtarea 125: extracción de visibilidad del salto a unidad actual (10 dic 2026)

- PR #1282 implementa `current-unit-jump-view.js` para extraer únicamente el cálculo de visibilidad del botón flotante de regreso a la unidad actual.
- App mantiene `updateJumpToCurrentVisibility()` como wrapper público y conserva scroll/navegación/estado. El renderer de ruta y E2E existentes siguen llamando App.
- Test nuevo cubre botón/ruta/nodo ausentes, ruta inactiva, nodo dentro y fuera/parcialmente dentro del viewport. El E2E de secciones plegables se mantiene.
- Módulo en entrypoint, precache y preview; app-shell cache `v3.8.176`; audio cache `guardi-audio-v2` intacta. Siete tests de caché PT-BR alineados a la versión.
- PR #1280 ya fusionada tras CI verde. PR #1282 abierta y CI en ejecución; no fusionar hasta que regresión, typecheck y quality reports terminen en verde.
- Sin cambios en CSS, markup, listeners, ARIA, scroll, currículo, SRS, XP ni persistencia.

**Estado:** microtarea 125 implementada, pendiente de validación CI y merge.


## Guardi — microtarea 125 fusionada; validación post-merge pendiente (10 dic 2026)

- PR #1282 fusionada en `main` (merge commit `b469474323c9df18c38fa0fcdb2fc68cca619f9d`). La extracción `current-unit-jump-view.js` está integrada; App conserva el wrapper público y la lógica de scroll.
- Post-merge: type checks SUCCESS y Offline quality reports SUCCESS; Regression tests FAILURE. En Phase 4 E2E falla una única prueba: tarjeta de repasos Learn oculta con `dueCount: 18`, assertion `isVisible()` en línea 643 de `tests/learning-screen-phase-4.e2e.test.cjs`. Las otras cinco pruebas de ese archivo pasan.
- La suite de calidad reportó 908/908 y pruebas del loop autónomo 21/21. Se solicitó retry de jobs fallidos; verificar estado y resultado del nuevo intento.
- No hay evidencia suficiente para atribuir el fallo a la extracción de la unidad actual. La tarjeta está dentro de `#view-route`; App calcula `visible` usando el recuento normalizado y delega en `AdaptiveRecommendationView.render()`, que alterna `host.hidden`. Instrumentar globals, `hidden`, clase activa de la vista y errores de consola antes de corregir.
- La comparación TTS EN/IT/FR fue una ejecución manual independiente con resultado FAILURE; sin jobs/logs accesibles en la consulta actual. Diagnosticar por separado, sin tocar audios de producción.
- Mantener congelada la siguiente extracción de App/init hasta resolver la regresión E2E. No reducir el rigor de las aserciones ni modificar CSS/markup por conjetura.

**Fase actual:** Fase 2 — microtarea 125 integrada; próxima extracción en espera de validación. Fase 3 — UX móvil pendiente. Fase 4 — validación global en curso.


## Actualización — resultado del retry (10 dic 2026)

- El retry de `Regression tests` run `48504587757` finalizó SUCCESS en todos sus jobs, incluyendo `test` y `Offline quality reports`; la prueba Phase 4 previamente fallida pasó en este intento.
- PR #1283, que documentó la primera observación, fue fusionada (squash) en `main`, merge commit `9724327235ddc17ea64e426e5180a2bc6e6672f4`.
- No se cambia la aserción ni el runtime: clasificar el fallo inicial como intermitencia probable, pendiente de observar una ejecución futura. La extracción de la siguiente microtarea puede continuar en una rama pequeña, manteniendo CI completo como gate.
- Comparación TTS EN/IT/FR: tres ejecuciones manuales sin jobs/logs accesibles; diagnóstico separado pendiente.

**Fase:** Fase 2 — microtarea 125 integrada; siguiente extracción habilitada bajo CI. Fase 3 — UX móvil pendiente. Fase 4 — validación global en curso.


## Microtarea 126 — extracción de presentación del estado de lecciones locales (10 dic 2026)

- PR #1284 fusionada tras CI completo verde (Regression `test`, Offline quality reports y JavaScript type checks SUCCESS; E2E Phase 4 y browser E2E general completados).
- Candidato seleccionado: `App.updateStorageStatus()` en `index.html`. Solo localiza `#localLessonsStatus`, muestra el conteo singular/plural de `CustomLessons.units.length` y escribe un `title` explicativo.
- Consumidores: `App.checkNetwork()` y `AIGen.save()`/`AIGen.remove()`. Mantener las tres rutas y el wrapper público sin cambios de comportamiento; el módulo recibirá documento y conteo, no accederá a CustomLessons ni DB.
- Extraer mecánicamente a `storage-status-view.js`; script tras módulos de vistas; añadir a precache y a lista de preview PR; app-shell pasa de `v3.8.176` a `v3.8.177`. Añadir pruebas singular/plural/host ausente y contrato de delegación dentro de `tests/regression.test.cjs`, que CI ejecuta explícitamente.
- Riesgos bajos y acotados: orden de carga, precache/preview y preservar exactamente los textos actuales. No tocar guardado de lecciones, DB, IA, audio ni navegación.
- Antes de abrir PR de runtime, identificar el YAML que define `upload-artifact` preview y añadir el archivo nuevo allí. Mantener PR pequeña y CI completo verde.

**Fases:** Fase 2 — microtarea 125 integrada; microtarea 126 en preparación. Fase 3 — UX móvil pendiente. Fase 4 — CI global verde para #1284; TTS manual separado pendiente.


## Microtarea 126 — estado de lecciones locales (10 dic 2026)

- Implementación preparada en rama `refactor/storage-status-view-20261210`.
- Nuevo `storage-status-view.js` encapsula solo la actualización visual de `#localLessonsStatus`; recibe `document` y el conteo, sin leer `CustomLessons` ni acceder a DB.
- `App.updateStorageStatus()` permanece como wrapper público. Se preservan los consumidores en `App.checkNetwork()`, `AIGen.save()` y `AIGen.remove()`.
- Textos singular/plural y `title` conservados literalmente; test cubre conteos 0/1/3, host ausente y delegación de App.
- Entry point, precache y preview estático incluyen el módulo; app-shell cache `v3.8.177`, audio cache sin cambios.
- Estado: implementación lista para CI. No fusionar antes de validar regresión, type checks, quality reports, E2E y cobertura del artefacto preview.


## Nueva prioridad — datos curriculares y cold start (10 dic 2026)

La mayor deuda no está en la vista sino en el peso del HTML. Auditoría de `main`: `index.html` tiene 1,930,113 caracteres; `CourseData` inline abarca aproximadamente 1,687,069 caracteres (líneas 895–18,079), mayormente B1/B2 indonesio. `GUIDED_WRITING_CHECKLISTS` empieza en línea 628; `LEGACY_SRS_ID_ALIASES` está después del bloque curricular y requiere clasificación independiente. El objeto `App` ocupa unos 79 KB.

**Hallazgo crítico de carga:** `App.init` carga actualmente todos los niveles enumerados en `activeLanguageConfig.curriculum` en paralelo. Al registrar B1/B2, ambos se descargarían al inicio salvo que el bootstrap y el cambio de nivel pasen a carga diferida. No basta con mover el objeto a archivos externos.

Orden:
1. Microtarea 127: Indonesian B1/B2 a `languages/id/curriculum/{b1,b2}/` con manifiestos y bloques, usando el patrón existente. Inventario, hash y pruebas de equivalencia antes de extracción. Carga bajo demanda por nivel/unidad; no cargar B1/B2 al iniciar A1/A2.
2. Preservar aliases, syllabus, checklists, IDs, progreso, SRS, backup/restore y comportamiento offline. No corregir contenido dentro de la extracción.
3. Ajustar Service Worker para que precache y cold start no descarguen bloques B1/B2 innecesarios, sin romper offline después de visitar el nivel.
4. Microtarea 128: extraer App a `app.js` con orden y contratos globales intactos.
5. Microtarea 129: mover overrides inline a `styles.css`, consolidar tokens azul #0067C6 y limpiar rojo residual tras inventario.
6. Microtarea 130: migrar onclick a data-actions/listener delegado por grupos pequeños.
7. Microtarea 131: topbar 320/360/375 px y claridad ruta → unidad → lección.

Gates: comparación semántica y hashes curriculares; tests loader/manifiestos, validador, regresión, typecheck, E2E, backup/restore y offline; medición de bytes HTML y red en cold start. No alterar audio ni caché de audio sin evidencia.

## Actualización de continuidad — microtarea 126 (10 dic 2026)

- La extracción de storage-status-view.js ya está integrada en main (commit bd7f5098b6192262647eb4fce391dcef3fb5dd8c). Módulo, entrypoint, Service Worker, prueba unitaria y workflow ya están presentes en main.
- PR #1286 y #1287 se cerraron sin merge; PR #1289 se cerró porque su rama repetía el contenido ya incorporado a main y tenía historial divergente.
- PR #1290 contiene solo un guardrail adicional en tests/regression.test.cjs para preservar el wrapper de App, sus call sites y la separación de responsabilidades del módulo.
- Las pruebas unitarias existentes cubren conteos 0/1/3, host ausente y delegación de App. El guardrail adicional no cambia runtime.
- Próxima prioridad tras validar #1290: microtarea 127, externalización mecánica de Indonesian B1/B2 con lazy loading real, snapshots/hashes y preservación offline/progreso/SRS. No iniciar otra extracción visual menor.

**Fases:** Fase 2 — microtarea 126 integrada en main; guardrail adicional en PR #1290. Fase 3 — revisión UX móvil pendiente. Fase 4 — rendimiento cold start y validación offline en curso.


## Microtarea 127 — auditoría de extracción de Indonesian B1/B2 (10 dic 2026)

### Medición del HEAD de main tras #1290
- `index.html`: 1,944,659 bytes UTF-8.
- Bloque inline `CourseData` (B1/B2; A1/A2 ya son referencias a archivos): 1,701,307 bytes.
- El extractor oficial devuelve **50 unidades B1 (U1–U50)** y **60 unidades B2 (U1–U60)**. Los IDs de ambos niveles son secuenciales; se están fijando en el test de baseline. U4–U6 y U36–U60 sí están presentes en el currículo activo.
- Las estimaciones anteriores de bytes separados por nivel (709,741/991,411) no son fiables: parte de las unidades se compone mediante spreads/arrays dentro del bloque `CourseData`, por lo que cortar el HTML por la primera aparición de `id: 'B1'`/`id: 'B2'` subcuenta. Solo se considera confirmado el tamaño conjunto de 1,701,307 bytes; el test de baseline calculará el tamaño JSON canónico por nivel.
- Los auxiliares no son el cuello de botella: `GUIDED_WRITING_CHECKLISTS` 1,973 bytes; `SYLLABUS` 2,773 bytes; `LEGACY_SRS_ID_ALIASES` 277 bytes. Mantenerlos fuera de esta extracción.

### Arranque, loader y Service Worker
- `LanguageManager` registra actualmente para indonesio solo A1/A2 (`./curriculum-a1.js`, `./curriculum-a2.js`). `App.init()` deriva `activeLevelIds` de todas las claves de `config.curriculum` y carga todas; añadir B1/B2 a esa lista sin cambiar el arranque los convertiría en eager.
- `CurriculumLoader.loadUnits(language, level, unitNumbers)` ya carga los bloques que cubren las unidades solicitadas. `CurriculumLoader.load()` carga todas las unidades publicadas y exige `publishedUnits.length === totalUnits`; no usarlo como si fuera unit-lazy.
- B1 y B2 aparecen completos en el extractor oficial: 50/50 y 60/60 unidades. No declarar B1 parcial ni excluir U4–U6. El manifiesto debe conservar `totalUnits` y `publishedUnits` como 50/50 y 60/60, respectivamente. `CurriculumLoader.load()` podrá cargar el nivel completo; `loadUnits()` seguirá siendo la vía para cargar bloques bajo demanda.
- Las unidades inline B1/B2 no contienen actualmente `unitNumber`; `loadUnits()` las indexa por ese campo. La extracción debe añadirlo de forma determinista o el loader debe mapear cada unidad al orden de `block.units`, conservando IDs y numeración originales.
- El Service Worker precachea currículos externos A1/A2. Las respuestas 200 no-audio solicitadas después se guardan en la caché de app; los bloques B1/B2 pueden quedar offline después de una descarga online. Tras retirar B1/B2 de `index.html`, una instalación limpia sin conexión no tendrá esos bloques si no se precargan. Resolver y probar este contrato antes de merge; no tocar `AUDIO_CACHE_NAME=guardi-audio-v2`.

### Consumidores que deben preservarse
- `CourseData.levels` es una dependencia global de App y `course-route-view.js`: selector, ruta, IDs de unidad, progreso y búsqueda.
- `isB1Complete`, `isUnitUnlocked`, `getUnitProgressState`, `buildUnitLessons`, `findCourseUnit` y la progresión B2 dependen de IDs, orden, unidad previa y vocabulario relacionado.
- `getLearningLevels()` excluye B1 deliberadamente e incorpora solo unidades B2 publicadas. No cambiar esa política ni el alcance de SRS/adaptación.
- `buildUnitLessons()` resuelve `vocabIds` y `reviewVocabIds` contra el vocabulario combinado de niveles; la carga por unidad necesita un índice de vocabulario para referencias cruzadas.
- `tap-translation.js` conserva un fallback indonesio síncrono que recorre `CourseData.levels` y ejercicios `translate_es_id`, con filtro específico para B2. No debe desaparecer ni producir resultados incompletos silenciosamente.
- `App.validateBackup()` es síncrono y construye `knownIds` desde todos los vocabularios de `CourseData.levels`; si B1/B2 no están hidratados, entradas SRS válidas pueden descartarse silenciosamente al restaurar. Los IDs conocidos deben poder validarse desde metadatos sin descargar todo el contenido.
- `SRSEngine.getDueItems()`, `startSession()`, `getUniqueLearningVocabulary()` y `App.updateSrsView()` también necesitan resolver palabras B2 aunque los ejercicios no estén cargados. Definir un índice de vocabulario compacto o una carga selectiva basada en IDs SRS pendientes.
- Herramientas de calidad y contenido usan `scripts/load-inline-b1-curriculum.mjs` y `scripts/load-inline-b2-curriculum.mjs`: auditoría curricular, inventario de lecciones, contratos por unidad, exportación de manifiesto de audio, cola editorial y paquetes de revisión. Deben leer la nueva fuente externa, no parsear `index.html`.
- Pruebas que extraen B1/B2 inline incluyen readiness B1, evaluación progresiva, currículo A2, regresión, multi-lección, progresión, Phase 4/5B y pruebas de lecciones authored. Migrarlas a helpers/fixtures que carguen archivos externos y comparen contra snapshots; no mantener copias curriculares paralelas.

### Diseño requerido antes de editar runtime
1. Crear snapshots JSON canónicos y SHA-256 separados para B1 y B2; contar unidades, vocabulario, lecciones y ejercicios, preservando aliases y auxiliares.
2. Diseñar manifiestos pequeños con metadatos suficientes para selector/ruta/progreso parcial (ID, título, orden, lessonCount y requisito de evaluación), sin descargar los bloques completos.
3. Cambiar el arranque para cargar A1/A2 y metadatos B1/B2; nunca añadir B1/B2 a `activeLevelIds` si eso provoca que se descarguen todos los bloques.
4. Definir índice de vocabulario y fallback de tap translation para conservar SRS, backup y referencias cruzadas.
5. Resolver el contrato offline de primera visita: precarga completa (más bytes de instalación) o descarga bajo demanda con disponibilidad offline tras visitar/descargar el nivel. Probar instalación limpia, primera visita offline, primera visita online y regreso offline.
6. Actualizar scripts de auditoría/paquetes y tests que parsean `CourseData`; verificar igualdad profunda de IDs, textos, orden, respuestas, aliases y checklist antes de fusionar.

**Estado:** auditoría inicial completada; implementación curricular no iniciada. Próximo paso: cerrar diseño de metadatos/vocabulario/offline y generar snapshots/hash de integridad antes de mover datos.


### Corrección del inventario — fuente oficial (10 dic 2026)
- El test de extracción `loadInlineB1Curriculum()` devuelve 50 unidades con IDs `b1_u1`–`b1_u50`; `loadInlineB2Curriculum()` devuelve 60 unidades con IDs `b2_u1`–`b2_u60`.
- El primer recuento de 47/35 vino de contar IDs explícitos en un segmento del HTML; no detectó las unidades que el objeto `CourseData` incorpora mediante spreads/arrays definidos en otras partes del bloque. Se descarta ese recuento.
- Las notas/documentos separados sobre contenido desplazado U4–U6 no deben utilizarse para declarar esas unidades ausentes: el currículo activo contiene U1–U50.


## Microtarea 127 — contrato de implementación lazy B1/B2 (10 dic 2026)

### Confirmaciones del código actual
- `CurriculumLoader.loadUnits(language, level, unitNumbers)` ya resuelve el manifiesto, selecciona solo los bloques que intersectan las unidades pedidas, carga sus scripts una sola vez y devuelve las unidades en el orden solicitado. No hay que crear un segundo loader.
- `CurriculumLoader.load()` no es lazy: exige que todas las unidades publicadas estén declaradas y llama a `loadUnits()` con la lista completa. Reservarlo para niveles pequeños/completos que deban cargarse de una vez.
- Los manifiestos existentes de inglés y portugués brasileño usan `GUARDI_CURRICULUM_MANIFESTS[language][level]` con `id`, `language`, `title`, `totalUnits`, `publishedUnits` y `blocks[]` (`id`, `path`, `units[]`). Cada bloque publica sus unidades en `GUARDI_CURRICULUM_BLOCKS[language][level][blockId].units`.
- `loadUnits()` exige `unit.unitNumber` en cada unidad cargada. El currículo indonesio inline no lo tiene actualmente: el extractor debe añadirlo al construir la salida, derivándolo del ID original y validándolo contra el número de unidad; no alterar el ID original ni usar el índice de array como fuente no validada.
- El registro indonesio actual solo contiene A1/A2. No añadir B1/B2 a `LanguageManager` mientras `App.init()` siga haciendo `Object.keys(config.curriculum)` y cargando cada nivel mediante `CurriculumLoader.load()`; eso convertiría ambos niveles en carga eager.
- `getLevels()`, `getLearningLevels()`, el selector de nivel, progreso, búsqueda/diccionario, SRS, `isA1Complete()`, `isB1Complete()` y las rutas de finalización consultan `CourseData.levels` sincrónicamente. No basta con cambiar `App.init()`: primero hay que introducir una API de disponibilidad/estado de nivel y cargar el nivel antes de seleccionarlo/renderizarlo, manteniendo el contrato sincrónico para los niveles ya cargados.

### Diseño de la siguiente implementación (sin aplicar aún cambios de runtime)
1. Extraer B1 y B2 como dos manifiestos y bloques independientes. Particionar en bloques pequeños contiguos (preferencia inicial: 5 unidades por bloque; ajustar solo si el tamaño medido aconseja otra cosa). Mantener `publishedUnits` completas: B1 1–50, B2 1–60.
2. Cada unidad externa conserva exactamente ID, textos, vocabulario, lecciones, ejercicios, respuestas y orden. Añadir solo `unitNumber` derivado y validado a partir del ID para satisfacer el loader existente. Las pruebas de equivalencia comparan el contenido canónico original tras retirar únicamente ese metadato añadido.
3. Mantener `CourseData.levels` como fachada de compatibilidad: A1/A2 completos; B1/B2 representados inicialmente por descriptores ligeros sin arrays de unidades. No contar un nivel no cargado como completado ni exponerlo a motores que esperan `units[]`.
4. `App.init()` debe cargar solo los niveles iniciales que la aplicación realmente necesita para abrir la ruta (actualmente A1/A2), no cada clave del registro. Al elegir B1/B2, cargar primero el manifiesto y el bloque que contiene la primera unidad relevante; para la vista de Path decidir con pruebas si se cargan todos los bloques de ese nivel o se virtualiza/carga por bloques. No prometer lazy por unidad si el renderizador exige el array entero.
5. La selección de nivel pasa a ser asíncrona con protección contra selecciones rápidas (token/solicitud vigente); si falla la red y no hay caché, conservar el nivel actual y mostrar error recuperable. Si el nivel ya está cargado, el cambio sigue siendo inmediato.
6. La búsqueda/diccionario y SRS deben consultar solo vocabulario de niveles cargados o solicitar su carga de forma explícita; no disparar la descarga silenciosa de B1/B2 durante el arranque. Progreso y desbloqueo se calculan con `publishedUnits` y el total del manifiesto, no con un array parcial.
7. Service Worker: no incluir manifiestos/bloques B1/B2 en el precache del app shell. Tras una carga exitosa online, los scripts se conservan en la caché normal de la aplicación; probar primera visita online y revisita offline. No tocar `AUDIO_CACHE_NAME=guardi-audio-v2`.

### Gates obligatorios antes de fusionar runtime
- Inicio limpio de indonesio: cero solicitudes de manifiestos/bloques B1/B2; A1/A2 siguen disponibles.
- Selección B1 y B2: carga solo manifiesto y bloques necesarios; segunda selección no repite solicitudes.
- Cambios rápidos de nivel: la respuesta tardía de una selección anterior no reemplaza la selección más reciente.
- Offline: después de visitar un bloque online, ese bloque se abre sin red; un bloque nunca descargado falla con mensaje recuperable y no deja el curso en estado corrupto.
- Igualdad canónica: SHA-256 y conteos fijados para B1/B2; IDs, orden, textos, vocabulario, lecciones, ejercicios, opciones y respuestas idénticos salvo `unitNumber` documentado.
- Regresión: Path, desbloqueos, finalización, SRS, diccionario, backup/restore, evaluación, type checks, E2E y Offline quality reports.
- Medición: bytes de `index.html`, bytes transferidos en cold start y solicitudes por nivel antes/después.

**Decisión de seguridad:** no iniciar todavía la extracción de producción. Primero hay que desacoplar `App.init()` del supuesto de que todos los niveles están materializados y definir el contrato de nivel ligero; mover 1 MB de datos antes de eso produciría un falso lazy loading o rompería consumidores sincrónicos.


## Microtarea 128 — lista de niveles de arranque

- Se añade el campo opcional `initialLevels` al contrato de `LanguageManager`, también declarado en `types/guardi.d.ts`. La validación exige A1/A2, niveles CEFR admitidos, sin duplicados, y que cada nivel exista en `curriculum`.
- Indonesio fija A1/A2 como conjunto inicial. `App.init()` usa ese conjunto cuando está declarado y conserva el fallback anterior (`Object.keys(curriculum)`) para el resto de idiomas.
- La intención es que añadir B1/B2 al registro indonesio no los haga eager en el arranque. El contrato no reemplaza aún los arrays inline ni cambia el selector: esos pasos pertenecen a las siguientes microtareas.
- No se modifica contenido curricular, loader, Service Worker, audio, SRS ni backup.

**Validación:** type checks y regresión de esta PR deben ejecutarse sobre el HEAD final.


## Update 2026-12-10 — Indonesian B1/B2 extraction handoff

PR #1296, #1297 and #1298 are merged. B1/B2 are still inline in `index.html`; extraction and initial-payload reduction are not complete. The verified compatibility blockers, file layout, safe execution order and extraction invariants are documented in [INDONESIAN_B1_B2_EXTRACTION_HANDOFF.md](./INDONESIAN_B1_B2_EXTRACTION_HANDOFF.md). Do not remove inline data until the SRS, progress, dictionary, tap-translation, backup and offline consumers have been migrated and tested.
