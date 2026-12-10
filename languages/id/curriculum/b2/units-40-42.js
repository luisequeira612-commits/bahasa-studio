(function(root){
'use strict';
const units = [
{
                                "id": "b2_u40",
                                "title": "Unidad 40: adjuntos oracionales de sentimiento y opinión",
                                "subtitle": "reacción, deseo, valoración y postura del hablante",
                                "description": "Interpreta adjuntos que expresan cómo valora o siente el hablante el contenido de una oración.",
                                "goal": "Distingue la proposición de la reacción u opinión del hablante y reconoce los adjuntos de §4.106 sin tratarlos como conectores entre oraciones.",
                                "vocab": [],
                                "lessons": [
                                    {
                                        "title": "1. Reacción favorable y desfavorable",
                                        "objective": "Reconoce adjuntos que expresan fortuna o desgracia desde la perspectiva del hablante.",
                                        "grammar": "Sneddon et al. (2010), §4.106 incluye sayang y malang («desafortunadamente»), untung («afortunadamente») y otras expresiones que comentan la situación. Son adjuntos oracionales: expresan la actitud del hablante, no conectan necesariamente dos oraciones.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "¿Qué actitud expresa untung en «Untung, maling dapat dihalau penjaga.»?",
                                                "options": [
                                                    "Alivio o valoración favorable: afortunadamente",
                                                    "Una causa de la acción",
                                                    "Una secuencia posterior"
                                                ],
                                                "answer": 0,
                                                "explanation": "Untung expresa la valoración favorable del hablante.",
                                                "id": "b2u40_l1_e1"
                                            },
                                            {
                                                "type": "translate_es_id",
                                                "prompt": "Traduce el ejemplo documentado con untung.",
                                                "answer": "Untung, maling dapat dihalau penjaga.",
                                                "answerLanguage": "id",
                                                "direction": "es→id",
                                                "explanation": "Ejemplo de §4.106.",
                                                "id": "b2u40_l1_e2"
                                            },
                                            {
                                                "type": "order",
                                                "prompt": "Ordena el ejemplo documentado con untung.",
                                                "words": [
                                                    "Untung,",
                                                    "maling",
                                                    "dapat",
                                                    "dihalau",
                                                    "penjaga."
                                                ],
                                                "correctOrder": [
                                                    "Untung,",
                                                    "maling",
                                                    "dapat",
                                                    "dihalau",
                                                    "penjaga."
                                                ],
                                                "explanation": "El adjunto aparece al comienzo y comenta la situación.",
                                                "id": "b2u40_l1_e3"
                                            }
                                        ]
                                    },
                                    {
                                        "title": "2. Deseos y esperanza",
                                        "objective": "Reconoce adjuntos que expresan esperanza o gratitud.",
                                        "grammar": "§4.106 enumera mudah-mudahan, moga-moga y semoga («ojalá / esperemos que»), syukur («afortunadamente / gracias a Dios») e Insya Allah («si Dios quiere»). La lista describe la postura del hablante hacia el contenido de la oración.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "¿Qué grupo expresa esperanza según §4.106?",
                                                "options": [
                                                    "Mudah-mudahan, moga-moga, semoga",
                                                    "Akibatnya, walhasil, jadi",
                                                    "Sebelumnya, sesudah itu, lantas"
                                                ],
                                                "answer": 0,
                                                "explanation": "Las tres formas se enumeran como expresiones de esperanza.",
                                                "id": "b2u40_l2_e1"
                                            },
                                            {
                                                "type": "translate_es_id",
                                                "prompt": "Traduce el ejemplo documentado con Insya Allah.",
                                                "answer": "Insya Allah, mereka selamat dalam perjalanan.",
                                                "answerLanguage": "id",
                                                "direction": "es→id",
                                                "explanation": "Ejemplo documentado en §4.106.",
                                                "id": "b2u40_l2_e2"
                                            },
                                            {
                                                "type": "write",
                                                "prompt": "Explica en español la función de mudah-mudahan, moga-moga y semoga según la lista de §4.106.",
                                                "answerLanguage": "es",
                                                "hint": "Indica qué actitud del hablante expresan, sin inventar una frase indonesia.",
                                                "modelAnswer": "Expresan esperanza o deseo de que se cumpla el contenido de la oración.",
                                                "id": "b2u40_l2_e3"
                                            }
                                        ]
                                    },
                                    {
                                        "title": "3. Recomendación y obligación",
                                        "objective": "Distingue valoración normativa de un hecho objetivo.",
                                        "grammar": "§4.106 incluye sebaiknya («lo mejor sería»), seharusnya y semestinya («debería / tendría que»). Estos adjuntos expresan la valoración o postura del hablante ante la situación; no son simplemente conectores de consecuencia.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "¿Qué expresa seharusnya en «Saya seharusnya berangkat tanggal dua.»?",
                                                "options": [
                                                    "Una valoración de obligación o lo que debería ocurrir",
                                                    "Una ejemplificación",
                                                    "Una consecuencia física"
                                                ],
                                                "answer": 0,
                                                "explanation": "Seharusnya expresa una expectativa u obligación desde la postura del hablante.",
                                                "id": "b2u40_l3_e1"
                                            },
                                            {
                                                "type": "translate_es_id",
                                                "prompt": "Traduce el ejemplo documentado con seharusnya.",
                                                "answer": "Saya seharusnya berangkat tanggal dua.",
                                                "answerLanguage": "id",
                                                "direction": "es→id",
                                                "explanation": "Ejemplo documentado en §4.106.",
                                                "id": "b2u40_l3_e2"
                                            },
                                            {
                                                "type": "order",
                                                "prompt": "Ordena el ejemplo con seharusnya.",
                                                "words": [
                                                    "Saya",
                                                    "seharusnya",
                                                    "berangkat",
                                                    "tanggal",
                                                    "dua."
                                                ],
                                                "correctOrder": [
                                                    "Saya",
                                                    "seharusnya",
                                                    "berangkat",
                                                    "tanggal",
                                                    "dua."
                                                ],
                                                "explanation": "La forma seharusnya aparece dentro del enunciado.",
                                                "id": "b2u40_l3_e3"
                                            }
                                        ]
                                    },
                                    {
                                        "title": "4. Valoración y juicio",
                                        "objective": "Reconoce adjuntos que presentan una reacción como comprensible o justificada.",
                                        "grammar": "§4.106 incluye pantas y patut («es comprensible / es justo / es apropiado») para comentar la situación. También enumera malang como valoración desfavorable. No confundas estos adjuntos con el contenido proposicional: añaden la evaluación del hablante.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "¿Qué postura expresa pantas en «Para veteran pantas berang.»?",
                                                "options": [
                                                    "La reacción de los veteranos se presenta como comprensible",
                                                    "El hablante introduce una secuencia temporal",
                                                    "Se presenta un ejemplo de una categoría"
                                                ],
                                                "answer": 0,
                                                "explanation": "Pantas expresa que la reacción resulta comprensible o justificada.",
                                                "id": "b2u40_l4_e1"
                                            },
                                            {
                                                "type": "translate_es_id",
                                                "prompt": "Traduce el ejemplo documentado con pantas.",
                                                "answer": "Para veteran pantas berang.",
                                                "answerLanguage": "id",
                                                "direction": "es→id",
                                                "explanation": "Ejemplo documentado en §4.106.",
                                                "id": "b2u40_l4_e2"
                                            },
                                            {
                                                "type": "order",
                                                "prompt": "Ordena el ejemplo documentado con pantas.",
                                                "words": [
                                                    "Para",
                                                    "veteran",
                                                    "pantas",
                                                    "berang."
                                                ],
                                                "correctOrder": [
                                                    "Para",
                                                    "veteran",
                                                    "pantas",
                                                    "berang."
                                                ],
                                                "explanation": "La forma pantas expresa la evaluación del hablante.",
                                                "id": "b2u40_l4_e3"
                                            }
                                        ]
                                    },
                                    {
                                        "title": "5. Intensificación con -lah y repaso",
                                        "objective": "Reconoce el refuerzo de algunos adjuntos mediante -lah.",
                                        "grammar": "La fuente señala que algunos adjuntos de sentimiento u opinión reciben más énfasis con -lah. Los ejemplos incluyen Syukurlah y Untunglah. Compara su función con untung sin -lah, sin afirmar que el sufijo cambie por sí solo la categoría del adjunto.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [],
                                        "exercises": [
                                            {
                                                "type": "mc",
                                                "prompt": "¿Qué observa la fuente sobre Syukurlah y Untunglah?",
                                                "options": [
                                                    "-lah puede dar más énfasis a algunos adjuntos",
                                                    "-lah convierte el adjunto en un conector temporal",
                                                    "-lah elimina la valoración del hablante"
                                                ],
                                                "answer": 0,
                                                "explanation": "§4.106 señala que algunos adjuntos se enfatizan añadiendo -lah.",
                                                "id": "b2u40_l5_e1"
                                            },
                                            {
                                                "type": "translate_es_id",
                                                "prompt": "Traduce el ejemplo documentado con Syukurlah.",
                                                "answer": "Syukurlah, orang tua saya begitu luas pandangannya.",
                                                "answerLanguage": "id",
                                                "direction": "es→id",
                                                "explanation": "Ejemplo documentado en §4.106.",
                                                "id": "b2u40_l5_e2"
                                            },
                                            {
                                                "type": "write",
                                                "prompt": "Reconstruye de memoria el ejemplo documentado con Untunglah.",
                                                "answerLanguage": "id",
                                                "hint": "Recupera la oración completa de la fuente.",
                                                "modelAnswer": "Untunglah, kini ada kebijakan baru!",
                                                "explanation": "La producción guiada reutiliza el ejemplo de §4.106.",
                                                "id": "b2u40_l5_e3"
                                            },
                                            {
                                                "type": "write",
                                                "prompt": "Explica en español qué diferencia hay entre el contenido de la oración y el adjunto de opinión.",
                                                "answerLanguage": "es",
                                                "hint": "Separa lo que sucede de la reacción que expresa el hablante.",
                                                "modelAnswer": "La oración comunica un hecho o una situación; el adjunto expresa cómo la valora o siente el hablante, por ejemplo con alivio, pesar, esperanza o juicio.",
                                                "id": "b2u40_l5_e4"
                                            }
                                        ]
                                    }
                                ]
                            },
{
                            "id": "b2_u41",
                            "title": "Unidad 41: adjuntos de probabilidad y veracidad",
                            "subtitle": "Probabilidad, apariencia y grado de certeza",
                            "description": "Distingue cómo el hablante presenta algo como aparente, posible, cierto o conocido por experiencia.",
                            "goal": "Distingue cómo el hablante presenta algo como aparente, posible, cierto o conocido por experiencia.",
                            "vocab": [],
                            "exercises": [],
                            "lessons": [
                                {
                                    "title": "1. Apariencia y conclusión",
                                    "objective": "Apariencia y conclusión: Distingue cómo el hablante presenta algo como aparente, posible, cierto o conocido por experiencia.",
                                    "grammar": "Sneddon et al. (2010), §4.107. Distingue cómo el hablante presenta algo como aparente, posible, cierto o conocido por experiencia. La unidad reutiliza únicamente ejemplos documentados; la explicación y el análisis se realizan en español.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "En «Desas-desus itu ternyata tidak benar.», ¿qué función cumple el elemento estudiado?",
                                            "options": [
                                                "ternyata presenta algo que se descubre o comprueba.",
                                                "Introduce una causa dentro de la misma cláusula",
                                                "Marca necesariamente el tiempo pasado"
                                            ],
                                            "answer": 0,
                                            "explanation": "ternyata presenta algo que se descubre o comprueba.",
                                            "id": "b2u41_l1_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce el ejemplo documentado: «Al parecer, él no quiere relacionarse con nosotros.»",
                                            "answer": "Rupanya dia tidak mau bergaul dengan kita.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo fuente de §4.107.",
                                            "id": "b2u41_l1_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena las palabras para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "Tampaknya",
                                                "ceritanya",
                                                "benar."
                                            ],
                                            "correctOrder": [
                                                "Tampaknya",
                                                "ceritanya",
                                                "benar."
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo fuente de §4.107.",
                                            "id": "b2u41_l1_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "2. Posibilidad y certeza",
                                    "objective": "Posibilidad y certeza: Distingue cómo el hablante presenta algo como aparente, posible, cierto o conocido por experiencia.",
                                    "grammar": "Sneddon et al. (2010), §4.107. Distingue cómo el hablante presenta algo como aparente, posible, cierto o conocido por experiencia. La unidad reutiliza únicamente ejemplos documentados; la explicación y el análisis se realizan en español.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "En «Tampaknya ceritanya benar.», ¿qué función cumple el elemento estudiado?",
                                            "options": [
                                                "tampaknya expresa apariencia.",
                                                "Introduce una causa dentro de la misma cláusula",
                                                "Marca necesariamente el tiempo pasado"
                                            ],
                                            "answer": 0,
                                            "explanation": "tampaknya expresa apariencia.",
                                            "id": "b2u41_l2_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce el ejemplo documentado: «Sin duda, es una persona extraordinaria.»",
                                            "answer": "Dia pasti orang luar biasa.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo fuente de §4.107.",
                                            "id": "b2u41_l2_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena las palabras para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "Memang",
                                                "dia",
                                                "pandai."
                                            ],
                                            "correctOrder": [
                                                "Memang",
                                                "dia",
                                                "pandai."
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo fuente de §4.107.",
                                            "id": "b2u41_l2_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "3. Evidencia y conocimiento limitado",
                                    "objective": "Evidencia y conocimiento limitado: Distingue cómo el hablante presenta algo como aparente, posible, cierto o conocido por experiencia.",
                                    "grammar": "Sneddon et al. (2010), §4.107. Distingue cómo el hablante presenta algo como aparente, posible, cierto o conocido por experiencia. La unidad reutiliza únicamente ejemplos documentados; la explicación y el análisis se realizan en español.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "En «Memang dia pandai.», ¿qué función cumple el elemento estudiado?",
                                            "options": [
                                                "memang refuerza una afirmación como algo reconocido.",
                                                "Introduce una causa dentro de la misma cláusula",
                                                "Marca necesariamente el tiempo pasado"
                                            ],
                                            "answer": 0,
                                            "explanation": "memang refuerza una afirmación como algo reconocido.",
                                            "id": "b2u41_l3_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce el ejemplo documentado: «Hasta donde yo sé, es una persona honesta.»",
                                            "answer": "Setahu saya, dia orang yang jujur.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo fuente de §4.107.",
                                            "id": "b2u41_l3_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena las palabras para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "Desas-desus",
                                                "itu",
                                                "ternyata",
                                                "tidak",
                                                "benar."
                                            ],
                                            "correctOrder": [
                                                "Desas-desus",
                                                "itu",
                                                "ternyata",
                                                "tidak",
                                                "benar."
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo fuente de §4.107.",
                                            "id": "b2u41_l3_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "4. Afirmación y franqueza",
                                    "objective": "Afirmación y franqueza: Distingue cómo el hablante presenta algo como aparente, posible, cierto o conocido por experiencia.",
                                    "grammar": "Sneddon et al. (2010), §4.107. Distingue cómo el hablante presenta algo como aparente, posible, cierto o conocido por experiencia. La unidad reutiliza únicamente ejemplos documentados; la explicación y el análisis se realizan en español.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "En «Desas-desus itu ternyata tidak benar.», ¿qué función cumple el elemento estudiado?",
                                            "options": [
                                                "ternyata presenta algo que se descubre o comprueba.",
                                                "Introduce una causa dentro de la misma cláusula",
                                                "Marca necesariamente el tiempo pasado"
                                            ],
                                            "answer": 0,
                                            "explanation": "ternyata presenta algo que se descubre o comprueba.",
                                            "id": "b2u41_l4_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce el ejemplo documentado: «Al parecer, él no quiere relacionarse con nosotros.»",
                                            "answer": "Rupanya dia tidak mau bergaul dengan kita.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo fuente de §4.107.",
                                            "id": "b2u41_l4_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena las palabras para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "Tampaknya",
                                                "ceritanya",
                                                "benar."
                                            ],
                                            "correctOrder": [
                                                "Tampaknya",
                                                "ceritanya",
                                                "benar."
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo fuente de §4.107.",
                                            "id": "b2u41_l4_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "5. Elegir el grado de compromiso",
                                    "objective": "Elegir el grado de compromiso: Distingue cómo el hablante presenta algo como aparente, posible, cierto o conocido por experiencia.",
                                    "grammar": "Sneddon et al. (2010), §4.107. Distingue cómo el hablante presenta algo como aparente, posible, cierto o conocido por experiencia. La unidad reutiliza únicamente ejemplos documentados; la explicación y el análisis se realizan en español.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "En «Tampaknya ceritanya benar.», ¿qué función cumple el elemento estudiado?",
                                            "options": [
                                                "tampaknya expresa apariencia.",
                                                "Introduce una causa dentro de la misma cláusula",
                                                "Marca necesariamente el tiempo pasado"
                                            ],
                                            "answer": 0,
                                            "explanation": "tampaknya expresa apariencia.",
                                            "id": "b2u41_l5_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce el ejemplo documentado: «Sin duda, es una persona extraordinaria.»",
                                            "answer": "Dia pasti orang luar biasa.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo fuente de §4.107.",
                                            "id": "b2u41_l5_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena las palabras para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "Memang",
                                                "dia",
                                                "pandai."
                                            ],
                                            "correctOrder": [
                                                "Memang",
                                                "dia",
                                                "pandai."
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo fuente de §4.107.",
                                            "id": "b2u41_l5_e3"
                                        },
                                        {
                                            "type": "write",
                                            "prompt": "Explica en español qué se omite o qué actitud se expresa en «Setahu saya, dia orang yang jujur.».",
                                            "answerLanguage": "es",
                                            "hint": "Describe el referente o la postura del hablante. No inventes otra oración indonesia.",
                                            "modelAnswer": "setahu saya limita la afirmación al conocimiento del hablante.",
                                            "explanation": "Análisis guiado del ejemplo documentado en §4.107.",
                                            "id": "b2u41_l5_e4"
                                        }
                                    ]
                                }
                            ]
                        },
{
                            "id": "b2_u42",
                            "title": "Unidad 42: adjuntos de reporte y atribución",
                            "subtitle": "Información atribuida y fuentes indirectas",
                            "description": "Separa lo que afirma el hablante de lo que se atribuye a otras personas o a un rumor.",
                            "goal": "Separa lo que afirma el hablante de lo que se atribuye a otras personas o a un rumor.",
                            "vocab": [],
                            "exercises": [],
                            "lessons": [
                                {
                                    "title": "1. Rumor y tradición: konon",
                                    "objective": "Rumor y tradición: konon: Separa lo que afirma el hablante de lo que se atribuye a otras personas o a un rumor.",
                                    "grammar": "Sneddon et al. (2010), §4.108. Separa lo que afirma el hablante de lo que se atribuye a otras personas o a un rumor. La unidad reutiliza únicamente ejemplos documentados; la explicación y el análisis se realizan en español.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "En «Konon dahulu kala datanglah seorang musyafir ke daerah ini di musim kemarau.», ¿qué función cumple el elemento estudiado?",
                                            "options": [
                                                "konon introduce información transmitida o referida.",
                                                "Introduce una causa dentro de la misma cláusula",
                                                "Marca necesariamente el tiempo pasado"
                                            ],
                                            "answer": 0,
                                            "explanation": "konon introduce información transmitida o referida.",
                                            "id": "b2u42_l1_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce el ejemplo documentado: «Según la señora Kusno, esa muchacha era su sobrina.»",
                                            "answer": "Kata Bu Kusno, gadis itu ialah kemenakannya.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo fuente de §4.108.",
                                            "id": "b2u42_l1_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena las palabras para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "Di",
                                                "mata",
                                                "mayoritas",
                                                "umat",
                                                "Islam,",
                                                "para",
                                                "orientalis",
                                                "itu",
                                                "adalah",
                                                "musuh",
                                                "agama."
                                            ],
                                            "correctOrder": [
                                                "Di",
                                                "mata",
                                                "mayoritas",
                                                "umat",
                                                "Islam,",
                                                "para",
                                                "orientalis",
                                                "itu",
                                                "adalah",
                                                "musuh",
                                                "agama."
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo fuente de §4.108.",
                                            "id": "b2u42_l1_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "2. Lo que se dice: katanya y kata orang",
                                    "objective": "Lo que se dice: katanya y kata orang: Separa lo que afirma el hablante de lo que se atribuye a otras personas o a un rumor.",
                                    "grammar": "Sneddon et al. (2010), §4.108. Separa lo que afirma el hablante de lo que se atribuye a otras personas o a un rumor. La unidad reutiliza únicamente ejemplos documentados; la explicación y el análisis se realizan en español.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "En «Di mata mayoritas umat Islam, para orientalis itu adalah musuh agama.», ¿qué función cumple el elemento estudiado?",
                                            "options": [
                                                "di mata presenta una valoración atribuida a un grupo.",
                                                "Introduce una causa dentro de la misma cláusula",
                                                "Marca necesariamente el tiempo pasado"
                                            ],
                                            "answer": 0,
                                            "explanation": "di mata presenta una valoración atribuida a un grupo.",
                                            "id": "b2u42_l2_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce el ejemplo documentado: «Se dice que hace mucho tiempo llegó un viajero a esta región durante la estación seca.»",
                                            "answer": "Konon dahulu kala datanglah seorang musyafir ke daerah ini di musim kemarau.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo fuente de §4.108.",
                                            "id": "b2u42_l2_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena las palabras para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "Kata",
                                                "Bu",
                                                "Kusno,",
                                                "gadis",
                                                "itu",
                                                "ialah",
                                                "kemenakannya."
                                            ],
                                            "correctOrder": [
                                                "Kata",
                                                "Bu",
                                                "Kusno,",
                                                "gadis",
                                                "itu",
                                                "ialah",
                                                "kemenakannya."
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo fuente de §4.108.",
                                            "id": "b2u42_l2_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "3. Atribuir una afirmación a alguien",
                                    "objective": "Atribuir una afirmación a alguien: Separa lo que afirma el hablante de lo que se atribuye a otras personas o a un rumor.",
                                    "grammar": "Sneddon et al. (2010), §4.108. Separa lo que afirma el hablante de lo que se atribuye a otras personas o a un rumor. La unidad reutiliza únicamente ejemplos documentados; la explicación y el análisis se realizan en español.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "En «Kata Bu Kusno, gadis itu ialah kemenakannya.», ¿qué función cumple el elemento estudiado?",
                                            "options": [
                                                "kata + nombre atribuye la información a una persona.",
                                                "Introduce una causa dentro de la misma cláusula",
                                                "Marca necesariamente el tiempo pasado"
                                            ],
                                            "answer": 0,
                                            "explanation": "kata + nombre atribuye la información a una persona.",
                                            "id": "b2u42_l3_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce el ejemplo documentado: «A los ojos de la mayoría de los musulmanes, esos orientalistas son enemigos de la religión.»",
                                            "answer": "Di mata mayoritas umat Islam, para orientalis itu adalah musuh agama.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo fuente de §4.108.",
                                            "id": "b2u42_l3_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena las palabras para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "Konon",
                                                "dahulu",
                                                "kala",
                                                "datanglah",
                                                "seorang",
                                                "musyafir",
                                                "ke",
                                                "daerah",
                                                "ini",
                                                "di",
                                                "musim",
                                                "kemarau."
                                            ],
                                            "correctOrder": [
                                                "Konon",
                                                "dahulu",
                                                "kala",
                                                "datanglah",
                                                "seorang",
                                                "musyafir",
                                                "ke",
                                                "daerah",
                                                "ini",
                                                "di",
                                                "musim",
                                                "kemarau."
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo fuente de §4.108.",
                                            "id": "b2u42_l3_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "4. Según una fuente: menurut",
                                    "objective": "Según una fuente: menurut: Separa lo que afirma el hablante de lo que se atribuye a otras personas o a un rumor.",
                                    "grammar": "Sneddon et al. (2010), §4.108. Separa lo que afirma el hablante de lo que se atribuye a otras personas o a un rumor. La unidad reutiliza únicamente ejemplos documentados; la explicación y el análisis se realizan en español.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "En «Konon dahulu kala datanglah seorang musyafir ke daerah ini di musim kemarau.», ¿qué función cumple el elemento estudiado?",
                                            "options": [
                                                "konon introduce información transmitida o referida.",
                                                "Introduce una causa dentro de la misma cláusula",
                                                "Marca necesariamente el tiempo pasado"
                                            ],
                                            "answer": 0,
                                            "explanation": "konon introduce información transmitida o referida.",
                                            "id": "b2u42_l4_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce el ejemplo documentado: «Según la señora Kusno, esa muchacha era su sobrina.»",
                                            "answer": "Kata Bu Kusno, gadis itu ialah kemenakannya.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo fuente de §4.108.",
                                            "id": "b2u42_l4_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena las palabras para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "Di",
                                                "mata",
                                                "mayoritas",
                                                "umat",
                                                "Islam,",
                                                "para",
                                                "orientalis",
                                                "itu",
                                                "adalah",
                                                "musuh",
                                                "agama."
                                            ],
                                            "correctOrder": [
                                                "Di",
                                                "mata",
                                                "mayoritas",
                                                "umat",
                                                "Islam,",
                                                "para",
                                                "orientalis",
                                                "itu",
                                                "adalah",
                                                "musuh",
                                                "agama."
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo fuente de §4.108.",
                                            "id": "b2u42_l4_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "5. Distinguir atribución y cita directa",
                                    "objective": "Distinguir atribución y cita directa: Separa lo que afirma el hablante de lo que se atribuye a otras personas o a un rumor.",
                                    "grammar": "Sneddon et al. (2010), §4.108. Separa lo que afirma el hablante de lo que se atribuye a otras personas o a un rumor. La unidad reutiliza únicamente ejemplos documentados; la explicación y el análisis se realizan en español.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "En «Di mata mayoritas umat Islam, para orientalis itu adalah musuh agama.», ¿qué función cumple el elemento estudiado?",
                                            "options": [
                                                "di mata presenta una valoración atribuida a un grupo.",
                                                "Introduce una causa dentro de la misma cláusula",
                                                "Marca necesariamente el tiempo pasado"
                                            ],
                                            "answer": 0,
                                            "explanation": "di mata presenta una valoración atribuida a un grupo.",
                                            "id": "b2u42_l5_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce el ejemplo documentado: «Se dice que hace mucho tiempo llegó un viajero a esta región durante la estación seca.»",
                                            "answer": "Konon dahulu kala datanglah seorang musyafir ke daerah ini di musim kemarau.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo fuente de §4.108.",
                                            "id": "b2u42_l5_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena las palabras para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "Kata",
                                                "Bu",
                                                "Kusno,",
                                                "gadis",
                                                "itu",
                                                "ialah",
                                                "kemenakannya."
                                            ],
                                            "correctOrder": [
                                                "Kata",
                                                "Bu",
                                                "Kusno,",
                                                "gadis",
                                                "itu",
                                                "ialah",
                                                "kemenakannya."
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo fuente de §4.108.",
                                            "id": "b2u42_l5_e3"
                                        },
                                        {
                                            "type": "write",
                                            "prompt": "Explica en español qué se omite o qué actitud se expresa en «Di mata mayoritas umat Islam, para orientalis itu adalah musuh agama.».",
                                            "answerLanguage": "es",
                                            "hint": "Describe el referente o la postura del hablante. No inventes otra oración indonesia.",
                                            "modelAnswer": "di mata presenta una valoración atribuida a un grupo.",
                                            "explanation": "Análisis guiado del ejemplo documentado en §4.108.",
                                            "id": "b2u42_l5_e4"
                                        }
                                    ]
                                }
                            ]
                        }
];
units.forEach((unit,index)=>{ unit.unitNumber=40+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2=root.GUARDI_CURRICULUM_BLOCKS.id.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2['40-42']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
