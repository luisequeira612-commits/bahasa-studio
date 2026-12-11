# Arquitectura de generación de audio de Guardi

Actualizado: 11 dic 2026.

## Límite de ejecución
- Los motores TTS y sus pesos se descargan y ejecutan únicamente en GitHub Actions.
- No se empaquetan pesos de modelos en GitHub Pages.
- La app consume archivos estáticos MP3/Opus y manifiestos; no llama a un servicio TTS durante el estudio.
- El manifiesto runtime contiene solo id, language, locale, text y file por entrada.

## Flujo
1. scripts/export-audio-manifest.mjs reúne los textos de los currículos disponibles.
2. tools/generar_audio.py selecciona el motor/voz de audio/tts-config.json, procesa lotes limitados y genera los formatos de entrega.
3. Los inventarios por idioma guardan SHA-256.
4. audio/manifest-multilingual.json se actualiza sin datos de procedencia curricular innecesarios.
5. El Service Worker precarga manifiestos y guarda clips bajo demanda en cachés independientes por idioma.

## Retirada
Indonesio ya no forma parte del runtime ni del pipeline: sus clips, modelo, muestras, rutas y manifiestos legacy fueron retirados por falta de claridad de derechos. No recrear el idioma en el generador ni en los cachés.
