(function(root){
'use strict';
const units = [
{
                            id: 'b1_u22',
                            title: 'Unidad 22: expresar propósito — supaya, agar y untuk + verbo',
                            desc: 'Explica la finalidad de una acción y elige la estructura según la construcción y el registro.',
                            grammar: 'Supaya y agar introducen una finalidad o el resultado que se desea conseguir. Supaya es muy frecuente en el uso cotidiano; agar suele sonar algo más formal o escrito. Untuk + verbo expresa el propósito de una acción mediante un infinitivo verbal: Saya datang untuk belajar. Untuk ya aparece en A1/A2; aquí se amplía su uso de finalidad.',
                            vocab: [
                                { id: 'b1v071', idn: 'Supaya', esp: 'Para que; con el fin de que', ex: 'Saya belajar supaya lulus ujian.', exEsp: 'Estudio para aprobar el examen.' },
                                { id: 'b1v072', idn: 'Agar', esp: 'Para que; a fin de que (más formal)', ex: 'Saya belajar agar lulus ujian.', exEsp: 'Estudio a fin de aprobar el examen.' }
                            ],
                            lessons: [
                                {
                                    title: 'Supaya: finalidad y resultado deseado',
                                    objective: 'Expresa el propósito de una acción con supaya.',
                                    grammar: 'Supaya introduce una finalidad: la primera acción se realiza con la intención de conseguir el resultado de la segunda parte. Puede ir seguido de una cláusula con sujeto y verbo, como en Saya belajar supaya saya bisa lulus ujian.',
                                    reviewVocabIds: ['b1v065', 'b1v066'],
                                    vocabIds: ['b1v071'],
                                    exercises: [
                                        { vocabId: 'b1v071', type: 'mc', prompt: '¿Qué relación expresa supaya en «Saya belajar supaya lulus ujian»?', options: ['La causa de estudiar', 'El propósito de estudiar', 'Una consecuencia inesperada'], answer: 1, explanation: 'Supaya presenta el resultado que se desea conseguir.' },
                                        { vocabId: 'b1v071', type: 'translate_es_id', prompt: 'Traduce: «Estudio para aprobar el examen».', answer: 'Saya belajar supaya lulus ujian.', explanation: 'Supaya introduce el propósito de estudiar.' },
                                        { vocabId: 'b1v071', type: 'order', prompt: 'Ordena: «Estudio para aprobar el examen».', words: ['ujian.', 'belajar', 'Saya', 'supaya', 'lulus'], correctOrder: ['Saya', 'belajar', 'supaya', 'lulus', 'ujian.'], explanation: 'Supaya conecta la acción con el resultado deseado.' },
                                        { vocabId: 'b1v071', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Saya belajar supaya lulus ujian.', explanation: 'La oración expresa la finalidad de estudiar.' },
                                        { vocabId: 'b1v071', type: 'write', prompt: 'Escribe una frase con supaya que explique para qué haces algo.', hint: 'Puedes usar belajar, membaca o datang.', modelAnswer: 'Saya belajar supaya lulus ujian.', explanation: 'La segunda parte presenta el resultado que se desea conseguir.' }
                                    ]
                                },
                                {
                                    title: 'Agar y el registro más formal',
                                    objective: 'Reconoce agar como una alternativa más formal para expresar propósito.',
                                    grammar: 'Agar y supaya expresan finalidad. Agar es frecuente en instrucciones, explicaciones y escritura cuidada; supaya suele ser más común en conversación. La estructura puede contener una cláusula completa o un verbo que expresa el resultado deseado.',
                                    reviewVocabIds: ['b1v071', 'b1v067', 'b1v068'],
                                    vocabIds: ['b1v072'],
                                    exercises: [
                                        { vocabId: 'b1v072', type: 'mc', prompt: 'En una instrucción escrita y cuidada, ¿qué conector puede sonar más formal para expresar finalidad?', options: ['Makanya', 'Agar', 'Akibatnya'], answer: 1, explanation: 'Agar es una opción habitual en instrucciones y escritura más formal.' },
                                        { vocabId: 'b1v072', type: 'translate_es_id', prompt: 'Traduce: «Estudio a fin de aprobar el examen».', answer: 'Saya belajar agar lulus ujian.', explanation: 'Agar introduce el propósito de la acción.' },
                                        { vocabId: 'b1v072', type: 'order', prompt: 'Ordena: «Estudio a fin de aprobar el examen».', words: ['agar', 'Saya', 'ujian.', 'lulus', 'belajar'], correctOrder: ['Saya', 'belajar', 'agar', 'lulus', 'ujian.'], explanation: 'Agar enlaza la acción con el resultado que se desea conseguir.' },
                                        { vocabId: 'b1v072', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Saya belajar agar lulus ujian.', explanation: 'Agar expresa finalidad en un registro neutro o más formal.' },
                                        { vocabId: 'b1v072', type: 'write', prompt: 'Escribe una instrucción breve con agar para explicar el propósito de una acción.', hint: 'Puedes usar belajar, membaca o memahami.', modelAnswer: 'Bacalah buku agar kamu memahami pelajaran.', explanation: 'Agar introduce la finalidad de la instrucción.' }
                                    ]
                                },
                                {
                                    title: 'Untuk + verbo y elección del conector',
                                    objective: 'Distingue supaya, agar y untuk + verbo al expresar finalidad.',
                                    grammar: 'Untuk + verbo expresa propósito sin introducir una cláusula finita: Saya datang untuk belajar. Supaya y agar introducen la finalidad mediante una cláusula o resultado deseado. Untuk ya aparece en A1/A2; este bloque consolida su uso con verbos.',
                                    reviewVocabIds: ['b1v071', 'b1v072', 'b1v069', 'b1v070'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v071', type: 'mc', prompt: '¿Qué estructura expresa propósito mediante «para + infinitivo»?', options: ['Untuk + verbo', 'Karena + verbo', 'Makanya + verbo'], answer: 0, explanation: 'Untuk + verbo expresa el propósito de la acción.' },
                                        { vocabId: 'b1v071', type: 'translate_es_id', prompt: 'Traduce: «Vine para estudiar».', answer: 'Saya datang untuk belajar.', explanation: 'Untuk va seguido del verbo belajar para expresar la finalidad de venir.' },
                                        { vocabId: 'b1v072', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Saya datang untuk belajar.', explanation: 'La frase usa untuk + verbo para indicar propósito.' },
                                        { vocabId: 'b1v071', type: 'write', prompt: 'Escribe tres frases cortas: una con supaya, otra con agar y otra con untuk + verbo.', hint: 'Expresa el propósito de estudiar, aprobar un examen o venir.', modelAnswer: 'Saya belajar supaya lulus ujian. Saya belajar agar lulus ujian. Saya datang untuk belajar.', explanation: 'Las tres estructuras expresan finalidad, pero tienen construcciones y matices de registro diferentes.' }
                                    ]
                                },
                                {
                                    title: 'Comparar conectores de propósito',
                                    objective: 'Distingue supaya y agar según el registro y reconoce la construcción untuk + verbo.',
                                    grammar: 'Supaya y agar introducen una finalidad mediante una cláusula o resultado deseado; untuk + verbo expresa propósito sin introducir una cláusula finita.',
                                    reviewVocabIds: ['b1v071', 'b1v072', 'b1v065', 'b1v067', 'b1v068'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v071', type: 'mc', prompt: '¿Qué conector suele ser más común en conversación para expresar propósito?', options: ['Supaya', 'Agar', 'Akibatnya'], answer: 0, explanation: 'Supaya es muy frecuente en conversación; agar puede sonar más formal.' },
                                        { vocabId: 'b1v072', type: 'order', prompt: 'Ordena: «Estudio a fin de aprobar el examen».', words: ['agar', 'Saya', 'ujian.', 'lulus', 'belajar'], correctOrder: ['Saya', 'belajar', 'agar', 'lulus', 'ujian.'], explanation: 'Agar introduce el resultado que se desea conseguir.' }
                                    ]
                                },
                                {
                                    "title": "Repaso acumulativo de B1 U18–U22",
                                    "objective": "Integra conectores de condición, concesión, contraste, causa y propósito antes de avanzar.",
                                    "grammar": "El repaso reúne kalau y seandainya (condición), walaupun y meskipun (concesión), tetapi y namun (contraste), karena, oleh karena itu y sehingga (causa y consecuencia), serta supaya y agar (propósito). Identifica la relación lógica antes de elegir el conector.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [
                                        "b1v056",
                                        "b1v058",
                                        "b1v060",
                                        "b1v061",
                                        "b1v063",
                                        "b1v064",
                                        "b1v065",
                                        "b1v067",
                                        "b1v068",
                                        "b1v071",
                                        "b1v072"
                                    ],
                                    "exercises": [
                                        {
                                            "vocabId": "b1v056",
                                            "type": "mc",
                                            "prompt": "En «Kalau hujan, saya tinggal di rumah», ¿qué relación expresa kalau?",
                                            "options": [
                                                "Una condición",
                                                "Una concesión",
                                                "Un contraste"
                                            ],
                                            "answer": 0,
                                            "explanation": "Kalau introduce una condición: si llueve, me quedo en casa."
                                        },
                                        {
                                            "vocabId": "b1v060",
                                            "type": "translate_es_id",
                                            "prompt": "Traduce: «Aunque llueva, seguimos yendo».",
                                            "answer": "Walaupun hujan, kami tetap pergi.",
                                            "explanation": "Walaupun introduce una concesión: la acción continúa a pesar de la lluvia."
                                        },
                                        {
                                            "vocabId": "b1v063",
                                            "type": "order",
                                            "prompt": "Ordena: «Quiero ir, pero llueve».",
                                            "words": [
                                                "hujan.",
                                                "tetapi",
                                                "pergi,",
                                                "ingin",
                                                "Saya"
                                            ],
                                            "correctOrder": [
                                                "Saya",
                                                "ingin",
                                                "pergi,",
                                                "tetapi",
                                                "hujan."
                                            ],
                                            "explanation": "Tetapi introduce el contraste entre querer ir y la lluvia."
                                        },
                                        {
                                            "vocabId": "b1v065",
                                            "type": "listen",
                                            "prompt": "Escucha y escribe la oración completa.",
                                            "answer": "Karena hujan, saya tinggal di rumah.",
                                            "explanation": "Karena introduce la causa de quedarse en casa."
                                        }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b1_u23',
                            title: 'Unidad 23: experiencias pasadas — pernah, belum pernah, baru saja, sempat y telah',
                            desc: 'Habla de experiencias, acciones recientes, oportunidades y hechos completados.',
                            grammar: 'Pernah expresa que una experiencia ocurrió alguna vez. Belum pernah indica que todavía no se ha tenido esa experiencia. Baru saja señala una acción ocurrida hace muy poco. Sempat expresa que hubo tiempo u oportunidad para hacer algo. Telah marca una acción completada y suele sonar más formal o escrito que sudah. Masih indica que una situación continúa.',
                            vocab: [
                                { id: 'a2u16_pernah', idn: 'Pernah', esp: 'Alguna vez; haber hecho algo alguna vez', ex: 'Saya pernah ke Bali.', exEsp: 'He estado en Bali alguna vez.' },
                                { id: 'b1v073', idn: 'Belum pernah', esp: 'Nunca antes; todavía no haber tenido una experiencia', ex: 'Saya belum pernah naik pesawat.', exEsp: 'Nunca he viajado en avión.' },
                                { id: 'a2u2_baru_saja', idn: 'Baru saja', esp: 'Acabar de; hace muy poco', ex: 'Saya baru saja datang.', exEsp: 'Acabo de llegar.' },
                                { id: 'b1v074', idn: 'Sempat', esp: 'Haber tenido tiempo u oportunidad de; alcanzar a', ex: 'Saya sempat belajar di rumah.', exEsp: 'Tuve tiempo de estudiar en casa.' },
                                { id: 'b1v075', idn: 'Telah', esp: 'Haber; ya (aspecto completado, registro formal)', ex: 'Saya telah pergi ke Bali.', exEsp: 'He ido a Bali.' },
                                { id: 'a2u2_masih', idn: 'Masih', esp: 'Todavía; aún', ex: 'Saya masih ingat pengalaman itu.', exEsp: 'Todavía recuerdo esa experiencia.' }
                            ],
                            lessons: [
                                {
                                    title: 'Pernah y belum pernah',
                                    objective: 'Distingue una experiencia vivida de una experiencia que todavía no se ha tenido.',
                                    grammar: 'Pernah presenta una experiencia ocurrida alguna vez. Belum pernah niega que esa experiencia se haya producido hasta el momento: belum («todavía no») + pernah («alguna vez»). La forma belum pernah no significa exactamente lo mismo que tidak pernah, que puede expresar una negación más general.',
                                    reviewVocabIds: ['a2u16_pernah', 'b1v071', 'b1v072'],
                                    vocabIds: ['b1v073'],
                                    exercises: [
                                        { vocabId: 'a2u16_pernah', type: 'mc', prompt: '¿Qué forma indica que una experiencia ocurrió alguna vez?', options: ['Belum pernah', 'Pernah', 'Baru saja'], answer: 1, explanation: 'Pernah indica que la experiencia se ha vivido alguna vez.' },
                                        { vocabId: 'b1v073', type: 'translate_es_id', prompt: 'Traduce: «Nunca he viajado en avión».', answer: 'Saya belum pernah naik pesawat.', explanation: 'Belum pernah indica que la experiencia no se ha tenido hasta ahora.' },
                                        { vocabId: 'b1v073', type: 'order', prompt: 'Ordena: «Nunca he viajado en avión».', words: ['pesawat.', 'Saya', 'naik', 'belum', 'pernah'], correctOrder: ['Saya', 'belum', 'pernah', 'naik', 'pesawat.'], explanation: 'Belum pernah aparece antes del verbo que expresa la experiencia.' },
                                        { vocabId: 'a2u16_pernah', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Saya pernah ke Bali.', explanation: 'Pernah expresa una experiencia que ocurrió alguna vez.' },
                                        { vocabId: 'b1v073', type: 'write', prompt: 'Escribe dos frases: una experiencia que sí has tenido y otra que todavía no has tenido.', hint: 'Usa pernah y belum pernah.', modelAnswer: 'Saya pernah ke Bali. Saya belum pernah naik pesawat.', explanation: 'El contraste entre pernah y belum pernah diferencia una experiencia vivida de una pendiente.' }
                                    ]
                                },
                                {
                                    title: 'Acciones recientes y oportunidades: baru saja y sempat',
                                    objective: 'Expresa una acción muy reciente y distingue haber tenido oportunidad de hacer algo.',
                                    grammar: 'Baru saja señala que una acción ocurrió hace muy poco. Sempat destaca que alguien tuvo tiempo u oportunidad de hacer algo, incluso si la oportunidad fue limitada. Sempat no equivale simplemente a pernah: se centra en la posibilidad o el momento disponible.',
                                    reviewVocabIds: ['a2u2_baru_saja', 'b1v073', 'b1v065', 'b1v070'],
                                    vocabIds: ['b1v074'],
                                    exercises: [
                                        { vocabId: 'a2u2_baru_saja', type: 'mc', prompt: '¿Qué expresión indica que una acción ocurrió hace muy poco?', options: ['Sempat', 'Baru saja', 'Telah'], answer: 1, explanation: 'Baru saja expresa una acción muy reciente.' },
                                        { vocabId: 'a2u2_baru_saja', type: 'translate_es_id', prompt: 'Traduce: «Acabo de llegar».', answer: 'Saya baru saja datang.', explanation: 'Baru saja indica que la llegada ocurrió hace muy poco.' },
                                        { vocabId: 'b1v074', type: 'order', prompt: 'Ordena: «Tuve tiempo de estudiar en casa».', words: ['rumah.', 'Saya', 'sempat', 'di', 'belajar'], correctOrder: ['Saya', 'sempat', 'belajar', 'di', 'rumah.'], explanation: 'Sempat precede al verbo que expresa la acción que se pudo realizar.' },
                                        { vocabId: 'b1v074', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Saya sempat belajar di rumah.', explanation: 'Sempat indica que hubo tiempo u oportunidad para estudiar.' },
                                        { vocabId: 'b1v074', type: 'write', prompt: 'Escribe dos frases: una con baru saja y otra con sempat.', hint: 'Usa datang o belajar di rumah.', modelAnswer: 'Saya baru saja pulang. Saya sempat belajar sebelum tidur.', explanation: 'Baru saja sitúa una acción muy cerca del presente; sempat destaca la oportunidad de realizarla.' }
                                    ]
                                },

                                {
                                    title: 'Usar telah para acciones completadas',
                                    objective: 'Reconoce telah como marcador más formal y lo distingue de masih y belum pernah.',
                                    grammar: 'Telah presenta una acción como completada y aparece con frecuencia en escritura cuidada; masih indica continuidad y belum pernah niega una experiencia hasta el momento.',
                                    reviewVocabIds: ['a2u16_pernah', 'b1v073', 'a2u2_baru_saja', 'b1v074', 'a2u2_masih'],
                                    vocabIds: ['b1v075'],
                                    exercises: [
                                        { vocabId: 'b1v075', type: 'mc', prompt: '¿Qué marcador suele sonar más formal o escrito para presentar una acción completada?', options: ['Masih', 'Telah', 'Belum pernah'], answer: 1, explanation: 'Telah presenta una acción como completada y suele ser más formal que sudah.' },
                                        { vocabId: 'b1v075', type: 'order', prompt: 'Ordena: «He ido a Bali».', words: ['Bali.', 'Saya', 'telah', 'pergi', 'ke'], correctOrder: ['Saya', 'telah', 'pergi', 'ke', 'Bali.'], explanation: 'Telah aparece antes del verbo para presentar la acción como completada.' }
                                    ]
                                },
                                {
                                    title: 'Integrar experiencias y continuidad',
                                    objective: 'Combina marcadores de experiencia, acción reciente y continuidad en respuestas breves.',
                                    grammar: 'Pernah y belum pernah hablan de experiencias; baru saja sitúa una acción muy reciente; sempat destaca una oportunidad; telah presenta una acción completada y masih una situación que continúa.',
                                    reviewVocabIds: ['a2u16_pernah', 'b1v073', 'a2u2_baru_saja', 'b1v074', 'b1v075', 'a2u2_masih'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'a2u2_masih', type: 'order', prompt: 'Ordena: «Todavía recuerdo esa experiencia».', words: ['pengalaman', 'Saya', 'itu.', 'ingat', 'masih'], correctOrder: ['Saya', 'masih', 'ingat', 'pengalaman', 'itu.'], explanation: 'Masih indica que el recuerdo continúa en el momento actual.' },
                                        { vocabId: 'b1v073', type: 'write', prompt: 'Escribe tres frases: una sobre una experiencia vivida, otra sobre una que todavía no has tenido y otra sobre una acción completada.', hint: 'Usa pernah, belum pernah y telah.', modelAnswer: 'Saya pernah ke Bali. Saya belum pernah naik pesawat. Saya telah pergi ke Bali.', explanation: 'Las tres formas distinguen experiencia, ausencia de experiencia hasta ahora y acción completada.' }
                                    ]
                                },
                                {
                                    title: 'Telah y masih: acción completada y situación que continúa',
                                    objective: 'Reconoce telah como marcador más formal de acción completada y masih como continuidad.',
                                    grammar: 'Telah presenta una acción como completada y es más habitual en escritura formal, noticias o informes. Masih indica que una situación continúa en el momento de referencia. En una narración, pueden contrastarse una acción ya realizada y un recuerdo o estado que sigue vigente.',
                                    reviewVocabIds: ['a2u16_pernah', 'b1v073', 'a2u2_baru_saja', 'b1v074', 'b1v075', 'a2u2_masih'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v075', type: 'mc', prompt: '¿Qué marcador suele sonar más formal o escrito para presentar una acción completada?', options: ['Masih', 'Telah', 'Belum pernah'], answer: 1, explanation: 'Telah es más formal o escrito que sudah en muchos contextos.' },
                                        { vocabId: 'b1v075', type: 'translate_es_id', prompt: 'Traduce: «He ido a Bali».', answer: 'Saya telah pergi ke Bali.', explanation: 'Telah presenta la acción de ir como completada.' },
                                        { vocabId: 'a2u2_masih', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Saya masih ingat pengalaman itu.', explanation: 'Masih indica que el recuerdo continúa.' },
                                        { vocabId: 'b1v075', type: 'write', prompt: 'Escribe dos frases sobre una experiencia pasada: una con telah y otra con masih.', hint: 'Puedes usar pergi ke Bali y ingat pengalaman itu.', modelAnswer: 'Saya telah pergi ke Bali. Saya masih ingat pengalaman itu.', explanation: 'La primera frase presenta una acción completada; la segunda, un estado que continúa.' }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b1_u24',
                            title: 'Unidad 24: narrar experiencias — dulu, waktu itu, ketika y kemudian',
                            desc: 'Organiza un viaje o un día especial con referencias temporales y vocabulario narrativo.',
                            grammar: 'Dulu sitúa algo en un pasado general o en una etapa anterior. Waktu itu se refiere a un momento específico del pasado. Ketika introduce una cláusula temporal; kemudian y setelah itu ordenan acciones sucesivas. Pengalaman, perjalanan y liburan permiten hablar de lo vivido, de un viaje o de unas vacaciones.',
                            vocab: [
                                { id: 'b1v076', idn: 'Dulu', esp: 'Antes; antiguamente; en aquel entonces', ex: 'Dulu, saya tinggal di desa.', exEsp: 'Antes vivía en un pueblo.' },
                                { id: 'b1v077', idn: 'Waktu itu', esp: 'En aquel momento; en esa ocasión', ex: 'Waktu itu, saya pergi ke rumah nenek.', exEsp: 'En aquel momento, fui a casa de mi abuela.' },
                                { id: 'a2u3_ketika', idn: 'Ketika', esp: 'Cuando', ex: 'Ketika saya pulang, hujan turun.', exEsp: 'Cuando volví a casa, llovió.' },
                                { id: 'a2u3_kemudian', idn: 'Kemudian', esp: 'Después; a continuación', ex: 'Kemudian, saya masuk ke rumah.', exEsp: 'Después, entré en la casa.' },
                                { id: 'a2u3_setelah_itu', idn: 'Setelah itu', esp: 'Después de eso', ex: 'Setelah itu, saya makan.', exEsp: 'Después de eso, comí.' },
                                { id: 'a2u12_pengalaman', idn: 'Pengalaman', esp: 'Experiencia', ex: 'Liburan itu pengalaman yang baik.', exEsp: 'Esas vacaciones fueron una buena experiencia.' },
                                { id: 'a2u14_perjalanan', idn: 'Perjalanan', esp: 'Viaje; trayecto', ex: 'Perjalanan saya jauh.', exEsp: 'Mi viaje fue largo.' },
                                { id: 'a2u16_liburan', idn: 'Liburan', esp: 'Vacaciones', ex: 'Liburan itu pengalaman yang baik.', exEsp: 'Esas vacaciones fueron una buena experiencia.' }
                            ],
                            lessons: [
                                {
                                    title: 'Dulu y waktu itu',
                                    objective: 'Distingue una referencia general al pasado de un momento pasado concreto.',
                                    grammar: 'Dulu suele situar una etapa anterior o un hábito pasado. Waktu itu señala una ocasión o momento específico del pasado. Ambos pueden aparecer al comienzo de la oración y separarse del resto mediante una coma.',
                                    reviewVocabIds: ['b1v073', 'b1v074', 'b1v075', 'a2u16_pernah', 'a2u2_baru_saja', 'a2u2_masih'],
                                    vocabIds: ['b1v076', 'b1v077'],
                                    exercises: [
                                        { vocabId: 'b1v076', type: 'mc', prompt: '¿Qué expresión se refiere más claramente a una ocasión concreta del pasado?', options: ['Dulu', 'Waktu itu', 'Telah'], answer: 1, explanation: 'Waktu itu apunta a un momento específico; dulu puede referirse a una etapa anterior más general.' },
                                        { vocabId: 'b1v076', type: 'translate_es_id', prompt: 'Traduce: «Antes vivía en un pueblo».', answer: 'Dulu, saya tinggal di desa.', explanation: 'Dulu sitúa la situación en una etapa anterior.' },
                                        { vocabId: 'b1v077', type: 'order', prompt: 'Ordena: «En aquel momento, fui a casa de mi abuela».', words: ['nenek.', 'Waktu', 'pergi', 'rumah', 'itu,', 'saya', 'ke'], correctOrder: ['Waktu', 'itu,', 'saya', 'pergi', 'ke', 'rumah', 'nenek.'], explanation: 'Waktu itu introduce el momento pasado específico.' },
                                        { vocabId: 'b1v077', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Waktu itu, saya pergi ke rumah nenek.', explanation: 'La frase se refiere a una ocasión concreta del pasado.' },
                                        { vocabId: 'b1v076', type: 'write', prompt: 'Escribe dos frases sobre tu pasado: una con dulu y otra con waktu itu.', hint: 'Puedes usar tinggal di desa y pergi ke rumah nenek.', modelAnswer: 'Dulu, saya tinggal di desa. Waktu itu, saya pergi ke rumah nenek.', explanation: 'Dulu sitúa una etapa anterior y waktu itu señala una ocasión concreta.' }
                                    ]
                                },
                                {
                                    title: 'Ordenar acciones: ketika, kemudian y setelah itu',
                                    objective: 'Construye una secuencia temporal con una cláusula introducida por ketika y conectores de continuación.',
                                    grammar: 'Ketika introduce el momento en que sucede otra acción. Kemudian y setelah itu indican qué ocurrió después. En una narración, estos marcadores ayudan a ordenar los acontecimientos sin cambiar la forma del verbo.',
                                    reviewVocabIds: ['b1v076', 'b1v077', 'a2u3_ketika', 'a2u3_kemudian', 'a2u3_setelah_itu'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'a2u3_ketika', type: 'mc', prompt: '¿Qué expresión introduce una cláusula equivalente a «cuando»?', options: ['Kemudian', 'Ketika', 'Waktu itu'], answer: 1, explanation: 'Ketika introduce una cláusula temporal equivalente a «cuando».' },
                                        { vocabId: 'a2u3_ketika', type: 'translate_es_id', prompt: 'Traduce: «Cuando volví a casa, llovió».', answer: 'Ketika saya pulang, hujan turun.', explanation: 'Ketika introduce el momento en que ocurrió la lluvia.' },
                                        { vocabId: 'a2u3_kemudian', type: 'order', prompt: 'Ordena: «Después, entré en la casa».', words: ['rumah.', 'Kemudian,', 'masuk', 'ke', 'saya'], correctOrder: ['Kemudian,', 'saya', 'masuk', 'ke', 'rumah.'], explanation: 'Kemudian marca la acción que ocurre después.' },
                                        { vocabId: 'a2u3_ketika', type: 'listen', prompt: 'Escucha y escribe las dos oraciones completas.', answer: 'Ketika saya pulang, hujan turun. Kemudian, saya masuk ke rumah.', explanation: 'Ketika sitúa el primer acontecimiento y kemudian presenta el siguiente.' },
                                        { vocabId: 'a2u3_setelah_itu', type: 'write', prompt: 'Escribe una secuencia de tres acciones usando ketika, kemudian y setelah itu.', hint: 'Cuenta qué ocurrió al volver a casa, entrar y comer.', modelAnswer: 'Ketika saya pulang, hujan turun. Kemudian, saya masuk ke rumah. Setelah itu, saya makan.', explanation: 'Los tres conectores ordenan los acontecimientos en el tiempo.' }
                                    ]
                                },

                                {
                                    title: 'Distinguir etapas y momentos del pasado',
                                    objective: 'Elige dulu o waktu itu según se describa una etapa anterior o una ocasión concreta.',
                                    grammar: 'Dulu sitúa una etapa o hábito pasado; waktu itu señala un momento específico. Ambos pueden aparecer al inicio para establecer el contexto de la narración.',
                                    reviewVocabIds: ['b1v076', 'b1v077', 'a2u3_ketika', 'a2u3_kemudian', 'a2u3_setelah_itu', 'a2u12_pengalaman', 'a2u14_perjalanan', 'a2u16_liburan'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v076', type: 'mc', prompt: '¿Qué expresión suele referirse a una etapa anterior o un hábito pasado?', options: ['Dulu', 'Waktu itu', 'Kemudian'], answer: 0, explanation: 'Dulu suele situar una etapa anterior; waktu itu señala una ocasión concreta.' },
                                        { vocabId: 'b1v077', type: 'order', prompt: 'Ordena: «En aquel momento, fui a casa de mi abuela».', words: ['nenek.', 'Waktu', 'pergi', 'rumah', 'itu,', 'saya', 'ke'], correctOrder: ['Waktu', 'itu,', 'saya', 'pergi', 'ke', 'rumah', 'nenek.'], explanation: 'Waktu itu establece el momento concreto antes de narrar la acción.' }
                                    ]
                                },
                                {
                                    title: 'Organizar una experiencia en secuencia',
                                    objective: 'Ordena acontecimientos con ketika, kemudian y setelah itu y cierra la narración con una valoración.',
                                    grammar: 'Ketika introduce el momento de una acción; kemudian y setelah itu sitúan los acontecimientos siguientes. Pengalaman y perjalanan permiten nombrar la experiencia o el viaje narrado.',
                                    reviewVocabIds: ['b1v076', 'b1v077', 'a2u3_ketika', 'a2u3_kemudian', 'a2u3_setelah_itu', 'a2u12_pengalaman', 'a2u14_perjalanan', 'a2u16_liburan'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'a2u3_ketika', type: 'order', prompt: 'Ordena: «Cuando volví a casa, llovió».', words: ['hujan', 'Ketika', 'pulang,', 'turun.', 'saya'], correctOrder: ['Ketika', 'saya', 'pulang,', 'hujan', 'turun.'], explanation: 'Ketika introduce el momento en que ocurrió la lluvia.' },
                                        { vocabId: 'a2u12_pengalaman', type: 'write', prompt: 'Escribe tres o cuatro frases sobre una experiencia pasada y ordénalas temporalmente.', hint: 'Usa una referencia con dulu o waktu itu y al menos dos conectores de secuencia.', modelAnswer: 'Dulu, saya tinggal di desa. Waktu itu, saya pergi ke rumah nenek. Kemudian, saya makan bersama keluarga.', explanation: 'La narración establece el contexto y presenta los acontecimientos en orden.' }
                                    ]
                                },
                                {
                                    title: 'Narrar un viaje o un día especial',
                                    objective: 'Integra referencias temporales y vocabulario de experiencias en una narración breve.',
                                    grammar: 'Pengalaman se refiere a lo vivido; perjalanan, a un viaje o trayecto; liburan, a las vacaciones. Una narración clara puede combinar dulu o waktu itu para situar el contexto, ketika para introducir un momento y kemudian o setelah itu para ordenar acciones.',
                                    reviewVocabIds: ['b1v076', 'b1v077', 'a2u3_ketika', 'a2u3_kemudian', 'a2u3_setelah_itu', 'a2u12_pengalaman', 'a2u14_perjalanan', 'a2u16_liburan'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'a2u12_pengalaman', type: 'mc', prompt: '¿Qué palabra significa «experiencia»?', options: ['Perjalanan', 'Pengalaman', 'Liburan'], answer: 1, explanation: 'Pengalaman significa experiencia; perjalanan es viaje y liburan son vacaciones.' },
                                        { vocabId: 'a2u14_perjalanan', type: 'translate_es_id', prompt: 'Traduce: «Mi viaje fue largo».', answer: 'Perjalanan saya jauh.', explanation: 'Perjalanan se refiere al viaje o trayecto.' },
                                        { vocabId: 'a2u16_liburan', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Liburan itu pengalaman yang baik.', explanation: 'La frase conecta las vacaciones con la experiencia vivida.' },
                                        { vocabId: 'a2u12_pengalaman', type: 'write', prompt: 'Narra un viaje o un día especial en cuatro o cinco frases. Incluye una referencia temporal, dos acciones en secuencia y una valoración de la experiencia.', hint: 'Usa al menos tres entre dulu, waktu itu, ketika, kemudian, setelah itu, perjalanan, pengalaman y liburan.', modelAnswer: 'Dulu, saya pergi ke rumah nenek. Waktu itu, perjalanan saya jauh. Ketika saya pulang, hujan turun. Kemudian, saya masuk ke rumah. Liburan itu pengalaman yang baik.', explanation: 'La narración combina referencias temporales, secuencia de acciones y vocabulario de experiencias.' }
                                    ]
                                }
                            ]
                        }
];
units.forEach((unit,index)=>{ unit.unitNumber=22+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1=root.GUARDI_CURRICULUM_BLOCKS.id.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1['22-24']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
