(function(root){
'use strict';
const units = [
{
                            "id": "b2_u49",
                            "title": "Unidad 49: elipsis en respuestas",
                            "subtitle": "Respuestas breves y contenido compartido",
                            "description": "Interpreta respuestas que omiten palabras ya presentes en la pregunta o recuperables de la conversación, sin confundir brevedad con falta de información.",
                            "goal": "Interpreta respuestas que omiten palabras ya presentes en la pregunta o recuperables de la conversación, sin confundir brevedad con falta de información.",
                            "vocab": [],
                            "exercises": [],
                            "lessons": [
                                {
                                    "title": "1. Respuestas con nombre, precio y tiempo",
                                    "objective": "Respuestas con nombre, precio y tiempo: Interpreta respuestas que omiten palabras ya presentes en la pregunta o recuperables de la conversación, sin confundir brevedad con falta de información.",
                                    "grammar": "Sneddon et al. (2010), §4.118. Interpreta respuestas que omiten palabras ya presentes en la pregunta o recuperables de la conversación, sin confundir brevedad con falta de información. La unidad reutiliza ejemplos documentados; las explicaciones se realizan en español.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "En «Siapa nama saudara? Jim.», ¿qué se omite o se recupera por el contexto?",
                                            "options": [
                                                "se omite la estructura completa de la pregunta y se da solo el nombre",
                                                "Un elemento nuevo que no aparece en el contexto",
                                                "El significado de toda la oración"
                                            ],
                                            "answer": 0,
                                            "explanation": "La respuesta aporta el nombre y no repite una cláusula completa como nama saya Jim.",
                                            "id": "b2u49_l1_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce el ejemplo documentado: «¿Cuánto cuesta? Tres mil.»",
                                            "answer": "Berapa harganya? Tiga ribu.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo fuente de §4.118.",
                                            "id": "b2u49_l1_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena las palabras para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "Kapan",
                                                "saudara",
                                                "berangkat?",
                                                "Besok",
                                                "pagi."
                                            ],
                                            "correctOrder": [
                                                "Kapan",
                                                "saudara",
                                                "berangkat?",
                                                "Besok",
                                                "pagi."
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo fuente de §4.118.",
                                            "id": "b2u49_l1_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "2. Responder con solo la palabra interrogativa",
                                    "objective": "Responder con solo la palabra interrogativa: Interpreta respuestas que omiten palabras ya presentes en la pregunta o recuperables de la conversación, sin confundir brevedad con falta de información.",
                                    "grammar": "Sneddon et al. (2010), §4.118. Interpreta respuestas que omiten palabras ya presentes en la pregunta o recuperables de la conversación, sin confundir brevedad con falta de información. La unidad reutiliza ejemplos documentados; las explicaciones se realizan en español.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "En «Kapan saudara berangkat? Besok pagi.», ¿qué se omite o se recupera por el contexto?",
                                            "options": [
                                                "se omite la cláusula de salida y permanece la expresión temporal",
                                                "Un elemento nuevo que no aparece en el contexto",
                                                "El significado de toda la oración"
                                            ],
                                            "answer": 0,
                                            "explanation": "La respuesta conserva el adjunto temporal solicitado y omite la cláusula verbal repetida.",
                                            "id": "b2u49_l2_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce el ejemplo documentado: «Hay alguien que lo busca. ¿Quién?»",
                                            "answer": "Ada orang cari anda. Siapa?",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo fuente de §4.118.",
                                            "id": "b2u49_l2_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena las palabras para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "Saya",
                                                "sudah",
                                                "ke",
                                                "sana.",
                                                "Saya",
                                                "juga."
                                            ],
                                            "correctOrder": [
                                                "Saya",
                                                "sudah",
                                                "ke",
                                                "sana.",
                                                "Saya",
                                                "juga."
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo fuente de §4.118.",
                                            "id": "b2u49_l2_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "3. Acuerdo y adición: saya juga",
                                    "objective": "Acuerdo y adición: saya juga: Interpreta respuestas que omiten palabras ya presentes en la pregunta o recuperables de la conversación, sin confundir brevedad con falta de información.",
                                    "grammar": "Sneddon et al. (2010), §4.118. Interpreta respuestas que omiten palabras ya presentes en la pregunta o recuperables de la conversación, sin confundir brevedad con falta de información. La unidad reutiliza ejemplos documentados; las explicaciones se realizan en español.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "En «Saya sudah ke sana. Saya juga.», ¿qué se omite o se recupera por el contexto?",
                                            "options": [
                                                "se omite el predicado compartido y se expresa solo la coincidencia",
                                                "Un elemento nuevo que no aparece en el contexto",
                                                "El significado de toda la oración"
                                            ],
                                            "answer": 0,
                                            "explanation": "La respuesta de acuerdo omite el predicado ya expresado y conserva saya juga.",
                                            "id": "b2u49_l3_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce el ejemplo documentado: «¿Cómo se llama usted? Jim.»",
                                            "answer": "Siapa nama saudara? Jim.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo fuente de §4.118.",
                                            "id": "b2u49_l3_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena las palabras para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "Berapa",
                                                "harganya?",
                                                "Tiga",
                                                "ribu."
                                            ],
                                            "correctOrder": [
                                                "Berapa",
                                                "harganya?",
                                                "Tiga",
                                                "ribu."
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo fuente de §4.118.",
                                            "id": "b2u49_l3_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "4. Recuperar el contenido de la pregunta",
                                    "objective": "Recuperar el contenido de la pregunta: Interpreta respuestas que omiten palabras ya presentes en la pregunta o recuperables de la conversación, sin confundir brevedad con falta de información.",
                                    "grammar": "Sneddon et al. (2010), §4.118. Interpreta respuestas que omiten palabras ya presentes en la pregunta o recuperables de la conversación, sin confundir brevedad con falta de información. La unidad reutiliza ejemplos documentados; las explicaciones se realizan en español.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "En «Berapa harganya? Tiga ribu.», ¿qué se omite o se recupera por el contexto?",
                                            "options": [
                                                "se omite el resto de la cláusula y permanece la cantidad",
                                                "Un elemento nuevo que no aparece en el contexto",
                                                "El significado de toda la oración"
                                            ],
                                            "answer": 0,
                                            "explanation": "La respuesta conserva solo el precio solicitado; el resto se recupera de la pregunta.",
                                            "id": "b2u49_l4_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce el ejemplo documentado: «¿Cuándo sale usted? Mañana por la mañana.»",
                                            "answer": "Kapan saudara berangkat? Besok pagi.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo fuente de §4.118.",
                                            "id": "b2u49_l4_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena las palabras para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "Ada",
                                                "orang",
                                                "cari",
                                                "anda.",
                                                "Siapa?"
                                            ],
                                            "correctOrder": [
                                                "Ada",
                                                "orang",
                                                "cari",
                                                "anda.",
                                                "Siapa?"
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo fuente de §4.118.",
                                            "id": "b2u49_l4_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "5. Elegir una respuesta suficiente",
                                    "objective": "Elegir una respuesta suficiente: Interpreta respuestas que omiten palabras ya presentes en la pregunta o recuperables de la conversación, sin confundir brevedad con falta de información.",
                                    "grammar": "Sneddon et al. (2010), §4.118. Interpreta respuestas que omiten palabras ya presentes en la pregunta o recuperables de la conversación, sin confundir brevedad con falta de información. La unidad reutiliza ejemplos documentados; las explicaciones se realizan en español.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "En «Ada orang cari anda. Siapa?», ¿qué se omite o se recupera por el contexto?",
                                            "options": [
                                                "se omite la pregunta completa y queda la palabra interrogativa siapa",
                                                "Un elemento nuevo que no aparece en el contexto",
                                                "El significado de toda la oración"
                                            ],
                                            "answer": 0,
                                            "explanation": "La pregunta de seguimiento puede consistir solo en la palabra interrogativa porque el referente buscado ya está activo.",
                                            "id": "b2u49_l5_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce el ejemplo documentado: «Yo ya he estado allí. Yo también.»",
                                            "answer": "Saya sudah ke sana. Saya juga.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo fuente de §4.118.",
                                            "id": "b2u49_l5_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena las palabras para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "Siapa",
                                                "nama",
                                                "saudara?",
                                                "Jim."
                                            ],
                                            "correctOrder": [
                                                "Siapa",
                                                "nama",
                                                "saudara?",
                                                "Jim."
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo fuente de §4.118.",
                                            "id": "b2u49_l5_e3"
                                        },
                                        {
                                            "type": "write",
                                            "prompt": "Explica en español qué elemento se omite en «Berapa harganya? Tiga ribu.».",
                                            "answerLanguage": "es",
                                            "hint": "Identifica el elemento omitido y explica qué parte del contexto permite recuperarlo. No inventes otra oración indonesia.",
                                            "modelAnswer": "La respuesta conserva solo el precio solicitado; el resto se recupera de la pregunta.",
                                            "explanation": "Análisis guiado del ejemplo documentado en §4.118.",
                                            "id": "b2u49_l5_e4"
                                        }
                                    ]
                                }
                            ]
                        },
{
                            "id": "b2_u50",
                            "title": "Unidad 50: integración de la elipsis",
                            "subtitle": "Interpretar omisiones en contexto",
                            "description": "Integra la recuperación de sujetos, nombres no humanos, verbos, posesivos y respuestas breves, identificando qué se omite y qué antecedente permite reconstruirlo.",
                            "goal": "Integra la recuperación de sujetos, nombres no humanos, verbos, posesivos y respuestas breves, identificando qué se omite y qué antecedente permite reconstruirlo.",
                            "vocab": [],
                            "exercises": [],
                            "lessons": [
                                {
                                    "title": "1. Sujeto y referente recuperables",
                                    "objective": "Sujeto y referente recuperables: Integra la recuperación de sujetos, nombres no humanos, verbos, posesivos y respuestas breves, identificando qué se omite y qué antecedente permite reconstruirlo.",
                                    "grammar": "Sneddon et al. (2010), §§4.112–4.118. Integra la recuperación de sujetos, nombres no humanos, verbos, posesivos y respuestas breves, identificando qué se omite y qué antecedente permite reconstruirlo. La unidad reutiliza ejemplos documentados; las explicaciones se realizan en español.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "En «Mereka sudah lama kawin, tetapi belum punya anak.», ¿qué se omite o se recupera por el contexto?",
                                            "options": [
                                                "se omite el sujeto repetido",
                                                "Un elemento nuevo que no aparece en el contexto",
                                                "El significado de toda la oración"
                                            ],
                                            "answer": 0,
                                            "explanation": "El sujeto de la segunda cláusula se recupera de la primera; el predicado conserva la información nueva.",
                                            "id": "b2u50_l1_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce el ejemplo documentado: «Yo ya he comido, pero ellos todavía no.»",
                                            "answer": "Saya sudah makan tapi mereka belum.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo fuente de §§4.112–4.118.",
                                            "id": "b2u50_l1_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena las palabras para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "Mereka",
                                                "sedang",
                                                "menggosok",
                                                "gigi."
                                            ],
                                            "correctOrder": [
                                                "Mereka",
                                                "sedang",
                                                "menggosok",
                                                "gigi."
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo fuente de §§4.112–4.118.",
                                            "id": "b2u50_l1_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "2. Acción o estado compartido",
                                    "objective": "Acción o estado compartido: Integra la recuperación de sujetos, nombres no humanos, verbos, posesivos y respuestas breves, identificando qué se omite y qué antecedente permite reconstruirlo.",
                                    "grammar": "Sneddon et al. (2010), §§4.112–4.118. Integra la recuperación de sujetos, nombres no humanos, verbos, posesivos y respuestas breves, identificando qué se omite y qué antecedente permite reconstruirlo. La unidad reutiliza ejemplos documentados; las explicaciones se realizan en español.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "En «Mereka sedang menggosok gigi.», ¿qué se omite o se recupera por el contexto?",
                                            "options": [
                                                "se omite el posesivo recuperable",
                                                "Un elemento nuevo que no aparece en el contexto",
                                                "El significado de toda la oración"
                                            ],
                                            "answer": 0,
                                            "explanation": "El posesivo de gigi se omite porque el poseedor está claro por mereka.",
                                            "id": "b2u50_l2_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce el ejemplo documentado: «Tanto si se aprueba su idea como si no, él seguirá proponiéndola.»",
                                            "answer": "Entah gagasannya disetujui entah tidak, dia tetap akan mengusulkan gagasannya.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo fuente de §§4.112–4.118.",
                                            "id": "b2u50_l2_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena las palabras para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "Saya",
                                                "sudah",
                                                "ke",
                                                "sana.",
                                                "Saya",
                                                "juga."
                                            ],
                                            "correctOrder": [
                                                "Saya",
                                                "sudah",
                                                "ke",
                                                "sana.",
                                                "Saya",
                                                "juga."
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo fuente de §§4.112–4.118.",
                                            "id": "b2u50_l2_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "3. Omisión múltiple y posesión",
                                    "objective": "Omisión múltiple y posesión: Integra la recuperación de sujetos, nombres no humanos, verbos, posesivos y respuestas breves, identificando qué se omite y qué antecedente permite reconstruirlo.",
                                    "grammar": "Sneddon et al. (2010), §§4.112–4.118. Integra la recuperación de sujetos, nombres no humanos, verbos, posesivos y respuestas breves, identificando qué se omite y qué antecedente permite reconstruirlo. La unidad reutiliza ejemplos documentados; las explicaciones se realizan en español.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "En «Saya sudah ke sana. Saya juga.», ¿qué se omite o se recupera por el contexto?",
                                            "options": [
                                                "se omite el predicado ya mencionado",
                                                "Un elemento nuevo que no aparece en el contexto",
                                                "El significado de toda la oración"
                                            ],
                                            "answer": 0,
                                            "explanation": "La respuesta breve omite el predicado compartido y expresa acuerdo.",
                                            "id": "b2u50_l3_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce el ejemplo documentado: «Llevan mucho tiempo casados, pero todavía no tienen hijos.»",
                                            "answer": "Mereka sudah lama kawin, tetapi belum punya anak.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo fuente de §§4.112–4.118.",
                                            "id": "b2u50_l3_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena las palabras para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "Saya",
                                                "sudah",
                                                "makan",
                                                "tapi",
                                                "mereka",
                                                "belum."
                                            ],
                                            "correctOrder": [
                                                "Saya",
                                                "sudah",
                                                "makan",
                                                "tapi",
                                                "mereka",
                                                "belum."
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo fuente de §§4.112–4.118.",
                                            "id": "b2u50_l3_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "4. Respuestas elípticas en diálogo",
                                    "objective": "Respuestas elípticas en diálogo: Integra la recuperación de sujetos, nombres no humanos, verbos, posesivos y respuestas breves, identificando qué se omite y qué antecedente permite reconstruirlo.",
                                    "grammar": "Sneddon et al. (2010), §§4.112–4.118. Integra la recuperación de sujetos, nombres no humanos, verbos, posesivos y respuestas breves, identificando qué se omite y qué antecedente permite reconstruirlo. La unidad reutiliza ejemplos documentados; las explicaciones se realizan en español.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "En «Saya sudah makan tapi mereka belum.», ¿qué se omite o se recupera por el contexto?",
                                            "options": [
                                                "se omite el verbo ya mencionado",
                                                "Un elemento nuevo que no aparece en el contexto",
                                                "El significado de toda la oración"
                                            ],
                                            "answer": 0,
                                            "explanation": "Se omite makan después de belum; el verbo se recupera de la primera cláusula.",
                                            "id": "b2u50_l4_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce el ejemplo documentado: «Ellos se están cepillando los dientes.»",
                                            "answer": "Mereka sedang menggosok gigi.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo fuente de §§4.112–4.118.",
                                            "id": "b2u50_l4_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena las palabras para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "Entah",
                                                "gagasannya",
                                                "disetujui",
                                                "entah",
                                                "tidak,",
                                                "dia",
                                                "tetap",
                                                "akan",
                                                "mengusulkan",
                                                "gagasannya."
                                            ],
                                            "correctOrder": [
                                                "Entah",
                                                "gagasannya",
                                                "disetujui",
                                                "entah",
                                                "tidak,",
                                                "dia",
                                                "tetap",
                                                "akan",
                                                "mengusulkan",
                                                "gagasannya."
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo fuente de §§4.112–4.118.",
                                            "id": "b2u50_l4_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "5. Análisis integrado de una secuencia",
                                    "objective": "Análisis integrado de una secuencia: Integra la recuperación de sujetos, nombres no humanos, verbos, posesivos y respuestas breves, identificando qué se omite y qué antecedente permite reconstruirlo.",
                                    "grammar": "Sneddon et al. (2010), §§4.112–4.118. Integra la recuperación de sujetos, nombres no humanos, verbos, posesivos y respuestas breves, identificando qué se omite y qué antecedente permite reconstruirlo. La unidad reutiliza ejemplos documentados; las explicaciones se realizan en español.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "En «Entah gagasannya disetujui entah tidak, dia tetap akan mengusulkan gagasannya.», ¿qué se omite o se recupera por el contexto?",
                                            "options": [
                                                "se omiten varios componentes repetidos",
                                                "Un elemento nuevo que no aparece en el contexto",
                                                "El significado de toda la oración"
                                            ],
                                            "answer": 0,
                                            "explanation": "Se omiten un sujeto y un predicado repetidos en la segunda alternativa.",
                                            "id": "b2u50_l5_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce el ejemplo documentado: «Yo ya he estado allí. Yo también.»",
                                            "answer": "Saya sudah ke sana. Saya juga.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo fuente de §§4.112–4.118.",
                                            "id": "b2u50_l5_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena las palabras para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "Mereka",
                                                "sudah",
                                                "lama",
                                                "kawin,",
                                                "tetapi",
                                                "belum",
                                                "punya",
                                                "anak."
                                            ],
                                            "correctOrder": [
                                                "Mereka",
                                                "sudah",
                                                "lama",
                                                "kawin,",
                                                "tetapi",
                                                "belum",
                                                "punya",
                                                "anak."
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo fuente de §§4.112–4.118.",
                                            "id": "b2u50_l5_e3"
                                        },
                                        {
                                            "type": "write",
                                            "prompt": "Explica en español qué elemento se omite en «Saya sudah makan tapi mereka belum.».",
                                            "answerLanguage": "es",
                                            "hint": "Identifica el elemento omitido y explica qué parte del contexto permite recuperarlo. No inventes otra oración indonesia.",
                                            "modelAnswer": "Se omite makan después de belum; el verbo se recupera de la primera cláusula.",
                                            "explanation": "Análisis guiado del ejemplo documentado en §§4.112–4.118.",
                                            "id": "b2u50_l5_e4"
                                        }
                                    ]
                                }
                            ]
                        },
{
                            "id": "b2_u51",
                            "title": "Unidad 51: Pronombres indefinidos y sustitutos pronominales",
                            "desc": "Distinguir formas de trato que sustituyen a un pronombre y referencias indefinidas a personas o cosas.",
                            "grammar": "Sneddon et al. (2010), §§2.67–2.69 y 2.83–2.92. Distinguir formas de trato que sustituyen a un pronombre y referencias indefinidas a personas o cosas.",
                            "vocab": [],
                            "exercises": [],
                            "lessons": [
                                {
                                    "title": "1. Sustitutos pronominales y trato",
                                    "objective": "Sustitutos pronominales y trato: Distinguir formas de trato que sustituyen a un pronombre y referencias indefinidas a personas o cosas.",
                                    "grammar": "Sneddon et al. (2010), §§2.67–2.69 y 2.83–2.92. Distinguir formas de trato que sustituyen a un pronombre y referencias indefinidas a personas o cosas. Se analizan ejemplos documentados y se explica su función en español, sin extrapolar una traducción fija.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "¿Qué función cumple Bapak?",
                                            "options": [
                                                "Forma de trato que puede sustituir una referencia pronominal.",
                                                "La oración introduce un tiempo pasado mediante flexión verbal.",
                                                "La forma no aporta ninguna relación gramatical."
                                            ],
                                            "answer": 0,
                                            "explanation": "Forma de trato que puede sustituir una referencia pronominal.",
                                            "id": "b2u51_l1_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce al indonesio: «¿El señor vive aquí?»",
                                            "answer": "Bapak tinggal di sini?",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo documentado en Sneddon et al. (2010), §§2.67–2.69 y 2.83–2.92.",
                                            "id": "b2u51_l1_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena los elementos para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "sini",
                                                "di",
                                                "tinggal",
                                                "Bapak"
                                            ],
                                            "correctOrder": [
                                                "Bapak",
                                                "tinggal",
                                                "di",
                                                "sini"
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo documentado en Sneddon et al. (2010), §§2.67–2.69 y 2.83–2.92.",
                                            "id": "b2u51_l1_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "2. seseorang y sesuatu",
                                    "objective": "seseorang y sesuatu: Distinguir formas de trato que sustituyen a un pronombre y referencias indefinidas a personas o cosas.",
                                    "grammar": "Sneddon et al. (2010), §§2.67–2.69 y 2.83–2.92. Distinguir formas de trato que sustituyen a un pronombre y referencias indefinidas a personas o cosas. Se analizan ejemplos documentados y se explica su función en español, sin extrapolar una traducción fija.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "¿Qué aporta Ibu?",
                                            "options": [
                                                "Funciona como forma de trato y referencia a la persona.",
                                                "La oración introduce un tiempo pasado mediante flexión verbal.",
                                                "La forma no aporta ninguna relación gramatical."
                                            ],
                                            "answer": 0,
                                            "explanation": "Funciona como forma de trato y referencia a la persona.",
                                            "id": "b2u51_l2_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce al indonesio: «La señora quiere ir al mercado.»",
                                            "answer": "Ibu mau ke pasar.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo documentado en Sneddon et al. (2010), §§2.67–2.69 y 2.83–2.92.",
                                            "id": "b2u51_l2_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena los elementos para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "pasar",
                                                "ke",
                                                "mau",
                                                "Ibu"
                                            ],
                                            "correctOrder": [
                                                "Ibu",
                                                "mau",
                                                "ke",
                                                "pasar"
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo documentado en Sneddon et al. (2010), §§2.67–2.69 y 2.83–2.92.",
                                            "id": "b2u51_l2_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "3. Referencias indefinidas en contexto",
                                    "objective": "Referencias indefinidas en contexto: Distinguir formas de trato que sustituyen a un pronombre y referencias indefinidas a personas o cosas.",
                                    "grammar": "Sneddon et al. (2010), §§2.67–2.69 y 2.83–2.92. Distinguir formas de trato que sustituyen a un pronombre y referencias indefinidas a personas o cosas. Se analizan ejemplos documentados y se explica su función en español, sin extrapolar una traducción fija.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "¿Qué referente expresa seseorang?",
                                            "options": [
                                                "Una persona no identificada específicamente.",
                                                "La oración introduce un tiempo pasado mediante flexión verbal.",
                                                "La forma no aporta ninguna relación gramatical."
                                            ],
                                            "answer": 0,
                                            "explanation": "Una persona no identificada específicamente.",
                                            "id": "b2u51_l3_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce al indonesio: «Voy a pedir a alguien que vaya a recogerlos.»",
                                            "answer": "Saya akan menyuruh seseorang menjemput mereka.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo documentado en Sneddon et al. (2010), §§2.67–2.69 y 2.83–2.92.",
                                            "id": "b2u51_l3_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena los elementos para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "mereka",
                                                "menjemput",
                                                "seseorang",
                                                "menyuruh",
                                                "akan",
                                                "Saya"
                                            ],
                                            "correctOrder": [
                                                "Saya",
                                                "akan",
                                                "menyuruh",
                                                "seseorang",
                                                "menjemput",
                                                "mereka"
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo documentado en Sneddon et al. (2010), §§2.67–2.69 y 2.83–2.92.",
                                            "id": "b2u51_l3_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "4. Identificar el referente de una forma de trato",
                                    "objective": "Identificar el referente de una forma de trato: Distinguir formas de trato que sustituyen a un pronombre y referencias indefinidas a personas o cosas.",
                                    "grammar": "Sneddon et al. (2010), §§2.67–2.69 y 2.83–2.92. Distinguir formas de trato que sustituyen a un pronombre y referencias indefinidas a personas o cosas. Se analizan ejemplos documentados y se explica su función en español, sin extrapolar una traducción fija.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "¿Qué referente expresa sesuatu?",
                                            "options": [
                                                "Una cosa no especificada.",
                                                "La oración introduce un tiempo pasado mediante flexión verbal.",
                                                "La forma no aporta ninguna relación gramatical."
                                            ],
                                            "answer": 0,
                                            "explanation": "Una cosa no especificada.",
                                            "id": "b2u51_l4_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce al indonesio: «Él/Ella come algo.»",
                                            "answer": "Dia makan sesuatu.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo documentado en Sneddon et al. (2010), §§2.67–2.69 y 2.83–2.92.",
                                            "id": "b2u51_l4_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena los elementos para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "sesuatu",
                                                "makan",
                                                "Dia"
                                            ],
                                            "correctOrder": [
                                                "Dia",
                                                "makan",
                                                "sesuatu"
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo documentado en Sneddon et al. (2010), §§2.67–2.69 y 2.83–2.92.",
                                            "id": "b2u51_l4_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "5. Integración de referencia personal e indefinida",
                                    "objective": "Integración de referencia personal e indefinida: Distinguir formas de trato que sustituyen a un pronombre y referencias indefinidas a personas o cosas.",
                                    "grammar": "Sneddon et al. (2010), §§2.67–2.69 y 2.83–2.92. Distinguir formas de trato que sustituyen a un pronombre y referencias indefinidas a personas o cosas. Se analizan ejemplos documentados y se explica su función en español, sin extrapolar una traducción fija.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "¿Por qué no identifica a una persona concreta?",
                                            "options": [
                                                "La referencia es indefinida; la identidad no se nombra.",
                                                "La oración introduce un tiempo pasado mediante flexión verbal.",
                                                "La forma no aporta ninguna relación gramatical."
                                            ],
                                            "answer": 0,
                                            "explanation": "La referencia es indefinida; la identidad no se nombra.",
                                            "id": "b2u51_l5_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce al indonesio: «Quienquiera que cause disturbios será sancionado.»",
                                            "answer": "Siapa pun yang berbuat onar akan ditindak.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo documentado en Sneddon et al. (2010), §§2.67–2.69 y 2.83–2.92.",
                                            "id": "b2u51_l5_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena los elementos para reconstruir el ejemplo documentado.",
                                            "words": [
                                                "ditindak",
                                                "akan",
                                                "onar",
                                                "berbuat",
                                                "yang",
                                                "pun",
                                                "Siapa"
                                            ],
                                            "correctOrder": [
                                                "Siapa",
                                                "pun",
                                                "yang",
                                                "berbuat",
                                                "onar",
                                                "akan",
                                                "ditindak"
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo documentado en Sneddon et al. (2010), §§2.67–2.69 y 2.83–2.92.",
                                            "id": "b2u51_l5_e3"
                                        },
                                        {
                                            "type": "write",
                                            "prompt": "Explica en español qué relación expresa la forma destacada en «Siapa pun yang berbuat onar akan ditindak.».",
                                            "answerLanguage": "es",
                                            "hint": "Identifica la forma y explica su función contextual. No inventes otra oración indonesia.",
                                            "modelAnswer": "La referencia es indefinida; la identidad no se nombra.",
                                            "explanation": "Análisis guiado del ejemplo documentado en Sneddon et al. (2010), §§2.67–2.69 y 2.83–2.92.",
                                            "id": "b2u51_l5_e4"
                                        }
                                    ]
                                }
                            ]
                        }
];
units.forEach((unit,index)=>{ unit.unitNumber=49+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2=root.GUARDI_CURRICULUM_BLOCKS.id.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2['49-51']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
