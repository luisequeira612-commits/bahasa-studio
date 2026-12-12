# Generación de audio de Guardi

Actualizado: 11 dic 2026.

## Flujo vigente
- La generación se ejecuta en GitHub Actions; no requiere PC, Termux, claves ni API de pago.
- Workflow vigente: .github/workflows/audio.yml.
- Generador: tools/generar_audio.py.
- Configuración de motor/voz: audio/tts-config.json y tools/audio-voices.json.
- Exportador del manifiesto: scripts/export-audio-manifest.mjs.
- Inventarios por idioma: audio/<código>/manifest.json, con hashes SHA-256.
- Manifiesto de reproducción: audio/manifest-multilingual.json.

## Idiomas y motores
- La biblioteca actual conserva audio para pt-BR, en, it y fr.
- El workflow configurable genera audio para en, it y fr; la biblioteca MP3 de pt-BR ya está empaquetada.
- Los idiomas registrados pero no disponibles no deben presentarse como si tuvieran audio publicado.
- El idioma indonesio y su antiguo workflow, generador Python, muestras, modelo y clips fueron retirados el 11 dic 2026 por falta de claridad de derechos.

## Reglas
- No volver a generar audio indonesio sin revisión independiente de derechos.
- No incorporar voces/modelos/datasets sin licencia y atribución identificables.
- Mantener lotes acotados, validar SHA-256 y respetar el límite de almacenamiento de GitHub.
- Consultar docs/AUDIO.md y docs/AUDIO_LICENSE.md antes de modificar voces o formatos.
