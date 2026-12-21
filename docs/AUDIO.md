# Biblioteca de audio de Guardi

Última revisión: 21 dic 2026.

## Estado actual

- Indonesio está retirado de Guardi. Se eliminaron sus clips MP3, el modelo Piper asociado, los manifiestos exclusivos y sus rutas de caché porque no había claridad suficiente sobre los derechos de la voz.
- El manifiesto de reproducción activo es `audio/manifest-multilingual.json`. El reproductor solo necesita `id`, `language`, `locale`, `text` y `file` por entrada; no se incluyen datos de procedencia curricular en el paquete de ejecución.
- Los manifiestos e inventarios de audio por idioma se encuentran bajo `audio/<código>/`.
- Alemán A1 ya tiene 1.028 clips Opus verificados para U1–U35; solo U1 está publicado en la aplicación. U2–U35 siguen ocultas.
- La biblioteca de audio utiliza MP3 y Ogg Opus. El Service Worker conserva soporte para solicitudes Range y valida los archivos con SHA-256 desde el inventario de cada idioma.
- Los recursos de audio se descargan bajo demanda; el manifiesto multilingüe se precarga como parte del shell offline.
- La configuración de voces se mantiene en `audio/tts-config.json` y `tools/audio-voices.json`. Ninguno de esos catálogos registra ya una voz indonesia.

## Reproducción e identidad de textos

- `audio-engine.js` normaliza el texto, calcula SHA-1 y utiliza los primeros 12 caracteres hexadecimales como ID.
- La normalización actual es exactamente: quitar espacios al inicio/final (`trim()`), colapsar secuencias de espacios (`/\\s+/g`) a un espacio y convertir a minúsculas (`toLowerCase()`).
- No elimina puntuación final ni aplica normalización Unicode NFC/NFD/NFKC. No cambiar este algoritmo sin una migración coordinada de manifiestos, archivos y reproductor.
- Para reproducir, el reproductor busca `language + ':' + hash(text)` en el manifiesto y utiliza exactamente `entry.file`.
- Si falta una entrada, el reproductor usa el respaldo de voz del dispositivo según el locale del idioma activo.

## Licencias y atribución

- Kokoro se distribuye bajo Apache 2.0; las atribuciones específicas de las voces se conservan en esta documentación y en `audio/VOICE_ATTRIBUTION.md`.
- Inglés: Kokoro-82M, voz `af_heart`, pesos Apache 2.0; la documentación disponible no identifica con precisión el corpus ni la licencia individual de esa voz.
- Alemán: voz Piper Thorsten CC0 (`de_DE-thorsten_cc0-medium`), modelo y grabaciones con licencia CC0 1.0 Universal. La generación se limita a GitHub Actions; los pesos no se distribuyen en la PWA. El audio A1 completo (1.028 clips, U1–U35) está generado y verificado; solo U1 se habilita inicialmente, mientras U2–U35 siguen en validación.
- La voz francesa `ff_siwis` requiere atribución SIWIS CC BY 4.0.
- La voz italiana Paola conserva la atribución del dataset base Hi-Fi TTS CC BY 4.0 y de OHF-Voice/voice-datasets CC0.
- La retirada del indonesio es deliberada: no se volverá a generar ni empaquetar audio de ese idioma sin una revisión documental independiente que aclare los derechos de los datos y del modelo.
- Los metadatos de procedencia no equivalen a asesoría legal ni a una garantía sobre derechos de todos los audios generados.

## Límites de caché y uso offline

- El Service Worker precarga el manifiesto multilingüe y los inventarios por idioma publicados.
- Los clips MP3/Opus se guardan bajo demanda en Cache Storage y se verifican contra el SHA-256 del inventario correspondiente.
- El antiguo caché compartido de audio indonesio se elimina al activar la nueva versión del Service Worker.
- IndexedDB y el formato JSON v3 de las copias de seguridad no se modifican por esta retirada.
