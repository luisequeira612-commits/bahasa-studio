# Guardi — estado de trabajo
Actualizado: 28 dic 2026.

## Migración TypeScript — runtime (28 dic 2026)

- PR #1455 fusionada: progresión de curso en `src/course-progression.ts` / `course-progression.js`.
- PR #1456 fusionada: motor SRS en `src/srs-engine.ts` / `srs-engine.js`.
- PR #1457 fusionada: IndexedDB en `src/db.ts` / `db.js`; se preservan IndexedDB v1, stores, namespacing y backup JSON v3.
- Verificación posterior a #1457: Regression, JavaScript type checks y GitHub Pages build/deploy completados correctamente en el commit `43516a7affa21b6e204e8af4747ebddecb2c5487`.
- PR #1459 fusionada: contrato de verificación de fuentes y cobertura de sincronía de scripts propios TypeScript.
- HEAD de `main` verificado antes de esta tarea: `fa96e3df19c1486a5447d781d5010098b4119ecb`; Regression, type checks y Pages completados correctamente.
- Rama activa: `typescript/lesson-engine`. Extrae el objeto de 683 líneas aprox. `LessonEngine` de `index.html` a `src/lesson-engine.ts` y su runtime `lesson-engine.js`.
- El runtime se carga después de `srs-engine.js` y antes del script principal que declara `App`; los accesos a `App`, `CurriculumLoader` y `SRSEngine` se resuelven de forma diferida para conservar el orden de inicialización.
- Se actualizan pruebas que inspeccionaban el bloque inline, se añade prueba de extracción y se incorpora el archivo al preview estático.
- PR #1460 fusionada por squash en `main`: commit `046cc1d9bfe1a90df6eb9aaa4ac9926f004f796b`. Extracción de `LessonEngine` (aprox. 683 líneas) a `src/lesson-engine.ts` y runtime generado `lesson-engine.js`.
- Se tipan ejercicios, progreso, fachadas de `App`, `CurriculumLoader` y `SRSEngine`, DOM y motores auxiliares. Los accesos a dependencias inicializadas después se resuelven mediante funciones diferidas.
- Se mantiene el comportamiento del motor: progresión, evaluaciones, XP, reintentos, escritura guiada, matching, pronunciación y persistencia. No cambian IndexedDB v1, stores, namespacing ni backup JSON v3.
- Se adaptan pruebas que inspeccionaban el código inline; se añaden pruebas de extracción y orden de carga, y se incluye el runtime en el artefacto de preview.
- Post-merge en `046cc1d9bfe1a90df6eb9aaa4ac9926f004f796b`: Regression run `52269015206` y JavaScript type checks run `52269015181` completados correctamente; GitHub Pages build/deploy run `52269013465` completado correctamente. No se ha hecho validación visual en Android.
- Siguiente bloque después de esta PR: extraer/tipar `App`; después revisar scripts propios `.mjs` y pruebas propias `.cjs` / `.mjs`. Los 223 archivos curriculares de `languages/` permanecen fuera del alcance.
## 2026-12-22 — Publicación completa de alemán A1

- Decisión aprobada: publicar las 35 unidades A1 en una sola entrega, conservando `verification.status: not_checked` como metadato interno. La publicación no se presenta como certificación lingüística/MCER.
- El manifiesto expone U1–U35 y el Service Worker precarga los ocho bloques curriculares, incluido el bloque U21–U35 existente. Caché actualizado a `bahasa-studio-v3.8.183`.
- Se conservan los 1.028 audios Opus y sus hashes ya verificados; no se regeneran ni modifican. A2–B2 siguen ocultos. No se cambia IndexedDB, backups ni progreso.
- La publicación queda sujeta a CI y despliegue de esta PR.

## 2026-12-21 — Audio alemán A1 completado; publicación inicial por etapas

- Currículo alemán A1: 35 unidades estructuralmente recuperadas. Las 35 unidades están preparadas para publicación (`publishedUnits: [1..35]`); el vocabulario conserva `not_checked` como estado interno. El vocabulario conserva `not_checked`: la estructura no equivale a validación lingüística ni certificación MCER.
- Audio A1 completo: 1.028 clips Opus para U1–U35, con 1.028 hashes SHA-256 verificados. Se reutilizó audio legado verificable y se generaron los clips faltantes con Thorsten Piper CC0 1.0. La generación, pruebas de manifiesto y límite de tamaño pasaron.
- PR #1322 de audio fusionada. El manifiesto alemán está integrado en `audio/de/manifest.json`, `audio/de/metadata.json` y `audio/manifest-multilingual.json`.
- Se corrigieron tres bloqueos del pipeline: rama de audio antigua sin metadatos de origen CEFR, ruta incorrecta del README del modelo Piper y Service Worker obsoleto en la rama de generación.
- La publicación completa habilita alemán A1 U1–U35. A2–B2 permanecen ocultos. No se modifican IndexedDB ni el backup JSON v3.

---

## Publicación alemana A1 inicial — completada
- PR #1326 fusionada en `main`; commit de merge/squash: `d33fe38bf963bc807b6bc056cd3ae54432a5d4ef`.
- GitHub Pages build y deploy completados correctamente para ese commit (run #50930607246).
- Alemán está habilitado en el catálogo con audio grabado Thorsten Piper CC0 1.0.
- A1 contiene 35 unidades publicadas; el vocabulario conserva `not_checked` como metadato interno y no se afirma certificación lingüística completa. A2–B2 permanecen deshabilitados.
- PR #1322 de audio fusionada: 1.028 clips Opus, 1.028 hashes SHA-256 verificados y cobertura de U1–U35.

## Decisión del dueño
Indonesio queda retirado. No se reactivará ni se regenerará audio hasta que exista una revisión independiente que aclare los derechos de la voz y del modelo. Mandarín simplificado (zh-Hans) es el reemplazo estratégico futuro, pero no se registra ni se publica en esta PR. Griego moderno puede evaluarse después de los diez objetivos.

## Cambios implementados en la rama
- Eliminado id del catálogo activo, los defaults de runtime, los adaptadores de vocabulario, la práctica de conversación y la evaluación independiente.
- Quitados clips, modelo de voz, muestras antiguas, manifiestos y cachés legacy de indonesio. El Service Worker ya no precarga esos recursos.
- Retirados el panel, temario y código del generador de lecciones con IA; también desapareció el runtime de lecciones personalizadas exclusivo del curso antiguo. El motor de ejercicios y los repasos de fallback ahora usan vocabulario adaptado por idioma (`target`/traducción), con tipos genéricos `mc` y `fill`; no queda lógica activa `idn`/`translate_es_id`.
- Los ejemplos de escritura se sustituyeron por portugués; la práctica independiente solo está habilitada para pt-BR hasta disponer de prompts localizados para otros idiomas.
- Las herramientas de auditoría, contrato por unidad y cola editorial leen currículos PT-BR mediante `loadAuthoredLessonLevels`. El detector de ambigüedad semántica también se migró a `target`/`esp`; se retiraron el detector de prerrequisitos gramaticales y la sincronía de trackers, ambos ligados al currículo indonesio. `validate-curriculum` ya no acepta manifiestos raíz legacy. Se retiraron los extractores inline B1/B2 y el workflow diagnóstico de audio. Se eliminaron los archivos raíz `curriculum-a1.js` y `curriculum-a2.js`, sus pruebas antiguas y la última rama `CustomLessons` del renderizador. `study-activity.js` ya no reconoce `translate_es_id`. Los CSV de auditoría léxica antiguos se conservan solo como documentación histórica; su script de sincronía salió de CI y no participan en runtime.
- README.md y docs/AUDIO.md están sincronizados. MEMORY.md y este documento reflejan la decisión actual.

## Medición
- index.html: 224.835 bytes frente a 1.933.106 en main; reducción de 1.708.271 bytes (88,4 %).
- audio/manifest-multilingual.json: 2.252.953 bytes frente a 10.860.819; reducción de 79,3 %.
- Se eliminaron 2.392 clips MP3 indonesios (16.743.296 bytes), el modelo de voz asociado y 30 muestras antiguas.
- Manifiesto runtime: 17.603 entradas: EN 7.175, FR 3.595, IT 3.195, PT-BR 2.610 y DE 1.028. Los 1.028 clips alemanes tienen SHA-256 verificado.
- Shell cache del Service Worker: bahasa-studio-v3.8.183; precarga el índice alemán A1 y sus ocho bloques U1–U35. Se quitó `storage-status-view.js` de la precarga y del paquete preview; el indicador de lecciones generadas desapareció con el runtime retirado. El preview solo valida `index.html`; `assessment.html` permanece ausente.

## Compatibilidad que debe preservarse
- IndexedDB continúa en v1; no se cambió ningún store ni esquema.
- Backup JSON v3 no cambió. Backups indonesios o sin language se rechazan explícitamente; no se deben reinterpretar como portugués.
- La clave histórica bahasaStudioStudyHistoryV1 se conserva, pero no se importa en el historial pt-BR; todas las lenguas actuales usan claves namespaced.

## Verificación
- La PR #1322 de audio pasó Regression, JavaScript type checks, Audio batch safety y offline quality reports antes de fusionarse.
- La PR #1326 pasó Regression, JavaScript type checks y offline quality reports antes de fusionarse.
- La generación verificó los 1.028 archivos Opus y sus SHA-256, además de cobertura A1 U1–U35 y el presupuesto estático de audio.
- GitHub Pages construyó y desplegó correctamente el commit de publicación.
- No afirmar que A1 completo está lingüísticamente certificado: U1–U35 están publicadas, pero el vocabulario conserva `not_checked`. Las unidades publicadas no deben presentarse como certificación MCER completa.

## Próximos pasos vigentes

La dirección aprobada es online-first. Las comprobaciones de disponibilidad offline de cursos y audios que aparecen en secciones históricas ya no son criterios de aceptación.

1. Completar la estabilización y modularización gradual del JavaScript, extrayendo únicamente límites con responsabilidades claras y pruebas suficientes.
2. Verificar en navegador y, cuando haya acceso a dispositivo, en Android: carga online de cursos, navegación entre unidades, estados de red lenta/fallo/reintento y conservación del progreso.
3. Mantener IndexedDB v1, preferencias y backup JSON v3 compatibles; no borrar progreso ni introducir backend, cuentas o sincronización multidispositivo sin aprobación.
4. Mantener la reproducción de audio y la integración TTS del dispositivo; no prometer que cursos o contenido estén disponibles sin conexión.
5. Evaluar la migración gradual a TypeScript cuando la modularización y las pruebas ofrezcan límites estables. Kotlin queda para integración Android nativa; Rust solo se considerará si mediciones reales justifican su uso.
6. Mantener A2–B2 de alemán ocultos hasta su validación independiente. Tratar zh-Hans como fase curricular separada.

## Histórico supersedido
Las microtareas antiguas de extracción B1/B2, índice de metadata y audio indonesio quedan cerradas por la decisión de retirada del 11 dic 2026. No reanudar esos planes.

## 2026-12-25 — Decisión online-first aprobada

- El propietario aprobó retirar el requisito de estudio completamente offline. La arquitectura objetivo requerirá conexión para cargar cursos y contenido; no se planifican descargas masivas ni soporte garantizado de lecciones offline.
- Se conserva IndexedDB v1 para progreso/historial/preferencias y se preserva el backup JSON v3. No borrar progreso ni confundir datos persistentes con caché regenerable.
- No se aprueban por ahora cuentas, backend ni sincronización multidispositivo.
- La app publicada sigue siendo PWA y el Service Worker actual conserva precargas/cachés offline: la decisión está documentada, no implementada todavía.
- Se añadieron docs/ARCHITECTURE.md y MIGRATION.md con arquitectura objetivo y fases.
- Próximo paso: auditoría de consumidores de Service Worker, cachés de audio, IndexedDB y pruebas offline antes de cualquier cambio de runtime.


## 2026-12-25 — Fase 1: auditoría online-first

- Auditoría estática completada en `docs/ONLINE_FIRST_AUDIT.md`.
- Se identificaron precarga masiva del Service Worker, cachés de audio por idioma, descargas manuales mediante `offline-audio-manager.js`, carga curricular dinámica, IndexedDB `BahasaStudio3DB` v1 y backups JSON v3.
- Conclusión: retirar precarga y descargas offline por etapas; conservar IndexedDB, progreso, preferencias y backups. No retirar todavía Service Worker ni caché de audio hasta decidir PWA y estrategia TTS.
- No se modificó runtime ni se ejecutaron pruebas locales en esta auditoría.
- Próximo paso: Fase 2, contrato de carga online y pruebas de red lenta/fallo/reintento.

## 2026-12-25 — Fase 2: contrato de carga online

- PR #1334 fusionada: los currículos publicados se resuelven desde `curriculum-loader.js` bajo demanda y se validan los bloques solicitados.
- PR #1335 fusionada: los fallos de carga online no leen ni escriben IndexedDB/localStorage y no alteran el progreso.
- Se mantiene IndexedDB `BahasaStudio3DB` v1 y el backup JSON v3. Los bloques curriculares no forman parte del precache del Service Worker.
- CI de la PR #1335 quedó verde en el HEAD exacto antes de fusionar.

## 2026-12-25 — Fase 2B: retirar Gemini del runtime

- PR #1337 fusionada como `8ce3ef0c3c7f405cbff5e35e4892e741676bd08d`; Regression #8453 y TypeScript #4571 pasaron en el HEAD exacto.
- Se retiraron el cliente Gemini, su endpoint, la interfaz de clave y el chat sin respuestas locales útiles.
- La pantalla se sustituyó por Ayuda de estudio con accesos al curso y al diccionario.
- En el arranque se elimina únicamente `settings/geminiApiKey`; el resto de ajustes, progreso, IndexedDB v1 y JSON v3 se conservan.

## 2026-12-25 — Fase 3A: retirar descargas manuales de audio

- La fase elimina la interfaz de preparación offline, `offline-audio-manager.js` y sus pruebas exclusivas.
- Se conservan los archivos de audio, las atribuciones, el motor de reproducción, speechSynthesis y las cachés del Service Worker usadas por clips solicitados durante la reproducción.
- Las cachés existentes no se borran porque comparten el espacio que usa el Service Worker para el almacenamiento oportunista de audio.
- Próximo paso: reducir la precarga del shell y revisar el manifiesto multilingüe de audio (3,56 MB), que actualmente se carga desde `audio-engine.js`.
## 2026-12-25 — Fase 3B: manifiesto de audio bajo demanda

- Se eliminó el manifiesto multilingüe de 3,56 MB del precache y de la inicialización de AudioEngine.
- Los idiomas con audio grabado declaran su extensión estable (`mp3` para pt-BR; `opus` para it, fr y de); las rutas se construyen desde el hash SHA-1 del texto.
- Los manifiestos JSON siguen en el repositorio para generación y auditoría, pero no se solicitan durante el arranque.
- El Service Worker solicita el inventario SHA-256 del idioma solo al reproducir el primer clip, lo guarda si hay espacio y verifica el clip antes de cachearlo.
- La migración de cachés antiguas no hace solicitudes de red al activarse. Si no se puede obtener o guardar el inventario, la reproducción online sigue disponible sin cachear bytes no verificados.
## 2026-12-25 — Fase 3C: sin precarga del shell

- `service-worker.js` ya no descarga los 36 recursos del shell durante `install`; el evento activa el worker sin `cache.add`/`cache.addAll`.
- Se conserva la caché dinámica stale-while-revalidate para recursos same-origin solicitados y la caché separada de audio verificado.
- No se promete disponibilidad offline. Los recursos que no se han solicitado requieren conexión; IndexedDB, progreso y backups no cambian.
## 2026-12-25 — Fase 3D: cachés acotadas

- `MAX_APP_CACHE_ENTRIES = 100` limita recursos de la app y metadata SHA-256.
- `MAX_AUDIO_CACHE_ENTRIES_PER_LANGUAGE = 100` limita clips verificados en cada caché de idioma.
- Las revalidaciones eliminan y vuelven a insertar la entrada para mantener orden de recencia; el recorte quita las más antiguas.
- La migración aplica el límite a clips verificables. Si falta el inventario, conserva la caché legacy hasta disponer de evidencia, sin bloquear la reproducción online.

## 2026-12-25 — Fases online-first 3E–3F

- PR #1345 fusionada como `93aa15eb9c7d0c63a6f3db9fb115c288bf2a4dc1`; los bloques curriculares usan `cache: 'no-store'` y no entran en Cache Storage.
- Regression, TypeScript, auditorías curriculares/inglés, progresión y accesibilidad móvil pasaron en el HEAD exacto antes de fusionar.
- La revisión de expiración no justifica un TTL genérico: los recursos de app se revalidan por red y se limitan por FIFO; los clips se verifican por SHA-256; las cachés legacy sin inventario siguen preservándose para no destruir la única copia no verificable.
- Se conserva IndexedDB v1, progreso, preferencias y backup JSON v3. La siguiente fase del plan es estabilización y modularización gradual, precedida por inventario del código actual.

## 2026-12-25 — Modularización gradual: PR #1348

- PR #1348 fusionada como `8b296943bf41c77ee65495c369dbba925b245f92` después de CI verde en HEAD `de21d0d160709dbd81e8fea3c3c89346b52e3a53`.
- Se extrajo la fusión pura de snapshots SRS a `srs-records.js`, con pruebas para deduplicación, suma de historiales, timestamps, compatibilidad legacy y no mutación.
- Se preservan IndexedDB v1 y backup JSON v3.
- Próxima unidad aislable identificada: Fisher–Yates y protección del orden canónico en ejercicios. Se mantendrá separada de la construcción de lecciones y del estado de progreso.


## 2026-12-25 — Modularización gradual: PR #1349

- PR #1349 fusionada como `93f5842b738f9e738ac1c551396f3dbf13b45fac` después de Regression (64 pasos), TypeScript y quality reports verdes en el HEAD exacto `11832d31e7644d055a764246976eedee4ccb90ea`.
- Se extrajeron Fisher–Yates y la protección del orden canónico a `exercise-shuffle.js`; se conservan los call sites y no se cambia la generación curricular.
- Próxima unidad pequeña identificada: dos utilidades puras de progreso de lecciones; la lógica de desbloqueo permanece en el script principal.


## 2026-12-25 — Modularización gradual: PR #1350

- PR #1350 fusionada como `32a65a65fb5fd7a2c5dd3cd718fea2ebdb8021b1` después de Regression (65 pasos), TypeScript y quality reports verdes en HEAD exacto `5fe2a2edfd478d68c6827e0371a03a3314cda677`.
- Se extrajeron `unitLessonProgressKey` e `isUnitAssessmentPassed` a `unit-progress-utils.js`; se mantiene el umbral inclusivo del 80 %, el separador `::` y las reglas de desbloqueo existentes.
- IndexedDB v1, progreso y backup JSON v3 permanecen intactos.
- Siguiente unidad aislable: utilidades puras para agregar contadores y timestamps SRS, sin mover recomendaciones adaptativas ni acceso a IndexedDB.


## 2026-12-25 — Modularización gradual: PR #1351

- PR #1351 fusionada como `a00afec937dc4fda8aa1c373a1ed3912c18e5541` tras Regression, TypeScript y Offline quality reports verdes en HEAD exacto `73a6874e117a976ad320c66496d1c1e337ad5ce8`.
- Se extrajeron `normalizeSrsCount`, `earliestValidTimestamp` y `updateLatestSrsQuality` a `srs-aggregation-utils.js`; `AdaptiveLearning` conserva su API pública y comportamiento.
- No se modifican registros SRS persistidos, IndexedDB v1 ni backup JSON v3.
- Siguiente unidad aislable: validación y normalización pura de registros diarios del historial de estudio; mantener claves, versión y retención actuales.

## 2026-12-25 — Modularización gradual: PR #1353

- PR #1353 fusionada como `2bae899ff67cc1d797efa5c0ef9a35f9f018dce6` después de Regression y JavaScript type checks verdes en el HEAD exacto `cabe6bbb08c71773a8078b3777cb426f6dce9e39`.
- Se extrajeron utilidades puras de fecha, validación de contadores y normalización de estadísticas de habilidades a `study-activity-records.js`; `StudyActivity` conserva su API pública.
- Se mantienen las reglas de rachas, XP, objetivos y registro de actividad, además de IndexedDB v1 y el contrato JSON v3.
- Siguiente paso: revisar los consumidores y límites del módulo antes de elegir otra extracción; no convertir refactorizaciones pequeñas en módulos artificiales.


## 2026-12-25 — Modularización gradual: PR #1355

- PR #1355 extrae el hash SHA-1 de texto usado para resolver rutas de audio a `audio-text-hash.js`; `AudioEngine.hashText` conserva su API y delega en el módulo.
- La normalización de texto, el algoritmo, el identificador truncado de 12 caracteres y las rutas MP3/Opus deben permanecer idénticos.
- Se añaden pruebas directas del módulo y se conserva la suite de integración del motor de audio. No se modifican clips, manifiestos, cachés ni configuración de idiomas.

## 2026-12-25 — Modularización gradual: PR #1355

- PR #1355 fusionada como `a6e5c51688641b91272f288d0659b3f72a4882ce` tras Regression y JavaScript type checks verdes en el HEAD exacto `30a86819b4fc8abf386ff6d69ba1483a950397f3`.
- `audio-text-hash.js` contiene el hash SHA-1 para rutas de audio; `AudioEngine.hashText()` mantiene la API pública y el mismo resultado.
- Se preservan normalización, UTF-8, hash truncado, rutas, clips, manifiestos y cachés.


## 2026-12-25 — Modularización gradual: selección de voces de audio

- En preparación: extraer coincidencia de locale, prioridad, selección ordenada y clave de voces del dispositivo a `audio-voice-utils.js`.
- `AudioEngine` conserva sus métodos públicos y el motor mantiene la selección de voz, locales de respaldo y reproducción actuales.
- La extracción no cambia audio grabado, TTS, preferencias, persistencia ni configuración de idiomas.


## 2026-12-26 — Modularización gradual: utilidades de análisis de habilidades

- PR #1357 fusionada como `a5c634cbd764e37c1bd7d088d429faac7ed6f14e` después de Regression (70 pasos), JavaScript type checks y Offline quality reports verdes en el HEAD exacto `47b58a1672ab20fc812c88166a683d7cfb9e6d72`.
- Se extrajeron coincidencia de locale, prioridad, orden estable y clave de voces a `audio-voice-utils.js`; `AudioEngine` conserva su API pública y el comportamiento de selección.

## 2026-12-26 — En preparación: utilidades de habilidades adaptativas

- Separar la lectura segura de estadísticas por idioma, selección de habilidad más débil y búsqueda de lección por cobertura de ejercicios a `adaptive-skill-utils.js`.
- `AdaptiveLearning` conservará su API pública y la lógica de prioridades/recomendaciones; no cambiar perfiles, progreso ni persistencia.
- La extracción requiere pruebas unitarias directas y de integración, Regression, TypeScript y quality reports verdes en el HEAD exacto.


## 2026-12-26 — Modularización gradual: política de recomendaciones adaptativas

- PR #1358 fusionada como `188b8bac64dfadcaa1651e267b4e305d341d5305`; la extracción de análisis de habilidades mantiene su API pública.
- Siguiente extracción: mover la política pura de prioridades y recomendaciones a `adaptive-recommendation-policy.js`; `AdaptiveLearning.recommend()` seguirá disponible como fachada.
- Se preservan el orden de prioridades, los mensajes, los tipos de acción, el tratamiento de errores SRS y la contextualización de habilidad. No se cambian datos persistidos ni acciones del dashboard.


## 2026-12-26 — Modularización: utilidades de texto de traducción al tocar

- Tras fusionar #1359, esta extracción parte directamente de `main` para evitar una dependencia entre PR.
- `tap-translation-text-utils.js` contiene escape HTML, tokenización Unicode y normalización localizada; el consumidor conserva vocabulario, candidatos, renderizado, parsers, burbuja y SRS.
- El arnés portugués carga la dependencia y las pruebas cubren Unicode, offsets, locales y escape HTML.


## 2026-12-26 — Modularización: normalización de reconocimiento de voz

- Se extrae la normalización de transcripciones a `pronunciation-text-utils.js`; el motor conserva captura de micrófono, eventos, mensajes y comparación orientativa.
- Se mantiene normalización locale-aware con Unicode NFD, eliminación de marcas diacríticas y puntuación; pruebas con portugués, francés, japonés y árabe.
- No se guarda audio ni transcripciones y no se modifica la política de privacidad.


## 2026-12-26 — Modularización: catálogo de práctica de escritura

- La extracción del catálogo A1–A2 se rebasó sobre el `main` actual: `writing-practice-tasks.js` contiene ocho situaciones y `WritingPractice` conserva API, selección, renderizado y registro.
- Las pruebas de catálogo e integración preservan textos, vocabulario, checklist y ejemplos; no cambia persistencia, XP ni SRS.

## 2026-12-26 — Modularización: validación del catálogo de idiomas

- Se extraen `validateLanguageConfig` y `validateLanguageCatalog` a `language-validation.js`, módulo puro; `LanguageManager` conserva sus métodos públicos y delega.
- La prueba de contrato del catálogo carga explícitamente el validador antes de `language-manager.js`, igual que la aplicación; evita que los harnesses de VM dependan del orden implícito.
- Se mantienen intactos catálogo, selección, disponibilidad, persistencia y migraciones.


## 2026-12-26 — Cobertura de regresión del motor de pronunciación
- Se añaden pruebas aisladas del ciclo de reconocimiento: locale del curso, inicio/parada, alternativas reconocidas, errores de permiso y ausencia de API.
- No se modifica el motor ni se almacenan grabaciones o transcripciones; la prueba se integra en Regression.


## 2026-12-26 — Casos límite del reconocimiento de voz
- Se amplía la cobertura de `PronunciationEngine` para API WebKit, resultados parciales, fin sin confirmación, errores de captura/sin voz y fallos al iniciar.
- Se comprueba que un evento tardío de una sesión anterior no sustituye la referencia de la sesión activa.
- Solo se usan dobles de prueba; no se captura ni persiste audio o transcripciones.


## 2026-12-26 — Corrección de eventos tardíos del micrófono
- Los eventos `result`, `error` y `end` de una sesión sustituida ya no pueden modificar el estado de la sesión activa ni reactivar su botón.
- `stop()` restaura el botón de su propia sesión de forma síncrona; el `end` posterior de esa sesión queda sin efecto.
- Se añade una regresión que comprueba ambos lados de la carrera: el final tardío no desbloquea la sesión nueva y el final de la sesión activa sí restaura el botón.
- No se modifica la política de privacidad ni se almacenan audio o transcripciones.


## 2026-12-25 — Modularización: presentación de la barra superior

- Se extraen el ajuste responsive del espacio y las etiquetas accesibles de racha/XP a `topbar-ui.js`.
- `App` conserva sus métodos públicos como fachada y delega en el módulo nuevo.
- No se cambia el cálculo ni el almacenamiento de racha, XP u objetivos diarios.
- Se añaden pruebas unitarias de etiquetas compactas/completas, atributos accesibles, cambio de breakpoint y ausencia de elementos.
- El módulo se incluye en el preview de PR; se incrementa la versión del Service Worker para actualizar el shell.


## 2026-12-26 — Cobertura TypeScript de vistas independientes

- PR #1390 incorpora `study-dashboard-view.js` al chequeo de TypeScript mediante contratos JSDoc/declaraciones compartidas; no cambia el renderizado ni los datos del dashboard.
- La comprobación incluye la API pública de la vista y el modelo opcional de racha, objetivo diario, XP, lecciones, repasos y habilidades.
- La vista mantiene su implementación JavaScript; esta etapa verifica tipos sin convertir módulos ni modificar el comportamiento en runtime.

## 2026-12-27 — Migración TypeScript de los 38 módulos de runtime en raíz

- PR #1452 fusionada como `a800c230`: `language-manager.js`, `audio-engine.js` y `course-route-view.js` migrados a `src/*.ts`, artefactos compilados sincronizados, guard `Array.isArray(supportedLanguages)` restaurado en `src/adaptive-skill-utils.ts` y verificación de paridad ampliada en CI a todos los `.js` emitidos en `build/`.
- Lote 10 (`typescript/final-root-modules-batch-10`): migra los 4 módulos raíz restantes (`curriculum-loader.js`, `service-worker.js`, `tap-translation.js` y `writing-practice.js`) a `src/*.ts` con `strict: true`.
- `src/service-worker.ts` se compila con `tsconfig.sw.json` (`lib: ["ES2022", "WebWorker"]`, `strict: true`, `noEmitOnError: true`) para evitar conflictos con `DOM`.
- `npm run typecheck` ahora ejecuta `tsc --project tsconfig.build.json --noEmit && tsc --project tsconfig.sw.json --noEmit`.
- Los 223 archivos curriculares bajo `languages/` permanecen en JavaScript por alcance. Queda únicamente el bloque `<script>` inline dentro de `index.html` (~2.382 líneas) como lógica JS pendiente de extracción en una fase posterior si se aprueba.


## 2026-12-28 — Migración TypeScript de políticas de nivel de curso
- En PR: se extraen `isA1Complete`, `isB1Complete`, `isPublishedB2Unit` y `getLearningLevels` del bloque inline a `src/course-level-policy.ts` con `strict: true`; el artefacto `course-level-policy.js` conserva el contrato global.
- Se añaden pruebas de finalización, filtro A2, publicación B2, no mutación del currículo y API congelada. No se cambian reglas, contenido, progreso ni persistencia.
- El bloque `App` principal sigue pendiente; esta extracción prepara su reducción por responsabilidades.


## 2026-12-28 — Migración TypeScript del helper de escritura guiada
- En PR: se extrae únicamente la lógica de selección/fallback de `getGuidedWritingChecklist` a `src/guided-writing-checklist.ts` con `strict: true`.
- Los textos y registros de checklist permanecen en `index.html` como contenido curricular; no se traducen, reescriben ni se mueven a TypeScript.
- Se conserva la firma global usada por App y se añaden pruebas para coincidencia exacta, fallback y API congelada.


## 2026-12-28 — Migración TypeScript de utilidades SRS de vocabulario
- En PR: se extraen la adaptación segura de vocabulario y la deduplicación por texto normalizado a `src/srs-vocabulary-utils.ts` con `strict: true`; `App` conserva las funciones globales y delega en el módulo.
- Se mantiene el vocabulario original como resultado, el idioma activo, la normalización locale-aware y los filtros de entradas sin texto/traducción.
- No se modifican datos SRS, historial, claves, backups, currículo ni disponibilidad de cursos.


## 2026-12-28 — Migración TypeScript de priorización de repaso SRS
- En PR: se extraen el ordenamiento de historial de vocabulario débil y la construcción de listas de refuerzo/errores aislados a `src/srs-review-prioritization.ts`.
- Se conservan los criterios existentes: prioridad guardada, tasa de error, repeticiones, fecha de revisión, calidad, límite de cinco elementos y asociación con vocabulario curricular.
- La vista SRS mantiene la agregación y el acceso a IndexedDB; no se modifican registros ni persistencia.


## 2026-12-29 — Migración TypeScript de la vista de persistencia
- Se extrae el renderizado del estado de almacenamiento persistente a `src/storage-persistence-view.ts`; App conserva la consulta de la API del navegador y delega la presentación.
- Se mantienen los cuatro estados, textos y el atributo `data-persisted`; no se modifica IndexedDB, backups ni permisos de almacenamiento.
- Se añaden pruebas unitarias y ejecución en CI.


## 2026-12-29 — Modelo de habilidades del panel de estudio
- Se extrae a TypeScript el formateo determinista de etiquetas de habilidades del dashboard.
- Se conservan umbral de 10 intentos y sesiones de escritura libre; no se toca persistencia ni historial.


## 2026-12-29 — Vista de estado de red
- Se extrae el renderizado online/offline a `src/network-status-view.ts`; App conserva la lectura de `navigator.onLine` y los listeners.
- Se mantienen clases, textos y tooltip existentes; no cambia la política de conectividad ni la carga de contenido.
- Se añaden pruebas unitarias de estados, clases y ausencia del elemento.


## 2026-12-29 — Modelo TypeScript de progreso y desbloqueo de niveles
- En PR: CourseLevelPolicy incorpora getVisibleLearningUnits, getLearningLevelProgress y getUnitUnlockMessage.
- App conserva los mismos métodos como fachadas y pasa el lector de progreso como callback; no se duplica el estado ni se toca IndexedDB, progreso, currículo o backups.
- Se añaden pruebas para límite B2, porcentaje redondeado, niveles vacíos, mensajes entre niveles y compatibilidad de App.


## 2026-12-29 — Migración de validación de backups v3
- En PR: src/backup-validation.ts + backup-validation.js separan validación pura del método App.
- La fachada inyecta disponibilidad de idioma, niveles del currículo, alias SRS y StudyActivity.validateBackup; se preservan formato v3 y mensajes de error.
- Se incorpora tests/backup-validation.test.cjs a quality:tests y se añade el artefacto a la verificación CI.


## 2026-12-29 — Migración de exportación de backups v3
- En PR: src/backup-export.ts + backup-export.js separan la construcción del payload de la descarga del archivo.
- App sigue leyendo SRS de IndexedDB y genera la fecha; BackupExport sólo serializa los valores recibidos, preservando el contrato v3.
- Se incorpora tests/backup-export.test.cjs a quality:tests y backup-export.js a la comprobación de artefactos CI.


## 2026-12-29 — Extracción de vista del selector de unidad
- En PR: src/current-unit-jump-view.ts incorpora populateSelect y App delega populateEmergencyUnitSelect.
- Pruebas cubren selección previa, placeholder, cinco unidades B2, bloqueo de A2 antes de publicación y selector ausente.
- No cambia la navegación ni la lógica de desbloqueo de unidades.


## 2026-12-29 — Extracción de búsqueda de unidades
- En PR: src/course-level-policy.ts incorpora findCourseUnit y App delega la búsqueda de unidad.
- La función no clona, ordena ni modifica el currículo; devuelve las referencias originales o null.
- Se amplían las pruebas del módulo de política de niveles y la declaración global TypeScript.


## 2026-12-29 — Extracción del filtro del diccionario
- En PR: src/dictionary-view.ts incorpora filterCards y App delega el filtrado de tarjetas.
- Se preserva la búsqueda sobre innerText, el uso de minúsculas y los estados display block/none.
- Se amplía la suite dictionary-view.test.cjs; no cambia el contenido ni el orden del diccionario.


## 2026-12-29 — Extracción del modelo de tarjetas adaptativas
- En PR: src/adaptive-recommendation-policy.ts incorpora buildCards; App delega la preparación de tarjetas a la política.
- AdaptiveRecommendationView continúa renderizando el DOM; App mantiene las acciones asíncronas y sus efectos.
- Se amplía adaptive-recommendation-policy.test.cjs y el contrato global TypeScript.


## 2026-12-29 — Extracción de agregación del dashboard SRS
- Se extrae el agrupamiento y deduplicación de registros SRS por texto normalizado a `src/srs-dashboard-aggregation.ts` con artefacto de navegador `srs-dashboard-aggregation.js`.
- App conserva la lectura de IndexedDB y entrega registros, IDs curriculares válidos y vocabulario al módulo puro; se preservan contadores, calidad más reciente, fecha de revisión más antigua, guardado manual y deduplicación de estados.
- Se añaden pruebas de agregación, deduplicación, entradas inválidas y API congelada. No se modifica el esquema IndexedDB v1 ni el backup JSON v3.


## 2026-12-29 — Extracción del modelo de estadísticas del dashboard SRS
- Se extrae a `src/srs-dashboard-summary.ts` el cálculo de vocabulario seguido, palabras dominadas, precisión, intentos, palabras que necesitan práctica y elementos guardados.
- App conserva el renderizado del DOM y delega únicamente el cálculo de métricas; se preservan los umbrales y textos visibles.
- Se añaden pruebas para totales, porcentajes, listas vacías y API congelada. No se altera el historial ni los datos almacenados.


## 2026-12-29 — Extracción de avisos de navegación de unidades
- Se mueve la presentación del aviso temporal de unidades a `src/unit-path-notice-view.ts` y su artefacto `unit-path-notice-view.js`.
- App conserva la temporización y delega el renderizado/ocultación; se preservan el texto, la duración de 3.200 ms y el comportamiento cuando el nodo no existe.
- Se añaden pruebas de renderizado, ocultación y nodo ausente. No cambia la navegación ni el progreso.


## 2027-01-01 — Lote 13: primer microbloque de App
- Rama `typescript/app-core-batch-13`: extraído `App.renderStudyLanguageSelector()` a `src/study-language-selector-view.ts` con runtime `study-language-selector-view.js`.
- Se conserva la API global de `App`; el módulo solo presenta el idioma activo y mantiene los textos/atributos accesibles actuales.
- Añadida `tests/study-language-selector-view.test.cjs` y el runtime al paquete de preview de `.github/workflows/regression.yml`.
- Sin cambios en cursos, disponibilidad de idiomas, IndexedDB v1, stores ni backup JSON v3. Type checks, regresión y preview quedan pendientes de CI.


## 2027-01-01 — Lote 14: navegación de App
- Rama `typescript/app-navigation-batch-14`, apilada sobre el lote 13 para evitar dos cambios simultáneos sobre `index.html`.
- Se extrae `App.switchView()` a `src/app-navigation-actions.ts` y su runtime `app-navigation-actions.js`; App conserva su método público y entrega callbacks para navegación, SRS y ruta.
- Se preservan los grupos de navegación, clases, atributo `aria-current`, actualizaciones de SRS y desplazamiento al entrar a la ruta.
- Se añade cobertura para cambio de vista, grupos de navegación, refresco SRS, ruta, vista inexistente y API congelada. El test se ejecuta en Regression y el runtime se incluye en el preview.
- No se modifican reglas de curso, contenido, progreso, IndexedDB v1 ni backup JSON v3. La validación está pendiente de CI en el HEAD final.


## 2027-01-01 — Lote 15: acciones de persistencia del navegador
- Rama `typescript/storage-status-actions-batch-15-rebased`, apilada sobre el lote 14 para conservar los cambios de App sin conflictos.
- Se extrae la consulta asíncrona de `navigator.storage.persisted()` a `src/storage-persistence-actions.ts` y runtime `storage-persistence-actions.js`; App conserva `updateStoragePersistenceStatus()` como fachada.
- Se mantienen los estados `unsupported`, `persisted`, `not-persisted` y `unknown`, así como el retorno temprano si el indicador no existe.
- Se añaden pruebas de los cuatro estados, ausencia del elemento y API congelada; el test se integra en Regression y el runtime en preview.
- No se solicitan permisos, no se alteran datos ni se modifica IndexedDB v1 o backup JSON v3. Validación pendiente de CI.


## 2027-01-01 — Lote 16: ciclo de vida de paneles de aprendizaje
- Rama `typescript/learning-action-sheets-batch-16`, apilada sobre el lote 15.
- Se extraen `openLearningActionSheet`, `closeLearningActionSheet`, `handleLearningSheetBackdrop`, `openLearningToolsSheet` y `openLearningToolFromSheet` a `src/learning-action-sheets.ts` y runtime `learning-action-sheets.js`; App conserva las fachadas.
- Se preservan la clase de bloqueo del body, la transición de 180 ms, el respeto a `prefers-reduced-motion`, el foco de retorno y la apertura diferida de herramientas.
- Se añaden pruebas para apertura/cierre, ausencia de nodos, foco, temporización, backdrop y API congelada; se integra Regression y preview.
- No se modifican cursos, contenido curricular, progreso, IndexedDB v1 ni backup JSON v3. CI pendiente en el HEAD final.


## 2027-01-01 — Lote 17: desplazamiento a la unidad actual
- Rama `typescript/current-unit-scroll-batch-17`, apilada sobre el lote 16.
- Se extrae `App.scrollToCurrentUnit()` a `src/current-unit-scroll-actions.ts` y runtime `current-unit-scroll-actions.js`; App mantiene la API y delega la actualización de visibilidad a su fachada existente.
- Se preservan los cálculos con banner sticky, burbuja de inicio, desplazamiento alternativo centrado y respeto a movimiento reducido.
- Se añaden pruebas de geometría, estados ausentes, visibilidad y API congelada; se integra Regression y preview.
- No se modifican currículo, navegación, progreso, IndexedDB v1 ni backup JSON v3. CI pendiente en el HEAD final.


## 2027-01-01 — Lote 18: orquestación del panel SRS
- Rama `typescript/srs-dashboard-orchestration-batch-18`, apilada sobre el lote 17.
- Se extrae `App.updateSrsView()` a `src/srs-dashboard-orchestrator.ts` y runtime `srs-dashboard-orchestrator.js`; App mantiene su fachada e inyecta los servicios existentes.
- Se preservan las agregaciones, estadísticas, aliases SRS, priorización, restricciones de desbloqueo A1/A2 y recomendaciones de aprendizaje.
- Se añaden pruebas de orquestación, progreso, evaluación pendiente y ausencia de nodos opcionales; se integra Regression y preview.
- Sin cambios al motor SRS, esquema IndexedDB v1 ni backup JSON v3. CI pendiente.


## 2027-01-01 — Lote 19: acciones de la hoja de idioma
- Rama `typescript/study-language-sheet-actions-batch-19`, apilada sobre el lote 18.
- Se extraen `renderStudyLanguageSheet()`, `openStudyLanguageSheet()` y `setStudyLanguage()` a `src/study-language-sheet-actions.ts` y runtime compatible.
- App conserva las fachadas; se mantienen selección contextual del nivel, estado de foco, mensajes de estado, persistencia y recarga tras cambio de idioma.
- Se añaden pruebas para estado activo/ausente, progreso, apertura, foco, éxito/error y API congelada; se integra Regression y preview.
- No se cambian cursos, catálogo de idiomas, IndexedDB v1 ni backup JSON v3. CI pendiente.


## 2027-01-01 — Lote 20: orquestación del progreso de estudio
- Rama `typescript/study-progress-orchestration-batch-20`, apilada sobre lote 19.
- Extraídos `addXp()`, `recordStudyActivity()`, `recordSkillActivity()`, `recordSkillSession()`, `setDailyGoal()`, `renderStudyHistory()` y `updateStudyDashboard()` a `src/study-progress-actions.ts` y runtime compatible.
- Se conservan servicios de dominio y UI existentes; App inyecta las dependencias y mantiene fachadas compatibles.
- Pruebas nuevas cubren registro, sesiones, XP, persistencia, errores, objetivo diario, historial, dashboard y API ausente. CI pendiente.


## 2027-01-01 — Lote 21: apertura y acciones de la ficha de unidad
- Rama `typescript/unit-sheet-open-actions-batch-21`, apilada sobre el lote 20.
- Se extraen `openUnitSheet()`, `startUnitFromSheet()` y `startUnitLessonFromSheet()` a `src/unit-sheet-open-actions.ts` y runtime `unit-sheet-open-actions.js`; App conserva las fachadas.
- Se preservan desbloqueo, progreso, evaluación final, repaso de lecciones, renderizado y restauración del foco.
- Se añaden pruebas específicas; se integra Regression y preview.
- Sin cambios en cursos, IndexedDB v1 ni backup JSON v3. CI pendiente.


## 2027-01-01 — Lote 22: acciones de renderizado del diccionario
- Rama `typescript/dictionary-actions-batch-22`, apilada sobre el lote 21.
- Se extraen `renderDict()` y `filterDict()` a `src/dictionary-actions.ts` y runtime `dictionary-actions.js`; App conserva las fachadas y entrega dependencias de idioma, currículo, vista y audio.
- Se preservan la adaptación del vocabulario, locale, filtrado y callback de voz.
- Se añaden pruebas específicas; se integra Regression y preview.
- Sin cambios en cursos, IndexedDB v1 ni backup JSON v3. CI pendiente.


## 2027-01-01 — Lote 23: acciones de recomendaciones adaptativas
- Rama `typescript/adaptive-recommendation-actions-batch-23-rebased`, apilada sobre el lote 22.
- Se extrae `renderAdaptiveRecommendation()` a `src/adaptive-recommendation-actions.ts` y runtime `adaptive-recommendation-actions.js`; App mantiene la fachada y proporciona servicios existentes.
- Se preservan las rutas review/reinforce/assessment/writing/lesson y el orden de llamadas asíncronas.
- Se añaden pruebas específicas y cobertura Regression/preview.
- Sin cambios al modelo de recomendación, motor SRS, cursos, IndexedDB v1 ni backup JSON v3. CI pendiente.


## 2027-01-01 — Lote 24: acciones del selector de nivel
- Rama `typescript/learning-level-sheet-actions-batch-24`, apilada sobre `typescript/adaptive-recommendation-actions-batch-23-rebased`.
- Extrae `renderLearningLevelSheet()` y `openLearningLevelSheet()` a `src/learning-level-sheet-actions.ts` y `learning-level-sheet-actions.js`.
- App conserva la fachada; el módulo recibe los niveles, progreso, estado de carga, disponibilidad A2, vista y callbacks existentes.
- Se preserva el total publicado para niveles no cargados, el estado seleccionado y el bloqueo mientras se carga.
- CI pendiente; no se alteran cursos, desbloqueos ni persistencia.
