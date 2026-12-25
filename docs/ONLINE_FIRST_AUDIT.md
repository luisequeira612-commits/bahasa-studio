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
| App shell y currículos | `service-worker.js`, `ASSETS`, listener `install` y listener `fetch` | La instalación no precarga módulos ni vistas (`ASSETS` vacío). Los recursos same-origin entran en caché dinámica solo después de una solicitud real; los currículos se piden por bloques. | No volver a introducir precarga masiva. La disponibilidad offline no está garantizada; revisar límites/expiración de la caché dinámica. |
| Fallback de navegación | `service-worker.js`, listener `fetch` | Ante fallo de red, la navegación puede responder con `index.html` desde la caché. Los recursos generales se guardan en la caché de aplicación. | Dejar de prometer navegación/estudio offline. Si permanece SW, definir claramente si será solo de actualización o si habrá caché técnica mínima. |
| Cachés dinámicas | `service-worker.js`, `MAX_APP_CACHE_ENTRIES`, `MAX_AUDIO_CACHE_ENTRIES_PER_LANGUAGE` | La caché de recursos de la app se limita a 100 entradas; cada caché de audio por idioma a 100 clips. Los recursos revalidados se reinsertan al final y se eliminan primero las entradas más antiguas. El inventario SHA-256 se obtiene bajo demanda. | Mantener límites pequeños y revisar expiración por edad. Las cachés son prescindibles; nunca borrar progreso, preferencias ni backups. Las copias legacy sin inventario se conservan hasta poder verificarlas. |
| Descarga manual de audio | Antes: `offline-audio-manager.js` e interfaz `#offlineAudioPreparation` | La descarga manual por nivel o biblioteca completa se retiró en la fase 3A. El módulo y sus controles ya no se cargan; los clips y sus créditos permanecen. | Retirada. No se borran audios ni las cachés existentes, porque el Service Worker sigue usando esas cachés para la reproducción solicitada. |
| Audio de lecciones | `audio-engine.js`, `pronunciation-engine.js`, inventarios `audio/*/manifest.json` y `metadata.json` | La interfaz ofrece voz del dispositivo como opción; el proyecto conserva clips generados y motores de respaldo. | Auditar por separado. No borrar los archivos ni atribuciones de voz en esta fase. La decisión de sustituir Kokoro/Piper por TTS del sistema pertenece a la fase Android/TTS y requiere cobertura por idioma. |
| Carga curricular | `curriculum-loader.js` | Carga manifiestos y bloques curriculares como scripts dinámicos mediante `script.src`; conserva promesas de carga en un Map y elimina entradas fallidas para permitir reintentos. | Conservar. Mejorar estados de carga, error de red y reintento. No descargar todo el currículo por adelantado. El mensaje de error de carga actual menciona “incluso sin conexión” y debe revisarse para la UX online-first. |
| Progreso y SRS | `index.html`, objeto `DB`; `progress-namespace.js` | IndexedDB `BahasaStudio3DB`, versión 1, con stores `progress`, `srs` y `settings`; claves separadas por idioma para progreso/SRS y ciertos ajustes. | Conservar íntegramente. No es caché offline; es persistencia de datos del usuario. No cambiar nombre, versión ni stores en la retirada del modo offline. |
| Copias de seguridad | `index.html`, `exportProgress`, `importProgress`, `validateBackup`; pruebas `tests/backup-validation.test.cjs` | Exportación/importación JSON versión 3 y reemplazo transaccional de datos. | Conservar contrato JSON v3 y probar exportación/restauración antes de cualquier cambio. |
| Estado de conexión y ayuda | `index.html` | Escucha eventos `online/offline`, muestra el estado de conexión y ofrece accesos locales al curso y al diccionario. | Conservar el estado de red para informar al usuario. La antigua ruta de fallback del tutor se retiró junto con la integración de IA. |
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
3. [x] Retirar los controles de descarga manual y el administrador de audio offline; conservar el motor y los clips existentes.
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

## Actualización — fase 3A

- Se retiró la descarga manual de audio, su módulo y las pruebas que dependían exclusivamente de ese administrador.
- El motor de reproducción, los clips pregenerados, sus atribuciones, la voz del dispositivo y las cachés oportunistas del Service Worker se conservan.
- Las cachés `guardi-audio-v2-*` no se eliminan en esta fase: el Service Worker las utiliza para clips reproducidos bajo demanda. No se ha medido su ocupación real en un dispositivo.
- La siguiente reducción pendiente es revisar la precarga del manifiesto multilingüe y el tamaño/alcance de la caché del shell, sin retirar todavía la PWA.
## Actualización — fase 3B

- El runtime ya no descarga ni precarga `audio/manifest-multilingual.json` (3.556.933 bytes en la línea base) al iniciar.
- Los idiomas con grabaciones declaran su formato de archivo; AudioEngine construye la ruta a partir del hash de texto y la extensión configurada (`mp3` o `opus`).
- El Service Worker obtiene `metadata.json` solo cuando se solicita el primer clip de un idioma y conserva la verificación SHA-256 antes de guardar el audio.
- Los manifiestos por idioma y el manifiesto multilingüe permanecen en el repositorio para generación/auditoría; no se eliminan archivos de audio ni se cambia el fallback de voz del dispositivo.
## Actualización — fase 3C

- El evento `install` ya no descarga módulos, vistas, estilos, imágenes ni currículos por adelantado.
- El Service Worker conserva la estrategia dinámica para recursos same-origin que la aplicación solicita, además de la caché verificada de clips de audio.
- La instalación PWA sigue disponible; la aplicación requiere conexión para recursos no visitados y no promete abrirse completamente offline.
## Actualización — fase 3D

- La caché dinámica de recursos same-origin admite hasta 100 entradas.
- Cada caché `guardi-audio-v2-<idioma>` admite hasta 100 clips verificados.
- Al refrescar una entrada se elimina y vuelve a insertar para darle posición reciente; el recorte elimina primero las entradas más antiguas.
- La migración aplica el límite al validar o copiar clips. Si falta el inventario SHA-256, conserva la caché legacy sin recortarla para no descartar la única copia no verificable.