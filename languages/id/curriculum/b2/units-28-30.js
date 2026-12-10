(function(root){
'use strict';
const units = [
{
                                id: 'b2_u28',
                                title: 'Unidad 28: preferencia — lebih baik / sebaiknya ... daripada',
                                subtitle: 'es mejor ... que; preferencia entre alternativas',
                                description: 'Compara dos alternativas y expresa que una es preferible a la otra mediante lebih baik o sebaiknya y daripada.',
                                goal: 'Reconocer la comparación de preferencia de §4.92, identificar el papel de lebih baik/sebaiknya y daripada, y conservar el alcance de saja cuando la fuente lo documenta.',
                                vocab: [],
                                lessons: [
                                    {
                                        title: '1. Lebih baik ... daripada: elegir la alternativa preferida',
                                        objective: 'Reconoce la relación de preferencia entre dos cláusulas introducida por lebih baik y daripada.',
                                        grammar: 'Sneddon et al. (2010), §4.92 describe una construcción que contrasta dos cláusulas con el sentido «es mejor que ... que». La primera puede comenzar con lebih baik y la alternativa se introduce con daripada. Ejemplo documentado: «Daripada mati kelaparan, lebih baik kita pindah saja».',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u28_l1_e1', type: 'mc', prompt: '¿Qué relación expresa «Daripada mati kelaparan, lebih baik kita pindah saja»?', options: ['Una preferencia entre dos alternativas', 'Una concesión entre dos cláusulas', 'Una consecuencia de grado'], answer: 0, explanation: '§4.92 trata esta construcción como un contraste del tipo «es mejor ... que ...».' },
                                            { id: 'b2u28_l1_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «En lugar de morir de hambre, es mejor que nos mudemos».', answer: 'Daripada mati kelaparan, lebih baik kita pindah saja.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.92.' },
                                            { id: 'b2u28_l1_e3', type: 'order', prompt: 'Ordena la oración documentada.', words: ['Daripada', 'mati', 'kelaparan,', 'lebih', 'baik', 'kita', 'pindah', 'saja.'], correctOrder: ['Daripada', 'mati', 'kelaparan,', 'lebih', 'baik', 'kita', 'pindah', 'saja.'], explanation: 'Daripada introduce la alternativa contrastada; lebih baik marca la opción preferida.' }
                                        ]
                                    },
                                    {
                                        title: '2. El papel de daripada',
                                        objective: 'Identifica qué alternativa queda en contraste con la opción preferida.',
                                        grammar: 'En §4.92, daripada introduce la alternativa frente a la que se evalúa la opción preferida. En el ejemplo fuente, mati kelaparan es la alternativa rechazada y pindah es la opción presentada como mejor.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u28_l2_e1', type: 'mc', prompt: 'En «Daripada mati kelaparan, lebih baik kita pindah saja», ¿qué alternativa se presenta como preferida?', options: ['kita pindah', 'mati kelaparan', 'daripada'], answer: 0, explanation: 'Lebih baik introduce la opción preferida: kita pindah.' },
                                            { id: 'b2u28_l2_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «En lugar de morir de hambre, es mejor que nos mudemos».', answer: 'Daripada mati kelaparan, lebih baik kita pindah saja.', answerLanguage: 'id', direction: 'es→id', explanation: 'Se reutiliza el ejemplo documentado para recuperación activa.' },
                                            { id: 'b2u28_l2_e3', type: 'mc', prompt: '¿Qué introduce daripada en la construcción?', options: ['La alternativa frente a la que se evalúa la preferencia', 'El resultado de la decisión', 'La segunda parte de una concesión'], answer: 0, explanation: 'Daripada introduce la alternativa de comparación o contraste.' }
                                        ]
                                    },
                                    {
                                        title: '3. Sebaiknya: recomendación preferida',
                                        objective: 'Reconoce sebaiknya como otra forma documentada de expresar la opción preferida.',
                                        grammar: '§4.92 también documenta sebaiknya «es mejor / sería preferible». Puede aparecer con saja y la alternativa se introduce con daripada. Ejemplo: «Sebaiknya mereka menyerah saja, daripada melawan».',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u28_l3_e1', type: 'mc', prompt: '¿Qué aporta sebaiknya en «Sebaiknya mereka menyerah saja, daripada melawan»?', options: ['Presenta la opción preferida o recomendada', 'Introduce la alternativa rechazada', 'Introduce una concesión'], answer: 0, explanation: 'Sebaiknya presenta la opción que se considera preferible.' },
                                            { id: 'b2u28_l3_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Es mejor que se rindan, en lugar de luchar».', answer: 'Sebaiknya mereka menyerah saja, daripada melawan.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.92.' },
                                            { id: 'b2u28_l3_e3', type: 'order', prompt: 'Ordena la oración documentada.', words: ['Sebaiknya', 'mereka', 'menyerah', 'saja,', 'daripada', 'melawan.'], correctOrder: ['Sebaiknya', 'mereka', 'menyerah', 'saja,', 'daripada', 'melawan.'], explanation: 'Sebaiknya presenta la opción preferida y daripada introduce la alternativa.' }
                                        ]
                                    },
                                    {
                                        title: '4. Saja y el énfasis de la preferencia',
                                        objective: 'Reconoce el uso documentado de saja para reforzar la opción preferida en estas construcciones.',
                                        grammar: 'La fuente señala que la cláusula con lebih baik/sebaiknya frecuentemente contiene saja «just», que enfatiza el contraste. No se debe convertir saja en un requisito universal: aquí se enseña como el elemento que aparece en los ejemplos documentados.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u28_l4_e1', type: 'mc', prompt: '¿Qué función cumple saja en los ejemplos de §4.92?', options: ['Puede reforzar el contraste de la opción preferida', 'Introduce la alternativa de daripada', 'Convierte la oración en concesiva'], answer: 0, explanation: 'Sneddon indica que la cláusula con lebih baik/sebaiknya frecuentemente contiene saja para enfatizar el contraste.' },
                                            { id: 'b2u28_l4_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «En lugar de morir de hambre, es mejor que nos mudemos».', answer: 'Daripada mati kelaparan, lebih baik kita pindah saja.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.92.' },
                                            { id: 'b2u28_l4_e3', type: 'mc', prompt: '¿Cuál afirmación es correcta?', options: ['Saja aparece frecuentemente con la opción preferida en los ejemplos de §4.92', 'Saja siempre debe aparecer con daripada', 'Saja introduce la cláusula alternativa'], answer: 0, explanation: 'La fuente presenta saja como un refuerzo frecuente de la cláusula con lebih baik/sebaiknya.' }
                                        ]
                                    },
                                    {
                                        title: '5. Integración: ambas direcciones del contraste',
                                        objective: 'Integra lebih baik, sebaiknya y daripada y reconoce que cualquiera de las dos alternativas puede aparecer primero.',
                                        grammar: '§4.92 permite que cualquiera de las dos cláusulas aparezca primero. La construcción puede presentar primero la alternativa con daripada o empezar directamente con sebaiknya/lebih baik. Los dos ejemplos fuente muestran ambos órdenes.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u28_l5_e1', type: 'mc', prompt: '¿Qué indica §4.92 sobre el orden de las dos cláusulas?', options: ['Cualquiera de las dos puede aparecer primero', 'Siempre debe aparecer daripada primero', 'Siempre debe aparecer lebih baik primero'], answer: 0, explanation: 'La fuente dice explícitamente que cualquiera de las dos cláusulas puede ocurrir primero.' },
                                            { id: 'b2u28_l5_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Es mejor que se rindan, en lugar de luchar».', answer: 'Sebaiknya mereka menyerah saja, daripada melawan.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.92.' },
                                            { id: 'b2u28_l5_e3', type: 'translate_es_id', prompt: 'Traduce al indonesio: «En lugar de morir de hambre, es mejor que nos mudemos».', answer: 'Daripada mati kelaparan, lebih baik kita pindah saja.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.92.' },
                                            { id: 'b2u28_l5_e4', type: 'write', prompt: 'Reconstruye de memoria uno de los dos ejemplos documentados de U28 y explica en español qué alternativa se prefiere y cuál introduce daripada.', answerLanguage: 'id', hint: 'Elige uno de los dos ejemplos fuente trabajados en la unidad; no inventes una oración indonesia nueva.', modelAnswer: 'Sebaiknya mereka menyerah saja, daripada melawan.' }
                                        ]
                                    }
                                ]
                            },
{
                                id: 'b2_u29',
                                title: 'Unidad 29: concesión escalar — bagaimanapun/betapapun ... -nya',
                                subtitle: 'por muy ... que sea; aun así',
                                description: 'Expresa que una acción o estado se mantiene aunque la primera cláusula alcance un grado extremo de una cualidad, mediante bagaimanapun/betapapun + adjetivo + -nya y una segunda cláusula marcada por namun o toh.',
                                goal: 'Reconocer la construcción concesiva escalar de §4.93, formar la primera cláusula con adjetivo + -nya y distinguir el segundo miembro con namun/toh de los usos discursivos de bagaimanapun.',
                                vocab: [],
                                lessons: [
                                    {
                                        title: '1. Betapapun + adjetivo + -nya',
                                        objective: 'Reconoce cómo betapapun introduce una cualidad de grado variable y cómo -nya se adjunta al adjetivo.',
                                        grammar: 'Sneddon et al. (2010), §4.93 describe una primera cláusula adjetival en la que -nya se adjunta al adjetivo. Ejemplo documentado: «Betapapun baiknya orang Eropah itu pada kita, toh mereka takut mengambil risiko». La idea es «por muy amables que sean ... aun así ...».',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u29_l1_e1', type: 'mc', prompt: 'En «Betapapun baiknya orang Eropah itu pada kita, toh mereka takut mengambil risiko», ¿qué forma lleva el sufijo -nya?', options: ['baiknya', 'betapapun', 'toh'], answer: 0, explanation: 'La fuente especifica que -nya se adjunta al adjetivo de la primera cláusula: baik + -nya.' },
                                            { id: 'b2u29_l1_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Por muy amables que sean con nosotros esas personas europeas, aun así temen correr riesgos».', answer: 'Betapapun baiknya orang Eropah itu pada kita, toh mereka takut mengambil risiko.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.93.' },
                                            { id: 'b2u29_l1_e3', type: 'order', prompt: 'Ordena la primera cláusula del ejemplo documentado.', words: ['Betapapun', 'baiknya', 'orang', 'Eropah', 'itu', 'pada', 'kita,'], correctOrder: ['Betapapun', 'baiknya', 'orang', 'Eropah', 'itu', 'pada', 'kita,'], explanation: 'Betapapun precede al adjetivo marcado con -nya.' }
                                        ]
                                    },
                                    {
                                        title: '2. Bagaimanapun + adjetivo + -nya',
                                        objective: 'Reconoce bagaimanapun en la misma construcción concesiva escalar y analiza el adjetivo nominalizado con -nya.',
                                        grammar: 'La fuente documenta también bagaimanapun con adjetivo + -nya. Ejemplo: «Bagaimanapun terbukanya pemikiran Nurcholish, di kalangan kebanyakan umat pemikiran itu agak susah diterima». Aquí no aparece namun en la segunda cláusula: §4.93 señala expresamente que namun puede omitirse.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u29_l2_e1', type: 'mc', prompt: '¿Qué rasgo morfológico comparte «terbukanya» con «baiknya»?', options: ['El adjetivo lleva -nya', 'El adjetivo lleva -kan', 'La forma lleva el prefijo meN-'], answer: 0, explanation: 'Ambos ejemplos muestran -nya adjunto al adjetivo de la primera cláusula.' },
                                            { id: 'b2u29_l2_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Por muy abierta que sea la mentalidad de Nurcholish, entre la mayoría de los creyentes esa idea es bastante difícil de aceptar».', answer: 'Bagaimanapun terbukanya pemikiran Nurcholish, di kalangan kebanyakan umat pemikiran itu agak susah diterima.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.93.' },
                                            { id: 'b2u29_l2_e3', type: 'order', prompt: 'Ordena la primera cláusula del ejemplo documentado.', words: ['Bagaimanapun', 'terbukanya', 'pemikiran', 'Nurcholish,'], correctOrder: ['Bagaimanapun', 'terbukanya', 'pemikiran', 'Nurcholish,'], explanation: 'Bagaimanapun introduce la cláusula adjetival y -nya aparece en terbukanya.' }
                                        ]
                                    },
                                    {
                                        title: '3. Namun y toh: el segundo miembro',
                                        objective: 'Distingue los dos marcadores documentados para introducir la segunda cláusula concesiva.',
                                        grammar: '§4.93 indica que la segunda cláusula se introduce con namun o toh, ambos con el sentido de «sin embargo». El primer ejemplo usa toh; el segundo demuestra que namun puede faltar. No hay que añadir ambos marcadores obligatoriamente.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u29_l3_e1', type: 'mc', prompt: '¿Qué marcador aparece en el ejemplo con «Betapapun baiknya ...»?', options: ['toh', 'namun', 'tetapi'], answer: 0, explanation: 'El ejemplo de betapapun usa toh en la segunda cláusula.' },
                                            { id: 'b2u29_l3_e2', type: 'mc', prompt: '¿Qué dice §4.93 sobre namun?', options: ['Puede omitirse de la segunda cláusula', 'Debe aparecer en todas las oraciones', 'Solo puede aparecer en la primera cláusula'], answer: 0, explanation: 'La fuente proporciona un ejemplo con bagaimanapun en el que namun está ausente.' },
                                            { id: 'b2u29_l3_e3', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Por muy amables que sean con nosotros esas personas europeas, aun así temen correr riesgos».', answer: 'Betapapun baiknya orang Eropah itu pada kita, toh mereka takut mengambil risiko.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.93.' }
                                        ]
                                    },
                                    {
                                        title: '4. No confundir la concesión escalar con el conector discursivo',
                                        objective: 'Distingue bagaimanapun + adjetivo + -nya dentro de una cláusula de su uso para enlazar con la oración precedente.',
                                        grammar: 'En §4.93, bagaimanapun también se señala como forma capaz de enlazar la cláusula siguiente con la oración anterior; ese uso se remite a §4.100, conectores discursivos de contraste. Esta unidad se centra en el patrón concesivo escalar con adjetivo + -nya; el uso de enlace entre oraciones se estudiará en U35.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u29_l4_e1', type: 'mc', prompt: '¿Qué patrón identifica el objetivo central de U29?', options: ['Bagaimanapun/betapapun + adjetivo + -nya en la primera cláusula', 'Bagaimanapun al inicio de una oración independiente como conector discursivo', 'Bagaimanapun seguido de un sustantivo sin sufijo'], answer: 0, explanation: 'U29 se limita al patrón escalar descrito en §4.93; el conector entre oraciones se reserva para U35.' },
                                            { id: 'b2u29_l4_e2', type: 'mc', prompt: '¿A qué sección remite Sneddon para bagaimanapun como enlace con la oración precedente?', options: ['§4.100', '§4.82', '§4.92'], answer: 0, explanation: 'La propia sección §4.93 remite al uso discursivo de §4.100.' },
                                            { id: 'b2u29_l4_e3', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Por muy abierta que sea la mentalidad de Nurcholish, entre la mayoría de los creyentes esa idea es bastante difícil de aceptar».', answer: 'Bagaimanapun terbukanya pemikiran Nurcholish, di kalangan kebanyakan umat pemikiran itu agak susah diterima.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.93.' }
                                        ]
                                    },
                                    {
                                        title: '5. Integración: grado extremo y resultado persistente',
                                        objective: 'Integra ambas variantes de la primera cláusula y reconoce cuándo el segundo marcador está presente o ausente.',
                                        grammar: 'La concesión escalar no expresa una condición ordinaria: presenta una cualidad en grado extremo y afirma que la segunda situación se mantiene. La primera cláusula contiene bagaimanapun/betapapun + adjetivo + -nya; la segunda puede comenzar con namun o toh, y namun puede omitirse.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u29_l5_e1', type: 'mc', prompt: '¿Qué estructura morfológica se espera en el adjetivo de la primera cláusula?', options: ['Adjetivo + -nya', 'Adjetivo + -kan', 'Adjetivo reduplicado obligatoriamente'], answer: 0, explanation: 'El sufijo -nya se adjunta al adjetivo en la primera cláusula.' },
                                            { id: 'b2u29_l5_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Por muy amables que sean con nosotros esas personas europeas, aun así temen correr riesgos».', answer: 'Betapapun baiknya orang Eropah itu pada kita, toh mereka takut mengambil risiko.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.93.' },
                                            { id: 'b2u29_l5_e3', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Por muy abierta que sea la mentalidad de Nurcholish, entre la mayoría de los creyentes esa idea es bastante difícil de aceptar».', answer: 'Bagaimanapun terbukanya pemikiran Nurcholish, di kalangan kebanyakan umat pemikiran itu agak susah diterima.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.93.' },
                                            { id: 'b2u29_l5_e4', type: 'write', prompt: 'Reconstruye de memoria uno de los dos ejemplos documentados de U29 y explica en español cómo funciona el adjetivo + -nya y si aparece namun/toh.', answerLanguage: 'id', hint: 'Elige una frase fuente trabajada en la unidad; no inventes una oración indonesia nueva.', modelAnswer: 'Betapapun baiknya orang Eropah itu pada kita, toh mereka takut mengambil risiko.' }
                                        ]
                                    }
                                ]
                            },
{
                                id: 'b2_u30',
                                title: 'Unidad 30: baru — no hasta / solo entonces',
                                subtitle: 'foco temporal y momento de realización',
                                description: 'Usa baru para señalar que la acción principal no ocurre hasta el momento expresado por una cláusula o un adjunto temporal.',
                                goal: 'Reconocer baru como marcador de foco temporal, distinguir su posición ante el elemento temporal o la cláusula principal y evitar confundirlo con baru «nuevo».',
                                vocab: [],
                                lessons: [
                                    {
                                        title: '1. Baru setelah: no hasta que...',
                                        objective: 'Reconoce baru ante una cláusula temporal introducida por setelah.',
                                        grammar: 'Sneddon et al. (2010), §4.94 explica que baru indica que la acción del verbo principal no ocurre hasta el momento de la cláusula temporal. Ejemplo documentado: «Baru setelah keluar dari desa ketiga tokoh kita dapat naik dokar».',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u30_l1_e1', type: 'mc', prompt: '¿Qué expresa baru en «Baru setelah keluar dari desa ketiga tokoh kita dapat naik dokar»?', options: ['La acción principal no ocurre hasta ese momento', 'La acción principal ocurrió antes', 'El sustantivo dokar es nuevo'], answer: 0, explanation: '§4.94 define este baru como foco temporal: no hasta el momento de la cláusula temporal.' },
                                            { id: 'b2u30_l1_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «No fue hasta después de salir del tercer pueblo que nuestros tres personajes pudieron subir al carruaje».', answer: 'Baru setelah keluar dari desa ketiga tokoh kita dapat naik dokar.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.94.' },
                                            { id: 'b2u30_l1_e3', type: 'order', prompt: 'Ordena la oración documentada.', words: ['Baru', 'setelah', 'keluar', 'dari', 'desa', 'ketiga', 'tokoh', 'kita', 'dapat', 'naik', 'dokar.'], correctOrder: ['Baru', 'setelah', 'keluar', 'dari', 'desa', 'ketiga', 'tokoh', 'kita', 'dapat', 'naik', 'dokar.'], explanation: 'En este patrón, baru precede a la cláusula temporal.' }
                                        ]
                                    },
                                    {
                                        title: '2. Baru + adjunto temporal',
                                        objective: 'Reconoce baru cuando precede directamente a una expresión de tiempo dentro de la oración.',
                                        grammar: 'La fuente señala que baru también puede aparecer dentro de una cláusula con un adjunto temporal. Ejemplo: «Baru pukul sepuluh berita itu diketahui» («La noticia no se supo hasta las diez»).',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u30_l2_e1', type: 'mc', prompt: 'En «Baru pukul sepuluh berita itu diketahui», ¿qué elemento temporal sigue a baru?', options: ['pukul sepuluh', 'berita itu', 'diketahui'], answer: 0, explanation: 'Baru precede directamente al adjunto temporal pukul sepuluh.' },
                                            { id: 'b2u30_l2_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «La noticia no se supo hasta las diez».', answer: 'Baru pukul sepuluh berita itu diketahui.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.94.' },
                                            { id: 'b2u30_l2_e3', type: 'order', prompt: 'Ordena la oración documentada.', words: ['Baru', 'pukul', 'sepuluh', 'berita', 'itu', 'diketahui.'], correctOrder: ['Baru', 'pukul', 'sepuluh', 'berita', 'itu', 'diketahui.'], explanation: 'El marcador baru puede preceder directamente al elemento temporal.' }
                                        ]
                                    },
                                    {
                                        title: '3. Baru al final del bloque temporal',
                                        objective: 'Reconoce la posición de baru después de la expresión temporal y antes de la acción principal.',
                                        grammar: '§4.94 documenta que baru puede preceder al elemento temporal o a la cláusula principal. Ejemplo: «Sore hari, sehabis bekerja, baru kita pulang». La expresión temporal aparece primero y baru precede a la cláusula principal.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u30_l3_e1', type: 'mc', prompt: 'En «Sore hari, sehabis bekerja, baru kita pulang», ¿dónde aparece baru?', options: ['Después del bloque temporal y antes de la acción principal', 'Antes de sore hari', 'Después del verbo pulang'], answer: 0, explanation: 'La expresión temporal precede a baru; baru marca el momento de la acción principal.' },
                                            { id: 'b2u30_l3_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Por la tarde, después de trabajar, solo entonces regresamos a casa».', answer: 'Sore hari, sehabis bekerja, baru kita pulang.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.94.' },
                                            { id: 'b2u30_l3_e3', type: 'order', prompt: 'Ordena la oración documentada.', words: ['Sore', 'hari,', 'sehabis', 'bekerja,', 'baru', 'kita', 'pulang.'], correctOrder: ['Sore', 'hari,', 'sehabis', 'bekerja,', 'baru', 'kita', 'pulang.'], explanation: 'La posición de baru después del adjunto temporal destaca que la acción principal ocurre solo entonces.' }
                                        ]
                                    },
                                    {
                                        title: '4. Baru en otra posición de la oración',
                                        objective: 'Compara el foco temporal con baru antepuesto a la acción principal después de un adjunto temporal.',
                                        grammar: 'La fuente documenta también «Malam harinya baru aku pergi ke Hotel Homan». El adjunto malam harinya aparece primero y baru precede al predicado principal. Los ejemplos muestran flexibilidad de posición sin cambiar el valor de «no hasta entonces».',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u30_l4_e1', type: 'mc', prompt: 'En «Malam harinya baru aku pergi ke Hotel Homan», ¿qué expresa baru?', options: ['Que la ida ocurrió solo por la noche', 'Que el hotel era nuevo', 'Que la persona fue antes del anochecer'], answer: 0, explanation: 'Malam harinya es el adjunto temporal; baru destaca que la acción ocurre solo entonces.' },
                                            { id: 'b2u30_l4_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «No fui al Hotel Homan hasta la noche».', answer: 'Malam harinya baru aku pergi ke Hotel Homan.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.94.' },
                                            { id: 'b2u30_l4_e3', type: 'mc', prompt: '¿Qué dos posiciones generales permite §4.94?', options: ['Antes del elemento temporal o antes de la cláusula principal', 'Solo al final de la oración', 'Solo inmediatamente después del sujeto'], answer: 0, explanation: 'La fuente indica que baru puede preceder al elemento temporal o a la cláusula principal.' }
                                        ]
                                    },
                                    {
                                        title: '5. Integración: posición y alcance temporal',
                                        objective: 'Integra los patrones documentados y diferencia el foco temporal del significado léxico «nuevo».',
                                        grammar: 'En §4.94, baru funciona como marcador temporal: la acción principal no ocurre hasta el momento de referencia. Puede preceder a la cláusula temporal o al elemento temporal/la cláusula principal. Esta unidad no enseña el adjetivo baru «nuevo», que pertenece al vocabulario léxico.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u30_l5_e1', type: 'mc', prompt: '¿Qué lectura de baru se estudia en U30?', options: ['No hasta / solo entonces', 'Nuevo / reciente', 'Otra vez'], answer: 0, explanation: 'U30 trata el valor de foco temporal descrito en §4.94.' },
                                            { id: 'b2u30_l5_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «La noticia no se supo hasta las diez».', answer: 'Baru pukul sepuluh berita itu diketahui.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.94.' },
                                            { id: 'b2u30_l5_e3', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Por la tarde, después de trabajar, solo entonces regresamos a casa».', answer: 'Sore hari, sehabis bekerja, baru kita pulang.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.94.' },
                                            { id: 'b2u30_l5_e4', type: 'write', prompt: 'Reconstruye de memoria un ejemplo documentado de U30 y explica en español qué momento limita la acción principal.', answerLanguage: 'id', hint: 'Elige una frase fuente de la unidad; no inventes una oración indonesia nueva.', modelAnswer: 'Malam harinya baru aku pergi ke Hotel Homan.' }
                                        ]
                                    }
                                ]
                            }
];
units.forEach((unit,index)=>{ unit.unitNumber=28+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2=root.GUARDI_CURRICULUM_BLOCKS.id.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2['28-30']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
