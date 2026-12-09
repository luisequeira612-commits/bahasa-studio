# Continuidad de modularización UX de Guardi

**Actualizado:** 9 de diciembre de 2026  
**Estado:** auditoría y planificación; no se ha implementado ningún cambio de código.  
**Alcance:** modularización de `index.html` y mejoras UX. Esta hoja no sustituye las reglas generales de `AGENTS.md`, `SKILL.md` ni el estado curricular.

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

- PR #1204 sigue abierta y en draft; modifica `index.html`, `service-worker.js`, `.github/workflows/regression.yml`, `MEMORY.md` y `docs/WORK_STATE.md`, entre otros. Su diff es extraordinariamente amplio y su estado debe investigarse antes de editar los archivos compartidos.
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
