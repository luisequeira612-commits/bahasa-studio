(function(root){
'use strict';
const units = [
{
                            "id": "b2_u58",
                            "title": "Unidad 58: Alcance de negación, tiempo y modalidad",
                            "desc": "Interpretar el orden y el alcance de negadores, marcadores temporales y modales en el predicado, sin trasladar mecánicamente el orden del español.",
                            "grammar": "Sneddon et al. (2010), §§2.133–2.159. Interpretar el orden y el alcance de negadores, marcadores temporales y modales en el predicado, sin trasladar mecánicamente el orden del español.",
                            "vocab": [],
                            "exercises": [],
                            "lessons": [
                                {
                                    "title": "1. bukan y tidak según el predicado",
                                    "objective": "bukan y tidak según el predicado: Interpretar el orden y el alcance de negadores, marcadores temporales y modales en el predicado, sin trasladar mecánicamente el orden del español.",
                                    "grammar": "Sneddon et al. (2010), §§2.133–2.159. Interpretar el orden y el alcance de negadores, marcadores temporales y modales en el predicado, sin trasladar mecánicamente el orden del español. Las tareas de producción y análisis se responden en español cuando no hay un ejemplo fuente nuevo; no se inventan oraciones indonesias.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "¿Qué tipo de predicado niega bukan aquí?",
                                            "options": [
                                                "Un predicado nominal: guru.",
                                                "La oración introduce un tiempo pasado mediante flexión verbal.",
                                                "La forma no aporta ninguna relación gramatical."
                                            ],
                                            "answer": 0,
                                            "explanation": "Un predicado nominal: guru.",
                                            "id": "b2u58_l1_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce al indonesio: «Él/Ella no es profesor/a.»",
                                            "answer": "Dia bukan guru.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo documentado o reutilizado en Sneddon et al. (2010), §§2.133–2.159.",
                                            "id": "b2u58_l1_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena los elementos para reconstruir el ejemplo estudiado.",
                                            "words": [
                                                "guru",
                                                "bukan",
                                                "Dia"
                                            ],
                                            "correctOrder": [
                                                "Dia",
                                                "bukan",
                                                "guru"
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo de Sneddon et al. (2010), §§2.133–2.159.",
                                            "id": "b2u58_l1_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "2. sudah, sedang y masih",
                                    "objective": "sudah, sedang y masih: Interpretar el orden y el alcance de negadores, marcadores temporales y modales en el predicado, sin trasladar mecánicamente el orden del español.",
                                    "grammar": "Sneddon et al. (2010), §§2.133–2.159. Interpretar el orden y el alcance de negadores, marcadores temporales y modales en el predicado, sin trasladar mecánicamente el orden del español. Las tareas de producción y análisis se responden en español cuando no hay un ejemplo fuente nuevo; no se inventan oraciones indonesias.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "Compara «Ali sudah bangun.» y «Mereka sedang makan.»: ¿qué diferencia temporal expresan los marcadores?",
                                            "options": [
                                                "sudah presenta un resultado alcanzado; sedang una acción en curso.",
                                                "Ambos indican exclusivamente futuro.",
                                                "Ambos niegan la acción."
                                            ],
                                            "answer": 0,
                                            "explanation": "sudah presenta la acción como realizada; sedang la presenta en desarrollo.",
                                            "id": "b2u58_l2_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce al indonesio: «Ellos están comiendo.»",
                                            "answer": "Mereka sedang makan.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo documentado en §2.145.",
                                            "id": "b2u58_l2_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena los elementos para reconstruir el ejemplo estudiado.",
                                            "words": [
                                                "makan",
                                                "sedang",
                                                "Mereka"
                                            ],
                                            "correctOrder": [
                                                "Mereka",
                                                "sedang",
                                                "makan"
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo documentado en §2.145.",
                                            "id": "b2u58_l2_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "3. akan, baru y pernah",
                                    "objective": "akan, baru y pernah: Interpretar el orden y el alcance de negadores, marcadores temporales y modales en el predicado, sin trasladar mecánicamente el orden del español.",
                                    "grammar": "Sneddon et al. (2010), §§2.133–2.159. Interpretar el orden y el alcance de negadores, marcadores temporales y modales en el predicado, sin trasladar mecánicamente el orden del español. Las tareas de producción y análisis se responden en español cuando no hay un ejemplo fuente nuevo; no se inventan oraciones indonesias.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "En «Dia pernah belajar di Paris.», ¿qué lectura aporta pernah?",
                                            "options": [
                                                "La experiencia ocurrió alguna vez en el pasado.",
                                                "La acción está ocurriendo ahora mismo.",
                                                "La acción acaba de empezar."
                                            ],
                                            "answer": 0,
                                            "explanation": "pernah indica una experiencia o acción pasada, no reciente.",
                                            "id": "b2u58_l3_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce al indonesio: «Comeremos más tarde.»",
                                            "answer": "Kami akan makan nanti.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo documentado en §2.148.",
                                            "id": "b2u58_l3_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena los elementos para reconstruir el ejemplo estudiado.",
                                            "words": [
                                                "nanti",
                                                "makan",
                                                "akan",
                                                "Kami"
                                            ],
                                            "correctOrder": [
                                                "Kami",
                                                "akan",
                                                "makan",
                                                "nanti"
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo documentado en §2.148.",
                                            "id": "b2u58_l3_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "4. Modales: boleh, bisa y harus",
                                    "objective": "Modales: boleh, bisa y harus: Interpretar el orden y el alcance de negadores, marcadores temporales y modales en el predicado, sin trasladar mecánicamente el orden del español.",
                                    "grammar": "Sneddon et al. (2010), §§2.133–2.159. Interpretar el orden y el alcance de negadores, marcadores temporales y modales en el predicado, sin trasladar mecánicamente el orden del español. Las tareas de producción y análisis se responden en español cuando no hay un ejemplo fuente nuevo; no se inventan oraciones indonesias.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "En «Kamu boleh pergi tapi harus pulang sebelum jam lima.», ¿qué contraste expresan boleh y harus?",
                                            "options": [
                                                "Permiso para ir y obligación de volver antes de las cinco.",
                                                "Imposibilidad de ir y ausencia de obligación de volver.",
                                                "Dos acciones pasadas."
                                            ],
                                            "answer": 0,
                                            "explanation": "boleh expresa permiso; harus expresa obligación.",
                                            "id": "b2u58_l4_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce al indonesio: «Puedes ir, pero debes volver antes de las cinco.»",
                                            "answer": "Kamu boleh pergi tapi harus pulang sebelum jam lima.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo documentado en §2.153.",
                                            "id": "b2u58_l4_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena los elementos para reconstruir el ejemplo estudiado.",
                                            "words": [
                                                "lima",
                                                "jam",
                                                "sebelum",
                                                "pulang",
                                                "harus",
                                                "tapi",
                                                "pergi",
                                                "boleh",
                                                "Kamu"
                                            ],
                                            "correctOrder": [
                                                "Kamu",
                                                "boleh",
                                                "pergi",
                                                "tapi",
                                                "harus",
                                                "pulang",
                                                "sebelum",
                                                "jam",
                                                "lima"
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo documentado en §2.153.",
                                            "id": "b2u58_l4_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "5. Alcance y orden de combinaciones",
                                    "objective": "Alcance y orden de combinaciones: Interpretar el orden y el alcance de negadores, marcadores temporales y modales en el predicado, sin trasladar mecánicamente el orden del español.",
                                    "grammar": "Sneddon et al. (2010), §§2.133–2.159. Interpretar el orden y el alcance de negadores, marcadores temporales y modales en el predicado, sin trasladar mecánicamente el orden del español. Las tareas de producción y análisis se responden en español cuando no hay un ejemplo fuente nuevo; no se inventan oraciones indonesias.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "Compara «Dia tidak boleh hadir.» y «Dia boleh tidak hadir.»: ¿qué cambia?",
                                            "options": [
                                                "En la primera se niega el permiso; en la segunda se permite no asistir.",
                                                "Ambas prohíben asistir.",
                                                "Ambas expresan que ya asistió."
                                            ],
                                            "answer": 0,
                                            "explanation": "El primer orden niega boleh; el segundo permite tidak hadir.",
                                            "id": "b2u58_l5_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce al indonesio: «Él/Ella no tiene permiso para asistir.»",
                                            "answer": "Dia tidak boleh hadir.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo documentado o reutilizado en Sneddon et al. (2010), §§2.133–2.159.",
                                            "id": "b2u58_l5_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena los elementos para reconstruir el ejemplo estudiado.",
                                            "words": [
                                                "hadir",
                                                "boleh",
                                                "tidak",
                                                "Dia"
                                            ],
                                            "correctOrder": [
                                                "Dia",
                                                "tidak",
                                                "boleh",
                                                "hadir"
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo de Sneddon et al. (2010), §§2.133–2.159.",
                                            "id": "b2u58_l5_e3"
                                        },
                                        {
                                            "type": "write",
                                            "prompt": "Explica en español qué relación gramatical organiza «Dia tidak boleh hadir.».",
                                            "answerLanguage": "es",
                                            "hint": "Justifica la función de la estructura usando solo los elementos ya estudiados.",
                                            "modelAnswer": "tidak boleh hadir niega el permiso de asistir; boleh tidak hadir permite la ausencia. Pelamar tidak harus sudah menikah niega la necesidad de estar casado, mientras Pelamar harus belum menikah exige que aún no lo esté.",
                                            "explanation": "Análisis guiado de Sneddon et al. (2010), §§2.133–2.159.",
                                            "id": "b2u58_l5_e4"
                                        }
                                    ]
                                }
                            ]
                        },
{
                            "id": "b2_u59",
                            "title": "Unidad 59: Integración de grupos, complementos, foco y elipsis",
                            "desc": "Integrar estructuras ya estudiadas de grupos nominales, adjuntos, predicados, foco y elipsis mediante análisis y reformulación contextual, sin añadir reglas nuevas.",
                            "grammar": "Síntesis de Sneddon et al. (2010), capítulos 2–4; ejemplos reutilizados de U41–U58. Integrar estructuras ya estudiadas de grupos nominales, adjuntos, predicados, foco y elipsis mediante análisis y reformulación contextual, sin añadir reglas nuevas.",
                            "vocab": [],
                            "exercises": [],
                            "lessons": [
                                {
                                    "title": "1. Identificar el núcleo y sus modificadores",
                                    "objective": "Identificar el núcleo y sus modificadores: Integrar estructuras ya estudiadas de grupos nominales, adjuntos, predicados, foco y elipsis mediante análisis y reformulación contextual, sin añadir reglas nuevas.",
                                    "grammar": "Síntesis de Sneddon et al. (2010), capítulos 2–4; ejemplos reutilizados de U41–U58. Integrar estructuras ya estudiadas de grupos nominales, adjuntos, predicados, foco y elipsis mediante análisis y reformulación contextual, sin añadir reglas nuevas. Las tareas de producción y análisis se responden en español cuando no hay un ejemplo fuente nuevo; no se inventan oraciones indonesias.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "¿Qué función cumple dengan derasnya?",
                                            "options": [
                                                "Es un adjunto de manera que modifica turun.",
                                                "La oración introduce un tiempo pasado mediante flexión verbal.",
                                                "La forma no aporta ninguna relación gramatical."
                                            ],
                                            "answer": 0,
                                            "explanation": "Es un adjunto de manera que modifica turun.",
                                            "id": "b2u59_l1_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce al indonesio: «La lluvia cayó intensamente.»",
                                            "answer": "Hujan turun dengan derasnya.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo documentado o reutilizado en Síntesis de Sneddon et al. (2010), capítulos 2–4; ejemplos reutilizados de U41–U58.",
                                            "id": "b2u59_l1_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena los elementos para reconstruir el ejemplo estudiado.",
                                            "words": [
                                                "derasnya",
                                                "dengan",
                                                "turun",
                                                "Hujan"
                                            ],
                                            "correctOrder": [
                                                "Hujan",
                                                "turun",
                                                "dengan",
                                                "derasnya"
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo de Síntesis de Sneddon et al. (2010), capítulos 2–4; ejemplos reutilizados de U41–U58.",
                                            "id": "b2u59_l1_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "2. Clasificar adjuntos y complementos",
                                    "objective": "Clasificar adjuntos y complementos: Integrar estructuras ya estudiadas de grupos nominales, adjuntos, predicados, foco y elipsis mediante análisis y reformulación contextual, sin añadir reglas nuevas.",
                                    "grammar": "Síntesis de Sneddon et al. (2010), capítulos 2–4; ejemplos reutilizados de U41–U58. Integrar estructuras ya estudiadas de grupos nominales, adjuntos, predicados, foco y elipsis mediante análisis y reformulación contextual, sin añadir reglas nuevas. Las tareas de producción y análisis se responden en español cuando no hay un ejemplo fuente nuevo; no se inventan oraciones indonesias.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "¿Qué elemento delimita la excepción?",
                                            "options": [
                                                "kecuali ayahnya delimita quién queda exceptuado.",
                                                "La oración introduce un tiempo pasado mediante flexión verbal.",
                                                "La forma no aporta ninguna relación gramatical."
                                            ],
                                            "answer": 0,
                                            "explanation": "kecuali ayahnya delimita quién queda exceptuado.",
                                            "id": "b2u59_l2_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce al indonesio: «Nadie lo/la ayudó excepto su padre.»",
                                            "answer": "Tidak ada orang yang membantu dia kecuali ayahnya.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo documentado o reutilizado en Síntesis de Sneddon et al. (2010), capítulos 2–4; ejemplos reutilizados de U41–U58.",
                                            "id": "b2u59_l2_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena los elementos para reconstruir el ejemplo estudiado.",
                                            "words": [
                                                "ayahnya",
                                                "kecuali",
                                                "dia",
                                                "membantu",
                                                "yang",
                                                "orang",
                                                "ada",
                                                "Tidak"
                                            ],
                                            "correctOrder": [
                                                "Tidak",
                                                "ada",
                                                "orang",
                                                "yang",
                                                "membantu",
                                                "dia",
                                                "kecuali",
                                                "ayahnya"
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo de Síntesis de Sneddon et al. (2010), capítulos 2–4; ejemplos reutilizados de U41–U58.",
                                            "id": "b2u59_l2_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "3. Interpretar negación y foco",
                                    "objective": "Interpretar negación y foco: Integrar estructuras ya estudiadas de grupos nominales, adjuntos, predicados, foco y elipsis mediante análisis y reformulación contextual, sin añadir reglas nuevas.",
                                    "grammar": "Síntesis de Sneddon et al. (2010), capítulos 2–4; ejemplos reutilizados de U41–U58. Integrar estructuras ya estudiadas de grupos nominales, adjuntos, predicados, foco y elipsis mediante análisis y reformulación contextual, sin añadir reglas nuevas. Las tareas de producción y análisis se responden en español cuando no hay un ejemplo fuente nuevo; no se inventan oraciones indonesias.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "¿Qué elemento se recupera después de belum?",
                                            "options": [
                                                "Se recupera makan a partir de la primera cláusula.",
                                                "La oración introduce un tiempo pasado mediante flexión verbal.",
                                                "La forma no aporta ninguna relación gramatical."
                                            ],
                                            "answer": 0,
                                            "explanation": "Se recupera makan a partir de la primera cláusula.",
                                            "id": "b2u59_l3_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce al indonesio: «Yo ya comí, pero ellos todavía no.»",
                                            "answer": "Saya sudah makan tapi mereka belum.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo documentado o reutilizado en Síntesis de Sneddon et al. (2010), capítulos 2–4; ejemplos reutilizados de U41–U58.",
                                            "id": "b2u59_l3_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena los elementos para reconstruir el ejemplo estudiado.",
                                            "words": [
                                                "belum",
                                                "mereka",
                                                "tapi",
                                                "makan",
                                                "sudah",
                                                "Saya"
                                            ],
                                            "correctOrder": [
                                                "Saya",
                                                "sudah",
                                                "makan",
                                                "tapi",
                                                "mereka",
                                                "belum"
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo de Síntesis de Sneddon et al. (2010), capítulos 2–4; ejemplos reutilizados de U41–U58.",
                                            "id": "b2u59_l3_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "4. Recuperar elementos elípticos",
                                    "objective": "Recuperar elementos elípticos: Integrar estructuras ya estudiadas de grupos nominales, adjuntos, predicados, foco y elipsis mediante análisis y reformulación contextual, sin añadir reglas nuevas.",
                                    "grammar": "Síntesis de Sneddon et al. (2010), capítulos 2–4; ejemplos reutilizados de U41–U58. Integrar estructuras ya estudiadas de grupos nominales, adjuntos, predicados, foco y elipsis mediante análisis y reformulación contextual, sin añadir reglas nuevas. Las tareas de producción y análisis se responden en español cuando no hay un ejemplo fuente nuevo; no se inventan oraciones indonesias.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "¿Qué aporta siapa saja al referente?",
                                            "options": [
                                                "Una referencia de libre elección, no una persona específica.",
                                                "La oración introduce un tiempo pasado mediante flexión verbal.",
                                                "La forma no aporta ninguna relación gramatical."
                                            ],
                                            "answer": 0,
                                            "explanation": "Una referencia de libre elección, no una persona específica.",
                                            "id": "b2u59_l4_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce al indonesio: «Cualquiera puede participar.»",
                                            "answer": "Siapa saja boleh ikut.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo documentado o reutilizado en Síntesis de Sneddon et al. (2010), capítulos 2–4; ejemplos reutilizados de U41–U58.",
                                            "id": "b2u59_l4_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena los elementos para reconstruir el ejemplo estudiado.",
                                            "words": [
                                                "ikut",
                                                "boleh",
                                                "saja",
                                                "Siapa"
                                            ],
                                            "correctOrder": [
                                                "Siapa",
                                                "saja",
                                                "boleh",
                                                "ikut"
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo de Síntesis de Sneddon et al. (2010), capítulos 2–4; ejemplos reutilizados de U41–U58.",
                                            "id": "b2u59_l4_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "5. Reformular manteniendo el significado",
                                    "objective": "Reformular manteniendo el significado: Integrar estructuras ya estudiadas de grupos nominales, adjuntos, predicados, foco y elipsis mediante análisis y reformulación contextual, sin añadir reglas nuevas.",
                                    "grammar": "Síntesis de Sneddon et al. (2010), capítulos 2–4; ejemplos reutilizados de U41–U58. Integrar estructuras ya estudiadas de grupos nominales, adjuntos, predicados, foco y elipsis mediante análisis y reformulación contextual, sin añadir reglas nuevas. Las tareas de producción y análisis se responden en español cuando no hay un ejemplo fuente nuevo; no se inventan oraciones indonesias.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "¿Qué estructura permite comparar la propiedad?",
                                            "options": [
                                                "lebih + adjetivo + complemento comparativo.",
                                                "La oración introduce un tiempo pasado mediante flexión verbal.",
                                                "La forma no aporta ninguna relación gramatical."
                                            ],
                                            "answer": 0,
                                            "explanation": "lebih + adjetivo + complemento comparativo.",
                                            "id": "b2u59_l5_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce al indonesio: «Él/Ella es más alto/a que yo.»",
                                            "answer": "Dia lebih tinggi dari saya.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo documentado o reutilizado en Síntesis de Sneddon et al. (2010), capítulos 2–4; ejemplos reutilizados de U41–U58.",
                                            "id": "b2u59_l5_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena los elementos para reconstruir el ejemplo estudiado.",
                                            "words": [
                                                "saya",
                                                "dari",
                                                "tinggi",
                                                "lebih",
                                                "Dia"
                                            ],
                                            "correctOrder": [
                                                "Dia",
                                                "lebih",
                                                "tinggi",
                                                "dari",
                                                "saya"
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo de Síntesis de Sneddon et al. (2010), capítulos 2–4; ejemplos reutilizados de U41–U58.",
                                            "id": "b2u59_l5_e3"
                                        },
                                        {
                                            "type": "write",
                                            "prompt": "Explica en español qué relación gramatical organiza «Dia lebih tinggi dari saya.».",
                                            "answerLanguage": "es",
                                            "hint": "Justifica la función de la estructura usando solo los elementos ya estudiados.",
                                            "modelAnswer": "lebih + adjetivo + complemento comparativo.",
                                            "explanation": "Análisis guiado de Síntesis de Sneddon et al. (2010), capítulos 2–4; ejemplos reutilizados de U41–U58.",
                                            "id": "b2u59_l5_e4"
                                        }
                                    ]
                                }
                            ]
                        },
{
                            "id": "b2_u60",
                            "title": "Unidad 60: Proyecto integrador final B2",
                            "desc": "Aplicar de forma integrada las estructuras estudiadas en U1–U59 en lectura, análisis, argumentación y producción guiada, sin introducir vocabulario nuevo para inflar el inventario.",
                            "grammar": "Síntesis curricular de Sneddon et al. (2010), capítulos 1–4; reutilización de ejemplos ya enseñados. Aplicar de forma integrada las estructuras estudiadas en U1–U59 en lectura, análisis, argumentación y producción guiada, sin introducir vocabulario nuevo para inflar el inventario.",
                            "vocab": [],
                            "exercises": [],
                            "lessons": [
                                {
                                    "title": "1. Leer y localizar estructuras conocidas",
                                    "objective": "Leer y localizar estructuras conocidas: Aplicar de forma integrada las estructuras estudiadas en U1–U59 en lectura, análisis, argumentación y producción guiada, sin introducir vocabulario nuevo para inflar el inventario.",
                                    "grammar": "Síntesis curricular de Sneddon et al. (2010), capítulos 1–4; reutilización de ejemplos ya enseñados. Aplicar de forma integrada las estructuras estudiadas en U1–U59 en lectura, análisis, argumentación y producción guiada, sin introducir vocabulario nuevo para inflar el inventario. Las tareas de producción y análisis se responden en español cuando no hay un ejemplo fuente nuevo; no se inventan oraciones indonesias.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "¿Qué aspecto de la referencia debe justificarse?",
                                            "options": [
                                                "La libre elección expresada por siapa saja, no la identidad de una persona.",
                                                "La oración introduce un tiempo pasado mediante flexión verbal.",
                                                "La forma no aporta ninguna relación gramatical."
                                            ],
                                            "answer": 0,
                                            "explanation": "La libre elección expresada por siapa saja, no la identidad de una persona.",
                                            "id": "b2u60_l1_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce al indonesio: «Cualquiera puede participar.»",
                                            "answer": "Siapa saja boleh ikut.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo documentado o reutilizado en Síntesis curricular de Sneddon et al. (2010), capítulos 1–4; reutilización de ejemplos ya enseñados.",
                                            "id": "b2u60_l1_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena los elementos para reconstruir el ejemplo estudiado.",
                                            "words": [
                                                "ikut",
                                                "boleh",
                                                "saja",
                                                "Siapa"
                                            ],
                                            "correctOrder": [
                                                "Siapa",
                                                "saja",
                                                "boleh",
                                                "ikut"
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo de Síntesis curricular de Sneddon et al. (2010), capítulos 1–4; reutilización de ejemplos ya enseñados.",
                                            "id": "b2u60_l1_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "2. Comparar elecciones gramaticales",
                                    "objective": "Comparar elecciones gramaticales: Aplicar de forma integrada las estructuras estudiadas en U1–U59 en lectura, análisis, argumentación y producción guiada, sin introducir vocabulario nuevo para inflar el inventario.",
                                    "grammar": "Síntesis curricular de Sneddon et al. (2010), capítulos 1–4; reutilización de ejemplos ya enseñados. Aplicar de forma integrada las estructuras estudiadas en U1–U59 en lectura, análisis, argumentación y producción guiada, sin introducir vocabulario nuevo para inflar el inventario. Las tareas de producción y análisis se responden en español cuando no hay un ejemplo fuente nuevo; no se inventan oraciones indonesias.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "¿Qué debe identificarse antes de reformular la comparación?",
                                            "options": [
                                                "El adjetivo comparado, el grado y el término introducido por dari.",
                                                "La oración introduce un tiempo pasado mediante flexión verbal.",
                                                "La forma no aporta ninguna relación gramatical."
                                            ],
                                            "answer": 0,
                                            "explanation": "El adjetivo comparado, el grado y el término introducido por dari.",
                                            "id": "b2u60_l2_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce al indonesio: «Él/Ella es más alto/a que yo.»",
                                            "answer": "Dia lebih tinggi dari saya.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo documentado o reutilizado en Síntesis curricular de Sneddon et al. (2010), capítulos 1–4; reutilización de ejemplos ya enseñados.",
                                            "id": "b2u60_l2_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena los elementos para reconstruir el ejemplo estudiado.",
                                            "words": [
                                                "saya",
                                                "dari",
                                                "tinggi",
                                                "lebih",
                                                "Dia"
                                            ],
                                            "correctOrder": [
                                                "Dia",
                                                "lebih",
                                                "tinggi",
                                                "dari",
                                                "saya"
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo de Síntesis curricular de Sneddon et al. (2010), capítulos 1–4; reutilización de ejemplos ya enseñados.",
                                            "id": "b2u60_l2_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "3. Interpretar alcance y contexto",
                                    "objective": "Interpretar alcance y contexto: Aplicar de forma integrada las estructuras estudiadas en U1–U59 en lectura, análisis, argumentación y producción guiada, sin introducir vocabulario nuevo para inflar el inventario.",
                                    "grammar": "Síntesis curricular de Sneddon et al. (2010), capítulos 1–4; reutilización de ejemplos ya enseñados. Aplicar de forma integrada las estructuras estudiadas en U1–U59 en lectura, análisis, argumentación y producción guiada, sin introducir vocabulario nuevo para inflar el inventario. Las tareas de producción y análisis se responden en español cuando no hay un ejemplo fuente nuevo; no se inventan oraciones indonesias.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "¿Qué información temporal aporta sedang?",
                                            "options": [
                                                "La acción está en curso en el punto de referencia.",
                                                "La oración introduce un tiempo pasado mediante flexión verbal.",
                                                "La forma no aporta ninguna relación gramatical."
                                            ],
                                            "answer": 0,
                                            "explanation": "La acción está en curso en el punto de referencia.",
                                            "id": "b2u60_l3_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce al indonesio: «Ellos están comiendo.»",
                                            "answer": "Mereka sedang makan.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo documentado o reutilizado en Síntesis curricular de Sneddon et al. (2010), capítulos 1–4; reutilización de ejemplos ya enseñados.",
                                            "id": "b2u60_l3_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena los elementos para reconstruir el ejemplo estudiado.",
                                            "words": [
                                                "makan",
                                                "sedang",
                                                "Mereka"
                                            ],
                                            "correctOrder": [
                                                "Mereka",
                                                "sedang",
                                                "makan"
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo de Síntesis curricular de Sneddon et al. (2010), capítulos 1–4; reutilización de ejemplos ya enseñados.",
                                            "id": "b2u60_l3_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "4. Planificar una argumentación",
                                    "objective": "Planificar una argumentación: Aplicar de forma integrada las estructuras estudiadas en U1–U59 en lectura, análisis, argumentación y producción guiada, sin introducir vocabulario nuevo para inflar el inventario.",
                                    "grammar": "Síntesis curricular de Sneddon et al. (2010), capítulos 1–4; reutilización de ejemplos ya enseñados. Aplicar de forma integrada las estructuras estudiadas en U1–U59 en lectura, análisis, argumentación y producción guiada, sin introducir vocabulario nuevo para inflar el inventario. Las tareas de producción y análisis se responden en español cuando no hay un ejemplo fuente nuevo; no se inventan oraciones indonesias.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "¿Qué debe recuperarse para interpretar la segunda cláusula?",
                                            "options": [
                                                "El verbo makan, omitido porque ya aparece en la primera.",
                                                "La oración introduce un tiempo pasado mediante flexión verbal.",
                                                "La forma no aporta ninguna relación gramatical."
                                            ],
                                            "answer": 0,
                                            "explanation": "El verbo makan, omitido porque ya aparece en la primera.",
                                            "id": "b2u60_l4_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce al indonesio: «Yo ya comí, pero ellos todavía no.»",
                                            "answer": "Saya sudah makan tapi mereka belum.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo documentado o reutilizado en Síntesis curricular de Sneddon et al. (2010), capítulos 1–4; reutilización de ejemplos ya enseñados.",
                                            "id": "b2u60_l4_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena los elementos para reconstruir el ejemplo estudiado.",
                                            "words": [
                                                "belum",
                                                "mereka",
                                                "tapi",
                                                "makan",
                                                "sudah",
                                                "Saya"
                                            ],
                                            "correctOrder": [
                                                "Saya",
                                                "sudah",
                                                "makan",
                                                "tapi",
                                                "mereka",
                                                "belum"
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo de Síntesis curricular de Sneddon et al. (2010), capítulos 1–4; reutilización de ejemplos ya enseñados.",
                                            "id": "b2u60_l4_e3"
                                        }
                                    ]
                                },
                                {
                                    "title": "5. Presentación integradora y autoevaluación",
                                    "objective": "Presentación integradora y autoevaluación: Aplicar de forma integrada las estructuras estudiadas en U1–U59 en lectura, análisis, argumentación y producción guiada, sin introducir vocabulario nuevo para inflar el inventario.",
                                    "grammar": "Síntesis curricular de Sneddon et al. (2010), capítulos 1–4; reutilización de ejemplos ya enseñados. Aplicar de forma integrada las estructuras estudiadas en U1–U59 en lectura, análisis, argumentación y producción guiada, sin introducir vocabulario nuevo para inflar el inventario. Las tareas de producción y análisis se responden en español cuando no hay un ejemplo fuente nuevo; no se inventan oraciones indonesias.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [],
                                    "exercises": [
                                        {
                                            "type": "mc",
                                            "prompt": "¿Qué contraste modal organiza la instrucción?",
                                            "options": [
                                                "boleh expresa permiso y harus expresa obligación.",
                                                "La oración introduce un tiempo pasado mediante flexión verbal.",
                                                "La forma no aporta ninguna relación gramatical."
                                            ],
                                            "answer": 0,
                                            "explanation": "boleh expresa permiso y harus expresa obligación.",
                                            "id": "b2u60_l5_e1"
                                        },
                                        {
                                            "type": "translate_es_id",
                                            "prompt": "Traduce al indonesio: «Puedes ir, pero debes regresar antes de las cinco.»",
                                            "answer": "Kamu boleh pergi tapi harus pulang sebelum jam lima.",
                                            "answerLanguage": "id",
                                            "direction": "es→id",
                                            "explanation": "Ejemplo documentado o reutilizado en Síntesis curricular de Sneddon et al. (2010), capítulos 1–4; reutilización de ejemplos ya enseñados.",
                                            "id": "b2u60_l5_e2"
                                        },
                                        {
                                            "type": "order",
                                            "prompt": "Ordena los elementos para reconstruir el ejemplo estudiado.",
                                            "words": [
                                                "lima",
                                                "jam",
                                                "sebelum",
                                                "pulang",
                                                "harus",
                                                "tapi",
                                                "pergi",
                                                "boleh",
                                                "Kamu"
                                            ],
                                            "correctOrder": [
                                                "Kamu",
                                                "boleh",
                                                "pergi",
                                                "tapi",
                                                "harus",
                                                "pulang",
                                                "sebelum",
                                                "jam",
                                                "lima"
                                            ],
                                            "explanation": "La secuencia reproduce el ejemplo de Síntesis curricular de Sneddon et al. (2010), capítulos 1–4; reutilización de ejemplos ya enseñados.",
                                            "id": "b2u60_l5_e3"
                                        },
                                        {
                                            "type": "write",
                                            "prompt": "Explica en español qué relación gramatical organiza «Kamu boleh pergi tapi harus pulang sebelum jam lima.».",
                                            "answerLanguage": "es",
                                            "hint": "Justifica la función de la estructura usando solo los elementos ya estudiados.",
                                            "modelAnswer": "boleh expresa permiso y harus expresa obligación.",
                                            "explanation": "Análisis guiado de Síntesis curricular de Sneddon et al. (2010), capítulos 1–4; reutilización de ejemplos ya enseñados.",
                                            "id": "b2u60_l5_e4"
                                        }
                                    ]
                                }
                            ]
                        }
];
units.forEach((unit,index)=>{ unit.unitNumber=58+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2=root.GUARDI_CURRICULUM_BLOCKS.id.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2['58-60']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
