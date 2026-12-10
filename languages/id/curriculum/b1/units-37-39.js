(function(root){
'use strict';
const units = [
{
                            id: 'b1_u37',
                            title: 'Unidad 37: progreso, logros y mejora continua',
                            desc: 'Describe avances, reconoce logros y explica cómo mejorar o desarrollar nuevas capacidades.',
                            grammar: 'Kemajuan significa progreso o avance y pencapaian, logro o consecución. Menyelesaikan expresa terminar o resolver una tarea; meningkatkan, aumentar o mejorar; mengembangkan, desarrollar. Estas formas permiten informar sobre resultados y planificar mejoras.',
                            vocab: [
                                { id: 'b1v140', idn: 'Kemajuan', esp: 'Progreso; avance', ex: 'Kami melihat kemajuan dalam pekerjaan.', exEsp: 'Vemos progreso en el trabajo.' },
                                { id: 'b1v141', idn: 'Pencapaian', esp: 'Logro; consecución', ex: 'Pencapaian itu penting bagi tim.', exEsp: 'Ese logro es importante para el equipo.' },
                                { id: 'b1v142', idn: 'Menyelesaikan', esp: 'Terminar; completar; resolver', ex: 'Kami menyelesaikan tugas tepat waktu.', exEsp: 'Terminamos la tarea a tiempo.' },
                                { id: 'a2u12_meningkatkan', idn: 'Meningkatkan', esp: 'Mejorar; aumentar', ex: 'Saya ingin meningkatkan kemampuan.', exEsp: 'Quiero mejorar mi capacidad.' },
                                { id: 'a2u12_mengembangkan', idn: 'Mengembangkan', esp: 'Desarrollar', ex: 'Saya mengembangkan kemampuan.', exEsp: 'Desarrollo mi capacidad.' }
                            ],
                            lessons: [
                                {
                                    title: 'Kemajuan y pencapaian',
                                    objective: 'Distingue el progreso continuo de un logro concreto.',
                                    grammar: 'Kemajuan se refiere al avance o mejora a lo largo del tiempo. Pencapaian destaca un resultado o logro alcanzado. Se puede describir el progreso de un proyecto y después señalar un logro concreto.',
                                    reviewVocabIds: ['a2u36_kesepakatan', 'b1v137', 'b1v129', 'b1v128'],
                                    vocabIds: ['b1v140', 'b1v141'],
                                    exercises: [
                                        { vocabId: 'b1v140', type: 'mc', prompt: '¿Qué significa kemajuan?', options: ['Progreso o avance', 'Acuerdo', 'Riesgo'], answer: 0, explanation: 'Kemajuan significa progreso o avance.' },
                                        { vocabId: 'b1v141', type: 'translate_es_id', prompt: 'Traduce: «Ese logro es importante para el equipo».', answer: 'Pencapaian itu penting bagi tim.', explanation: 'Pencapaian significa logro o consecución.' },
                                        { vocabId: 'b1v140', type: 'order', prompt: 'Ordena: «Vemos progreso en el trabajo».', words: ['pekerjaan.', 'kemajuan', 'melihat', 'Kami', 'dalam'], correctOrder: ['Kami', 'melihat', 'kemajuan', 'dalam', 'pekerjaan.'], explanation: 'Dalam pekerjaan sitúa el progreso en el ámbito del trabajo.' },
                                        { vocabId: 'b1v141', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Pencapaian itu penting bagi seluruh tim.', explanation: 'La frase valora un logro para el equipo completo.' },
                                        { vocabId: 'b1v140', type: 'write', prompt: 'Describe el progreso de una actividad y menciona un logro concreto que ya alcanzaste.', hint: 'Usa kemajuan y pencapaian.', modelAnswer: 'Kami melihat kemajuan dalam pekerjaan. Pencapaian itu penting bagi seluruh tim.', explanation: 'La producción diferencia el avance general de un resultado concreto.' }
                                    ]
                                },
                                {
                                    title: 'Menyelesaikan tareas y objetivos',
                                    objective: 'Explica cómo completas una tarea y alcanzas un resultado en el tiempo previsto.',
                                    grammar: 'Menyelesaikan puede significar terminar una tarea o resolver un asunto. Puede combinarse con tugas para hablar de completar un trabajo y tepat waktu para indicar que se hace a tiempo.',
                                    reviewVocabIds: ['b1v140', 'b1v141', 'b1v115', 'b1v116', 'b1v119'],
                                    vocabIds: ['b1v142'],
                                    exercises: [
                                        { vocabId: 'b1v142', type: 'mc', prompt: '¿Qué significa menyelesaikan tugas?', options: ['Completar una tarea', 'Aplazar una tarea', 'Rechazar una propuesta'], answer: 0, explanation: 'Menyelesaikan tugas significa completar una tarea.' },
                                        { vocabId: 'b1v142', type: 'translate_es_id', prompt: 'Traduce: «Terminamos la tarea a tiempo».', answer: 'Kami menyelesaikan tugas tepat waktu.', explanation: 'Menyelesaikan expresa completar y tepat waktu indica hacerlo a tiempo.' },
                                        { vocabId: 'b1v142', type: 'order', prompt: 'Ordena: «Terminamos el trabajo antes del plazo».', words: ['batas', 'pekerjaan', 'Kami', 'menyelesaikan', 'sebelum', 'waktu.'], correctOrder: ['Kami', 'menyelesaikan', 'pekerjaan', 'sebelum', 'batas', 'waktu.'], explanation: 'Sebelum batas waktu indica que se termina antes del plazo.' },
                                        { vocabId: 'b1v142', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kami menyelesaikan tugas tepat waktu dan mencapai tujuan.', explanation: 'La frase relaciona completar una tarea con alcanzar una meta.' },
                                        { vocabId: 'b1v142', type: 'write', prompt: 'Explica una tarea que completaste, cuándo la terminaste y qué resultado conseguiste.', hint: 'Usa menyelesaikan y vocabulario de metas de unidades anteriores.', modelAnswer: 'Kami menyelesaikan tugas tepat waktu. Kami mencapai tujuan yang sudah direncanakan.', explanation: 'La producción presenta la tarea terminada y el resultado alcanzado.' }
                                    ]
                                },
                                {
                                    title: 'Meningkatkan y mengembangkan',
                                    objective: 'Propón una mejora y explica qué capacidad o resultado quieres desarrollar.',
                                    grammar: 'Meningkatkan expresa mejorar o aumentar un nivel, una calidad o una cantidad. Mengembangkan expresa desarrollar o ampliar una capacidad, idea o actividad. Se pueden combinar para describir un plan de mejora.',
                                    reviewVocabIds: ['b1v140', 'b1v141', 'b1v142', 'b1v117', 'b1v122'],
                                    vocabIds: ['a2u12_meningkatkan', 'a2u12_mengembangkan'],
                                    exercises: [
                                        { vocabId: 'a2u12_meningkatkan', type: 'mc', prompt: '¿Qué significa meningkatkan kualitas pekerjaan?', options: ['Mejorar la calidad del trabajo', 'Posponer el trabajo', 'Negociar un acuerdo'], answer: 0, explanation: 'Meningkatkan expresa mejorar o aumentar.' },
                                        { vocabId: 'a2u12_mengembangkan', type: 'translate_es_id', prompt: 'Traduce: «Desarrollan nuevas capacidades».', answer: 'Mereka mengembangkan kemampuan baru.', explanation: 'Mengembangkan significa desarrollar o ampliar.' },
                                        { vocabId: 'a2u12_meningkatkan', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kami ingin meningkatkan kualitas pekerjaan.', explanation: 'La frase expresa una meta de mejora.' },
                                        { vocabId: 'a2u12_mengembangkan', type: 'write', prompt: 'Escribe un plan de mejora de cuatro frases: indica un avance, un logro, algo que quieres mejorar y una capacidad que deseas desarrollar.', hint: 'Integra kemajuan, pencapaian, meningkatkan y mengembangkan.', modelAnswer: 'Kami melihat kemajuan dalam pekerjaan. Pencapaian itu penting bagi tim. Kami ingin meningkatkan kualitas pekerjaan. Kami juga ingin mengembangkan kemampuan baru.', explanation: 'La producción integra progreso, logro y dos acciones de mejora futura.' }
                                    ]
                                },
                                {
                                    title: 'Aplicar mejoras y revisar el progreso',
                                    objective: 'Relaciona una tarea terminada con un avance y elige qué capacidad conviene mejorar después.',
                                    grammar: 'Compara el resultado alcanzado con el objetivo inicial. Meningkatkan se centra en mejorar un nivel o resultado; mengembangkan, en desarrollar una capacidad. Menyelesaikan permite señalar la tarea que ya se completó.',
                                    reviewVocabIds: ['b1v140', 'b1v141', 'b1v142', 'a2u12_meningkatkan', 'a2u12_mengembangkan'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'a2u12_meningkatkan', type: 'mc', prompt: '¿Qué expresa meningkatkan en «meningkatkan kemampuan»?', options: ["Mejorar o aumentar una capacidad","Terminar una tarea","Reconocer un logro"], answer: 0, explanation: 'Meningkatkan expresa mejorar o aumentar un nivel, una calidad o una cantidad.' },
                                        { vocabId: 'b1v142', type: 'translate_es_id', prompt: 'Traduce: «Terminamos la tarea a tiempo».', answer: 'Kami menyelesaikan tugas tepat waktu.', explanation: 'Menyelesaikan expresa completar una tarea; tepat waktu indica que se hace a tiempo.' },
                                        { vocabId: 'a2u12_mengembangkan', type: 'order', prompt: 'Ordena: «Quiero mejorar mi capacidad».', words: ["kemampuan.","meningkatkan","ingin","Saya"], correctOrder: ["Saya","ingin","meningkatkan","kemampuan."], explanation: 'Ingin introduce el deseo y meningkatkan kemampuan expresa mejorar una capacidad.' },
                                        { vocabId: 'b1v140', type: 'write', prompt: 'Describe un avance, menciona una tarea completada y explica qué capacidad quieres mejorar después.', hint: 'Integra kemajuan, menyelesaikan y meningkatkan.', modelAnswer: 'Kami melihat kemajuan dalam pekerjaan. Kami menyelesaikan tugas tepat waktu. Saya ingin meningkatkan kemampuan saya.', explanation: 'La producción conecta progreso, finalización de una tarea y una meta de mejora.' }
                                    ]
                                },
                                {
                                    "title": "Repaso acumulativo de B1 U33–U37",
                                    "objective": "Recupera vocabulario de problemas, opciones, negociación y comunicación para explicar cómo se resuelve una situación.",
                                    "grammar": "Masalah y hambatan describen dificultades; pilihan y risiko ayudan a evaluar alternativas; kesepakatan y menyetujui expresan acuerdos; mengonfirmasi, menyampaikan y memastikan organizan la comunicación. Relaciona cada palabra con la etapa del proceso.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [
                                        "b1v120",
                                        "b1v121",
                                        "b1v123",
                                        "b1v125",
                                        "b1v127",
                                        "b1v129",
                                        "a2u36_kesepakatan",
                                        "b1v131",
                                        "b1v133",
                                        "b1v137",
                                        "b1v138",
                                        "b1v139"
                                    ],
                                    "exercises": [
                                        {
                                            "vocabId": "b1v120",
                                            "type": "mc",
                                            "prompt": "¿Qué palabra nombra una dificultad o un problema?",
                                            "options": [
                                                "Masalah",
                                                "Solusi",
                                                "Kesepakatan"
                                            ],
                                            "answer": 0,
                                            "explanation": "Masalah significa problema; solusi significa solución."
                                        },
                                        {
                                            "vocabId": "b1v125",
                                            "type": "translate_es_id",
                                            "prompt": "Traduce: «Consideramos las opciones y evaluamos el riesgo».",
                                            "answer": "Kami mempertimbangkan pilihan dan mengevaluasi risiko.",
                                            "explanation": "La frase combina la consideración de opciones con la evaluación del riesgo."
                                        },
                                        {
                                            "vocabId": "a2u36_kesepakatan",
                                            "type": "order",
                                            "prompt": "Ordena: «Ellos aprueban el acuerdo».",
                                            "words": [
                                                "itu.",
                                                "kesepakatan",
                                                "menyetujui",
                                                "Mereka"
                                            ],
                                            "correctOrder": [
                                                "Mereka",
                                                "menyetujui",
                                                "kesepakatan",
                                                "itu."
                                            ],
                                            "explanation": "Menyetujui expresa aprobar o aceptar el acuerdo."
                                        },
                                        {
                                            "vocabId": "b1v137",
                                            "type": "listen",
                                            "prompt": "Escucha y escribe la oración completa.",
                                            "answer": "Kami mengonfirmasi jadwal dan memastikan semua orang memahami.",
                                            "explanation": "La frase reúne la confirmación del horario y la comprobación de que todos comprenden."
                                        }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b1_u38',
                            title: 'Unidad 38: comentarios, críticas y reconocimiento',
                            desc: 'Ofrece comentarios, formula críticas constructivas y reconoce el esfuerzo de otras personas.',
                            grammar: 'Umpan balik significa comentarios o retroalimentación. Kritik es crítica y mengkritik, criticar. Memuji significa elogiar o alabar. Menghargai significa valorar o apreciar y se reutiliza con su ID canónico de A2. Estas formas permiten dar y recibir comentarios con respeto.',
                            vocab: [
                                { id: 'b1v145', idn: 'Umpan balik', esp: 'Comentarios; retroalimentación', ex: 'Saya menerima umpan balik dari guru.', exEsp: 'Recibo comentarios del profesor.' },
                                { id: 'b1v146', idn: 'Kritik', esp: 'Crítica; comentario crítico', ex: 'Kritik itu membantu kami.', exEsp: 'Esa crítica nos ayuda.' },
                                { id: 'b1v147', idn: 'Mengkritik', esp: 'Criticar; hacer una crítica', ex: 'Kita dapat mengkritik ide tanpa menyerang orangnya.', exEsp: 'Podemos criticar la idea sin atacar a la persona.' },
                                { id: 'b1v148', idn: 'Memuji', esp: 'Elogiar; alabar', ex: 'Dia memuji kerja keras tim.', exEsp: 'Él/Ella elogia el esfuerzo del equipo.' },
                                { id: 'a2u26_menghargai', idn: 'menghargai', esp: 'Valorar', ex: 'Saya menghargai pendapat teman.', exEsp: 'Valoro la opinión de mi amigo.' }
                            ],
                            lessons: [
                                {
                                    title: 'Umpan balik y kritik',
                                    objective: 'Identifica comentarios útiles y distingue una crítica de un ataque personal.',
                                    grammar: 'Umpan balik es la retroalimentación que ayuda a revisar un trabajo o una idea. Kritik es una valoración crítica; el contexto y la forma de expresarla determinan si resulta constructiva.',
                                    reviewVocabIds: ['b1v135', 'b1v136', 'b1v137', 'b1v140', 'b1v141'],
                                    vocabIds: ['b1v145', 'b1v146'],
                                    exercises: [
                                        { vocabId: 'b1v145', type: 'mc', prompt: '¿Qué significa umpan balik?', options: ['Comentarios o retroalimentación', 'Acuerdo final', 'Consecuencia'], answer: 0, explanation: 'Umpan balik es la retroalimentación que se ofrece sobre un trabajo o una idea.' },
                                        { vocabId: 'b1v146', type: 'translate_es_id', prompt: 'Traduce: «Esa crítica nos ayuda».', answer: 'Kritik itu membantu kami.', explanation: 'Kritik significa crítica.' },
                                        { vocabId: 'b1v145', type: 'order', prompt: 'Ordena: «Recibo comentarios del profesor».', words: ['guru.', 'umpan balik', 'Saya', 'menerima', 'dari'], correctOrder: ['Saya', 'menerima', 'umpan balik', 'dari', 'guru.'], explanation: 'Menerima umpan balik dari guru expresa recibir retroalimentación del profesor.' },
                                        { vocabId: 'b1v146', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kritik itu membantu kami memperbaiki pekerjaan.', explanation: 'La frase muestra cómo una crítica puede ayudar a mejorar un trabajo.' },
                                        { vocabId: 'b1v145', type: 'write', prompt: 'Describe un comentario que podría ayudar a mejorar un trabajo y explica por qué sería útil.', hint: 'Usa umpan balik y kritik.', modelAnswer: 'Saya menerima umpan balik dari guru. Kritik itu membantu kami memperbaiki pekerjaan.', explanation: 'La producción presenta la retroalimentación y su utilidad.' }
                                    ]
                                },
                                {
                                    title: 'Mengkritik y memuji',
                                    objective: 'Formula una crítica respetuosa y reconoce algo que otra persona hizo bien.',
                                    grammar: 'Mengkritik es el verbo derivado de kritik y expresa hacer una crítica. Memuji expresa elogiar o reconocer una cualidad o acción positiva. Una conversación equilibrada puede señalar algo que mejorar y algo que merece reconocimiento.',
                                    reviewVocabIds: ['b1v145', 'b1v146', 'b1v135', 'b1v136'],
                                    vocabIds: ['b1v147', 'b1v148'],
                                    exercises: [
                                        { vocabId: 'b1v147', type: 'mc', prompt: '¿Qué significa mengkritik?', options: ['Criticar o hacer una crítica', 'Elogiar', 'Confirmar información'], answer: 0, explanation: 'Mengkritik significa criticar.' },
                                        { vocabId: 'b1v148', type: 'translate_es_id', prompt: 'Traduce: «Él/Ella elogia el esfuerzo del equipo».', answer: 'Dia memuji kerja keras tim.', explanation: 'Memuji significa elogiar o alabar.' },
                                        { vocabId: 'b1v147', type: 'order', prompt: 'Ordena: «Podemos criticar la idea sin atacar a la persona».', words: ['orangnya.', 'ide', 'mengkritik', 'dapat', 'Kita', 'tanpa', 'menyerang'], correctOrder: ['Kita', 'dapat', 'mengkritik', 'ide', 'tanpa', 'menyerang', 'orangnya.'], explanation: 'Tanpa menyerang orangnya limita la crítica a la idea y evita atacar a la persona.' },
                                        { vocabId: 'b1v148', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Dia memuji kerja keras tim setelah proyek selesai.', explanation: 'La frase reconoce el esfuerzo del equipo al terminar un proyecto.' },
                                        { vocabId: 'b1v148', type: 'write', prompt: 'Escribe dos frases sobre un proyecto: una crítica respetuosa y un elogio concreto.', hint: 'Integra mengkritik y memuji.', modelAnswer: 'Kita dapat mengkritik ide tanpa menyerang orangnya. Dia memuji kerja keras tim.', explanation: 'La producción combina una crítica centrada en la idea y un reconocimiento positivo.' }
                                    ]
                                },
                                {
                                    title: 'Menghargai las opiniones',
                                    objective: 'Explica cómo valorar los comentarios y opiniones de otras personas.',
                                    grammar: 'Menghargai significa valorar o apreciar. Puede tomar como objeto una opinión, un esfuerzo o una contribución. En una conversación, menghargai pendapat orang lain expresa respeto por la opinión ajena.',
                                    reviewVocabIds: ['b1v145', 'b1v146', 'b1v147', 'b1v148', 'a2u36_kesepakatan'],
                                    vocabIds: ['a2u26_menghargai'],
                                    exercises: [
                                        { vocabId: 'a2u26_menghargai', type: 'mc', prompt: '¿Qué significa menghargai?', options: ['Valorar o apreciar', 'Criticar', 'Posponer'], answer: 0, explanation: 'Menghargai significa valorar o apreciar.' },
                                        { vocabId: 'a2u26_menghargai', type: 'translate_es_id', prompt: 'Traduce: «Valoro la opinión de mi amigo».', answer: 'Saya menghargai pendapat teman.', explanation: 'Menghargai expresa valorar o apreciar.' },
                                        { vocabId: 'a2u26_menghargai', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kita harus menghargai pendapat orang lain.', explanation: 'La frase expresa respeto por las opiniones de otras personas.' },
                                        { vocabId: 'a2u26_menghargai', type: 'write', prompt: 'Escribe un mensaje breve en cuatro frases: recibe un comentario, responde con respeto, reconoce una contribución y explica cómo valorarás la opinión de otra persona.', hint: 'Integra umpan balik, memuji y menghargai.', modelAnswer: 'Saya menerima umpan balik dari teman. Saya menanggapi komentar itu dengan baik. Dia memuji kerja keras tim. Kita harus menghargai pendapat orang lain.', explanation: 'La producción integra recibir comentarios, responder y valorar las opiniones ajenas.' }
                                    ]
                                }
                            ,
                                {
                                    title: 'Responder a los comentarios con acciones concretas',
                                    objective: 'Explica cómo recibes una observación y la conviertes en una mejora concreta.',
                                    grammar: 'Umpan balik es la retroalimentación recibida. Menghargai permite mostrar que valoras la opinión; memperbaiki describe la acción posterior de corregir o mejorar un trabajo.',
                                    reviewVocabIds: ['b1v145', 'b1v146', 'b1v147', 'b1v148', 'a2u26_menghargai'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v145', type: 'mc', prompt: '¿Qué es umpan balik?', options: ["Retroalimentación sobre un trabajo o una idea","Un acuerdo definitivo","Una costumbre regional"], answer: 0, explanation: 'Umpan balik significa comentarios o retroalimentación.' },
                                        { vocabId: 'b1v145', type: 'translate_es_id', prompt: 'Traduce: «Recibo comentarios del profesor».', answer: 'Saya menerima umpan balik dari guru.', explanation: 'Menerima umpan balik expresa recibir comentarios o retroalimentación.' },
                                        { vocabId: 'a2u26_menghargai', type: 'order', prompt: 'Ordena: «Valoro la opinión de mi amigo».', words: ["teman.","pendapat","menghargai","Saya"], correctOrder: ["Saya","menghargai","pendapat","teman."], explanation: 'Menghargai pendapat teman expresa valorar la opinión de un amigo.' },
                                        { vocabId: 'b1v146', type: 'write', prompt: 'Escribe una respuesta breve a un comentario: agradece la observación y explica qué mejorarás.', hint: 'Usa umpan balik, menghargai y memperbaiki.', modelAnswer: 'Saya menerima umpan balik dari guru. Saya menghargai pendapat itu. Saya ingin memperbaiki pekerjaan saya.', explanation: 'La producción pasa de recibir comentarios a valorar la opinión y actuar.' }
                                    ]
                                },
                                {
                                    title: 'Equilibrar crítica y reconocimiento',
                                    objective: 'Formula una observación respetuosa y reconoce una contribución positiva.',
                                    grammar: 'Mengkritik se dirige a una idea o trabajo, no necesariamente a la persona. Memuji reconoce una acción positiva. Menghargai ayuda a mantener el respeto durante el intercambio.',
                                    reviewVocabIds: ['b1v145', 'b1v146', 'b1v147', 'b1v148', 'a2u26_menghargai'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v147', type: 'mc', prompt: '¿Cuál es el enfoque más respetuoso al usar mengkritik?', options: ["Comentar la idea sin atacar a la persona","Insultar a quien presenta la idea","Ignorar toda observación"], answer: 0, explanation: 'La crítica constructiva se centra en la idea, no en un ataque personal.' },
                                        { vocabId: 'b1v147', type: 'translate_es_id', prompt: 'Traduce: «Podemos criticar la idea sin atacar a la persona».', answer: 'Kita dapat mengkritik ide tanpa menyerang orangnya.', explanation: 'Mengkritik ide limita la crítica a la idea; tanpa menyerang orangnya evita el ataque personal.' },
                                        { vocabId: 'b1v148', type: 'order', prompt: 'Ordena: «Él/Ella elogia el esfuerzo del equipo».', words: ["tim.","kerja keras","memuji","Dia"], correctOrder: ["Dia","memuji","kerja keras","tim."], explanation: 'Memuji kerja keras tim expresa reconocer el esfuerzo del equipo.' },
                                        { vocabId: 'b1v148', type: 'write', prompt: 'Escribe dos frases: una crítica centrada en una idea y un reconocimiento concreto del esfuerzo.', hint: 'Integra mengkritik y memuji.', modelAnswer: 'Kita dapat mengkritik ide tanpa menyerang orangnya. Dia memuji kerja keras tim.', explanation: 'La producción combina una observación respetuosa y un elogio.' }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b1_u39',
                            title: 'Unidad 39: hechos, pruebas y conclusiones',
                            desc: 'Distingue hechos de opiniones, presenta pruebas y formula conclusiones basadas en información.',
                            grammar: 'Bukti significa prueba o evidencia y fakta, hecho o dato. Berdasarkan significa basado en o de acuerdo con. Membuktikan expresa demostrar algo con pruebas; menyimpulkan, extraer una conclusión. Estas formas permiten sostener una idea con información y explicar cómo se llega a una conclusión.',
                            vocab: [
                                { id: 'b1v149', idn: 'Bukti', esp: 'Prueba; evidencia', ex: 'Kami membutuhkan bukti yang jelas.', exEsp: 'Necesitamos pruebas claras.' },
                                { id: 'b1v150', idn: 'Fakta', esp: 'Hecho; dato', ex: 'Fakta itu berbeda dari pendapat.', exEsp: 'Ese hecho es distinto de una opinión.' },
                                { id: 'b1v151', idn: 'Berdasarkan', esp: 'Basado en; de acuerdo con', ex: 'Bukti itu berdasarkan fakta.', exEsp: 'Esa decisión se basa en hechos.' },
                                { id: 'b1v152', idn: 'Membuktikan', esp: 'Demostrar; probar', ex: 'Data itu membuktikan bahwa rencana itu berhasil.', exEsp: 'Esos datos demuestran que el plan funcionó.' },
                                { id: 'b1v153', idn: 'Menyimpulkan', esp: 'Concluir; sacar una conclusión', ex: 'Kami menyimpulkan bahwa rencana itu berhasil.', exEsp: 'Concluimos que ese plan tuvo éxito.' }
                            ],
                            lessons: [
                                {
                                    title: 'Bukti y fakta',
                                    objective: 'Distingue una prueba de un hecho y explica por qué se necesita evidencia.',
                                    grammar: 'Bukti es la información o evidencia que sirve para respaldar una afirmación. Fakta es un hecho o dato. Una opinión puede apoyarse en hechos y pruebas, pero no son lo mismo.',
                                    reviewVocabIds: ['b1v145', 'b1v146', 'b1v140', 'b1v141', 'b1v128'],
                                    vocabIds: ['b1v149', 'b1v150'],
                                    exercises: [
                                        { vocabId: 'b1v149', type: 'mc', prompt: '¿Qué significa bukti?', options: ['Prueba o evidencia', 'Opinión', 'Costumbre'], answer: 0, explanation: 'Bukti significa prueba o evidencia.' },
                                        { vocabId: 'b1v150', type: 'translate_es_id', prompt: 'Traduce: «Ese hecho es distinto de una opinión».', answer: 'Fakta itu berbeda dari pendapat.', explanation: 'Fakta significa hecho o dato.' },
                                        { vocabId: 'b1v149', type: 'order', prompt: 'Ordena: «Necesitamos pruebas claras».', words: ['jelas.', 'bukti', 'membutuhkan', 'Kami', 'yang'], correctOrder: ['Kami', 'membutuhkan', 'bukti', 'yang', 'jelas.'], explanation: 'Yang jelas describe el tipo de evidencia que se necesita.' },
                                        { vocabId: 'b1v150', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Fakta itu berbeda dari pendapat pribadi.', explanation: 'La frase contrasta un hecho con una opinión personal.' },
                                        { vocabId: 'b1v149', type: 'write', prompt: 'Presenta una afirmación y explica qué evidencia o qué hechos necesitarías para respaldarla.', hint: 'Usa bukti y fakta.', modelAnswer: 'Kami membutuhkan bukti yang jelas. Fakta itu berbeda dari pendapat pribadi.', explanation: 'La producción distingue evidencia y hechos de una opinión.' }
                                    ]
                                },
                                {
                                    title: 'Berdasarkan y membuktikan',
                                    objective: 'Explica en qué información se basa una afirmación y cómo se puede demostrar.',
                                    grammar: 'Berdasarkan introduce la base o fuente de una afirmación: berdasarkan fakta, basado en hechos. Membuktikan expresa demostrar o probar que algo es cierto mediante evidencia.',
                                    reviewVocabIds: ['b1v149', 'b1v150', 'b1v126'],
                                    vocabIds: ['b1v151', 'b1v152'],
                                    exercises: [
                                        { vocabId: 'b1v151', type: 'mc', prompt: '¿Qué expresa berdasarkan?', options: ['Basado en o de acuerdo con', 'En contra de', 'A pesar de'], answer: 0, explanation: 'Berdasarkan indica la base o fundamento de algo.' },
                                        { vocabId: 'b1v152', type: 'translate_es_id', prompt: 'Traduce: «Esos datos demuestran que el plan funcionó».', answer: 'Data itu membuktikan bahwa rencana itu berhasil.', explanation: 'Membuktikan significa demostrar o probar.' },
                                        { vocabId: 'b1v151', type: 'order', prompt: 'Ordena: «Esa decisión se basa en hechos».', words: ['fakta.', 'berdasarkan', 'Keputusan', 'itu'], correctOrder: ['Keputusan', 'itu', 'berdasarkan', 'fakta.'], explanation: 'Berdasarkan fakta explica en qué se fundamenta la decisión.' },
                                        { vocabId: 'b1v152', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Data itu membuktikan bahwa rencana itu berhasil.', explanation: 'La frase presenta datos como evidencia de un cambio.' },
                                        { vocabId: 'b1v152', type: 'write', prompt: 'Escribe dos frases: indica en qué hechos se basa una afirmación y qué datos podrían demostrarla.', hint: 'Integra berdasarkan y membuktikan.', modelAnswer: 'Keputusan itu berdasarkan fakta. Data itu membuktikan bahwa rencana itu berhasil.', explanation: 'La producción conecta una base factual con la evidencia que la demuestra.' }
                                    ]
                                },
                                {
                                    title: 'Menyimpulkan a partir de pruebas',
                                    objective: 'Formula una conclusión sencilla y explica qué información la respalda.',
                                    grammar: 'Menyimpulkan expresa llegar a una conclusión a partir de datos, hechos o pruebas. Puede introducirse una conclusión con bahwa para presentar su contenido.',
                                    reviewVocabIds: ['b1v149', 'b1v150', 'b1v151', 'b1v152', 'b1v140'],
                                    vocabIds: ['b1v153'],
                                    exercises: [
                                        { vocabId: 'b1v153', type: 'mc', prompt: '¿Qué significa menyimpulkan?', options: ['Concluir o sacar una conclusión', 'Rechazar una propuesta', 'Dar prioridad a una tarea'], answer: 0, explanation: 'Menyimpulkan significa concluir o sacar una conclusión.' },
                                        { vocabId: 'b1v153', type: 'translate_es_id', prompt: 'Traduce: «Concluimos que ese plan tuvo éxito».', answer: 'Kami menyimpulkan bahwa rencana itu berhasil.', explanation: 'Menyimpulkan introduce una conclusión.' },
                                        { vocabId: 'b1v153', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kami menyimpulkan bahwa rencana itu berhasil berdasarkan data.', explanation: 'La frase presenta una conclusión y la base que la respalda.' },
                                        { vocabId: 'b1v153', type: 'write', prompt: 'Escribe un resumen de cuatro frases: presenta un hecho, menciona una prueba, explica qué demuestra y formula una conclusión.', hint: 'Integra fakta, bukti, membuktikan y menyimpulkan.', modelAnswer: 'Fakta itu berbeda dari pendapat pribadi. Kami membutuhkan bukti yang jelas. Data itu membuktikan bahwa rencana itu berhasil. Kami menyimpulkan bahwa rencana itu berhasil.', explanation: 'La producción sigue la secuencia de hecho, evidencia, demostración y conclusión.' }
                                    ]
                                }
                            ,
                                {
                                    title: 'Organizar la evidencia antes de concluir',
                                    objective: 'Ordena hechos y pruebas para explicar por qué una afirmación merece confianza.',
                                    grammar: 'Fakta identifica un hecho o dato; bukti es la evidencia que lo respalda. Berdasarkan introduce la base de una afirmación. Distinguir estos elementos evita presentar una opinión como si fuera un hecho probado.',
                                    reviewVocabIds: ['b1v149', 'b1v150', 'b1v151', 'b1v152'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v150', type: 'mc', prompt: '¿Qué distingue fakta de bukti?', options: ["Fakta es un hecho; bukti es la evidencia que respalda una afirmación","Fakta es una opinión; bukti es un saludo","Ambas palabras significan acuerdo"], answer: 0, explanation: 'Fakta significa hecho o dato; bukti significa prueba o evidencia.' },
                                        { vocabId: 'b1v150', type: 'translate_es_id', prompt: 'Traduce: «Ese hecho es distinto de una opinión».', answer: 'Fakta itu berbeda dari pendapat.', explanation: 'Fakta itu berbeda dari pendapat contrasta un hecho con una opinión.' },
                                        { vocabId: 'b1v149', type: 'order', prompt: 'Ordena: «Necesitamos pruebas claras».', words: ["jelas.","bukti","membutuhkan","Kami","yang"], correctOrder: ["Kami","membutuhkan","bukti","yang","jelas."], explanation: 'Yang jelas describe el tipo de evidencia que se necesita.' },
                                        { vocabId: 'b1v149', type: 'write', prompt: 'Presenta un hecho y explica qué evidencia necesitarías para respaldar una afirmación relacionada.', hint: 'Usa fakta y bukti.', modelAnswer: 'Fakta itu berbeda dari pendapat. Kami membutuhkan bukti yang jelas.', explanation: 'La producción diferencia un dato de la evidencia necesaria para sostener una afirmación.' }
                                    ]
                                },
                                {
                                    title: 'Comunicar conclusiones con fundamento',
                                    objective: 'Explica qué demuestran unos datos y presenta una conclusión basada en ellos.',
                                    grammar: 'Membuktikan expresa demostrar algo mediante pruebas. Menyimpulkan expresa llegar a una conclusión; puede introducir el contenido con bahwa. Berdasarkan señala la información en la que se apoya la conclusión.',
                                    reviewVocabIds: ['b1v149', 'b1v150', 'b1v151', 'b1v152', 'b1v153'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v153', type: 'mc', prompt: '¿Qué expresa menyimpulkan?', options: ["Llegar a una conclusión","Recibir comentarios","Adaptarse a un entorno"], answer: 0, explanation: 'Menyimpulkan significa concluir o sacar una conclusión.' },
                                        { vocabId: 'b1v153', type: 'translate_es_id', prompt: 'Traduce: «Concluimos que ese plan tuvo éxito».', answer: 'Kami menyimpulkan bahwa rencana itu berhasil.', explanation: 'Menyimpulkan introduce la conclusión y bahwa presenta su contenido.' },
                                        { vocabId: 'b1v152', type: 'order', prompt: 'Ordena: «Esos datos demuestran que el plan funcionó».', words: ["berhasil.","membuktikan","rencana","bahwa","Data","itu"], correctOrder: ["Data","itu","membuktikan","bahwa","rencana","berhasil."], explanation: 'Membuktikan bahwa introduce lo que los datos demuestran.' },
                                        { vocabId: 'b1v153', type: 'write', prompt: 'Resume en tres pasos: menciona los datos, explica qué demuestran y formula una conclusión.', hint: 'Integra data, membuktikan y menyimpulkan.', modelAnswer: 'Data itu membuktikan bahwa rencana itu berhasil. Kami menyimpulkan bahwa rencana itu berhasil berdasarkan data.', explanation: 'La producción conecta evidencia, demostración y conclusión.' }
                                    ]
                                }
                            ]
                        }
];
units.forEach((unit,index)=>{ unit.unitNumber=37+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1=root.GUARDI_CURRICULUM_BLOCKS.id.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1['37-39']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
