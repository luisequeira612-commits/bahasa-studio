# Guardi — plan de migración online-first y Android

**Estado:** dirección aprobada el 25 de diciembre de 2026. Las fases no se consideran implementadas por estar documentadas. Cada fase se ejecutará en una PR pequeña con pruebas y revisión del repositorio real.

## Objetivo
Retirar el requisito de estudio completamente offline, conservar el progreso local y preparar una aplicación Android mantenible. No romper cursos publicados, IndexedDB v1 ni copias de seguridad JSON v3.

## Reglas
- Leer código y pruebas reales antes de cada fase.
- Reutilizar auditorías y decisiones anteriores.
- Una PR por fase o cambio cohesivo.
- No fusionar con CI rojo ni sin verificar el HEAD exacto.
- No borrar contenido curricular, audio ni progreso como parte de retirar el modo offline.
- No introducir backend, cuentas ni sincronización multidispositivo.
- No introducir Rust sin mediciones.
- El flujo de trabajo debe poder gestionarse desde GitHub móvil y GitHub Actions, sin depender de Android Studio instalado en el teléfono.

## Fases

### Fase 0 — documentación y línea base
- [x] Registrar la decisión online-first.
- [x] Definir arquitectura objetivo y compatibilidad.
- [x] Revisar workflows, pruebas y estado real de cachés.
- [x] Registrar línea base reproducible de CI, tamaño del shell y carga.

**Línea base (25-12-2026):** Regression #8453 y JavaScript type checks #4571 pasaron sobre HEAD `e0bdf70dafa4b6c87325982fb76ac85e5fdc60fe` (PR #1337). En `main` tras el merge: `index.html` 220.702 bytes; `service-worker.js` 21.644 bytes; `audio-engine.js` 15.999 bytes; `curriculum-loader.js` 22.841 bytes; `audio/manifest-multilingual.json` 3.556.933 bytes. Son tamaños UTF-8 sin compresión, no mediciones de transferencia ni rendimiento móvil. La ocupación real de Cache Storage depende del dispositivo y sigue sin medirse.
**Aceptación:** la documentación distingue comportamiento actual de objetivo futuro.

### Fase 1 — auditoría de dependencias offline
- [x] Inventariar Service Worker, offline-audio-manager.js, Cache API, precargas y pruebas offline.
- [x] Identificar qué código es exclusivamente offline y qué sirve para rendimiento, instalación o actualización.
- [x] Trazar IndexedDB y separar progreso/historial/preferencias de caché regenerable.
- [x] Trazar copias JSON v3 y validadores.
- No modificar runtime en esta fase.
**Aceptación:** inventario con rutas, consumidores, riesgos y propuesta de retirada.

### Fase 2 — contrato de carga online
- [x] Definir estados de carga, error, timeout y reintento para cursos y recursos.
- [x] Confirmar que currículos estáticos se cargan bajo demanda desde el hosting actual.
- [x] Evitar que los bloques curriculares formen parte del precache del Service Worker.
- [x] Añadir pruebas para red lenta/timeout, desconexión, error HTTP y recuperación sin tocar progreso.
- [x] Mantener mensajes claros cuando no haya conexión.
**Aceptación:** cursos publicados se cargan online y los fallos de red no corrompen el progreso.

### Fase 2B — retirar Gemini del runtime
- [x] Auditoría inicial: integración opcional localizada en el tutor de `index.html`; no era dependencia del cargador curricular ni de los ejercicios.
- [x] Identificados cliente, clave opcional en IndexedDB, controles y pruebas/workflow asociados.
- [x] Eliminados la llamada remota, la configuración y la lectura/escritura de claves.
- [x] Retirados el cliente, sus pruebas específicas y referencias del workflow.
- [x] Sustituida la pantalla de chat por ayuda local con accesos al curso y al diccionario.
- [x] La inicialización elimina únicamente `settings/geminiApiKey`; no cambia el esquema, otros ajustes, progreso ni JSON v3.
- [x] Actualizadas pruebas E2E y pruebas de migración; la política de terceros ya prohíbe dependencias de IA durante el estudio.
- [x] La IA queda fuera del runtime publicado y puede seguir utilizándose como herramienta interna de desarrollo/revisión.
**Aceptación:** sin llamadas ni dependencias de IA en el runtime; ayuda local honesta y probada; estudiar no requiere IA ni cuentas externas.

### Fase 3 — retirar el requisito offline
- [x] Retirar el manifiesto multilingüe de 3,56 MB del precache y del arranque; resolver clips por hash y formato determinista configurado por idioma.
- [x] Solicitar el inventario SHA-256 solo al reproducir el primer clip del idioma y conservar la verificación antes de cachear audio.
- [x] Retirar la precarga de módulos/vistas del shell durante la instalación; conservar caché dinámica solo después de solicitudes reales.
- [x] Limitar la caché dinámica del shell a 100 recursos y la caché de audio a 100 clips por idioma; actualizar recursos reinsertándolos al final y recortar entradas antiguas.
- [x] Mantener los bloques curriculares `languages/*/curriculum/` en red (`no-store`), sin Cache Storage.
- [x] Revisar expiración por antigüedad: no añadir TTL genérico; la caché de app se revalida por red y tiene límite FIFO, el audio se verifica por SHA-256 y las copias legacy sin inventario se conservan hasta poder verificarlas.
- [x] Retirar la gestión de descargas manuales de audio, su interfaz y módulo; conservar clips y cachés oportunistas usadas por la reproducción.
- Mantener únicamente caché acotada para rendimiento/actualización si aporta valor medible.
- No borrar IndexedDB ni backups.
- Actualizar textos para no prometer estudio offline.
**Aceptación:** conexión requerida para contenido y lecciones; progreso y preferencias persisten localmente; la desconexión no provoca pérdida de datos.

### Fase 4 — estabilizar y modularizar
- Separar carga de cursos, progreso, audio, navegación y UI mediante contratos claros.
- Evitar duplicar reglas de negocio entre web y Android.
- Añadir pruebas de regresión antes de mover lógica.
- Preservar catálogo y contenido curricular.
**Aceptación:** módulos con responsabilidades claras y pruebas de regresión.

### Fase 5 — migración gradual a TypeScript
- Convertir módulos aislados, empezando por contratos, datos y servicios puros.
- Activar strict por etapas, no mediante un cambio masivo.
- No reescribir todo index.html de una vez.
- Mantener interoperabilidad temporal con JavaScript.
**Aceptación:** cada módulo migrado compila con tipos útiles y conserva sus pruebas.

### Fase 6 — Android con Capacitor
- Crear proyecto Android mínimo y reproducible mediante CI.
- Configurar identificador, permisos mínimos, navegación segura y ciclo de vida.
- Mantener la web como base compartida al inicio.
- Compilar APK mediante GitHub Actions y comprobar instalación en un Android real.
**Aceptación:** APK instalable y flujo principal verificado en dispositivo.

### Fase 7 — TTS nativo con Kotlin
- Implementar un puente pequeño para Android TextToSpeech.
- Detectar motores y voces disponibles por idioma.
- Priorizar Google Speech Services cuando esté instalado y ofrezca voz compatible.
- Manejar idiomas ausentes y permitir abrir ajustes/instalación con intervención del usuario.
- Mantener fallback web en navegador.
- Retirar Kokoro/Piper del runtime solo tras comprobar sustitución y cobertura.
**Aceptación:** prueba de voz por idioma en Android real y estados de error claros.

### Fase 8 — evaluación opcional de Rust
- Perfilar CPU, memoria y latencia en dispositivo real.
- Identificar un componente aislado con cuello de botella medido.
- Comparar TypeScript/Kotlin con un prototipo Rust.
- Incorporar Rust solo si la mejora compensa FFI, compilación y mantenimiento.
**Aceptación:** benchmark reproducible; es válido concluir que Rust no hace falta.

### Fase 9 — endurecimiento y publicación
- Ejecutar regresión completa y pruebas de migración/restauración.
- Verificar IndexedDB y JSON v3.
- Revisar tamaño APK, permisos, consumo y errores de red.
- Probar actualización desde una versión anterior.
- Publicar candidata y documentar limitaciones.
**Aceptación:** CI verde, instalación/actualización verificadas y sin pérdida de progreso.

## Estado actual conocido al crear el plan
- La aplicación publicada sigue siendo una PWA estática.
- service-worker.js contiene precarga amplia de shell, currículos y audio, además de cachés específicas.
- README.md describe estudio offline después de descargar recursos.
- El audio combina clips pregenerados con speechSynthesis como respaldo según el idioma.
- IndexedDB v1 contiene progreso y otros datos persistentes.
- Las copias de progreso usan JSON v3.
- No hay backend de cuentas ni sincronización automática.
- Capacitor y un puente Kotlin todavía no están implementados.

Estos puntos deben comprobarse de nuevo al iniciar cada fase; no sustituyen una auditoría.

## Registro de decisiones
- 2026-12-25 — Aprobado: retirar el requisito de funcionamiento completamente offline; Guardi será online-first.
- 2026-12-25 — Conservar progreso/preferencias locales y backups; no introducir cuentas o sincronización sin aprobación independiente.
- 2026-12-25 — Dirección tecnológica: TypeScript para lógica/interfaz compartida, Kotlin para integración Android y Rust solo si las mediciones justifican un componente aislado.
- 2026-12-25 — Aprobado y ejecutado en la fase 2B: retirar Gemini del runtime; mantener IA solo como herramienta de desarrollo/revisión.
- 2026-12-25 — Fase 3A: retirar la descarga manual de audio sin borrar clips, créditos, motor TTS ni cachés de reproducción.
- 2026-12-25 — Fase 3B: retirar la carga global del manifiesto de audio; reproducir con formato por idioma y cargar hashes bajo demanda.
- 2026-12-25 — Fase 3C: retirar la precarga del shell; el Service Worker conserva solo caché dinámica de recursos solicitados.
- 2026-12-25 — Fase 3D: limitar a 100 recursos de app y 100 clips de audio por idioma; preservar copias legacy no verificables.
- 2026-12-25 — Fase 3E: los bloques curriculares se sirven online con `no-store`; no se convierten en descargas offline al visitar lecciones.

- 2026-12-25 — Fase 3F: revisión de expiración; se conserva el límite FIFO y la revalidación de recursos, la integridad SHA-256 del audio y la política de no borrar cachés legacy no verificables.

## 2026-12-25 — Fase 4: primeras extracciones pequeñas

- PR #1347 extrajo el registro de respuestas escritas a `written-response.js`, conservando su clave y límite de almacenamiento.
- PR #1348 extrajo la fusión pura de registros SRS a `srs-records.js`; Regression (64 pasos), TypeScript y quality reports pasaron antes de fusionar. Merge: `8b296943bf41c77ee65495c369dbba925b245f92`.
- Siguiente extracción acotada: utilidades puras de barajado de ejercicios a `exercise-shuffle.js`. No mover generación curricular ni lógica de progreso en esta tarea.

- PR #1349 fusionada como `93f5842b738f9e738ac1c551396f3dbf13b45fac` tras Regression (64 pasos), TypeScript y quality reports verdes en HEAD `11832d31e7644d055a764246976eedee4ccb90ea`; extrajo barajado de ejercicios a `exercise-shuffle.js`.
- Siguiente extracción acotada: claves de progreso de lección y umbral de aprobación a `unit-progress-utils.js`; no mover la lógica de desbloqueo ni dependencias de App/IndexedDB.

- PR #1350 fusionada como `32a65a65fb5fd7a2c5dd3cd718fea2ebdb8021b1` tras Regression (65 pasos), TypeScript y quality reports verdes en HEAD `5fe2a2edfd478d68c6827e0371a03a3314cda677`; extrajo claves de progreso y umbral de aprobación sin cambiar desbloqueos ni datos persistidos.
- Siguiente extracción acotada: utilidades puras de agregación SRS (`normalizeSrsCount`, `earliestValidTimestamp` y actualización de la calidad más reciente), conservando la API pública de `AdaptiveLearning`.

- PR #1351 fusionada como `a00afec937dc4fda8aa1c373a1ed3912c18e5541` tras Regression, TypeScript y Offline quality reports verdes en HEAD `73a6874e117a976ad320c66496d1c1e337ad5ce8`; las utilidades de agregación SRS se separaron sin cambiar la API de AdaptiveLearning.
- Siguiente extracción acotada: normalización pura de registros diarios de actividad; conservar las claves `guardi_study_history_*`, versión de almacenamiento y retención de 30 días.

## 2026-12-25 — Modularización gradual: PR #1353

- En preparación: extraer utilidades puras de fecha, límites de contadores y normalización de estadísticas de habilidades a `study-activity-records.js`.
- Se mantiene `StudyActivity` como fachada pública; no se cambian rachas, objetivos diarios, XP, formato de backup ni persistencia.
- La extracción requiere Regression, TypeScript y quality reports verdes en el HEAD exacto antes de fusionar.

- PR #1355 fusionada como `a6e5c51688641b91272f288d0659b3f72a4882ce` tras Regression y JavaScript type checks verdes en el HEAD exacto `30a86819b4fc8abf386ff6d69ba1483a950397f3`; el hash SHA-1 de texto para rutas de audio se separó en `audio-text-hash.js`, conservando `AudioEngine.hashText()` y la compatibilidad de rutas.


## 2026-12-25 — Modularización gradual: utilidades de voz de audio

- La selección de voces del dispositivo se separa en `audio-voice-utils.js`: coincidencia de locale, prioridad, orden de voces y clave estable.
- `AudioEngine` conserva los métodos públicos que delegan en el módulo; no se modifican preferencias, configuración de idiomas, reproducción grabada ni speechSynthesis.
- La extracción requiere pruebas directas del módulo, pruebas de integración del motor, Regression, TypeScript y quality reports verdes en el HEAD exacto.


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

- Se separa la presentación responsive de racha/XP a `topbar-ui.js`; `App.updateTopbarChipSpacing()` y `App.applyTopbarChipLabels()` siguen disponibles como fachada.
- La extracción conserva los textos completos, etiquetas accesibles y el breakpoint de 380 px.
- No mueve lógica de actividad, XP, persistencia ni objetivos diarios.
- Pruebas directas del módulo añadidas a Regression; el archivo forma parte del preview de PR.
