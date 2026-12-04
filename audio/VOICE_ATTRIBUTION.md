# Atribución de voces de Guardi

La configuración de motor y voz es por idioma: audio/tts-config.json.
Los pesos Kokoro se descargan solo en GitHub Actions; no se incluyen en la PWA.

## de: piper / de_DE-thorsten_cc0-medium
Repositorio del modelo: https://huggingface.co/Thorsten-Voice/Piper-Thorsten-CC0
Revisión fijada: 9beb8542b91ec176ad58adbf9f6085f96b6caa17
Licencia: CC0 1.0 Universal (modelo, checkpoints, configuración y muestras); no exige atribución.
Dataset: Thorsten-Voice/TV-44kHz-Full (2022.10-Neutral), CC0 1.0.
Procedencia: Piper-Scratch → Piper-Base → Piper-Thorsten-CC0; grabaciones propias de Thorsten Müller, sin Lessac ni checkpoints de terceros.
Archivo ONNX SHA-256: 3fb6d89734bba7b995e3989557221a1aae8ccd237bf64ed67f5256f79300fb62f
Ficha del modelo: https://huggingface.co/Thorsten-Voice/Piper-Thorsten-CC0/blob/9beb8542b91ec176ad58adbf9f6085f96b6caa17/README.md
Crédito recomendado: Thorsten Müller / Thorsten-Voice. Piper por Michael Hansen y Open Home Foundation.
Runtime: piper-tts GPL-3.0-or-later, usado solo en GitHub Actions; no se distribuye dentro de la PWA.
MODEL_CARD local: ./voices/de/MODEL_CARD

## en: kokoro / af_heart
Pesos: Apache 2.0 — https://huggingface.co/hexgrad/Kokoro-82M
Procedencia y límites de la voz: consultar docs/AUDIO.md.

## fr: kokoro / ff_siwis
Pesos: Apache 2.0 — https://huggingface.co/hexgrad/Kokoro-82M
Procedencia y límites de la voz: consultar docs/AUDIO.md.
Atribución SIWIS CC BY 4.0: Yamagishi, Junichi; Honnet, Pierre-Edouard; Garner, Philip; Lazaridis, Alexandros (2017), The SIWIS French Speech Synthesis Database, 2016, University of Edinburgh CSTR, https://doi.org/10.7488/ds/1705. Licencia: https://creativecommons.org/licenses/by/4.0/

## id: piper / id_ID-news_tts-medium
Repositorio Piper: https://huggingface.co/rhasspy/piper-voices
Revisión fijada: 5ec43b186ef915a195d3ddbcfd9916e76c503c3f
Atribución: Piper Indonesian news_tts voice
MODEL_CARD: ./voices/id/MODEL_CARD

## it: piper / it_IT-paola-medium
Repositorio Piper: https://huggingface.co/rhasspy/piper-voices
Revisión fijada: 6b9cfaacb4fb2e02a9621227e3c1a48bec9710c3
Atribución: Base: Hi-Fi Multi-Speaker English TTS Dataset (SLR109), Bakhturina, Evelina; Lavrukhin, Vitaly; Ginsburg, Boris; Zhang, Yang (2021), OpenSLR, CC BY 4.0 (https://www.openslr.org/109/). Paola is fine-tuned from reader 92 (Cori Samuel). Paola recordings: OHF-Voice/voice-datasets, CC0 (https://github.com/OHF-Voice/voice-datasets; repository citation requested). Piper model revision: 6b9cfaacb4fb2e02a9621227e3c1a48bec9710c3.
Nota de derechos: La guía oficial de Piper dice que los derechos del modelo provienen de los datos y del entrenador, y que no está resuelto si un modelo entrenado es una obra derivada. Paola figura en la lista de cadenas de entrenamiento que permiten uso comercial; no hay restricción NC en su cadena.
MODEL_CARD: ./voices/it/MODEL_CARD

## ja: piper / ja_JP-hi_fi_captain-medium
Repositorio Piper: https://huggingface.co/rhasspy/piper-voices
Revisión fijada: 5ec43b186ef915a195d3ddbcfd9916e76c503c3f
Atribución: Piper Japanese Hi-Fi Captain voice

## ko: piper / ko_KR-kss-medium
Repositorio Piper: https://huggingface.co/rhasspy/piper-voices
Revisión fijada: 5ec43b186ef915a195d3ddbcfd9916e76c503c3f
Atribución: Piper Korean KSS voice

## nl: piper / nl_NL-mls-medium
Repositorio Piper: https://huggingface.co/rhasspy/piper-voices
Revisión fijada: 5ec43b186ef915a195d3ddbcfd9916e76c503c3f
Atribución: Piper Dutch MLS voice

## pt-BR: piper / pt_BR-faber-medium
Repositorio Piper: https://huggingface.co/rhasspy/piper-voices
Revisión fijada: 5ec43b186ef915a195d3ddbcfd9916e76c503c3f
Atribución: Piper Brazilian Portuguese Faber voice
MODEL_CARD: ./voices/pt-BR/MODEL_CARD

## ru: piper / ru_RU-ruslan-medium
Repositorio Piper: https://huggingface.co/rhasspy/piper-voices
Revisión fijada: 5ec43b186ef915a195d3ddbcfd9916e76c503c3f
Atribución: Piper Russian Ruslan voice

Los metadatos de procedencia no equivalen a asesoría legal ni a una garantía sobre derechos de todos los audios generados.
