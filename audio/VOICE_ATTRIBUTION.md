# Atribución de voces Piper

Los modelos ONNX se descargan solo en el runner de generación y no se distribuyen en este repositorio.
Las fichas oficiales de cada voz usada se conservan en `audio/voices/<idioma>/MODEL_CARD`.

Repositorio: https://huggingface.co/rhasspy/piper-voices
Revisión fijada: 5ec43b186ef915a195d3ddbcfd9916e76c503c3f

## Voces usadas

- **Indonesio** (`id`): `id_ID-news_tts-medium` — [MODEL_CARD](./voices/id/MODEL_CARD)
- **Portugués** (`pt-BR`): `pt_BR-faber-medium` — [MODEL_CARD](./voices/pt-BR/MODEL_CARD)

La MODEL_CARD de cada voz es la fuente de verdad para dataset, licencia, cadena de entrenamiento y atribución.
Conservar estas fichas al redistribuir los clips generados.


## Voces seleccionadas EN/IT/FR (audios finales aún no generados)

### Inglés — Kokoro-82M / af_heart
- Pesos del modelo: Apache 2.0 — https://huggingface.co/hexgrad/Kokoro-82M
- VOICES.md asigna grado A, pero no identifica el corpus ni una licencia individual para esta voz. La model card describe fuentes públicas, permisivas y audio sintético comercial sin un mapa completo por voz.

### Italiano — Piper / it_IT-paola-medium
- Repositorio: https://huggingface.co/rhasspy/piper-voices
- Revisión: 6b9cfaacb4fb2e02a9621227e3c1a48bec9710c3
- MODEL_CARD: https://huggingface.co/rhasspy/piper-voices/blob/6b9cfaacb4fb2e02a9621227e3c1a48bec9710c3/it/it_IT/paola/medium/MODEL_CARD
- Grabaciones Paola: OHF-Voice/voice-datasets, CC0. El repositorio solicita citarlo: https://github.com/OHF-Voice/voice-datasets
- Modelo base: Hi-Fi Multi-Speaker English TTS Dataset (SLR109), Bakhturina, Evelina; Lavrukhin, Vitaly; Ginsburg, Boris; Zhang, Yang (2021), OpenSLR, CC BY 4.0: https://www.openslr.org/109/ ; https://creativecommons.org/licenses/by/4.0/
- La voz se fine-tuneó desde reader 92 (Cori Samuel). Esta cadena requiere atribución CC BY 4.0.
- SHA-256 ONNX: f9b8658aa8c01f8280aa88488f6e7643a639b6225a81514c40440a01f6364a20
- Nota de derechos: Piper no concede una licencia separada al modelo entrenado; su guía indica que el carácter de obra derivada de los datos de entrenamiento sigue sin resolverse. Paola aparece en la lista oficial de cadenas de entrenamiento aptas para uso comercial; no se identifica restricción NC en su cadena.

### Francés — Kokoro-82M / ff_siwis
- Pesos del modelo: Apache 2.0 — https://huggingface.co/hexgrad/Kokoro-82M
- VOICES.md vincula ff_siwis al corpus SIWIS (<11 horas), CC BY 4.0.
- Atribución: Yamagishi, Junichi; Honnet, Pierre-Edouard; Garner, Philip; Lazaridis, Alexandros (2017), The SIWIS French Speech Synthesis Database, 2016, University of Edinburgh, CSTR. DOI: https://doi.org/10.7488/ds/1705 ; licencia: https://creativecommons.org/licenses/by/4.0/
- La documentación no ofrece un mapa completo de todas las fuentes de entrenamiento de este voicepack.
