## 2026-12-11 — Registro síncrono de IDs conectado a backups v3

- PR en preparación: feat/indonesian-vocabulary-id-registry-20261211. Se incorpora el registro generado y canónico de 1.047 IDs de vocabulario como indonesian-vocabulary-ids.js (13.649 bytes), sin cargar el índice completo de 468 KB.
- index.html carga el registro antes del script principal. App.validateBackup() comprueba que el registro exista, tenga IDs válidos y no duplicados; después combina el registro con los niveles hidratados, IDs de unidades personalizadas y alias históricos. El formato de backup sigue siendo v3 y la función continúa síncrona.
- El Service Worker precarga el registro en el shell y cambia únicamente CACHE_NAME de bahasa-studio-v3.8.177 a bahasa-studio-v3.8.178. AUDIO_CACHE_NAME=guardi-audio-v2 no se modifica.
- Pruebas añadidas: restauración conserva una tarjeta SRS B2 aunque B1/B2 no estén hidratados; IDs desconocidos continúan filtrándose; falta de registro o IDs duplicados bloquean la validación; el archivo versionado coincide byte por byte con el builder canónico; el Service Worker incluye el registro en precache.
- Esta fase no extrae aún B1/B2 ni reduce el payload de index.html. El registro añade una solicitud pequeña (13,6 KB) al shell; la reducción de carga llegará al retirar los arrays inline después de migrar los demás consumidores.

**Fases:** contratos e inventario completados; registro síncrono/backups en validación; SRS/diccionario/traducción pendientes; extracción física B1/B2 pendiente; caché offline y medición de cold start pendientes.
## 2026-12-11 — Metadatos indonesios divididos en artefactos; runtime aún intacto

- PR [#1302](https://github.com/luisequeira612-commits/bahasa-studio/pull/1302) integrada por squash en `main` (merge commit `ada8931d7c858b4facfa7e3096c6835abbee068e`). Añade el contrato síncrono `IndonesianMetadata.create()` para resolver IDs, variantes por nivel/unidad y candidatos de traducción sin mezclar variantes de contextos distintos.
- PR [#1305](https://github.com/luisequeira612-commits/bahasa-studio/pull/1305) integrada por squash (merge commit `d3d29a56a7b8c9d3a1acd767ee07af175f2954ce`). El builder puede emitir tres artefactos separados: registro síncrono de IDs, índice de vocabulario y candidatos de traducción. El workflow dedicado terminó correctamente; se generó y subió el artefacto `indonesian-metadata-split-assets` (ZIP de 82.644 bytes). Type checks y Regression tests también finalizaron `success` en el HEAD exacto `cc62850c6a7168b57e6d38efe2c53e6db6c03051`.
- Conteos canónicos declarados por el builder: 1.047 IDs de vocabulario y 1.105 candidatos de traducción. La salida dividida es preparación de build; aún no se sirve ni se consume desde el runtime.
- **No hay reducción del arranque todavía:** PR #1305 no tocó `index.html`, `language-manager.js`, consumidores SRS/diccionario, backup ni Service Worker. B1/B2 siguen inline. La última medición verificada de `index.html` sigue siendo 1.933.106 bytes.
- Auditoría de dependencias confirma que `App.validateBackup()` requiere IDs conocidos de todos los niveles de forma síncrona; SRS, `getUniqueLearningVocabulary()`, diccionario, `buildUnitLessons()` y traducción contextual necesitan metadatos aunque B1/B2 no estén hidratados. `tap-translation.js` también recorre ejercicios authored `translate_es_id` de `CourseData.levels`.
- Próximo trabajo: conectar de forma segura el registro síncrono de IDs al arranque y a validación de backups, con pruebas de compatibilidad y sin cambiar el formato JSON v3; después adaptar resolución de palabras SRS/diccionario y traducción. Mantener el contenido B1/B2 inline hasta completar consumidores, manifiestos/bloques y offline.
- Fases: integridad curricular completada; preparación/índice de metadatos completados; migración de consumidores en progreso; extracción física B1/B2, Service Worker/offline y medición de reducción pendientes.

## 2026-12-10 — Lazy loading de niveles: contrato integrado y selección asíncrona

- PR [#1295](https://github.com/luisequeira612-commits/bahasa-studio/pull/1295) integrada mediante squash; commit de merge `c643adb4c69765f54fc0d23c666d75417d0d027a`. El HEAD validado fue `92a22a4a182147f19c0d0e3ecfd3f3e802cdefb2`; Type checks, Regression tests y Offline quality reports finalizaron `success`, incluyendo accesibilidad móvil, E2E y evaluación.
- Microtarea 129 en rama `perf/async-learning-level-selection-20261210`: `App.selectLearningLevel()` pasa a ser asíncrono para descriptores sin unidades; reutiliza `CurriculumLoader.load()`, deduplica solicitudes simultáneas por nivel, versiona las selecciones para ignorar respuestas tardías, y solo cambia el nivel activo después de obtener unidades válidas.
- La hoja de nivel muestra progreso sin asumir que un descriptor descargado tiene `units`; anuncia carga/errores mediante una región `role=status` y permite reintentar. Las selecciones inmediatas de niveles ya cargados invalidan solicitudes anteriores.
- Pruebas estáticas añadidas en `tests/learning-level-sheet.test.cjs` para carga previa a selección, protección contra respuestas obsoletas, error recuperable y presentación de descriptores sin unidades.
- **Límite conocido y deliberado:** el currículo indonesio B1/B2 sigue embebido en `index.html` y el registro `id` todavía solo declara rutas A1/A2. Por tanto, el camino asíncrono queda preparado, pero no puede validarse contra B1/B2 reales hasta completar la extracción y registrar sus manifiestos/rutas. No declarar aún reducción de bytes ni lazy loading real de B1/B2.
- Orden restante: (1) terminar y validar la selección asíncrona; (2) extraer B1/B2 conservando equivalencia canónica y `unitNumber`; (3) adaptar consumidores que requieren todos los niveles (Path, progreso, desbloqueos, diccionario y SRS); (4) probar precache/cache offline y medir arranque frío. No precargar B1/B2 en el shell ni modificar `AUDIO_CACHE_NAME`.
- Fases: integridad curricular completada (#1293); contrato inicial integrado (#1295); microtarea 129 en validación; extracción B1/B2, adaptación de consumidores, offline y mediciones pendientes.

## 2026-12-10 — Guardi: continuidad de UX y modularización

- Fase 3 UX móvil: microtareas 108–115 completadas; jerarquía de idioma, chips racha/XP, anillo 0%, responsive/accesibilidad y limpieza de cascada CSS están integrados en #1257–#1263.
- Fase 2 modularización incremental: continúan las extracciones pequeñas; `course-route-view.js` y `study-history-view.js` están integrados. No declarar terminada la modularización global de `index.html`.
- Microtarea 115 auditó `App.renderStudyLanguageSheet()` y delimitó una extracción mecánica de presentación, manteniendo en App el cálculo del progreso y el cambio de idioma.
- Microtarea 116: extracción de la vista a `study-language-sheet.js`, rama `refactor/extract-study-language-sheet-20261210`; pendiente CI y revisión. Debe conservar IDs/ARIA, selección a través de `App.setStudyLanguage()`, disponibilidad offline y preview. Cache app-shell pasa a `v3.8.171`; no cambiar caché de audio.
- PR abiertas: 0 al inicio de esta tarea; #1263 ya fusionada. Reconsultar antes de cada modificación compartida.
- Límites permanentes: no tocar cursos, currículos, audio, IndexedDB v1, backup JSON v3 ni motores de aprendizaje dentro de estas microtareas UX. No añadir dependencias/frameworks/backend.
- El usuario autorizó fusionar o cerrar PR cuando la revisión técnica y todos los checks lo justifiquen, sin pedir autorización adicional. Mantener microtareas y decisiones documentadas.

## 2026-12-04 — Publicación italiano/francés confirmada; estado vigente de Guardi

- `main` integra PR [#1205](https://github.com/luisequeira612-commits/bahasa-studio/pull/1205), commit `5eb758abad5ad35e4f736ddc384f86a6c0c9e55d`. Italiano y francés están habilitados en A1–B2, con audio pregenerado incluido; el usuario confirmó que ambos aparecen en la aplicación.
- Cursos actualmente disponibles: portugués brasileño, indonesio, inglés estadounidense, italiano y francés, todos A1–B2. Inglés sigue sin audio según el README vigente; portugués conserva MP3. No cambiar formatos ni regenerar audio sin autorización.
- Alemán es el siguiente curso en planificación, pero todavía no se ha iniciado. El usuario primero explicará la estructura que desea y cómo quiere utilizar BS-ADS. No crear contenido, ramas curriculares, archivos ni workflows de alemán hasta recibir ese plan y autorización.
- Hoja de ruta estratégica: la lista objetivo futura sustituye indonesio por chino mandarín simplificado; indonesio permanece disponible en la app actual. Griego moderno queda como posible idioma adicional después de los diez objetivos.
- Auditoría de audio confirmada en Regression [#47395214610](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/47395214610), commit `fa184b90ab0d93d95e47040a0e12fc7c711c389c`: 19.322 textos únicos esperados frente a 19.272 en el manifiesto multilingüe. Los 50 faltantes son italiano B2, unidades U38–U50, todos de tipo `exercise-answer`: U38 tiene 2; U39–U50 tienen 4 por unidad. Italiano A1, A2 y B1 no presentan faltantes; francés (3.745), EN (7.175), pt-BR (2.615) e id (2.392) coinciden. En italiano existen 3.345 entradas, archivos Opus y hashes SHA-256; faltan exactamente 50 clips y sus entradas/hash, no son archivos dañados. El exportador terminó en ~1,9 s: es una brecha de cobertura, no un congelamiento. Causa localizada: las respuestas de ejercicios de B2 U38–U50 quedaron fuera de la biblioteca generada; no regenerar nada hasta decidir el lote de reparación. PR [#1209](https://github.com/luisequeira612-commits/bahasa-studio/pull/1209) corrige una aserción de test y no resuelve esta brecha.
- La actualización documental no modifica runtime, interfaz, currículos, archivos de audio, Service Worker, IndexedDB ni backup JSON v3.

Fuentes: PR #1205 y commit `5eb758a`; confirmación del usuario en la app; Regression #47395214610; PR #1209; estado consultado el 4 dic 2026.

## 2026-12-01 — Italiano B2 U1–U50 completado en borrador

- U49 argumentación avanzada y síntesis de perspectivas; U50 desempeño integrado B2, autonomía comunicativa y autoevaluación.
- Manifiesto acumulado U1–U50/50. Cada unidad contiene cinco lecciones secuenciales, 12 candidatos léxicos, 12 ejercicios de unidad y dos por lección (22 en total), con cuatro modalidades.
- BS-ADS valida las 50 unidades en lotes acotados de máximo 20 propuestas y contexto acumulativo. Las 600 entradas siguen `not_checked`; revisión lingüística independiente pendiente. Manifiesto `draft:true`; italiano `available:false`.
- CI final del HEAD de PR #1187: regresión #46590521993, informes de calidad offline #46590521993 y TypeScript #46590522099, todos `success`. No se activó el curso.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. Próxima fase acordada: francés A1–B2; audio offline para inglés, italiano y francés solo después de completar francés.

## 2026-12-01 — Italiano B2 U47–U48 preparados

- U47 comunicación organizativa y gestión del cambio; U48 diseño, innovación y evaluación de proyectos.
- Manifiesto acumulado U1–U48/50. Cinco lecciones, 12 candidatos léxicos y 22 ejercicios por unidad; cuatro modalidades y repaso acumulativo.
- BS-ADS trabaja en lotes de máximo 20 propuestas con contexto acumulativo. Las 576 entradas candidatas siguen `not_checked`; revisión lingüística independiente pendiente. Italiano `available:false`, manifiesto `draft:true`.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. Siguiente: U49–U50 (repaso integrado y desempeño B2).

## 2026-12-01 — Italiano B2 U45–U46 preparados

- U45 lengua, variación e identidad social; U46 cine, audiovisual y lenguajes narrativos.
- Manifiesto acumulado U1–U46/50. Cinco lecciones, 12 candidatos léxicos y 22 ejercicios por unidad; cuatro modalidades y repaso acumulativo.
- BS-ADS trabaja en lotes de máximo 20 propuestas con contexto acumulativo. Las 552 entradas candidatas siguen `not_checked`; revisión lingüística independiente pendiente. Italiano `available:false`, manifiesto `draft:true`.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. Siguiente: U47–U48.

## 2026-12-01 — Italiano B2 U43–U44 preparados

- U43 economía circular, residuos y uso de recursos; U44 derechos de consumidores y protección del mercado.
- Manifiesto acumulado U1–U44/50. Cinco lecciones, 12 candidatos léxicos y 22 ejercicios por unidad; cuatro modalidades y repaso acumulativo.
- BS-ADS trabaja en lotes de máximo 20 propuestas con contexto acumulativo. Las 528 entradas candidatas siguen `not_checked`; revisión lingüística independiente pendiente. Italiano `available:false`, manifiesto `draft:true`.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. Siguiente: U45–U46.

## 2026-12-01 — Italiano B2 U41–U42 preparados

- U41 agricultura, alimentación y seguridad alimentaria; U42 transporte, infraestructuras y redes logísticas.
- Manifiesto acumulado U1–U42/50. Cinco lecciones, 12 candidatos léxicos y 22 ejercicios por unidad; cuatro modalidades y repaso acumulativo.
- BS-ADS trabaja en lotes de máximo 20 propuestas con contexto acumulativo. Las 504 entradas candidatas siguen `not_checked`; revisión lingüística independiente pendiente. Italiano `available:false`, manifiesto `draft:true`.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. Siguiente: U43–U44.

## 2026-12-01 — Italiano B2 U39–U40 preparados

- U39 ética, filosofía y dilemas contemporáneos; U40 traducción, mediación y comunicación intercultural.
- Manifiesto acumulado U1–U40/50. Cinco lecciones, 12 candidatos léxicos y 22 ejercicios por unidad; cuatro modalidades y repaso acumulativo.
- BS-ADS usa lotes de máximo 20 propuestas con contexto acumulativo, según el límite del validador. Las 480 entradas candidatas siguen `not_checked`; revisión lingüística independiente pendiente. Italiano `available:false`, manifiesto `draft:true`.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. Siguiente: U41–U42.

## 2026-12-01 — Italiano B2 U37–U38 preparados

- U37 crisis, emergencias y comunicación pública; U38 demografía, envejecimiento y sistemas de bienestar.
- Manifiesto acumulado U1–U38/50. Cinco lecciones, 12 candidatos léxicos y 22 ejercicios por unidad; cuatro modalidades y repaso acumulativo.
- BS-ADS y pruebas estructurales ampliadas a 38 unidades. Las 456 entradas candidatas siguen `not_checked`; revisión lingüística independiente pendiente. Italiano `available:false`, manifiesto `draft:true`.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. Siguiente: U39–U40.

## 2026-12-01 — Italiano B2 U35–U36 preparados

- U35 inteligencia artificial, automatización y sociedad; U36 ciberseguridad, privacidad y confianza digital.
- Manifiesto acumulado U1–U36/50. Cinco lecciones, 12 candidatos léxicos y 22 ejercicios por unidad; cuatro modalidades y repaso acumulativo.
- BS-ADS y pruebas estructurales ampliadas a 36 unidades. Las 432 entradas candidatas siguen `not_checked`; revisión lingüística independiente pendiente. Italiano `available:false`, manifiesto `draft:true`.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. Siguiente: U37–U38.

## 2026-12-01 — Italiano B2 U33–U34 preparados

- U33 política, gobernanza y participación democrática; U34 cooperación internacional y organizaciones multilaterales.
- Manifiesto acumulado U1–U34/50. Cinco lecciones, 12 candidatos léxicos y 22 ejercicios por unidad; cuatro modalidades y repaso acumulativo.
- BS-ADS y pruebas estructurales ampliadas a 34 unidades. Las 408 entradas candidatas siguen `not_checked`; revisión lingüística independiente pendiente. Italiano `available:false`, manifiesto `draft:true`.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. Siguiente: U35–U36.

## 2026-12-01 — Italiano B2 U31–U32 preparados

- U31 energía, recursos y seguridad del suministro; U32 globalización, comercio y cadenas de valor.
- Manifiesto acumulado U1–U32/50. Cinco lecciones, 12 candidatos léxicos y 22 ejercicios por unidad; cuatro modalidades y repaso acumulativo.
- BS-ADS y pruebas estructurales ampliadas a 32 unidades. Las 384 entradas candidatas siguen `not_checked`; revisión lingüística independiente pendiente. Italiano `available:false`, manifiesto `draft:true`.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. Siguiente: U33–U34.

## 2026-12-01 — Italiano B2 U29–U30 preparados

- U29 finanzas personales y decisiones económicas; U30 administración pública y servicios a la ciudadanía.
- Manifiesto acumulado U1–U30/50. Cinco lecciones, 12 candidatos léxicos y 22 ejercicios por unidad; cuatro modalidades y repaso acumulativo.
- BS-ADS y pruebas estructurales ampliadas a 30 unidades. Las 360 entradas candidatas siguen `not_checked`; revisión lingüística independiente pendiente. Italiano `available:false`, manifiesto `draft:true`.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. Siguiente: U31–U32.

## 2026-12-01 — Italiano B2 U27–U28 preparados

- U27 empresa, ética y responsabilidad social; U28 conflictos, mediación y resolución de problemas.
- Manifiesto acumulado U1–U28/50. Cinco lecciones, 12 candidatos léxicos y 22 ejercicios por unidad; cuatro modalidades y repaso acumulativo.
- BS-ADS y pruebas estructurales ampliadas a 28 unidades. Las 336 entradas candidatas siguen `not_checked`; revisión lingüística independiente pendiente. Italiano `available:false`, manifiesto `draft:true`.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. Siguiente: U29–U30.

## 2026-12-01 — Italiano B2 U25–U26 preparados

- U25 arte, estética e interpretación; U26 literatura, narración y crítica.
- Manifiesto acumulado U1–U26/50. Cinco lecciones, 12 candidatos léxicos y 22 ejercicios por unidad; cuatro modalidades y repaso acumulativo.
- BS-ADS y pruebas estructurales ampliadas a 26 unidades. Las 312 entradas candidatas siguen `not_checked`; revisión lingüística independiente pendiente. Italiano `available:false`, manifiesto `draft:true`.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. Siguiente: U27–U28.

## 2026-12-01 — Italiano B2 U23–U24 preparados

- U23 ciudad, planificación y transformaciones urbanas; U24 desigualdades, inclusión y políticas sociales.
- Manifiesto acumulado U1–U24/50. Cinco lecciones, 12 candidatos léxicos y 22 ejercicios por unidad; cuatro modalidades y repaso acumulativo.
- BS-ADS y pruebas estructurales ampliadas a 24 unidades. Las 288 entradas candidatas siguen `not_checked`; revisión lingüística independiente pendiente. Italiano `available:false`, manifiesto `draft:true`.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. Siguiente: U25–U26.

## 2026-12-01 — Italiano B2 U21–U22 preparados

- U21 migración, movilidad y sociedad multicultural; U22 turismo, territorio y desarrollo local.
- Manifiesto acumulado U1–U22/50. Cinco lecciones, 12 candidatos léxicos y 22 ejercicios por unidad; cuatro modalidades y repaso acumulativo.
- BS-ADS y pruebas estructurales ampliadas a 22 unidades. Las 264 entradas candidatas siguen `not_checked`; revisión lingüística independiente pendiente. Italiano `available:false`, manifiesto `draft:true`.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. Siguiente: U23–U24.

## 2026-12-01 — Italiano B2 U19–U20 preparados

- U19 investigación, datos y método científico; U20 cultura, patrimonio e identidad.
- Manifiesto acumulado U1–U20/50. Cinco lecciones, 12 candidatos léxicos y 22 ejercicios por unidad; cuatro modalidades y repaso acumulativo.
- BS-ADS y pruebas estructurales ampliadas a 20 unidades. Las 240 entradas candidatas siguen `not_checked`; revisión lingüística independiente pendiente. Italiano `available:false`, manifiesto `draft:true`.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. Siguiente: U21–U22.

## 2026-12-01 — Italiano B2 U17–U18 preparados

- U17 ambiente, clima y transición ecológica; U18 derecho, instituciones y ciudadanía.
- Manifiesto acumulado U1–U18/50. Cinco lecciones, 12 candidatos léxicos y 22 ejercicios por unidad; cuatro modalidades y repaso acumulativo.
- BS-ADS y pruebas estructurales ampliadas a 18 unidades. Las 216 entradas candidatas siguen `not_checked`; revisión lingüística independiente pendiente. Italiano `available:false`, manifiesto `draft:true`.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. Siguiente: U19–U20.

## 2026-12-01 — Italiano B2 U15–U16 preparados

- U15 economía, trabajo y transformaciones del mercado; U16 salud pública, bienestar y servicios.
- Manifiesto acumulado U1–U16/50. Cinco lecciones, 12 candidatos léxicos y 22 ejercicios por unidad, cuatro modalidades y repaso acumulativo.
- BS-ADS y pruebas estructurales ampliadas a 16 unidades. Las 192 entradas candidatas siguen `not_checked`; requieren revisión lingüística independiente. Italiano `available:false`, manifiesto `draft:true`.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. Siguiente: U17–U18.

## 2026-12-01 — Italiano B2 U13–U14 preparados

- U13 tecnología e innovación; U14 medios, información y opinión pública. Manifiesto acumulado U1–U14/50.
- Cinco lecciones, 12 candidatos léxicos y 22 ejercicios por unidad; BS-ADS y pruebas estructurales acumulativas.
- 168 entradas candidatas `not_checked`; revisión lingüística independiente pendiente. Italiano `available:false`, manifiesto `draft:true`. Siguiente: U15–U16.

## 2026-12-01 — Italiano B2 U11–U12 preparados

- U11 comunicación profesional y negociación; U12 educación, aprendizaje y conocimiento.
- B2 acumula U1–U12/50; cinco lecciones, 12 candidatos léxicos y 22 ejercicios por unidad, cuatro modalidades y repaso acumulativo.
- BS-ADS y pruebas estructurales ampliadas a 12 unidades. Las 144 entradas candidatas siguen `not_checked`; revisión lingüística independiente pendiente.
- Italiano `available:false`, manifiesto `draft:true`; sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. Siguiente: U13–U14.

## 2026-12-01 — Italiano B2 U9–U10 preparados

- U9 cohesión y arquitectura textual; U10 colocaciones y precisión léxica.
- El manifiesto B2 acumula U1–U10/50. Cada unidad mantiene cinco lecciones, 12 candidatos léxicos y 22 ejercicios de cuatro modalidades, con repaso de unidades previas.
- Pruebas estructurales y BS-ADS amplían la secuencia a diez unidades. Las 120 entradas siguen `not_checked`; revisión lingüística independiente pendiente.
- Italiano `available:false`, manifiesto `draft:true`; sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. Siguiente: U11–U12.

## 2026-12-01 — Italiano B2 U7–U8 preparados en secuencia

- U7 condiciones, hipótesis y escenarios alternativos; U8 registro, cortesía y adecuación comunicativa.
- Manifiesto B2 8/50; cada unidad mantiene cinco lecciones, 12 candidatos y 22 ejercicios, con cuatro modalidades y repaso acumulativo.
- BS-ADS y pruebas estructurales ampliadas a ocho unidades. Las 96 entradas candidatas siguen `not_checked`; revisión lingüística independiente pendiente.
- Italiano `available:false`, manifiesto `draft:true`. Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. Siguiente: U9–U10.

## 2026-12-01 — Italiano B2 U5–U6 preparados en secuencia

- Rama `curriculum/italian-b2-u3-u4-20261201` amplía el lote acumulativo a U1–U6: U5 causa, consecuencia y explicación; U6 concesión y contraargumentación.
- Cada unidad mantiene cinco lecciones, 12 candidatos léxicos y 22 ejercicios, con cuatro modalidades y recuperación de vocabulario anterior.
- Pruebas estructurales comparan el léxico de U1–U6 contra A1/A2/B1; BS-ADS valida el lote de seis unidades en orden. Manifiesto B2 6/50, `draft:true`; italiano `available:false`.
- Las 72 entradas nuevas U1–U6 siguen `not_checked`; revisión lingüística independiente pendiente. Sin cambios a runtime, UI, audio, Service Worker, IndexedDB v1, backup JSON v3, dependencias ni servicios externos.
- Siguiente lote: U7–U8.

## 2026-12-01 — Italiano B2 U3–U4 preparados en lote acumulativo

- Rama `curriculum/italian-b2-u3-u4-20261201`, apilada sobre la PR inicial U1–U2. U3 discurso referido y perspectiva; U4 certeza, duda y evidencia.
- U1–U4: cuatro unidades, cinco lecciones por unidad, 12 candidatos léxicos y 22 ejercicios por unidad (12 de unidad + 2 por lección), cuatro modalidades y repaso acumulativo entre unidades.
- BS-ADS valida las cuatro unidades en una sola secuencia; pruebas estructurales comparan vocabulario con A1/A2/B1 y comprueban manifiesto 4/50. Nuevas entradas `not_checked`; no se presentan como lingüísticamente certificadas.
- Manifiesto B2 sigue `draft:true`, italiano `available:false`; no tocar runtime, UI, audio, Service Worker, IndexedDB v1, backup JSON v3, dependencias ni servicios externos.
- CI de la PR U1–U2 había detectado un contrato de repaso: se corrigió para que el repaso solo cite vocabulario de unidades anteriores. Reejecución CI pendiente en el HEAD corregido.
- Siguiente lote: U5–U6, tras asegurar que la validación acumulativa y la regresión completa pasen.
## 2026-11-30 — Italiano B2 U1–U2 en primera PR

- Rama `curriculum/italian-b2-u1-u2-20261130`, basada en `main` tras integrar italiano B1 U1–U50. Primer lote: U1 argumentación y tesis; U2 reformulación y reorganización del discurso.
- Cada unidad incorpora cinco lecciones explícitas, 12 candidatos léxicos, 12 ejercicios de unidad y dos por lección (22 en total), con cuatro modalidades y recuperación de vocabulario previo.
- Se actualiza el manifiesto B2 a 2/50 unidades, `draft:true`; italiano sigue `available:false`. Las 24 entradas nuevas permanecen `not_checked`.
- Se añaden pruebas de estructura, progresión, cobertura, duplicados frente a A1/A2/B1 y validación BS-ADS mediante `validateCurriculumBatch`.
- Fuentes orientativas: Council of Europe, CEFR Companion Volume (producción escrita y mediación B2); Treccani, texto argumentativo. No certifican cada entrada ni el nivel; revisión lingüística independiente pendiente.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB v1, backup JSON v3, dependencias ni servicios externos. Siguiente bloque: U3–U4, tras revisar CI del lote actual.

## 2026-12-01 — Italiano B1 U1–U50 integrado; B2 como siguiente objetivo

- PR [#1181](https://github.com/luisequeira612-commits/bahasa-studio/pull/1181) integró U33–U40 (merge commit `76baa885c6fcd2148b2943961d9ee8345ff5c89d`); PR [#1183](https://github.com/luisequeira612-commits/bahasa-studio/pull/1183) integró U41–U50 (merge commit `d4ed37bbfe6632748f4203d3e41bfd806ee33194`). `main` verificado en este último SHA.
- CI pre-merge de #1183: Regression [run #46578396326](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46578396326) success; TypeScript [run #46578396339](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46578396339) success; offline quality, validación BS-ADS U29–U50 en dos lotes dentro del límite de 20, readiness B1, accesibilidad de navegador y E2E success. CI post-merge en `main`: Regression [run #46578706506](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46578706506), TypeScript [run #46578706461](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46578706461) y Pages [run #46578704792](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46578704792), todos success.
- Italiano B1 registra ahora U1–U50/50: cinco lecciones explícitas por unidad, 12 términos candidatos, 12 ejercicios de unidad más dos por lección (22 en total) y cuatro modalidades. El manifiesto conserva `draft:true`; el curso no se habilita.
- Las 216 entradas nuevas de U33–U50 permanecen `not_checked`. BS-ADS verifica estructura, progresión, cobertura, modalidades y duplicados, pero no certifica la corrección lingüística. Sigue pendiente una revisión independiente por una persona competente.
- U46 prepara estrategias de comprensión mediante transcripciones, pero todavía no contiene archivos de audio. El audio offline queda planificado después de italiano B2 y francés B2.
- Secuencia confirmada: completar italiano B2; después francés A1–B2; finalmente generar audio offline para inglés, italiano y francés.
- Sin cambios a runtime, UI, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos.
## 2026-12-01 — Italiano B1 U33–U40 integradas; U31–U32 integradas

- PR #1178 integró U31–U32. PR #1181 integró U33–U40 en `main` mediante merge commit `76baa885c6fcd2148b2943961d9ee8345ff5c89d`. CI pre-merge de #1181: Regression [run #46577573746](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46577573746) success y TypeScript [run #46577573794](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46577573794) success. No se afirma CI post-merge.
- Rama `curriculum/italian-b1-u33-u40-main5-20261201` aggiunge U33–U40 in quattro blocchi: comunità/volontariato e consumo/pubblicità; budget/servizi e relazioni; emozioni/famiglia; migrazione/interculturalità e partecipazione cittadina.
- Ogni unità: cinque lezioni sequenziali, 12 termini candidati, 12 esercizi di unità e due per lezione (22 totali) in quattro modalità. Manifiesto integrado U1–U40/50, `draft:true`, italiano `available:false`. Le 96 voci U33–U40 restano `not_checked`.
- Pruebas sincronizan expectativas de manifiesto previas y comprueban secuencia, recuperación, cobertura, variedad, ordenación, duplicados y el validador BS-ADS de lote (22 ejercicios totales por unidad).
- Fuentes orientativas: ISTAT, AGCM y Dipartimento per l’educazione finanziaria. No certifican cada entrada ni el nivel MCER. Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias o servicios externos. CI y revisión independiente pendientes.

## 2026-12-01 — Italiano B1 U31–U32 integradas; U33–U34 en preparación

- PR [#1178](https://github.com/luisequeira612-commits/bahasa-studio/pull/1178) fusionada por squash en <code>main</code>: merge commit `4bcf08c98b1af619586f64d953de196c2e9fd493`; <code>main</code> verificado en el mismo SHA.
- CI pre-merge del HEAD `6e57e048dd3a1b6b26da913d50dd211a18fb7377`: Regression [#46575134506](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46575134506) success (113/113), Offline quality reports success (10/10) y TypeScript [#46575134438](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46575134438) success (8/8). Sin reviews ni hilos pendientes. No se afirma CI post-merge.
- U31 tecnología en la vida cotidiana; U32 ciudad, movilidad y servicios. Cada unidad contiene cinco lecciones secuenciales, 12 términos candidatos y 16 ejercicios de cuatro modalidades. Manifiesto italiano B1 integrado U1–U32/50; <code>draft:true</code>; italiano <code>available:false</code>.
- Las 24 entradas nuevas siguen <code>not_checked</code> y requieren revisión lingüística humana. Se corrigió y probó <em>preferire + infinitivo</em> sin preposición; tests comprueban progresión, recuperación, cobertura, variedad, ordenación y duplicados frente a A1/A2 y B1 U1–U30.
- Fuentes: AgID, *DigComp 2.2* (seguridad, resolución de problemas, actualizaciones, accesibilidad y datos); ISTAT, *Ambiente urbano — Anno 2024* e *Incidenti stradali in Italia — 2025* (transporte público, red ciclista, movilidad y accesibilidad). Orientan los dominios, no certifican cada entrada ni el nivel MCER; ejemplos originales.
- Siguiente bloque: italiano B1 U33–U34, después U35–U50; luego italiano B2, francés A1–B2 y finalmente audio offline para inglés, italiano y francés. Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias o servicios externos.

## 2026-12-01 — Italiano B1 U31–U32 en revisión

- Rama limpia `curriculum/italian-b1-u31-u32-clean-20261201`, basada en <code>main</code> tras integrar U29–U30 y sincronizar la documentación. La antigua PR #1161 estaba apilada sobre una rama U29–U30 no integrada; se cerrará como supersedida cuando la nueva PR esté abierta.
- U31 tecnología en la vida cotidiana; U32 ciudad, movilidad y servicios. Cinco lecciones secuenciales, 12 términos candidatos y 16 ejercicios de cuatro modalidades por unidad. El manifiesto llega a U1–U32/50, pero sigue <code>draft:true</code>; italiano <code>available:false</code>.
- Las 24 entradas siguen <code>not_checked</code>. Tests específicos comprueban progresión, recuperación, cobertura léxica, variedad, ordenación y duplicados frente a A1/A2 y B1 U1–U30. CI pendiente; no fusionar hasta regresión, calidad offline y TypeScript verdes.
- Fuentes orientativas: AgID, *DigComp 2.2* (seguridad, resolución de problemas, actualizaciones, accesibilidad y datos); ISTAT, *Ambiente urbano — Anno 2024* e *Incidenti stradali in Italia — 2025* (transporte público, red ciclista, movilidad y accesibilidad). No certifican cada entrada ni el nivel MCER; ejemplos originales.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos.

## 2026-12-01 — Italiano B1 U29–U30 integradas; U31–U32 en preparación

- PR [#1165](https://github.com/luisequeira612-commits/bahasa-studio/pull/1165) fusionada por squash en `main`: merge commit `235195c76f761574304354c039f7d72c1ac0b681`; `main` verificado en el mismo SHA.
- CI pre-merge del HEAD `1f5e1aee9921160a9fbd8f57d3cfd76e18875f0e`: Regression [#46573400547](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46573400547) success (113/113), Offline quality reports success (10/10) y TypeScript [#46573400679](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46573400679) success (8/8). Sin reviews ni hilos pendientes. No se afirma CI post-merge.
- U29 noticias e información; U30 comunicación digital responsable. Cada unidad contiene cinco lecciones secuenciales, 12 términos candidatos y 16 ejercicios de cuatro modalidades. Manifiesto italiano B1 integrado U1–U30/50; `draft:true`; italiano `available:false`.
- Las 24 entradas nuevas permanecen `not_checked`; requieren revisión lingüística humana. U29–U30 incluyen práctica explícita del congiuntivo en expresiones de duda y condición. Las pruebas sincronizan las expectativas de manifiesto de todos los bloques B1 y verifican cobertura, progresión, modalidades, ordenación y duplicados frente a A1/A2 y B1 U1–U28.
- Fuentes: Treccani, *Notizia*, *Informazione* y *Comunicare*; AgID, *DigComp 2.2* y *Guida dei diritti di cittadinanza digitali*. Orientan temas y léxico; no certifican cada entrada ni el nivel MCER. Ejemplos originales.
- Siguiente bloque: U31 tecnología en la vida diaria y U32 ciudad, movilidad y servicios. Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos.

## 2026-12-01 — Italiano B1 U29–U30 integradas; U31–U32 en preparación

- U29 noticias e información; U30 comunicación digital responsable. Cinco lecciones secuenciales, 12 términos candidatos y 16 ejercicios por unidad.
- Manifiesto B1 registra U1–U30/50 y conserva `draft:true`; las 24 entradas nuevas siguen `not_checked`. La prueba específica compara vocabulario con A1, A2 y B1 U1–U28 y verifica progresión, cobertura, modalidades y ordenación.
- Fuentes: Treccani, *Notizia*, *Informazione* y *Comunicare*; AgID, *DigComp 2.2* y *Guida dei diritti di cittadinanza digitali*. No certifican cada entrada ni el nivel MCER; ejemplos originales.
- Runtime italiano sigue deshabilitado. Sin cambios a UI, audio, Service Worker, IndexedDB, backup JSON, dependencias o servicios externos. CI pendiente; no fusionar hasta todos los checks verdes.

## 2026-12-01 — Italiano B1 U27–U28 integradas; U29–U30 en preparación

- PR [#1157](https://github.com/luisequeira612-commits/bahasa-studio/pull/1157) fusionada por squash en `main`: merge commit `f31be6d75689a04288640631deaa377b5c1cf9f2`. Main verificado en el mismo SHA.
- CI pre-merge del HEAD `e80573f2628f1f5be25ec9a97eca5b060fe76bf2`: Regression [#46571362582](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46571362582) success (113/113), Offline quality success (10/10) y TypeScript [#46571362375](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46571362375) success (8/8). Sin reviews ni hilos pendientes. No se afirma CI post-merge.
- U27 estilos de vida y hábitos; U28 medioambiente y sostenibilidad. Cada unidad tiene cinco lecciones, 12 términos candidatos y 16 ejercicios con cuatro modalidades. Manifiesto italiano B1 integrado U1–U28/50; `draft:true`; italiano `available:false`. Los 24 términos nuevos siguen `not_checked`; requieren revisión lingüística humana.
- Se amplió `quality:tests` para incluir los tests B1 U21–U28; CI confirmó cobertura, progresión, modalidades, ordenación, duplicados y manifestación curricular. Se corrigió cobertura del vocabulario U28 sin debilitar validadores.
- Fuentes U27–U28: Treccani, *Abitudine*, *Inquinamento*, *Ambiente* y *Sostenibilità*; ISTAT, *Trenta anni di vita quotidiana: tendenze e trasformazioni nella società italiana* (2026). Orientan vocabulario y temas, no certifican las entradas ni el nivel MCER; ejemplos originales.
- U29–U30 quedan planificadas alrededor de noticias/información y comunicación digital responsable. Fuentes de orientación: Treccani, *Notizia* (https://www.treccani.it/vocabolario/notizia/), *Informazione* (https://www.treccani.it/vocabolario/informazione/) y *Comunicare* (https://www.treccani.it/vocabolario/comunicare/); AgID, *DigComp 2.2* (https://www.agid.gov.it/sites/agid/files/2024-05/digcomp_2.2_italiano.pdf) y *Guida dei diritti di cittadinanza digitali* (https://www.agid.gov.it/sites/agid/files/2024-07/Guida_dei_diritti_di_cittadinanza_digitale.pdf). Orientan temas de información, comunicación, evaluación crítica y seguridad; ejemplos didácticos originales.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. BS-ADS valida estructura, no certifica idioma; revisión lingüística humana obligatoria.
- Orden vigente: completar italiano B1 y B2; luego francés A1–B2; después audio offline para inglés, italiano y francés.

## 2026-12-01 — Italiano B1 U25–U26 integradas; U27–U28 en revisión

- PR [#1156](https://github.com/luisequeira612-commits/bahasa-studio/pull/1156) fusionada por squash en `main`: merge commit `aba26e2f09027d524c4959f5989c2ae1e04567fe`. U25 tradiciones y vida comunitaria; U26 bienestar cotidiano y comunicación para pedir citas/aclaraciones.
- CI pre-merge del HEAD `9677665bc474c8c443975d3bc3aee26375adb9e4`: Regression [#46569058748](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46569058748) success, Offline quality 10/10 y TypeScript [#46569058675](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46569058675) success. Sin reviews ni hilos pendientes. No se afirma CI post-merge.
- Manifiesto italiano B1 integrado U1–U26/50; `draft:true`; italiano `available:false`. U25–U26: cinco lecciones, 12 términos y 16 ejercicios por unidad; 24 términos siguen `not_checked` y requieren revisión lingüística humana.
- Rama `curriculum/italian-b1-u27-u28-20261201`, basada en el merge #1156: U27 estilos de vida y hábitos; U28 medioambiente y sostenibilidad. Cada unidad tiene cinco lecciones, 12 entradas candidatas y 16 ejercicios de cuatro modalidades. Manifiesto actualizado a U1–U28; test específico cubre progresión, cobertura, modalidades, ordenación, duplicados y manifiesto.
- Fuentes U27–U28: Treccani, *Abitudine*, *Inquinamento*, *Ambiente* y *Sostenibilità*; ISTAT, *Trenta anni di vita quotidiana: tendenze e trasformazioni nella società italiana* (2026). Orientan vocabulario y temas, no certifican las entradas ni el nivel MCER; ejemplos originales.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. BS-ADS y las pruebas verifican estructura; la revisión lingüística humana sigue siendo obligatoria.
- Orden vigente: completar italiano B1 y B2; después francés A1–B2; finalmente audio offline para inglés, italiano y francés.

## 2026-11-30 — Italiano B1 U23–U24 integradas; U25–U26 en preparación

- PR [#1154](https://github.com/luisequeira612-commits/bahasa-studio/pull/1154) fusionada por squash en `main`: merge commit `6ca5f9b8f06517ce8a02abe761c480ae5efb6496`. U23 eventos culturales/actividades públicas; U24 reseñas de libros, películas y espectáculos.
- CI pre-merge del HEAD `d9e00aa7ffd9b89522ea9375168a3d37b8da6ba7`: Regression [#46568182050](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46568182050) success (113/113), Offline quality 10/10 y TypeScript [#46568182194](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46568182194) success (8/8). Sin reviews ni hilos pendientes. No se afirma CI post-merge.
- Manifiesto B1 integrado hasta U24/50; `draft:true`; italiano continúa `available:false`. Las 24 entradas U23–U24 siguen `not_checked`, pendientes de revisión lingüística humana.
- Rama `curriculum/italian-b1-u25-u26-clean-20261201`, basada en el HEAD de #1154: U25 tradiciones y vida comunitaria; U26 salud cotidiana y bienestar. Cada unidad diseñada con cinco lecciones, 12 entradas candidatas y 16 ejercicios de cuatro modalidades. La unidad de salud se limita a comunicación y citas, sin diagnóstico ni consejos clínicos.
- Fuentes U25–U26: Treccani, *Tradizione*, *Tradizionale*, *Salute* y *Benessere*. Orientan el léxico general, no certifican las entradas ni el nivel MCER; ejemplos originales.
- Pruebas/manifest/documentación en actualización hasta U26; revisión lingüística humana obligatoria. Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos.
- Prioridad: completar italiano B1 y B2; después francés A1–B2; finalmente audio offline para inglés, italiano y francés.

## 2026-11-30 — Italiano B1 U21–U22 integradas; U23–U24 en preparación

- PR [#1153](https://github.com/luisequeira612-commits/bahasa-studio/pull/1153) fusionada por squash en `main`: merge commit `d234236ebc8759131f04b83e38135b9a093de1d4`. U21 organiza itinerarios complejos; U22 resuelve retrasos, cancelaciones, equipaje y reclamaciones.
- CI pre-merge del HEAD `77f657fa7ca35c46a52a172a2fb0f46c65863ee3`: Regression run [#46567210636](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46567210636) success (113/113), Offline quality 10/10 y TypeScript [#46567210686](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46567210686) success (8/8). Sin reviews ni hilos. No se afirma CI post-merge.
- Manifiesto B1 queda U1–U22/50; `draft:true`; italiano sigue `available:false`. Las 24 entradas U21–U22 continúan `not_checked`, pendientes de revisión humana.
- Nueva rama `curriculum/italian-b1-u23-u24-20261201`, basada en el merge #1153. U23 eventos culturales y actividades públicas; U24 reseñas de libros, películas y espectáculos. Diseño: cinco lecciones, 12 entradas candidatas y 16 ejercicios por unidad, cuatro modalidades; manifest y pruebas en actualización hacia U24.
- Fuentes U23–U24: Treccani, *Partecipare*, *Spettatore* y *Spettacolo*; Accademia della Crusca, consulta sobre *piacere*. Orientan usos y construcciones; no certifican las entradas ni el nivel MCER. Ejemplos redactados de forma original.
- BS-ADS se usa para controles estructurales; la revisión lingüística humana sigue siendo obligatoria. Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos.
- Prioridad: completar italiano B1 y B2; después francés A1–B2; solo entonces audio offline para inglés, italiano y francés. No iniciar alemán.

## 2026-12-01 — Italiano B1 U19–U20 integradas; U21–U22 en preparación

- PR [#1152](https://github.com/luisequeira612-commits/bahasa-studio/pull/1152) fusionada por squash: merge commit `8b7463cb0b3ac053b22afe19426d8878f58a40b4`; `main` verificado en ese SHA. U19 entrevistas y conversaciones de trabajo; U20 correos y comunicaciones profesionales.
- CI pre-merge del HEAD `9df8b12e7b0c40cb933362f5f1b96287bd2b582a`: Regression [#46566563314](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46566563314) success (113/113), Offline quality 10/10 y TypeScript [#46566563397](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46566563397) success (8/8). La regresión E2E completó; no hubo reviews ni hilos. No se encontraron workflows post-merge asociados.
- Manifiesto B1 registra U1–U20 de 50 y mantiene `draft:true`; italiano sigue `available:false`. U19–U20 tienen cinco lecciones, 12 entradas y 16 ejercicios por unidad; sus 24 entradas siguen `not_checked`, pendientes de revisión lingüística humana.
- Rama activa: `curriculum/italian-b1-u21-u22-20261201`, basada en el merge #1152. U21 organiza itinerarios complejos y conexiones; U22 resuelve incidencias, retrasos, equipaje y reclamaciones. Cada unidad incluye cinco lecciones, 12 entradas candidatas y 16 ejercicios; test específico de cobertura, progresión y duplicados frente a A1/A2 y B1 U1–U20. Las entradas nuevas permanecen `not_checked`.
- Fuentes U21–U22: Treccani, *Itinerario* y *Reclamo*; Italo, información pública sobre gestión de reclamaciones. Orientan el uso y el contexto, no certifican cada entrada ni el nivel MCER; ejemplos redactados de forma original.
- BS-ADS se utiliza para contratos y controles estructurales; revisión lingüística humana sigue obligatoria. Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias o servicios externos.
- Prioridad: completar italiano B1 y B2; después francés A1–B2; solo entonces audio offline para inglés, italiano y francés. No iniciar alemán.

## 2026-12-01 — Italiano B1 U17–U18 integradas; U19–U20 en preparación

- PR [#1151](https://github.com/luisequeira612-commits/bahasa-studio/pull/1151) fusionada por squash: merge commit `2976aec8ff5f13369865c9ef3fa60fc47c5a95da`; `main` verificado en ese SHA. U17 experiencia y responsabilidades profesionales; U18 CV, competencias y candidatura.
- CI pre-merge sobre HEAD `edb385e7952d0ce3c22260b5d8417c824a5ef1c7`: Regression [#46565313549](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46565313549) success (113/113), Offline quality 10/10 y TypeScript [#46565313507](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46565313507) success (8/8). No reviews ni hilos pendientes.
- U17–U18 suman cinco lecciones, 12 entradas candidatas y 16 ejercicios por unidad. Las 24 entradas permanecen `not_checked`; requieren revisión lingüística humana. Manifiesto `draft:true`; italiano `available:false`.
- Siguiente bloque: italiano B1 U19–U20, entrevistas y conversaciones de trabajo y correos/comunicaciones formales. Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias o servicios externos.

## 2026-12-01 — Italiano B1 U13–U16 integradas; U17–U18 en preparación

- PR [#1149](https://github.com/luisequeira612-commits/bahasa-studio/pull/1149) fusionada por squash: merge commit `96be8ceb501a4994d8a6a4a7f881a3046df3e664`. U13 peticiones corteses y U14 consejos/sugerencias con condizionale presente.
- CI pre-merge #1149 sobre HEAD `a54d73ec5ab955a7caa41be4651c4a1fa3660f15`: Regression [#46563393400](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46563393400) success (113/113), Offline quality 10/10 y TypeScript [#46563393612](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46563393612) success (8/8). Sin workflows post-merge asociados.
- PR [#1150](https://github.com/luisequeira612-commits/bahasa-studio/pull/1150) fusionada por squash: merge commit `1e035b2eee3c300e1c0578bf447c5281f2bdd1f6`; `main` verificado en ese SHA. U15 planes/previsiones con futuro semplice y valor conjetural; U16 formación y aprendizaje continuo con patrones de infinitivo.
- CI final pre-merge #1150 sobre HEAD `b6d9e715cbbfa21d19352da907f46030d6630de4`: Regression [#46564600667](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46564600667) success (113/113), Offline quality 10/10 y TypeScript [#46564600607](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46564600607) success (8/8). Primera regresión encontró dos términos U16 sin cobertura; se reparó la práctica y el HEAD final pasó. Sin workflows post-merge asociados.
- Italiano B1 queda en U1–U16 de 50. U13–U16: cinco lecciones, 12 entradas candidatas y 16 ejercicios por unidad. Las 48 entradas U13–U16 siguen `not_checked`; requieren revisión lingüística humana. Manifiesto `draft:true`, italiano `available:false`; sin certificación ni habilitación.
- Rama activa: `curriculum/italian-b1-u17-u18-20261201`, basada en el merge #1150. U17 experiencia y responsabilidades laborales; U18 CV, competencias y búsqueda de empleo. Cada unidad incluye cinco lecciones secuenciales, 12 candidatas y 16 ejercicios; pruebas de cobertura, recuperación, escritura y duplicados frente a A1/A2 y B1 U1–U16.
- Fuentes U15–U16: Treccani, *Futuro semplice, indicativo*, *Indicativo*, *Frasi infinitive* y *Frasi completive*. U17–U18: Treccani, *Verbi riflessivi* y *Verbi pronominali*; Cliclavoro, *Come scrivere il Curriculum Vitae*; EURES, *Condizioni di vita e di lavoro: Italia* y *Come si scrive la lettera di candidatura?*. Respaldan patrones gramaticales y prácticas generales de candidatura; no certifican cada entrada ni el nivel MCER.
- BS-ADS se usa como contrato de autoría y verificación estructural; la revisión independiente y lingüística humana sigue siendo obligatoria. Sin cambios a runtime, UI, audio, Service Worker, IndexedDB v1, backup JSON v3, dependencias ni servicios externos.
- Prioridad: completar italiano B1 y B2; después francés A1–B2; solo entonces audio offline para inglés, italiano y francés. No iniciar alemán.

## 2026-12-01 — PR #1143 integrada; secuencia de idiomas y piloto francés aclarados

- PR [#1143](https://github.com/luisequeira612-commits/bahasa-studio/pull/1143) fusionada por squash en `main`: `2016d53f4cf0bb1f8a1405acf9e54945d0043f9c`. Añade `LESSON_EXERCISE_COUNT_LOW` como warning no bloqueante para lecciones con exactamente un ejercicio propio; el mínimo bloqueante sigue siendo uno por lección.
- CI post-merge: Regression [#46553782535](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46553782535) success (112/112, un paso omitido), Offline quality 10/10; TypeScript [#46553782318](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46553782318) y Pages build/deploy [#46553780178](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46553780178) success.
- Italiano A1 U1–U24 y A2 U1–U24 quedaron integrados el 29 nov. Después se inició francés. No se encontró instrucción explícita del usuario ni motivo documentado para saltar italiano B1/B2. La guía vigente exige completar A1–B2 antes de pasar al siguiente idioma; no está confirmado si esa regla ya estaba vigente en la fecha del salto. Si lo estaba, fue una desviación de proceso, no una decisión atribuible al usuario.
- Francés A2 oficial: U1–U40. Francés B1: U1–U48 de 50 en `main`. Francés continúa `available:false`, niveles en borrador y vocabulario nuevo `not_checked`.
- El piloto experimental francés A2 de U41–U50 se ejecutó después de que el usuario reanudara la prueba: 10 unidades, 50 lecciones, 120 términos y 398 ejercicios. Validación estructural sin errores, colisiones ni duplicados y sin reparaciones; vocabulario `not_checked`, revisión lingüística pendiente. BS-ADS preparó briefs/prompts y validaciones, pero la redacción fue manual: no demostró generación autónoma ni ahorro de tiempo cuantificado. No se integró ni habilitó.
- Nueva prioridad explícita del dueño (1 dic 2026): completar italiano A1–B2 antes de avanzar; después completar francés A1–B2; solo al terminar ambos, generar y verificar audio para inglés, italiano y francés. El piloto alemán A1 queda aplazado y no es el siguiente trabajo.
- Estado auditado en `main`: italiano A1 U1–U24 y A2 U1–U24; manifiestos italianos B1 y B2 vacíos (0 unidades). Francés A1 U1–U24, A2 U1–U40 y B1 U1–U48 de 50; francés B2 aún no tiene manifiesto. Los niveles nuevos permanecen en borrador y `available:false`.
- Audio auditado en `main`: `audio/en/manifest.json` vacío y metadata `not-configured`; no hay directorios de audio italiano ni francés. La fase de audio comienza únicamente después de completar italiano y francés hasta B2.
- Mantener la puerta curricular: 5–6 lecciones explícitas por unidad, 14–22 ejercicios, verificación lingüística honesta, pruebas y CI. No habilitar cursos automáticamente; revisión humana y `not_certified` siguen vigentes.
- El piloto experimental francés A2 U41–U50 permanece aislado y no sustituye el currículo oficial. No se ha demostrado generación autónoma ni ahorro de tiempo cuantificado.

Fuentes: PR #1143 y runs CI post-merge; `MEMORY.md`, `docs/WORK_STATE.md`, y conversaciones del 29 nov–1 dic 2026.

## 2026-12-01 — BS-ADS: PR #1142 integrada; diversidad por lección

- PR [#1142](https://github.com/luisequeira612-commits/bahasa-studio/pull/1142) fusionada por squash en `main`: `7b6541b18ee31fdfa33ba850486454daa7f6a23d`.
- Añade `LESSON_EXERCISE_TYPE_DIVERSITY_LOW` como advertencia cuando una lección contiene al menos dos ejercicios de una sola modalidad reconocida. Es orientativa; no penaliza lecciones con un solo ejercicio ni bloquea propuestas.
- CI del HEAD `4a0304c311d1a2eba87cbd8192cb095b7488b14d`: regresión 113/113, Offline quality 10/10 y TypeScript 8/8; sin revisiones ni hilos pendientes. No se encontraron workflows asociados al commit squash post-merge.
- Siguiente mejora en rama `fix/bs-ads-single-exercise-lesson-warning-20261201`: warning `LESSON_EXERCISE_COUNT_LOW` para lecciones con exactamente un ejercicio propio. No es bloqueante y no cambia el mínimo obligatorio de un ejercicio por lección. Pendiente CI/PR.

## 2026-12-01 — BS-ADS: continuidad corregida tras PR #1141

- PR [#1141](https://github.com/luisequeira612-commits/bahasa-studio/pull/1141) fusionada por squash en `main`: `1dbf597528ee1a87940c4a1465cef0aae99e6b8f`.
- La PR sincronizó la documentación con #1140. Verificación final del HEAD de #1141: Regression run [#46550363823](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46550363823) success (113/113), Offline quality reports 10/10 y TypeScript 8/8; sin revisiones ni hilos pendientes.
- La regresión post-merge de #1140 terminó success; Pages y TypeScript post-merge también success. No se encontraron workflows asociados al commit squash de #1141.
- Esta entrada corrige la continuidad documental y no cambia el estado de certificación ni habilita publicación automática.

## 2026-12-01 — BS-ADS: diversidad de modalidades por lección en preparación

- Rama `fix/bs-ads-lesson-modality-diversity-20261201`, basada en `main` tras #1141.
- Añade la advertencia `LESSON_EXERCISE_TYPE_DIVERSITY_LOW` cuando una lección contiene dos o más ejercicios y todos pertenecen a una única modalidad reconocida.
- Es una señal orientativa, no un error: no penaliza lecciones con un solo ejercicio ni bloquea propuestas; la diversidad global de cuatro modalidades sigue siendo el contrato bloqueante.
- Prueba que distingue una lección monomodal de otra que combina modalidades. No modifica contenido curricular, runtime, almacenamiento, dependencias ni publicación. Pendiente CI y PR.

## 2026-12-01 — BS-ADS: PR #1140 integrada; cobertura mínima por lección

- PR [#1140](https://github.com/luisequeira612-commits/bahasa-studio/pull/1140) fusionada por squash en `75b93e67a2e05364153eb0ec1456e39e06f23754`.
- `unit-contract-validator.mjs` emite el error `LESSON_EXERCISES_MISSING` si una lección explícita no contiene al menos un ejercicio propio (array ausente o vacío), aunque la unidad cumpla el total global de 14–22 ejercicios.
- Tests cubren ambos casos y mantienen válidos los fixtures del motor de reparación y del loop autónomo. CI del HEAD `380104d1ba1859242f8d395b054aa94ddb536245`: Regression 113/113, Offline quality 10/10 y TypeScript 8/8; sin revisiones/hilos. Post-merge: TypeScript 8/8, Offline quality 10/10 y Pages success; regresión completa en ejecución al preparar esta sincronización.
- Sin cambios de contenido curricular existente, runtime, IndexedDB, backup JSON v3, dependencias ni publicación automática.

## 2026-12-01 — BS-ADS: detección de ejercicios duplicados entre ámbitos en preparación

- Rama `fix/bs-ads-exercise-duplicate-scope-20261201`, basada en `main` tras PR #1138 (`b3b3856c73d9349e22d5f82b40e314099f04c310`).
- Refuerza `unit-contract-validator.mjs`: advierte ejercicios idénticos dentro de `unit.exercises` (`UNIT_EXERCISE_DUPLICATE`) y duplicados exactos entre `unit.exercises` y ejercicios de lecciones (`UNIT_EXERCISE_DUPLICATE_ACROSS_SCOPES`). La comparación usa huella JSON estable; la repetición intencional entre lecciones distintas no se penaliza.
- Añade cobertura a `tests/autonomous-verification.test.mjs`. Pendiente CI/PR; no se han modificado datos curriculares, runtime, almacenamiento, dependencias ni publicación.

## 2026-11-30 — BS-ADS: PR #1136 integrada; contexto léxico del lote en refuerzo

- PR [#1136](https://github.com/luisequeira612-commits/bahasa-studio/pull/1136) sincronizó MEMORY.md y docs/WORK_STATE.md con #1127–#1135. Merge squash: `0bb2d5a98e6842176c2bce0e199c3b561a60bfb8`.
- La regresión completa de #1136 pasó antes del merge: 110 pasos success, incluidos E2E de navegador real y evaluación; Offline quality reports 10/10 y TypeScript 8/8. Sin revisiones ni hilos pendientes.
- No hubo workflows post-merge asociados al commit documental; la regresión y typecheck del HEAD de PR sí quedaron verdes.
- PR [#1137](https://github.com/luisequeira612-commits/bahasa-studio/pull/1137) integrada por squash: `eb745a83f562c60d902284672ea5c66e67a0309c`. El validador por lotes rechaza ahora vocabulario de la misma unidad declarado como previo/conocido (`BATCH_CURRENT_VOCAB_CONTEXT`) y conserva el bloqueo de referencias futuras. Añade prueba para ambos campos; solo validador y tests, sin cambios curriculares ni runtime.
- CI del HEAD de #1137: Regression 113/113, Offline quality reports 10/10 y TypeScript 8/8, todos success. Sin revisiones ni hilos pendientes. No se encontraron workflows asociados al commit de merge en la consulta post-merge.

## 2026-11-30 — BS-ADS: PR #1127–#1135 integradas; contratos curriculares reforzados

- PR [#1127](https://github.com/luisequeira612-commits/bahasa-studio/pull/1127): validador de lotes de 1–20 unidades; comprueba identidad, scope, orden, vocabulario y referencias a vocabulario futuro. Advierte lemmas repetidos normalizados; no repara ni escribe currículo.
- PR [#1128](https://github.com/luisequeira612-commits/bahasa-studio/pull/1128): valida briefs completos y coherencia de scope antes de generar prompts.
- PR [#1129](https://github.com/luisequeira612-commits/bahasa-studio/pull/1129): advierte objetivos duplicados con normalización Unicode/espacios/mayúsculas.
- PR [#1130](https://github.com/luisequeira612-commits/bahasa-studio/pull/1130): detecta referencias duplicadas de vocabulario/revisión dentro de una lista de una lección.
- PR [#1131](https://github.com/luisequeira612-commits/bahasa-studio/pull/1131): detecta ejercicios idénticos exactos dentro de una misma lección.
- PR [#1132](https://github.com/luisequeira612-commits/bahasa-studio/pull/1132): estabiliza la huella de ejercicios ordenando recursivamente las claves de objetos; arrays conservan su orden.
- PR [#1133](https://github.com/luisequeira612-commits/bahasa-studio/pull/1133): refuerza el contrato de unidades nuevas: 5–6 lecciones explícitas, 14–22 ejercicios y al menos cuatro modalidades didácticas; algunos criterios cualitativos quedan como advertencias.
- PR [#1134](https://github.com/luisequeira612-commits/bahasa-studio/pull/1134): los ejercicios listen requieren audioText y answer no vacíos.
- PR [#1135](https://github.com/luisequeira612-commits/bahasa-studio/pull/1135): diagnósticos listen incluyen rutas reales tanto para ejercicios top-level como anidados en lecciones.
- Todas las PR #1127–#1135 están integradas en main. La última, #1135, tiene merge commit `ccb8256e642f46b98ea9dc6e4b54ec17be283429`.
- Verificación post-merge de #1135: Regression [#46541734939](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46541734939) success (112 pasos aprobados, 1 omitido: vista previa descargable exclusiva de PR); Offline quality reports 10/10; TypeScript [#46541734963](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46541734963) success; Pages [#46541732781](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46541732781) build/deploy success.
- Estado verificado: `main` = `ccb8256e642f46b98ea9dc6e4b54ec17be283429`; no había PR abiertas al 30 nov 2026.
- Alcance: contratos de autoría/verificación y pruebas. No se alteraron runtime, currículos publicados, IndexedDB v1, backup JSON v3, dependencias ni publicación automática. Se mantiene revisión humana y `not_certified`.

Fuentes: PR #1127–#1135, merge commits y workflows post-merge enlazados; verificados el 30 nov 2026.

## 2026-11-30 — BS-ADS: PR #1122; concurrencia aislada por ejecución

- [PR #1122](https://github.com/luisequeira612-commits/bahasa-studio/pull/1122) fusionada por squash; merge commit `31630acd1b55dbf02909fbd69a97681549c2c7f5`.
- Diez workflows manuales BS-ADS ahora usan grupos de concurrencia únicos con `github.run_id` y `cancel-in-progress: false`. Ejecutar otro lote desde la misma rama no cancela el anterior.
- Se preservan permisos, entradas, comandos, artefactos y retención; los workflows ya independientes no se modifican.
- CI del HEAD `99b4585d6148c632e89c66786efa5f6902b5166b`: Regression [#46502088811](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46502088811) success (113/113), TypeScript [#46502089024](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46502089024) success y Offline quality reports 10/10.
- Solo configuración de workflows; sin cambios curriculares, runtime, dependencias, secretos ni permisos.

Fuentes: PR #1122, merge commit `31630acd1b55dbf02909fbd69a97681549c2c7f5` y ejecuciones CI citadas; verificados el 30 nov 2026.

## 2026-11-30 — BS-ADS: PR #1117–#1119; aislamiento y validación de run IDs

### PR #1117 — aislar artefactos por ejecución
- [PR #1117](https://github.com/luisequeira612-commits/bahasa-studio/pull/1117) fusionada por squash; merge commit `bee1e222d8ddbc2cbaee0e0282595e3979d900b2`.
- El finalizador one-shot deja de escribir informes en rutas globales fijas: ensamblaje y handoff se guardan bajo directorios propios de `runId`. Si no se proporciona, genera un ID numérico local.
- El workflow manual deja de cancelar ejecuciones independientes, usa un grupo por `github.run_id` y carga informes desde rutas específicas de cada ejecución. Se actualizan las pruebas CLI y el E2E completo de autoría a handoff para consumir las rutas devueltas.
- CI del HEAD [1154247f314f70435c96ce65bdcafcafa398f817](https://github.com/luisequeira612-commits/bahasa-studio/commit/1154247f314f70435c96ce65bdcafcafa398f817): Regression [#46497427857](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46497427857) success (113/113), TypeScript [#46497427849](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46497427849) success y Offline quality reports 10/10.

### PR #1118 — ID automático concurrente
- [PR #1118](https://github.com/luisequeira612-commits/bahasa-studio/pull/1118) fusionada por squash; merge commit `24726162516bfd92c244f1ee9e9978c8afff6020`.
- Añade prueba de dos llamadas simultáneas sin `runId`; verifica IDs numéricos distintos y rutas separadas para ensamblaje y handoff.
- CI del HEAD [b70894a0ad5fb9e3ac7e7a559d62a381f5baae06](https://github.com/luisequeira612-commits/bahasa-studio/commit/b70894a0ad5fb9e3ac7e7a559d62a381f5baae06): Regression [#46498255665](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46498255665) success (113/113), TypeScript [#46498255736](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46498255736) success y Offline quality reports 10/10.

### PR #1119 — rechazar IDs inseguros
- [PR #1119](https://github.com/luisequeira612-commits/bahasa-studio/pull/1119) fusionada por squash; merge commit `1e54c5995e568a6eeb9544d9a3dd90123c2c8e77`.
- Añade pruebas para IDs vacíos, mayores de 30 dígitos y traversal (`../escape`), comprobando que el finalizador los rechaza antes de crear el directorio de artefactos.
- CI del HEAD [afc290bf6073848c87446f85b029f172b05f4d15](https://github.com/luisequeira612-commits/bahasa-studio/commit/afc290bf6073848c87446f85b029f172b05f4d15): Regression [#46499057956](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46499057956) success (113/113), TypeScript [#46499057963](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46499057963) success y Offline quality reports 10/10.

### Límites preservados
Sin cambios curriculares, runtime ni dependencias. No se añaden proveedores, secretos ni llamadas de red. Aprobación humana obligatoria; `certification: not_certified`, `mergeAllowed: false` y `publicationAllowed: false`.

Fuentes: PR #1117–#1119, sus commits de fusión y ejecuciones CI citadas; verificados el 30 nov 2026.

## 2026-11-30 — BS-ADS: PR #1115 integrada; prueba E2E del pipeline completo

- PR [#1115](https://github.com/luisequeira612-commits/bahasa-studio/pull/1115) fusionada por squash en `main`: merge commit `9279df7fe2e558bdebc986dbbcf6bb86b36e3c28`.
- Añade a `tests/bs-ads-pipeline-integration.test.mjs` una prueba que ejecuta los tres CLIs reales: ensamblaje de propuestas → paquete de revisión ligado por SHA-256 → finalización de revisiones y handoff humano.
- Usa fixtures sintéticas y una unidad estructural de italiano A1 U1; no crea ni modifica currículo real. La revisión sintética prueba el encadenamiento técnico, no calidad lingüística ni independencia real.
- Comprueba `humanApprovalRequired: true`, `mergeAllowed: false`, `publicationAllowed: false` y `certification: not_certified`; limpia artefactos temporales en `finally`.
- CI del HEAD: Regression [#46494691234](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46494691234) success (113/113 pasos, incluidos E2E de navegador, evaluación y pruebas móviles); TypeScript [#46494691801](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46494691801) success. Sin revisiones, hilos ni comentarios pendientes al fusionar.
- Sin cambios a runtime/UI/audio/Service Worker/IndexedDB/backup JSON v3 ni dependencias; sin proveedores, secretos ni red. Aprobación humana obligatoria; no certifica ni publica automáticamente.

## 2026-11-30 — BS-ADS: finalizador one-shot revisión→handoff integrado

- PR [#1109](https://github.com/luisequeira612-commits/bahasa-studio/pull/1109) fusionada por squash en `main`; merge commit `c40f1572c21895b68950926298833984d1ed7642`. HEAD validado: `3b6ec4a80a70a3a10aa7e00d91df53c83fa48545`.
- Añade `scripts/finalize-reviewed-curriculum-batch.mjs` y `npm run autonomous:reviewed-batch-finalize -- --batch <ruta> --reviews-dir <ruta> [--run-id <id>]`. Una ejecución combina ensamblaje de revisiones hash-bound y generación del handoff humano; si la revisión/ensamblaje se bloquea, no se crea handoff.
- La prueba `tests/finalize-reviewed-curriculum-batch.test.mjs` está incluida en `quality:tests`: cubre lote válido y revisión faltante. Usa una unidad real de italiano A1 para pasar la validación determinista; la evidencia de revisión es sintética y prueba solo el contrato del finalizador, no calidad lingüística.
- CI del HEAD final: Regression [#46488821679](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46488821679), JavaScript type checks [#46488821673](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46488821673) y Offline quality reports: success. Sin reviews, hilos ni comentarios pendientes al fusionar.
- Salvaguardas: `humanApprovalRequired: true`, `certification: not_certified`, `mergeAllowed: false`, `publicationAllowed: false`. No escribe currículo, crea commits/PR, fusiona ni publica automáticamente. Sin cambios a runtime/UI/audio/SW/IndexedDB v1/backup JSON v3 ni dependencias.
- Próximo frente: simplificar la entrada de autoría para producir el batch de propuestas desde archivos por unidad, manteniendo emparejamiento por `unitId`, orden del workflow y revisión humana obligatoria.

## 2026-11-30 — BS-ADS: PR #1104 integrada; ensamblaje de propuestas de autoría en curso
- PR #1104 integrada por squash en `main`: `ea48913284bd7dbfec81b15a7463d537bbb73f74`. CI pre-merge del HEAD final `de0185adf61bb94073fe83ac9b3db4f6ad9636f2`: Regression 113/113, TypeScript y Offline quality reports success; handoff humano probado. No se encontraron runs post-merge para el commit squash.
- El pipeline ya genera research→prompts, hash-bound review prompts, ensamblaje de reviews, gates y handoff humano. Siguiente mejora: recoger un JSON de autoría por unidad, emparejarlo por `unitId` con el workflow, restaurar el orden y generar automáticamente el `bs_ads_curriculum_batch` sin copiar arrays a mano.
- Solo identity/scope en esta fase; revisión editorial y validación determinista permanecen en gates posteriores. Sin proveedores/red, escritura de cursos, commits, PR ni publicación; mantener `not_certified` y revisión humana.

## 2026-11-30 — BS-ADS: PR #1103 integrada; handoff de integración humana en curso
- PR #1103 integrada por squash en `main`: `02ac253f5537361e115f9437bd2de4cd42403722`. CI pre-merge del HEAD `110091d6c1a7fb6918cf30f1790ac5c06fb9b0f8`: Regression 113/113, TypeScript y Offline quality reports success; ensamblaje de revisiones probado. No se encontraron runs post-merge para el commit squash.
- El ensamblador empareja archivos de revisión por `unitId`, ordena, y ejecuta gates editoriales/deterministas. Siguiente mejora: crear un paquete de handoff descargable solo si los gates pasan, con manifiesto, hashes, informes y un JSON por unidad; requiere revisión humana antes de una PR manual.
- Nunca escribir automáticamente archivos de idioma, crear commits, fusionar o publicar. Mantener `not_certified`, revisión humana y límites de evidencia; sin cambios a runtime/UI/audio/SW/IndexedDB v1/backup JSON v3 ni dependencias.

## 2026-11-30 — BS-ADS: PR #1102 integrada; ensamblaje de revisiones en curso
- PR #1102 integrada por squash en `main`: `8b346b9f9abda9d4e42313ddbb4938eb62705ab9`. CI pre-merge del HEAD final `91e9d1230031bdeb7e96f5a85a37ba4b5cf73689`: Regression 113/113, TypeScript y Offline quality reports success; la prueba de revisión hash-bound pasó. No se encontraron runs post-merge para el commit squash.
- El workflow genera prompts de revisión ligados al hash exacto de la propuesta. Siguiente mejora: recoger archivos JSON de revisión independientes desde una carpeta, emparejarlos por `unitId`, restaurar orden de batch y ejecutar el gate editorial seguido de validación determinista solo si todas las revisiones pasan.
- Sin proveedores/red ni escritura curricular; no publicar. Mantener `not_certified`, revisión humana y límites de evidencia; sin cambios a runtime/UI/audio/SW/IndexedDB v1/backup JSON v3 ni dependencias.

## 2026-11-30 — BS-ADS: PR #1101 integrada; paquete de revisión hash-bound en curso
- PR #1101 integrada por squash en `main`: `6c5978818641db58b4cd4dd5f442b0a391424ad7`. CI pre-merge del HEAD `447426097c9b1000a1b3a90ab29262fb575312ea`: Regression 113/113, TypeScript y Offline quality reports success; prompt pack móvil probado. No se encontraron runs post-merge para el commit squash.
- El workflow directo desde investigación produce JSON + TXT de autoría/revisión por unidad. Siguiente mejora: dado el workflow JSON y el batch de propuestas ya redactadas, calcular localmente el SHA-256 exacto de cada propuesta con el mismo `JSON.stringify` del validador, insertar hash y JSON de propuesta en los prompts de revisión y exportar TXT por unidad.
- Comprueba scope, orden, identidad y duplicados; no llama proveedores ni transmite propuestas/prompts. No escribe cursos ni publica; mantiene `not_certified` y revisión humana. Sin cambios a runtime/UI/audio/SW/IndexedDB v1/backup JSON v3 ni dependencias.

## 2026-11-30 — BS-ADS: PR #1100 integrada; paquete TXT móvil en curso
- PR #1100 integrada por squash en `main`: `a9fdb929b0e05bc23d8c669ae4c9179f33faa2e3`. CI pre-merge del HEAD `161fb5831a9226f0fbdb9338eaaccc11c2c6ee5b`: Regression 113/113, TypeScript y Offline quality reports success; la prueba nueva se ejecutó dentro de `quality:tests`. No se encontraron runs post-merge para el commit squash.
- El workflow directo investigación→prompts está integrado. Siguiente mejora: incluir archivos TXT independientes por unidad (autoría y revisión) más README dentro del mismo artefacto, para facilitar copiar prompts desde Android sin editar JSON largo.
- Los nombres de archivo se derivan solo del número de unidad validado; salida bajo `artifacts/autonomous/workflows/`. No se activan proveedores ni transmisión externa; no se escribe currículo ni se publica. Mantener `candidate_unverified`, `not_checked`, `not_certified` y revisión humana.
- Sin cambios a runtime/UI/audio/Service Worker/IndexedDB v1/backup JSON v3 ni dependencias.

## 2026-11-30 — BS-ADS: PR #1099 integrada; workflow directo en curso
- PR #1099 integrada por squash en `main`: `921530582efed0e3fcba001bcdc84ff39d814846`. CI pre-merge del HEAD `898652d664bf675d986dd4c375714b796c79ba74`: regresión 113/113, TypeScript y Offline quality reports success; ocho pruebas nuevas aprobadas. No se encontraron runs post-merge para el commit squash.
- Corrección del estado histórico: el puente batch research results → batch authoring brief está integrado, no pendiente.
- Siguiente mejora: un único comando/workflow toma `batchResearchBrief + researchResults` y genera directamente prompts de autoría y revisión independiente por unidad, reutilizando ambos builders existentes y eliminando el paso manual de pasar el brief intermedio a otro workflow.
- Alcance offline: sin proveedores, transmisión externa, red, escritura curricular ni publicación. Mantiene `candidate_unverified`, `not_checked`, `not_certified`; sin cambios a runtime/UI/audio/SW/IndexedDB v1/backup JSON v3 ni dependencias.

## 2026-11-30 — BS-ADS: PR #1098 integrada y siguiente puente en curso
- PR #1098 integrada por squash en main: `2e19f2c980d7502e7d6c8be2f7f880906ab09f4c`. CI pre-merge del HEAD `e6f584285bc0bb2a9b65326ba2e6681cb965acec`: regresión 113/113, TypeScript y Offline quality reports success; la prueba nueva quedó ejecutada dentro de `quality:tests`. No se hallaron runs post-merge para el commit squash; Pages no declaradas verificadas.
- Corrección del estado histórico: los apartados superiores que describían PR #1098 como pendiente quedan supersedidos por esta integración; no hay PR anterior abierta.
- Siguiente brecha de BS-ADS: los resultados de investigación por lotes debían convertirse manualmente en briefs individuales antes de combinarlos. PR actual añade puente batch research results → batch authoring brief, con emparejamiento estricto de identidad/orden, CLI, workflow Android, pruebas y documentación.
- Alcance solo de herramientas offline: no navega, no llama proveedores, no genera contenido ni escribe cursos; conserva `candidate_unverified`, `not_checked`, `not_certified`, sin cambios de runtime/UI/audio/SW/IndexedDB v1/backup JSON v3 ni dependencias.

## 2026-11-30 — Corrección de alcance tras PR #1097
- La auditoría del árbol real de `main` confirmó que #1097 solo integró la prueba y documentación/estado; faltaban el módulo combinado, la CLI y el workflow anunciados. La prueba tampoco estaba incluida en `quality:tests`, por lo que los checks verdes de #1097 no ejecutaron esa prueba.
- PR correctiva en curso: añadir el validador revisión→validación determinista, CLI, workflow manual Android y registrar la prueba en `quality:tests`. Mantener #1097 como fusionada, pero no considerar disponible su función hasta que esta corrección se integre.
- No se modifican datos curriculares ni runtime; preservar `not_certified`, modo offline y salidas restringidas a `artifacts/autonomous/reviews/`.

## 2026-11-30 — BS-ADS PR #1097: corrección de test pendiente de CI
- Primera regresión completa: falló una única aserción por ruta de lectura incorrecta del reporte anidado. El estado `blocked` y `deterministicValidation: null` ya se verificaban; el hallazgo del hash está en `reviewValidation.unitReports[0].issues`.
- Se corrige únicamente la aserción; reejecutar regresión completa y mantener PR abierta hasta checks verdes.

## 2026-11-30 — BS-ADS: validación encadenada de lotes (PR en curso)
- Rama: `bs-ads-reviewed-batch-validation-20261130`, basada en main `3a72543eee8236e9a8cbbf5ebfa439af03ea4f2a`.
- Objetivo: ejecutar `validateCurriculumBatch` solo después de que todas las revisiones pasen y coincidan con el SHA-256 de cada propuesta. Si la revisión falla, el informe bloquea y no ejecuta validación determinista.
- Incluye módulo, CLI, pruebas, documentación y workflow manual Android de solo lectura. Sin proveedor IA, red, ejecución de código generado, escrituras curriculares, publicación ni cambios a runtime, UI, audio, Service Worker, IndexedDB v1, backup JSON v3 o dependencias. CI pendiente.

## 2026-11-30 — BS-ADS: revisión editorial ligada a la propuesta

- PR #1091 integrada en `main` por squash: `8159d373e61138bc214a2f4f759b5a2b440a761b`; PR #1094 integrada por squash: `0793ab042dca6e46b8f2df827de2800072277b12`.
- #1094 añade el puente entre resultados de investigación ya consultados y el contrato `bs_ads_agent_unit_brief`. Exige URL exacta, fecha real, rol de fuente, claims, observación, independencia declarada y licencia; no navega ni escribe cursos.
- CI post-merge de #1094 sobre `0793ab042dca6e46b8f2df827de2800072277b12`: Regression #46370090067 success, TypeScript #46370090014 success y Pages #46370088583 success.
- Francés B1: U1–U48 de 50 en `main`, mantiene `draft:true`; francés continúa `available:false`. Vocabulario nuevo sigue `not_checked`. El piloto francés A2 de diez unidades sigue cancelado.
- PR [#1095](https://github.com/luisequeira612-commits/bahasa-studio/pull/1095), rama `bs-ads-curriculum-review-gate-20261130`: validador de revisión editorial que exige los diez criterios, vincula revisión y propuesta mediante SHA-256, valida evidencia/fechas/URLs y separa `revision_required` de `human_review_required`. Incluye CLI, pruebas y documentación.
- El gate solo valida estructura y correspondencia de hash: no demuestra independencia real, exactitud lingüística, adecuación MCER ni derechos de licencia. No escribe cursos, no llama proveedores, no hace red ni publica.
- Restricciones: una PR de implementación a la vez; no tocar runtime, UI, audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias.

## 2026-11-29 — Francés B1 U28–U30 en PR de implementación

- Base verificada: main `72856c0e4c8eebebf9fb4eb03e74dd0ba0e20488`; PR #1083 U25–U27 ya integrada y su regresión post-merge #46356247160 terminó 112/112; TypeScript #46356247217 y Pages #46356246582 success.
- Nueva rama `feat/french-b1-u28-u30-main-20261129`: U28 patrimonio cultural y conservación; U29 accesibilidad de espacios y servicios; U30 participación vecinal y voluntariado.
- Lote de 36 términos nuevos (`not_checked`), 15 lecciones explícitas (cinco por unidad) y 48 ejercicios (16 por unidad), con traducción, opción múltiple, ordenación y escritura guiada; recuperación activa de vocabulario previamente introducido en cada unidad.
- Añade prueba de secuencia didáctica, referencias, tipos de ejercicio, modelos de escritura y duplicados exactos frente a francés A1/A2/B1 U1–U27. Manifiesto B1 registra U1–U30 de 50 y conserva `draft:true`; francés continúa `available:false`.
- Referencias temáticas consultadas: Ministerio de Cultura (conservación-restauración: https://www.culture.gouv.fr/thematiques/conservation-restauration/la-conservation-restauration-en-france; colecciones: https://www.culture.gouv.fr/thematiques/musees/Les-musees-en-France/les-collections-des-musees-de-france/la-vie-des-collections); Ministerio de Transición Ecológica (accesibilidad: https://www.ecologie.gouv.fr/politiques-publiques/laccessibilite-voirie-espaces-publics); info.gouv.fr (engagement citoyen: https://www.info.gouv.fr/grand-dossier/chacun-pour-tous). Las fuentes orientan el contexto, no certifican cada término.
- Sin cambios de runtime, UI, audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias. No se transmitió contenido a proveedores externos.
- Pendiente: CI completo y revisión del PR. No fusionar hasta que todos los checks estén verdes y no haya revisiones/hilos bloqueantes.

---

## 2026-11-30 — Francés B1 U25–U27 integrado

- PR [#1082](https://github.com/luisequeira612-commits/bahasa-studio/pull/1082) integrada por squash en `main`, merge commit `a4e4955f49cf01bc1e021c5deb6e981143a5bc77`. CI post-merge #46354509023: regresión 113/113 y Offline quality reports success; TypeScript y Pages también verificados verdes.
- Francés B1 U1–U27 de 50 está integrado como borrador; `draft:true`, francés `available:false`. U22 alimentación responsable y consumo local; U23 energía y eficiencia de edificios; U24 solidaridad y acción humanitaria.
- PR [#1083](https://github.com/luisequeira612-commits/bahasa-studio/pull/1083) fusionada por squash en `72856c0e4c8eebebf9fb4eb03e74dd0ba0e20488`; añade:
  - U25: derechos del consumidor y garantías.
  - U26: seguros, declaración de siniestros y peritación.
  - U27: fiscalidad cotidiana y presupuesto público.
- Lote: 36 términos (12 por unidad), 15 lecciones explícitas (5 por unidad) y 48 ejercicios (16 por unidad); cuatro tipos de ejercicio, escritura guiada y recuperación activa espaciada. Los 36 términos permanecen `not_checked`.
- Test `tests/french-b1-u25-u27.test.cjs` valida estructura, secuencia, recuperación, ejercicios, modelos de respuesta y duplicados exactos frente a A1/A2/B1 U1–U24; incorporado a `quality:tests`.
- Los ejemplos de garantías, seguros e impuestos emplean terminología del contexto francés; no presentar plazos o reglas fiscales como universales ni como asesoramiento jurídico.
- CI post-merge #1083: regresión #46356247160 success (112/112), TypeScript #46356247217 success y Pages #46356246582 success. Mantener francés `available:false` y B1 `draft:true`.
- Sin cambios a runtime, UI, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.

---

## 2026-11-29 — BS-ADS #1081 integrado; Francés B1 U22–U24 en nueva rama

- PR #1081 se fusionó por squash tras CI completo en el HEAD final `1b68c131eea127c7c6111c639522ba4b80165183`; merge commit en `main`: `136d4c3a48002c2e117613935442b6c22814ec62`.
- `buildAgentCurriculumWorkflow` prepara prompts separados de autoría y revisión por unidad (hasta 20); no redacta por sí solo, no invoca proveedores y no escribe cursos. BS-ADS permanece en `planning_only`; OpenRouter Free sigue desactivado y no se transmitieron prompts a terceros.
- Se recuperó la rama antigua `feat/french-b1-u22-u24-20261129`, pero estaba divergida y 22 commits detrás de main. No se fusiona ni se usa como base. Su contenido se trasladó a una rama nueva basada en el main actualizado: `feat/french-b1-u22-u24-main-20261129`.
- U22 alimentación responsable y consumo local; U23 energía y eficiencia de edificios; U24 solidaridad y acción humanitaria. El bloque incorpora 36 términos (12 por unidad), 15 lecciones explícitas (5 por unidad) y 48 ejercicios (16 por unidad), con cuatro tipos: traducción, opción múltiple, ordenación y escritura guiada.
- Se ajustaron algunas formas terminológicas para mayor precisión: `un compteur communicant`, `une rénovation énergétique`, `un don en nature`; también se evitó afirmar que una etiqueta garantiza más de los criterios que certifica.
- Prueba `tests/french-b1-u22-u24.test.cjs` añadida a `quality:tests`: comprueba secuencia, 5 lecciones, 12 términos, 16 ejercicios, recuperación activa, referencias, cuatro tipos, respuestas modelo y duplicados exactos contra Francés A1/A2/B1 U1–U21.
- Manifiesto B1 registra U1–U24 de 50 y conserva `draft:true`; Francés sigue `available:false`. Las 36 entradas nuevas permanecen `not_checked`; los recursos consultados sirven como contexto temático/terminológico y no certifican cada entrada.
- Referencias consultadas el 29-11-2026: ADEME, guía de alimentación sostenible (https://librairie.ademe.fr/ged/9236/guide-alimentation-plus-durable.pdf) y SERD sobre alimentación sostenible (https://serd.ademe.fr/a-propos/serd-2024-une-alimentation-plus-durable-est-elle-possible/); ADEME, guía EnR'CHOIX sobre sobriedad/eficiencia energética (https://www.enrchoix.idf.ademe.fr/ressources/EnRCHOIX-votre_parcours.pdf); HCR, glosario humanitario (https://www.unhcr.org/fr/glossaire) y situaciones de urgencia (https://www.unhcr.org/fr/situations-durgence.html). Estas consultas no elevan `not_checked`.
- Sin cambios a runtime, disponibilidad, audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias. CI de la nueva rama/PR pendiente.

## 2026-11-29 — BS-ADS: flujo de autoría y revisión curricular por unidad (#1081 integrada)

- PR #1080 integrada; PR #1081 integrada por squash en `136d4c3a48002c2e117613935442b6c22814ec62` tras CI completo en su HEAD final.
- `buildAgentCurriculumWorkflow` transforma un brief de lote de 1–20 unidades en prompts separados de autoría y revisión editorial independiente, contrato de ensamblaje y quality gate.
- El builder no redacta contenido, no llama modelos, no usa red, no transmite prompts ni escribe cursos. La orquestación sigue en `planning_only`; OpenRouter Free permanece desactivado y requiere autorización explícita antes de transmitir datos a terceros.
- Requisitos del workflow: 5–6 lecciones explícitas, 14–22 ejercicios compatibles con runtime, contexto léxico, procedencia, revisión de naturalidad/MCER/variante, respuestas y licencias.
- Próximo paso operativo: aplicar el contrato a la producción curricular real por lotes, empezando por Francés B1 U22–U24 en rama independiente. No reactivar el piloto francés A2 cancelado ni habilitar cursos.

## 2026-11-30 — BS-ADS: briefs de autoría, control de licencias y validación por lotes (#1074–#1076 integradas)

- PR #1074 fusionada por squash en `5f6f453108e5e47faa8c385efc6324dbe931f0b0`: `autonomous/curriculum/agent-unit-brief.mjs` y `buildAgentUnitBrief` estandarizan la tarea para redactar propuestas `curriculum_unit` con 5–6 lecciones, contexto de vocabulario anterior, IDs y ejercicios compatibles. El brief no redacta por sí solo, no consulta fuentes ni escribe cursos.
- PR #1075 fusionada por squash en `9cbd46baca9c034e4a301a184e52adbdb4e52089`: las declaraciones de licencia `open` requieren identificar al menos el nombre o la URL real de la licencia; si no se identifica, se usa `unknown`. Esto valida que haya un identificador, no demuestra que la licencia cubra el material ni concede derechos.
- PR #1076 fusionada por squash en `5d1d820c7e936493f60dbe37c03a92ac6b59762e`: `autonomous/verification/curriculum-batch-validator.mjs`, `validateCurriculumBatch` y `npm run validate:batch -- --input <ruta-relativa.json>` permiten validar lotes de 1–20 propuestas del mismo idioma/nivel. Comprueba contratos individuales, colisiones de IDs/números/IDs de vocabulario y referencias solo a vocabulario previo; las formas léxicas repetidas se informan como advertencia para revisión, no como error automático.
- CI de la cabeza exacta #1076 `d943eaeae3e06c9fc921d851e0eb3dff2a5ff3ea`: Regression tests, Offline quality reports y TypeScript terminaron en success. Sin revisiones, hilos ni comentarios pendientes antes de fusionar.
- Punto de continuación: ejecutar el piloto aislado de 10 unidades nuevas de francés A2 en una rama separada, sin modificar ni sobrescribir las 40 unidades existentes, usando los briefs de investigación/autoría, validación individual y por lotes y reparación acotada. El piloto no se considera aprobado por pasar validadores estructurales; registrar revisión lingüística, licencias, duplicados, intervención manual, errores y reparaciones. No publicar ni activar el contenido.
- No afirmar autonomía total: BS-ADS estandariza tareas y validación determinista, pero el agente todavía debe consultar fuentes reales y redactar; naturalidad, precisión lingüística, nivel MCER y decisiones de licencia requieren revisión independiente.
- No modifica runtime, cursos existentes, disponibilidad, audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias.

## 2026-11-30 — BS-ADS: brief de autoría de unidades para agentes (PR en preparación)\n- Rama `bs-ads-agent-unit-brief-20261130`, basada en main tras #1073: añade `buildAgentUnitBrief` para transformar candidatos con evidencia en un contrato de tarea que genera propuestas `curriculum_unit` compatibles con el validador existente.\n- El brief fija identidad/contexto, 5–6 lecciones reales, vocabulario no certificado, referencias y ejercicios; exige salida JSON y revisión editorial/lingüística.\n- Añade pruebas, documentación y registro en `quality:tests`. CI/PR pendientes. No modifica contenido curricular, runtime, audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias.\n\n## 2026-11-30 — BS-ADS: brief de investigación reutilizable para agentes (PR #1073 fusionada)
- Rama `bs-ads-agent-research-brief-20261130`, basada en main tras integrar #1072.
- Añade `buildAgentResearchBrief`: transforma el paquete local de fuentes en una tarea estandarizada por idioma, variante, nivel y afirmaciones; incluye pistas de fuentes, instrucciones, formato de evidencia y esquema de candidato.
- Exige registrar URL exacta y fecha real, vincular cada afirmación a su evidencia, revisar independencia y licencia; las fuentes del registro siguen siendo pistas no verificadas.
- El brief permite a un agente consultar páginas públicas mediante sus herramientas autorizadas, pero no habilita fetch automatizado, scraping, descargas masivas, ejecución, ingestión, escritura en cursos/repositorio ni publicación.
- Añade pruebas de contrato, esquema, validación de URLs, claims y límites de seguridad; el nuevo test queda incluido en `quality:tests`.
- No modifica cursos, runtime, audio, Service Worker, IndexedDB v1, backups ni dependencias. PR #1073 fusionada tras CI verde.
 
# WORK_STATE — plan técnico multiidioma

## 2026-11-29 — BS-ADS: workflow móvil para generar paquetes de investigación
- PR #1067 fusionada por squash en `6cc11a7ec98fe0c080086b1a76ec72ddbe3c654a`. La cabeza validada `0c04d637f10820facd74e0e725487fab7d75c3e3` pasó Regression tests, Offline quality reports y TypeScript antes del merge. CI post-merge: TypeScript y Pages success; Regression en ejecución al iniciar esta entrega.
- La CLI `npm run sources:plan -- --language <code>` genera un paquete JSON de solo lectura con fuentes del registro, búsquedas sugeridas, procedencia y restricciones. No hace red, no descarga, no copia ni certifica vocabulario.
- Nueva rama `bs-ads/android-research-packet-workflow-20261129`: añade workflow manual de GitHub Actions para generar y descargar el paquete directamente desde Android, con selector de pt-BR/en/it/fr/de/nl/ru/ko/ja/zh/zh-CN/zh-TW, filtro opcional, `contents: read`, checkout sin credenciales persistentes y artefacto de 14 días. Añade test de límites de permisos y documentación móvil. PR/CI pendientes.
- No tocar French B1, runtime, cursos, audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias. Mantener una sola PR de implementación abierta a la vez.


## 2026-11-29 — BS-ADS: consulta lingüística y paquete común de investigación
- PR #1066 fusionada por squash en `44c7ac654546721d89bf274fe133e7583046ea60`; CI de la cabeza corregida `c8887aff64326c49387946862caa79d0a2f3be41`: Regression tests y Offline quality reports success; TypeScript type checks success. La primera repetición había validado un merge-ref anterior y falló dos pruebas de fecha; se corrigió la regex ISO y se confirmó el nuevo run sobre la cabeza actual.
- #1066 añadió `autonomous/sources/source-query-contract.mjs`: plan local de fuentes por idioma/tipo y candidatos con procedencia, siempre `not_checked`, sin red, ingestión ni publicación.
- Siguiente entrega en rama `bs-ads/research-packet-cli-20261129`: CLI común `npm run sources:plan -- --language ja` que genera un paquete de investigación para cualquier cuenta/agente, con fuentes del registro, consultas sugeridas, evidencias requeridas y límites explícitos. No navega ni descarga; cada agente debe consultar páginas reales y registrar la URL exacta y fecha verdadera. Incluye filtros por tipo de recurso y códigos de idioma pt-BR/en/it/fr/de/nl/ru/ko/ja/zh/zh-CN/zh-TW.
- La rama añade script, tests, package script y documentación; validación CI y PR pendientes. No tocar French B1, runtime, cursos, audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias. Mantener una sola PR de implementación abierta a la vez.


## 2026-11-29 — Francés A2 completo; Francés B1 U1–U18 integrado y U19–U21 en preparación
- PR #1044 y #1046 fusionadas por squash: U34–U40 completan Francés A2. Merge #1046: `f65d154e23998f042d17b876f4f26e35e42a621c`; Regression #46289602550 (112/112), TypeScript #46289602545 y Offline quality reports (10/10) success.
- Francés A2: 40/40 unidades, 200 lecciones, 480 términos y 600 ejercicios; sigue `draft:true`, `available:false`, vocabulario `not_checked`. No se verificó Pages post-merge.
- PR [#1047](https://github.com/luisequeira612-commits/bahasa-studio/pull/1047) fusionada por squash; merge commit `222e6809ded85d7908d232e7db5197c5d17d83ef`. B1 U1 experiencias y cambios de vida; U2 argumentación matizada; U3 procesos y funcionamiento. 36 términos, 15 lecciones y 48 ejercicios con MC, traducción, ordenación y producción guiada.
- PR [#1049](https://github.com/luisequeira612-commits/bahasa-studio/pull/1049) fusionada por squash; merge commit `fb2123c7f34f778469652bfe902b0b8463bd2015`. U4 medios y pensamiento crítico; U5 ciencia e investigación; U6 clima y políticas públicas. Añade 36 términos, 15 lecciones y 48 ejercicios; tests comparan duplicados exactos frente a A1/A2/B1 U1–U3.
- PR [#1051](https://github.com/luisequeira612-commits/bahasa-studio/pull/1051) fusionada por squash; merge commit `7fbb6a8ead4964fa50c3ea887f053bc8326ce732`. U7 urbanismo y movilidad; U8 economía cotidiana y poder adquisitivo; U9 arquitectura y conservación del patrimonio. Añade 36 términos, 15 lecciones y 48 ejercicios; tests comparan duplicados exactos frente a A1/A2/B1 U1–U6.
- PR [#1053](https://github.com/luisequeira612-commits/bahasa-studio/pull/1053) fusionada por squash; merge commit `7f6d71f14a096612413ce446ce2f8578a3b7092f`. U10 instituciones y participación ciudadana; U11 migración, integración y diversidad cultural; U12 emprendimiento e innovación. Añade 36 términos, 15 lecciones y 48 ejercicios; tests comparan duplicados exactos frente a A1/A2/B1 U1–U9.
- PR [#1055](https://github.com/luisequeira612-commits/bahasa-studio/pull/1055) fusionada por squash; merge commit `1486d1715af69c7240640b82402fd503c3ddd92d`. U13 formación continua; U14 salud pública y prevención; U15 estrés, emociones y relaciones equilibradas. Añade 36 términos, 15 lecciones y 48 ejercicios; tests comparan duplicados exactos frente a A1/A2/B1 U1–U12.
- PR [#1057](https://github.com/luisequeira612-commits/bahasa-studio/pull/1057) fusionada por squash; merge commit `b7cce6f0c5c601805adf54da513690fc3c074ec3`. U16 justicia y procedimientos legales; U17 industria y cadenas de suministro; U18 agricultura y seguridad alimentaria. Añade 36 términos, 15 lecciones y 48 ejercicios; test compara duplicados exactos frente a A1/A2/B1 U1–U15.
- Bloque U19–U21 en rama `feat/french-b1-u19-u21-20261129`: U19 derechos laborales y diálogo social; U20 privacidad y protección de datos; U21 turismo sostenible y desarrollo local. Añade 36 términos, 15 lecciones y 48 ejercicios; prueba de duplicados exactos contra A1/A2/B1 U1–U18.
- Manifiesto B1 planificado para 50 unidades; U1–U21 registradas como borrador: 252 términos, 105 lecciones y 336 ejercicios de unidad. Los términos permanecen `not_checked`; francés sigue `available:false`. El bloque U19–U21 incorpora tests de secuencia, recuperación activa, cuatro tipos, escritura guiada y duplicados exactos contra A1/A2/B1 U1–U18. PR/CI U19–U21 pendientes.
- Mantener francés deshabilitado y los términos `not_checked`; no modificar runtime, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.
- Siguiente: validar y fusionar Francés B1 U19–U21; después diseñar U22–U24 evitando solapamientos temáticos y léxicos frente a A1/A2/B1 U1–U21.

Fuentes: PR #1044/#1046/#1047/#1048/#1049/#1050/#1051/#1052/#1053/#1054/#1055/#1056/#1057/#1058 y Actions #46288836153/#46288836051/#46289602550/#46289602545/#46290450732/#46290450871/#46291488662/#46291488739/#46292484614/#46292484656/#46293470363/#46293470366/#46294465322/#46294465286/#46297500806/#46297500709; rama actual; 29 nov 2026.

## 2026-11-29 — BS-ADS fase 5 en PR; fases 1–4 integradas

- PR #1035 Planner + Prompt Factory: integrada (d249688d).
- PR #1036 Project Memory: integrada (0e0210d6).
- PR #1037 OpenRouter Free Adapter: integrada (19617ff); permanece desactivada por defecto, sin clave ni llamadas.
- PR #1038 Agent Orchestration: integrada por squash (becbc7f087285fdfd9aaf1712a1bda130f7d4716); CI de último commit: Regression, Typecheck y Offline quality reports en success.
- Fase 5 en rama feat/autonomous-verification-engine-20261129: motor determinista con registro cerrado de validadores locales, evidencia con SHA-256 y verificación de cada criterio de aceptación.
- Riesgo: las tareas medium/high/critical quedan en awaiting_human_approval aunque pasen los validadores; solo una aprobación humana explícita puede completarlas. Riesgo low puede completarse tras verificación determinista.
- La salida del agente nunca se usa como evidencia de verificación. Si falta un validador, evidencia o criterio, el resultado falla de forma cerrada.
- Sin proveedor activo, red, claves, dependencias nuevas ni ejecución de agentes. No se modifica runtime educativo, currículo, disponibilidad, audio, Service Worker, IndexedDB v1 ni backup JSON v3.
- PR de implementación única; no hay otras PR abiertas al inicio de fase 5.
## 2026-11-29 — Francés A1 U1–U3 integrado; U4–U6 en validación

- PR [#1011](https://github.com/luisequeira612-commits/bahasa-studio/pull/1011) se fusionó por squash en `main`: `9deb2686b21e64c444cb6381a3ed71499dc86f94`. U1–U3 contienen cinco lecciones explícitas por unidad; la recuperación activa de `salut` en U1 L4 quedó corregida antes de integrar.
- La ejecución completa de regresión #5691 y typecheck #1811 del commit final `b0d12ecb` terminó en `success`. Una ejecución duplicada tuvo un fallo aislado en la prueba SRS de `Aprender`; se reintentó ese job, sin atribuir el fallo al currículo francés.
- U4–U6 se trasladaron a una rama limpia basada en el merge de #1011 para evitar arrastrar una versión anterior de U1–U3. El lote añade 36 entradas léxicas, 15 lecciones explícitas en total y 45 ejercicios de unidad, con guardrails de progresión y repaso activo.
- Estado de U4–U6: `not_checked`, `draft:true`, sin disponibilidad ni certificación; CI pendiente en PR nueva. No modifica runtime, audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias.


> **Fuente de continuidad para ChatGPT y otras IAs.** Leer este archivo junto con `AGENTS.md`, `SKILL.md` y el encabezado vigente de `MEMORY.md` al comenzar cada sesión.  
> Última actualización: 2026-11-29.  
> Repositorio: [bahasa-studio](https://github.com/luisequeira612-commits/bahasa-studio).

## 1. Objetivo

Preparar la arquitectura, los controles de calidad y el flujo de trabajo para desarrollar cursos de idiomas de forma secuencial, sin reconstruir lo que ya existe y sin comprometer la aplicación personal, gratuita y offline.

La app debe seguir siendo estática y local: sin cuentas, backend, costes, servicios obligatorios ni nuevas dependencias sin aprobación. La interfaz y las explicaciones permanecen en español.

## 2. Orden curricular aprobado

Desarrollar y completar A1, A2, B1 y B2 de cada idioma antes de comenzar el siguiente:

1. Portugués brasileño (`pt-BR`)
2. Inglés (`en`)
3. Italiano (`it`)
4. Francés (`fr`)
5. Alemán (`de`)
6. Neerlandés (`nl`)
7. Ruso (`ru`)
8. Coreano (`ko`)
9. Japonés (`ja`)

Indonesio (`id`) es el curso histórico existente; no forma parte de la cola de idiomas nuevos. El registro técnico de idiomas no implica que un curso esté disponible. No activar cursos incompletos ni alterar su disponibilidad como parte de las fases de infraestructura.

## 3. Reglas invariables

- No trabajar directamente en `main`.
- El dueño autorizó fusionar las PR de esta hoja de ruta cuando el último commit tenga CI verde, no haya revisiones/comentarios pendientes y el diff esté revisado; no pedir autorización individual por PR.
- El dueño autorizó completar las fases restantes, una PR de implementación a la vez. No abrir PR paralelas ni ampliar el alcance sin autorización.
- Mantener una sola PR de implementación abierta a la vez, salvo que el dueño cambie explícitamente esa regla.
- Cada PR debe ser pequeña, tener una rama propia basada en `main` actualizado, explicar cambios/archivos/pruebas/riesgos y actualizar `MEMORY.md`.
- Antes de tocar una PR, revisar sus archivos compartidos, CI del último commit, revisiones y comentarios.
- No tocar IndexedDB v1 ni cambiar el formato de backup JSON v3. No hacer migraciones destructivas.
- No cambiar contenido curricular, disponibilidad de cursos ni audio publicado en fases que solo tratan infraestructura.
- No añadir dependencias, backend, cuentas, claves ni costes.
- No inventar contenido para completar lecciones.
- IA nunca asigna `verified_primary`; usar estados honestos (`not_checked`, `cross_checked`, etc.) según evidencia.
- Los scripts pueden verificar estructura y contratos formales; no certifican naturalidad, gramática ni calidad de traducción.
- No convertir una auditoría histórica en gate bloqueante sin ejecutar primero un baseline y reportar los hallazgos existentes.

## 4. Estado actual y punto de reanudación

### PR1 — configuración única de idiomas y voces: completada

- PR [#977](https://github.com/luisequeira612-commits/bahasa-studio/pull/977) se fusionó el 2026-11-28.
- Commit de integración en `main`: `6e6c9bd3ea9ddc4a125cecd6b38341c841ff8535`.
- CI del último commit antes de fusionar: `test`, `Offline quality reports` y `typecheck`, todos en `success`; sin revisiones ni comentarios pendientes.
- Resultado: LanguageManager es la fuente runtime de metadatos de idioma/voz; `tools/audio-voices.json` se deriva mediante exportador y se comprueba antes de generar audio. Tipos y pruebas de configuración sincronizados.
- PR1 no cambió currículo, disponibilidad, IndexedDB v1 ni backup JSON v3.

### PR2 — generador seguro de estructura: completada (PR #978)

- PR [#978](https://github.com/luisequeira612-commits/bahasa-studio/pull/978) fusionada el 2026-11-28 por squash.
- Commit de integración: `404ef014651fa5a771fc9a09eadf56e52a7cd15f`.
- Objetivo: implementar `npm run new-lang -- ru`, con scaffolding vacío para A1–B2.
- Alcance: `scripts/new-lang.mjs`, `tests/new-lang.test.cjs`, `package.json`, `docs/WORK_STATE.md` y `MEMORY.md`.
- El generador acepta únicamente códigos ya registrados en LanguageManager que sigan no disponibles y sin rutas curriculares. Crea cuatro carpetas de nivel, cada una con un `index.js` de manifiesto marcado como borrador y un bloque vacío `units-01.js`.
- El manifiesto de borrador declara cero unidades y ninguna unidad publicada; por tanto, no cumple todavía el contrato de publicación y no se puede cargar como curso completo. No se agregan rutas al LanguageManager ni se activa ningún idioma.
- Debe abortar sin sobrescribir si la carpeta del idioma ya existe. La creación se prepara en un directorio temporal y se renombra al destino solo después de escribir todos los archivos.
- Pruebas específicas: creación de ocho archivos, estructura A1–B2, ausencia de unidades publicadas, rechazo de códigos no registrados, rechazo de cursos disponibles y protección de directorios existentes.
- CI posterior a la fusión: `test` y `Offline quality reports` completados con éxito.

**Archivos compartidos de PR2:** `package.json` y `MEMORY.md`; también se actualiza `docs/WORK_STATE.md`. No toca LanguageManager, tipos, currículos existentes, Service Worker, audio publicado, IndexedDB ni backup v3.

### PR3 — validador común: completada y fusionada

- PR [#979](https://github.com/luisequeira612-commits/bahasa-studio/pull/979) fusionada por squash el 2026-11-28.
- Commit de integración en `main`: `814ad5aee0eb1f680cae9fb860763e57ae78d8d1`.
- HEAD validado: `b92ddf592480beaa617a643f2897f933c141f1dc`; regresión, typecheck y calidad offline terminaron en success. No hubo revisiones ni comentarios pendientes.
- Añade `scripts/validate-curriculum.mjs`, `npm run validate`, pruebas unitarias y ejecución CI report-only con artefacto JSON.
- Baseline: 2 idiomas, 8 niveles, 314 unidades y 4.950 entradas; 4 errores históricos de referencias PT-BR B1→A2 y 10 advertencias de opciones MC duplicadas PT-BR A1. Se mantienen visibles, sin corregir contenido automáticamente.
- No modifica disponibilidad, contenido curricular, Service Worker, audio, IndexedDB v1 ni backup JSON v3; no añade dependencias.

### SW/offline inglés — completada y fusionada (PR #980)

- PR [#980](https://github.com/luisequeira612-commits/bahasa-studio/pull/980) fusionada por squash el 2026-11-28; merge commit `86c5bda9de4180fbd0947ce0c1f4ec55268e78ad`.
- Añade al precache del Service Worker los 4 manifiestos ingleses A1–B2 y sus 47 bloques curriculares (51 recursos). Conserva el recorrido offline PT-BR.
- E2E de instalación limpia verificada: los 51 recursos quedan cacheados y se cargan sin red A1 32/32, A2 40/40, B1 52/52 y B2 60/60. Regresión #46177762616 success (106 pasos tras rerun), calidad offline success (10 pasos) y TypeScript #46177762674 success.
- No modifica contenido curricular, disponibilidad, audio, IndexedDB v1, backup JSON v3 ni dependencias.

## 5. Hoja de ruta de implementación

Orden vigente: **PR1 → PR2 → PR3 → reparación Service Worker/offline (#980) → PR9 (#981 fusionada) → PR4 (#982 fusionada) → PR5 (#983 fusionada) → PR6 (#984 fusionada) → PR7 (#985 fusionada) → PR8 (opcional diferida)**. La reparación offline se priorizó por el defecto confirmado en inglés y quedó separada de PR3. Los números conservan la identificación del plan original; PR9 se ejecuta antes de PR4 porque depende del esquema/validador común ya estabilizado.

| Fase | Estado | Entregable principal | Dependencia |
|---|---|---|---|
| PR1 | Completada (fusionada #977) | Fuente única de configuración de idiomas y voces | Ninguna |
| PR2 | Completada (fusionada #978) | Generador seguro de estructura de nuevo idioma | PR1 |
| PR3 | Completada (fusionada #979) | Validador común de currículo y comando `npm run validate` | PR1/PR2 |
| SW/offline | Completada (fusionada #980) | Precarga de manifiestos/bloques de inglés y E2E de instalación limpia offline | PR3 |
| PR9 | Completada (fusionada #981) | Prompt estándar para generar contenido | PR3 + esquema/validador estabilizados |
| PR4 | Completada (fusionada #982) | Reglas lingüísticas aisladas para pt-BR, en-US, ru, ko y ja | PR1 y PR3 |

| PR5 | Completada (fusionada #983) | Reportes Markdown por idioma y artefactos CI | PR3/PR4 |
| PR6 | Completada (fusionada #984) | Estados de verificación compatibles y evidencia tipada | PR3; revisión de esquema |
| PR7 | Completada (fusionada #985) | Guía de incorporación y disponibilidad runtime documentada | Fases anteriores |
| PR8 | Diferida/opcional | Revisión manual con Gemini Flash; fuera del núcleo, requiere secret y uso explícito | No necesaria para publicar cursos |

### PR1 — configuración única

Centralizar código, locale, nombre, escritura, lectura/romanización, voz, modalidad/política de audio, reglas, rutas y disponibilidad. LanguageManager es el punto de acceso runtime; el JSON de voces se genera desde él. No cambiar la disponibilidad ni contenido de cursos. Mantener compatibilidad de indonesio legacy.

### PR2 — `npm run new-lang -- ru`

Crear `scripts/new-lang.mjs` y plantillas para una estructura vacía y segura: carpetas A1–B2, manifests e índice/bloque inicial según la arquitectura existente. Añadir el comando `npm run new-lang -- ru` y tests para creación y colisión. Debe abortar si la carpeta ya existe; no sobrescribir, activar el idioma, inventar lecciones ni fabricar audio. Sin nuevas dependencias. Depende de PR1.

### PR3 — validador común

Crear `scripts/validate-curriculum.mjs` y `npm run validate`, con tests y CI. Validar únicamente contratos inequívocos: estructura, campos requeridos, referencias, opciones y respuestas, duplicados, rutas, whitespace, etc. Ejecutar baseline antes de hacerlo gate bloqueante. No convertir la auditoría legacy de indonesio en universal ni corregir datos automáticamente. Coordinar con el generador de PR2.

### PR9 — prompt estándar

Crear `docs/PROMPT_GENERAR_CONTENIDO.md` después de estabilizar el esquema y el validador. Debe especificar formato, campos, fuentes, niveles, límites de contenido, estados de verificación y validaciones; no debe prometer validación lingüística que los scripts no hacen.

### PR4 — reglas lingüísticas (completada, PR #982)

Añadir `scripts/language-rules/{pt-BR,en-US,ru,ko,ja}.mjs` como módulos separados, sin mezclar reglas de un idioma en el núcleo. La integración con el validador genera advertencias de revisión manual, nunca errores automáticos ni reescrituras. Se comprueban patrones muy acotados: diacríticos portugueses frecuentes y NFC; erratas inglesas frecuentes; presencia de escritura cirílica, hangul o kana/kanji cuando la forma parece romanizada. Las escrituras mixtas válidas, katakana y préstamos se aceptan. No usar romanización como sustituto del texto original ni tratar estas reglas como revisión nativa.

### PR5 — reportes Markdown (completada, PR #983)

Genera un índice y reportes Markdown por idioma inspeccionado, con cobertura por nivel, conteos y errores accionables; separa fallos bloqueantes de advertencias informativas. GitHub Actions publica el artefacto `curriculum-validation-markdown-reports`. No presenta el reporte como revisión nativa. PR #983 fusionada por squash en `747876a78c049c9acb3c17ad4fe50b756fd410c7`.

### PR6 — estados de verificación (completada, PR #984)

PR #984 fusionada por squash en `9b8d2897779756137a3fbffc9bc46e99faffa170`. Define estados `not_checked`, `cross_checked` y `verified_primary`, evidencia estructurada, compatibilidad con referencias/estados históricos y advertencias para alias legado. `cross_checked` requiere dos fuentes secundarias independientes; IA no asigna `verified_primary`. Sin migraciones ni cambios a IndexedDB v1 o backup JSON v3.

### PR7 — guía de incorporación (completada, PR #985)

PR #985 fusionada por squash en `0a8baf1f5d342df6a272da3862e0e6074982de0d`. Actualiza `docs/MULTILINGUAL_LANGUAGE_ONBOARDING.md` como checklist canónico y deja `docs/AGREGAR_IDIOMA.md` como índice. Cubre catálogo, scaffolding, contenido A1–B2, verificación, audio, pruebas, accesibilidad, offline y publicación. Corrige AGENTS/SKILL para reflejar el runtime real: pt-BR, en e id disponibles; elimina directivas históricas ya supersedidas y documenta la autorización permanente de fusión.

### PR8 — revisión IA opcional (diferida, no bloqueante)

No implementada. La propuesta original es un workflow manual (`workflow_dispatch`) con secreto `GEMINI_API_KEY`, lotes pequeños, reintentos limitados y salida en reportes. La IA no editaría archivos, no haría commits ni asignaría `verified_primary`; tampoco sería requisito de CI/runtime. Se difiere porque requiere un secreto y enviar contenido curricular a un proveedor externo; no es necesaria para publicar ni usar los cursos. No configurar claves ni activar llamadas externas por defecto. Retomar solo si se desea esa revisión opcional y se acepta el tratamiento de datos del proveedor.

## 6. Contratos técnicos que deben preservarse

- Arquitectura multiidioma existente: no reconstruirla.
- `language-manager.js` es la fuente runtime; mantener compatibilidad con consumidores actuales.
- `curriculum-loader.js` carga manifiestos/bloques declarados y conserva adaptadores legacy de indonesio.
- Indonesian legacy usa campos `idn`, `esp`, `ex`, `exEsp`; PT/EN usan `target`, `esp`, `ex`, `exEsp`, `verification`. No migrar el contenido histórico solo para uniformarlo.
- `tools/audio-voices.json` debe permanecer sincronizado con LanguageManager; usar scripts de export/check, no editarlo manualmente como segunda fuente.
- No modificar IndexedDB v1, stores, claves históricas ni backup JSON v3.
- No cambiar Service Worker, inventarios publicados ni rutas offline salvo que una fase posterior lo requiera y esté expresamente dentro del alcance.
- Scripts existentes relevantes: `new-lang`, `validate`, `validate:reports`, `quality:tests`, `quality:audit`, `quality:local` y `typecheck`.

## 7. Trabajo en paralelo con otra IA

Para evitar conflictos y pérdida de contexto:

1. **Primero leer** `AGENTS.md`, `SKILL.md`, `MEMORY.md` y este `docs/WORK_STATE.md`. No pedir al dueño que repita decisiones ya registradas.
2. Antes de trabajar, publicar en la conversación/registro de coordinación: fase, objetivo, archivos que se tocarían, rama/PR y tipo de trabajo (lectura, propuesta o implementación).
3. Mientras PR2 esté abierta, los archivos de su alcance declarados en la sección 4 quedan reservados para esta rama. Otra IA puede hacer revisión de solo lectura o investigar, pero no editar esos archivos ni hacer push a la rama de PR2.
4. No crear ramas/PR paralelas. El dueño autorizó continuar la hoja de ruta con una PR de implementación abierta a la vez y fusionar cuando se cumplan los criterios de CI/revisión.
5. Si el dueño autoriza una tarea paralela documental, mantenerla en archivos no compartidos y declarar explícitamente el alcance; actualizar este estado al terminar.
6. Antes de cada commit, revisar `git status`, rama, base, diff y archivos afectados. No sobrescribir cambios de otra IA ni asumir que un archivo está libre porque no aparece en tu contexto.
7. Cada entrega debe incluir: objetivo, archivos cambiados, pruebas ejecutadas y resultado, riesgos, commit/PR, pendientes y si tocó contratos compartidos.
8. Si hay conflicto entre instrucciones, prevalecen las decisiones explícitas más recientes del dueño; detenerse y preguntar solo si la contradicción no se puede resolver con estos documentos.

### Plantilla breve de traspaso entre IAs

```text
Proyecto/fase:
Estado de PR y último commit:
Objetivo autorizado:
Archivos reservados o modificados:
Archivos que NO deben tocarse:
Pruebas ejecutadas y resultado:
Decisiones confirmadas:
Pendientes/bloqueos:
Siguiente acción segura:
```

## 8. Criterios de cierre de cada fase

Una fase no se considera terminada solo porque el código exista. Debe tener:
- alcance comparado con este plan;
- pruebas específicas y suite relevante ejecutadas;
- CI del último commit verde;
- revisión de diff y de compatibilidad offline;
- confirmación de que IndexedDB v1, backup v3 y disponibilidad no cambiaron, cuando corresponda;
- documentación y MEMORY actualizadas;
- informe al dueño; la autorización permanente vigente permite fusionar cuando CI esté verde y no haya revisiones/comentarios pendientes.

## 9. Registro de cambios de este documento

- 2026-11-28: PR7 (#985) fusionada por squash en `0a8baf1f5d342df6a272da3862e0e6074982de0d`; checklist de incorporación actualizado y AGENTS/SKILL sincronizados con disponibilidad real. PR8 se mantiene diferida y opcional porque requiere secreto y proveedor externo.

- 2026-11-28: PR6 (#984) fusionada por squash en `9b8d2897779756137a3fbffc9bc46e99faffa170`. PR7 inicia guía de incorporación y sincronización de AGENTS/SKILL con la disponibilidad real (pt-BR, en, id); queda registrada la autorización permanente para fusionar PRs de la hoja de ruta con CI verde y sin revisiones/comentarios pendientes.

- 2026-11-28: PR5 (#983) fusionada por squash en `747876a78c049c9acb3c17ad4fe50b756fd410c7`; reportes Markdown por idioma y artefacto CI. PR6 formaliza estados/evidencia sin migrar currículos ni cambiar IndexedDB v1 o backup JSON v3.

- 2026-11-28: PR4 (#982) fusionada por squash en `07b5b375bedaf651677b34195024419341f2cab2`; reglas lingüísticas aisladas y advertencias no bloqueantes. PR5 inicia reportes Markdown por idioma y artefactos CI.

- 2026-11-28: creación de la hoja de ruta central y consolidación del plan PR1–PR9.
- 2026-11-28: PR1 (#977) y PR2 (#978) fusionadas; PR3 reasignada a ChatGPT en `feat/common-curriculum-validator-20261128` por autorización explícita del dueño. Actualizar esta sección al cambiar fases, responsables, archivos reservados o decisiones del dueño.

- 2026-11-28: PR3 (#979) fusionada en `814ad5a`; PR offline inglés (#980) fusionada en `86c5bda`; inicia PR9 para estandarizar la generación curricular.


## Corrección puntual inglés B1 — 2026-11-28
- PR [#987](https://github.com/luisequeira612-commits/bahasa-studio/pull/987) fusionada por squash en `main`; merge commit `96f93ce53500fe113d3ffcb14ad6c6bf482fd502`.
- Se corrigieron 64 prompts afirmativos de traducción en B1 U37–U52 y se añadió una regresión que inspecciona los 52 bloques y sus ejercicios directos/de lección, incluyendo las variantes `»?` y `».?`.
- CI del HEAD `ff6987aba95066a8a3eeb397ae77a6c909eb2748`: TypeScript, regresión (108/108 pasos) y calidad offline en success. Un timeout E2E SRS intermitente de la primera ejecución no se reprodujo en la repetición.
- La antigua PR #937 se cerró como sustituida por #987. Sin cambios de disponibilidad, Service Worker, audio, vocabulario, traducciones, IndexedDB v1, backup JSON v3 ni dependencias.


## Cobertura CI de inglés B1 — 2026-11-28
- La prueba `tests/en-us-b1-curriculum.test.cjs` añadida en PR #987 no estaba incluida en `quality:tests`; tampoco tenía un paso independiente en `regression.yml`.
- Se incorpora al comando `quality:tests`, que ya ejecuta el workflow de regresión. Esto hace que la comprobación de los 52 bloques B1 y los prompts de traducción se ejecuten en CI futuro; no cambia el currículo ni el runtime.
- Validación completada en el HEAD `b3931323b76b67234f8234169a4b647e24e617ac`: Regression tests #46189470206, JavaScript type checks #46189470216 y Offline quality reports success; después PR #989 se fusionó por squash (`1e87fea2a7fdbd6bce3d5ca1ac62296ffaa1c16f`).


## 2026-11-28 — CI de regresión inglesa y archivo del gate histórico
- PR [#989](https://github.com/luisequeira612-commits/bahasa-studio/pull/989) fusionada por squash; merge commit `1e87fea2a7fdbd6bce3d5ca1ac62296ffaa1c16f`.
- La prueba `tests/en-us-b1-curriculum.test.cjs` añadida en #987 no estaba en `quality:tests`. #989 la incorpora; en el HEAD `b3931323b76b67234f8234169a4b647e24e617ac` pasaron Regression tests #46189470206, JavaScript type checks #46189470216 y Offline quality reports.
- `docs/ENGLISH-PENDING-REVIEW.md` contenía un gate obsoleto que afirmaba que el inglés no estaba integrado/desplegado. Se archiva como registro histórico y se aclara que Inglés A1–B2 ya está disponible en `main`, con offline cubierto por #980 y la regresión B1 por #989.
- Sin cambios a currículo, runtime, disponibilidad, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias en #989; la PR documental solo aclara el estado histórico.


## 2026-11-28 — Reconciliación de PR antiguas y recuperación de revisión inglesa

- PR #989 y #990 están fusionadas. Inglés A1–B2 está integrado y disponible; PR #980 cubre instalación limpia offline y #989 incluye la regresión de puntuación B1 en CI.
- PR #893/#894/#895/#899 son ramas antiguas apiladas de autoría A1. El contenido U13–U32 existe en `main`, pero los archivos de rama no son idénticos a los actuales; no fusionar ni copiar encima. La versión actual de `main` es la fuente de verdad. Cierre como supersedidas tras revisar sus diferencias.
- PR #882 contiene versiones antiguas de ejemplos PT-BR B2 U28–U30, sustituidas por el contenido más completo de `main`; PR #883 y #885 contienen unidades de diversidad ya idénticas a `main` y documentación/tests antiguos. Cierre como supersedidas; no fusionar.
- PR #739/#637/#598 son instantáneas documentales antiguas de `MEMORY.md` sobre selector/audio. No fusionar porque sus snapshots divergen del estado actual; cerrar tras registrar su supersesión.
- PR #938/#939 se reemplazan por una rama limpia basada en `main`: auditoría estructural específica de inglés + cola editorial humana A1/A2/B1. Auditoría no certifica naturalidad ni MCER; cola con 4.922 elementos queda pending/not_reviewed/unassessed y no modifica verificación. Sin proveedor externo.


## 2026-11-28 — Evitar doble ejecución del E2E Phase 5B

- CI: se retiró `tests/learning-screen-phase-5b.e2e.test.cjs` de `quality:tests` porque ya se ejecuta como paso dedicado en `regression.yml`. La duplicación provocaba que el mismo E2E pasara en la suite general y fallara en la segunda ejecución por estado SRS compartido; se conserva una única ejecución dedicada, sin perder cobertura.


## 2026-11-28 — Inicio de preparación de italiano (it)

- PR #625 quedó cerrada como supersedida y no fusionada. Auditoría registrada: los 44 IDs de la rama ya están cubiertos por MP3/Opus en `main`, con índices/manifiestos/hashes actuales; la rama antigua usa una arquitectura de caché incompatible y se conserva solo como referencia.
- PR #991 está integrada; no quedan PR abiertas en GitHub al iniciar esta fase. La secuencia aprobada sitúa italiano después de portugués brasileño e inglés.
- Rama activa: `feat/italian-curriculum-scaffold-20261128`, basada en `main` `62225700228d733fedf84888219c0147c8c6901b`. Se crean los ocho archivos vacíos A1–B2 mediante el mismo contrato del generador `new-lang`; cada manifiesto declara `draft:true`, cero unidades y cero unidades publicadas.
- No se modifican `language-manager.js`, disponibilidad, README, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias. Italiano permanece `available:false` y sin rutas curriculares.
- Esta PR es solo scaffold técnico. Próximo trabajo curricular: diseñar A1 italiano desde español, determinar la cantidad/alcance de unidades con fuentes, y producir lotes pequeños con 5–6 lecciones explícitas reales por unidad. No afirmar revisión nativa ni certificación MCER.


## Limpieza de audio MP3-only — PR #993 (28 nov 2026)
- PR #993 se fusionó sobre el main que contiene el scaffold italiano, con merge commit `7c2d1193a83f9c5cf8b00fe63ffe2167d25c58e3`.
- Retira exactamente 2.268 archivos `.opus` de `audio/id/` (10.950.730 bytes) y deja scripts, batch y pruebas en MP3-only. Regression y JavaScript type checks del head final pasaron.
- Preserva 5.032 MP3, manifiestos, índices, metadata/SHA-256, Service Worker, IndexedDB v1, backup JSON v3, cursos y dependencias. La procedencia/licencia de Piper indonesio permanece separada.

## 2026-11-28 — Italiano A1 U1–U3 en implementación
- PR #993 ya no bloquea. Se crea la rama `feat/italian-a1-u1-u3-20261128` desde main `7c2d1193a83f9c5cf8b00fe63ffe2167d25c58e3`.
- Alcance de este lote: `languages/it/curriculum/a1/index.js`, `languages/it/curriculum/a1/units-01-03.js`, `tests/italian-a1-u1-u3.test.cjs`, `package.json`, `MEMORY.md` y este estado.
- A1 italiano queda planificado en 24 unidades; U1–U3 implementan cinco lecciones explícitas cada una, 14–22 ejercicios por unidad y cuatro tipos de práctica. 36 entradas léxicas nuevas permanecen `not_checked`.
- No se toca `language-manager.js`, disponibilidad, README, Service Worker, audio, IndexedDB v1 ni backup JSON v3. Italiano sigue `available:false`.
- Siguiente acción segura: ejecutar `npm run validate`, la regresión específica y `npm run quality:tests`/typecheck mediante CI; corregir cualquier fallo antes de abrir/fusionar la PR.


## 2026-11-28 — Italiano A1 U4–U6 en implementación

- Rama activa: `feat/italian-a1-u4-u6-20261128`, creada desde el merge commit de PR #994 `7fa3ff3bd5b73a12d05beabf1565d1a7db947138`.
- Añade el bloque `languages/it/curriculum/a1/units-04-06.js`: U4 países, nacionalidades, idiomas y profesiones; U5 artículos definidos/indefinidos y género/número; U6 vivienda, habitaciones y objetos cotidianos.
- Cada unidad se diseña con cinco lecciones explícitas, 12 entradas léxicas y 15 ejercicios de unidad; se conservan cuatro tipos (`mc`, `order`, `translate_es_target`, `fill`). Vocabulario `not_checked`; las lecciones recuperan vocabulario previo solo cuando lo ejercitan activamente.
- El manifiesto A1 registra U1–U6 en dos bloques (`01-03`, `04-06`) y mantiene `draft:true`. Italiano sigue `available:false`.
- Se añade `tests/italian-a1-u1-u6.test.cjs` a `quality:tests` para verificar U1–U6 en conjunto, IDs globalmente únicos, cinco lecciones, progresión, repaso activo, 14–22 ejercicios y cuatro tipos.
- Sin cambios previstos a `language-manager.js`, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias. Validar regresión, TypeScript y calidad offline antes de fusionar.


## 2026-11-28 — Italiano A1 U7–U9 en implementación

- Rama activa: `feat/italian-a1-u7-u9-20261128`, creada desde el merge commit de PR #995 `995d45280347377096a4b5d30e464fe852b7bbea`.
- Nuevo bloque `languages/it/curriculum/a1/units-07-09.js`: U7 hora y fechas; U8 comida y bebidas; U9 cafetería, precios y peticiones corteses.
- Cada unidad contiene cinco lecciones explícitas, 12 entradas léxicas `not_checked` y 15 ejercicios de unidad. Incluye los cuatro tipos de práctica y repasos previos con recuperación activa.
- Manifiesto A1 ampliado a U1–U9 mediante tres bloques; `draft:true` y `available:false` se conservan.
- Regresión integrada renombrada a `tests/italian-a1-u1-u9.test.cjs` e incluida en `quality:tests`.
- Sin cambios a `language-manager.js`, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias. Ejecutar regresión, TypeScript y calidad offline en CI antes de fusionar.


## 2026-11-28 — Italiano A1 U10–U12 en implementación

- PR #996 fusionada por squash: `f78d5f44789ffdc6354750449a0b0016d7102a38`; regresión 112/112, calidad offline 10/10 y TypeScript success, sin revisiones pendientes.
- Nueva rama: `feat/italian-a1-u10-u12-20261128`, basada en ese merge commit.
- Bloque `languages/it/curriculum/a1/units-10-12.js`: U10 compras y pagos; U11 lugares de la ciudad; U12 transporte y direcciones.
- Cada unidad contiene cinco lecciones explícitas, 12 entradas léxicas `not_checked` y 15 ejercicios. Cuatro tipos de práctica; revisión previa debe recuperarse activamente.
- Manifiesto se amplía a U1–U12 en cuatro bloques; `draft:true` e italiano `available:false` siguen intactos.
- Regresión unificada renombrada a `tests/italian-a1-u1-u12.test.cjs` e incluida en `quality:tests`.
- Sin cambios a `language-manager.js`, disponibilidad runtime, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias. Validar CI antes de fusionar.


## 2026-11-28 — Italiano A1 U13–U15 en implementación

- PR #997 fusionada por squash en `948a2c588484987cbd016cc8db3192e4f4c9c93a`; regresión 112/112, calidad offline 10/10 y TypeScript 8/8. La repetición del gate post-merge también pasó 112/112, confirmando que el timeout E2E SRS inicial fue transitorio.
- Nueva rama: `feat/italian-a1-u13-u15-20261128`, basada en el merge commit #997.
- Bloque `languages/it/curriculum/a1/units-13-15.js`: U13 trabajo y jornada; U14 estudios y aprendizaje (potere/dovere/volere); U15 aficiones, deporte y frecuencia.
- Cada unidad contiene cinco lecciones explícitas, 12 entradas léxicas `not_checked` y 15 ejercicios. Cuatro tipos de práctica y recuperación activa.
- Manifiesto se amplía a U1–U15 en cinco bloques; `draft:true` e italiano `available:false` siguen intactos.
- Regresión unificada renombrada a `tests/italian-a1-u1-u15.test.cjs` e incluida en `quality:tests`.
- Sin cambios a `language-manager.js`, disponibilidad runtime, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias. Validar CI antes de fusionar.


## 2026-11-28 — Italiano A1 U16–U18 en implementación

- PR #998 se fusionó por squash en `main`: `3e6a240a04e99a4b2d72dad0357f4d088d3c118e`; regresión, TypeScript y calidad offline pasaron en el head `9f0845f984b5f600aad76d1260471384e04496fc`; sin reviews ni hilos pendientes.
- Rama activa: `feat/italian-a1-u16-u18-20261128`, creada desde `main` después de #998.
- Nuevo bloque `languages/it/curriculum/a1/units-16-18.js`: U16 tiempo atmosférico y estaciones; U17 prendas y verbos indossare/mettere; U18 síntomas, atención básica e introducción acotada al passato prossimo con avere.
- Cada unidad incluye 12 entradas `not_checked`, cinco lecciones explícitas y 15 ejercicios de unidad; cuatro tipos de práctica y recuperación activa. Manifiesto A1 ampliado a U1–U18 en seis bloques, `draft:true` y `available:false` preservados.
- Regresión unificada renombrada a `tests/italian-a1-u1-u18.test.cjs` e incluida en `quality:tests`.
- PR [#999](https://github.com/luisequeira612-commits/bahasa-studio/pull/999) abierta. Tras corregir el orden de vocabulario de U18, el head `7eaddfb99b2aa293ba6e3503e873d61d3b052c46` tiene TypeScript success; regresión está en instalación de Chromium y calidad offline en cierre de job. No fusionar hasta que todos los gates del último head estén verdes. Sin cambios a `language-manager.js`, disponibilidad runtime, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.

## 2026-11-28 — Italiano A1 U19–U21 fusionadas; U22–U24 en implementación
- PR #1000 (U19–U21) fusionada por squash en `main`: `6d2ec8b1ad440087fdc528a1488a7d57a1920eea`. Regression E2E (112/112 steps), TypeScript y reportes de calidad offline completados en success; sin reviews ni hilos pendientes.
- U19 viajes y alojamiento; U20 indicaciones e imperativo informal; U21 invitaciones, disponibilidad y citas. Cada unidad contiene 12 entradas léxicas `not_checked`, cinco lecciones explícitas y 15 ejercicios de unidad.
- Nueva rama `feat/italian-a1-u22-u24-20261128`, creada desde el merge commit anterior.
- U22 servicios y gestiones; U23 mensajes y comunicación; U24 comunicación cotidiana integrada y cierre didáctico A1. Cada unidad incluye 12 entradas `not_checked`, cinco lecciones explícitas y 15 ejercicios.
- Manifiesto A1 se amplía a 24 unidades publicadas en ocho bloques; italiano conserva `available:false` y `draft:true`. Se añade regresión específica U22–U24 a `quality:tests`.
- No cambiar runtime, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias. La revisión lingüística humana y la verificación de vocabulario siguen pendientes; no afirmar certificación CILS/MCER.


## 2026-11-28 — Italiano A2 U1–U3 en implementación
- PR de implementación única en curso desde main: feat/italian-a2-u1-u3-20261128.
- Alcance: languages/it/curriculum/a2/units-01-03.js, manifiesto A2, tests/italian-a2-u1-u3.test.cjs, package.json, MEMORY.md y este archivo.
- U1 rutinas/frecuencia; U2 tareas domésticas/espacios; U3 barrio/servicios. Cada unidad contiene cinco lecciones, 12 vocablos not_checked y 15 ejercicios en cuatro tipos de práctica. Se comprueba la secuencia de introducción y repaso.
- Manifiesto A2: 24 unidades previstas, U1–U3 en el bloque 01-03, draft:true; italiano permanece available:false.
- Próximo paso: crear PR, ejecutar regresión específica, quality:tests, TypeScript y reportes de calidad offline; corregir fallos antes de fusionar.
- No tocar runtime, Service Worker, audio, IndexedDB v1, backup JSON v3 ni añadir dependencias.


## 2026-11-29 — Italiano A2 U4–U6 en implementación
- Rama `feat/italian-a2-u4-u6-20261129`, creada desde `main` después de fusionar PR #1002.
- U4 compras y cantidades; U5 ropa y preferencias; U6 salud y citas.
- Cada unidad incorpora 12 entradas léxicas `not_checked`, cinco lecciones explícitas y 15 ejercicios; las cuatro modalidades de práctica se mantienen. Los repasos de U1–U3 deben ser previos y recuperarse activamente.
- El manifiesto A2 amplía el borrador a U1–U6 en los bloques `01-03` y `04-06`; `draft:true` e italiano `available:false` no cambian.
- Se añade `tests/italian-a2-u4-u6.test.cjs` a `quality:tests`. CI pendiente.
- Sin cambios a runtime, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.


## 2026-11-29 — Italiano A2 U7–U9 en implementación
- Rama activa: `feat/italian-a2-u7-u9-20261129`, basada en el merge commit de #1003 `92e0b52d6d86ea34482c98940f072dc7d83b7da4`.
- Alcance: `languages/it/curriculum/a2/units-07-09.js`, `languages/it/curriculum/a2/index.js`, `tests/italian-a2-u7-u9.test.cjs`, `package.json`, `MEMORY.md` y este documento.
- U7 transporte público y conexiones; U8 servicios y condiciones de alojamiento; U9 problemas, reclamaciones y solicitudes de ayuda.
- Cada unidad contiene 12 entradas léxicas nuevas `not_checked`, cinco lecciones explícitas y 15 ejercicios. Se practican MC, traducción, completar y ordenar; se verifican introducción secuencial, ausencia de duplicados en A2 previo y recuperación activa.
- Manifiesto A2: U1–U9 distribuidas en tres bloques; `draft:true`; italiano permanece `available:false`.
- Pendiente: revisar el diff, ejecutar regresión específica, `quality:tests`, TypeScript y reportes offline mediante CI. No fusionar hasta CI verde y ausencia de revisiones/hilos pendientes; la autorización permanente del dueño permite fusionar cuando se cumplan esos gates.
- Sin cambios a runtime, `language-manager.js`, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.


## 2026-11-29 — Italiano A2 U10–U12 en implementación
- Rama activa: `feat/italian-a2-u10-u12-20261129`, basada en el merge commit de #1004 `b50151fe0fbeb742e9f58c28e2fdcf6f9a4d0550`.
- Alcance: `languages/it/curriculum/a2/units-10-12.js`, manifiesto A2, `tests/italian-a2-u10-u12.test.cjs`, `package.json`, `MEMORY.md` y este documento.
- U10 comer fuera y elegir un menú; U11 actividades culturales recientes; U12 excursiones y visitas culturales.
- Cada unidad contiene 12 entradas léxicas nuevas `not_checked`, cinco lecciones explícitas y 15 ejercicios. Se usan MC, traducción, completar y ordenar; se verifican introducción secuencial, ausencia de duplicados frente a A2 U1–U9 y recuperación activa.
- Manifiesto A2: U1–U12 en cuatro bloques; `draft:true`; italiano permanece `available:false`.
- Validación final del HEAD `3e64903467704b4642b4488d5d14877828a2ec69`: Regression #46217388414, TypeScript #46217388456 y Offline quality reports job 141204464043 success; PR #1005 fusionada como `2968ba57147ddc16cf03fad119a694444fde3af1`.
- Sin cambios a runtime, `language-manager.js`, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.


### Corrección detectada por CI
- El primer `quality:tests` señaló que U11 introducía el vocabulario v05 antes de v04. Se corrigió la secuencia de las lecciones 2–3 (ahora U11 L2 introduce v03–v04 y L3 v05–v06), manteniendo objetivos y recuperación previa.
- Commit correctivo inicial: `8294b3b51968a56a49f7c5d62134f7d354b43fa7`. El HEAD final `3e64903467704b4642b4488d5d14877828a2ec69` pasó la suite completa (112 pasos, sin fallos) y quedó integrado en main mediante PR #1005.


## 2026-11-29 — Italiano A2 U13–U15 en implementación
- Rama activa: `feat/italian-a2-u13-u15-20261129`, basada en el merge commit de #1005 `2968ba57147ddc16cf03fad119a694444fde3af1`.
- Alcance: `languages/it/curriculum/a2/units-13-15.js`, manifiesto A2, `tests/italian-a2-u13-u15.test.cjs`, `package.json`, `MEMORY.md` y este documento.
- U13 recuerdos de infancia; U14 descripciones físicas y de carácter en pasado; U15 narración de anécdotas y contraste imperfetto/passato prossimo.
- Cada unidad contiene 12 entradas léxicas nuevas `not_checked`, cinco lecciones explícitas y 15 ejercicios. Se comprueban introducción secuencial, ausencia de duplicados frente a A2 U1–U12, recuperación activa, ejercicios fill con contexto y tokens de orden mezclados.
- Manifiesto A2: U1–U15 en cinco bloques; `draft:true`; italiano permanece `available:false`.
- Validación final del HEAD `f5bf4f256ccc2601a0934ac33e979fcb021d426f`: Regression #46218062163, TypeScript #46218062140 y Offline quality reports job 141206519311 success; PR #1006 fusionada como `57fc6480fb2f70e7584883a7a5ae198b1a08b70b`.
- Sin cambios a runtime, `language-manager.js`, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.


### Corrección detectada por CI
- La primera ejecución de #1006 falló en la comprobación de sintaxis: los tres objetos `trap` tenían una comilla incorrecta antes de la propiedad `detail`. La prueba específica también falló al intentar cargar el archivo.
- Se corrigieron U13, U14 y U15 en commit `4984e792aec35ad811689ec0f8ab5b4245aab27d`; el HEAD final `f5bf4f256ccc2601a0934ac33e979fcb021d426f` pasó CI completo (112 pasos, sin fallos) y quedó integrado mediante PR #1006.


## 2026-11-29 — Italiano A2 U16–U18 en implementación
- Rama activa: `feat/italian-a2-u16-u18-20261129`, basada en el merge commit de #1006 `57fc6480fb2f70e7584883a7a5ae198b1a08b70b`.
- Alcance: `languages/it/curriculum/a2/units-16-18.js`, manifiesto A2, `tests/italian-a2-u16-u18.test.cjs`, `package.json`, `MEMORY.md` y este documento.
- U16 proyectos y responsabilidades; U17 ocio, actividades y grupos; U18 invitaciones, disculpas y cambios de planes.
- Cada unidad contiene 12 entradas léxicas nuevas `not_checked`, cinco lecciones explícitas y 15 ejercicios. Se comprueban introducción secuencial, ausencia de duplicados frente a A2 U1–U15, recuperación activa, ejercicios fill con contexto y tokens de orden mezclados.
- Manifiesto A2: U1–U18 en seis bloques; `draft:true`; italiano permanece `available:false`.
- Validación final del HEAD `f48ac47580c23cb9580bdfc1670b2daa3889d84d`: Regression #46218656431, TypeScript #46218656442 y Offline quality reports job 141208318947 success; PR #1007 fusionada como `992e4ad6037cf94f6cdf5fdc2dc3521721ea3967`.
- Sin cambios a runtime, `language-manager.js`, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.


### Corrección detectada por CI
- La primera ejecución de #1007 falló en la comprobación de sintaxis: los tres objetos `trap` tenían una comilla incorrecta antes de la propiedad `detail`. La prueba específica también falló al cargar el archivo.
- Se corrigieron U16, U17 y U18 en commit `dc1a55723a8bd184a17db2f4bcde49282da547f7`; el HEAD final `f48ac47580c23cb9580bdfc1670b2daa3889d84d` pasó CI completo (112 pasos, sin fallos) y quedó integrado mediante PR #1007.


## 2026-11-29 — Italiano A2 U19–U21 en implementación
- Rama activa: `feat/italian-a2-u19-u21-20261129`, basada en el merge commit de #1007 `992e4ad6037cf94f6cdf5fdc2dc3521721ea3967`.
- Alcance: `languages/it/curriculum/a2/units-19-21.js`, manifiesto A2, `tests/italian-a2-u19-u21.test.cjs`, `package.json`, `MEMORY.md` y este documento.
- U19 avisos e instrucciones; U20 normas y trámites; U21 mensajes y llamadas.
- Cada unidad contiene 12 entradas léxicas nuevas `not_checked`, cinco lecciones explícitas y 15 ejercicios. Se comprueban introducción secuencial, ausencia de duplicados frente a A2 U1–U18, recuperación activa, ejercicios fill con contexto y tokens de orden mezclados.
- Manifiesto A2: U1–U21 en siete bloques; `draft:true`; italiano permanece `available:false`.
- Validación final del HEAD `3c0839af2d1754b5939453c3a1111bbe367d01d5`: Regression #46219163832, TypeScript #46219163860 y Offline quality reports job 141209835295 success; PR #1008 fusionada como `575f872c6b3ac60e0a724b67405538f855699341`.
- Sin cambios a runtime, `language-manager.js`, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.


## 2026-11-29 — Italiano A2 U22–U24 en implementación
- Rama activa: `feat/italian-a2-u22-u24-20261129`, basada en el merge commit de #1008 `575f872c6b3ac60e0a724b67405538f855699341`.
- Alcance: `languages/it/curriculum/a2/units-22-24.js`, manifiesto A2, `tests/italian-a2-u22-u24.test.cjs`, `package.json`, `MEMORY.md` y este documento.
- U22 opiniones y explicaciones; U23 experiencias y posibilidades; U24 proyecto integrado y repaso A2.
- Cada unidad contiene 12 entradas léxicas nuevas `not_checked`, cinco lecciones explícitas y 15 ejercicios. Se comprueban introducción secuencial, ausencia de duplicados frente a A2 U1–U21, recuperación activa, ejercicios fill con contexto y tokens de orden mezclados.
- Manifiesto A2: U1–U24 en ocho bloques; `draft:true`; italiano permanece `available:false`.
- Validación final del HEAD `649389348624fbc81b4001d6f7643707865ad3b0`: Regression #46219646824, TypeScript #46219646832 y Offline quality reports job 141212002015 success; PR #1009 fusionada como `adcbfc6f4fb61991f2925fb648f300593432f801`.
- Sin cambios a runtime, `language-manager.js`, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.

## 2026-11-29 — Italiano A2 completo en main
- PR #1009 integró el último bloque U22–U24. Manifiesto A2: U1–U24 en ocho bloques; `draft:true`; italiano permanece `available:false`.
- Inventario: 24 unidades, 120 lecciones explícitas, 288 entradas léxicas `not_checked` y 360 ejercicios. Cada unidad tiene cinco lecciones, 12 entradas léxicas y 15 ejercicios.
- Las ocho pruebas de bloque (U1–U3 hasta U22–U24) pasaron juntas en `quality:tests` del HEAD final, verificando introducción secuencial, ausencia de duplicados entre bloques, recuperación activa, contexto en ejercicios fill y ejercicios order mezclados.
- CI final: Regression #46219646824 success (job 141212000828, 112 pasos); TypeScript #46219646832 success; Offline quality reports job 141212002015 success. Un timeout transitorio de una prueba SRS E2E se resolvió al reejecutar el job; no fue un fallo del currículo italiano.
- Sin cambios a runtime, `language-manager.js`, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias. Próximo gate antes de activar italiano: revisión lingüística humana de vocabulario, explicaciones y ejercicios.


## 2026-11-29 — Francés A1 U1–U3 en implementación
- Italiano A1 U1–U24 y A2 U1–U24 ya están integrados en `main`; #1010 cerró la documentación del bloque italiano.
- Se inicia el siguiente idioma aprobado: francés (`fr`). Rama activa: `feat/french-a1-u1-u3-20261129`, basada en main después de #1010 (`fdfde7a46f584a861b5e927eceb159f64478dd67`).
- Alcance: `languages/fr/curriculum/a1/index.js`, `languages/fr/curriculum/a1/units-01-03.js`, `tests/french-a1-u1-u3.test.cjs`, `package.json` y las actualizaciones de estado correspondientes.
- A1 francés queda planificado en 24 unidades. U1–U3 tienen cinco lecciones explícitas, 12 entradas léxicas nuevas y 15 ejercicios por unidad, con MC, traducción, completar y ordenar. Los repasos se exigen como recuperación activa.
- El manifiesto A1 registra U1–U3 en el bloque `01-03` y conserva `draft:true`; francés sigue `available:false`. Las entradas nuevas permanecen `not_checked`.
- No tocar `language-manager.js`, disponibilidad runtime, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.
- Próximo paso: abrir PR de este único lote, ejecutar regresión, `quality:tests`, TypeScript y reportes offline; corregir cualquier fallo antes de fusionar. No avanzar a U4–U6 hasta cerrar este lote.


## 2026-11-29 — Francés A1 U1–U12 integrado; U13–U15 en PR #1017
- PR #1011 (U1–U3), #1013 (U4–U6), #1015 (U7–U9) y #1016 (U10–U12) están fusionadas en `main`. Merge commits recientes: #1013 `bfe72e4`, #1015 `25f1018`, #1016 `ffa90a2d1b703a2327ad8b0306174f2dc1eca999`.
- El borrador francés A1 integrado enumera U1–U12 en cuatro bloques; 12 unidades, 60 lecciones explícitas, 144 entradas léxicas `not_checked` y 180 ejercicios de unidad. Cada unidad tiene cinco lecciones, 12 entradas y 15 ejercicios.
- PR [#1017](https://github.com/luisequeira612-commits/bahasa-studio/pull/1017), rama `feat/french-a1-u13-u15-20261129`, añade U13 escuela y aprendizaje, U14 comidas y alimentos, U15 casa y habitaciones. 15 lecciones, 36 entradas nuevas y 45 ejercicios; manifiesto amplía `publishedUnits` a U1–U15 y registra el bloque `13-15`.
- Las pruebas específicas verifican cinco lecciones, introducción secuencial, recuperación activa, 12 vocablos, 15 ejercicios y cuatro tipos. Todo el vocabulario continúa `verification.status:'not_checked'`; manifiesto `draft:true`; francés `available:false`.
- No modificar runtime, gestor de idiomas, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias. No declarar revisión nativa, certificación DELF/MCER ni activar el idioma.
- CI de #1017 pendiente de aparecer/terminar al último chequeo. No fusionar hasta regresión completa, TypeScript y reportes offline en verde, sin revisiones/hilos pendientes.


## 2026-11-29 — Francés A1: PR #1017 integrada; siguiente lote U16–U18
- PR #1017 (U13 escuela/aprendizaje, U14 comidas/alimentos, U15 casa/habitaciones) quedó fusionada por squash en `main`, merge commit `5c3817d87f9ae23d1c4d68e002a5d4fb2de58d6d`.
- CI final del head `66c91f621226c0771da908bdf46821b0aaf6beba`: Regression run #46228949617 success (job de pruebas completo y Offline quality reports); JavaScript type checks run #46228950308 success.
- Estado integrado francés A1: U1–U15; 75 lecciones explícitas, 180 entradas léxicas `not_checked`, 225 ejercicios. Manifiesto `draft:true`; idioma no disponible.
- Rama actual del siguiente lote: `feat/french-a1-u16-u18-20261129-main`, basada en el merge commit #1017. U16 cuerpo/sensaciones, U17 aficiones/tiempo libre, U18 viajes/transporte. Añade archivo de bloque, manifiesto U1–U18, prueba estructural y registro en `quality:tests`.
- Antes de PR: revisar prompts fill, sintaxis y coherencia de ejercicios; luego regresión, TypeScript e informes offline. No fusionar sin checks verdes.
- Restricciones: solo currículo francés A1, no runtime/audio/SW/DB/backup/dependencias; vocabulario sigue `not_checked`, `draft:true`, `available:false`.


## 2026-11-29 — Francés A1 U16–U18 fusionado; siguiente lote U19–U21
- PR #1018 fusionada por squash en `main`; merge commit `f2488f9a7892b57ff8ae4cb3131d3cb138f6bf79`; HEAD validado `9754b35838bf63cad3e7dd92d965c9df3d8c5f93`.
- CI final: regresión #46229939162 success; TypeScript #46229939143 success; Offline quality reports success dentro de la regresión. Sin reviews ni hilos pendientes.
- Estado francés A1 integrado: U1–U18; 90 lecciones, 216 entradas `not_checked`, 270 ejercicios. `draft:true`; `available:false`.
- Nueva rama `feat/french-a1-u19-u21-20261129-main`, creada desde el merge commit #1018. U19 rutina diaria; U20 tiempo y estaciones; U21 ciudad y direcciones. Incluye bloque curricular, manifiesto U1–U21, prueba estructural y registro `quality:tests`.
- Revisar que cada ejercicio corresponda al vocabulario objetivo y que los repasos sean posteriores a la introducción; después abrir PR y exigir regresión, TypeScript y calidad offline en verde antes de fusionar.
- Guardrails: no modificar runtime, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias; no activar francés ni marcar contenido revisado.


## 2026-11-29 — Francés A1 U19–U21 fusionado; bloque final U22–U24
- PR #1019 fusionada por squash en `main`; merge commit `4d0b2b824c414ec0771cbc4e1ad2370c8d97bcc7`, verificado como HEAD.
- CI pre-merge del HEAD `a30091a902ad24c09b954f49fdc86b0c74179b44`: Regression #46230906916 success; TypeScript #46230906920 success; Offline quality reports job 141246245911 success. La fase 5B, E2E real y pruebas de assessment terminaron success. PR sin reviews, hilos ni comentarios pendientes.
- Se estabilizó `tests/learning-screen-phase-5b.e2e.test.cjs`: el test ahora espera la finalización del primer `App.updateSrsView` iniciado por la navegación antes de inyectar la recomendación SRS. La regresión original fallaba por una carrera de sincronización, no por el currículo. No se cambió runtime ni motor SRS.
- Francés A1 U1–U21 integrado: 21 unidades, 105 lecciones, 252 vocablos `not_checked`, 315 ejercicios. U19 rutina diaria; U20 tiempo y estaciones; U21 ciudad y direcciones. Cinco lecciones, 12 vocablos y 15 ejercicios por unidad.
- Manifiesto `draft:true`; francés `available:false`. Sin revisión nativa/certificación DELF/MCER. No tocar runtime, gestor de idiomas, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.
- Próximo trabajo: crear U22–U24 en rama nueva desde `main`; completar 24/24 unidades sin activar francés. Verificar correspondencia pedagógica, secuencia de repaso, CI completo y despliegue post-merge antes de declarar el cierre.
- CI post-merge para `4d0b2b824c414ec0771cbc4e1ad2370c8d97bcc7`: Regression #46231130446 estaba en cola; TypeScript #46231130473 y Pages #46231130035 en curso al último chequeo.


## 2026-11-29 — Francés A1: bloque final U22–U24 preparado
- Rama `feat/french-a1-u22-u24-20261129-main`, basada en `main` tras #1019.
- U22 salud y consultas; U23 celebraciones e invitaciones; U24 semana y próximos planes. Cada unidad: 12 vocablos, cinco lecciones explícitas y 15 ejercicios en cuatro modalidades.
- Añadidos `languages/fr/curriculum/a1/units-22-24.js` y `tests/french-a1-u22-u24.test.cjs`; manifiesto ampliado a U1–U24; test registrado en `quality:tests`; pruebas anteriores de manifiesto extendidas hasta U24.
- Validación local estructural del bloque: sin duplicados exactos de vocabulario frente a U1–U21, sin repaso prematuro, repasos activos, prompts fill con hueco y ejercicios order asociados a sus términos. Los ejercicios de orden mezclan tokens y conservan todos los tokens de la frase.
- Guardrails: francés sigue `available:false`; manifiesto `draft:true`; vocabulario `not_checked`; no afirmar revisión nativa/DELF/MCER. No modificar runtime, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.
- Siguiente paso: revisión final del diff, abrir PR y exigir regresión completa, TypeScript y calidad offline en verde antes de fusionar. Tras integrar, francés A1 quedará estructuralmente completo U1–U24 (120 lecciones, 288 entradas y 360 ejercicios), aún en borrador.


## 2026-11-29 — Francés A1 U1–U24 integrado; siguiente fase: planificar A2
- PR #1020 fusionada por squash en `main`; merge commit `7fdc9b2b9f523ab69c22686276ef34bee4f41ac8`, verificado como HEAD.
- CI pre-merge del HEAD `95f0be598a4596d2803e4cfd50556a2983b5d9b1`: Regression #46231598775 success; TypeScript #46231598808 success; Offline quality reports job 141248391679 success. Fase 5B, E2E real y assessment pasaron.
- Francés A1 completo estructuralmente: U1–U24, 120 lecciones, 288 entradas `not_checked` y 360 ejercicios. Cinco lecciones, 12 vocablos y 15 ejercicios por unidad.
- U22 salud/consultas; U23 celebraciones/invitaciones; U24 semana/próximos planes. Manifiesto `draft:true`; francés `available:false`. No declarar revisión nativa ni certificación DELF/MCER.
- El bloque final comprobó ausencia de duplicados exactos de vocabulario frente a U1–U21, secuencia de introducción y repaso activo, prompts fill con hueco y ejercicios order asociados a sus términos.
- No tocar runtime, gestor de idiomas, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.
- Próximo paso: diseñar el plan A2 de francés (alcance, número de unidades, objetivos gramaticales y léxicos, progresión y revisión) antes de crear código. Mantener `available:false`.
- CI post-merge del commit `7fdc9b2b9f523ab69c22686276ef34bee4f41ac8`: Regression #46231815845 success, TypeScript #46231815872 success y Pages #46231815650 success (build y deploy). PR #1020 integrada y despliegue verificado.


## 2026-11-29 — Francés A2: primer bloque U1–U3 integrado
- Rama `feat/french-a2-u01-u03-20261129-main` desde main tras #1020.
- Creados `languages/fr/curriculum/a2/index.js`, `units-01-03.js` y `tests/french-a2-u1-u3.test.cjs`; test registrado en `quality:tests`.
- Manifiesto A2 declara 40 unidades, bloque U1–U3 presente y `draft:true`; no se activa el idioma ni se modifica el manifiesto A1.
- U1 rutinas/frecuencia ampliadas; U2 tareas domésticas/convivencia; U3 servicios del barrio/citas. 12 vocablos, cinco lecciones y 15 ejercicios por unidad.
- Auditoría estructural: 36 vocablos sin duplicados exactos frente a los ocho bloques A1; 15 lecciones, 45 ejercicios, cuatro tipos por unidad; repasos activos y secuenciales; prompts fill con hueco y ordenación de tokens correcta.
- Léxico `not_checked`, francés `available:false`; sin afirmaciones de revisión nativa ni certificación DELF/MCER.
- No tocar runtime, gestor de idiomas, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.
- PR #1022 integrada por squash en `a7bc0799cba4eb76f296657ea4ac7b5af3b40667`. CI previo al merge: regresión #46232839648, TypeScript #46232839651 y calidad offline en verde. CI post-merge aún pendiente.
- Próximo paso: continuar con U4–U6 sobre main actualizado, ampliando el manifiesto de francés A2 sin habilitar el idioma.


## 2026-11-29 — Francés A2: bloque U4–U6 en preparación
- Rama `feat/french-a2-u04-u06-20261129-main`, basada en main tras integrar PR #1022.
- U4 compras de alimentos/cantidades; U5 ropa/estilos/comparaciones; U6 síntomas/necesidades en consulta.
- Añadidos `languages/fr/curriculum/a2/units-04-06.js` y `tests/french-a2-u4-u6.test.cjs`; test registrado en `quality:tests`. Manifiesto francés A2 ampliado de U1–U3 a U1–U6 (40 unidades planificadas).
- Auditoría estructural preliminar: 36 vocablos nuevos sin duplicados exactos frente a los ocho bloques A1, A2 U1–U3 ni entre sí; cinco lecciones, 12 vocablos y 15 ejercicios por unidad; cuatro tipos, repaso activo y secuencial, fill/order correctos.
- Vocabulario `not_checked`, manifiesto `draft:true`, francés `available:false`; sin revisión nativa ni certificación DELF/MCER.
- No tocar runtime, gestor de idiomas, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.
- Siguiente paso: ejecutar validación final, abrir PR y esperar regresión, TypeScript y calidad offline en verde antes de fusionar.
- CI post-merge de #1022 verificado en main: Regression #46233089314 success, TypeScript #46233089340 success y Pages #46233089235 success (build/deploy).


## 2026-11-29 — Francés A2 U4–U6 integrado
- PR #1023 fusionada por squash en `59e7f6fd649251ffe63baf8771e4bb2e13c047f0`. Manifiesto A2 declara 40 unidades y registra U1–U6.
- U4 compras de alimentos/cantidades; U5 ropa/estilos/comparaciones; U6 síntomas/necesidades en consulta. Francés A2 suma 6 unidades, 30 lecciones, 72 entradas léxicas y 90 ejercicios.
- CI previo al merge: Regression #46233451988 success, TypeScript #46233451997 success y Offline quality reports success. CI post-merge en main pendiente.
- Todo vocabulario `not_checked`, manifiesto `draft:true`, francés `available:false`; sin revisión nativa ni certificación DELF/MCER.
- Siguiente bloque previsto: U7–U9 (transporte/conexiones, alojamiento/reservas, problemas cotidianos/ayuda), manteniendo guardrails curriculares.


## 2026-11-29 — Francés A2: bloque U7–U9 en preparación
- Rama `feat/french-a2-u07-u09-20261129-main`, basada en main tras #1023.
- U7 transporte público/conexiones; U8 alojamiento/reservas; U9 problemas cotidianos/ayuda.
- Añadidos `languages/fr/curriculum/a2/units-07-09.js` y `tests/french-a2-u7-u9.test.cjs`; test registrado en `quality:tests`. Manifiesto A2 ampliado a U1–U9 de 40 unidades.
- Auditoría estructural preliminar: 36 vocablos nuevos sin duplicados exactos frente a los ocho bloques A1, A2 U1–U6 ni entre sí; cinco lecciones, 12 vocablos y 15 ejercicios por unidad; cuatro tipos; ocho repasos activos por unidad; fill/order correctos.
- Vocabulario `not_checked`, manifiesto `draft:true`, francés `available:false`; no afirmar revisión nativa ni certificación DELF/MCER.
- No tocar runtime, gestor de idiomas, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.
- Siguiente paso: revisión final, abrir PR y esperar regresión, TypeScript y calidad offline en verde antes de fusionar.


## 2026-11-29 — Francés A2 U7–U9 integrado
- PR #1024 fusionada por squash en `ccf60cea70304e2cb81f2e92bf2f60e7e711b7bb`. Manifiesto A2 declara 40 unidades y registra U1–U9.
- U7 transporte público/conexiones; U8 alojamiento/reservas; U9 problemas cotidianos/ayuda. Francés A2 suma 9 unidades, 45 lecciones, 108 entradas léxicas y 135 ejercicios.
- CI previo al merge: Regression #46233905787 success, TypeScript success y Offline quality reports success. CI post-merge en main pendiente.
- Vocabulario `not_checked`, manifiesto `draft:true`, francés `available:false`; sin revisión nativa ni certificación DELF/MCER.
- Siguiente bloque previsto: U10–U12 (menús y opciones, compras de comida y cantidades, salud y necesidades cotidianas) conforme a la hoja de ruta A2.


## 2026-11-29 — Francés A2: bloque U10–U12 en preparación
- Rama `feat/french-a2-u10-u12-20261129-main`, basada en main tras #1024.
- U10 menús/opciones; U11 actividades de fin de semana y passé composé con avoir; U12 viajes/visitas y passé composé con être.
- Añadidos `languages/fr/curriculum/a2/units-10-12.js` y `tests/french-a2-u10-u12.test.cjs`; test registrado en `quality:tests`. Manifiesto A2 ampliado a U1–U12 de 40 unidades.
- Auditoría estructural preliminar: 36 vocablos sin duplicados exactos frente a los ocho bloques A1, A2 U1–U9 ni entre sí; cinco lecciones, 12 vocablos y 15 ejercicios por unidad; cuatro tipos; ocho repasos activos por unidad; fill/order correctos.
- Vocabulario `not_checked`, manifiesto `draft:true`, francés `available:false`; no afirmar revisión nativa ni certificación DELF/MCER.
- No tocar runtime, gestor de idiomas, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.
- Siguiente paso: revisión final, abrir PR y exigir regresión, TypeScript y calidad offline en verde antes de fusionar.
- CI post-merge de #1024 verificado en main: Regression #46234167129 success, TypeScript #46234167169 success y Pages #46234166826 success (build/deploy).


## 2026-11-29 — Estado actual: Francés A2 U1–U33 integrado
- Última PR: [#1032](https://github.com/luisequeira612-commits/bahasa-studio/pull/1032), fusionada por squash. HEAD de `main`: `6191162f99648a531556148ab20734131b4760bc`.
- U31 clima/fenómenos meteorológicos; U32 teatro/artes escénicas; U33 fiestas/tradiciones/celebraciones. Total integrado en A2: 33/40 unidades, 165 lecciones explícitas, 396 entradas léxicas y 495 ejercicios de unidad, siguiendo 12 vocablos, cinco lecciones y 15 ejercicios por unidad.
- CI post-merge del HEAD actual: Regression #46243658106 success (112/112 pasos; Offline quality reports 10/10), TypeScript #46243658105 success y Pages #46243657806 success.
- Guardrails: manifiesto `draft:true`; francés `available:false`; vocabulario `not_checked`; no declarar revisión nativa ni certificación DELF/MCER. No tocar runtime, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.
- No hay PRs abiertas al último chequeo. PR #625 está cerrada sin merge porque sus 44 pares MP3/Opus ya existían en main como versiones distintas y la rama usaba una arquitectura antigua; no portar esos archivos ni su Service Worker.
- Siguiente paso: auditar la secuencia francesa A2 U1–U33 y definir el contenido de U34–U36 sin solapamientos. Mantener una sola PR de implementación abierta a la vez y exigir regresión, TypeScript y calidad offline verdes antes de fusionar; comprobar también Pages post-merge.

Fuentes: PR #1032 y Actions #46243658106/#46243658105/#46243657806; PR #625; 29 nov 2026.


## 2026-11-29 — PR #1034: pulido editorial de Francés A2 U31–U33
- PR [#1034](https://github.com/luisequeira612-commits/bahasa-studio/pull/1034), rama `fix/french-a2-u31-u33-editorial-20261129`, base main en `6fe428bc7cb70f2119c57d6f934cd701abfaa2a8`.
- Cambios: `faire doux` ahora tiene glosa/traducción española natural; `une scène` usa `L’actrice entre en scène`; U33 usa `un festival culturel` en lugar de `une fête traditionnelle` para no reciclar `fête` de A1 U23.
- Test específico añadido para los tres ajustes. Diff de contenido limitado a U31–U33 y el test; sin cambios de runtime, SW, audio, IndexedDB v1, backup JSON v3 ni dependencias.
- CI de PR pendiente. No fusionar hasta Regression, Offline quality reports y TypeScript en success y sin revisiones/hilos bloqueantes.
- Después: revisar secuencia A2 U1–U33 y definir U34–U36 sin solapamientos; francés sigue `available:false`, manifiesto `draft:true`, vocabulario `not_checked`.


## 2026-11-29 — Bahasa Studio Autonomous Development System (BS-ADS)

- Fase 1 Planner + Prompt Factory: integrada en #1035 (`d249688d`).
- Fase 2 Project Memory: integrada en #1036 (`0e0210d6`), snapshot local de solo lectura y hashes SHA-256.
- Fase 3 Provider Adapters: integrada en #1037 (`19617ff507296316420c6b6c9e91776bae04f398`). OpenRouter Free opt-in, desactivado por defecto; exige data_collection=deny y ZDR.
- Fase 4 Agent Orchestration: implementación en PR pendiente. Roles y dependencias deterministas, serialización de agentes, resultados no confiables hasta verificación determinista, reintentos limitados y ledger de cuota local 10 RPM/40 RPD/8 por ejecución.
- El proveedor sigue desactivado y no se realizan llamadas de red. Los agentes no tienen herramientas, acceso de escritura, ejecución de comandos ni permisos GitHub.
- Próximo: fase 5 Verification Engine. Mantener separada la app educativa y las protecciones de runtime, currículo, audio, Service Worker, IndexedDB v1 y backup JSON v3.


## 2026-11-29 — BS-ADS: planificador especializado de investigación lingüística (PR #1069)
- PR [#1069](https://github.com/luisequeira612-commits/bahasa-studio/pull/1069), rama `bs-ads/linguistic-research-planner-20261129`, basada en main después de integrar #1068 (commit `5840ba5c3ec8b0702f3427f5e4982e19abceac89`).
- El Planner reconoce objetivos sobre fuentes lingüísticas, diccionarios, corpus, Tatoeba, Wiktionary, Leipzig, OPUS, vocabulario e investigación léxica, normalizando acentos del español.
- Genera siete tareas con dependencias explícitas: definir idioma/variante/alcance; seleccionar recursos del registro; investigar diccionarios/gramáticas; investigar corpus/ejemplos paralelos; revisar licencias; triangular evidencia; emitir paquete y brechas pendientes.
- Las tareas lexicográficas, de corpus y de licencias pueden avanzar en paralelo tras seleccionar recursos; la triangulación depende de las tres.
- Riesgo medio y aprobación humana para revisión de licencias y triangulación. El plan sigue `planning_only`; no concede red, scraping, descargas, ingestión, publicación ni escritura curricular.
- Candidatos permanecen `candidate_unverified` / `not_checked`; cobertura `mul`, independencia de fuentes y licencias deben comprobarse para el recurso/dataset exacto.
- Prueba añadida a `tests/autonomous-core.test.mjs`, que ya forma parte de `quality:tests`. Documentación: `docs/BS_ADS_LINGUISTIC_RESEARCH_PLANNER.md`.
- Estado de validación del head inicial `e9361d7`: JavaScript type checks success; Regression tests y Offline quality reports seguían en curso al registrar esta nota. La actualización documental vuelve a disparar CI para el nuevo head; no fusionar hasta que regresión, reportes offline y TypeScript estén en success y no haya revisiones/hilos pendientes.
- Sin cambios a runtime educativo, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias.
- PR #1068 se fusionó en main con commit `5840ba5c3ec8b0702f3427f5e4982e19abceac89`; añadió workflow manual Android para generar paquetes de investigación desde Actions con permisos `contents: read`, sin red lingüística ni escritura en el repositorio.


## 2026-11-29 — BS-ADS: auditor offline de triangulación de evidencias (PR siguiente)
- Rama `bs-ads/evidence-triangulation-audit-20261129` creada desde main después de fusionar #1069 (`1199b2796528fbe69e3b736f0ee15d9dd1f3a31d`).
- Añade `auditVocabularyResearchEvidence`: inspección determinista y offline de metadatos de procedencia, cobertura de afirmaciones y señales obvias de independencia no demostrada (fuentes secundarias declaradas independientes bajo el mismo hostname).
- El auditor nunca afirma que las fuentes son realmente independientes, correctas, actuales o legalmente reutilizables. Devuelve `human_review_required`, `not_provable_offline`, `not_checked`, `declared_metadata_only` y `networkRequests: 0`.
- La validación integrada emite una advertencia no bloqueante para fuentes secundarias declaradas independientes que comparten hostname; no marca automáticamente las fuentes como dependientes ni altera estados históricos.
- Pruebas nuevas cubren señal de mismo host, cobertura de claims y límites de autoridad. No hay acceso de red, scraping, ingestión, publicación ni cambios curriculares/runtime.

- CI inicial (head `96a4dba`) detectó que una prueba asumía un orden fijo de `findings`; el auditor emitía primero la advertencia de cobertura faltante, que también era correcta. Se corrigió la prueba para localizar cada hallazgo por código y comprobar ambos, sin cambiar el comportamiento del auditor. Nuevo head de prueba: `9bab0a3`; esperar CI completo antes de fusionar.

## 2026-11-30 — BS-ADS: paquetes de reparación vinculados a verificación
- Rama `bs-ads/verified-repair-packets-20261130`, basada en main después de integrar PR #1070 (`dda29ef`).
- Añade `createVerifiedRepairPacket`: solo acepta un resultado de fallo auténtico del motor determinista, ligado al ID exacto de tarea. Incluye criterios fallidos, IDs de validadores, evidencia y SHA-256, intento actual, presupuesto restante y hash de la propuesta examinada.
- El orquestador adjunta automáticamente el paquete cuando falla la verificación y `getReadyAgentTasks` entrega al agente del reintento el paquete más la propuesta anterior (copia JSON aislada). Los dos reintentos máximos existentes se conservan; al agotarse, la tarea queda bloqueada y el paquete exige revisión humana.
- El paquete declara explícitamente que no autoriza escritura, ejecución, red, publicación ni fusión. La evidencia se trata como dato, nunca como instrucciones. Toda propuesta revisada debe pasar de nuevo por los mismos validadores; el paquete no certifica correcciones.
- Pruebas añadidas para paquete de fallo, trazabilidad/hash, límites de seguridad y detención tras el último intento.
- Sin cambios a cursos, runtime, audio, service worker, IndexedDB, backups, dependencias ni datos de usuarios. Pendiente ejecutar CI completo en PR antes de integrar.


## 2026-11-30 — BS-ADS: enrutamiento especializado de reparaciones
- Rama `bs-ads-specialist-repair-routing-20261130`, basada en main después de fusionar PR #1071.
- El orquestador ahora calcula una ruta determinista desde los validadores fallidos del paquete de reparación: fallos de estructura, contrato, pruebas o tipos asignan el reintento al especialista implementer; un fallo offline-quality en una tarea de investigación/auditoría asigna researcher.
- El rol de verificación independiente permanece explícitamente en verifier. El rol original de la tarea no se altera; solo cambia el especialista recomendado para el reintento.
- El contexto del reintento incluye ruta, paquete de evidencia y propuesta anterior. No amplía permisos: todos los roles siguen sin escritura, ejecución, red ni capacidad de fusión.
- Pruebas nuevas cubren las dos rutas y confirman que las capacidades siguen siendo de solo lectura. Sin cambios curriculares, runtime, audio, Service Worker, IndexedDB, backups ni dependencias.
- PR siguiente: validar CI completo antes de fusionar.


## Corrección de estado — 2026-11-30 (supersede notas anteriores)

Las entradas históricas que describen #1074 como “en preparación/pendiente”, #1075 como pendiente o #1076 como pendiente están obsoletas y quedan supersedidas por este registro: #1074, #1075 y #1076 están fusionadas en main. #1074 integra el brief de autoría; #1075 exige identificar el nombre o URL de la licencia cuando el estado se declara open; #1076 integra validación por lotes de 1–20 propuestas del mismo idioma y nivel. La validación estructural no certifica exactitud lingüística, nivel MCER, independencia real de fuentes ni derechos de reutilización. Próximo hito: piloto aislado de 10 unidades nuevas de francés A2, sin alterar las 40 existentes ni publicar/activar el contenido.


## 2026-11-30 — BS-ADS: #1077 integrada y cancelación del piloto francés

- PR #1077 se fusionó por squash en main: commit 2d40dec7c2d5ade4104f4553338aa8ad4cfb11bf. Se completaron con éxito TypeScript, regresión y calidad offline; no había revisiones ni hilos bloqueantes.
- La nota anterior que proponía un piloto aislado de diez unidades de francés A2 queda **cancelada y supersedida por instrucción expresa del usuario**. No crear ese piloto, no generar propuestas de sus unidades y no modificar ni sobrescribir las 40 unidades francesas existentes.
- Nueva mejora genérica en la rama bs-ads-batch-authoring-brief-20261130: brief agregado para 1–20 briefs de unidad, con mismo idioma/variante/nivel, IDs únicos, orden ascendente y advertencias por lemas candidatos repetidos. Incluye CLI npm run autonomous:batch-brief, pruebas, documentación y workflow manual para uso desde Android. No genera lecciones ni escribe cursos.
- La nueva capacidad permanece en revisión hasta que la PR y todos sus checks se completen. No activar proveedores IA, red externa ni permisos de escritura.
- Limitaciones: el brief organiza la autoría; no demuestra exactitud lingüística, naturalidad, nivel MCER, independencia de fuentes ni derechos de licencia. El validador por lotes es estructural y exige revisión humana independiente.
- HEAD de main al iniciar esta mejora: 2d40dec7c2d5ade4104f4553338aa8ad4cfb11bf.


## 2026-11-30 — BS-ADS: PR #1078 integrada

- PR #1078, **[BS-ADS] Add reusable batch unit authoring briefs**, se fusionó por squash en `main`: commit `4397ba3e683503a8b1e576b2605741d2322a1922`.
- Integra `buildAgentBatchUnitBrief`: combina de 1 a 20 briefs individuales ya preparados del mismo idioma, variante y nivel; exige IDs/números únicos y orden ascendente, valida contexto y evidencia, y advierte sobre lemas candidatos repetidos entre unidades.
- Incluye CLI `npm run autonomous:batch-brief -- --input <ruta>`, pruebas y workflow manual GitHub Actions para Android con `contents: read`, checkout sin credenciales persistentes y artefacto descargable.
- CI del head de PR: Regression tests y Offline quality reports en success (run `46341242606`); JavaScript type checks en success (run `46341242620`). No había revisiones ni hilos pendientes. El estado post-merge de workflows no apareció todavía en la consulta.
- El builder solo organiza briefs existentes: no investiga, no genera lecciones, no llama modelos ni escribe cursos. Las propuestas siguen `not_checked` / `not_certified`; la revisión lingüística, pedagógica, MCER y de licencias sigue siendo humana.
- **El piloto francés A2 de diez unidades continúa cancelado.** No crear propuestas de ese piloto ni tocar las 40 unidades francesas existentes.
- Siguiente desarrollo genérico: cerrar brechas entre briefs, investigación real trazable y validación independiente, sin activar proveedores, red, escritura curricular ni publicación. BS-ADS todavía no es autónomo end-to-end.


## 2026-11-30 — BS-ADS: compatibilidad de evidencia de documentación de corpus
- Se detectó una incompatibilidad entre `buildAgentResearchBrief` (que contempla `corpus_documentation`) y los contratos posteriores de autoría/verificación (que solo aceptaban `primary` y `secondary`).
- La corrección en la rama `bs-ads-corpus-documentation-evidence-20261130` añade `corpus_documentation` como tipo de procedencia válido en el validador, los briefs de unidad/lote y el tipo compartido.
- Esta clase solo registra documentación metodológica/técnica: no se cuenta como fuente primaria lingüística ni como secundaria independiente para `cross_checked` o `verified_primary`.
- Se añaden pruebas para validar su preservación y demostrar que no eleva estados. No hay cambios curriculares ni de runtime, descargas, red, ingestión, licencias aprobadas ni publicación.

## 2026-11-30 — Francés B1 U31–U33 integrado

- PR [#1085](https://github.com/luisequeira612-commits/bahasa-studio/pull/1085) fusionada por squash en `main`: `17d9c1f63e8be81bf4e335558a0b9df1174698c5`.
- U31 objetivos y planificación; U32 prioridades y organización del tiempo; U33 problemas, obstáculos y soluciones. 36 términos (`not_checked`), 15 lecciones explícitas y 48 ejercicios.
- CI post-merge: Regression #46360702382 success (113/113), Offline quality reports 10/10, TypeScript #46360702452 success y Pages #46360701286 success.
- Manifiesto B1 U1–U33/50; `draft:true`; francés `available:false`. Sin cambios de runtime, UI, audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias.

## 2026-11-30 — Francés B1 U34–U36 integrado

- PR [#1086](https://github.com/luisequeira612-commits/bahasa-studio/pull/1086) fusionada por squash en `main`: `bf90e45909389b2c3418f7bf98d6142526f16a1a`.
- U34 reuniones e intercambios profesionales; U35 cooperación y responsabilidades compartidas; U36 evaluación de proyectos y aprendizaje a partir de la experiencia.
- Lote: 36 términos (12 por unidad, todos `not_checked`), 15 lecciones explícitas (5 por unidad) y 48 ejercicios (16 por unidad), con traducción, opción múltiple, ordenación y escritura guiada; recuperación activa secuenciada.
- El primer CI detectó tres duplicados exactos (`un compte rendu`, `prendre la parole`, `un résultat inattendu`) y expectativas históricas del manifiesto U1–U33. Se sustituyeron por `une synthèse de réunion`, `intervenir à son tour` y `une évolution imprévue`; se actualizaron las pruebas históricas a U1–U36. La prueba final no detecta duplicados exactos frente a A1/A2/B1 U1–U33.
- CI del HEAD PR `6b4057a3d40500980567e5266400adf8bda552c7`: Regression #46361751685 success (113/113), Offline quality reports 10/10 y TypeScript #46361751668 success; sin reviews, hilos ni comentarios.
- CI post-merge sobre `bf90e45909389b2c3418f7bf98d6142526f16a1a`: Regression #46362127146 success (113/113), Offline quality reports 10/10, TypeScript #46362127160 success y Pages #46362126275 success.
- Se consultaron Larousse (ordre du jour, compte rendu, intervenir), Académie française (coopération, partagé, prendre la parole) y OQLF (retour d’expérience) como orientación terminológica; no cubren cada entrada ni certifican la unidad. Los 36 términos siguen `not_checked` y requieren revisión lingüística humana.
- Manifiesto B1 registra U1–U36 de 50 y conserva `draft:true`; francés continúa `available:false`. Sin cambios de runtime, UI, audio, Service Worker, IndexedDB v1, backup JSON v3, dependencias ni transmisión a proveedores externos.


## 2026-11-30 — BS-ADS Android workflow y Francés B1 U37–U39 integrados

- PR [#1088](https://github.com/luisequeira612-commits/bahasa-studio/pull/1088) añadió `scripts/build-agent-curriculum-workflow.mjs`, el comando npm y el workflow manual para generar desde Android artefactos descargables de prompts de autoría/revisión a partir de un `bs_ads_agent_batch_unit_brief`. No ejecuta modelos, no hace llamadas de red, no escribe cursos ni publica. Merge commit `1505c89d03fed285970b09012c5722dba71eb709`.
- CI post-merge BS-ADS: Regression #46363361968 success (113/113), Offline quality reports 10/10, TypeScript #46363361928 success y Pages #46363361214 success.
- PR [#1089](https://github.com/luisequeira612-commits/bahasa-studio/pull/1089) fusionada por squash: `11bb2f8c65c9ecae3a89c90e609932e93f8545f6`. U37 comentarios constructivos y mejora de prácticas; U38 presentación de resultados y defensa de recomendaciones; U39 acompañamiento del cambio organizacional.
- U37–U39: 36 términos (`not_checked`), 15 lecciones (5 por unidad) y 48 ejercicios (16 por unidad). Se reemplazó el duplicado exacto `mettre en évidence` por `faire ressortir`; la prueba final no detecta duplicados exactos frente a A1/A2/B1 U1–U36.
- CI del HEAD PR `ee780620b60532cd107abce17ae7a4ac4fe7da2d`: Regression #46364164391 success (113/113), Offline quality reports 10/10 y TypeScript #46364164442 success; sin reviews, hilos ni comentarios.
- CI post-merge: Regression #46364539980 success (113/113), Offline quality reports 10/10, TypeScript #46364539988 success y Pages #46364539619 success.
- Manifiesto B1 registra U1–U39 de 50 y conserva `draft:true`; francés continúa `available:false`. Los 36 términos nuevos siguen `not_checked` y requieren revisión lingüística humana. Sin cambios de runtime, UI, audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias.

## 2026-11-30 — BS-ADS research batches y Francés B1 U40–U42 integrados

- PR [#1091](https://github.com/luisequeira612-commits/bahasa-studio/pull/1091) incorporó el constructor de briefs de investigación por lotes, CLI y workflow manual para preparar research briefs de varias unidades en una ejecución. No genera contenido de curso, no ejecuta modelos externos ni publica. Merge commit `8159d373e61138bc214a2f4f759b5a2b440a761b`.
- CI post-merge BS-ADS: Regression #46366290062 success (113/113), Offline quality reports 10/10, TypeScript #46366290054 success y Pages #46366288913 success.
- PR [#1090](https://github.com/luisequeira612-commits/bahasa-studio/pull/1090) fusionada por squash: `83817f0549d29312285c1fa053738b02792fcc09`. U40 negociación de condiciones y compromisos; U41 ética y responsabilidad en organizaciones; U42 prevención de riesgos y planes de respuesta.
- U40–U42: 36 términos (`not_checked`), 15 lecciones (5 por unidad) y 48 ejercicios (16 por unidad). Prueba final sin duplicados exactos frente a A1/A2/B1 U1–U39.
- CI del HEAD PR `d13a47dfd25cffe59b1dc137167beddc9fecfb6c`: Regression #46365095484 success (113/113), Offline quality reports 10/10 y TypeScript #46365095445 success.
- CI post-merge: Regression #46365453000 success (113/113), Offline quality reports 10/10, TypeScript #46365452988 success y Pages #46365451790 success.
- Manifiesto B1 registra U1–U42 de 50; `draft:true`; francés `available:false`. Los términos siguen `not_checked` y requieren revisión lingüística humana. Sin cambios de runtime, UI, audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias.

## 2026-11-30 — Francés B1 U43–U45 integrado

- PR [#1092](https://github.com/luisequeira612-commits/bahasa-studio/pull/1092) fusionada por squash en `main`: `b5a98fa5a60640d5f0c147328be8d49b1c92bc14`.
- U43 verificación de información y evaluación de fuentes; U44 comunicación intercultural y prevención de malentendidos; U45 desafíos mundiales y cooperación internacional.
- Lote: 36 términos (`not_checked`), 15 lecciones (5 por unidad) y 48 ejercicios (16 por unidad). El primer CI detectó tres duplicados exactos (`vérifier une affirmation`, `prendre du recul`, `une chaîne d’approvisionnement`); se sustituyeron por `valider une déclaration`, `garder une certaine distance` y `un réseau d’approvisionnement`. La prueba final no detecta duplicados frente a A1/A2/B1 U1–U42.
- CI del HEAD PR `e7b579c0528f309a7148fe4b4a21a910277e8d06`: Regression #46367049491 success (113/113), Offline quality reports 10/10 y TypeScript #46367049472 success.
- CI post-merge: Regression #46367392975 success (113/113), Offline quality reports 10/10, TypeScript #46367393016 success y Pages #46367392295 success.
- Manifiesto B1 registra U1–U45 de 50; `draft:true`; francés `available:false`. Los 36 términos siguen `not_checked` y requieren revisión lingüística humana. Sin cambios de runtime, UI, audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias.

## 2026-11-30 — Francés B1 U46–U48 en preparación

- Nueva rama `feat/french-b1-u46-u48-main-20261130`, basada en `main` tras PR #1092 (`b5a98fa5a60640d5f0c147328be8d49b1c92bc14`).
- U46 vivienda, alquiler y habitabilidad; U47 movilidad cotidiana y opciones de transporte; U48 equilibrio entre vida laboral y vida personal.
- Propuesta: 36 términos (12 por unidad, `not_checked`), 15 lecciones (5 por unidad) y 48 ejercicios (16 por unidad), cuatro tipos, recuperación progresiva y modelos de escritura.
- Prueba específica cubre progresión, recuperación activa, referencias, cuatro tipos de ejercicios, modelos de escritura, integridad de ordenación, duplicados exactos frente a A1/A2/B1 U1–U45 y manifiesto B1 U1–U48/50. Pendiente CI y revisión; no fusionar antes de checks verdes y ausencia de bloqueos.
- Manifiesto conserva `draft:true`; francés sigue `available:false`. Sin cambios de runtime, UI, audio, Service Worker, IndexedDB v1, backup JSON v3, dependencias ni transmisión a proveedores externos.

## 2026-11-30 — BS-ADS: PR #1099 integrada; puente de investigación a briefs de autoría

- PR [#1099](https://github.com/luisequeira612-commits/bahasa-studio/pull/1099) fusionada el 30 nov 2026; merge commit `921530582efed0e3fcba001bcdc84ff39d814846`.
- Añade `buildAgentBatchUnitBriefFromResearch` y CLI `autonomous:batch-brief-from-research` para convertir resultados de investigación ya aportados en briefs de autoría por unidad y combinarlos por lote.
- Exige URL exacta, fecha, rol de fuente, claims soportados, observación original, independencia y licencia; rechaza duplicados de `sourceId + pageUrl`. Mantiene `candidate_unverified`, `not_checked` y `not_certified`.
- No navega, no llama proveedores, no descarga ni escribe cursos. La revisión lingüística, pedagógica, MCER y de licencias sigue siendo humana.

## 2026-11-30 — BS-ADS: cadena de autoría, revisión y handoff (#1100–#1105) integrada

- PRs [#1100](https://github.com/luisequeira612-commits/bahasa-studio/pull/1100), [#1101](https://github.com/luisequeira612-commits/bahasa-studio/pull/1101), [#1102](https://github.com/luisequeira612-commits/bahasa-studio/pull/1102), [#1103](https://github.com/luisequeira612-commits/bahasa-studio/pull/1103), [#1104](https://github.com/luisequeira612-commits/bahasa-studio/pull/1104) y [#1105](https://github.com/luisequeira612-commits/bahasa-studio/pull/1105) están fusionadas en `main`.
- #1100 genera prompts de autoría y revisión directamente desde resultados de investigación por lotes; #1101 agrega archivos TXT por unidad para copiar desde Android; #1102 vincula cada revisión al SHA-256 de la propuesta exacta; #1103 ensambla revisiones JSON y ejecuta gate editorial + validación determinista; #1104 empaqueta unidades que superaron ambos gates para integración humana; #1105 reúne archivos JSON de autoría por `unitId` y restaura el orden del workflow.
- #1105: merge commit `71b96f6cc1cde33353a314becc63dc832102fd7c`. CI final del HEAD `d7433e11aa66c1fac16092a236e5de11b4bb5b8c`: Regression run `46388279503` success, TypeScript run `46388279538` success, Offline quality reports success; E2E navegador, pruebas de evaluación, accesibilidad móvil y vista previa descargable también success. La primera ejecución detectó dos fallos en la ruta de salida; se corrigió la comprobación del directorio padre y la ejecución completa posterior quedó verde.
- #1104 merge commit `ea48913284bd7dbfec81b15a7463d537bbb73f74`; CI pre-merge Regression `46387129655` y TypeScript `46387129701` success.
- La cadena sigue siendo asistida, no autónoma: no ejecuta modelos ni proveedores, no transmite prompts, no escribe cursos, no crea commits/PR ni publica. Los workflows son manuales y branch-aware, de solo lectura. El handoff exige aprobación humana; mantiene `humanApprovalRequired: true`, `mergeAllowed: false`, `publicationAllowed: false` y `not_certified`.
- Los hashes prueban correspondencia con el contenido serializado, no independencia real, exactitud lingüística, adecuación MCER ni derechos de licencia. Sin cambios a runtime/UI/audio/SW/IndexedDB v1/backup JSON v3 ni dependencias.
- En el momento de registrar #1105 no había PRs abiertas y `main` apuntaba a `71b96f6cc1cde33353a314becc63dc832102fd7c`; CI post-merge/Pages no se declaró verificado en ese registro.

Siguiente brecha técnica recomendada: añadir una prueba de integración local que encadene con fixtures sintéticos investigación → autoría → ensamblaje → revisión hash-bound → gates → handoff, para detectar incompatibilidades entre contratos antes de depender de un lote lingüístico real. No reactivar el piloto francés A2 cancelado.


## 2026-11-30 — BS-ADS: PR #1106 integrada; continuidad sincronizada

- PR [#1106](https://github.com/luisequeira612-commits/bahasa-studio/pull/1106) fusionada por squash: `2b0f3a887ea107ab5ceae7595f3dea46c7345077`.
- Actualiza `MEMORY.md` y `docs/WORK_STATE.md` con PR #1099 y la cadena de autoría/revisión/handoff #1100–#1105; corrige el estado obsoleto que marcaba #1099 pendiente.
- CI del HEAD `dab0b99faa71cdd2456c15584a82a1392702579c`: Regression run `46389830724` success, TypeScript run `46389830672` success, Offline quality reports success; E2E, evaluación, accesibilidad móvil y vista previa también success. Sin revisiones, hilos ni comentarios pendientes.

## 2026-11-30 — BS-ADS: PR #1107 integrada; prueba integral entre etapas

- PR [#1107](https://github.com/luisequeira612-commits/bahasa-studio/pull/1107) fusionada por squash: `7cfa0f3d043ea7ef58e1d4e8f2dcae80a986b3e2`.
- Añade `tests/bs-ads-pipeline-integration.test.mjs` y lo incorpora a `quality:tests`. La prueba conecta paquete de investigación → brief de investigación por lote → workflow de prompts → ensamblaje de propuestas → prompts hash-bound → ensamblaje de revisiones → gate editorial → validación determinista → handoff humano.
- Usa resultados/revisión sintéticos y una copia en memoria de la unidad italiana A1 U1 como fixture estructural; no modifica ni añade contenido curricular. No consulta fuentes ni invoca modelos/proveedores.
- Un segundo caso modifica la propuesta después de generar el hash y comprueba que el gate determinista y el handoff quedan bloqueados.
- CI del HEAD `5c93755b03480de9f2cc64a99603100858e66cc3`: Regression run `46390614089` success, TypeScript run `46390614103` success, Offline quality reports success. La nueva prueba pasó en `quality:tests`; E2E de navegador, accesibilidad móvil, evaluación y vista previa descargable también success. Sin revisiones, hilos ni comentarios pendientes.
- Mantiene `not_certified`, `humanApprovalRequired: true`, `mergeAllowed: false`, `publicationAllowed: false`. Sin cambios a runtime/UI/audio/SW/IndexedDB v1/backup JSON v3 ni dependencias.
- GitHub confirma PR cerrada/fusionada el 30 nov 2026; `main` apunta a `7cfa0f3d043ea7ef58e1d4e8f2dcae80a986b3e2`. No se encontraron ejecuciones post-merge asociadas al squash en la consulta.


## 10. Audio EN/IT/FR — Kokoro por idioma (1 dic 2026)

- PR activa de trabajo: #1192 (audio/tts-pilot-small-batch), extendida para documentar la decisión y preparar la arquitectura; no fusionar sin aprobación explícita del dueño.
- Decisión del dueño: Kokoro-82M como motor principal para EN af_heart, IT if_sara y FR ff_siwis; riesgo residual de procedencia aceptado para uso personal/no comercial con divulgación honesta. Modelo fijado a f3ff3571791e39611d31c381e3a41a3af07b4987; pesos Apache 2.0. SIWIS CC BY 4.0 atribuido en docs y pantalla Ajustes.
- audio/tts-config.json es la configuración por idioma de motor/voz y contiene el plan B Piper fijado por revisión. Cambiar engine en un solo idioma no cambia los otros.
- tools/generar_audio.py usa esa configuración, verifica el hash-prefix de cada voicepack Kokoro y preserva entradas/archivos de idiomas no seleccionados al usar --language.
- .github/workflows/audio.yml se ejecuta solo manualmente y permite seleccionar all/en/it/fr; el runner instala motores CPU-only. El piloto comparativo #1192 ya no se dispara automáticamente al hacer push.
- Alcance: documentación, configuración y generación en CI. No generar audios finales en esta fase; no tocar runtime de reproducción, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias de la PWA. Requiere CI verde y revisión del diff antes de pedir autorización de merge.


## Audio EN/IT/FR — configuración mixta Kokoro/Piper (1 dic 2026)

- Decisión del dueño: inglés Kokoro af_heart; italiano Piper it_IT-paola-medium; francés Kokoro ff_siwis.
- Paola usa la revisión inmutable 6b9cfaacb4fb2e02a9621227e3c1a48bec9710c3 de rhasspy/piper-voices. MODEL_CARD de esa revisión: OHF-Voice/voice-datasets CC0; base hifi_tts_92 (Hi-Fi TTS reader 92, Cori Samuel) CC BY 4.0. Atribución requerida para Hi-Fi TTS; citar también el repositorio OHF. ONNX SHA256 f9b8658aa8c01f8280aa88488f6e7643a639b6225a81514c40440a01f6364a20.
- audio/tts-config.json define motor/voz por idioma; Piper fallback se conserva solo para EN y FR. El generador único permite --language para evitar regenerar otros idiomas.
- Tras generar, Whisper base CPU revisa cada idioma y produce artifacts/whisper/en|it|fr/whisper-review.csv y summary.json separados. No aplica cambios automáticos al texto curricular.
- docs/AUDIO.md y Ajustes documentan las tres voces, licencias y atribuciones. No se generaron audios finales ni se fusionó PR #1192. No modificar IndexedDB v1, backup JSON v3 ni runtime PWA.
- PR #1192 abierta, requiere CI y revisión del dueño antes de cualquier merge.


## Continuidad Guardi — UX y modularización (10 dic 2026)

- Estado global verificado tras la integración de la extracción del popup de significado: PR #1250 fusionada mediante squash; commit en `main`: `139076775210990c29c15a6bb773365659cba0be`.
- PR #1249 cerrada sin merge por duplicar el trabajo de #1250.
- La CI final del HEAD de #1250 (`57c2ad386a83e473504bedc0a1b261d0106e96c6`) pasó completamente: `test` y `Offline quality reports`, incluyendo regresión, currículo, Service Worker, accesibilidad, interacción móvil, E2E y artefacto de vista previa.
- `docs/UX_MODULARIZATION_STATE.md` contiene el registro detallado de las microtareas 87–91, fallos intermedios, correcciones, validación final y merge. Ese documento es la fuente principal para continuar el plan UX.
- Fase de trabajo: modularización de `index.html`. El bloque B (popup de significado) ya está extraído a `word-meaning-popup.js`; el archivo está referenciado en `index.html`, precargado por `service-worker.js` y cubierto por pruebas.
- Siguiente candidato documentado: subsistema A de traducción contextual/frase interactiva y burbuja. **No extraer todavía**: primero realizar una auditoría específica de globals consumidos desde el script principal, listeners/DOM, audio, orden de carga y pruebas `pt-br-audio-tap`, `learning-screen-phase-5b.e2e`, `browser-e2e` y `vocabulary-review.e2e`. Mantener el límite pequeño y no tocar el script principal masivo.
- Al consultar GitHub después del merge, no había PR abiertas en el repositorio. Revalidar antes de cualquier nuevo trabajo que dependa del estado de PR.
- Próximas fases: completar modularización incremental; luego optimización y validación global; finalmente preparar la versión Guardi 1.0. El cambio de nombre del repositorio sigue pospuesto hasta cerrar el plan actual.

- Continuidad actualizada: microtarea 92 iniciada y registrada en `docs/UX_MODULARIZATION_STATE.md`. La siguiente auditoría es del subsistema A de traducción contextual (proveedor/renderizador/burbuja); se identificaron sus cuatro APIs globales y acoplamientos principales, pero **no se debe extraer aún** hasta completar inventario de consumidores y fallback indonesio.


- **Microtarea 92 — auditoría ampliada:** confirmados los consumidores inline de los cuatro contratos del subsistema A y la dependencia de `word-meaning-popup.js` respecto a `getTapTranslationVocabulary`; el fallback `CourseData.levels` es exclusivo de indonesio y filtra `translate_es_id`/B2 U1–U60. La prueba actual solo verifica la condición de forma estructural: falta una prueba de comportamiento que cubra el fallback y su aislamiento de otros idiomas. No se modificó runtime. Detalle y matriz de pruebas en `docs/UX_MODULARIZATION_STATE.md`. Siguiente paso: diseñar/añadir esa cobertura antes de extraer el bloque A.


- **Microtarea 93 completada:** PR #1251 añadió pruebas de comportamiento para el fallback legacy de traducción indonesio, su aislamiento frente a PT-BR y el límite B2 U1–U60. Fusionada por squash en `main`, commit `2fbff2653c7bdaa82638d8cdfbfab6f585d33692`. CI final aprobada: `test`, `typecheck` y `Offline quality reports`; sin hilos de revisión pendientes. Solo cambió `tests/indonesian-language-markup.test.cjs`; runtime intacto.
- **Fase activa:** fase 4, modularización incremental de `index.html`. El siguiente paso es microtarea 94: preparación final de la extracción mecánica del subsistema A de traducción contextual. Revisar consumidores, harnesses, orden de carga y precache SW antes de tocar runtime. Detalle y criterios de seguridad en `docs/UX_MODULARIZATION_STATE.md`.
- **Estado de PRs:** consulta posterior al merge de #1251 devolvió cero PR abiertas. Revalidar este estado al retomar.


- **Microtarea 94 completada (auditoría de solo lectura):** inventario final del subsistema A listo para extracción. Contratos públicos y consumidores confirmados; dependencias de pruebas identificadas (`pt-br-audio-tap`, `indonesian-language-markup`, `written-response`); E2E de aprendizaje/revisión deben permanecer consumidores de API; `service-worker.js` usa `ASSETS` y requiere precache de `tap-translation.js`. No se modificó runtime. Siguiente microtarea 95: extracción mecánica del IIFE, sustitución por script externo en la misma posición, precache y adaptación de harnesses, sin alterar lógica/UI/audio/SRS. Ver detalles en `docs/UX_MODULARIZATION_STATE.md`.


## Continuidad Guardi — modularización UX (10 dic 2026, actualización)

- PR #1251 fusionada: cobertura de comportamiento del fallback legacy indonesio, aislamiento frente a PT-BR y límite B2 U1–U60. Merge `2fbff2653c7bdaa82638d8cdfbfab6f585d33692`; CI `test` y `typecheck` success. La nota detallada está en `docs/UX_MODULARIZATION_STATE.md`.
- PR #1252 fusionada: extracción de `tap-translation.js`; merge `b2529796366a708c4ec26ec07f97cac7eee10eaa`. CI regresión, typecheck y Offline quality reports success. El workflow manual de comparación TTS fallido es independiente y no bloqueó esa PR.
- Microtarea 98: auditoría del siguiente candidato completada. Se seleccionó `App.renderCourseRoute()` (aprox. 207 líneas) con dependencias y pruebas inventariadas en `docs/UX_MODULARIZATION_STATE.md`.
- Microtarea 99: extracción mecánica de `App.renderCourseRoute()` a `course-route-view.js` en PR en curso. Se conserva contexto mediante `.call(this)`, se registra precache SW/cache version y se actualizan guardrails/artefacto preview. No fusionar hasta CI verde.
- Fases: Fase 1 auditoría/contratos completada en lo esencial; Fase 2 modularización incremental en curso; Fase 3 UX móvil pendiente (jerarquía del idioma, chips de días/XP y anillo); Fase 4 validación global, rendimiento y preparación de Guardi 1.0 pendiente. No renombrar el repositorio hasta completar el plan actual.


- **Microtarea 100:** CI de #1253 detectó harnesses acoplados a la ubicación antigua de `App.renderCourseRoute()` y expectativas de versión SW fija. Corregidos en el branch: regression harness incorpora `course-route-view.js`, B2/Phase 4 inspeccionan el módulo, tests PT-BR A2 aceptan patch version dinámica. Pendiente nueva ejecución de CI del HEAD final; #1253 permanece abierta y no se fusiona hasta checks verdes.


- **Actualización microtarea 100:** #1253 conserva la extracción mecánica de `App.renderCourseRoute()` a `course-route-view.js`. Se corrigieron los tests que dependían del método dentro de `index.html`: harness de regresión, guardrail B2 U1–U60 y pruebas Phase 4. Se adaptaron expectativas de cache version `3.8.168` en tests PT-BR A2/B1 a una patch version dinámica `3.8.x`, sin retirar comprobaciones de assets. El CI de una revisión anterior del branch falló por esas referencias estructurales antiguas; no representa la validación del HEAD corregido. A fecha de esta actualización no hay runs ni status checks visibles asociados al HEAD más reciente de la rama; PR #1253 sigue abierta, no fusionar hasta obtener CI completo del HEAD final.


- **Microtarea 101 / PR #1253:** la regresión ejecutó y aprobó 908 tests, pero el job falló en el test de catálogo de idiomas porque una aserción todavía buscaba `levelProgressPercent` dentro de `index.html`; tras la extracción, el renderizador vive en `course-route-view.js`. Se actualizó el test para inspeccionar ese módulo manteniendo la misma aserción. Commit: `43564066f8d804b390e06218f112ad62af2b3bd8`. CI de ese HEAD pendiente; no fusionar hasta que todos los checks requeridos pasen.


- **Microtarea 102 / PR #1253:** regresión detectó un segundo test estructural que buscaba el guardrail de liberación A2 solo en `index.html`; la lógica vive ahora en `course-route-view.js`. Se actualizó `tests/a2-curriculum.test.cjs` para inspeccionar ambas fuentes y mantener intactas las aserciones de A2 beta, release flag y progresión secuencial. Commit: `fd0ff7968d02b7b537b151e82784a9e962183a2f`. CI del nuevo HEAD pendiente; no fusionar hasta checks completos.


- **Microtarea 103 / PR #1253:** CI del HEAD `275b99c662d759d9e6c544e9f682be7bc5824efb`: JavaScript type checks success; Offline quality reports success; regresión 34/35, con un fallo en `tests/b1-curriculum-readiness.test.cjs` porque el aviso de B2 incompleto ya se renderiza desde `course-route-view.js`, no desde `index.html`. Se adaptó únicamente la fuente del guardrail, preservando la condición exacta y los tests de desbloqueo secuencial. Commit `bf4b6e730e8d32d4c2801c0b6e8d1c16c6693f17`. CI del nuevo HEAD pendiente; #1253 sigue abierta y no se fusiona.


### Microtarea 104 — precisión del patrón B2 en guardrail B1 (10 dic 2026)

- La CI del HEAD `757dd86881d48ead121d5c7c3a378ce714d0da8b` confirmó typecheck y Offline quality reports verdes; regresión falló solo en la aserción del aviso B2 del test B1.
- El test ya inspeccionaba `course-route-view.js`, pero la regex introducida en microtarea 103 tenía un paréntesis de cierre y un espacio extra respecto a la condición real `... : 60)) {`. Se corrigió únicamente el patrón para reflejar exactamente el código fuente; no se cambió ni omitió ninguna aserción de progresión ni runtime.
- Commit: `7cfa80019ef1abf16788b427243310f6dcf6eff0`. Esperar CI completa del HEAD resultante antes de fusionar #1253.


### Microtarea 105 — guardrail de catálogo tras extraer la ruta de curso (10 dic 2026)

- La CI del HEAD anterior completó las pruebas E2E de la ruta y de secciones plegables, typecheck y Offline quality reports; falló el test de regresión `tests/curriculum-release-gates.test.cjs` en la aserción que buscaba `const visibleUnits = ...` dentro de `index.html`.
- La declaración forma parte de `App.renderCourseRoute()` y ahora reside en `course-route-view.js`. Se actualizó únicamente la fuente de inspección de esa aserción para leer el módulo extraído. Se mantienen la expresión exacta y las demás comprobaciones de liberación B2 y progresión.
- No se modificó runtime, currículo, reglas de desbloqueo ni progreso. Commit de corrección: `786c7dc70fb6eb10b5c739c3a646503ab89acbc9`.
- La CI del nuevo HEAD queda pendiente. #1253 permanece abierta; no fusionar hasta que regresión, typecheck y Offline quality reports pasen en el HEAD final.


### Microtarea 106 — extracción del renderizador de historial (10 dic 2026)

- PR #1253 quedó fusionada en `main` mediante squash; commit de integración `de3ec34b275c07db09e0a563865db1e8925e854b`. Regresión, typecheck y Offline quality reports pasaron en el HEAD final `0e3bfaed432d7b216688bc292718d30b41e71b2e`.
- Se inicia la extracción aislada de `App.renderStudyHistory()` hacia `study-history-view.js`. El wrapper conserva el punto de entrada; el módulo recibe `StudyHistory` y mantiene DOM, resumen de 7 días, gráfica de 14 días, etiquetas accesibles y estado vacío.
- Se conserva `study-history.js` como almacenamiento/API; no se modifica persistencia, cálculo de actividad, XP ni progreso.
- La nueva vista se añade al orden de scripts, al precache del Service Worker (versión `v3.8.170`) y al artefacto de preview. Se actualiza la prueba de historial para inspeccionar el nuevo módulo y mantener los guardrails existentes.
- Rama de trabajo: `refactor/extract-study-history-view-20261210`. PR y CI pendientes.



## Continuidad Guardi — cierre de modularización actual y UX móvil (10 dic 2026)

- PR #1253 fusionada en \`main\`: commit \`de3ec34b275c07db09e0a563865db1e8925e854b\`; GitHub mostró tres checks aprobados en el merge.
- PR #1254 fusionada por squash: commit \`bcd0e2636262d7b4309b76d7de28b10bb37ebb59\`. Se extrajo \`App.renderStudyHistory()\` a \`study-history-view.js\`; regresión, typecheck y Offline quality reports pasaron en el HEAD final \`c3fc37762d1aa38837333157bf09b350fc17c25b\`.
- El Service Worker precachea \`study-history-view.js\` y avanza el cache de app-shell a \`bahasa-studio-v3.8.170\`. Se conserva la API de \`StudyHistory\`; no se altera persistencia ni cálculo de XP.
- La fase activa siguiente es UX móvil: jerarquía del idioma activo, menor competencia de los chips de racha/XP y claridad del anillo de progreso. Preservar funcionamiento offline, datos, navegación y accesibilidad.
- La auditoría de topbar de las microtareas 61–73 está cerrada; no repetirla ni reabrirla sin un bloqueo nuevo. La modularización global de \`index.html\` sigue siendo progresiva y no se declara terminada.


### Incidencia CI PR #1264 — versión de caché en guardrail PT-BR (10 dic 2026)

- La primera regresión detectó un único test desactualizado: `tests/pt-br-curriculum-a2-u13-u15.test.cjs` seguía exigiendo `bahasa-studio-v3.8.170` después de que la extracción del selector de idioma incrementara correctamente el app-shell a `v3.8.171`.
- No es un fallo de currículo ni del runtime: el test solo valida que el Service Worker precachea las unidades A2 U13-U15 y además fijaba la versión anterior.
- Corrección: actualizar únicamente el texto/guardrail de versión de ese test a `v3.8.171`; mantener intactas las aserciones de contenido, disponibilidad y precache.
- Typecheck y Offline quality reports estaban aprobados; regresión completa debe repetirse en el nuevo HEAD antes de fusionar #1264.


### Segunda incidencia CI PR #1264 — guardrails PT-BR con versión fija (10 dic 2026)

- La regresión completa reveló que la referencia antigua no estaba aislada en un solo test: doce pruebas de precache PT-BR (A2 U13-U30, B2 U1-U40 y bloques U19-U24) seguían exigiendo `bahasa-studio-v3.8.170`.
- Se actualizan exclusivamente las expectativas de versión a `v3.8.171`; se mantienen las aserciones de los assets y bloques curriculares. No se altera currículo, contenido, runtime ni audio.
- La primera corrección había actualizado el nombre del test A2 U13-U15, pero no su regex; esta segunda corrección alinea esa aserción y los once guardrails adicionales detectados por la ejecución completa.
- Repetir la regresión completa en el HEAD resultante; no fusionar hasta obtener todos los checks requeridos en verde.


## Continuidad Guardi — modularización y UX (10 dic 2026, actualización)

- PR #1248 integrada: secciones plegables accesibles del Path. Merge `a5af7c141f3f75a95b6a4037c7e7ea761c9e1850`; regresión y type checks SUCCESS.
- PR #1264 integrada: extracción del selector de idioma a `study-language-sheet.js`. Main en `217090d378f90060bdaacd525b309b27214694a2`; CI post-merge de regresión, type checks y Offline quality reports SUCCESS.
- PR #1263 dejó documentada la auditoría de #1264. Consulta actual: cero PR abiertas.
- La comparación manual TTS EN/IT/FR tuvo ejecuciones fallidas independientes; no confundirlas con la CI de las extracciones UX ni cambiar audio sin una tarea específica.
- Fase activa: Fase 2, modularización incremental de UI en `index.html`; UX móvil P0/P1 acordada ya implementada en varias microtareas. Fase 4, validación global/rendimiento/preparación Guardi 1.0, sigue pendiente.
- Microtarea 117: auditoría de solo lectura del selector de nivel completada. Siguiente microtarea 118: extraer `App.renderLearningLevelSheet()` a `learning-level-sheet-view.js`, preservando cálculo/selección en App, contratos ARIA, CSS y funcionamiento offline. Detalles y archivos afectados en `docs/UX_MODULARIZATION_STATE.md`.
- No renombrar el repositorio todavía; no modificar currículos, motores, audio, IndexedDB ni backup en esta extracción.


## Continuidad Guardi — microtarea 118 (10 dic 2026)

- PR #1265 extrae el selector de nivel a `learning-level-sheet.js`; rama `refactor/extract-learning-level-sheet-20261210`.
- Mantiene en App cálculo de progreso, nivel seleccionado, regla A2 y callback `selectLearningLevel`; conserva ARIA, disabled, CSS y action sheet.
- La revisión corrigió el guardrail de `tests/ui-redesign-phase-1.test.cjs` para que inspeccione el módulo nuevo en lugar de exigir la construcción de filas en `index.html`.
- La rama quedó sincronizada con el main posterior a #1266 y ambos documentos de continuidad reflejan microtarea 117 (auditoría) y 118 (extracción).
- CI del HEAD actualizado pendiente. No fusionar hasta que regresión, typecheck, Phase 4/5B, E2E, preview y Offline quality reports estén verdes.


## Continuidad Guardi — cierre microtarea 118 y siguiente auditoría (10 dic 2026)

- PR #1265 fusionada mediante squash tras completar regresión (118/118 pasos, SUCCESS) y JavaScript type checks (SUCCESS). No había reviews ni hilos de revisión pendientes; la rama estaba actualizada con main y mergeable.
- Commit de integración: `f32e152e72e52a27480b32041b5842891007a69e`. #1265 quedó cerrada como merged. La extracción añade `learning-level-sheet.js`, prueba unitaria y guardrails/precache; conserva en App la lógica de progreso, selección y bloqueo A2.
- El commit de main es el merge anterior. La consulta inmediatamente posterior no mostró todavía runs `push` publicados para ese SHA; verificar los checks post-merge cuando aparezcan antes de dar la validación global por cerrada.
- Siguiente trabajo: microtarea 119, auditoría de `App.renderAdaptiveRecommendation()`. Se observó que combina cálculo de recomendación/estadísticas, estados de varias tarjetas, construcción DOM y acciones asíncronas. Separar solo presentación en un módulo; mantener cálculos y orquestación de motores en App.
- No modificar recomendación adaptativa, reglas SRS, XP, currículo, navegación ni motores. Antes de extraer, definir un modelo visual preparado y un callback explícito para acciones; preservar IDs de hosts, estados hidden, textos, accesibilidad y comportamiento de reintento si una acción falla.
- La auditoría se registra en PR docs-only #1267 (rama `docs/audit-adaptive-recommendation-20261210`); la extracción posterior será una PR separada después de revisar esta frontera.
- Fase actual: Fase 2, modularización progresiva. Pendiente: extracción 119, más componentes UI acotados, auditoría global de rendimiento/accesibilidad/offline y preparación Guardi 1.0.


### Microtarea 119 — implementación de vista adaptativa (10 dic 2026)

- Rama `refactor/extract-adaptive-recommendation-view-20261210`; extrae el DOM a `adaptive-recommendation-view.js`; App conserva el cálculo, visibilidad y ejecución de acciones.
- Preserva los tres hosts, estado vacío, repaso singular/plural, foco de habilidad, ARIA, acción disabled y reintento ante error.
- Añade pruebas unitarias, guardrail adaptado, precache/preview y app-shell cache `v3.8.173`; audio cache intacta.
- Sin cambios deliberados a algoritmo adaptativo, SRS, XP, currículo, motores, navegación, persistencia ni audio. CI pendiente; no fusionar sin todos los checks verdes.


### Seguimiento CI — microtarea 119 (10 dic 2026)

- La primera regresión de #1268 detectó seis pruebas antiguas de caché del currículo pt-BR que aún fijaban `v3.8.172`; el Service Worker ya usa `v3.8.173`.
- Corrección aislada en #1269: actualizar únicamente esas seis aserciones de B2 U1-U3, B2 U31-U40 y U19-U24. No cambia currículo, runtime ni `AUDIO_CACHE_NAME`.
- #1268 permanece sin fusionar hasta que la corrección entre en su rama y la regresión completa vuelva a quedar verde.


## Continuidad Guardi — cierre PR #1268 y siguiente auditoría (10 dic 2026)

- PR #1268 (vista de recomendaciones adaptativas) fusionada en `main`; merge commit `5f7ef9150c92060a48f95a0497252f05ba2d7a86`. HEAD validado: `c302f1ae8dbd858f46e2d89cf65f3dac0a121667`.
- PR #1269 corrigió seis guardrails de versión de caché PT-BR y fue integrada en la rama de #1268 antes del merge final. Los tres checks del HEAD final de #1268 pasaron: regresión completa, typecheck y Offline quality reports.
- La extracción deja el DOM de recomendaciones en `adaptive-recommendation-view.js`; App conserva algoritmo, SRS, XP, visibilidad y orquestación de acciones. App-shell `v3.8.173`; `AUDIO_CACHE_NAME` intacta.
- Consulta posterior al merge: cero PR abiertas.
- Próxima auditoría iniciada: frontera de presentación de `App.updateStudyDashboard()`. No extraer el método completo: mantener en App normalización, cálculos, estado y persistencia; evaluar solo un renderer DOM que reciba un view-model. Pruebas estructurales relevantes: `tests/skill-profile-evidence.test.cjs` y `tests/xp-rewards.test.cjs`; lógica de dominio protegida por `tests/study-activity.test.cjs`.
- Pendiente antes de implementar: inventario de todos los consumidores DOM, estilos, guardrails, carga offline y artefacto preview. No tocar XP, racha, StudyActivity, StudyHistory, IndexedDB, backup ni audio.
- Fase activa: Fase 2 modularización incremental. Fase 3 UX móvil: revisión visual integrada y mejoras restantes. Fase 4: validación global, rendimiento y preparación Guardi 1.0.


## Guardi — microtarea 120: renderer del dashboard de estudio (10 dic 2026)

- PR #1271 extrae escrituras DOM de `App.updateStudyDashboard()` a `study-dashboard-view.js`.
- App conserva normalización, cálculos, umbral de diez intentos, resúmenes de habilidades/conversación, chip superior, historial, estado y persistencia. El módulo aplica el view-model al DOM.
- `study-history-view.js` continúa independiente; no se modifican StudyActivity/StudyHistory ni XP/racha.
- Módulo añadido a script loading, precache offline y preview; `AUDIO_CACHE_NAME` intacta. Tests unitarios del renderer y guardrails estructurales actualizados.
- PR #1271 fusionada el 10 dic 2026 (merge `693f1f951d4e61260f2d8007f9f8ccec18a08d69`). Regresión completa 119/119, E2E, evaluación, accesibilidad móvil, preview, typecheck y Offline quality reports: SUCCESS.
- Workflow auxiliar post-merge `compare-tts-en-it-fr.yml` reportó failure sin jobs devueltos por GitHub; queda como incidencia separada para diagnosticar, no como fallo de la validación de #1271.


## Guardi — auditoría microtarea 121: diccionario (10 dic 2026)

- Siguiente candidato: extraer solo la construcción DOM de `App.renderDict()` a `dictionary-view.js`; App mantiene idioma activo, adaptación y filtrado.
- Preservar `dictContainer`, `dictSearch`, idioma/locale, traducciones, ejemplos, pronunciación, escape y refresco tras guardar/eliminar lecciones personalizadas.
- Añadir tests del renderer, script loading, precache y preview; no modificar audio ni currículo. `AUDIO_CACHE_NAME` intacta.
- La microtarea 121 es solo auditoría; no hay implementación runtime ni PR de extracción todavía.
- Incidencia separada: workflow TTS `compare-tts-en-it-fr.yml` falló tras el merge de #1271 con cero jobs expuestos; investigar sin reejecutar generación pesada hasta conocer causa.
- Fase actual: Fase 2 modularización incremental; microtarea 120 integrada. Próximo paso: implementar extracción acotada del diccionario después de confirmar call sites y contratos de prueba.


## Guardi — microtarea 121: extracción del diccionario (10 dic 2026)

- Implementación en rama `refactor/extract-dictionary-view-20261210`: `dictionary-view.js` renderiza tarjetas mediante nodos DOM y `textContent`, con callback de pronunciación.
- App mantiene idioma, adaptación de currículo, filtrado y callback a AudioEngine. Los call sites de guardar/eliminar lecciones personalizadas permanecen.
- Test `tests/dictionary-view.test.cjs` cubre render, ejemplos, entradas incompletas, payload HTML tratado como texto y callback; workflow añade test, preview y precache.
- App-shell `v3.8.174`; `AUDIO_CACHE_NAME` no cambia. Sin modificación de audio ni currículo.
- CI pendiente; no fusionar hasta regresión, typecheck, E2E, preview y Offline quality reports verdes.
- Fase activa: Fase 2 modularización estructural, microtarea 121 en implementación/validación.

### Seguimiento de CI — microtarea 121 (10 dic 2026)

- Primera regresión del HEAD inicial de #1274: 896/908 pruebas aprobadas; 12 fallos únicamente por aserciones de caché obsoletas (`v3.8.173`).
- Causa aislada en 12 guardrails: seis bloques A2, cuatro bloques B2 y dos bloques U19-U24. Se actualizaron para comprobar `v3.8.174`, coherente con `service-worker.js`.
- HEAD corregido: `f2b38e64d015ec285e6a39377c090855cd4d7ad0`. Verificación por lectura de los 12 archivos: todos comprueban `v3.8.174`; no quedan referencias antiguas en esos guardrails.
- Type checks y Offline quality reports pasaron en el HEAD anterior. Falta ejecutar regresión y E2E sobre el HEAD corregido; no fusionar #1274 hasta disponer de CI verde en el HEAD definitivo.
- `AUDIO_CACHE_NAME` sigue siendo `guardi-audio-v2`; no se cambió audio, currículo ni comportamiento didáctico.

- Para validar el árbol corregido sin alterar la rama de trabajo de #1274, se creó la rama de validación `fix/dictionary-view-ci-validation-20261210` desde el HEAD corregido. La CI de regresión está configurada para ejecutarse en ramas `fix/**`; registrar aquí su resultado antes de integrar.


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


## Guardi — cierre de microtarea 124 y selección de microtarea 125 (10 dic 2026)

### Microtarea 124 — auditoría completada

- Se aplazó la extracción de `App.renderStudyLanguageSelector()`: `#studyLanguageTrigger` tiene escritores externos de `aria-label` en App y AudioEngine; `#studyLanguageFlag` también se actualiza desde más de un flujo. No modificar ese selector ni AudioEngine hasta definir propiedad única de atributos.
- Se inspeccionaron las fronteras ya extraídas y sus contratos. No repetir diccionario (#1275) ni navegación inferior (#1278).
- Siguiente frontera segura identificada: `App.updateJumpToCurrentVisibility()`, actualmente en `index.html`. Solo consulta el nodo actual, el estado activo de `#view-route` y su rectángulo para alternar `hidden` en `#jumpToCurrentUnitBtn`; no cambia estado curricular ni navegación.
- Consumidores confirmados: `App.scrollToCurrentUnit()`, `course-route-view.js` y el E2E `tests/learning-path-collapsible-sections.e2e.test.cjs`. El wrapper público de App debe conservarse.
- La extracción debe mover únicamente esa decisión/presentación DOM a `current-unit-jump-view.js`; no mover scroll, selección de unidad, apertura de secciones ni `switchView()`.
- Microtarea 125: implementar módulo puro/idempotente, prueba unitaria de casos con nodo/route/button ausentes y nodo visible/fuera de viewport; mantener el E2E de ruta plegable. Añadir script antes del controlador inline, incluir módulo en precache de Service Worker y en la lista explícita del artefacto preview; avanzar app-shell cache una versión y conservar `AUDIO_CACHE_NAME=guardi-audio-v2`.
- No tocar CSS, markup, eventos de scroll, currículo, audio, SRS, XP, IndexedDB v1 ni backup JSON v3. Sin dependencias nuevas.

**Fase actual:** Fase 2 — modularización incremental. Microtarea 124 completada; microtarea 125 seleccionada para implementación. Fase 3 — revisión visual UX móvil integrada — pendiente. Fase 4 — validación global, rendimiento y preparación Guardi 1.0 — pendiente.


## Guardi — microtarea 125 implementada en PR #1282 (10 dic 2026)

**Estado: implementación abierta; CI completada correctamente.**

- PR #1282: `refactor: extract current unit jump visibility view`.
- Nuevo `current-unit-jump-view.js`: encapsula solo la medición del nodo actual y la asignación de `#jumpToCurrentUnitBtn.hidden` según ruta activa y límites del viewport.
- `App.updateJumpToCurrentVisibility()` se conserva como wrapper público. App mantiene scroll, navegación, estado curricular y llamadas; `course-route-view.js` y el E2E existente siguen consumiendo el wrapper.
- Nuevo `tests/current-unit-jump-view.test.cjs`: ruta/botón/nodo ausentes, ruta inactiva, nodo visible y nodo parcial/fuera del viewport. Se conserva `tests/learning-path-collapsible-sections.e2e.test.cjs`.
- Añadido el test al workflow, módulo al artefacto preview y al precache del Service Worker. App-shell cache pasa a `bahasa-studio-v3.8.176`; `AUDIO_CACHE_NAME=guardi-audio-v2` no cambia.
- Alineadas seis pruebas de currículo PT-BR y la E2E de cache offline con la nueva versión.
- Sin cambios en markup, CSS, listeners, ARIA, scroll, currículo, SRS, XP, audio, IndexedDB v1 ni backup JSON v3.
- PR #1280, que documenta el cierre de auditoría 124, se fusionó tras CI verde (Regression SUCCESS; JavaScript type checks SUCCESS; Offline quality reports SUCCESS).
- En PR #1282, CI: Regression y JavaScript type checks en ejecución; Offline quality reports en ejecución al registrar esta actualización. No fusionar hasta CI verde y revisión del diff final.

**Fase actual:** Fase 2 — modularización incremental. Microtarea 124 cerrada; microtarea 125 implementada y en validación. Fase 3 — revisión visual UX móvil integrada — pendiente. Fase 4 — validación global, rendimiento y preparación Guardi 1.0 — pendiente.


## Guardi — cierre PR #1282 y diagnóstico post-merge (10 dic 2026)

### Microtarea 125 — estado actualizado

- PR #1282 está fusionada en `main` mediante squash; merge commit `b469474323c9df18c38fa0fcdb2fc68cca619f9d`. El módulo `current-unit-jump-view.js` ya forma parte de main.
- Estado de PRs abiertas del repositorio al revisar: 0.
- Validaciones post-merge asociadas al HEAD: JavaScript type checks SUCCESS; Offline quality reports SUCCESS; Regression tests FAILURE. La ejecución de retry de jobs fallidos fue solicitada y quedó en cola; verificar su resultado antes de cerrar la incidencia.
- Diagnóstico de Regression: en `tests/learning-screen-phase-4.e2e.test.cjs:643`, la prueba “Learn pending review card fits one compact row and disappears when the queue is empty” falla porque `#adaptiveRecommendationLearn.isVisible()` devuelve false tras llamar `App.renderAdaptiveRecommendation({ dueCount: 18, ... })`. Las otras cinco pruebas de este archivo pasan; los tests de calidad local reportan 908/908 y el conjunto autónomo 21/21.
- El código de App calcula la visibilidad de esa tarjeta a partir de `AdaptiveLearning.normalizeSrsCount(input.dueCount) > 0` y delega el render a `AdaptiveRecommendationView`. El renderizador consulta `[data-adaptive-recommendation]`, actualiza `host.hidden` y construye el contenido. El host existe dentro de `#view-route`, que es el destino de la navegación “Aprender”.
- Causa raíz aún no confirmada. Próximo paso: instrumentar/reproducir la prueba aislando disponibilidad de globals, estado del host (`hidden`), estado de `#view-route.active` y errores de consola. No cambiar el renderizador ni debilitar la aserción hasta localizar la causa.
- El workflow manual de comparación TTS EN/IT/FR también terminó FAILURE en una ejecución independiente; el conector no devolvió jobs para ese run, por lo que su causa no está diagnosticada. No atribuirlo a PR #1282 ni a la extracción de UI.
- No iniciar otra extracción del frontend hasta cerrar la validación de la tarjeta y revisar el workflow TTS por separado. No tocar audio de producción, Service Worker, caché de audio, IndexedDB ni backups.

**Fase actual:** Fase 2 — modularización incremental; microtarea 125 integrada. Fase 3 — revisión visual UX móvil pendiente de cierre. Fase 4 — validación global en curso, con incidencia E2E pendiente y comparación TTS por diagnosticar.


## Actualización — retry de regresión y cierre documental (10 dic 2026)

- El retry del workflow `Regression tests` (run `48504587757`) terminó **SUCCESS**: job `test` completado y job `Offline quality reports` también SUCCESS. El retry ejecutó satisfactoriamente la prueba Phase 4 que había fallado en el primer intento, junto con los demás pasos del job.
- PR #1283 (documentación de hallazgos) fue fusionada mediante squash; merge commit `9724327235ddc17ea64e426e5180a2bc6e6672f4`. Repositorio sin PR abiertas al último chequeo.
- Interpretación actual: fallo inicial probablemente intermitente, pero no se declara causa raíz ni se modifica el test. Mantener observación en la siguiente ejecución de Regression; si reaparece, instrumentar DOM/globals/consola antes de tocar runtime.
- El workflow manual TTS EN/IT/FR sigue sin diagnóstico: tres runs consultados no exponen jobs/logs a través del conector. No alterar muestras ni audio de producción.

**Fase actual:** Fase 2 — microtarea 125 integrada; próxima extracción puede reanudarse con un cambio aislado y CI obligatorio. Fase 3 — UX móvil pendiente de cierre. Fase 4 — validación global continúa; TTS manual pendiente de diagnóstico.


## Actualización — cierre CI #1284 y selección de microtarea 126 (10 dic 2026)

- PR #1284 fusionada mediante squash tras CI completo verde. Merge commit `cd5577f2ce16d91f8145954ddc867a238da02692`. Regression `test` SUCCESS; Offline quality reports SUCCESS; JavaScript type checks SUCCESS. E2E Phase 4 y E2E general completaron satisfactoriamente en este run.
- La incidencia E2E observada después de #1282 pasó en el retry y también en la CI de #1284. Se conserva como intermitencia probable, sin causa raíz probada; no cambiar la aserción ni el runtime por ese incidente.
- **Microtarea 126 seleccionada:** extraer solo la presentación de `App.updateStorageStatus()` a `storage-status-view.js`. La función actual actualiza `#localLessonsStatus` con el conteo de `CustomLessons.units` y el título explicativo. App conserva el wrapper y el acceso al estado.
- Consumidores confirmados: `App.checkNetwork()`; `AIGen.save()` y `AIGen.remove()` llaman explícitamente `App.updateStorageStatus()` después de persistir cambios. No mover esas llamadas ni la gestión de CustomLessons/DB.
- Alcance previsto: nuevo módulo de vista, script tag después de los módulos visuales, entrada en precache del Service Worker, incremento app-shell `v3.8.177`, pruebas unitarias del módulo y guardrail de `tests/regression.test.cjs`; incluir el archivo en el artefacto de preview PR. No tocar audio, audio cache, IndexedDB, backups, currículo, SRS ni lógica de persistencia.
- Antes de implementar: localizar el workflow que define la lista del artefacto preview y añadir el módulo a esa lista. CI completa será obligatoria antes de merge.
- PR abiertas: 0 tras fusionar #1284 al último chequeo.

**Fases:** Fase 2 — microtarea 125 integrada; microtarea 126 preparada para extracción aislada. Fase 3 — UX móvil pendiente de cierre. Fase 4 — validación global en curso; workflow TTS manual EN/IT/FR sigue separado y sin diagnóstico accesible.


## Guardi — microtarea 126: extracción de estado de lecciones locales (10 dic 2026)

- Verificación post-merge de #1282: Regression tests retry run `48504587757` SUCCESS (incluidos Phase 4 E2E y browser E2E); JavaScript type checks SUCCESS; Offline quality reports SUCCESS.
- La comparación TTS EN/IT/FR continúa fallando en runs independientes `48504585487`, `48505158180` y `48505211947`; el conector no expone jobs/logs útiles. Mantenerla separada: no tocar muestras ni audio de producción.
- Microtarea 126 implementada en rama `refactor/storage-status-view-20261210`: nuevo `storage-status-view.js` recibe documento y conteo; App conserva `updateStorageStatus()` como wrapper y las llamadas de `checkNetwork()`, `AIGen.save()` y `AIGen.remove()` no se mueven.
- Se conservan exactamente los textos singular/plural y el título; test nuevo cubre conteos 0/1/3, host ausente y contrato de delegación.
- Módulo añadido al entrypoint, precache del Service Worker y lista de archivos del preview estático; app-shell cache avanza a `v3.8.177`. `AUDIO_CACHE_NAME=guardi-audio-v2` permanece intacta.
- No se modifica persistencia, IndexedDB, currículo, SRS, XP, navegación ni audio. PR y CI pendientes; no fusionar hasta regresión completa, type checks, quality reports, E2E y preview verdes.

**Fases:** Fase 2 — microtarea 126 implementada en rama, pendiente de CI y merge. Fase 3 — revisión UX móvil pendiente. Fase 4 — validación global en curso; workflow TTS manual EN/IT/FR continúa como incidencia independiente.


## Cambio de prioridad arquitectónica — auditoría de peso inicial (10 dic 2026)

El usuario señala correctamente que la modularización de vistas no resuelve el mayor cuello de botella: el payload curricular sigue inline en `index.html`. Se eleva esta deuda por encima de nuevas extracciones menores de UI.

### Hallazgos medidos en main (antes de integrar PR #1287)

- `index.html`: 1,930,113 caracteres y 20,615 líneas.
- El bloque `CourseData` comienza en línea 895 (offset 75,680) y el bloque B1/B2 termina antes de `/* 3. AUDIO Y AUDIO FALLBACK */` en línea 18,080 (offset 1,762,749): aproximadamente 1,687,069 caracteres permanecen inline.
- `GUIDED_WRITING_CHECKLISTS` comienza en línea 628. También hay datos auxiliares fuera de `CourseData`, por ejemplo `LEGACY_SRS_ID_ALIASES` después del bloque curricular. Inventariar y clasificar antes de mover; no mezclar contenido didáctico con compatibilidad de SRS.
- El objeto `App` ocupa aproximadamente 79,040 caracteres desde `const App = {` (línea 19,356) hasta su cierre. Es una segunda prioridad, posterior al currículo.
- `#learning-phase-5b-overrides` está en el head (línea 26) y fuerza `#0067C6`; `styles.css` todavía declara `--brand-red: #c92a40`. Hay dos fuentes de verdad para el tema.
- El bootstrap actual obtiene `Object.keys(activeLanguageConfig.curriculum)` y carga todos esos niveles en paralelo con `CurriculumLoader.load()`. Por tanto, añadir B1/B2 al registro sin cambiar la política de carga haría que se descargaran ambos en el arranque. La extracción por sí sola no garantiza lazy loading.

### Orden aprobado para el trabajo siguiente

1. **Microtarea 127 — Indonesian B1/B2 externalization and lazy loading (prioridad máxima).** Reutilizar el patrón manifest/block ya soportado por `CurriculumLoader`: `languages/id/curriculum/b1/index.js`, `b2/index.js` y bloques de unidades. Mantener IDs, orden, textos, ejercicios, aliases, syllabus, checklists y estado de publicación. Diseñar carga bajo demanda para no cargar B1/B2 al iniciar A1/A2 ni descargar el nivel completo si el manifiesto permite cargar bloques por unidades. Primero inventario, snapshots/hash y pruebas de equivalencia; luego extracción mecánica. No regenerar ni corregir contenido en este movimiento.
2. Revisar `App.init` y las rutas de cambio de nivel para resolver solo el nivel/unidades necesarias; preservar progreso, desbloqueo B1/B2, navegación, búsqueda, diccionario, SRS, backup/restore y modo offline.
3. Añadir pruebas de carga diferida: inicio indonesio no solicita B1/B2; seleccionar B1/B2 carga manifiesto y solo bloques necesarios; reintentos offline, caché y vuelta a nivel ya cargado; igualdad semántica del currículo extraído.
4. Actualizar Service Worker/preview de forma que la shell no precargue accidentalmente los grandes bloques B1/B2. Confirmar qué contenido es runtime-cached y qué debe estar disponible offline después de visitarlo; no sacrificar el contrato offline.
5. **Microtarea 128 — mover el controlador App a `app.js`** después de estabilizar el loader. Mantener dependencias, globals y orden de inicialización; introducir el script externo sin alterar contratos globales.
6. **Microtarea 129 — consolidar tema.** Mover `#learning-phase-5b-overrides` a `styles.css` (o archivo importado), unificar tokens en azul y retirar `--brand-red`/restos rojos solo tras buscar todos los consumidores y comparar capturas/contraste.
7. **Microtarea 130 — desacoplar eventos.** Inventariar `onclick` por grupos y migrar a delegación/listeners con data-actions, conservando accesibilidad y handlers de módulos; no hacer reemplazo global masivo.
8. **Microtarea 131 — UX responsive**: revisar stacking de topbar y chips a 320/360/375 px, y claridad ruta → unidad → lección.

### Gate de seguridad curricular

- Antes de extracción: contar unidades/lecciones/vocabulario/ejercicios y producir hash canónico por nivel y snapshots de los manifiestos y auxiliares.
- Después: comparar estructura y contenido profundo con la fuente; cero cambios no intencionales en texto, IDs, número/orden de unidades, ejercicios, respuestas, aliases o checklist.
- Ejecutar validador curricular, regresión, type checks, tests del loader, E2E de ruta/nivel, backup/restore y tests offline. PR pequeño y CI completa verde antes de merge.
- Medir bytes de `index.html`, bytes iniciales transferidos y solicitudes de red en cold start; el criterio es que B1/B2 no formen parte del payload inicial de A1/A2.
- No tocar audio de producción ni `AUDIO_CACHE_NAME=guardi-audio-v2` salvo necesidad demostrada por tests offline.

**Fases actualizadas:** Fase 2 — modularización continúa, pero se prioriza la separación de datos curriculares y carga diferida antes de nuevas vistas. Fase 3 — UX móvil pendiente. Fase 4 — rendimiento/cold start y validación offline pasan a ser gates explícitos. La extracción visual de estado de lecciones locales ya está integrada en main (commit bd7f5098). #1287 fue fusionada mediante squash (commit `bd7f5098`); #1286 y #1288 se cerraron como duplicadas sin merge; #1289 se cerró al detectar que repetía esos cambios. PR #1290 contiene solo el guardrail adicional de integración. La microtarea 127 (currículo indonesio y lazy loading) sigue siendo la siguiente prioridad técnica.


## Corrección de continuidad — PR #1287, guardrail y regresión móvil (10 dic 2026)

- Estado confirmado por GitHub: **#1287 sí está fusionada** en `main`, commit `bd7f5098b6192262647eb4fce391dcef3fb5dd8c`. #1286 y #1288 quedaron cerradas como duplicadas, sin merge. PR #1290 añadió el guardrail de integración y se fusionó en `main` mediante `6c40148787f9ca747195f9d9a507964c6590025c`.
- La validación post-merge inicial `48513328958` falló en Phase 4 porque la prueba esperaba que el texto visible fuese siempre `0 días` y `Meta: 0/30 XP`. El runtime compacta intencionalmente esos chips a `0` y `0/30 XP` en anchos de hasta 380 px; `applyTopbarChipLabels()` conserva las etiquetas completas en `data-full-label`, `aria-label` y `title`. Los retries `48513411669` y `48514361002` terminaron SUCCESS, pero no corrigen que la aserción original no representaba el comportamiento compacto.
- PR #1292 quedó fusionada (commit `19e7c867373a6fac83919be4379800bc4210412e`). `tests/learning-screen-phase-4.e2e.test.cjs` ahora comprueba texto compacto a 360 px, texto completo a 390/412 px y etiquetas accesibles completas en todos los tamaños; espera también a que se actualice el texto tras cada cambio de viewport. No cambia el UI ni debilita los gates visuales. Type checks, Regression y Offline quality reports: SUCCESS en el HEAD final.
- Microtarea 127 continúa como siguiente prioridad. La auditoría inicial cuantificó el bloque B1/B2 y registró dependencias de ruta, SRS, backup, tap translation, tooling y offline en `docs/UX_MODULARIZATION_STATE.md`. Todavía no hay cambios curriculares de runtime.

**Fases:** Fase 2 — microtarea 126 integrada; microtarea 127 en auditoría de integridad y diseño de carga diferida. Fase 3 — UX móvil pendiente de cierre. Fase 4 — rendimiento/cold start y validación offline en curso.


## Microtarea 127 — baseline de integridad en preparación (10 dic 2026)

- Se añadió un test temporal de diagnóstico en `tests/curriculum-extraction.test.js` que extrae B1/B2 mediante los helpers actuales y emite SHA-256 canónicos, conteos, IDs y tipos de ejercicios.
- Objetivo inmediato: capturar fingerprints del currículo inline antes de moverlo; fijar hashes/conteos en un archivo pequeño de baseline y convertir el test diagnóstico en aserciones permanentes. No se ha modificado ningún dato curricular ni código de runtime.


## Microtarea 127 — baseline B1/B2 fijado (10 dic 2026)

- En PR #1293, la prueba de extracción deja de imprimir fingerprints temporales y fija SHA-256, bytes JSON canónicos, conteos, IDs secuenciales, vocabulario único, ejercicios de traducción y distribución de tipos.
- Baseline fuente inline (antes de externalizar):
  - B1: SHA-256 `08399aca0a3da4cf7bf76df250ac7394694fdc07c27324523e864b97afa44510`; 448,433 bytes JSON canónicos; 50 unidades, 250 lecciones, 1,022 ejercicios, 241 entradas de vocabulario (224 IDs únicos), 229 ejercicios `translate_es_id`.
  - B2: SHA-256 `992b9a4ccfa4f21da79f7480ac46e781e02923b9d7781e47af4b39fa71739a1b`; 562,544 bytes JSON canónicos; 60 unidades, 300 lecciones, 990 ejercicios, 74 entradas de vocabulario (70 IDs únicos), 256 ejercicios `translate_es_id`.
- Distribución de tipos también queda fijada en `tests/curriculum-extraction.test.js`; los IDs deben ser exactamente `b1_u1..b1_u50` y `b2_u1..b2_u60`.
- La CI del HEAD previo de #1293 (antes de fijar los valores) pasó Regression y JavaScript type checks; el commit que fija los hashes requiere una nueva CI en su HEAD exacto antes de merge.
- No se han modificado datos curriculares ni runtime. Siguiente: tras CI verde, integrar #1293; después diseñar y probar metadatos de unidades, vocabulario/referencias, orden y contrato offline de la carga diferida. No iniciar aún la extracción mecánica.

**Fases:** Fase 2 — microtarea 127, baseline de integridad fijado en rama y pendiente de CI/merge. Fase 3 — revisión UX móvil pendiente. Fase 4 — carga inicial y contrato offline pendientes de implementación y medición.


## Microtarea 127 — contrato lazy confirmado (10 dic 2026)

- Inspección directa del runtime confirma que `CurriculumLoader.loadUnits()` ya implementa carga por bloques y memoiza scripts; reutilizarlo en vez de crear otro loader.
- Riesgo principal confirmado: `App.init()` carga sincrónicamente todos los niveles de `LanguageManager` mediante `CurriculumLoader.load()`. Añadir B1/B2 al registro sin cambiar ese flujo los descarga en el arranque.
- Riesgo de integración adicional: `getLevels()`, selector, progreso, diccionario/SRS y reglas de desbloqueo esperan arrays completos en `CourseData.levels`. La próxima PR de runtime debe introducir descriptores ligeros y carga asíncrona al seleccionar B1/B2; el arranque no debe consultar sus bloques.
- Los manifiestos existentes de EN/PT-BR son el patrón vigente. `loadUnits()` requiere `unitNumber`; las unidades inline ID se identifican por `b1_uN`/`b2_uN` y no incluyen actualmente ese campo. Añadir metadato derivado y validado al empaquetar, sin cambiar los IDs.
- Se documentó el contrato, estrategia de caché offline y gates en `docs/UX_MODULARIZATION_STATE.md`. No se ha cambiado runtime ni contenido curricular.
- PR #1293 sigue abierta y mergeable. El conector no reporta runs ni status checks para su HEAD final `5b5b198ba5a072fdcfd16875a5b7d7160daaa743`; no se fusionará hasta obtener validación final real.

**Siguiente microtarea:** preparar una PR separada para el nivel ligero y selección asíncrona, con pruebas primero; después externalizar B1/B2 usando el baseline ya fijado.

**Fases:** Fase 2 — baseline y contrato de carga diferida documentados; PR #1293 pendiente de CI/merge. Fase 3 — UX móvil pendiente. Fase 4 — implementación de lazy loading aún no iniciada; arquitectura y gates definidos.


## Microtarea 128 — contrato explícito de niveles iniciales (10 dic 2026)

- PR #1293 (baseline SHA-256 B1/B2) ya está fusionada en `main`.
- `LanguageManager` permite declarar `initialLevels`, validando que sea una lista no vacía, sin duplicados, que incluya A1/A2 y esté contenida en los niveles registrados.
- Indonesio declara explícitamente A1/A2 como niveles de arranque. `App.init()` respeta esa lista; los demás idiomas conservan el comportamiento anterior de cargar todos los niveles registrados si no declaran `initialLevels`.
- Esto prepara la futura incorporación de rutas B1/B2 indonesias sin convertirlas accidentalmente en solicitudes de arranque. Todavía no externaliza B1/B2 ni reduce por sí solo los bytes de `index.html`.
- Pruebas añadidas para el contrato de configuración y la selección de niveles de arranque. Se corrigió una inferencia de tipos inicial y la nueva rama está basada directamente en el `main` actualizado para evitar conflictos con el merge del baseline.

**Límite deliberado:** esta microtarea es una protección de arquitectura, no se presenta como optimización de cold start terminada. La reducción real de transferencia llegará al reemplazar los arrays B1/B2 inline por descriptores y cargarlos al seleccionar el nivel.

**Fases:** Fase 1 — baseline B1/B2 fusionado en #1293. Fase 2 — contrato de niveles iniciales implementado; selección asíncrona y estados de carga aún pendientes. Fase 3 — extracción curricular aún pendiente. Fase 4 — caché offline y medición pendientes.


## Update 2026-12-10 — Indonesian B1/B2 extraction handoff

PR #1296, #1297 and #1298 are merged. B1/B2 are still inline in `index.html`; extraction and initial-payload reduction are not complete. The verified compatibility blockers, file layout, safe execution order and extraction invariants are documented in [INDONESIAN_B1_B2_EXTRACTION_HANDOFF.md](./INDONESIAN_B1_B2_EXTRACTION_HANDOFF.md). Do not remove inline data until the SRS, progress, dictionary, tap-translation, backup and offline consumers have been migrated and tested.


## Microtarea 131 — índice compacto de metadatos integrado (10 dic 2026)

- PR #1300 fue fusionada por squash en `main`: commit `7a378b856646031cec60be2aab7daa33f77d0258`.
- CI del HEAD exacto `2d5bc72e775827bdaf485382fd34f268d8d2cdc1`: JavaScript type checks SUCCESS; Regression tests SUCCESS. Los dos jobs de regresión (Offline quality reports y test) finalizaron correctamente.
- Archivos integrados: `scripts/build-indonesian-metadata-index.mjs`, `tests/indonesian-metadata-index.test.mjs`, `package.json` y handoff. No cambió runtime, `index.html`, SRS, diccionario, backups ni Service Worker.
- El generador produce schema v1 desde A1/A2 externos y B1/B2 inline usando los extractores canónicos. Conserva IDs, aliases, metadata, variantes de capitalización/traducción/ejemplos y candidatos authored `translate_es_id`; rechaza headwords realmente conflictivos. El índice aún no se consume desde la app y no se afirma reducción de payload.
- Auditoría de consumidores confirmada: `tap-translation.js` usa vocabulario de `getLearningLevels()` y recorre `CourseData.levels` para fallback de frases indonesias; `App.validateBackup()` necesita conocer IDs de todos los niveles; SRS, diccionario, métricas de vocabulario y `buildUnitLessons()` dependen de datos B2 aunque no estén hidratados.
- La próxima integración no debe conectar el JSON directamente a un consumidor sin definir primero un contrato de lookup por ID y resolución de variantes según nivel/unidad. Mantener adaptadores actuales para A1/A2 y garantizar que una entrada SRS de B2 se pueda validar/resolver sin cargar ejercicios ni bloques curriculares.
- Próximo orden: (1) medir y registrar conteos/bytes del índice completo en una ejecución reproducible; (2) añadir API/fixture de metadata de vocabulario con pruebas de IDs y variantes; (3) adaptar backup y SRS para lookup síncrono sobre metadata ya disponible; (4) adaptar tap-translation con índice de frases y preservar fallback B2 U1–U60; (5) solo entonces reemplazar B1/B2 inline por descriptores y bloques externos, con baseline SHA-256 intacto.

**Fases actualizadas:** Fase 1 contratos e integridad — completada. Fase 2 loader y selección asíncrona — preparada, falta contrato de nivel ligero para todos los consumidores. Fase 3 índice compacto — builder y tests integrados; consumo runtime pendiente. Fase 4 adaptación SRS/diccionario/backups/traducción — pendiente. Fase 5 extracción física B1/B2 — pendiente. Fase 6 caché offline — pendiente. Fase 7 medición de cold start y regresión integral — pendiente.


## 2026-12-11 — Índice canónico A1–B2 medido; PR #1303 integrada

- PR [#1303](https://github.com/luisequeira612-commits/bahasa-studio/pull/1303) fusionada por squash en `main`, commit `61b8ec75e1dd873fa2b3b09867b518d257f7397b`. Se corrigió la instalación npm del workflow para no depender de un lockfile inexistente.
- CI del HEAD exacto `1589d74809107c5e3f83227c396c80691fe594d4`: generación del índice, JavaScript type checks y Regression tests finalizaron `success`; Regression incluyó pruebas browser E2E y Offline quality reports.
- Artefacto real `indonesian-metadata-index.json`: 468.044 bytes sin comprimir (ZIP de 77.497 bytes), 1.047 IDs de vocabulario únicos y 1.105 candidatos `translate_es_id`. Pares origen-destino distintos: 800; candidatos con origen/destino vacío: 0.
- Distribución de vocabulario: A1 309, A2 492, B1 194, B2 52. Distribución de candidatos: A1 364, A2 256, B1 229, B2 256.
- Hay 47 IDs referenciados desde más de un nivel y 74 registros con referencias múltiples; deben preservarse las referencias, variantes de traducción y ejemplos. El artefacto es inventario de metadatos, no contenido de lecciones ni runtime.
- Sin cambio en `index.html`: reducción real de payload inicial = 0 bytes. B1/B2 siguen inline. Próximo trabajo: definir e implementar un lookup de metadatos compacto con ID lookup síncrono para backup, lookup por ID para SRS y acceso separado a candidatos de traducción. No cargar 468 KB completos en el arranque ni cambiar todavía consumidores.
- PR #1303 está fusionada y no quedan PR abiertas en la consulta posterior al merge.
