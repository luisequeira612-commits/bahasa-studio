# Auditoría de dependencias offline de Guardi

**Fecha:** 25 de diciembre de 2026  
**Base inspeccionada:** rama `main` del repositorio.  
**Alcance:** inspección estática de los archivos y pruebas indicados. No se modificó runtime ni se ejecutaron pruebas locales en esta auditoría.

## Resultado ejecutivo

Guardi no tiene un único mecanismo offline: combina precarga del shell y currículos mediante Service Worker, caché persistente de audio por idioma, una herramienta de descarga manual de audios, carga curricular dinámica y persistencia local de progreso. Por tanto, retirar el requisito offline debe hacerse por capas.

La eliminación de la descarga manual de audio y de la precarga masiva de currículos parece viable, pero no se debe borrar IndexedDB ni el sistema de copias. El Service Worker también participa en actualización y entrega de recursos; su retirada completa no está justificada todavía.

## Inventario

| Área | Archivos / puntos de entrada | Comportamiento observado | Tratamiento |
|---|---|---|---|
| App shell y currículos | `service-worker.js`, constante `ASSETS`, listener `install` | Instala una caché de aplicación con `cache.add` para una lista extensa que incluye HTML, JS, CSS, imágenes y archivos curriculares de varios idiomas/niveles. | Eliminar precarga masiva de currículos y recursos no esenciales. Mantener solo lo que se justifique para instalación/actualización PWA, o retirar SW tras decidir el futuro de la PWA. |
| Fallback de navegación | `service-worker.js`, listener `fetch` | Ante fallo de red, la navegación puede responder con `index.html` desde la caché. Los recursos generales se guardan en la caché de aplicación. | Dejar de prometer navegación/estudio offline. Si permanece SW, definir claramente si será solo de actualización o si habrá caché técnica mínima. |
| Audio en Cache API | `service-worker.js`, `AUDIO_CACHE_NAME`, funciones de migración/validación y listener `fetch` | Crea cachés separadas por idioma; busca copias antiguas; valida SHA-256 cuando hay inventario; almacena clips MP3/Opus recibidos por red y soporta rangos de bytes. | No borrar inmediatamente. Retirar la escritura/lectura de caché de audio cuando el motor TTS elegido y la reproducción de clips tengan una estrategia aprobada. |
| Descarga manual de audio | `offline-audio-manager.js`; interfaz en `index.html` alrededor de `#offlineAudioPreparation` | Descarga por nivel o biblioteca completa, verifica SHA-256, informa espacio, permite cancelar/reintentar y escribe en Cache Storage por idioma. | Retirar interfaz, inicialización y módulo después de confirmar que no hay otros consumidores. Mantener pruebas de integridad solo si siguen aplicando a clips remotos. |
| Audio de lecciones | `audio-engine.js`, `pronunciation-engine.js`, inventarios `audio/*/manifest.json` y `metadata.json` | La interfaz ofrece voz del dispositivo como opción; el proyecto conserva clips generados y motores de respaldo. | Auditar por separado. No borrar los archivos ni atribuciones de voz en esta fase. La decisión de sustituir Kokoro/Piper por TTS del sistema pertenece a la fase Android/TTS y requiere cobertura por idioma. |
| Carga curricular | `curriculum-loader.js` | Carga manifiestos y bloques curriculares como scripts dinámicos mediante `script.src`; conserva promesas de carga en un Map y elimina entradas fallidas para permitir reintentos. | Conservar. Mejorar estados de carga, error de red y reintento. No descargar todo el currículo por adelantado. El mensaje de error de carga actual menciona “incluso sin conexión” y debe revisarse para la UX online-first. |
| Progreso y SRS | `index.html`, objeto `DB`; `progress-namespace.js` | IndexedDB `BahasaStudio3DB`, versión 1, con stores `progress`, `srs` y `settings`; claves separadas por idioma para progreso/SRS y ciertos ajustes. | Conservar íntegramente. No es caché offline; es persistencia de datos del usuario. No cambiar nombre, versión ni stores en la retirada del modo offline. |
| Copias de seguridad | `index.html`, `exportProgress`, `importProgress`, `validateBackup`; pruebas `tests/backup-validation.test.cjs` | Exportación/importación JSON versión 3 y reemplazo transaccional de datos. | Conservar contrato JSON v3 y probar exportación/restauración antes de cualquier cambio. |
| Estado de conexión y tutor | `index.html` | Escucha eventos `online/offline`, muestra estado de conexión y el tutor tiene una ruta de fallback cuando no hay red o API key. | Conservar estado de red para informar al usuario; revisar fallbacks del tutor según su funcionalidad y evitar confundirlos con soporte offline completo. |
| Persistencia del navegador | `index.html` | Solicita `navigator.storage.persist()` y muestra estado de persistencia. | Revisar si sigue siendo necesario tras retirar cachés grandes. No eliminar antes de medir el uso de almacenamiento de IndexedDB. |
| PWA | `manifest.json`, registro de SW en `index.html` | Manifest con `display: standalone`; la app registra `./service-worker.js`. | Decisión pendiente: mantener PWA instalable con SW mínimo o migrar la distribución principal a Capacitor. No retirar manifest ni registro en esta fase. |

## Pruebas existentes que deberán cambiar junto con el runtime

- `tests/service-worker-install.test.cjs`: verifica precarga de recursos, currículos y comportamiento de instalación. Sus expectativas offline deberán sustituirse por las nuevas reglas de caché mínima/actualización.
- `tests/service-worker-audio-cache.test.cjs` y `tests/service-worker-audio-range.test.cjs`: cubren integridad, caché, migración legacy y rangos de audio. Mantener únicamente los casos que correspondan a la estrategia final de reproducción.
- `tests/offline-audio-manager.test.cjs`: cubre manifiestos, hashes, descarga, cancelación y cachés offline. Se retirará o reemplazará cuando desaparezca el administrador.
- `tests/curriculum-loader.test.cjs`: mantener y ampliar para errores HTTP, red lenta, fallo de carga y reintentos.
- `tests/progress-namespace.test.cjs`, `tests/backup-validation.test.cjs` y pruebas relacionadas de progreso: conservar como protección de datos.

## Orden seguro de retirada propuesto

1. Añadir pruebas de persistencia y de carga online con fallos/reintentos antes de tocar el Service Worker.
2. Desactivar primero la precarga de todos los currículos; cargar únicamente los bloques solicitados por `curriculum-loader.js`.
3. Retirar los controles de descarga manual y el administrador de audio offline cuando el nuevo motor de audio esté validado.
4. Elegir explícitamente si el audio de contenido se servirá como clip remoto bajo demanda o si Android TTS cubrirá ese idioma; no mezclar una eliminación de caché con una sustitución de voz sin pruebas.
5. Reducir el Service Worker a una política pequeña y acotada o retirarlo tras decidir el soporte PWA. Probar actualización de versión y navegación.
6. Mantener IndexedDB v1, las preferencias y las copias JSON v3 sin cambios durante estas tareas.

## Riesgos y límites

- El Service Worker actual puede ocultar errores de red porque responde con recursos almacenados. Al reducir cachés aparecerán fallos que la interfaz debe manejar explícitamente.
- Los currículos son archivos estáticos del repositorio; cargarlos bajo demanda no requiere un backend ni una base de datos remota.
- Los clips de audio existentes son recursos versionados en el repositorio. Eliminar sus cachés del dispositivo no implica eliminarlos del hosting.
- Los paquetes de voz de Android/Google se instalan y administran por Android; Guardi no puede instalarlos silenciosamente.
- No se midió todavía el tamaño real de Cache Storage por dispositivo ni el tamaño total de los recursos transferidos. No se debe prometer una reducción cuantificada sin medirla.
- No se realizó prueba en dispositivo Android durante esta auditoría.

## Conclusión de fase

La fase 1 queda completada como auditoría estática. No se cambió código de ejecución. La siguiente fase debe definir y probar el contrato de carga online (estados, timeout, error y reintento) antes de retirar precargas o cachés.
