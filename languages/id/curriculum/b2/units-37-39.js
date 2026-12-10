(function(root){
'use strict';
const units = [
{
                                "id": "b2_u37",
                                "title": "Unidad 37: conectores de ejemplificación",
                                "subtitle": "introducir ejemplos y evidencia ilustrativa",
                                "description": "Usa misalnya y umpamanya para presentar un caso concreto que ilustra una afirmación general.",
                                "goal": "Identifica cuándo un segundo enunciado ejemplifica lo mencionado antes y diferencia la ejemplificación de la adición o la consecuencia.",
                                "vocab": [],
                                "lessons": [
                                    {
                                        "title": "1. Presentar un ejemplo",
                                        "objective": "Reconoce misalnya y umpamanya como conectores de ejemplificación.",
                                        "grammar": "Sneddon et al. (2010), §4.103: el segundo enunciado puede presentar un ejemplo de lo mencionado en el primero. La fuente enumera misalnya y umpamanya, ambos con el sentido «por ejemplo / por caso».",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "¿Qué relación presenta misalnya al inicio del segundo enunciado?",
                                                "options": [
                                                    "Una consecuencia",
                                                    "Un ejemplo de lo mencionado antes",
                                                    "Una oposición"
                                                ],
                                                "answer": 1,
                                                "explanation": "Misalnya introduce un caso ilustrativo.",
                                                "id": "b2u37_l1_e1"
                                            },
                                            {
                                                "type": "translate_es_id",
                                                "prompt": "Traduce el ejemplo documentado de §4.103.",
                                                "answer": "Buah-buahan makanan yang sehat. Umpamanya, buah mangga dan buah semangka mengandung banyak vitamin A.",
                                                "answerLanguage": "id",
                                                "direction": "es→id",
                                                "explanation": "Ejemplo completo documentado en Sneddon et al. (2010), §4.103.",
                                                "id": "b2u37_l1_e2"
                                            },
                                            {
                                                "type": "order",
                                                "prompt": "Ordena el segundo enunciado del ejemplo con umpamanya.",
                                                "words": [
                                                    "Umpamanya,",
                                                    "buah",
                                                    "mangga",
                                                    "dan",
                                                    "buah",
                                                    "semangka",
                                                    "mengandung",
                                                    "banyak",
                                                    "vitamin",
                                                    "A."
                                                ],
                                                "correctOrder": [
                                                    "Umpamanya,",
                                                    "buah",
                                                    "mangga",
                                                    "dan",
                                                    "buah",
                                                    "semangka",
                                                    "mengandung",
                                                    "banyak",
                                                    "vitamin",
                                                    "A."
                                                ],
                                                "explanation": "Umpamanya aparece al inicio de la oración que presenta los ejemplos concretos.",
                                                "id": "b2u37_l1_e3"
                                            }
                                        ]
                                    },
                                    {
                                        "title": "2. De lo general a lo concreto",
                                        "objective": "Distingue la afirmación general del ejemplo que la ilustra.",
                                        "grammar": "En el ejemplo de §4.103, la primera oración presenta una afirmación general sobre las frutas como alimento saludable. La segunda oración, introducida por umpamanya, nombra dos frutas y una característica concreta. El linker no expresa que la segunda oración sea consecuencia de la primera.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "En el ejemplo, ¿qué parte contiene los casos concretos?",
                                                "options": [
                                                    "Buah-buahan makanan yang sehat.",
                                                    "Umpamanya, buah mangga dan buah semangka mengandung banyak vitamin A.",
                                                    "La palabra makanan"
                                                ],
                                                "answer": 1,
                                                "explanation": "La segunda oración aporta los ejemplos concretos: mango y sandía.",
                                                "id": "b2u37_l2_e1"
                                            },
                                            {
                                                "type": "write",
                                                "prompt": "Explica en español qué aporta la segunda oración al enunciado general.",
                                                "answerLanguage": "es",
                                                "hint": "Indica qué idea general aparece primero y qué casos se añaden después.",
                                                "modelAnswer": "La primera oración afirma que las frutas son alimentos saludables. La segunda ilustra esa afirmación con mango y sandía, mencionando su contenido de vitamina A.",
                                                "explanation": "Se evalúa la relación de ejemplificación.",
                                                "id": "b2u37_l2_e2"
                                            },
                                            {
                                                "type": "order",
                                                "prompt": "Ordena la afirmación general documentada.",
                                                "words": [
                                                    "Buah-buahan",
                                                    "makanan",
                                                    "yang",
                                                    "sehat."
                                                ],
                                                "correctOrder": [
                                                    "Buah-buahan",
                                                    "makanan",
                                                    "yang",
                                                    "sehat."
                                                ],
                                                "explanation": "La afirmación general precede a la oración de ejemplificación.",
                                                "id": "b2u37_l2_e3"
                                            }
                                        ]
                                    },
                                    {
                                        "title": "3. Misalnya y umpamanya",
                                        "objective": "Reconoce las dos formas enumeradas por la fuente sin atribuirles diferencias no documentadas.",
                                        "grammar": "§4.103 enumera misalnya y umpamanya como conectores de ejemplo y les da la misma glosa general. No se debe inventar una diferencia de registro o significado que la sección no establece.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "¿Qué dos conectores enumera §4.103 para introducir un ejemplo?",
                                                "options": [
                                                    "Misalnya y umpamanya",
                                                    "Akibatnya y walhasil",
                                                    "Sebelumnya y sesudah itu"
                                                ],
                                                "answer": 0,
                                                "explanation": "La sección enumera misalnya y umpamanya.",
                                                "id": "b2u37_l3_e1"
                                            },
                                            {
                                                "type": "translate_es_id",
                                                "prompt": "Traduce la oración de ejemplo que comienza con «Umpamanya».",
                                                "answer": "Umpamanya, buah mangga dan buah semangka mengandung banyak vitamin A.",
                                                "answerLanguage": "id",
                                                "direction": "es→id",
                                                "explanation": "La oración pertenece al ejemplo de §4.103.",
                                                "id": "b2u37_l3_e2"
                                            },
                                            {
                                                "type": "order",
                                                "prompt": "Ordena el segmento que menciona las dos frutas.",
                                                "words": [
                                                    "buah",
                                                    "mangga",
                                                    "dan",
                                                    "buah",
                                                    "semangka",
                                                    "mengandung",
                                                    "banyak",
                                                    "vitamin",
                                                    "A."
                                                ],
                                                "correctOrder": [
                                                    "buah",
                                                    "mangga",
                                                    "dan",
                                                    "buah",
                                                    "semangka",
                                                    "mengandung",
                                                    "banyak",
                                                    "vitamin",
                                                    "A."
                                                ],
                                                "explanation": "El segmento concreta la afirmación general mediante dos casos.",
                                                "id": "b2u37_l3_e3"
                                            }
                                        ]
                                    },
                                    {
                                        "title": "4. Ejemplo frente a consecuencia",
                                        "objective": "Selecciona el conector según la función del segundo enunciado.",
                                        "grammar": "Un ejemplo ilustra una categoría o afirmación; una consecuencia presenta un resultado. Misalnya/umpamanya pertenecen a §4.103. Akibatnya, jadi y maka pertenecen a §4.101. No intercambies los conectores solo porque ambos aparecen entre dos oraciones.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "Si la segunda oración ofrece dos casos concretos de una afirmación general, ¿qué relación necesitas?",
                                                "options": [
                                                    "Ejemplificación",
                                                    "Consecuencia",
                                                    "Explicación retrospectiva"
                                                ],
                                                "answer": 0,
                                                "explanation": "La relación buscada es presentar ejemplos concretos.",
                                                "id": "b2u37_l4_e1"
                                            },
                                            {
                                                "type": "write",
                                                "prompt": "Explica en español por qué el ejemplo de las frutas no expresa una consecuencia.",
                                                "answerLanguage": "es",
                                                "hint": "Piensa si el mango y la sandía son un resultado de la primera oración o casos que la ilustran.",
                                                "modelAnswer": "El mango y la sandía no son un resultado de que las frutas sean saludables; son casos concretos que ilustran la afirmación general.",
                                                "explanation": "La respuesta distingue ejemplificación y consecuencia.",
                                                "id": "b2u37_l4_e2"
                                            },
                                            {
                                                "type": "order",
                                                "prompt": "Ordena la oración de ejemplificación documentada.",
                                                "words": [
                                                    "Umpamanya,",
                                                    "buah",
                                                    "mangga",
                                                    "dan",
                                                    "buah",
                                                    "semangka",
                                                    "mengandung",
                                                    "banyak",
                                                    "vitamin",
                                                    "A."
                                                ],
                                                "correctOrder": [
                                                    "Umpamanya,",
                                                    "buah",
                                                    "mangga",
                                                    "dan",
                                                    "buah",
                                                    "semangka",
                                                    "mengandung",
                                                    "banyak",
                                                    "vitamin",
                                                    "A."
                                                ],
                                                "explanation": "El conector precede al contenido que funciona como ejemplo.",
                                                "id": "b2u37_l4_e3"
                                            }
                                        ]
                                    },
                                    {
                                        "title": "5. Integrar la ejemplificación",
                                        "objective": "Consolida la relación entre afirmación general, conector y caso ilustrativo.",
                                        "grammar": "La unidad se limita a la función documentada de misalnya y umpamanya. La producción guiada reconstruye el ejemplo original o explica su estructura en español; no se crean frases indonesias nuevas para ampliar artificialmente la lista de ejemplos.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "¿Cuál es la interpretación más precisa de umpamanya en el ejemplo?",
                                                "options": [
                                                    "«Por ejemplo»: introduce casos que ilustran la afirmación anterior",
                                                    "«Por eso»: presenta un resultado",
                                                    "«Antes»: ordena dos acontecimientos"
                                                ],
                                                "answer": 0,
                                                "explanation": "Umpamanya introduce los casos que ilustran la afirmación general.",
                                                "id": "b2u37_l5_e1"
                                            },
                                            {
                                                "type": "translate_es_id",
                                                "prompt": "Traduce el ejemplo completo de §4.103 una vez más, atendiendo a la relación entre ambas oraciones.",
                                                "answer": "Buah-buahan makanan yang sehat. Umpamanya, buah mangga dan buah semangka mengandung banyak vitamin A.",
                                                "answerLanguage": "id",
                                                "direction": "es→id",
                                                "explanation": "La traducción debe conservar la afirmación general y su ejemplo.",
                                                "id": "b2u37_l5_e2"
                                            },
                                            {
                                                "type": "write",
                                                "prompt": "Reconstruye de memoria el ejemplo documentado con umpamanya.",
                                                "answerLanguage": "id",
                                                "hint": "Escribe las dos oraciones completas que aparecen en §4.103.",
                                                "modelAnswer": "Buah-buahan makanan yang sehat. Umpamanya, buah mangga dan buah semangka mengandung banyak vitamin A.",
                                                "explanation": "Se comprueba la recuperación del ejemplo fuente, no la creación libre de una frase.",
                                                "id": "b2u37_l5_e3"
                                            },
                                            {
                                                "type": "write",
                                                "prompt": "Resume en español cuándo usarías misalnya o umpamanya según §4.103.",
                                                "answerLanguage": "es",
                                                "hint": "Menciona que el segundo enunciado presenta un ejemplo de lo anterior.",
                                                "modelAnswer": "Los usaría para introducir un caso concreto que ilustra lo mencionado en el enunciado anterior.",
                                                "explanation": "Se evalúa la función del conector.",
                                                "id": "b2u37_l5_e4"
                                            }
                                        ]
                                    }
                                ]
                            },
{
                                "id": "b2_u38",
                                "title": "Unidad 38: conectores de secuencia temporal",
                                "subtitle": "antes, después y simultaneidad entre oraciones",
                                "description": "Organiza acontecimientos de un texto mediante conectores que sitúan el segundo enunciado antes, después o al mismo tiempo que el primero.",
                                "goal": "Interpreta los conectores temporales de §4.104 y reconstruye el orden relativo de los acontecimientos sin confundirlo con causa o consecuencia.",
                                "vocab": [],
                                "lessons": [
                                    {
                                        "title": "1. Después: sesudah itu",
                                        "objective": "Reconoce conectores que presentan el acontecimiento posterior.",
                                        "grammar": "Sneddon et al. (2010), §4.104 enumera kemudian («después / más tarde»), sesudahnya y sesudah itu («después de eso»), lalu y lantas («entonces»). El ejemplo de Glodok usa sesudah itu para introducir la etapa posterior.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "¿Qué relación expresa sesudah itu en el ejemplo de Glodok?",
                                                "options": [
                                                    "El acontecimiento ocurre después de la compra",
                                                    "El segundo enunciado explica la compra",
                                                    "El segundo enunciado contradice el primero"
                                                ],
                                                "answer": 0,
                                                "explanation": "Sesudah itu indica que ir a Ancol ocurre después de hacer compras.",
                                                "id": "b2u38_l1_e1"
                                            },
                                            {
                                                "type": "translate_es_id",
                                                "prompt": "Traduce: «Sus padres fueron de compras a Glodok. Después de eso, fueron a Ancol».",
                                                "answer": "Orang tuanya berbelanja ke Glodok. Sesudah itu, mereka pergi ke Ancol.",
                                                "answerLanguage": "id",
                                                "direction": "es→id",
                                                "explanation": "Ejemplo documentado en §4.104.",
                                                "id": "b2u38_l1_e2"
                                            },
                                            {
                                                "type": "order",
                                                "prompt": "Ordena el segundo enunciado del ejemplo de Glodok.",
                                                "words": [
                                                    "Sesudah",
                                                    "itu,",
                                                    "mereka",
                                                    "pergi",
                                                    "ke",
                                                    "Ancol."
                                                ],
                                                "correctOrder": [
                                                    "Sesudah",
                                                    "itu,",
                                                    "mereka",
                                                    "pergi",
                                                    "ke",
                                                    "Ancol."
                                                ],
                                                "explanation": "El marcador temporal aparece antes de la acción posterior.",
                                                "id": "b2u38_l1_e3"
                                            }
                                        ]
                                    },
                                    {
                                        "title": "2. Antes: sebelumnya",
                                        "objective": "Reconoce conectores que sitúan un acontecimiento antes de otro.",
                                        "grammar": "§4.104 incluye sebelumnya y sebelum itu («antes de eso»). En el ejemplo, la mudanza a Yakarta se presenta primero en el discurso y la residencia anterior en Bandung se introduce después con sebelumnya. El orden narrativo de las oraciones no coincide con el orden cronológico de los hechos.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "¿Qué indica sebelumnya en el ejemplo de Yakarta?",
                                                "options": [
                                                    "Que vivir en Bandung ocurrió antes de la mudanza",
                                                    "Que Bandung es la consecuencia de la mudanza",
                                                    "Que los dos acontecimientos ocurrieron al mismo tiempo"
                                                ],
                                                "answer": 0,
                                                "explanation": "Sebelumnya recupera el periodo anterior a la mudanza.",
                                                "id": "b2u38_l2_e1"
                                            },
                                            {
                                                "type": "translate_es_id",
                                                "prompt": "Traduce: «El año pasado se mudaron a Yakarta. Antes de eso, vivían en Bandung».",
                                                "answer": "Tahun lalu mereka pindah ke Jakarta. Sebelumnya, mereka tinggal di Bandung.",
                                                "answerLanguage": "id",
                                                "direction": "es→id",
                                                "explanation": "Ejemplo documentado en §4.104.",
                                                "id": "b2u38_l2_e2"
                                            },
                                            {
                                                "type": "order",
                                                "prompt": "Ordena el segundo enunciado del ejemplo de Yakarta.",
                                                "words": [
                                                    "Sebelumnya,",
                                                    "mereka",
                                                    "tinggal",
                                                    "di",
                                                    "Bandung."
                                                ],
                                                "correctOrder": [
                                                    "Sebelumnya,",
                                                    "mereka",
                                                    "tinggal",
                                                    "di",
                                                    "Bandung."
                                                ],
                                                "explanation": "Sebelumnya introduce el hecho anterior.",
                                                "id": "b2u38_l2_e3"
                                            }
                                        ]
                                    },
                                    {
                                        "title": "3. Después, luego y entonces",
                                        "objective": "Compara los conectores de posterioridad enumerados en la fuente.",
                                        "grammar": "La lista de §4.104 incluye kemudian, sesudahnya, sesudah itu, lalu y lantas para indicar que el segundo acontecimiento ocurre después del primero. La fuente los agrupa como conectores de secuencia; no afirma que cada forma sea intercambiable en todos los registros y contextos.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "¿Qué grupo contiene únicamente conectores de posterioridad de §4.104?",
                                                "options": [
                                                    "Kemudian, sesudah itu, lalu, lantas",
                                                    "Sebelumnya, sebelum itu, sementara itu",
                                                    "Akibatnya, soalnya, misalnya"
                                                ],
                                                "answer": 0,
                                                "explanation": "Las cuatro formas se incluyen en la lista de secuencia temporal posterior.",
                                                "id": "b2u38_l3_e1"
                                            },
                                            {
                                                "type": "write",
                                                "prompt": "Explica en español qué aporta kemudian a una secuencia entre oraciones según §4.104.",
                                                "answerLanguage": "es",
                                                "hint": "Indica que el acontecimiento del segundo enunciado ocurre después del primero.",
                                                "modelAnswer": "Kemudian funciona como marcador de secuencia: sitúa el acontecimiento del segundo enunciado después del primero.",
                                                "explanation": "Se evalúa la relación temporal, no una equivalencia rígida.",
                                                "id": "b2u38_l3_e2"
                                            },
                                            {
                                                "type": "order",
                                                "prompt": "Ordena la oración documentada que indica el hecho anterior.",
                                                "words": [
                                                    "Sebelumnya,",
                                                    "mereka",
                                                    "tinggal",
                                                    "di",
                                                    "Bandung."
                                                ],
                                                "correctOrder": [
                                                    "Sebelumnya,",
                                                    "mereka",
                                                    "tinggal",
                                                    "di",
                                                    "Bandung."
                                                ],
                                                "explanation": "La forma sebelumnya sitúa el hecho en el periodo previo.",
                                                "id": "b2u38_l3_e3"
                                            }
                                        ]
                                    },
                                    {
                                        "title": "4. Simultaneidad: sementara itu",
                                        "objective": "Reconoce la relación temporal de simultaneidad en la lista de conectores.",
                                        "grammar": "§4.104 incluye sementara itu con el sentido «mientras tanto / al mismo tiempo». A diferencia de sesudah itu o sebelumnya, no coloca el acontecimiento simplemente antes o después: indica simultaneidad. La sección enumera la forma, pero no ofrece un ejemplo completo propio para ella.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "¿Qué relación expresa sementara itu según §4.104?",
                                                "options": [
                                                    "Simultaneidad: mientras tanto / al mismo tiempo",
                                                    "Una consecuencia inevitable",
                                                    "Una explicación de lo anterior"
                                                ],
                                                "answer": 0,
                                                "explanation": "La fuente glosa sementara itu como «in the meantime, at the same time».",
                                                "id": "b2u38_l4_e1"
                                            },
                                            {
                                                "type": "write",
                                                "prompt": "Distingue en español sementara itu de sesudah itu.",
                                                "answerLanguage": "es",
                                                "hint": "Compara acontecimientos simultáneos con acontecimientos posteriores.",
                                                "modelAnswer": "Sementara itu presenta dos acciones como simultáneas; sesudah itu sitúa la segunda después de la primera.",
                                                "explanation": "Se evalúa la distinción temporal.",
                                                "id": "b2u38_l4_e2"
                                            },
                                            {
                                                "type": "mc",
                                                "prompt": "¿Cuál de estas formas se asocia en §4.104 con «antes de eso»?",
                                                "options": [
                                                    "Lantas",
                                                    "Sebelumnya",
                                                    "Kemudian"
                                                ],
                                                "answer": 1,
                                                "explanation": "Sebelumnya y sebelum itu expresan anterioridad.",
                                                "id": "b2u38_l4_e3"
                                            }
                                        ]
                                    },
                                    {
                                        "title": "5. Reconstruir el orden temporal",
                                        "objective": "Integra anterioridad y posterioridad a partir de los ejemplos documentados.",
                                        "grammar": "El orden del relato puede presentar primero un acontecimiento reciente y después recuperar uno anterior. Identifica la relación cronológica que expresa el linker, no solo la posición de la oración en el párrafo. Los ejemplos de Glodok/Ancol y Yakarta/Bandung son los modelos completos de la fuente.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "En el ejemplo de Glodok, ¿qué ocurrió primero?",
                                                "options": [
                                                    "Ir a Ancol",
                                                    "Hacer compras en Glodok",
                                                    "Los dos hechos son simultáneos"
                                                ],
                                                "answer": 1,
                                                "explanation": "La primera oración presenta las compras; sesudah itu introduce el viaje posterior.",
                                                "id": "b2u38_l5_e1"
                                            },
                                            {
                                                "type": "translate_es_id",
                                                "prompt": "Traduce el segundo enunciado del ejemplo de Glodok.",
                                                "answer": "Sesudah itu, mereka pergi ke Ancol.",
                                                "answerLanguage": "id",
                                                "direction": "es→id",
                                                "explanation": "El marcador indica posterioridad.",
                                                "id": "b2u38_l5_e2"
                                            },
                                            {
                                                "type": "write",
                                                "prompt": "Reconstruye de memoria las dos oraciones documentadas sobre Yakarta y Bandung.",
                                                "answerLanguage": "id",
                                                "hint": "Usa la mudanza del año pasado y el marcador sebelumnya para recuperar la residencia anterior.",
                                                "modelAnswer": "Tahun lalu mereka pindah ke Jakarta. Sebelumnya, mereka tinggal di Bandung.",
                                                "explanation": "Se recupera el ejemplo completo de §4.104.",
                                                "id": "b2u38_l5_e3"
                                            },
                                            {
                                                "type": "write",
                                                "prompt": "Explica por qué la cronología real del ejemplo de Yakarta no sigue el mismo orden que las oraciones del texto.",
                                                "answerLanguage": "es",
                                                "hint": "La segunda oración mira hacia un periodo anterior.",
                                                "modelAnswer": "El texto menciona primero la mudanza del año pasado y después recupera el hecho anterior: vivir en Bandung.",
                                                "id": "b2u38_l5_e4"
                                            }
                                        ]
                                    }
                                ]
                            },
{
                                "id": "b2_u39",
                                "title": "Unidad 39: cohesión entre oraciones",
                                "subtitle": "seleccionar el enlace según la relación lógica",
                                "description": "Integra conectores de adición, contraste, consecuencia, ejemplificación y secuencia temporal en una lectura breve.",
                                "goal": "Clasifica la relación entre enunciados y selecciona el conector adecuado según el sentido, el orden lógico y la función discursiva.",
                                "vocab": [],
                                "lessons": [
                                    {
                                        "title": "1. Identificar consecuencia y explicación",
                                        "objective": "Distingue resultado de explicación retrospectiva.",
                                        "grammar": "Recupera B2 U36: §4.101 presenta el resultado en el segundo enunciado (akibatnya, jadi, maka, makanya, oleh karena itu); §4.102 presenta una explicación posterior (soalnya, habis, maklum).",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "¿Qué relación expresa el ejemplo «Gino sudah besar. Maka dia punya buku tabungan sendiri.»?",
                                                "options": [
                                                    "Consecuencia",
                                                    "Ejemplificación",
                                                    "Simultaneidad"
                                                ],
                                                "answer": 0,
                                                "explanation": "Maka introduce el resultado.",
                                                "id": "b2u39_l1_e1"
                                            },
                                            {
                                                "type": "translate_es_id",
                                                "prompt": "Traduce el ejemplo documentado de consecuencia.",
                                                "answer": "Gino sudah besar. Maka dia punya buku tabungan sendiri.",
                                                "answerLanguage": "id",
                                                "direction": "es→id",
                                                "explanation": "Sneddon et al. (2010), §4.101.",
                                                "id": "b2u39_l1_e2"
                                            },
                                            {
                                                "type": "order",
                                                "prompt": "Ordena el segundo enunciado del ejemplo de consecuencia.",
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
                                                "explanation": "El linker marca la consecuencia.",
                                                "id": "b2u39_l1_e3"
                                            }
                                        ]
                                    },
                                    {
                                        "title": "2. Contraste y expectativa",
                                        "objective": "Reconoce cuándo el segundo enunciado contradice una expectativa.",
                                        "grammar": "Recupera B2 U35: §4.100 incluye namun, biarpun demikian/begitu, akan tetapi, sebaliknya y otros linkers contrastivos. No confundas contraste con adición, ni malah contrastivo con malah aditivo de U34.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "¿Qué relación presenta «Keadaan memang sudah mulai aman. Akan tetapi, kita harus tetap waspada.»?",
                                                "options": [
                                                    "Adición",
                                                    "Contraste o reserva",
                                                    "Ejemplificación"
                                                ],
                                                "answer": 1,
                                                "explanation": "Akan tetapi introduce una reserva frente a la mejora de la situación.",
                                                "id": "b2u39_l2_e1"
                                            },
                                            {
                                                "type": "translate_es_id",
                                                "prompt": "Traduce el ejemplo documentado con akan tetapi.",
                                                "answer": "Keadaan memang sudah mulai aman. Akan tetapi, kita harus tetap waspada.",
                                                "answerLanguage": "id",
                                                "direction": "es→id",
                                                "explanation": "Sneddon et al. (2010), §4.100.",
                                                "id": "b2u39_l2_e2"
                                            },
                                            {
                                                "type": "write",
                                                "prompt": "Explica en español qué expectativa corrige el segundo enunciado.",
                                                "answerLanguage": "es",
                                                "hint": "La primera oración dice que la situación mejora; la segunda mantiene la necesidad de vigilancia.",
                                                "modelAnswer": "Aunque la situación empieza a estar segura, todavía es necesario permanecer alerta. El segundo enunciado limita la expectativa creada por el primero.",
                                                "id": "b2u39_l2_e3"
                                            }
                                        ]
                                    },
                                    {
                                        "title": "3. Ejemplificación y evidencia",
                                        "objective": "Distingue un caso ilustrativo de un dato añadido.",
                                        "grammar": "Recupera B2 U37: misalnya y umpamanya introducen un ejemplo de la afirmación anterior (§4.103). El ejemplo de las frutas ilustra una afirmación general mediante dos casos concretos.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "¿Qué relación presenta «Umpamanya, buah mangga dan buah semangka ...»?",
                                                "options": [
                                                    "Ejemplificación",
                                                    "Consecuencia",
                                                    "Anterioridad"
                                                ],
                                                "answer": 0,
                                                "explanation": "Umpamanya introduce casos concretos que ilustran la afirmación anterior.",
                                                "id": "b2u39_l3_e1"
                                            },
                                            {
                                                "type": "translate_es_id",
                                                "prompt": "Traduce el ejemplo documentado de las frutas.",
                                                "answer": "Buah-buahan makanan yang sehat. Umpamanya, buah mangga dan buah semangka mengandung banyak vitamin A.",
                                                "answerLanguage": "id",
                                                "direction": "es→id",
                                                "explanation": "Sneddon et al. (2010), §4.103.",
                                                "id": "b2u39_l3_e2"
                                            },
                                            {
                                                "type": "order",
                                                "prompt": "Ordena el segundo enunciado del ejemplo de frutas.",
                                                "words": [
                                                    "Umpamanya,",
                                                    "buah",
                                                    "mangga",
                                                    "dan",
                                                    "buah",
                                                    "semangka",
                                                    "mengandung",
                                                    "banyak",
                                                    "vitamin",
                                                    "A."
                                                ],
                                                "correctOrder": [
                                                    "Umpamanya,",
                                                    "buah",
                                                    "mangga",
                                                    "dan",
                                                    "buah",
                                                    "semangka",
                                                    "mengandung",
                                                    "banyak",
                                                    "vitamin",
                                                    "A."
                                                ],
                                                "explanation": "El conector introduce los casos ilustrativos.",
                                                "id": "b2u39_l3_e3"
                                            }
                                        ]
                                    },
                                    {
                                        "title": "4. Secuencia temporal",
                                        "objective": "Interpreta anterioridad y posterioridad en una secuencia.",
                                        "grammar": "Recupera B2 U38: sesudah itu y kemudian presentan posterioridad; sebelumnya y sebelum itu recuperan un hecho anterior; sementara itu indica simultaneidad (§4.104).",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "¿Qué expresa sebelumnya en el ejemplo de Yakarta?",
                                                "options": [
                                                    "El hecho ocurrió antes de la mudanza",
                                                    "El hecho es consecuencia de la mudanza",
                                                    "El hecho es un ejemplo de la mudanza"
                                                ],
                                                "answer": 0,
                                                "explanation": "Sebelumnya recupera el periodo previo.",
                                                "id": "b2u39_l4_e1"
                                            },
                                            {
                                                "type": "translate_es_id",
                                                "prompt": "Traduce el ejemplo documentado sobre Yakarta y Bandung.",
                                                "answer": "Tahun lalu mereka pindah ke Jakarta. Sebelumnya, mereka tinggal di Bandung.",
                                                "answerLanguage": "id",
                                                "direction": "es→id",
                                                "explanation": "Sneddon et al. (2010), §4.104.",
                                                "id": "b2u39_l4_e2"
                                            },
                                            {
                                                "type": "write",
                                                "prompt": "Explica en español por qué el texto menciona primero Yakarta y después Bandung.",
                                                "answerLanguage": "es",
                                                "hint": "Distingue el orden de exposición del orden cronológico.",
                                                "modelAnswer": "El relato presenta primero la mudanza más reciente y después recupera el hecho anterior: la residencia en Bandung.",
                                                "id": "b2u39_l4_e3"
                                            }
                                        ]
                                    },
                                    {
                                        "title": "5. Elegir el enlace correcto",
                                        "objective": "Integra las relaciones discursivas trabajadas en U34–U38.",
                                        "grammar": "Una buena lectura identifica qué relación une las oraciones: adición (§4.99), contraste (§4.100), consecuencia o explicación (§§4.101–4.102), ejemplo (§4.103) o secuencia temporal (§4.104). El conector no se elige por una traducción aislada, sino por la relación contextual.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "Si el segundo enunciado explica por qué el ambiente de una oficina estaba tenso, ¿qué linker documentado corresponde?",
                                                "options": [
                                                    "Soalnya",
                                                    "Umpamanya",
                                                    "Sesudah itu"
                                                ],
                                                "answer": 0,
                                                "explanation": "Soalnya introduce una explicación en §4.102.",
                                                "id": "b2u39_l5_e1"
                                            },
                                            {
                                                "type": "translate_es_id",
                                                "prompt": "Traduce el ejemplo documentado con soalnya.",
                                                "answer": "Suasana di kantor itu sudah tegang. Soalnya, kantor itu terus-terusan menerima ancaman melalui telepon.",
                                                "answerLanguage": "id",
                                                "direction": "es→id",
                                                "explanation": "Ejemplo de explicación en §4.102.",
                                                "id": "b2u39_l5_e2"
                                            },
                                            {
                                                "type": "write",
                                                "prompt": "Resume en español cómo distingues cinco relaciones entre oraciones: adición, contraste, consecuencia, ejemplo y secuencia temporal.",
                                                "answerLanguage": "es",
                                                "hint": "Da una pista funcional para cada relación, sin convertir los conectores en sinónimos.",
                                                "modelAnswer": "La adición incorpora otro punto; el contraste limita una expectativa; la consecuencia presenta un resultado; la ejemplificación aporta un caso concreto; la secuencia temporal ordena acontecimientos.",
                                                "id": "b2u39_l5_e3"
                                            },
                                            {
                                                "type": "write",
                                                "prompt": "Reconstruye de memoria un ejemplo de enlace temporal de §4.104.",
                                                "answerLanguage": "id",
                                                "hint": "Elige el ejemplo de Glodok y Ancol.",
                                                "modelAnswer": "Orang tuanya berbelanja ke Glodok. Sesudah itu, mereka pergi ke Ancol.",
                                                "explanation": "La producción guiada reutiliza el ejemplo documentado.",
                                                "id": "b2u39_l5_e4"
                                            }
                                        ]
                                    }
                                ]
                            }
];
units.forEach((unit,index)=>{ unit.unitNumber=37+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2=root.GUARDI_CURRICULUM_BLOCKS.id.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2['37-39']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
