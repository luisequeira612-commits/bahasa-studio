# Biblioteca de audio de Guardi

Última revisión: 4 dic 2026. Esta nota describe la biblioteca de audio publicada de Guardi. La PR #1192 ya está fusionada; EN/IT/FR usan bibliotecas Opus generadas desde la configuración TTS por idioma.

## Reproducción actual

- `audio-engine.js` normaliza el texto, calcula SHA-1 y utiliza los primeros 12 caracteres hexadecimales como ID.
- La normalización actual es exactamente: quitar espacios al inicio/final (`trim()`), colapsar secuencias de espacios (`/\\s+/g`) a un espacio y convertir a minúsculas (`toLowerCase()`).
- No elimina puntuación final ni aplica normalización Unicode NFC/NFD/NFKC. No cambiar este algoritmo sin una migración coordinada de manifiestos, archivos y reproductor.
- Para EN/IT/FR, `audio/manifest-multilingual.json` es la fuente de rutas y `entry.file` indica el archivo real. El reproductor no debe reconstruir la extensión por su cuenta.
- El respaldo legado de Indonesia sigue siendo `./audio/id/{id}.mp3`; si falta una grabación, se conserva el fallback TTS del dispositivo.

## Manifiesto e identidad de los textos

`scripts/export-audio-manifest.mjs` recorre los niveles en orden fijo A1 → A2 → B1. El primer texto que produce un ID conserva el campo `text`; los encuentros posteriores añaden sus fuentes y niveles sin reemplazar esa variante. El exportador conserva el texto con espacios normalizados, pero respeta las mayúsculas/minúsculas de la primera aparición. Este orden hace determinista la variante que se envía al generador MMS-TTS.

El índice global `audio/index.json` contiene IDs únicos, no pertenencias por nivel. En la revisión de la rama base:

- 2.084 IDs únicos en la unión A1 ∪ A2 ∪ B1.
- 2.170 pertenencias acumuladas entre niveles.
- 86 textos compartidos: 21 entre A1–B1, 4 entre A1–A2 y 61 entre A2–B1.
- Archivos MP3: 2.084; tamaño conjunto 13.155.444 bytes (aprox. 12,54 MiB). Mediana 5.421 bytes; máximo 19.821 bytes.

Los recuentos son una fotografía de esta revisión, no cuotas ni constantes para pruebas. Las pruebas deben comprobar invariantes: unicidad, unión de niveles igual al manifiesto/índice y correspondencia con los MP3 físicos. Al mostrar progreso o peso de descarga, contar IDs únicos que faltan, no sumar tamaños completos de niveles superpuestos.

## Formatos

- La biblioteca indonesia existente permanece en MP3 y no se modifica.
- El piloto multilingüe EN/IT/FR genera **Ogg Opus mono a 24 kbps y 24 kHz** mediante FFmpeg `libopus`; el contenedor es Ogg y el manifiesto registra el archivo `.opus` real.
- SHA-256 se calcula sobre los bytes finales del archivo y se conserva en el metadata de cada idioma.
- El Service Worker reconoce MP3 y Opus, asigna `audio/mpeg` o `audio/ogg; codecs=opus`, y mantiene la respuesta Range desde copias completas.
- El gestor offline utiliza `entry.file`, verifica SHA-256 antes de guardar y conserva el MIME correcto en Cache Storage. El MP3 sigue siendo el fallback de manifiestos antiguos y de Indonesia.
- PR #1192 está fusionada y el repositorio contiene bibliotecas Opus EN/IT/FR. En la app publicada, italiano y francés están habilitados con audio; inglés continúa sin audio habilitado según `language-manager.js` y README. En el commit auditado `fa184b90ab0d93d95e47040a0e12fc7c711c389c` (Regression #47395214610), el currículo esperaba 19.322 textos únicos y el manifiesto central tenía 19.272. El desfase es exclusivamente italiano B2 U38–U50: son 50 textos `exercise-answer` (U38: 2; U39–U50: 4 por unidad). La comparación por nivel no encontró faltantes en italiano A1, A2 ni B1. `audio/it/manifest.json`, los archivos `.opus` y `audio/it/metadata.json` contienen 3.345 elementos cada uno; faltan exactamente esos 50 clips, entradas y hashes, no son clips existentes dañados. Francés coincide en 3.745 textos, entradas y archivos; EN (7.175), pt-BR (2.615) e id (2.392) también coinciden. El exportador terminó en ~1,9 s; el fallo es una brecha de cobertura de audio, no un timeout. La causa está acotada a respuestas de ejercicios B2 U38–U50 que quedaron fuera de la biblioteca generada. No regenerar ni modificar audios hasta autorizar y preparar un lote exclusivo con esos 50 textos.
### Lista exacta de los 50 clips italianos ausentes — Regression #47395214610

IDs SHA-1 de 12 caracteres calculados con la normalización del exportador. Todos son respuestas de ejercicios (exercise-answer) en B2 U38–U50; no aparecen en el manifiesto y no tienen archivo Opus ni SHA-256 correspondiente.

| Unidad | ID | Texto |
| --- | --- | --- |
| U38 | fda2f271a142 | L’analisi considera il saldo migratorio nel quadro demografico. |
| U38 | 0c21019cc050 | Il programma promuove politiche a favore dell’invecchiamento attivo. |
| U39 | 3fae8927c86b | La valutazione distingue l’intenzione dall’effetto concreto. |
| U39 | e25860b2fa38 | Chi decide deve assumersi la responsabilità delle conseguenze. |
| U39 | 5f98c7746462 | Il testo riconosce i limiti del principio generale. |
| U39 | 45d985de3674 | La proposta cerca un equilibrio tra autonomia e tutela. |
| U40 | ae9ade227dc1 | La revisione serve a evitare un calco poco naturale. |
| U40 | 323a81f10001 | La traduzione segnala una perdita di sfumatura. |
| U40 | 8f7bc4ebabf5 | La consulente media tra aspettative comunicative diverse. |
| U40 | f17d755201ef | È possibile riformulare il concetto senza impoverirlo. |
| U41 | 17023704ad0a | Gli agricoltori adottano pratiche agricole resilienti alla siccità. |
| U41 | c623b70b8be5 | La nuova tecnologia migliora la conservazione dei prodotti. |
| U41 | 4628290887d7 | Le aziende devono affrontare la volatilità dei prezzi agricoli. |
| U41 | 56967a47c498 | Lo studio valuta l’impatto ambientale della produzione alimentare. |
| U42 | a13f1c31cbb5 | Il servizio migliora l’accessibilità dell’ultimo miglio. |
| U42 | db2ba8af8ee4 | La commissione valuta i costi lungo il ciclo di vita dell’opera. |
| U42 | b74497df0b8c | Le barriere riducono l’impatto acustico delle infrastrutture. |
| U42 | 4773686c89df | Il programma integra le reti locali con i corridoi internazionali. |
| U43 | cfe3c3f77d05 | Il sistema separa i materiali in base alla composizione. |
| U43 | 0b53f87275a5 | Il processo diminuisce il consumo di materie prime vergini. |
| U43 | 5ba12789349b | Il sistema garantisce la tracciabilità dei materiali recuperati. |
| U43 | 316a6be562c4 | La valutazione considera gli impatti lungo l’intero ciclo di vita. |
| U44 | 97359d3fb82b | L’associazione invita a segnalare una pratica commerciale ingannevole. |
| U44 | ba08b875c937 | Le parti hanno deciso di avviare una procedura di conciliazione. |
| U44 | 22b55d9b3937 | Il cliente può contestare un addebito non riconosciuto. |
| U44 | 6d2443a43910 | Il controllo verifica la conformità del prodotto. |
| U45 | 6e2f1ca67be8 | Il questionario misura l’atteggiamento verso una varietà regionale. |
| U45 | 909e946f2dbd | Il lettore deve riconoscere una differenza di registro. |
| U45 | 1a16d46a63ff | La scuola cerca di ridurre i pregiudizi linguistici. |
| U45 | fc952b06ca5e | La ricerca descrive il repertorio linguistico della comunità. |
| U46 | 82d0948ad728 | Il regista ricorre a un piano sequenza per seguire il protagonista. |
| U46 | 993b1cafbd8d | La sceneggiatura caratterizza il personaggio attraverso i dialoghi. |
| U46 | 526a6c2be7a3 | La serie adatta l’opera a un linguaggio audiovisivo contemporaneo. |
| U46 | 1236e73aab50 | Il saggio valuta la coerenza tra stile e contenuto. |
| U47 | 224844d7234e | Il gruppo definisce obiettivi condivisi e misurabili. |
| U47 | 0bce66d5184d | Gli aggiornamenti regolari riducono l’incertezza. |
| U47 | 9658c2552654 | La formazione favorisce l’adesione alla nuova procedura. |
| U47 | a64e938fe206 | Il progetto prevede un periodo di adattamento. |
| U48 | 65ce7c25d2e3 | La valutazione misura i benefici per i destinatari. |
| U48 | 11334da70e0a | Il piano gestisce i rischi prima che si concretizzino. |
| U48 | 0fe642b210f9 | Il coordinatore documenta le decisioni e le modifiche apportate. |
| U48 | 883d76935bc2 | La commissione valuta il rapporto tra costi e benefici. |
| U49 | dd2eeb0b1d05 | L’autore cerca di graduare il livello di certezza di ogni affermazione. |
| U49 | 49eabb7a7612 | Il revisore mette in evidenza una contraddizione interna nel testo. |
| U49 | 8d79ba90f5d8 | Il rapporto formula una conclusione senza generalizzare oltre i dati. |
| U49 | a26b7cd52d90 | L’autrice riconosce un limite interpretativo della propria analisi. |
| U50 | 8b05ad519660 | Il lettore deve riconoscere implicazioni non esplicitate. |
| U50 | 7fad06c18820 | Il riassunto distingue le informazioni centrali dai dettagli secondari. |
| U50 | 53d5549ba75d | L’autore rivede il testo per migliorarne la coesione. |
| U50 | b780c13f3b30 | Gli interlocutori negoziano il significato quando emerge un’ambiguità. |

## Caché y uso offline: límites conocidos

- El Service Worker actual precarga `audio/index.json` y `audio/metadata.json`.
- Los clips MP3/Opus se descargan y guardan bajo demanda cuando se reproducen; la biblioteca completa no se precarga.
- La caché de recursos de la app usa un nombre versionado (`bahasa-studio-v3.8.104`). Los clips de audio pasan a cachés persistentes separadas por idioma (`guardi-audio-v2` y sufijos de idioma), que no se eliminan al actualizar la versión de la app.
- En la activación, el Service Worker copia clips completos (200 y cuerpo no vacío) desde todas las cachés antiguas `bahasa-studio-*` a sus cachés de idioma `guardi-audio-v2`. Solo elimina las cachés antiguas después de completar todas las copias; si falla una copia, conserva las fuentes y sigue sirviendo desde ellas mientras reintenta en la siguiente activación.
- La migración es idempotente y no sobrescribe clips que ya están en la caché persistente. La nueva caché no incluye recursos generales de la aplicación.
- Los archivos metadata por idioma incorporan SHA-256 de cada clip cuando se ejecuta una generación. En la siguiente activación, el Service Worker comprueba los bytes de los clips persistidos y elimina solo los que cambiaron o ya no pertenecen al índice; los clips intactos sobreviven aunque se añadan IDs nuevos. La generación incrementa automáticamente la versión de caché de la app para activar esta comprobación.
- PR #585 registra `waitUntil()` sincrónicamente durante el evento fetch y trata los errores de `cache.put()` como fail-open. Solo guarda respuestas HTTP 200 completas; no almacena respuestas 206 parciales.
- La caché independiente mantiene la separación entre clips y recursos de la aplicación. PR #588 implementa Range 206/416 desde MP3 completos cacheados; PR #1192 extiende la misma ruta a Ogg Opus, sin almacenar respuestas parciales.
- Una prueba física en Tecno Pova 4 confirmó que un clip reproducido primero con conexión volvió a sonar en modo avión, sin voz indonesia instalada. Esto valida ese clip ya almacenado, no que toda la biblioteca esté disponible offline.
- No se ha probado Safari/iOS. No afirmar compatibilidad de reproducción Range en esos entornos.

## Licencias y trazabilidad

**Revisión: 15 nov 2026.** La selección de Piper `id_ID-news_tts-medium` sigue siendo provisional y no se considera autorizada para redistribuir sus audios hasta resolver la cadena completa.

- El paquete ejecutor `piper-tts` se instala en GitHub Actions y no se distribuye dentro de la PWA. Su licencia de código es GPL-3.0-or-later; esa licencia no concede derechos sobre las voces.
- La documentación oficial de Piper aclara que el campo `License` de un `MODEL_CARD` describe solo el dataset de esa voz, no los datasets de la voz base de la que se hizo fine-tuning. Piper no concede licencia propia sobre los modelos de voz y considera no resuelta la cuestión jurídica de si un modelo entrenado es obra derivada de sus corpus.
- La ficha histórica del checkpoint `id_ID-news_tts-medium` identifica `s-sakti/data_indsp_news_tts` con CC BY-NC-SA 4.0 y declara fine-tuning desde `en_US-lessac-medium`. La ficha actual de `rhasspy/piper-voices` muestra `See URL` para el dataset y mantiene el origen Lessac; la propia guía Piper dice que las fichas `See URL` aún no han sido revisadas.
- La guía oficial de Piper indica que `en_US-lessac-medium` procede del corpus Lessac Blizzard 2013, cuya licencia limita el uso a investigación/exploración de tecnologías de voz y excluye el uso comercial de la síntesis resultante. Piper declara que no tiene permiso de Lessac Technologies/CSTR ni representa que existan derechos downstream. Esto no determina por sí solo si un uso personal/no comercial de los audios generados está permitido: la condición de obra derivada y el alcance de la licencia sobre outputs siguen sin resolverse.
- La biblioteca indonesia incluye MP3 generados, no los pesos `.onnx`. Eso evita redistribuir directamente el modelo, pero no resuelve la situación jurídica de esos audios. Si se fusiona la biblioteca B2, esos MP3 quedarían servidos públicamente por GitHub Pages.
- La PR [#625](https://github.com/luisequeira612-commits/bahasa-studio/pull/625) se cerró como supersedida el 28 nov 2026, sin fusionarse. Su rama `audio/library-B2` sigue perteneciendo al repositorio público: cerrar la PR no oculta la rama ni sus archivos.
- Decisión conservadora: mantener B2 U6–U7 ocultas y no fusionar ni publicar esa biblioteca hasta obtener permiso/documentación suficiente o adoptar una voz alternativa con cadena compatible. No es asesoría legal ni una conclusión de infracción.

### Alternativa investigada: Pocket TTS Indonesian (no adoptada)

- [`anak10thn/pocket-tts-indonesian`](https://huggingface.co/anak10thn/pocket-tts-indonesian) declara CC BY 4.0, 502 horas de LEMAS y una base Kyutai Pocket TTS que también declara CC BY 4.0. La ficha base de Kyutai exige aceptar condiciones y compartir datos de Hugging Face para acceder a los pesos; el modelo no está disponible mediante Inference Providers.
- El student de seis capas ocupa 438 MB, declara 2,23× tiempo real en CPU y mediana WER 9,09% en 153 muestras; 4/153 superan 50% WER. UTMOS 2,68 refleja el audio de origen de 16 kHz. La ficha tiene una inconsistencia: la tabla actual marca 0 silencios a `eos -6.0` tras el reentrenamiento, mientras una viñeta de limitaciones todavía indica 2/153 (resultado previo). Advierte además que los dígitos y `!` son OOV, la narración formal está fuera de dominio y puede perder elementos de enumeraciones largas.
- Requiere `pocket-tts`/PyTorch 2.5+; en Linux la instalación por defecto puede descargar varios GB de wheels CUDA si no se fuerza el índice CPU. No está probado con frases de la app ni escuchado por el dueño.
- Estado: candidato de investigación, no una sustitución aprobada. No añadir dependencias, aceptar condiciones, crear secretos de CI, cambiar el generador ni regenerar audios sin aprobación explícita. El modelo no se propone para cargarlo en el teléfono.

Fuentes oficiales consultadas el 15 nov 2026:
- [Piper voice licensing](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md)
- [Piper commercial-use list](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md)
- [Checkpoint Piper indonesio](https://huggingface.co/datasets/rhasspy/piper-checkpoints/blob/main/id/id_ID/news_tts/medium/MODEL_CARD)
- [Ficha actual de la voz Piper](https://huggingface.co/rhasspy/piper-voices/blob/main/id/id_ID/news_tts/medium/MODEL_CARD)
- [Pocket TTS Indonesian](https://huggingface.co/anak10thn/pocket-tts-indonesian) y [modelo base Kyutai](https://huggingface.co/kyutai/pocket-tts).

**Pendiente de trazabilidad:** registrar el commit exacto del repositorio de voces y SHA-256 del `.onnx` y `.onnx.json` utilizados, junto con el campo dataset del JSON de configuración. No se afirma que esos hashes estén archivados actualmente.

## HTTP Range: sondeo y respuesta desde el Service Worker

El workflow manual `.github/workflows/audio-range-probe.yml` confirmó que GitHub Pages admite Range para los MP3 publicados. En la muestra del 14 nov 2026, GET normal devolvió 200 y `Range: bytes=0-1` devolvió 206 con `Content-Range: bytes 0-1/6765` y `Content-Length: 2`. El resultado se limita a ese endpoint de prueba.

La implementación integrada mediante PR #588 aplica esta estrategia a MP3; PR #1192 la amplía a Ogg Opus:

- Quita el encabezado Range de la petición al origen y obtiene el archivo completo 200; solo ese archivo completo se guarda en la caché de idioma.
- Construye la respuesta 206 desde los bytes del clip completo, tanto si procede de red como de caché. Así Cache API nunca recibe una respuesta parcial.
- Admite un único rango `bytes=a-b`, abierto `bytes=a-` y sufijo `bytes=-n`; limita el final al tamaño real.
- Los rangos múltiples o mal formados se ignoran y reciben el archivo completo 200. Los rangos válidos pero no satisfacibles (inicio fuera del archivo o sufijo cero) reciben 416 con `Content-Range: bytes */size`.
- En 206 define `Content-Range`, `Content-Length`, `Content-Type` y `Accept-Ranges: bytes`; elimina metadatos de compresión/longitud de la respuesta completa al construir el fragmento.
- Una copia completa ya almacenada permite responder a Range también sin conexión; esto no implica que toda la biblioteca esté precargada. El primer uso de cada clip sigue requiriendo conexión o una copia previa.

Pruebas añadidas para rango cerrado, abierto, sufijo, final truncado, 416, rango inválido/múltiple, lectura offline y fallo de escritura de caché. No afirmar compatibilidad Safari/iOS hasta probarla físicamente.

## Secuencia de trabajo acordada

1. Documentar el estado y añadir invariantes de manifiesto/índice/archivos.
2. Ejecutar el workflow de sondeo Range y conservar su resultado antes de diseñar cambios.
3. Ampliar cobertura de orígenes de audio y pruebas de integridad en una PR independiente.
4. Separar los cambios del Service Worker: (a) guardado seguro y fallback abierto (PR #585); (b) caché independiente y migración segura (PR #586); (c) respuestas Range 206/416 (PR #588); (d) invalidación selectiva por contenido regenerado (PR #590).
5. Tras desplegar y superar pruebas automáticas, el propietario debe verificar físicamente actualización y reproducción offline en Android antes de autorizar descargas por nivel.

No modificar hashes, rutas, normalización, IndexedDB v1 ni backup JSON v3 durante esta fase. No añadir dependencias.


## Actualizar huellas sin volver a generar audio

El workflow manual [Generate Indonesian audio](https://github.com/luisequeira612-commits/bahasa-studio/actions/workflows/generate-audio.yml) ofrece el modo `hashes`. Este modo calcula SHA-256 de los MP3 ya presentes en `audio/id/`, actualiza `audio/metadata.json` y aumenta la versión del Service Worker solo si cambió el mapa. No instala motores TTS ni FFmpeg, no sintetiza ni descarga clips. El workflow crea/actualiza una PR para revisar metadata y Service Worker; tras fusionarla, el navegador precarga las huellas y activa la invalidación selectiva.


## Cobertura de audio estático en superficies interactivas — 14 nov 2026

La exportación normal mantiene la cobertura histórica de A1, A2 y B1 para que los checks de main sigan validando exactamente la biblioteca publicada. El exportador admite ahora la opción explícita --include-interactive, que incorpora además:

- audioText de ejercicios que se reproducen desde las lecciones (incluidos los ejercicios de opción múltiple).
- Los textos de escucha del banco de evaluaciones (audioText || answer).
- Cada línea de diálogo reproducible de los escenarios del tutor.
- La respuesta correcta de cada turno, que el botón de ejemplo del modo de conversación libre reproduce con audio.

Auditoría del código real del 14 nov 2026: 96 textos estáticos distintos tras deduplicar entre categorías; 28 ya estaban cubiertos y 68 carecían de clip. Los cuatro grupos contienen 97 entradas únicas contadas por categoría porque un texto aparece en dos grupos. Desglose por origen: 40 exercise-audioText (16 nuevos), 3 assessment-listen (2 nuevos), 27 conversation-turn (26 nuevos) y 27 conversation-example (24 nuevos). El resultado se deduplica con el SHA-1 de texto existente; no se cambian IDs ni normalización.

El tutor no intenta pregenerar las respuestas libres escritas por el usuario: siguen usando el fallback TTS del dispositivo cuando no hay clip. La reproducción dinámica no puede tener cobertura estática completa.

Tras integrar la PR de cobertura, la generación de los 68 clips pendientes se ejecutará con el workflow manual en engine=mms, mode=full, level=all, limit=0 y confirm_full=true, únicamente después de aprobar las muestras. El modo all recorre el manifiesto ampliado y el generador omite cada ID que ya tenga MP3, por lo que solo sintetiza los clips que faltan. Los tests del workflow comparan manifiesto, índice y archivos físicos con la cobertura ampliada. El tamaño final esperado es 2.152 IDs únicos si el contenido no cambia antes de la generación.

Esta ampliación no precarga toda la biblioteca en el teléfono ni modifica la estrategia de caché offline: cada clip sigue descargándose al reproducirse por primera vez.


## Preparar la biblioteca para uso sin conexión

La pantalla Perfil ofrece preparación explícita por nivel (A1, A2 o B1) y una opción para toda la biblioteca. No hay descargas automáticas. Se recomienda Wi-Fi porque la operación usa conexión y almacenamiento del dispositivo.

El gestor consulta el inventario del idioma activo: Indonesia usa `audio/manifest.json` y `audio/metadata.json`; los idiomas nuevos usan `audio/{idioma}/manifest.json` y `audio/{idioma}/metadata.json`. Usa `entry.file` para resolver la extensión, deduplica IDs compartidos, verifica SHA-256 y solo entonces guarda el clip en la caché persistente con el MIME correcto. La petición de descarga verificada omite el guardado automático del Service Worker para evitar almacenar una respuesta antes de comprobar su integridad.

El progreso se basa en los audios ya guardados, permite cancelar y reanudar (los clips completos permanecen), y ofrece reintento de los fallidos. Si el navegador informa menos de 1 MB disponible o la escritura alcanza la cuota, la operación se detiene sin borrar los clips que ya se guardaron. La estimación de almacenamiento del navegador no predice el tamaño exacto restante de la biblioteca.

La preparación completa no incluye respuestas libres dinámicas del Tutor, porque no existen como archivos estáticos. Indonesia sigue utilizando MP3; las bibliotecas EN/IT/FR utilizan Ogg Opus a 24 kbps. No se alteran el texto curricular, el SHA-1 de texto, la normalización, IndexedDB v1 ni backup JSON v3.


## Migración a MMS-TTS — 17 nov 2026

La generación futura de audio de Guardi usa **MMS-TTS** de Meta AI (`facebook/mms-tts-ind`), fijado a la revisión `171b004ccd54f266a31efee71f1ad850c91d39c0`. El generador usa `VitsModel` y `AutoTokenizer` de Transformers, PyTorch en CPU, semilla fija por frase y texto en minúsculas. El modelo y sus dependencias se descargan solo durante GitHub Actions a almacenamiento temporal del runner; no se añaden dependencias ni pesos a la PWA.

**Atribución:** MMS-TTS, de Vineel Pratap et al. / Meta AI, bajo [Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)](https://creativecommons.org/licenses/by-nc/4.0/). Guardi es un proyecto no comercial. Esta licencia prohíbe el uso comercial; no debe describirse como permiso para comercializar la aplicación o sus audios. La atribución no sustituye el cumplimiento de las condiciones de la licencia.

La migración conserva el SHA-1 existente que determina cada ID, los mismos nombres de archivo MP3 en `audio/id/` y el SHA-256 de cada MP3 en `audio/metadata.json`. No modifica IndexedDB v1 ni el backup JSON v3. La caché persistente pasa de `guardi-audio-v1` a `guardi-audio-v2`; al activar el nuevo Service Worker se elimina la caché v1 para impedir que los clips Piper antiguos se reutilicen.

### Overrides fonéticos y muestras

`scripts/pronunciation_overrides.json` contiene reemplazos exclusivos para síntesis. Nunca modifica `audio/manifest.json`, el texto mostrado, el ID SHA-1 ni el texto visible en la app. Se mantiene vacío hasta que el dueño apruebe una pronunciación. El workflow manual genera 30 frases A1 con MMS y tres muestras adicionales de «Selamat pagi» con las variantes `pa gi`, `pa-gi` y `paghi`. El pack se entrega como artefacto temporal de GitHub Actions, con retención de 7 días; no sustituye ni regenera la biblioteca.

**Gate de publicación:** no regenerar los 2.152 audios de producción hasta que el dueño escuche y apruebe las muestras. La generación completa exige confirmación manual explícita y queda restringida a MMS. Las muestras no constituyen certificación de pronunciación nativa ni validación lingüística.


## Revisión automática y lotes MMS + Whisper — 17 nov 2026
- El workflow \`audio-review-whisper.yml\` es manual, usa \`ubuntu-latest\`, timeout y caché temporal de modelos mediante \`actions/cache\`.
- La primera ejecución genera y revisa 100 frases A1; entrega CSV, frecuencia de palabras y resumen de fallos, correcciones y minutos transcurridos.
- Whisper usa \`base\` o \`small\` en CPU; es un filtro, nunca un veredicto ni certificación de pronunciación.
- La corrección procesa solo filas \`revisar\`, con máximo dos pasadas; los cambios de letras se dejan sin resolver si no se puede demostrar la identidad léxica.
- Los estados automáticos son \`auto_whisper\`, nunca verificados por una persona; los dudosos se anotan en \`pronunciation_unresolved.txt\`.
- Producción solo se procesa tras aprobación explícita, en lotes configurables de 150–200 y con reanudación por hashes en \`audio_progress.json\`.
- Cada lote regenera solo textos/overrides nuevos o cambiados, refresca SHA-256 y abre una PR; IndexedDB y backup JSON v3 no se modifican.


## Decisión de voces EN/IT/FR — 1 dic 2026

Selección aprobada por el dueño según la escucha del piloto:
- Inglés: **Kokoro-82M / af_heart**.
- Italiano: **Piper / it_IT-paola-medium** (Paola, femenina).
- Francés: **Kokoro-82M / ff_siwis**.

Motor y voz por idioma: `audio/tts-config.json`. Un solo script genera audio y permite ejecutar un idioma sin regenerar los demás. Plan B Piper: inglés `en_US-kristin-medium` y francés `fr_FR-siwis-medium`. Italiano usa Piper como motor principal, sin fallback italiano adicional.

### Tabla de procedencia y licencias

| Voz | Idioma | Procedencia documentada | Licencia | ¿Atribución? | Vacío o incertidumbre |
|---|---|---|---|---|---|
| Kokoro `af_heart` | Inglés | VOICES.md: grado A; sin corpus ni duración individual | Pesos Apache 2.0; licencia individual de datos no especificada | No determinable | Alta: falta trazabilidad por voz |
| Piper `it_IT-paola-medium` | Italiano | OHF-Voice/voice-datasets; fine-tuned desde Hi-Fi TTS reader 92 (Cori Samuel) | Dataset Paola CC0; base Hi-Fi TTS CC BY 4.0 | **Sí**, por la base; citar también OHF-Voice/voice-datasets | Baja: cadena descrita en MODEL_CARD y guía oficial; debate general sobre modelos entrenados no resuelto |
| Kokoro `ff_siwis` | Francés | VOICES.md la vincula a SIWIS; <11 h; grado B- | Pesos Apache 2.0; SIWIS CC BY 4.0 | **Sí**, atribución SIWIS | Parcial: SIWIS identificada, pero no hay mapa completo de todas las fuentes |

### Italiano — Piper Paola

La revisión fijada es el commit inmutable `6b9cfaacb4fb2e02a9621227e3c1a48bec9710c3` de `rhasspy/piper-voices`. Su MODEL_CARD identifica `OHF-Voice/voice-datasets`, licencia CC0, y declara fine-tuning desde `hifi_tts_92`, la voz de Cori Samuel (reader 92). El commit fija el SHA-256 del ONNX: `f9b8658aa8c01f8280aa88488f6e7643a639b6225a81514c40440a01f6364a20`.

La guía oficial confirma que Paola es CC0 en sus grabaciones propias y que, por derivar de `hifi_tts_92`, requiere atribución CC BY 4.0 de Hi-Fi TTS. La guía oficial de Piper incluye Paola en su lista de cadenas de entrenamiento que permiten uso comercial; no aparece una condición NC ni prohibición de uso personal. Queda una incertidumbre jurídica general que Piper declara expresamente: Piper no concede una licencia separada sobre los modelos de voz y no toma posición sobre si un modelo entrenado es una obra derivada de sus grabaciones. Para Paola, la cadena de datasets está identificada y no contiene una licencia no comercial; esa cuestión general no se considera un bloqueo para el uso personal del proyecto, pero se deja documentada.

**Atribución CC BY 4.0:** Hi-Fi Multi-Speaker English TTS Dataset (SLR109), Bakhturina, Evelina; Lavrukhin, Vitaly; Ginsburg, Boris; Zhang, Yang (2021), OpenSLR, [SLR109](https://www.openslr.org/109/), licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Paola está fine-tuned desde reader 92 (Cori Samuel). El proyecto OHF Voice Datasets publica las grabaciones Paola bajo CC0 y solicita citar su repositorio: [OHF-Voice/voice-datasets](https://github.com/OHF-Voice/voice-datasets). CC0 no exige atribución, pero conservamos ese reconocimiento solicitado.

### Inglés — Kokoro af_heart

Los pesos de `hexgrad/Kokoro-82M` se publican bajo Apache 2.0. La model card declara una mezcla de audio de dominio público, licencias permisivas y audio sintético de sistemas TTS comerciales cerrados. VOICES.md da a `af_heart` grado A, pero no identifica corpus, duración ni licencia de datos individual. El riesgo residual se acepta para Guardi personal, gratuito y no comercial; esto no se presenta como autorización legal.

### Francés — Kokoro ff_siwis

Los pesos de `hexgrad/Kokoro-82M` se publican bajo Apache 2.0. VOICES.md vincula `ff_siwis` a SIWIS (<11 horas; grado B-), corpus bajo CC BY 4.0. No hay un mapa completo de todas las fuentes por voicepack.

**Atribución SIWIS CC BY 4.0:** Yamagishi, Junichi; Honnet, Pierre-Edouard; Garner, Philip; Lazaridis, Alexandros. (2017). *The SIWIS French Speech Synthesis Database, 2016* [dataset]. University of Edinburgh, School of Informatics, Centre for Speech Technology Research. [DOI 10.7488/ds/1705](https://doi.org/10.7488/ds/1705). [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). Esta atribución reconoce la fuente de entrenamiento; no afirma que los outputs sean el corpus ni que hereden automáticamente CC BY.

### Revisión automática con Whisper

Tras generar audio, el workflow manual ejecuta Whisper en CPU para los idiomas seleccionados. Revisa los clips nuevos o regenerados en esa ejecución (no vuelve a transcribir toda la biblioteca sin necesidad). Produce un CSV y un resumen independiente por idioma (`en`, `it`, `fr`) con texto esperado, transcripción, puntuación y estado (`coincide`, `revisar`, `falló`). Whisper es un filtro, no una certificación de pronunciación; no cambia automáticamente el texto curricular.

### Límites

Los pesos Kokoro se descargan temporalmente en GitHub Actions y no se incluyen en la PWA. La incertidumbre residual de `af_heart` y la trazabilidad parcial de `ff_siwis` quedan declaradas. Ninguna nota constituye asesoría legal ni garantía sobre todos los audios generados.

Fuentes primarias consultadas el 1 dic 2026:
- [Kokoro model card](https://huggingface.co/hexgrad/Kokoro-82M) y [VOICES.md](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md).
- [Paola MODEL_CARD en commit fijado](https://huggingface.co/rhasspy/piper-voices/blob/6b9cfaacb4fb2e02a9621227e3c1a48bec9710c3/it/it_IT/paola/medium/MODEL_CARD) y [commit oficial](https://huggingface.co/rhasspy/piper-voices/commit/6b9cfaacb4fb2e02a9621227e3c1a48bec9710c3).
- [Piper commercial-use guide](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) y [OHF Voice Datasets](https://github.com/OHF-Voice/voice-datasets).
- [SIWIS dataset](https://datashare.ed.ac.uk/handle/10283/2353) y [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
