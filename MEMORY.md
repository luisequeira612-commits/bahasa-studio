# Guardi — memoria operativa
Actualizado: 28 dic 2026.

## Migración TypeScript vigente
- Migrar la lógica propia por módulos, primero tipando y adaptando con compatibilidad y después consolidando fuentes `.ts`; excluir currículos, traducciones, dependencias y artefactos generados como fuentes.
- PR #1455: progresión de curso; #1456: motor SRS; #1457: IndexedDB. Todas fusionadas.
- Post-merge de #1457: Regression, JavaScript type checks y Pages completados correctamente en `43516a7affa21b6e204e8af4747ebddecb2c5487`.
- PR #1459 fusionada: contrato de verificación de fuentes y sincronía de scripts TS.
- PR #1460 fusionada en `main` como `046cc1d9bfe1a90df6eb9aaa4ac9926f004f796b`: `LessonEngine` migrado a `src/lesson-engine.ts` con runtime `lesson-engine.js`; se conserva su API global y se tipan sus dependencias. Regression, JavaScript type checks y GitHub Pages build/deploy completados correctamente tras el merge.
- Siguiente bloque autorizado: extraer y tipar `App`; después inventariar scripts propios `.mjs` y pruebas propias `.cjs` / `.mjs`.
- Próximo: App; después inventariar scripts propios `.mjs` y pruebas `.cjs` / `.mjs`. Los 223 archivos curriculares bajo `languages/` quedan fuera del alcance.
- No usar `any` indiscriminado ni `@ts-nocheck`; no cambiar comportamiento, UI, contenido curricular, IndexedDB v1 ni backup JSON v3.
## Decisión vigente del dueño
- Indonesio (id) se retira definitivamente de la app porque los derechos de la voz/modelo de audio no estaban suficientemente claros. No volver a generar ni distribuir su audio sin una revisión independiente que aclare derechos.
- El reemplazo estratégico será chino mandarín simplificado (zh-Hans), pero todavía no está registrado ni disponible. Griego moderno (el) queda como posible idioma adicional después de los diez objetivos.
- Esta decisión supersede las tareas históricas de extracción, metadata, audio y currículo indonesio B1/B2. Los archivos curriculares y trackers que aún existan en el repositorio son archivo histórico, no runtime.

## Estado de Guardi
- PWA estática, gratuita, online-first, vanilla JS/TypeScript gradual, GitHub Pages; interfaz y explicaciones en español. Se conserva almacenamiento local ligero para progreso y preferencias.
- Cursos disponibles: portugués brasileño (pt-BR), inglés estadounidense (en), italiano (it) y francés (fr), A1–B2.
- Catálogo técnico actual: pt-BR, en, it, fr, de, nl, ru, ja, ko. Solo los cuatro primeros están disponibles. Alemán sigue en trabajo separado y no debe tratarse como publicado.
- Hoja de ruta objetivo: pt-BR → en → it → fr → de → nl → ru → ja → ko → zh-Hans; completar A1–B2 antes de avanzar al siguiente idioma.
- El usuario trabaja desde Android; no pedir comandos locales, PC, ZIP ni instalaciones. Preferir GitHub Actions y enlaces directos a workflows.

## Retirada de indonesio — PR #1309
- Rama: chore/retire-indonesian-runtime-20261211; PR #1309 todavía draft/no fusionada. No fusionar sin aprobación explícita del dueño.
- language-manager.js, shell, reproductor, cachés, exportador, configuración de voces y manifiesto ya no registran id.
- Se retiraron 2.392 clips MP3 indonesios (16.743.296 bytes), el modelo de voz, 30 muestras antiguas y los manifiestos/rutas legacy. También se retiraron los módulos de conversación y evaluación independiente que solo servían al curso indonesio.
- tap-translation.js y curriculum-loader.js ya no contienen adaptadores idn/translate_id_es. Los ejemplos de escritura se cambiaron a portugués y esa práctica solo aparece para pt-BR hasta localizarla en otros idiomas.
- StudyHistory usa claves namespaced para todos los idiomas actuales. La clave histórica indonesa queda intacta pero no se importa como portugués. Backups con language id o sin idioma se rechazan; nunca se reinterpretan como pt-BR.
- No se modificaron IndexedDB v1 ni el esquema de backup JSON v3.

## Mediciones verificadas en la rama
- index.html: 263.116 bytes frente a 1.947.906 en main (−1.684.790 bytes; −86,5 %).
- audio/manifest-multilingual.json: 2.252.953 bytes frente a 10.860.819 (−79,3 %). Solo contiene campos de runtime: id, language, locale, text, file.
- Manifiesto actual: 16.575 entradas — EN 7.175; FR 3.595; IT 3.195; PT-BR 2.610. La comparación contra main confirma que se conservan todas las entradas de esos cuatro idiomas; solo se quita id.
- Service Worker shell cache: bahasa-studio-v3.8.179. El caché de audio es independiente por idioma.

## Audio y licencias
- Inglés: Kokoro af_heart; francés: Kokoro ff_siwis (atribución SIWIS CC BY 4.0); italiano: Piper Paola (atribuciones documentadas); portugués brasileño: biblioteca MP3 existente.
- La generación Opus de EN/IT/FR usa GitHub Actions y tools/generar_audio.py. Mantener SHA-256 y el límite total de almacenamiento de GitHub.
- No usar TTS del dispositivo como sustituto de clips offline; no incorporar voces/modelos sin licencia y atribución claras.

## Reglas permanentes
- Cero backend, cuentas, pagos, APIs de pago o costos recurrentes; no añadir dependencias sin necesidad y aprobación.
- Preservar IndexedDB v1 y backup JSON v3; no migraciones destructivas.
- Mantener cursos separados por idioma/nivel/unidad, carga offline y pruebas de importación/exportación.
- Actualizar README al publicar idiomas; distinguir disponibilidad real del catálogo técnico.
- Trabajar en microtareas, una PR de implementación a la vez; indicar qué se cambió, qué se probó y qué falta.


## 2026-12-28 — Migración TypeScript de políticas de nivel de curso
- En PR: se extraen `isA1Complete`, `isB1Complete`, `isPublishedB2Unit` y `getLearningLevels` del bloque inline a `src/course-level-policy.ts` con `strict: true`; el artefacto `course-level-policy.js` conserva el contrato global.
- Se añaden pruebas de finalización, filtro A2, publicación B2, no mutación del currículo y API congelada. No se cambian reglas, contenido, progreso ni persistencia.
- El bloque `App` principal sigue pendiente; esta extracción prepara su reducción por responsabilidades.


## 2026-12-28 — Migración TypeScript del helper de escritura guiada
- En PR: se extrae únicamente la lógica de selección/fallback de `getGuidedWritingChecklist` a `src/guided-writing-checklist.ts` con `strict: true`.
- Los textos y registros de checklist permanecen en `index.html` como contenido curricular; no se traducen, reescriben ni se mueven a TypeScript.
- Se conserva la firma global usada por App y se añaden pruebas para coincidencia exacta, fallback y API congelada.


## 2026-12-28 — Migración TypeScript de utilidades SRS de vocabulario
- En PR: `src/srs-vocabulary-utils.ts` contiene la adaptación y deduplicación del vocabulario para repaso; `App` conserva su API global.
- Se añaden pruebas de entradas incompletas, deduplicación por texto normalizado y preservación de los objetos curriculares originales.
- Sin cambios en SRS persistido, historial, IndexedDB v1, backup JSON v3 ni contenido curricular.


## 2026-12-28 — Migración TypeScript de priorización de repaso SRS
- En PR: `src/srs-review-prioritization.ts` encapsula el ranking del historial y las listas de vocabulario débil/errores aislados.
- Se agregan pruebas de prioridad, filtros de calidad, límite de cinco recomendaciones y preservación de entradas.
- Sin cambios en esquema SRS, IndexedDB, backups ni currículo.


## 2027-01-01 — Extracción inicial de App: selector de idioma
- En la rama `typescript/app-core-batch-13` se extrae el renderizado del selector de idioma a `src/study-language-selector-view.ts` y `study-language-selector-view.js`.
- `App.renderStudyLanguageSelector()` conserva su API y delega el DOM al módulo tipado. Se preservan los textos, atributos accesibles y comportamiento cuando no hay idioma activo.
- Se añade prueba del renderizado, ausencia de nodos y API congelada. Se incluye el runtime en el preview estático.
- No se cambia el catálogo de idiomas, currículo, progreso, IndexedDB v1 ni backup JSON v3. La validación CI queda pendiente.


## 2027-01-01 — Lote 14: navegación de App
- En la rama `typescript/app-navigation-batch-14` se extrae la orquestación de `App.switchView()` a `src/app-navigation-actions.ts` con artefacto `app-navigation-actions.js`.
- App conserva su fachada y pasa callbacks explícitos; se mantienen las clases de vista/navegación, `aria-current`, refresco SRS y navegación a la ruta.
- Se añaden pruebas de comportamiento y se integra el test y el runtime en CI/preview. La rama está apilada sobre el lote 13 porque ambos cambios tocan `index.html`.
- Sin cambios en cursos, progreso, IndexedDB v1 ni backup JSON v3.


## 2027-01-01 — Lote 15: acciones de persistencia del navegador
- En `typescript/storage-status-actions-batch-15-rebased` se extrae la consulta de persistencia del navegador a TypeScript con runtime compatible.
- App conserva la fachada; se preservan los cuatro estados y la ausencia de consulta cuando no existe el indicador.
- Añadidas pruebas e integración en Regression/preview. No se modifica IndexedDB v1 ni backup JSON v3.


## 2027-01-01 — Lote 16: ciclo de vida de paneles de aprendizaje
- Se extraen la apertura/cierre de hojas de acciones, el retorno del foco, el cierre por backdrop y la apertura diferida de herramientas a `src/learning-action-sheets.ts` con runtime compatible.
- App conserva sus métodos públicos como fachadas; se mantienen la transición de 180 ms, el respeto a movimiento reducido y el foco de retorno.
- Se añaden pruebas de estados, temporización, foco y API congelada; se integra el test en Regression y el runtime en preview.
- No se modifican cursos, contenido, progreso, IndexedDB v1 ni backup JSON v3.


## 2027-01-01 — Lote 17: desplazamiento a la unidad actual
- Se extrae el cálculo de desplazamiento de `App.scrollToCurrentUnit()` a `src/current-unit-scroll-actions.ts` con runtime compatible.
- App conserva su fachada y entrega el callback de actualización de visibilidad; se preservan el banner fijo, la burbuja de inicio, el centrado alternativo y `prefers-reduced-motion`.
- Se añaden pruebas para los tres modos de desplazamiento, ruta/unidad ausente y movimiento reducido; se integra Regression y preview.
- No se modifican navegación, progreso, currículo, IndexedDB v1 ni backup JSON v3.


## 2027-01-01 — Lote 18: orquestación del panel SRS
- Se extrae la orquestación de `App.updateSrsView()` a `src/srs-dashboard-orchestrator.ts` y runtime compatible.
- El módulo coordina carga de repasos, vocabulario y aliases, agregación, resumen, priorización y recomendaciones; App conserva la fachada e inyecta los servicios de dominio.
- Se añaden pruebas para estadísticas, unidades accesibles, evaluaciones pendientes, recomendaciones, DOM opcional y API congelada.
- Se mantienen intactos el motor SRS, sus datos persistidos, IndexedDB v1 y backup JSON v3.


## 2027-01-01 — Lote 19: acciones de la hoja de idioma
- Se extraen el renderizado contextual, la apertura con restauración de foco y el cambio de idioma a `src/study-language-sheet-actions.ts` con runtime compatible.
- App conserva las fachadas e inyecta LanguageManager, progreso de nivel, vista, navegación y recarga.
- Se añaden pruebas para idioma activo/ausente, progreso, foco, cambio correcto, error y API congelada.
- No se alteran idiomas, cursos, progreso, IndexedDB v1 ni backup JSON v3.


## 2027-01-01 — Lote 20: orquestación del progreso de estudio
- Se extraen las fachadas de XP, registro de actividad/skills/sesiones, objetivo diario, historial y actualización del panel a `src/study-progress-actions.ts` con runtime compatible.
- App inyecta los servicios ya existentes de actividad, historial, dashboard, persistencia y UI; no se duplican algoritmos de dominio.
- Se añaden pruebas de persistencia, errores, ausencia de APIs opcionales, renderizado y refresco de UI.
- Se preservan IndexedDB v1, los datos de progreso y el comportamiento de objetivos.


## 2027-01-01 — Lote 21: apertura y acciones de la ficha de unidad
- Se extraen la apertura de la ficha, el inicio de la siguiente lección/evaluación y la selección de lecciones de repaso a `src/unit-sheet-open-actions.ts` con runtime compatible.
- App conserva las fachadas y proporciona dependencias explícitas de progreso, desbloqueo, navegación y DOM; se mantienen el contenido visual y la restauración del foco.
- Se añaden pruebas de apertura, bloqueo, repaso, evaluación final, validación de índices y API congelada; se integra Regression y preview.
- No se modifican cursos, datos curriculares, progreso persistido, IndexedDB v1 ni backup JSON v3.


## 2027-01-01 — Lote 22: acciones de renderizado del diccionario
- Se extraen el renderizado contextual del diccionario y el filtrado de tarjetas a `src/dictionary-actions.ts` con runtime compatible.
- App conserva las fachadas y entrega idioma activo, locale, vocabulario adaptado, vista y síntesis de voz como dependencias.
- Se añaden pruebas de adaptación, filtros, APIs opcionales y API congelada; se integra Regression y preview.
- No se modifica contenido curricular, progreso, IndexedDB v1 ni backup JSON v3.


## 2027-01-01 — Lote 23: acciones de recomendaciones adaptativas
- Se extrae el renderizado/orquestación de acciones de recomendaciones a `src/adaptive-recommendation-actions.ts` con runtime compatible.
- App conserva su fachada e inyecta políticas, vista, sesión SRS, refuerzo de palabras, evaluación, escritura y lecciones.
- Se preserva el orden de acciones y se añaden pruebas de cada ruta, APIs opcionales y API congelada.
- No se modifican el modelo de recomendación, el motor SRS, los cursos ni el progreso persistido.


## 2027-01-01 — Lote 24: acciones del selector de nivel
- Se extraen el renderizado y la apertura del selector de nivel a `src/learning-level-sheet-actions.ts` con runtime clásico.
- App mantiene sus métodos públicos y entrega progreso, nivel seleccionado, niveles en carga, disponibilidad A2, vista y navegación mediante dependencias.
- Se conservan los metadatos de niveles aún no cargados y el bloqueo de niveles que están cargando.
- Pruebas de renderizado/apertura y actualización de Regression/preview. Sin cambios al currículo ni a la política de desbloqueo.
