(function(root){
'use strict';
const units = [
{
                            id: 'b2_u16',
                            title: 'Limitadores y alcance: solo, solamente y especialmente',
                            subtitle: 'Foco restrictivo y selectivo',
                            description: 'Distingue los marcadores que restringen una acción o un constituyente de los que destacan un elemento sin excluir los demás.',
                            goal: 'Interpretar el alcance de hanya, cuma y saja, reconocer sus posiciones y distinguir la exclusividad de la selección enfática con terutama.',
                            vocab: [
                                { id: 'b2u16_cuma', idn: 'cuma', esp: 'solo; solamente (registro coloquial)', ex: 'Mereka cuma minum teh.', exEsp: 'Ellos solo bebieron té.', source: 'Kroeger (2014), §4.2.2, ejemplo 36a; Sneddon et al. (2010), §2.217.', category: 'adverb', tags: ['focus', 'limiter', 'register'] },
                                { id: 'b2u16_terutama', idn: 'terutama', esp: 'principalmente; sobre todo; especialmente', ex: 'Kenaikan pendapatan itu terutama berasal dari pajak.', exEsp: 'El aumento de los ingresos proviene principalmente de los impuestos.', source: 'Sneddon et al. (2010), §2.218.', category: 'adverb', tags: ['focus', 'selective', 'discourse'] }
                            ],
                            lessons: [
                                {
                                    title: '1. Hanya y cuma: restricción y registro',
                                    objective: 'Distingue el uso de hanya y cuma y reconoce que ambos pueden restringir el predicado.',
                                    grammar: 'Hanya y cuma pueden equivaler a «solo» o «solamente». La descripción gramatical de Sneddon incluye ambos entre los limitadores que preceden al predicado. Kroeger observa una tendencia de registro: hanya es más elevado y cuma más coloquial. En Mereka cuma minum teh, el marcador aparece antes del predicado; no concluyas automáticamente que el único elemento permitido es teh: el alcance depende del foco y del contexto.',
                                    vocabIds: ['b2u16_cuma'],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { id: 'b2u16_l1_e1', type: 'mc', prompt: '¿Qué contraste de registro describe la fuente para hanya y cuma?', options: ['Hanya tiende a un registro más elevado y cuma a uno más coloquial.', 'Cuma es siempre formal y hanya siempre vulgar.', 'Los dos son conjunciones concesivas.'], answer: 0, explanation: 'La diferencia es una tendencia de registro, no una regla absoluta sobre toda conversación.' },
                                        { id: 'b2u16_l1_e2', type: 'fill', prompt: 'En Mereka cuma minum teh, cuma precede al predicado y restringe el alcance de la oración. ¿Qué no debes asumir sin contexto?', answer: 'Que el foco sea necesariamente solo el sustantivo teh; también puede abarcar el predicado completo.', hint: 'Distingue el alcance sobre la acción del alcance sobre el objeto.', explanation: 'La posición ayuda, pero el foco exacto se interpreta con la estructura y el contexto.' },
                                        { id: 'b2u16_l1_e3', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Ellos solo bebieron té».', answer: 'Mereka cuma minum teh.', answerLanguage: 'id', direction: 'es→id', explanation: 'Es el ejemplo publicado con cuma en Kroeger (2014).' }
                                    ]
                                },
                                {
                                    title: '2. Saja y la posición del elemento limitado',
                                    objective: 'Reconoce que saja sigue al elemento enfocado y contrasta su posición con hanya.',
                                    grammar: 'Saja suele seguir al constituyente que limita. En Tadi pagi saya makan roti saja, aparece después de makan roti. Hanya, en cambio, suele preceder al predicado. Sneddon también documenta la combinación hanya ... saja para reforzar la lectura restrictiva, como en Dia hanya makan roti saja; la combinación no es obligatoria en todas las oraciones.',
                                    vocabIds: ['b2u16_cuma'],
                                    reviewVocabIds: ['b2u16_cuma'],
                                    exercises: [
                                        { id: 'b2u16_l2_e1', type: 'mc', prompt: 'En Tadi pagi saya makan roti saja, ¿dónde aparece saja?', options: ['Después del elemento que limita: makan roti.', 'Antes del sujeto saya.', 'Al inicio como conjunción.'], answer: 0, explanation: 'Saja sigue al constituyente enfocado en el ejemplo de Sneddon.' },
                                        { id: 'b2u16_l2_e2', type: 'fill', prompt: 'Completa la comparación: hanya suele preceder al predicado; saja suele...', answer: 'seguir al elemento enfocado o limitado.', hint: 'Piensa en la posición relativa al constituyente.', explanation: 'La posición de cada marcador ayuda a identificar el alcance.' },
                                        { id: 'b2u16_l2_e3', type: 'order', prompt: 'Ordena el ejemplo publicado.', words: ['roti', 'Tadi pagi', 'saya', 'makan', 'saja'], correctOrder: ['Tadi pagi', 'saya', 'makan', 'roti', 'saja'], explanation: 'Saja aparece después del constituyente makan roti.' }
                                    ]
                                },
                                {
                                    title: '3. Alcance estrecho y foco del objeto',
                                    objective: 'Distingue el alcance sobre el predicado del foco exclusivo sobre un objeto.',
                                    grammar: 'Mereka cuma minum teh puede recibir una lectura amplia sobre la actividad. Si se quiere focalizar estrechamente el objeto teh, la fuente muestra la construcción escindida Cuma teh yang mereka minum. La secuencia marcada *Mereka minum cuma teh no expresa esa lectura de foco estrecho en el análisis de Kroeger; el asterisco se refiere a esa interpretación, no a toda secuencia imaginable con esas palabras.',
                                    vocabIds: ['b2u16_cuma'],
                                    reviewVocabIds: ['b2u16_cuma'],
                                    exercises: [
                                        { id: 'b2u16_l3_e1', type: 'mc', prompt: '¿Qué construcción de la fuente focaliza estrechamente el objeto teh?', options: ['Cuma teh yang mereka minum.', 'Mereka minum cuma teh.', 'Mereka teh minum cuma yang.'], answer: 0, explanation: 'La construcción escindida coloca el objeto focalizado al inicio.' },
                                        { id: 'b2u16_l3_e2', type: 'fill', prompt: 'En la fuente, el asterisco de *Mereka minum cuma teh indica que la secuencia no es aceptable para la lectura de foco estrecho sobre el objeto. ¿Qué alternativa se documenta?', answer: 'Cuma teh yang mereka minum.', hint: 'El constituyente focalizado se coloca en una construcción escindida.', explanation: 'No conviertas el juicio en una prohibición absoluta para cualquier contexto; se refiere a la lectura indicada.' },
                                        { id: 'b2u16_l3_e3', type: 'write', prompt: 'Explica en español la diferencia entre el alcance amplio sobre la actividad y el foco estrecho sobre el objeto en los dos ejemplos.', answerLanguage: 'es', hint: 'Compara Mereka cuma minum teh con Cuma teh yang mereka minum.', modelAnswer: 'En Mereka cuma minum teh, cuma aparece antes del predicado y puede restringir la actividad completa. Para destacar que el único objeto bebido fue el té, la fuente usa Cuma teh yang mereka minum. La construcción escindida hace explícito el foco estrecho sobre el objeto.' }
                                    ]
                                },
                                {
                                    title: '4. Terutama: selección, no exclusión',
                                    objective: 'Distingue un marcador selectivo de los limitadores que expresan exclusividad.',
                                    grammar: 'Terutama significa «principalmente», «sobre todo» o «especialmente». A diferencia de hanya y cuma, no afirma necesariamente que no existan otras fuentes o elementos. En Kenaikan pendapatan itu terutama berasal dari pajak, los impuestos son la fuente principal, pero la oración no excluye por sí sola otras fuentes. Khususnya también puede destacar un caso particular; semata-mata aparece en la descripción de Sneddon entre los limitadores de lectura exclusiva.',
                                    vocabIds: ['b2u16_terutama'],
                                    reviewVocabIds: ['b2u16_cuma'],
                                    exercises: [
                                        { id: 'b2u16_l4_e1', type: 'mc', prompt: '¿Qué interpretación corresponde mejor a terutama?', options: ['Destaca la fuente principal sin excluir necesariamente otras.', 'Afirma que existe una sola fuente y ninguna otra.', 'Niega por completo la acción.'], answer: 0, explanation: 'Terutama es selectivo: destaca lo principal, no impone siempre exclusividad.' },
                                        { id: 'b2u16_l4_e2', type: 'fill', prompt: '¿Por qué terutama no equivale automáticamente a hanya?', answer: 'Porque terutama destaca lo principal o especialmente relevante, mientras que hanya restringe a solo aquello que se menciona.', hint: 'Contrasta selección principal con exclusividad.', explanation: 'La diferencia afecta a lo que la oración excluye o deja abierto.' },
                                        { id: 'b2u16_l4_e3', type: 'translate_es_id', prompt: 'Traduce al indonesio: «El aumento de los ingresos proviene principalmente de los impuestos».', answer: 'Kenaikan pendapatan itu terutama berasal dari pajak.', answerLanguage: 'id', direction: 'es→id', explanation: 'Se conserva el ejemplo documentado por Sneddon et al. (2010).' }
                                    ]
                                },
                                {
                                    title: '5. Integración: adición, exclusividad y selección',
                                    objective: 'Interpreta el foco sin confundir los marcadores aditivos de U15 con los limitadores de U16.',
                                    grammar: 'Pun, pula y juga añaden participantes o información; hanya, cuma y saja restringen el conjunto o la acción; terutama destaca el elemento principal sin excluir necesariamente los demás. Semata-mata es otro limitador listado por Sneddon, mientras que melulu puede seguir al elemento enfocado. La lectura final depende de la posición, el alcance y el contexto.',
                                    vocabIds: ['b2u16_cuma', 'b2u16_terutama'],
                                    reviewVocabIds: ['b2u16_cuma', 'b2u16_terutama'],
                                    exercises: [
                                        { id: 'b2u16_l5_e1', type: 'mc', prompt: '¿Qué grupo expresa adición y cuál expresa restricción?', options: ['Pun/pula/juga añaden; hanya/cuma/saja restringen.', 'Pun/pula/juga restringen; hanya/cuma/saja añaden.', 'Terutama y hanya siempre significan exactamente lo mismo.'], answer: 0, explanation: 'U15 y U16 forman un contraste funcional entre adición y limitación.' },
                                        { id: 'b2u16_l5_e2', type: 'fill', prompt: 'Completa: terutama selecciona lo principal, mientras que hanya/cuma expresan...', answer: 'exclusividad o restricción del conjunto o de la acción.', hint: 'La respuesta contrasta selección y exclusión.', explanation: 'No todos los marcadores focales tienen el mismo efecto semántico.' },
                                        { id: 'b2u16_l5_e3', type: 'write', prompt: 'Compara en español pun/pula, hanya/cuma/saja y terutama. Incluye posición, alcance y si se excluyen otras posibilidades.', answerLanguage: 'es', hint: 'Usa los ejemplos de las lecciones y distingue adición, exclusividad y selección.', modelAnswer: 'Pun y pula añaden información o destacan un participante como también o incluso. Hanya y cuma restringen la acción o el conjunto; cuma tiende a ser más coloquial y hanya a un registro más elevado. Saja suele seguir al elemento limitado. Terutama destaca lo principal, pero no excluye necesariamente otras posibilidades. Para interpretar cada oración hay que observar la posición, el alcance y el contexto.' },
                                        { id: 'b2u16_l5_e4', type: 'order', prompt: 'Ordena el ejemplo documentado con terutama.', words: ['terutama', 'pajak', 'Kenaikan', 'berasal', 'pendapatan', 'itu', 'dari'], correctOrder: ['Kenaikan', 'pendapatan', 'itu', 'terutama', 'berasal', 'dari', 'pajak'], explanation: 'Terutama aparece antes del predicado y destaca la fuente principal.' }
                                    ]
                                }
                            ]

                        },
{
                            id: 'b2_u17',
                            title: 'Unidad 17: Discurso referido y preguntas indirectas',
                            subtitle: 'bahwa, apakah y cláusulas integradas',
                            description: 'Integra declaraciones y preguntas dentro de otra oración sin convertirlas en citas directas ni alterar innecesariamente su estructura.',
                            goal: 'Distinguir el contenido declarado introducido por bahwa de las preguntas indirectas introducidas por apakah o por una palabra interrogativa; conservar el punto de vista y la estructura de la cláusula.',
                            vocab: [
                                { id: 'b2u17_bahwa', idn: 'bahwa', esp: 'que; introduce el contenido de una declaración, pensamiento o conocimiento', ex: 'Dia menjawab bahwa dia tidak percaya.', exEsp: 'Él respondió que no lo creía.', source: 'Sneddon et al. (2010), §3.111.', category: 'conjunction', tags: ['reported-speech', 'complement-clause'] },
                                { id: 'b2u17_apakah', idn: 'apakah', esp: 'si; introduce una pregunta indirecta de sí o no', ex: 'Saya tidak tahu apakah bis ini berhenti di Pasar Senen.', exEsp: 'No sé si este autobús para en Pasar Senen.', source: 'Sneddon et al. (2010), §4.30.', category: 'interrogative', tags: ['indirect-question', 'embedded-clause'] }
                            ],
                            lessons: [
                                {
                                    title: '1. Declaración directa y discurso referido',
                                    objective: 'Distingue una cita que conserva las palabras originales de una declaración integrada con bahwa.',
                                    grammar: 'Una cita directa reproduce las palabras del hablante entre comillas: Dia menjawab, «Saya tidak percaya». Al informar el contenido, la fuente muestra Dia menjawab bahwa dia tidak percaya. Bahwa introduce la proposición reportada; el pronombre saya de la cita pasa a dia porque ahora se habla de la persona desde fuera. No conviertas la oración reportada en una cita literal.',
                                    vocabIds: ['b2u17_bahwa'],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { id: 'b2u17_l1_e1', type: 'mc', prompt: '¿Cuál de estas formas integra el contenido como discurso referido y no como cita directa?', options: ['Dia menjawab bahwa dia tidak percaya.', 'Dia menjawab, «Saya tidak percaya».', 'Saya tidak tahu apakah bis ini berhenti di Pasar Senen.'], answer: 0, explanation: 'La cláusula con bahwa informa el contenido de la respuesta sin reproducir la cita entre comillas.' },
                                        { id: 'b2u17_l1_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Él respondió que no lo creía».', answer: 'Dia menjawab bahwa dia tidak percaya.', answerLanguage: 'id', direction: 'es→id', explanation: 'La forma reportada documentada por Sneddon contrasta con la cita directa Saya tidak percaya.' },
                                        { id: 'b2u17_l1_e3', vocabId: 'b2u17_bahwa', type: 'listen', prompt: 'Escucha y escribe el conector que introduce el contenido de una declaración.', answer: 'bahwa', explanation: 'Bahwa introduce la proposición reportada.' }
                                    ]
                                },
                                {
                                    title: '2. Bahwa como complemento de verbos de conocimiento y respuesta',
                                    objective: 'Reconoce las cláusulas de contenido y el contexto limitado en que puede omitirse bahwa.',
                                    grammar: 'Bahwa puede introducir el contenido de verbos de respuesta, conocimiento, conciencia, creencia o admisión. Sneddon documenta Dia sadar bahwa dia telah ditipu, Kami percaya bahwa kami dapat mengatasi kesukaran ini. También documenta Kami mengakui bahwa kami perlu bantuan dari luar negeri. En el ejemplo Saya tahu (bahwa) dia pencuri. La fuente permite omitir bahwa. Esa posibilidad no significa que deba eliminarse después de cualquier verbo o en toda situación.',
                                    vocabIds: [],
                                    reviewVocabIds: ['b2u17_bahwa'],
                                    exercises: [
                                        { id: 'b2u17_l2_e1', type: 'order', prompt: 'Ordena la declaración completa documentada por la fuente.', words: ['bantuan', 'Kami', 'bahwa', 'luar', 'mengakui', 'negeri.', 'perlu', 'kami', 'dari'], correctOrder: ['Kami', 'mengakui', 'bahwa', 'kami', 'perlu', 'bantuan', 'dari', 'luar', 'negeri.'], explanation: 'Mengakui introduce la admisión y bahwa presenta su contenido.' },
                                        { id: 'b2u17_l2_e2', type: 'mc', prompt: 'En Saya tahu (bahwa) dia pencuri, ¿qué indica el paréntesis?', options: ['Bahwa puede omitirse en este ejemplo.', 'Bahwa siempre debe duplicarse.', 'La oración es una pregunta indirecta.'], answer: 0, explanation: 'La fuente muestra la omisión posible en este complemento con tahu; no es una regla para todos los verbos.' },
                                        { id: 'b2u17_l2_e3', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Reconocemos que necesitamos ayuda del extranjero».', answer: 'Kami mengakui bahwa kami perlu bantuan dari luar negeri.', answerLanguage: 'id', direction: 'es→id', explanation: 'Se conserva la oración publicada en Sneddon et al. (2010), §3.111.' }
                                    ]
                                },
                                {
                                    title: '3. Preguntas indirectas con palabra interrogativa',
                                    objective: 'Integra preguntas de información conservando la palabra interrogativa y el orden de la cláusula.',
                                    grammar: 'Una pregunta indirecta de información ocupa el lugar de un complemento: Saya tidak tahu mengapa rapat itu dibatalkan. Saya lupa di mana saya menyimpan surat itu. Kami mengerti bagaimana perasaannya. La palabra interrogativa se mantiene dentro de la cláusula. En el discurso integrado no se usa la entonación de pregunta directa ni se coloca un signo de interrogación al final de la oración declarativa.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { id: 'b2u17_l3_e1', type: 'mc', prompt: '¿Qué elemento se conserva al integrar una pregunta de información?', options: ['La palabra interrogativa, como mengapa o di mana.', 'Una inversión obligatoria del sujeto y el verbo.', 'El signo de interrogación de la pregunta original.'], answer: 0, explanation: 'La pregunta conserva su palabra interrogativa y el orden interno normal de la cláusula.' },
                                        { id: 'b2u17_l3_e2', type: 'order', prompt: 'Ordena la pregunta indirecta documentada: «No sé por qué se canceló la reunión».', words: ['dibatalkan.', 'rapat', 'mengapa', 'tahu', 'Saya', 'itu', 'tidak'], correctOrder: ['Saya', 'tidak', 'tahu', 'mengapa', 'rapat', 'itu', 'dibatalkan.'], explanation: 'Mengapa permanece dentro de la cláusula integrada; la oración completa es declarativa.' },
                                        { id: 'b2u17_l3_e3', type: 'write', prompt: 'Explica en español por qué Saya lupa di mana saya menyimpan surat itu no lleva un signo de interrogación al final.', answerLanguage: 'es', hint: 'Distingue la pregunta contenida del tipo de oración completa.', modelAnswer: 'La oración completa afirma que no recuerdo dónde guardé la carta. Di mana introduce la información desconocida dentro de un complemento; la oración principal Saya lupa es declarativa, por eso no se escribe como una pregunta directa.' }
                                    ]
                                },
                                {
                                    title: '4. Preguntas indirectas de sí o no: apa y apakah',
                                    objective: 'Distingue las preguntas indirectas de sí o no de las declaraciones introducidas por bahwa.',
                                    grammar: 'Una pregunta indirecta de sí o no necesita apa o apakah antes de la cláusula. Sneddon documenta Saya tidak tahu apakah bis ini berhenti di Pasar Senen y también Kami ragu-ragu apa dia bisa lulus ujian. Apakah es una forma explícita y clara; apa también aparece en la construcción descrita por la fuente. No uses bahwa para preguntar si algo ocurre: bahwa introduce una proposición, no una alternativa de sí o no.',
                                    vocabIds: ['b2u17_apakah'],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { id: 'b2u17_l4_e1', type: 'mc', prompt: '¿Qué conector introduce la pregunta indirecta de sí o no en Saya tidak tahu apakah bis ini berhenti di Pasar Senen?', options: ['apakah', 'bahwa', 'mengapa'], answer: 0, explanation: 'Apakah introduce la alternativa de sí o no; bahwa introduce contenido declarativo.' },
                                        { id: 'b2u17_l4_e2', vocabId: 'b2u17_apakah', type: 'listen', prompt: 'Escucha y escribe el marcador de pregunta indirecta de sí o no.', answer: 'apakah', explanation: 'Apakah introduce una alternativa de sí o no dentro de la oración.' },
                                        { id: 'b2u17_l4_e3', type: 'translate_es_id', prompt: 'Traduce al indonesio: «No sé si este autobús para en Pasar Senen».', answer: 'Saya tidak tahu apakah bis ini berhenti di Pasar Senen.', answerLanguage: 'id', direction: 'es→id', explanation: 'Es el ejemplo de pregunta indirecta sí/no documentado por Sneddon et al. (2010), §4.30.' }
                                    ]
                                },
                                {
                                    title: '5. Integración: declaraciones y preguntas reportadas',
                                    objective: 'Selecciona la estructura de complemento según se informe una afirmación, una pregunta de información o una pregunta de sí o no.',
                                    grammar: 'Bahwa presenta el contenido de una declaración o creencia; apakah o apa introducen una pregunta indirecta de sí o no; mengapa, di mana, bagaimana y otras palabras interrogativas conservan su función en preguntas de información. Compara Dia sadar bahwa dia telah ditipu con Masih diragukan apakah pendapat ini dapat diterima. La primera integra una proposición; la segunda deja abierta una respuesta de sí o no. No agregues automáticamente signos de interrogación ni cambies la forma verbal por influencia del inglés.',
                                    vocabIds: [],
                                    reviewVocabIds: ['b2u17_bahwa', 'b2u17_apakah'],
                                    exercises: [
                                        { id: 'b2u17_l5_e1', type: 'fill', prompt: 'Completa la pregunta indirecta: Masih diragukan ___ pendapat ini dapat diterima.', answer: 'apakah', explanation: 'Apakah introduce la pregunta indirecta de sí o no.' },
                                        { id: 'b2u17_l5_e2', type: 'order', prompt: 'Ordena la pregunta indirecta de información documentada.', words: ['surat', 'di', 'Saya', 'menyimpan', 'lupa', 'mana', 'saya', 'itu.'], correctOrder: ['Saya', 'lupa', 'di', 'mana', 'saya', 'menyimpan', 'surat', 'itu.'], explanation: 'Di mana conserva su posición dentro de la cláusula complementaria.' },
                                        { id: 'b2u17_l5_e3', type: 'write', prompt: 'Compara en español Dia menjawab bahwa dia tidak percaya y Saya tidak tahu apakah bis ini berhenti di Pasar Senen. Explica por qué no se usa el mismo conector.', answerLanguage: 'es', hint: 'Una oración informa una respuesta; la otra deja abierta una alternativa sí/no.', modelAnswer: 'Dia menjawab bahwa dia tidak percaya informa el contenido de una respuesta y por eso usa bahwa. Saya tidak tahu apakah bis ini berhenti di Pasar Senen expresa una pregunta indirecta de sí o no y usa apakah. Los conectores no son intercambiables porque introducen tipos distintos de contenido.' },
                                        { id: 'b2u17_l5_e4', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Todavía se duda de si esta opinión puede aceptarse».', answer: 'Masih diragukan apakah pendapat ini dapat diterima.', answerLanguage: 'id', direction: 'es→id', explanation: 'La fuente usa apakah para introducir una pregunta indirecta en una construcción pasiva impersonal.' }
                                    ]
                                }
                            ]

                        },
{
                            id: 'b2_u18',
                            title: 'Unidad 18: cláusulas de intención, órdenes y peticiones',
                            subtitle: 'menyuruh, memerintahkan, minta, mendesak y mengingatkan',
                            description: 'Construye complementos de intención con supaya/agar, sujeto compartido u omitido, alternancias activas y pasivas y negación dentro de la cláusula.',
                            goal: 'Distinguir el objeto del verbo principal del actor de la acción complementaria; usar supaya/agar y untuk según la estructura, y reconocer cómo cambia el punto de vista en las pasivas.',
                            vocab: [
                                { id: 'b2u18_menyuruh', idn: 'menyuruh', esp: 'ordenar; decirle a alguien que haga algo', ex: 'Suwono menyuruh anaknya pergi ke sekolah.', exEsp: 'Suwono ordenó a su hijo que fuera a la escuela.', source: 'Sneddon et al. (2010), §3.123.', category: 'verb', tags: ['directive', 'intent-complement'] },
                                { id: 'b2u18_memerintahkan', idn: 'memerintahkan', esp: 'ordenar; dar una instrucción formal', ex: 'Kepala kantor memerintahkan Soeparno agar mencari berkas itu.', exEsp: 'El jefe de la oficina ordenó a Soeparno que buscara el expediente.', source: 'Sneddon et al. (2010), §3.122.', category: 'verb', tags: ['formal-directive', 'intent-complement'] },
                                { id: 'b2u18_mendesak', idn: 'mendesak', esp: 'instar; presionar para que alguien actúe', ex: 'Perdana Menteri didesak oleh rakyat agar mengambil langkah tegas.', exEsp: 'El primer ministro fue instado por el pueblo a tomar medidas firmes.', source: 'Sneddon et al. (2010), §3.122.', category: 'verb', tags: ['pressure', 'passive-directive'] },
                                { id: 'b2u18_minta', idn: 'minta', esp: 'pedir; solicitar que alguien haga o no haga algo', ex: 'Saya minta supaya saudara tidak pergi.', exEsp: 'Pido que usted no se vaya.', source: 'Sneddon et al. (2010), §3.128.', category: 'verb', tags: ['request', 'negative-complement'] }
                            ],
                            lessons: [
                                {
                                    title: '1. Verbos transitivos de intención',
                                    objective: 'Identifica el objeto del verbo principal como la persona que debe realizar la acción complementaria.',
                                    grammar: 'Los verbos transitivos de intención expresan que el sujeto quiere que el objeto realice otra acción. Esa acción aparece en una cláusula complementaria con supaya o agar. En Kepala kantor memerintahkan Soeparno agar mencari berkas itu, Soeparno es el objeto de memerintahkan y, al mismo tiempo, el actor de mencari. La fuente señala que el sujeto de la cláusula complementaria suele omitirse porque coincide con el objeto del verbo principal.',
                                    vocabIds: ['b2u18_memerintahkan'],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { id: 'b2u18_l1_e1', type: 'mc', prompt: 'En Kepala kantor memerintahkan Soeparno agar mencari berkas itu, ¿quién debe buscar el expediente?', options: ['Soeparno', 'El jefe de la oficina', 'El expediente'], answer: 0, explanation: 'Soeparno es el objeto de memerintahkan y el actor implícito de mencari.' },
                                        { id: 'b2u18_l1_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «El jefe de la oficina ordenó a Soeparno que buscara el expediente».', answer: 'Kepala kantor memerintahkan Soeparno agar mencari berkas itu.', answerLanguage: 'id', direction: 'es→id', explanation: 'Es el ejemplo de verbo transitivo de intención documentado por Sneddon et al. (2010), §3.122.' },
                                        { id: 'b2u18_l1_e3', vocabId: 'b2u18_memerintahkan', type: 'listen', prompt: 'Escucha y escribe el verbo formal que significa «ordenar».', answer: 'memerintahkan', explanation: 'Memerintahkan expresa una orden formal y puede introducir un complemento con agar.' }
                                    ]
                                },
                                {
                                    title: '2. Sujeto compartido y omisión de supaya/agar',
                                    objective: 'Reconoce cuándo se omite el sujeto de la cláusula complementaria y cuándo puede omitirse el conector.',
                                    grammar: 'Cuando el objeto del verbo principal es también el actor de la acción complementaria, ese sujeto suele omitirse: Suwono menyuruh anaknya pergi ke sekolah. En esta construcción transitiva, supaya puede aparecer u omitirse: Suwono menyuruh anaknya (supaya) pergi ke sekolah. La omisión del conector no es una regla universal para cualquier verbo o cláusula; depende de la construcción. La fuente también muestra Saya menyuruhmu supaya kamu membaca buku itu. En esa oración se expresan tanto el objeto como el sujeto de la cláusula, una opción poco común.',
                                    vocabIds: ['b2u18_menyuruh'],
                                    reviewVocabIds: ['b2u18_memerintahkan'],
                                    exercises: [
                                        { id: 'b2u18_l2_e1', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Suwono ordenó a su hijo que fuera a la escuela».', answer: 'Suwono menyuruh anaknya pergi ke sekolah.', answerLanguage: 'id', direction: 'es→id', explanation: 'Se conserva el ejemplo fuente de Sneddon et al. (2010), §3.123; anaknya es el objeto de menyuruh y actor implícito de pergi.' },
                                        { id: 'b2u18_l2_e2', type: 'mc', prompt: 'En Suwono menyuruh anaknya (supaya) pergi ke sekolah, ¿qué indica el paréntesis?', options: ['Supaya puede omitirse en este ejemplo.', 'Supaya debe repetirse dos veces.', 'La oración se convierte en pasiva.'], answer: 0, explanation: 'Sneddon documenta la omisión opcional de supaya con esta construcción transitiva.' },
                                        { id: 'b2u18_l2_e3', vocabId: 'b2u18_menyuruh', type: 'listen', prompt: 'Escucha y escribe el verbo que significa «ordenar a alguien que haga algo».', answer: 'menyuruh', explanation: 'Menyuruh introduce una instrucción dirigida a otra persona.' }
                                    ]
                                },
                                {
                                    title: '3. Pasiva: quién recibe la orden y quién ejecuta la acción',
                                    objective: 'Interpreta el sujeto paciente de la pasiva y conserva el actor de la cláusula complementaria.',
                                    grammar: 'El verbo principal transitivo puede pasar a pasiva sin eliminar la cláusula complementaria. En Saya disuruh oleh polisi supaya pergi, saya es el paciente de disuruh y el actor de pergi; oleh polisi expresa quién dio la orden. En Perdana Menteri didesak oleh rakyat agar mengambil langkah tegas, el primer ministro recibe la presión y es quien debe tomar las medidas. El complemento supaya/agar permanece después del verbo principal.',
                                    vocabIds: ['b2u18_mendesak'],
                                    reviewVocabIds: ['b2u18_menyuruh', 'b2u18_memerintahkan'],
                                    exercises: [
                                        { id: 'b2u18_l3_e1', type: 'mc', prompt: 'En Saya disuruh oleh polisi supaya pergi, ¿qué papel tiene saya?', options: ['Recibe la orden y realiza la acción de ir.', 'Da la orden a la policía.', 'Es quien da la orden y recibe la acción.'], answer: 0, explanation: 'En la pasiva, saya es paciente del verbo principal y actor del complemento pergi.' },
                                        { id: 'b2u18_l3_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «La policía me ordenó que me fuera» (usa la construcción pasiva documentada).', answer: 'Saya disuruh oleh polisi supaya pergi.', answerLanguage: 'id', direction: 'es→id', explanation: 'La oración presenta a la persona que recibe la orden como sujeto de la pasiva.' },
                                        { id: 'b2u18_l3_e3', vocabId: 'b2u18_mendesak', type: 'listen', prompt: 'Escucha y escribe el verbo que significa «instar o presionar».', answer: 'mendesak', explanation: 'Mendesak aparece en la fuente en una construcción pasiva como didesak.' }
                                    ]
                                },
                                {
                                    title: '4. Peticiones negativas: tidak y jangan',
                                    objective: 'Coloca la negación dentro de la cláusula complementaria y distingue una petición de una orden afirmativa.',
                                    grammar: 'La negación puede aparecer dentro de la cláusula supaya/agar. Sneddon documenta Saya minta supaya saudara tidak/jangan pergi. La fuente indica que ambas formas aparecen; muchos hablantes prefieren tidak en esta construcción, pero jangan también está documentado. No muevas la negación a la cláusula principal: se está pidiendo que la otra persona no realice la acción.',
                                    vocabIds: ['b2u18_minta'],
                                    reviewVocabIds: ['b2u18_menyuruh'],
                                    exercises: [
                                        { id: 'b2u18_l4_e1', type: 'fill', prompt: 'Completa con la forma preferida por muchos hablantes en el ejemplo: Saya minta supaya saudara ___ pergi.', answer: 'tidak', hint: 'La fuente también documenta jangan como alternativa.', explanation: 'La negación pertenece a la cláusula complementaria; jangan también aparece como variante.' },
                                        { id: 'b2u18_l4_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Pido que usted no se vaya».', answer: 'Saya minta supaya saudara tidak pergi.', answerLanguage: 'id', direction: 'es→id', explanation: 'Se conserva el ejemplo de petición negativa de Sneddon et al. (2010), §3.128.' },
                                        { id: 'b2u18_l4_e3', vocabId: 'b2u18_minta', type: 'listen', prompt: 'Escucha y escribe la forma que significa «pedir».', answer: 'minta', explanation: 'Minta introduce la petición; el contenido solicitado aparece después de supaya.' }
                                    ]
                                },
                                {
                                    title: '5. Complementos con sujeto omitido: untuk frente a supaya/agar',
                                    objective: 'Selecciona untuk o supaya/agar según se exprese o se omita el sujeto de la cláusula complementaria.',
                                    grammar: 'Cuando el sujeto de la cláusula complementaria está omitido y coincide con un elemento de la oración principal, untuk puede alternar con supaya/agar en algunas construcciones: Saya dapat mengusulkan kepada pimpinan untuk/supaya menerima saudara. Si el sujeto de la cláusula aparece expresamente, untuk no lo sustituye: Saya dapat mengusulkan kepada pimpinan supaya mereka menerima saudara. Como advertencia reportada, la fuente también documenta Rukman mengingatkan agar anak buahnya tidak menembak. La elección depende de la estructura, no de una equivalencia libre entre conectores.',
                                    vocabIds: [],
                                    reviewVocabIds: ['b1u5_mengingatkan', 'b2u18_minta', 'b2u18_mendesak'],
                                    exercises: [
                                        { id: 'b2u18_l5_e1', type: 'mc', prompt: '¿Qué conector conserva la cláusula cuando su sujeto está expresado en Saya dapat mengusulkan kepada pimpinan ___ mereka menerima saudara?', options: ['supaya', 'untuk', 'oleh'], answer: 0, explanation: 'Cuando el sujeto mereka está presente, Sneddon indica que untuk no puede reemplazar a supaya.' },
                                        { id: 'b2u18_l5_e2', type: 'order', prompt: 'Ordena la advertencia reportada documentada por la fuente.', words: ['tidak', 'Rukman', 'anak', 'agar', 'menembak.', 'mengingatkan', 'buahnya'], correctOrder: ['Rukman', 'mengingatkan', 'agar', 'anak', 'buahnya', 'tidak', 'menembak.'], explanation: 'Agar introduce la cláusula de advertencia; tidak niega la acción complementaria.' },
                                        { id: 'b2u18_l5_e3', vocabId: 'b1u5_mengingatkan', audioText: 'Rukman mengingatkan agar anak buahnya tidak menembak.', type: 'listen', prompt: 'Escucha la advertencia y escribe el verbo que significa «recordar o advertir».', answer: 'mengingatkan', explanation: 'Mengingatkan introduce una advertencia seguida de una cláusula agar.' },
                                        { id: 'b2u18_l5_e4', type: 'write', prompt: 'Explica en español cuándo puede usarse untuk en lugar de supaya/agar en estos complementos.', answerLanguage: 'es', hint: 'Compara la cláusula con sujeto omitido con la que incluye mereka.', modelAnswer: 'Untuk puede alternar con supaya/agar cuando el sujeto de la cláusula complementaria está omitido y coincide con un elemento de la oración principal. Si el sujeto aparece expresamente, como mereka, se mantiene supaya/agar; untuk no puede introducir esa cláusula con sujeto explícito.' }
                                    ]
                                }
                            ]
                        }
];
units.forEach((unit,index)=>{ unit.unitNumber=16+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2=root.GUARDI_CURRICULUM_BLOCKS.id.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2['16-18']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
