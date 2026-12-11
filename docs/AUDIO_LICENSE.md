# Licencia y procedencia del audio

Revisión: 11 dic 2026.

## Decisión sobre indonesio
La biblioteca indonesia se retiró por decisión del dueño porque no había claridad suficiente sobre los derechos del dataset de voz y del modelo Piper id_ID-news_tts-medium. Los clips, el modelo y las muestras antiguas se retiraron del árbol activo. No regenerar, redistribuir ni volver a integrar ese audio sin una revisión independiente de licencias y derechos.

La licencia del código de un motor TTS no concede automáticamente derechos sobre los pesos, los datos de entrenamiento o las salidas. La condición gratuita y no comercial del proyecto tampoco resuelve esa incertidumbre.

## Voces actualmente utilizadas
- Inglés: Kokoro af_heart. Los pesos de Kokoro-82M declaran Apache 2.0; la configuración no especifica una licencia independiente del dataset de esa voz. No afirmar que toda su procedencia por voz esté plenamente documentada.
- Francés: Kokoro ff_siwis. Los pesos declaran Apache 2.0 y el corpus SIWIS requiere atribución CC BY 4.0; conservar la referencia completa en audio/VOICE_ATTRIBUTION.md.
- Italiano: Piper it_IT-paola-medium. La procedencia de Paola indica OHF-Voice/voice-datasets CC0 y ajuste fino desde Hi-Fi TTS reader 92 bajo CC BY 4.0; conservar ambas atribuciones y la revisión fijada.
- Portugués brasileño: Piper pt_BR-faber-medium. La procedencia y revisión de la voz están registradas en audio/VOICE_ATTRIBUTION.md; consultar también su MODEL_CARD antes de regenerar.

## Voces futuras
Las entradas de atribución para de, nl, ru, ja y ko son metadatos de voces previstas; no significan que esos cursos o sus bibliotecas de audio estén publicados. Verificar la disponibilidad real en LanguageManager y los manifiestos.

## Fuentes de verdad
- audio/tts-config.json: configuración del motor y metadatos de procedencia usados por el generador.
- tools/audio-voices.json: catálogo de voces y rutas por idioma.
- audio/VOICE_ATTRIBUTION.md: atribuciones visibles.
- docs/AUDIO.md: estado de la biblioteca y comportamiento de reproducción.

Los metadatos no constituyen asesoría legal ni garantizan por sí solos los derechos de todos los audios generados.
