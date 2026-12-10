(function(root){
'use strict';
const units = [
{
                                id: 'b2_u34',
                                title: 'Unidad 34: conectores de adición entre oraciones',
                                subtitle: 'añadir, reforzar y ampliar información',
                                description: 'Selecciona conectores aditivos según la relación que establece el segundo enunciado con el anterior.',
                                goal: 'Distingue conectores que añaden información relacionada, refuerzan un argumento o intensifican una observación.',
                                vocab: [],
                                lessons: [
                                    {
                                        title: '1. Añadir información relacionada',
                                        objective: 'Reconoce cómo un conector al inicio de una oración enlaza información nueva con el enunciado anterior.',
                                        grammar: 'Sneddon et al. (2010), §4.99 presenta conectores entre oraciones: el segundo enunciado puede añadir un comentario relacionado o información que refuerza el primero. Selain itu significa «además de eso» y también aparecen di samping itu y kecuali itu con el sentido de «además de eso». El conector enlaza dos enunciados; no convierte automáticamente sus funciones en equivalentes.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u34_l1_e1', type: 'mc', prompt: '¿Qué relación expresa «selain itu» al comienzo de un segundo enunciado?', options: ['Añade información relacionada: «además de eso»', 'Introduce una condición', 'Presenta una oposición'], answer: 0, explanation: 'La fuente traduce selain itu como «besides that».' },
                                            { id: 'b2u34_l1_e2', type: 'mc', prompt: 'Según §4.99, ¿qué puede aportar el segundo enunciado?', options: ['Solo repetir literalmente el primero', 'Un comentario relacionado o información que lo refuerza', 'Obligatoriamente una consecuencia temporal'], answer: 1, explanation: 'La sección describe comentarios relacionados e información de refuerzo.' },
                                            { id: 'b2u34_l1_e3', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Desde pequeños, los habitantes de Bangunarjo han conocido una vida en un entorno sano y ordenado. Además, el pueblo también ha desarrollado actividades de industria doméstica, como el tejido».', answer: 'Sejak kecil penduduk Bangunarjo mengalami hidup di lingkungan yang sehat dan teratur. Selain itu, oleh desa dikembangkan pula usaha di bidang industri rumah, seperti pertenunan.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.99.' }
                                        ]
                                    },
                                    {
                                        title: '2. Otras formas de añadir un punto',
                                        objective: 'Identifica selain itu, di samping itu y kecuali itu como conectores de adición entre oraciones.',
                                        grammar: 'La lista de §4.99 incluye selain itu, di samping itu y kecuali itu, traducidos en la sección como «besides that» o «apart from that». La fuente también registra selanjutnya («further»). Aprende estas formas como opciones documentadas de enlace; no deduzcas que todas funcionan igual en cualquier posición o contexto.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u34_l2_e1', type: 'mc', prompt: '¿Qué grupo contiene tres conectores de adición enumerados en §4.99?', options: ['selain itu, di samping itu, kecuali itu', 'karena itu, sehingga, maka', 'tetapi, namun, sedangkan'], answer: 0, explanation: 'Los tres aparecen en la lista de conectores entre oraciones de adición.' },
                                            { id: 'b2u34_l2_e2', type: 'order', prompt: 'Ordena la segunda oración del ejemplo documentado.', words: ['Selain', 'itu,', 'oleh', 'desa', 'dikembangkan', 'pula', 'usaha', 'di', 'bidang', 'industri', 'rumah,', 'seperti', 'pertenunan.'], correctOrder: ['Selain', 'itu,', 'oleh', 'desa', 'dikembangkan', 'pula', 'usaha', 'di', 'bidang', 'industri', 'rumah,', 'seperti', 'pertenunan.'], explanation: 'El conector aparece al inicio y enlaza el nuevo dato con el enunciado anterior.' },
                                            { id: 'b2u34_l2_e3', type: 'write', prompt: 'Explica en español qué función cumple «selain itu» en el ejemplo de Bangunarjo.', answerLanguage: 'es', hint: 'Indica qué relación establece entre la descripción del entorno y el dato añadido sobre la industria doméstica.', modelAnswer: 'Selain itu introduce información adicional relacionada con el enunciado anterior: añade el dato sobre el desarrollo de la industria doméstica.', explanation: 'La tarea evalúa la relación discursiva, no una traducción palabra por palabra.' }
                                        ]
                                    },
                                    {
                                        title: '3. Añadir una razón o un refuerzo',
                                        objective: 'Interpreta lagi pula y apalagi como conectores que añaden información de apoyo o refuerzo.',
                                        grammar: 'Sneddon et al. (2010), §4.99 traduce lagi pula como «further, what’s more» y apalagi como «moreover, besides». En el ejemplo «Ia tidak mau masuk sekolah. Lagi pula, ia tidak mau belajar di rumah», el segundo enunciado añade otro dato que refuerza la explicación de la situación. No lo confundas con una condición.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u34_l3_e1', type: 'mc', prompt: '¿Cómo traduce §4.99 «lagi pula»?', options: ['Por lo tanto', 'Además / lo que es más', 'Sin embargo'], answer: 1, explanation: 'La sección ofrece «further» y «what’s more».' },
                                            { id: 'b2u34_l3_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «No quiere ir a la escuela. Es más, tampoco quiere estudiar en casa».', answer: 'Ia tidak mau masuk sekolah. Lagi pula, ia tidak mau belajar di rumah.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.99.' },
                                            { id: 'b2u34_l3_e3', type: 'order', prompt: 'Ordena el segundo enunciado del ejemplo con lagi pula.', words: ['Lagi', 'pula,', 'ia', 'tidak', 'mau', 'belajar', 'di', 'rumah.'], correctOrder: ['Lagi', 'pula,', 'ia', 'tidak', 'mau', 'belajar', 'di', 'rumah.'], explanation: 'Lagi pula aparece al inicio del segundo enunciado y añade otro dato.' }
                                        ]
                                    },
                                    {
                                        title: '4. Intensificar la información añadida',
                                        objective: 'Reconoce bahkan y malah/malahan como conectores que refuerzan o intensifican la información.',
                                        grammar: 'La lista de §4.99 traduce bahkan como «moreover, even» y malah/malahan como «moreover, what’s more». En «Anak itu memang nakal. Bahkan ibunya sendiri pernah ditipunya», bahkan introduce un dato más sorprendente que refuerza la primera afirmación. No reduzcas estos conectores a un «también» neutro.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u34_l4_e1', type: 'mc', prompt: '¿Qué matiz destaca la fuente para «bahkan»?', options: ['Además / incluso', 'Aunque', 'A menos que'], answer: 0, explanation: 'Bahkan se glosa como «moreover, even».' },
                                            { id: 'b2u34_l4_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Ese niño es realmente travieso. Incluso engañó a su propia madre».', answer: 'Anak itu memang nakal. Bahkan ibunya sendiri pernah ditipunya.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.99.' },
                                            { id: 'b2u34_l4_e3', type: 'order', prompt: 'Ordena el segundo enunciado del ejemplo con bahkan.', words: ['Bahkan', 'ibunya', 'sendiri', 'pernah', 'ditipunya.'], correctOrder: ['Bahkan', 'ibunya', 'sendiri', 'pernah', 'ditipunya.'], explanation: 'Bahkan introduce el dato que intensifica la afirmación anterior.' }
                                        ]
                                    },
                                    {
                                        title: '5. Selección e integración de conectores',
                                        objective: 'Distingue los matices de juga, selanjutnya, apalagi y malah/malahan dentro del inventario de §4.99.',
                                        grammar: 'La sección también incluye juga («also»), selanjutnya («further»), apalagi («moreover, besides») y malah/malahan («moreover, what’s more»). La elección depende de la relación discursiva: suma neutra, continuación o refuerzo. La unidad no propone una regla de sustitución automática ni inventa ejemplos nuevos; consolida las glosas y los tres ejemplos documentados.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u34_l5_e1', type: 'mc', prompt: '¿Qué glosa da §4.99 para «juga» en esta lista de conectores?', options: ['También', 'A pesar de eso', 'Por consiguiente'], answer: 0, explanation: 'Juga aparece en la lista con el sentido de «also».' },
                                            { id: 'b2u34_l5_e2', type: 'mc', prompt: '¿Qué formas aparecen juntas como variantes en la lista de §4.99?', options: ['malah y malahan', 'selain y selainnya', 'lagi y lagian'], answer: 0, explanation: 'La fuente presenta malah, malahan como variantes.' },
                                            { id: 'b2u34_l5_e3', type: 'write', prompt: 'Explica en español por qué no conviene tratar todos los conectores de §4.99 como sinónimos exactos.', answerLanguage: 'es', hint: 'Compara suma neutra, continuación y refuerzo/intensificación usando las glosas de la fuente.', modelAnswer: 'Juga expresa también; selain itu añade otro punto; lagi pula y apalagi refuerzan; bahkan puede intensificar con el sentido de incluso. La relación entre los enunciados guía la elección.', explanation: 'La respuesta debe distinguir funciones y matices sin afirmar que los conectores sean intercambiables.' },
                                            { id: 'b2u34_l5_e4', type: 'write', prompt: 'Reconstruye de memoria uno de los ejemplos documentados de §4.99.', answerLanguage: 'id', hint: 'Elige el ejemplo de Bangunarjo, el niño o la escuela. No inventes una oración indonesia nueva.', modelAnswer: 'Ia tidak mau masuk sekolah. Lagi pula, ia tidak mau belajar di rumah.', explanation: 'La producción guiada reutiliza una oración completa de la fuente.' }
                                        ]
                                    }
                                ]

                            },
{
                                id: 'b2_u35',
                                title: 'Unidad 35: conectores de contraste entre oraciones',
                                subtitle: 'oposición, reserva y cambio de perspectiva',
                                description: 'Conecta dos enunciados mediante contraste y distingue la oposición de la concesión y de la sustitución.',
                                goal: 'Selecciona conectores discursivos de contraste según la relación entre dos oraciones, sin confundirlos con conjunciones dentro de una oración.',
                                vocab: [],
                                lessons: [
                                    {
                                        title: '1. Contrastar dos enunciados',
                                        objective: 'Reconoce los conectores de contraste que enlazan una oración con la anterior.',
                                        grammar: 'Sneddon et al. (2010), §4.98 explica que los sentence linkers enlazan dos oraciones e indican la relación entre ellas. §4.100 incluye namun y namun demikian («a pesar de eso / sin embargo»). El conector suele aparecer al inicio del segundo enunciado, aunque también puede aparecer dentro de la oración. No confundas este enlace discursivo con tetapi usado para coordinar cláusulas dentro de una misma oración.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u35_l1_e1', type: 'mc', prompt: '¿Qué relación expresa «namun» al comienzo del segundo enunciado?', options: ['Añade un dato sin contraste', 'Presenta una oposición o una situación que ocurre pese a lo anterior', 'Introduce un ejemplo'], answer: 1, explanation: 'La sección 4.98 presenta namun como conector entre oraciones; §4.100 lo incluye entre los conectores de contraste.' },
                                            { id: 'b2u35_l1_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Ellos saben que él padece lepra. Sin embargo, no tienen miedo».', answer: 'Mereka tahu dia menderita penyakit lepra. Namun, mereka tidak takut.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.98.' },
                                            { id: 'b2u35_l1_e3', type: 'order', prompt: 'Ordena el segundo enunciado del ejemplo con namun.', words: ['Namun,', 'mereka', 'tidak', 'takut.'], correctOrder: ['Namun,', 'mereka', 'tidak', 'takut.'], explanation: 'Namun enlaza el segundo enunciado con el primero y señala el contraste.' }
                                        ]
                                    },
                                    {
                                        title: '2. «A pesar de eso»: formas concesivas',
                                        objective: 'Distingue biarpun demikian/begitu, meskipun demikian/begitu, walaupun demikian y namun begitu.',
                                        grammar: 'La lista de §4.100 incluye biarpun demikian, biarpun begitu, walaupun demikian, namun begitu, meskipun demikian y meskipun begitu. Estas expresiones retoman la situación anterior y presentan algo que ocurre a pesar de ella. La unidad las estudia como conectores entre oraciones; no vuelve a enseñar las subordinadas concesivas de B1 ni la correlativa meskipun … namun de B2 U27.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u35_l2_e1', type: 'mc', prompt: '¿Qué grupo contiene únicamente conectores de contraste enumerados en §4.100?', options: ['biarpun demikian, walaupun demikian, meskipun begitu', 'selain itu, lagi pula, apalagi', 'akibatnya, jadi, oleh karena itu'], answer: 0, explanation: 'Las tres formas aparecen en la lista de conectores que expresan contraste.' },
                                            { id: 'b2u35_l2_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «No estamos de acuerdo con él. A pesar de eso, no vamos a impedírselo».', answer: 'Kami tidak sependapat dengan dia. Biarpun begitu, kami tidak akan menghalanginya.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.100.' },
                                            { id: 'b2u35_l2_e3', type: 'write', prompt: 'Explica en español qué relación establece «biarpun begitu» entre los dos enunciados del ejemplo.', answerLanguage: 'es', hint: 'Indica qué se afirma primero y qué sucede a pesar de ello.', modelAnswer: 'El segundo enunciado presenta una acción que se mantiene a pesar de la falta de acuerdo expresada en el primero.', explanation: 'Se evalúa la relación discursiva, no una traducción palabra por palabra.' }
                                        ]
                                    },
                                    {
                                        title: '3. «Pero» y «sin embargo» entre oraciones',
                                        objective: 'Interpreta tetapi, akan tetapi y namun según el contraste que introducen en el segundo enunciado.',
                                        grammar: '§4.100 registra tetapi, akan tetapi («pero / sin embargo») y namun («a pesar de eso / sin embargo»). El ejemplo con akan tetapi muestra que la situación parece más segura, pero todavía exige precaución. La elección depende de la relación con el enunciado anterior; no conviertas estas formas en equivalentes automáticos en cualquier posición.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u35_l3_e1', type: 'mc', prompt: '¿Qué conector aparece en el ejemplo donde la situación empieza a estar segura, pero todavía se recomienda mantener la vigilancia?', options: ['Akan tetapi', 'Selain itu', 'Selanjutnya'], answer: 0, explanation: 'La fuente usa «Akan tetapi» para introducir la reserva frente a la mejora de la situación.' },
                                            { id: 'b2u35_l3_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «La situación ya ha empezado a estar segura. Sin embargo, debemos permanecer alerta».', answer: 'Keadaan memang sudah mulai aman. Akan tetapi, kita harus tetap waspada.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.100.' },
                                            { id: 'b2u35_l3_e3', type: 'order', prompt: 'Ordena el segundo enunciado del ejemplo con akan tetapi.', words: ['Akan', 'tetapi,', 'kita', 'harus', 'tetap', 'waspada.'], correctOrder: ['Akan', 'tetapi,', 'kita', 'harus', 'tetap', 'waspada.'], explanation: 'Akan tetapi aparece al comienzo del segundo enunciado y limita la expectativa creada por el primero.' }
                                        ]
                                    },
                                    {
                                        title: '4. Oposición y resultado inesperado',
                                        objective: 'Diferencia sebaliknya de malah, malahan y bahkan cuando expresan sustitución u oposición.',
                                        grammar: '§4.100 incluye sebaliknya («por el contrario / por otra parte») y malah, malahan, bahkan con el sentido de «en vez de / al contrario». En este uso, malah/malahan/bahkan suelen seguir a un enunciado negativo y presentan lo que ocurrió en su lugar. La fuente ilustra esta lectura con «Mereka tidak bekerja. Mereka bahkan bermain kartu». Estas formas también aparecen como conectores de adición en §4.99: el contexto determina si suman información o expresan oposición. No las confundas con su uso aditivo de B2 U34.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u35_l4_e1', type: 'mc', prompt: '¿Qué expresa «malah» en el ejemplo «Yang dilepas itu justru yang kelas kakap. Yang kecil-kecil malah ditahan.»?', options: ['Una consecuencia directa', 'Una sustitución contraria a la expectativa: los pequeños, en cambio, fueron retenidos', 'Una suma neutra de información'], answer: 1, explanation: 'En §4.100 malah introduce el resultado opuesto a la expectativa creada por la primera oración.' },
                                            { id: 'b2u35_l4_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «No trabajaron. En cambio, jugaron a las cartas».', answer: 'Mereka tidak bekerja. Mereka bahkan bermain kartu.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.100.' },
                                            { id: 'b2u35_l4_e3', type: 'order', prompt: 'Ordena el segundo enunciado del ejemplo con malahan.', words: ['Malahan', 'dilempari.'], correctOrder: ['Malahan', 'dilempari.'], explanation: 'Malahan presenta la acción contraria a la expectativa: no solo no alimentaron al perro, sino que le arrojaron cosas.' }
                                        ]
                                    },
                                    {
                                        title: '5. Integrar el contraste y la perspectiva',
                                        objective: 'Selecciona bagaimanapun juga y juga según la función de contraste y consolida los conectores de §4.100.',
                                        grammar: '§4.100 también incluye bagaimanapun (juga), «sin embargo / sea como fuere», para enlazar el segundo enunciado con el anterior. Además, juga puede reforzar el contraste: «Dia tidak belajar. Namun, dia lulus ujian juga.». Distingue este uso del bagaimanapun + adjetivo + -nya de U29 y del uso aditivo de juga en U34. La posición y el contexto ayudan a interpretar el conector.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u35_l5_e1', type: 'mc', prompt: '¿Qué función cumple «bagaimanapun juga» en el ejemplo de §4.100?', options: ['Introduce un ejemplo', 'Retoma lo anterior y presenta una conclusión contrastiva: «sea como fuere / en cualquier caso»', 'Añade una cantidad'], answer: 1, explanation: 'La fuente lo incluye entre los conectores de contraste y lo glosa como «however that might be».' },
                                            { id: 'b2u35_l5_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Tal vez pongas como excusa que papá es terco. En cualquier caso, has actuado equivocadamente».', answer: 'Barangkali engkau berhelat dengan alasan bahwa ayah keras kepala. Bagaimanapun juga, kau telah salah melangkah.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.100.' },
                                            { id: 'b2u35_l5_e3', type: 'write', prompt: 'Explica en español por qué «malah» puede expresar adición en un contexto y oposición en otro.', answerLanguage: 'es', hint: 'Compara la función de §4.99 con la función de §4.100 y observa si el segundo enunciado añade un dato o presenta lo contrario de lo esperado.', modelAnswer: 'En §4.99 malah/malahan pueden añadir o reforzar información; en §4.100, sobre todo después de un enunciado negativo, pueden significar «en cambio» o «por el contrario». La relación entre los enunciados determina la lectura.', explanation: 'La respuesta debe distinguir los dos usos sin declarar que sean intercambiables.' },
                                            { id: 'b2u35_l5_e4', type: 'write', prompt: 'Reconstruye de memoria uno de los ejemplos documentados de §4.100.', answerLanguage: 'id', hint: 'Reconstruye el ejemplo documentado con bagaimanapun juga. No inventes una oración indonesia nueva.', modelAnswer: 'Barangkali engkau berhelat dengan alasan bahwa ayah keras kepala. Bagaimanapun juga, kau telah salah melangkah.', explanation: 'La producción guiada reutiliza un ejemplo completo de la fuente.' }
                                        ]
                                    }
                                ]
                            },
{
                                "id": "b2_u36",
                                "title": "Unidad 36: conectores de consecuencia entre oraciones",
                                "subtitle": "resultado, inferencia y explicación retrospectiva",
                                "description": "Relaciona dos enunciados distinguiendo el resultado que sigue de una situación y la explicación que la precede.",
                                "goal": "Selecciona conectores de consecuencia según la dirección lógica entre los dos enunciados, sin confundir resultado con causa.",
                                "vocab": [],
                                "lessons": [
                                    {
                                        "title": "1. Consecuencia en el segundo enunciado",
                                        "objective": "Reconoce conectores que presentan el resultado de lo dicho antes.",
                                        "grammar": "Sneddon et al. (2010), §4.101: el segundo enunciado puede expresar una consecuencia del primero. La lista incluye akibatnya, alhasil/walhasil, jadi, maka, maka dari itu, makanya, oleh karena itu y oleh sebab itu. No son conjunciones subordinantes: enlazan dos oraciones.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "¿Qué relación introduce maka en «Gino sudah besar. Maka dia punya buku tabungan sendiri.»?",
                                                "options": [
                                                    "Un ejemplo de lo anterior",
                                                    "Una consecuencia de que Gino ya sea mayor",
                                                    "Una explicación que aparece antes de la causa"
                                                ],
                                                "answer": 1,
                                                "explanation": "Maka introduce la consecuencia expresada en el segundo enunciado.",
                                                "id": "b2u36_l1_e1"
                                            },
                                            {
                                                "type": "translate_es_id",
                                                "prompt": "Traduce: «Gino ya es mayor. Por eso tiene su propia libreta de ahorros».",
                                                "answer": "Gino sudah besar. Maka dia punya buku tabungan sendiri.",
                                                "answerLanguage": "id",
                                                "direction": "es→id",
                                                "explanation": "Ejemplo documentado en Sneddon et al. (2010), §4.101.",
                                                "id": "b2u36_l1_e2"
                                            },
                                            {
                                                "type": "order",
                                                "prompt": "Ordena el segundo enunciado del ejemplo con maka.",
                                                "words": [
                                                    "Maka",
                                                    "dia",
                                                    "punya",
                                                    "buku",
                                                    "tabungan",
                                                    "sendiri."
                                                ],
                                                "correctOrder": [
                                                    "Maka",
                                                    "dia",
                                                    "punya",
                                                    "buku",
                                                    "tabungan",
                                                    "sendiri."
                                                ],
                                                "explanation": "Maka aparece al inicio del segundo enunciado y presenta el resultado.",
                                                "id": "b2u36_l1_e3"
                                            }
                                        ]
                                    },
                                    {
                                        "title": "2. Resultado directo y makanya",
                                        "objective": "Interpreta makanya como enlace de consecuencia en un ejemplo breve.",
                                        "grammar": "La fuente incluye makanya entre los conectores que presentan la consecuencia de la oración anterior. En el ejemplo, el suelo resbaladizo es la situación y la caída es el resultado. La glosa «no wonder» puede sonar explicativa en español, pero aquí el enlace sigue la dirección situación → consecuencia.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "En «Tempat itu licin. Makanya kamu jatuh.», ¿qué expresa makanya?",
                                                "options": [
                                                    "La consecuencia de que el lugar esté resbaladizo",
                                                    "Un ejemplo de lugares peligrosos",
                                                    "Una secuencia anterior en el tiempo"
                                                ],
                                                "answer": 0,
                                                "explanation": "La caída se presenta como resultado de la condición resbaladiza.",
                                                "id": "b2u36_l2_e1"
                                            },
                                            {
                                                "type": "translate_es_id",
                                                "prompt": "Traduce: «Ese lugar está resbaladizo. Por eso te caíste».",
                                                "answer": "Tempat itu licin. Makanya kamu jatuh.",
                                                "answerLanguage": "id",
                                                "direction": "es→id",
                                                "explanation": "Ejemplo documentado en §4.101.",
                                                "id": "b2u36_l2_e2"
                                            },
                                            {
                                                "type": "write",
                                                "prompt": "Explica en español por qué makanya enlaza aquí una consecuencia y no un ejemplo.",
                                                "answerLanguage": "es",
                                                "hint": "Identifica primero la situación y después el resultado.",
                                                "modelAnswer": "La primera oración presenta el suelo resbaladizo; la segunda presenta la caída como consecuencia. No añade un ejemplo ni una etapa temporal.",
                                                "explanation": "Se evalúa la relación lógica entre las oraciones.",
                                                "id": "b2u36_l2_e3"
                                            }
                                        ]
                                    },
                                    {
                                        "title": "3. Consecuencia tras una narración",
                                        "objective": "Reconoce walhasil como marcador de resultado en un contexto narrativo.",
                                        "grammar": "§4.101 incluye walhasil/alhasil con el sentido «el resultado es / como consecuencia». El ejemplo de Rudy presenta primero una amenaza que se aproxima y después la reacción del conductor. La consecuencia aparece en el segundo enunciado.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "¿Qué función cumple walhasil en el ejemplo de Rudy?",
                                                "options": [
                                                    "Introduce una conclusión/resultado de lo narrado antes",
                                                    "Expresa una esperanza",
                                                    "Introduce una explicación previa"
                                                ],
                                                "answer": 0,
                                                "explanation": "Walhasil enlaza la reacción de Rudy con la situación descrita en la primera oración.",
                                                "id": "b2u36_l3_e1"
                                            },
                                            {
                                                "type": "translate_es_id",
                                                "prompt": "Traduce el ejemplo documentado de Rudy.",
                                                "answer": "Sopir mereka, Rudy, melihat massa mendekat sambil melempari mobil yang mereka tumpangi. Walhasil, Rudy langsung tancap gas.",
                                                "answerLanguage": "id",
                                                "direction": "es→id",
                                                "explanation": "Ejemplo completo documentado en §4.101.",
                                                "id": "b2u36_l3_e2"
                                            },
                                            {
                                                "type": "order",
                                                "prompt": "Ordena el segundo enunciado del ejemplo de Rudy.",
                                                "words": [
                                                    "Walhasil,",
                                                    "Rudy",
                                                    "langsung",
                                                    "tancap",
                                                    "gas."
                                                ],
                                                "correctOrder": [
                                                    "Walhasil,",
                                                    "Rudy",
                                                    "langsung",
                                                    "tancap",
                                                    "gas."
                                                ],
                                                "explanation": "Walhasil marca el resultado de la situación anterior.",
                                                "id": "b2u36_l3_e3"
                                            }
                                        ]
                                    },
                                    {
                                        "title": "4. La explicación va primero: soalnya",
                                        "objective": "Distingue los conectores que presentan la razón después de una afirmación.",
                                        "grammar": "En §4.102 cambia la dirección discursiva: la primera oración expresa una situación y la segunda ofrece la explicación. La lista incluye soalnya («la cosa es / es que»), habis («la razón es») y maklum(lah) («hay que tener en cuenta que»). No confundas este patrón con akibatnya o jadi de §4.101.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "¿Qué relación expresa soalnya en «Suasana di kantor itu sudah tegang. Soalnya, kantor itu terus-terusan menerima ancaman melalui telepon.»?",
                                                "options": [
                                                    "La segunda oración explica la tensión de la primera",
                                                    "La segunda oración es una consecuencia de la primera",
                                                    "La segunda oración introduce un ejemplo de secuencia temporal"
                                                ],
                                                "answer": 0,
                                                "explanation": "Soalnya introduce la razón por la que el ambiente estaba tenso.",
                                                "id": "b2u36_l4_e1"
                                            },
                                            {
                                                "type": "translate_es_id",
                                                "prompt": "Traduce el ejemplo documentado con soalnya.",
                                                "answer": "Suasana di kantor itu sudah tegang. Soalnya, kantor itu terus-terusan menerima ancaman melalui telepon.",
                                                "answerLanguage": "id",
                                                "direction": "es→id",
                                                "explanation": "Ejemplo documentado en §4.102.",
                                                "id": "b2u36_l4_e2"
                                            },
                                            {
                                                "type": "order",
                                                "prompt": "Ordena la explicación introducida por soalnya.",
                                                "words": [
                                                    "Soalnya,",
                                                    "kantor",
                                                    "itu",
                                                    "terus-terusan",
                                                    "menerima",
                                                    "ancaman",
                                                    "melalui",
                                                    "telepon."
                                                ],
                                                "correctOrder": [
                                                    "Soalnya,",
                                                    "kantor",
                                                    "itu",
                                                    "terus-terusan",
                                                    "menerima",
                                                    "ancaman",
                                                    "melalui",
                                                    "telepon."
                                                ],
                                                "explanation": "La explicación aparece después de la afirmación sobre el ambiente tenso.",
                                                "id": "b2u36_l4_e3"
                                            }
                                        ]
                                    },
                                    {
                                        "title": "5. Elegir la dirección lógica",
                                        "objective": "Compara consecuencia y explicación con ejemplos documentados.",
                                        "grammar": "Usa akibatnya/alhasil/jadi/maka/makanya/oleh karena itu para presentar el resultado en el segundo enunciado (§4.101). Usa soalnya/habis/maklum(lah) cuando la segunda oración explica la primera (§4.102). La elección depende de la relación lógica, no de una equivalencia palabra por palabra.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "¿Qué conector corresponde al patrón «afirmación primero; explicación después»?",
                                                "options": [
                                                    "Akibatnya",
                                                    "Soalnya",
                                                    "Selanjutnya"
                                                ],
                                                "answer": 1,
                                                "explanation": "Soalnya introduce una explicación de lo afirmado antes.",
                                                "id": "b2u36_l5_e1"
                                            },
                                            {
                                                "type": "translate_es_id",
                                                "prompt": "Traduce el ejemplo documentado con habis.",
                                                "answer": "Ini memang bukan air minum. Habis, dipakai untuk segala macam kebutuhan.",
                                                "answerLanguage": "id",
                                                "direction": "es→id",
                                                "explanation": "Ejemplo documentado en §4.102.",
                                                "id": "b2u36_l5_e2"
                                            },
                                            {
                                                "type": "write",
                                                "prompt": "Reconstruye de memoria el ejemplo de §4.102 con maklum. No inventes una frase indonesia nueva.",
                                                "answerLanguage": "id",
                                                "hint": "Recupera la oración completa sobre los peregrinos y la explicación posterior.",
                                                "modelAnswer": "Antara 1853 dan 1858 jemaah haji yang pulang ke Hindia Belanda tidak sampai separuh dari yang berangkat. Maklum, hingga tahun 1930-an, sekitar sepuluh persen jemaah Indonesia meninggal di Tanah Suci karena sakit.",
                                                "explanation": "La producción guiada reutiliza el ejemplo documentado en §4.102.",
                                                "id": "b2u36_l5_e3"
                                            },
                                            {
                                                "type": "write",
                                                "prompt": "Resume en español la diferencia entre §4.101 y §4.102.",
                                                "answerLanguage": "es",
                                                "hint": "Compara la dirección situación → resultado con afirmación → explicación.",
                                                "modelAnswer": "En §4.101 el segundo enunciado presenta una consecuencia de lo dicho antes. En §4.102 el segundo enunciado explica la afirmación anterior.",
                                                "explanation": "Se evalúa la dirección de la relación discursiva.",
                                                "id": "b2u36_l5_e4"
                                            }
                                        ]
                                    }
                                ]
                            }
];
units.forEach((unit,index)=>{ unit.unitNumber=34+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2=root.GUARDI_CURRICULUM_BLOCKS.id.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2['34-36']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
