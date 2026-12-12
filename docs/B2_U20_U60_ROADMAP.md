> **ARCHIVADO — 11 dic 2026:** el dueño retiró el idioma indonesio por falta de claridad sobre los derechos de audio. Este documento es histórico; sus tareas, modelos, clips y planes quedan supersedidos. No reanudar ni reutilizar el contenido como parte del runtime.

# Propuesta de secuencia B2 U20–U60

**Estado (22 nov 2026):** B2 U1–U60 están integradas en `main` (60/60 unidades, 300 lecciones authored). PR #706 integró U46–U50; PR #708 integró U51–U55; PR #710 integró U56–U60 (commit `a816c8c01a9920e2042c7fa5bddde50aa4c0f7fa`). Solo U1–U5 están visibles; U6–U60 permanecen ocultas/no publicadas. La implementación no equivale a validación nativa ni certificación MCER/BIPA.

## Criterios de diseño

- B1 ya cubre las condiciones y concesiones básicas (U18–U19), contraste y causa/consecuencia (U20–U21), propósito (U22), y conectores discursivos básicos. B2 U15 trata la partícula aditiva/focalizadora pun; U17–U19 cubren discurso referido, complementos de intención y relativas nominalizadas.
- Por tanto, U20–U60 avanzan hacia estructuras correlativas, organización del discurso, postura del hablante, elipsis y sintaxis de grupos nominales. No se repiten las explicaciones básicas de kalau, walaupun, karena, tetapi o supaya.
- Cada unidad tendrá cinco lecciones authored, 14–22 ejercicios, al menos cuatro tipos de ejercicio, cinco objetivos con frases completas y una producción guiada. Se añadirá repaso acumulativo cada 4–5 unidades.
- Reutilizar vocabulario existente siempre que sea pedagógicamente válido. Toda forma nueva requiere fuente identificable, glosa contextual, ID único y estado honesto de evidencia. No inventar ejemplos indonesios ni marcar vocabulario como validado por hablante nativo.
- U6–U60 permanecen ocultas/no publicadas hasta decisión explícita del dueño. No modificar A1/A2/B1, IndexedDB v1, backup JSON v3 ni añadir dependencias.

## Secuencia propuesta

| Unidad | Eje y alcance | Base documental principal |
|---|---|---|
| U20 | **baik … maupun**: inclusión de dos miembros paralelos; sujetos, frases preposicionales, lectura «ni … ni …» bajo negación, omisión documentada de baik y listas de más de dos elementos. | Sneddon et al. (2010), §4.82. |
| U21 | **bukan … melainkan/tetapi**: corrección contrastiva; distinguir negación de identidad y rectificación del miembro rechazado (implementada en rama; 5 lecciones, 16 ejercicios, 1 ID léxico y 7 clips Piper generados; pruebas de audio/manifiesto pasaron y CI de regresión está pendiente). | Sneddon et al. (2010), §§4.83–4.84. |
| U22 | **bukan hanya … melainkan/tetapi juga**: adición escalar y paralelismo de constituyentes. | Sneddon et al. (2010), §4.86; Tata Bahasa Baku Bahasa Indonesia (2017), §8.2.2.2. |
| U23 | Otras correlativas con **bukan**: `asal(kan)` introduce una condición sobre la acción de la primera cláusula, con el patrón documentado `Saya bukan tidak rela ..., asal ...`. | Sneddon et al. (2010), §4.87. |
| U24 | **begitu / sedemikian … sehingga / sampai**: grado, resultado y alcance de la consecuencia. | Sneddon et al. (2010), §4.88. |
| U25 | **begitu … baru**: secuencia temporal «no antes de / solo entonces», sin confundirla con begitu de grado. | Sneddon et al. (2010), §4.89. |
| U26 | **makin/semakin … makin/semakin**: cambio proporcional y paralelismo de dos escalas. | Sneddon et al. (2010), §4.90. |
| U27 | Correlativas concesivas **meskipun … namun** y variantes: integrar una concesión ya conocida con una respuesta discursiva explícita, distinguir **meski/biarpun** y los refuerzos **toh/juga**, sin duplicar conectores por calco del español. | Sneddon et al. (2010), §4.91; B1 U19 como prerrequisito. |
| U28 | **lebih baik / sebaiknya … daripada**: preferencia, recomendación y comparación entre alternativas completas. | Sneddon et al. (2010), §4.92. |
| U29 | **bagaimanapun/betapapun + adjetivo + -nya … namun/toh**: concesión escalar «por muy… que…», registro y alcance. | Sneddon et al. (2010), §4.93. |
| U30 | **baru** con valor «no hasta / solo entonces»: foco temporal y diferencia frente a «nuevo». | Sneddon et al. (2010), §4.94. |
| U31 | **entah … entah**: alternativas no resueltas y distribución de los miembros correlativos. | Sneddon et al. (2010), §4.95. |
| U32 | **kalau/apabila … maka**: correlación explícita condición–resultado, sin reenseñar las condiciones básicas de B1 U18. | Sneddon et al. (2010), §4.96. |
| U33 | **jangankan … pun**: escala de expectativa y lectura «ni siquiera …, mucho menos …». | Sneddon et al. (2010), §4.97. |
| U34 | Conectores entre oraciones de adición: ampliar, sumar evidencia y añadir un punto sin convertir cada conector en sinónimo de juga. | Sneddon et al. (2010), §4.99. |
| U35 | Conectores entre oraciones de contraste: oposición, reserva y cambio de perspectiva; distinguirlos de la coordinación dentro de una oración. | Sneddon et al. (2010), §§4.98–4.100; B1 U20 como base. |
| U36 | Conectores de consecuencia: inferencia, resultado y conclusión; distinguir consecuencia lógica de resultado directo. | Sneddon et al. (2010), §§4.101–4.102; B1 U21 como base. |
| U37 | Conectores de ejemplificación: introducir ejemplos, especificaciones y evidencia ilustrativa. | Sneddon et al. (2010), §4.103. |
| U38 | Conectores de secuencia temporal entre oraciones: ordenar fases y acontecimientos en textos largos. | Sneddon et al. (2010), §4.104; B1 U24 como base. |
| U39 | Cohesión entre oraciones: seleccionar el conector según relación lógica, alcance, posición y puntuación en un texto breve. | Síntesis de Sneddon et al. (2010), §§4.98–4.104. |
| U40 | Adjuntos oracionales de sentimiento y opinión: marcar la reacción del hablante sin confundirla con el contenido proposicional. | Sneddon et al. (2010), §4.106. |
| U41 | Adjuntos de probabilidad y veracidad: grado de compromiso, evidencia y cautela; ampliar B1 U28 sin repetir mungkin/pasti como vocabulario básico. | Sneddon et al. (2010), §4.107; B1 U28 como base. |
| U42 | Adjuntos de reporte y atribución: distinguir información propia, citada, referida o de fuente indirecta. | Sneddon et al. (2010), §4.108; B2 U17 como base. |
| U43 | Elipsis del sujeto cuando el referente se recupera del contexto: continuidad referencial y límites de omisión. | Sneddon et al. (2010), §4.112. |
| U44 | Elipsis de sujetos no humanos: recuperar referentes de objetos, hechos y entidades sin ambigüedad. | Sneddon et al. (2010), §4.113. |
| U45 | Conservación de partes del sintagma nominal durante la elipsis: qué material permanece para identificar el referente. | Sneddon et al. (2010), §4.114. |
| U46 | Elipsis de elementos distintos del sujeto: omisión controlada de constituyentes recuperables. | Sneddon et al. (2010), §4.115. |
| U47 | Elipsis múltiple: varias omisiones en estructuras coordinadas y paralelas, con reconstrucción del contenido implícito. | Sneddon et al. (2010), §4.116. |
| U48 | Elipsis posesiva: recuperación del poseedor y del elemento omitido en el sintagma nominal. | Sneddon et al. (2010), §4.117. |
| U49 | Elipsis en respuestas: respuestas breves, recuperación contextual y diferencia entre fragmento aceptable y oración completa. | Sneddon et al. (2010), §4.118. |
| U50 | Aposición nominal: identificar, renombrar y precisar un referente mediante sintagmas yuxtapuestos. | Sneddon et al. (2010), §§2.61–2.63. |
| U51 | Pronombres indefinidos y sustitutos pronominales: referencia no específica, alcance y selección contextual. | Sneddon et al. (2010), §§2.67–2.69 y 2.83–2.92. |
| U52 | Interrogativos con **saja** y formas de elección libre con **pun**: alcance de quién/qué/dónde/cuánto y ortografía; ampliar U15 sin repetir el uso aditivo. | Sneddon et al. (2010), §§2.83–2.96 y 4.22; U15 como base. |
| U53 | Cuantificadores y números indefinidos: cantidad aproximada, distribución y alcance dentro del sintagma nominal. | Sneddon et al. (2010), §§2.106–2.117. |
| U54 | Clasificadores y partitivos: selección del clasificador y expresión de porciones/unidades en contextos informativos. | Sneddon et al. (2010), §§2.21–2.33. |
| U55 | Comparativas y equativas: alcance de lebih/kurang, se- y expresiones de igualdad; contrastar con superlativos ya conocidos. | Sneddon et al. (2010), §§2.101–2.105. |
| U56 | Adjuntos de manera: expresiones con dengan y secara, colocación y registro formal. | Sneddon et al. (2010), §§2.168–2.169. |
| U57 | Adjuntos preposicionales de excepción, medio e información temática: diferenciar la relación expresada por cada frase preposicional. | Sneddon et al. (2010), §§2.209–2.215. |
| U58 | Orden de negación, marcadores temporales y modales en el predicado: interpretar combinaciones sin trasladar el orden del español. | Sneddon et al. (2010), §§2.133–2.159. |
| U59 | Integración de sintagmas, complementos, foco y elipsis en lectura y reformulación de textos; solo estructuras previamente enseñadas. | Síntesis de Sneddon et al. (2010), capítulos 2–4; revisar solapamiento antes de definir ejemplos. |
| U60 | Proyecto integrador B2: lectura, análisis, argumentación y producción guiada con estructuras de U1–U59, sin introducir vocabulario nuevo para inflar el inventario. | Síntesis curricular del nivel; no es una certificación MCER/BIPA. |

## U24 implementada en rama

U24 desarrolla la correlación de grado y consecuencia documentada en Sneddon et al. (2010), §4.88. Incluye `begitu`, `demikian`, `sedemikian`, `sehingga` y `sampai`, además del uso de `-nya` con sedemikian y la variante con adverbio de manera. Los ejemplos indonesios son los documentados por la fuente; no se inventan oraciones para rellenar ejercicios. El diseño detallado está en docs/B2_U24_DESIGN.md.

## U32 implementada en rama

U32 desarrolla la correlación **kalau/apabila … maka** de Sneddon et al. (2010), §4.96. **kalau** y **apabila** introducen la cláusula subordinada de condición; una cláusula que comienza con **maka** expresa la consecuencia («entonces»). Se usan únicamente los dos ejemplos documentados por la fuente: «Apabila pemerintah Sri Langka tidak mengambil langkah tegas, maka India akan protes» y «Kalau teori ini benar, maka jawaban itu harus kita pertimbangkan lagi». La unidad no reenseña las condiciones básicas de B1 U18: se centra en hacer explícita la cláusula de consecuencia. Cinco lecciones authored, 16 ejercicios y cuatro tipos; sin vocabulario/IDs nuevos ni audio. Permanece oculta/no publicada. Diseño: docs/B2_U32_DESIGN.md.
## U31 implementada en rama

U31 desarrolla **entah … entah** según Sneddon et al. (2010), §4.95. Usa únicamente tres ejemplos documentados: «Entah dia bodoh entah malas, dia tidak pernah menyelesaikan pekerjaannya», «Entah disetujui entah tidak, dia tetap akan mengusulkan gagasannya» y el ejemplo largo sobre las posibles causas de que no se encuentren monos muertos. Cubre alternativas no resueltas, elipsis de elementos compartidos y la posibilidad de colocar primero la cláusula de resultado. Cinco lecciones authored, 16 ejercicios, cuatro tipos, sin vocabulario/IDs nuevos; oculta/no publicada. Diseño: docs/B2_U31_DESIGN.md.

## U30 implementada en rama

U30 desarrolla **baru** como marcador de foco temporal «no hasta / solo entonces», Sneddon et al. (2010), §4.94. Incluye los cuatro ejemplos documentados: «Baru setelah keluar dari desa ketiga tokoh kita dapat naik dokar», «Baru pukul sepuluh berita itu diketahui», «Sore hari, sehabis bekerja, baru kita pulang» y «Malam harinya baru aku pergi ke Hotel Homan». Enseña las dos posiciones generales descritas por la fuente y distingue el marcador temporal del adjetivo léxico `baru` «nuevo». Cinco lecciones authored, 16 ejercicios, cuatro tipos, sin vocabulario/IDs nuevos; oculta/no publicada. Diseño: docs/B2_U30_DESIGN.md.

## U29 implementada en rama

U29 desarrolla la concesión escalar de §4.93 con **bagaimanapun/betapapun + adjetivo + -nya ... namun/toh**. Usa únicamente los dos ejemplos documentados: «Betapapun baiknya orang Eropah itu pada kita, toh mereka takut mengambil risiko» y «Bagaimanapun terbukanya pemikiran Nurcholish, di kalangan kebanyakan umat pemikiran itu agak susah diterima». Enseña que `-nya` se adjunta al adjetivo, que la segunda cláusula puede comenzar con `namun` o `toh`, y que `namun` puede omitirse. Distingue el uso de enlace discursivo de `bagaimanapun`, remitido por la fuente a §4.100/U35. Cinco lecciones authored, 16 ejercicios y cuatro tipos; sin vocabulario/IDs nuevos; oculta/no publicada. Diseño: docs/B2_U29_DESIGN.md.

## U28 implementada en rama

U28 desarrolla la preferencia de §4.92 con **lebih baik/sebaiknya ... daripada**. Usa los dos ejemplos documentados por Sneddon et al. (2010): «Daripada mati kelaparan, lebih baik kita pindah saja» y «Sebaiknya mereka menyerah saja, daripada melawan». La unidad cubre el papel de `daripada`, el orden flexible de las dos cláusulas y `saja` como refuerzo frecuente de la opción preferida. Mantiene cinco lecciones authored, 16 ejercicios y cuatro tipos, sin vocabulario/IDs nuevos, y permanece oculta/no publicada. El diseño detallado está en docs/B2_U28_DESIGN.md.

## U27 implementada en rama

U27 desarrolla la correlación concesiva de §4.91 con **meskipun/meski/biarpun ... namun/toh/juga**. Usa únicamente ejemplos documentados por Sneddon et al. (2010): «Meskipun sawahnya banyak, namun kenikmatan hidup sedikit», «Biarpun sumbangannya tidak seberapa, namun dia mempunyai peranan dalam proyek raksasa ini», «Meski keterangan Suryaman seru, toh terasa kurang meyakinkan», «Meskipun hujan lebat, si Amat pergi juga» y «Meskipun sakit, namun anak-anak ini toh sekolah juga». La unidad mantiene cinco lecciones authored, 16 ejercicios y cuatro tipos, sin vocabulario/IDs nuevos, y permanece oculta/no publicada. El diseño detallado está en docs/B2_U27_DESIGN.md.

## U26 implementada en rama

U26 desarrolla la correlación proporcional de §4.90 con **makin/semakin/kian/tambah/bertambah ... makin/semakin**: el aumento de un grado acompaña al aumento del otro. Incluye los ejemplos documentados «Ali makin besar makin sombong», «Orang itu tambah tua tambah kaya», «Ali makin lama makin kurus», «Harga barang semakin lama semakin tinggi» y «Golongan itu bertambah hari bertambah kuat». También incorpora el patrón documentado con *makin sering*. No añade vocabulario ni IDs léxicos y permanece oculta/no publicada. El diseño detallado está en docs/B2_U26_DESIGN.md.

## U25 implementada en rama

U25 desarrolla la correlación temporal de §4.89 con **begitu** como introductor de la primera cláusula y una segunda acción inmediatamente posterior. Se usan los dos ejemplos documentados por Sneddon et al. (2010): «Begitu timbul penyakit baru, segera juga ditemukan obatnya» y «Begitu musim hujan tiba, jalan itu tertutup air». La unidad contrasta explícitamente este uso temporal con el begitu de grado–resultado de U24 (§4.88), no añade vocabulario ni IDs léxicos y permanece oculta/no publicada. El diseño detallado está en docs/B2_U25_DESIGN.md.

## U23 implementada en rama

U23 desarrolla la estructura documentada en Sneddon et al. (2010), §4.87, donde `asal(kan)` introduce una condición sobre la acción de la primera cláusula después de una construcción con `bukan`. La unidad se mantiene deliberadamente source-bound porque §4.87 ofrece un ejemplo central; no se inventan nuevas oraciones indonesias para rellenar ejercicios. El diseño detallado está en docs/B2_U23_DESIGN.md.

## Primera unidad de la secuencia: U20

U20 desarrolla **baik … maupun** a partir de los ejemplos documentados en Sneddon et al. (2010), §4.82. El alcance incluye miembros con la misma función sintáctica, lectura negativa «ni … ni …», omisión documentada de baik y coordinación de más de dos elementos. Se evita inventar oraciones o añadir IDs léxicos cuando no son necesarios. El diseño detallado está en docs/B2_U20_DESIGN.md.

## Fuentes de referencia

1. Sneddon, J. N., Adelaar, A., Djenar, D. N. & Ewing, M. C. (2010). *Indonesian: A Comprehensive Grammar*, 2.ª ed., capítulo 4, especialmente §§4.81–4.118; capítulo 2, §§2.21–2.33, 2.61–2.63, 2.83–2.117, 2.101–2.105, 2.133–2.159 y 2.168–2.215. [Ficha editorial Routledge](https://www.routledge.com/Indonesian-A-Comprehensive-Grammar/Sneddon-Adelaar-Djenar-Ewing/p/book/9780415581547). [Vista previa del contenido y tabla de secciones](https://api.pageplace.de/preview/DT0400.9781135873448_A23809813/preview-9781135873448_A23809813.pdf).
2. Badan Pengembangan dan Pembinaan Bahasa (2017). *Tata Bahasa Baku Bahasa Indonesia*, 4.ª ed. Usar como referencia complementaria para norma y revisión de estructuras; no asumir que una mención aislada certifica la naturalidad de cada ejemplo.
3. Las propuestas de U21–U60 son un mapa de trabajo. Antes de implementar cada unidad, contrastar el alcance exacto con B1 y B2 anterior, seleccionar ejemplos documentados y mantener las formas nuevas en not_checked o cross_checked según la evidencia disponible. No marcar verified_primary.


## U33 implementada en rama — 22 nov 2026

U33 desarrolla la correlación escalar `jangankan … pun` según Sneddon et al. (2010), §4.97. Usa los tres ejemplos documentados de la sección, con cinco lecciones authored y 16 ejercicios (3/3/3/3/4) en cuatro tipos. No añade vocabulario/IDs ni audio; permanece oculta/no publicada. El diseño y las pruebas source-bound están en `docs/B2_U33_DESIGN.md`. La estructura y la correspondencia con la fuente no equivalen a validación nativa ni certificación MCER/BIPA.


## U34 implementada en rama — 22 nov 2026

U34 desarrolla conectores de adición entre oraciones según Sneddon et al. (2010), §4.99. Distingue además/continuación/refuerzo para selain itu, di samping itu, kecuali itu, lagi pula, juga, selanjutnya, bahkan, apalagi y malah/malahan. Usa los tres ejemplos documentados de la sección, cinco lecciones authored y 16 ejercicios (3/3/3/3/4), cuatro tipos. Sin vocabulario/IDs nuevos ni audio; permanece oculta/no publicada. Diseño: `docs/B2_U34_DESIGN.md`. Pendiente CI y PR; no equivale a validación nativa ni certificación MCER/BIPA.


## U35 implementada en rama

U35 desarrolla los conectores de contraste entre oraciones de Sneddon et al. (2010), §§4.98–4.100. Enseña namun/namun demikian, biarpun/walaupun/meskipun demikian/begitu, tetapi/akan tetapi, sebaliknya, malah/malahan/bahkan en lectura contrastiva y bagaimanapun (juga). Distingue los sentence linkers de la coordinación dentro de una oración; compara los usos contrastivos de malah/malahan/bahkan con sus usos aditivos de U34 y evita repetir la correlativa concesiva de U27 y el bagaimanapun + adjetivo + -nya de U29.

La unidad usa únicamente ejemplos documentados en la fuente. Tiene cinco lecciones authored, 16 ejercicios (3/3/3/3/4), cuatro tipos (mc, translate_es_id, order, write), cero vocabulario/IDs nuevos y ningún audio. Permanece oculta/no publicada. Diseño: docs/B2_U35_DESIGN.md. Fuente y pruebas estructurales no equivalen a validación nativa ni certificación MCER/BIPA.


## U41–U45 implementadas en rama — 22 nov 2026

- U41: adjuntos de probabilidad y veracidad (§4.107); U42: adjuntos de reporte y atribución (§4.108); U43: elipsis de sujeto humano (§4.112); U44: elipsis de sujetos no humanos (§4.113); U45: retención de componentes del sintagma nominal (§4.114).
- Cada unidad tiene cinco lecciones authored y 16 ejercicios (3/3/3/3/4), cuatro tipos (mc, translate_es_id, order, write), sin vocabulario/IDs nuevos ni audio. Se reutilizan ejemplos documentados de Sneddon et al. (2010); las tareas de producción y análisis se mantienen en español para no inventar frases indonesias.
- Diseño detallado: docs/B2_U41_DESIGN.md a docs/B2_U45_DESIGN.md. Rama curriculum/b2-u41-u45-stance-ellipsis-20261122. U41–U45 permanecen ocultas/no publicadas.
- No modifica A1/A2/B1, IndexedDB v1, backup JSON v3, biblioteca Piper ni dependencias. Implementación y pruebas estructurales no equivalen a validación nativa ni certificación MCER/BIPA.


## Acceso real de U1–U45 en PR #705 — 22 nov 2026

Se ampliaron los filtros del selector y ruta de aprendizaje, el progreso visible, el vocabulario que recibe el tutor, la inferencia de nivel del tutor y el fallback de traducción contextual para incluir las unidades B2 implementadas U1–U45. Los IDs futuros U46–U60 continúan fuera de esas superficies. El primer CI había detectado límites obsoletos U1–U5 y un baseline U1–U40; ambos contratos se actualizaron. CI del último commit aún pendiente. La puerta de desbloqueo entre unidades sigue secuencial; U41–U45 no se publican antes de la aprobación normal.


## U46–U50 integradas en main — PR #706 — 22 nov 2026

- U46 elipsis de palabras distintas del sujeto (§4.115); U47 elipsis múltiple (§4.116); U48 elipsis de posesivos (§4.117); U49 elipsis en respuestas (§4.118); U50 integración de §§4.112–4.118.
- Cinco lecciones authored y 16 ejercicios por unidad (3/3/3/3/4), cuatro tipos; sin vocabulario/IDs nuevos ni audio. U46–U49 reutilizan ejemplos documentados de las secciones correspondientes; U50 reutiliza ejemplos fuente de las unidades previas como repaso integrador.
- Diseño detallado: docs/B2_U46_DESIGN.md a docs/B2_U50_DESIGN.md. Rama curriculum/b2-u46-u50-ellipsis-integration-20261122. U46–U50 permanecen ocultas/no publicadas; CI/PR pendientes.
- Los filtros de aprendizaje, progreso, tutor y traducción contextual se amplían a U1–U50; U51–U60 siguen fuera de esas superficies. Se conserva el desbloqueo secuencial.
- No modifica A1/A2/B1, IndexedDB v1, backup JSON v3, biblioteca Piper ni dependencias. No equivale a validación nativa ni certificación MCER/BIPA.


## U51–U55 — diseño preparado — 22 nov 2026

- U51 pronombres indefinidos y sustitutos pronominales (§§2.67–2.69, 2.83–2.92).
- U52 interrogativos con saja y libre elección con pun (§§2.83–2.96, 4.22; continuidad de U15).
- U53 cuantificadores y números indefinidos (§§2.106–2.117).
- U54 clasificadores y partitivos (§§2.21–2.33).
- U55 comparativas y equativas (§§2.101–2.105).
- Diseños: docs/B2_U51_DESIGN.md … docs/B2_U55_DESIGN.md. La implementación debe conservar cinco lecciones authored y 16 ejercicios por unidad, sin inventar frases indonesias para rellenar el recuento.


## U51–U55 integradas en main — PR #708 — 22 nov 2026
- U51 pronombres indefinidos y sustitutos pronominales (§§2.67–2.69, 2.83–2.92); U52 interrogativos con saja y libre elección con pun (§§2.83–2.96, 4.22); U53 cuantificadores y números indefinidos (§§2.106–2.117); U54 clasificadores y partitivos (§§2.21–2.33); U55 comparativas y equativas (§§2.101–2.105).
- Cinco lecciones authored y 16 ejercicios por unidad (3/3/3/3/4), cuatro tipos (mc, translate_es_id, order, write). Sin vocabulario/IDs nuevos ni audio; se reutilizan ejemplos documentados y las actividades de análisis se responden en español.
- Filtros de aprendizaje, progreso, tutor y traducción contextual ampliados a U1–U55; U56–U60 siguen excluidas. Unidades ocultas/no publicadas; la fuente y las pruebas estructurales no equivalen a validación nativa ni certificación MCER/BIPA.


## U56–U60 integradas en main — PR #710 — 22 nov 2026
- U56 adverbios de manera con dengan y secara (§§2.168–2.169), con ejemplos fuente para ambas construcciones.
- U57 adjuntos preposicionales (§§2.209–2.215): instrumento/medio, compañía, beneficiario, razón, comparación, excepción y tema.
- U58 negación, marcadores temporales, modales y combinaciones de alcance (§§2.133–2.159).
- U59 integra grupos, adjuntos, complementos, foco y elipsis usando ejemplos ya enseñados. U60 es el proyecto integrador de lectura, análisis, argumentación y producción guiada; no añade vocabulario para inflar el inventario.
- Cada unidad contiene cinco lecciones authored y 16 ejercicios (3/3/3/3/4), cuatro tipos. Sin vocabulario/IDs nuevos ni audio. Los filtros de aprendizaje, progreso, tutor y traducción contextual incluyen U1–U60; U6–U60 siguen ocultas/no publicadas.
- PR #710 fusionada mediante squash en `main` (commit `a816c8c01a9920e2042c7fa5bddde50aa4c0f7fa`). CI pre-merge y regresión post-merge completados con éxito; GitHub Pages desplegado. No modifica IndexedDB v1, backup JSON v3, biblioteca Piper ni dependencias. La correspondencia con la fuente y las pruebas estructurales no equivalen a validación nativa ni certificación MCER/BIPA.
