(function(root){
'use strict';
const units = [
{
                            id: 'b1_u31',
                            title: 'Unidad 31: pasos, preparación y decisiones',
                            desc: 'Organiza una meta en pasos, prepara lo necesario y expresa decisiones para avanzar.',
                            grammar: 'Langkah significa paso o etapa. Target es una meta concreta o cifra objetivo. Mencapai significa alcanzar; mempersiapkan, preparar; memutuskan, decidir. Estas formas permiten explicar cómo una meta se convierte en acciones concretas.',
                            vocab: [
                                { id: 'b1v110', idn: 'Langkah', esp: 'Paso; etapa', ex: 'Langkah pertama adalah membuat rencana.', exEsp: 'El primer paso es hacer un plan.' },
                                { id: 'b1v111', idn: 'Target', esp: 'Meta; objetivo concreto', ex: 'Target saya adalah membaca sepuluh buku.', exEsp: 'Mi meta es leer diez libros.' },
                                { id: 'b1v112', idn: 'Mencapai', esp: 'Alcanzar; lograr', ex: 'Saya ingin mencapai tujuan saya.', exEsp: 'Quiero alcanzar mi objetivo.' },
                                { id: 'b1v113', idn: 'Mempersiapkan', esp: 'Preparar', ex: 'Saya mempersiapkan semua bahan.', exEsp: 'Preparo todos los materiales.' },
                                { id: 'b1v114', idn: 'Memutuskan', esp: 'Decidir; tomar una decisión', ex: 'Kami memutuskan untuk mulai besok.', exEsp: 'Decidimos empezar mañana.' }
                            ],
                            lessons: [
                                {
                                    title: 'Langkah y target',
                                    objective: 'Divide una meta en pasos y formula un objetivo concreto.',
                                    grammar: 'Langkah puede referirse a un paso de un proceso o a una etapa. Target presenta una meta concreta que puede servir para orientar los pasos siguientes.',
                                    reviewVocabIds: ['b1v105', 'b1v106', 'b1v109'],
                                    vocabIds: ['b1v110', 'b1v111'],
                                    exercises: [
                                        { vocabId: 'b1v110', type: 'mc', prompt: '¿Qué palabra significa «paso» o «etapa»?', options: ['Langkah', 'Target', 'Membaca'], answer: 0, explanation: 'Langkah significa paso o etapa.' },
                                        { vocabId: 'b1v111', type: 'translate_es_id', prompt: 'Traduce: «Mi meta es leer diez libros».', answer: 'Target saya adalah membaca sepuluh buku.', explanation: 'Target presenta una meta concreta.' },
                                        { vocabId: 'b1v110', type: 'order', prompt: 'Ordena: «El primer paso es hacer un plan».', words: ['membuat', 'Langkah', 'rencana.', 'adalah', 'pertama'], correctOrder: ['Langkah', 'pertama', 'adalah', 'membuat', 'rencana.'], explanation: 'Langkah pertama nombra la primera etapa del proceso.' },
                                        { vocabId: 'b1v111', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Target saya adalah membaca sepuluh buku.', explanation: 'La frase expresa una meta cuantificable.' },
                                        { vocabId: 'b1v110', type: 'write', prompt: 'Explica una meta en tres pasos. Usa langkah y menciona un target concreto.', hint: 'Puedes hablar de estudiar, leer, viajar o ahorrar.', modelAnswer: 'Langkah pertama adalah membuat rencana. Langkah kedua adalah belajar setiap hari. Target saya adalah membaca satu buku.', explanation: 'Langkah organiza el proceso y target concreta la meta.' }
                                    ]
                                },
                                {
                                    title: 'Mencapai y mempersiapkan',
                                    objective: 'Explica qué quieres alcanzar y qué preparas para conseguirlo.',
                                    grammar: 'Mencapai expresa llegar a un objetivo o conseguir un resultado. Mempersiapkan expresa preparar algo con antelación. Ambos verbos permiten relacionar una acción concreta con una meta.',
                                    reviewVocabIds: ['b1v110', 'b1v111', 'b1v109'],
                                    vocabIds: ['b1v112', 'b1v113'],
                                    exercises: [
                                        { vocabId: 'b1v112', type: 'mc', prompt: '¿Qué verbo significa «alcanzar o lograr»?', options: ['Mencapai', 'Mempersiapkan', 'Memutuskan'], answer: 0, explanation: 'Mencapai significa alcanzar o lograr.' },
                                        { vocabId: 'b1v113', type: 'translate_es_id', prompt: 'Traduce: «Preparo todos los materiales».', answer: 'Saya mempersiapkan semua bahan.', explanation: 'Mempersiapkan expresa la acción de preparar los materiales.' },
                                        { vocabId: 'b1v112', type: 'order', prompt: 'Ordena: «Quiero alcanzar mi objetivo».', words: ['tujuan', 'mencapai', 'Saya', 'ingin', 'saya.'], correctOrder: ['Saya', 'ingin', 'mencapai', 'tujuan', 'saya.'], explanation: 'Ingin introduce el deseo y mencapai expresa alcanzar la meta.' },
                                        { vocabId: 'b1v113', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Saya mempersiapkan semua bahan.', explanation: 'La frase expresa la preparación necesaria.' },
                                        { vocabId: 'b1v113', type: 'write', prompt: 'Escribe tres frases sobre cómo te preparas para alcanzar una meta.', hint: 'Usa mempersiapkan y menciona materiales, tiempo o actividades.', modelAnswer: 'Saya mempersiapkan semua bahan. Saya mempersiapkan waktu untuk belajar. Dengan persiapan itu, saya ingin mencapai tujuan saya.', explanation: 'La producción conecta preparación y logro de una meta.' }
                                    ]
                                },
                                {
                                    title: 'Memutuskan y planificar el siguiente paso',
                                    objective: 'Expresa una decisión y explica cómo se conecta con tu plan y tu meta.',
                                    grammar: 'Memutuskan significa decidir o tomar una decisión. Puede combinarse con untuk para expresar la acción decidida. En una explicación completa, la decisión puede presentarse como el siguiente paso de un plan.',
                                    reviewVocabIds: ['b1v105', 'b1v106', 'b1v110', 'b1v112', 'b1v113'],
                                    vocabIds: ['b1v114'],
                                    exercises: [
                                        { vocabId: 'b1v114', type: 'mc', prompt: '¿Qué significa memutuskan?', options: ['Decidir', 'Alcanzar', 'Preparar'], answer: 0, explanation: 'Memutuskan significa decidir o tomar una decisión.' },
                                        { vocabId: 'b1v114', type: 'translate_es_id', prompt: 'Traduce: «Decidimos empezar mañana».', answer: 'Kami memutuskan untuk mulai besok.', explanation: 'Memutuskan expresa la decisión y untuk introduce la acción decidida.' },
                                        { vocabId: 'b1v114', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kami memutuskan untuk mulai besok.', explanation: 'La frase presenta una decisión sobre el inicio de una actividad.' },
                                        { vocabId: 'b1v114', type: 'write', prompt: 'Escribe un mini-plan de cuatro frases: indica una meta, un paso, una preparación y una decisión concreta para seguir avanzando.', hint: 'Integra tujuan, langkah, mempersiapkan y memutuskan.', modelAnswer: 'Tujuan saya adalah belajar lebih banyak. Langkah pertama adalah membuat rencana. Saya mempersiapkan waktu untuk belajar. Saya memutuskan untuk mulai besok.', explanation: 'La producción organiza una meta, un paso, una preparación y una decisión.' }
                                    ]
                                },
                                {
                                    "title": "Secuenciar pasos hacia una meta",
                                    "objective": "Organiza una meta en pasos y formula un objetivo concreto que puedas seguir.",
                                    "grammar": "Langkah presenta una etapa o paso de un proceso. Target concreta el resultado que quieres alcanzar. Puedes presentar el primer paso y después explicar cuál es tu target.",
                                    "reviewVocabIds": [
                                        "b1v105",
                                        "b1v106",
                                        "b1v110",
                                        "b1v111"
                                    ],
                                    "vocabIds": [],
                                    "exercises": [
                                        {
                                            "vocabId": "b1v110",
                                            "type": "mc",
                                            "prompt": "¿Qué palabra nombra una etapa o acción dentro de un proceso?",
                                            "options": [
                                                "Langkah",
                                                "Target",
                                                "Mempersiapkan"
                                            ],
                                            "answer": 0,
                                            "explanation": "Langkah significa paso o etapa."
                                        },
                                        {
                                            "vocabId": "b1v111",
                                            "type": "translate_es_id",
                                            "prompt": "Traduce: «Mi meta es leer diez libros».",
                                            "answer": "Target saya adalah membaca sepuluh buku.",
                                            "explanation": "Target presenta un objetivo concreto."
                                        },
                                        {
                                            "vocabId": "b1v110",
                                            "type": "order",
                                            "prompt": "Ordena: «Mi primer paso es estudiar cada día».",
                                            "words": [
                                                "setiap hari.",
                                                "pertama",
                                                "Langkah",
                                                "saya",
                                                "adalah",
                                                "belajar"
                                            ],
                                            "correctOrder": [
                                                "Langkah",
                                                "pertama",
                                                "saya",
                                                "adalah",
                                                "belajar",
                                                "setiap hari."
                                            ],
                                            "explanation": "Langkah pertama identifica la primera etapa del proceso."
                                        },
                                        {
                                            "vocabId": "b1v111",
                                            "type": "write",
                                            "prompt": "Escribe cuatro frases: presenta un target y divídelo en dos o tres pasos.",
                                            "hint": "Usa target y langkah; puedes describir un plan de estudio.",
                                            "modelAnswer": "Target saya adalah berbicara lebih lancar. Langkah pertama saya adalah belajar setiap hari. Langkah kedua saya adalah membaca satu buku. Saya ingin mencapai target itu.",
                                            "explanation": "La producción convierte un objetivo en pasos concretos."
                                        }
                                    ]
                                },
                                {
                                    "title": "Preparar y decidir el siguiente paso",
                                    "objective": "Explica qué preparas y qué decisión tomas para continuar hacia una meta.",
                                    "grammar": "Mempersiapkan expresa preparar algo con antelación. Memutuskan expresa tomar una decisión; puede combinarse con untuk para introducir la acción decidida. Ambas formas conectan la preparación con el siguiente paso.",
                                    "reviewVocabIds": [
                                        "b1v105",
                                        "b1v106",
                                        "b1v110",
                                        "b1v111",
                                        "b1v112",
                                        "b1v113",
                                        "b1v114"
                                    ],
                                    "vocabIds": [],
                                    "exercises": [
                                        {
                                            "vocabId": "b1v113",
                                            "type": "mc",
                                            "prompt": "¿Qué acción expresa mempersiapkan?",
                                            "options": [
                                                "Preparar algo con antelación",
                                                "Dar prioridad a una tarea",
                                                "Posponer una decisión"
                                            ],
                                            "answer": 0,
                                            "explanation": "Mempersiapkan significa preparar."
                                        },
                                        {
                                            "vocabId": "b1v114",
                                            "type": "translate_es_id",
                                            "prompt": "Traduce: «Preparo todos los materiales».",
                                            "answer": "Saya mempersiapkan semua bahan.",
                                            "explanation": "Mempersiapkan expresa la preparación y memutuskan la decisión."
                                        },
                                        {
                                            "vocabId": "b1v114",
                                            "type": "order",
                                            "prompt": "Ordena: «Decidimos empezar mañana».",
                                            "words": [
                                                "besok.",
                                                "untuk",
                                                "Kami",
                                                "memutuskan",
                                                "mulai"
                                            ],
                                            "correctOrder": [
                                                "Kami",
                                                "memutuskan",
                                                "untuk",
                                                "mulai",
                                                "besok."
                                            ],
                                            "explanation": "Memutuskan untuk introduce la acción que se ha decidido."
                                        },
                                        {
                                            "vocabId": "b1v113",
                                            "type": "write",
                                            "prompt": "Escribe cuatro frases sobre una meta: indica qué preparas, qué paso seguirás y qué has decidido hacer.",
                                            "hint": "Integra mempersiapkan, langkah, target y memutuskan.",
                                            "modelAnswer": "Target saya adalah belajar lebih banyak. Saya mempersiapkan semua bahan. Langkah berikutnya adalah belajar setiap hari. Saya memutuskan untuk mulai besok.",
                                            "explanation": "La producción conecta objetivo, preparación, siguiente paso y decisión."
                                        }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b1_u32',
                            title: 'Unidad 32: prioridades, horarios y organización',
                            desc: 'Ordena prioridades, organiza un horario y decide qué hacer primero o dejar para después.',
                            grammar: 'Prioritas significa prioridad y jadwal, horario o calendario. Mengatur expresa organizar o gestionar algo; menunda, posponer; mendahulukan, dar prioridad a algo o alguien. Estas formas permiten explicar cómo se organiza el tiempo y por qué una tarea se atiende antes que otra.',
                            vocab: [
                                { id: 'b1v115', idn: 'Prioritas', esp: 'Prioridad', ex: 'Kesehatan adalah prioritas saya.', exEsp: 'La salud es mi prioridad.' },
                                { id: 'b1v116', idn: 'Jadwal', esp: 'Horario; calendario', ex: 'Saya membuat jadwal belajar.', exEsp: 'Hago un horario de estudio.' },
                                { id: 'b1v117', idn: 'Mengatur', esp: 'Organizar; gestionar; arreglar', ex: 'Saya mengatur waktu dengan baik.', exEsp: 'Organizo bien el tiempo.' },
                                { id: 'b1v118', idn: 'Menunda', esp: 'Posponer; aplazar', ex: 'Jangan menunda pekerjaan penting.', exEsp: 'No pospongas el trabajo importante.' },
                                { id: 'b1v119', idn: 'Mendahulukan', esp: 'Dar prioridad a; poner primero', ex: 'Kita harus mendahulukan tugas penting.', exEsp: 'Debemos dar prioridad a las tareas importantes.' }
                            ],
                            lessons: [
                                {
                                    title: 'Prioritas y jadwal',
                                    objective: 'Identifica qué es prioritario y presenta un horario sencillo.',
                                    grammar: 'Prioritas nombra aquello que recibe mayor atención. Jadwal organiza actividades según el tiempo. Se puede hablar de una prioridad personal y de un jadwal para cumplirla.',
                                    reviewVocabIds: ['b1v105', 'b1v106', 'b1v110', 'b1v111'],
                                    vocabIds: ['b1v115', 'b1v116'],
                                    exercises: [
                                        { vocabId: 'b1v115', type: 'mc', prompt: '¿Qué palabra significa «prioridad»?', options: ['Prioritas', 'Jadwal', 'Menunda'], answer: 0, explanation: 'Prioritas significa prioridad.' },
                                        { vocabId: 'b1v116', type: 'translate_es_id', prompt: 'Traduce: «Hago un horario de estudio».', answer: 'Saya membuat jadwal belajar.', explanation: 'Jadwal es un horario o calendario.' },
                                        { vocabId: 'b1v115', type: 'order', prompt: 'Ordena: «La salud es mi prioridad».', words: ['saya.', 'prioritas', 'Kesehatan', 'adalah'], correctOrder: ['Kesehatan', 'adalah', 'prioritas', 'saya.'], explanation: 'La estructura presenta primero el tema y después lo identifica como prioridad.' },
                                        { vocabId: 'b1v116', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Saya membuat jadwal belajar setiap minggu.', explanation: 'La oración presenta un horario de estudio semanal.' },
                                        { vocabId: 'b1v115', type: 'write', prompt: 'Escribe dos frases: indica una prioridad personal y explica qué horario te ayudará a atenderla.', hint: 'Usa prioritas y jadwal.', modelAnswer: 'Belajar adalah prioritas saya. Saya membuat jadwal belajar setiap malam.', explanation: 'La primera frase identifica la prioridad y la segunda organiza el tiempo.' }
                                    ]
                                },
                                {
                                    title: 'Mengatur y menunda',
                                    objective: 'Explica cómo organizas tus actividades y cuándo aplazas una tarea.',
                                    grammar: 'Mengatur expresa organizar o gestionar algo, como el tiempo o las actividades. Menunda expresa aplazar una acción. Puede contrastarse una buena organización con la decisión de posponer una tarea no urgente.',
                                    reviewVocabIds: ['b1v115', 'b1v116', 'b1v105', 'b1v110'],
                                    vocabIds: ['b1v117', 'b1v118'],
                                    exercises: [
                                        { vocabId: 'b1v117', type: 'mc', prompt: 'En «Saya mengatur waktu», ¿qué expresa mengatur?', options: ['Organizar o gestionar', 'Alcanzar una meta', 'Tomar una decisión'], answer: 0, explanation: 'Mengatur puede expresar organizar o gestionar algo.' },
                                        { vocabId: 'b1v118', type: 'translate_es_id', prompt: 'Traduce: «No pospongas el trabajo importante».', answer: 'Jangan menunda pekerjaan penting.', explanation: 'Menunda significa posponer o aplazar.' },
                                        { vocabId: 'b1v117', type: 'order', prompt: 'Ordena: «Organizo bien mi tiempo».', words: ['baik.', 'waktu', 'Saya', 'mengatur', 'dengan'], correctOrder: ['Saya', 'mengatur', 'waktu', 'dengan', 'baik.'], explanation: 'Mengatur toma como objeto waktu y dengan baik describe cómo se organiza.' },
                                        { vocabId: 'b1v118', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Saya tidak ingin menunda pekerjaan penting.', explanation: 'La frase expresa que no se desea aplazar una tarea importante.' },
                                        { vocabId: 'b1v118', type: 'write', prompt: 'Describe una tarea que no conviene aplazar y explica cómo organizarás tu tiempo para terminarla.', hint: 'Integra mengatur y menunda.', modelAnswer: 'Saya mengatur waktu untuk tugas. Saya tidak ingin menunda pekerjaan penting.', explanation: 'La producción relaciona organización del tiempo y prevención de aplazamientos.' }
                                    ]
                                },
                                {
                                    title: 'Mendahulukan lo importante',
                                    objective: 'Explica qué actividad debe hacerse primero y justifica el orden.',
                                    grammar: 'Mendahulukan expresa poner algo primero o darle prioridad. Suele llevar como objeto aquello que debe atenderse antes. Puede combinarse con harus para expresar una necesidad.',
                                    reviewVocabIds: ['b1v115', 'b1v116', 'b1v117', 'b1v118', 'b1v110', 'b1v111'],
                                    vocabIds: ['b1v119'],
                                    exercises: [
                                        { vocabId: 'b1v119', type: 'mc', prompt: '¿Qué significa mendahulukan?', options: ['Dar prioridad a algo', 'Posponer una tarea', 'Preparar materiales'], answer: 0, explanation: 'Mendahulukan significa poner primero o dar prioridad.' },
                                        { vocabId: 'b1v119', type: 'translate_es_id', prompt: 'Traduce: «Debemos dar prioridad a las tareas importantes».', answer: 'Kita harus mendahulukan tugas penting.', explanation: 'Harus expresa necesidad y mendahulukan indica qué se atiende primero.' },
                                        { vocabId: 'b1v119', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kita harus mendahulukan tugas yang paling penting.', explanation: 'La frase indica que las tareas más importantes deben atenderse primero.' },
                                        { vocabId: 'b1v119', type: 'write', prompt: 'Escribe un mini-plan de tres frases: menciona tu prioridad, el horario y qué tarea atenderás primero.', hint: 'Integra prioritas, jadwal y mendahulukan.', modelAnswer: 'Belajar adalah prioritas saya. Saya membuat jadwal setiap minggu. Saya mendahulukan tugas yang paling penting.', explanation: 'La producción conecta prioridad, planificación y orden de las tareas.' }
                                    ]
                                },
                                                                    {
                                        "title": "Reorganizar el horario según las prioridades",
                                        "objective": "Revisa un horario y explica qué tarea debe ir primero y cuál puedes aplazar.",
                                        "grammar": "Prioritas ayuda a decidir qué merece atención primero. Jadwal organiza las actividades en el tiempo. Mengatur describe la organización; mendahulukan pone una tarea antes que otra y menunda permite aplazar una actividad.",
                                        "reviewVocabIds": [
                                            "b1v115",
                                            "b1v116",
                                            "b1v117",
                                            "b1v118",
                                            "b1v119",
                                            "b1v105",
                                            "b1v110"
                                        ],
                                        "vocabIds": [],
                                        "exercises": [
                                            {
                                                "vocabId": "b1v119",
                                                "type": "mc",
                                                "prompt": "Si tienes dos tareas y una es más importante, ¿qué expresa mendahulukan?",
                                                "options": [
                                                    "Poner primero la tarea prioritaria",
                                                    "Aplazar todas las tareas",
                                                    "Preparar un material"
                                                ],
                                                "answer": 0,
                                                "explanation": "Mendahulukan significa dar prioridad o poner algo primero."
                                            },
                                            {
                                                "vocabId": "b1v116",
                                                "type": "translate_es_id",
                                                "prompt": "Traduce: «Hago un horario de estudio».",
                                                "answer": "Saya membuat jadwal belajar.",
                                                "explanation": "Jadwal organiza las actividades según el tiempo."
                                            },
                                            {
                                                "vocabId": "b1v117",
                                                "type": "order",
                                                "prompt": "Ordena: «Organizo bien mi tiempo».",
                                                "words": [
                                                    "baik.",
                                                    "waktu",
                                                    "Saya",
                                                    "mengatur",
                                                    "dengan"
                                                ],
                                                "correctOrder": [
                                                    "Saya",
                                                    "mengatur",
                                                    "waktu",
                                                    "dengan",
                                                    "baik."
                                                ],
                                                "explanation": "Mengatur toma waktu como objeto y dengan baik describe cómo se organiza."
                                            },
                                            {
                                                "vocabId": "b1v115",
                                                "type": "write",
                                                "prompt": "Escribe cuatro frases sobre tu semana: indica una prioridad, organiza un horario, explica qué tarea atenderás primero y cuál no quieres aplazar.",
                                                "hint": "Integra prioritas, jadwal, mengatur, mendahulukan y menunda.",
                                                "modelAnswer": "Belajar adalah prioritas saya. Saya mengatur jadwal belajar setiap minggu. Saya mendahulukan tugas penting. Saya tidak ingin menunda pekerjaan penting.",
                                                "explanation": "La producción conecta prioridad, horario, organización y orden de las tareas."
                                            }
                                        ]
                                    },
{
                                    "title": "Repaso acumulativo de B1 U28–U32",
                                    "objective": "Integra expresiones de posibilidad, consejo, planes, metas y pasos para organizar una acción.",
                                    "grammar": "Mungkin y sepertinya expresan posibilidad; seharusnya, harus y perlu presentan consejo o necesidad; rencana, tujuan y berusaha organizan metas; langkah, target y mencapai describen pasos y resultados. Elige la forma según el grado de certeza o compromiso.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [
                                        "b1v096",
                                        "b1v097",
                                        "b1v099",
                                        "b1v100",
                                        "b1v101",
                                        "b1v103",
                                        "b1v105",
                                        "b1v106",
                                        "b1v109",
                                        "b1v110",
                                        "b1v111",
                                        "b1v112"
                                    ],
                                    "exercises": [
                                        {
                                            "vocabId": "b1v097",
                                            "type": "mc",
                                            "prompt": "¿Qué expresa sepertinya en «Sepertinya rencana itu berhasil»?",
                                            "options": [
                                                "Una impresión o posibilidad",
                                                "Una obligación",
                                                "Una orden directa"
                                            ],
                                            "answer": 0,
                                            "explanation": "Sepertinya presenta una impresión sobre lo que parece probable."
                                        },
                                        {
                                            "vocabId": "b1v100",
                                            "type": "translate_es_id",
                                            "prompt": "Traduce: «Deberías estudiar hoy».",
                                            "answer": "Seharusnya kamu belajar hari ini.",
                                            "explanation": "Seharusnya expresa un consejo o una expectativa."
                                        },
                                        {
                                            "vocabId": "b1v105",
                                            "type": "order",
                                            "prompt": "Ordena: «Me esfuerzo por alcanzar mi objetivo».",
                                            "words": [
                                                "tujuan",
                                                "mencapai",
                                                "berusaha",
                                                "Saya",
                                                "saya."
                                            ],
                                            "correctOrder": [
                                                "Saya",
                                                "berusaha",
                                                "mencapai",
                                                "tujuan",
                                                "saya."
                                            ],
                                            "explanation": "Berusaha expresa el esfuerzo y mencapai el objetivo que se intenta alcanzar."
                                        },
                                        {
                                            "vocabId": "b1v112",
                                            "type": "listen",
                                            "prompt": "Escucha y escribe la oración completa.",
                                            "answer": "Saya ingin mencapai target itu.",
                                            "explanation": "La frase combina el deseo con un objetivo concreto."
                                        }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b1_u33',
                            title: 'Unidad 33: problemas, obstáculos y soluciones',
                            desc: 'Describe dificultades, explica cómo las superas y propone soluciones concretas.',
                            grammar: 'Masalah significa problema y hambatan, obstáculo o impedimento. Mengatasi expresa superar o hacer frente a una dificultad; solusi significa solución; memperbaiki, reparar o mejorar. Estas formas permiten describir un problema y explicar una respuesta práctica.',
                            vocab: [
                                { id: 'b1v120', idn: 'Masalah', esp: 'Problema', ex: 'Kami membicarakan masalah itu.', exEsp: 'Hablamos de ese problema.' },
                                { id: 'b1v121', idn: 'Hambatan', esp: 'Obstáculo; impedimento', ex: 'Waktu menjadi hambatan utama.', exEsp: 'El tiempo se convierte en el principal obstáculo.' },
                                { id: 'b1v122', idn: 'Mengatasi', esp: 'Superar; hacer frente a', ex: 'Kami mencoba mengatasi masalah bersama.', exEsp: 'Intentamos superar el problema juntos.' },
                                { id: 'b1v123', idn: 'Solusi', esp: 'Solución', ex: 'Kita perlu mencari solusi.', exEsp: 'Necesitamos buscar una solución.' },
                                { id: 'b1v124', idn: 'Memperbaiki', esp: 'Reparar; corregir; mejorar', ex: 'Saya ingin memperbaiki kesalahan itu.', exEsp: 'Quiero corregir ese error.' }
                            ],
                            lessons: [
                                {
                                    title: 'Masalah y hambatan',
                                    objective: 'Distingue un problema de un obstáculo que dificulta avanzar.',
                                    grammar: 'Masalah nombra una cuestión o situación problemática. Hambatan destaca aquello que impide o dificulta el progreso. Una situación puede ser el masalah y la falta de tiempo, por ejemplo, un hambatan.',
                                    reviewVocabIds: ['b1v115', 'b1v117', 'b1v118', 'b1v112'],
                                    vocabIds: ['b1v120', 'b1v121'],
                                    exercises: [
                                        { vocabId: 'b1v120', type: 'mc', prompt: '¿Qué palabra significa «problema»?', options: ['Masalah', 'Hambatan', 'Solusi'], answer: 0, explanation: 'Masalah significa problema.' },
                                        { vocabId: 'b1v121', type: 'translate_es_id', prompt: 'Traduce: «El tiempo es el principal obstáculo».', answer: 'Waktu adalah hambatan utama.', explanation: 'Hambatan significa obstáculo o impedimento.' },
                                        { vocabId: 'b1v120', type: 'order', prompt: 'Ordena: «Hablamos de ese problema».', words: ['itu.', 'masalah', 'Kami', 'membicarakan'], correctOrder: ['Kami', 'membicarakan', 'masalah', 'itu.'], explanation: 'Masalah itu es el objeto de membicarakan.' },
                                        { vocabId: 'b1v121', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kurangnya waktu menjadi hambatan utama.', explanation: 'La frase presenta la falta de tiempo como obstáculo principal.' },
                                        { vocabId: 'b1v120', type: 'write', prompt: 'Describe un problema y menciona un obstáculo que dificulta resolverlo.', hint: 'Usa masalah y hambatan.', modelAnswer: 'Saya punya masalah dengan jadwal. Kurangnya waktu menjadi hambatan utama.', explanation: 'La primera frase presenta el problema y la segunda concreta el obstáculo.' }
                                    ]
                                },
                                {
                                    title: 'Mengatasi y mencari solusi',
                                    objective: 'Explica cómo hacer frente a una dificultad y buscar una solución.',
                                    grammar: 'Mengatasi expresa superar, afrontar o resolver una dificultad. Solusi es el resultado o propuesta que permite responder a un problema. Buscar una solución puede expresarse con mencari solusi.',
                                    reviewVocabIds: ['b1v120', 'b1v121', 'b1v115', 'b1v119'],
                                    vocabIds: ['b1v122', 'b1v123'],
                                    exercises: [
                                        { vocabId: 'b1v122', type: 'mc', prompt: '¿Qué expresa mengatasi?', options: ['Superar o afrontar una dificultad', 'Aplazar una actividad', 'Elegir un horario'], answer: 0, explanation: 'Mengatasi significa superar o hacer frente a un problema.' },
                                        { vocabId: 'b1v123', type: 'translate_es_id', prompt: 'Traduce: «Necesitamos buscar una solución».', answer: 'Kita perlu mencari solusi.', explanation: 'Solusi significa solución.' },
                                        { vocabId: 'b1v122', type: 'order', prompt: 'Ordena: «Intentamos superar el problema juntos».', words: ['bersama.', 'masalah', 'mengatasi', 'Kami', 'mencoba'], correctOrder: ['Kami', 'mencoba', 'mengatasi', 'masalah', 'bersama.'], explanation: 'Mencoba mengatasi expresa intentar superar el problema.' },
                                        { vocabId: 'b1v123', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kita perlu mencari solusi bersama.', explanation: 'La frase propone buscar una solución en conjunto.' },
                                        { vocabId: 'b1v123', type: 'write', prompt: 'Propón dos acciones para afrontar un problema y encontrar una solución.', hint: 'Integra mengatasi y solusi.', modelAnswer: 'Kami mencoba mengatasi masalah bersama. Kita perlu mencari solusi yang sederhana.', explanation: 'La producción conecta la acción de afrontar un problema con la búsqueda de una solución.' }
                                    ]
                                },
                                {
                                    title: 'Memperbaiki y aprender del problema',
                                    objective: 'Explica qué puedes corregir o mejorar después de detectar una dificultad.',
                                    grammar: 'Memperbaiki puede significar reparar algo, corregir un error o mejorar una situación. El contexto indica qué se cambia. Puede usarse con kesalahan para hablar de corregir un error.',
                                    reviewVocabIds: ['b1v120', 'b1v121', 'b1v122', 'b1v123', 'b1v117'],
                                    vocabIds: ['b1v124'],
                                    exercises: [
                                        { vocabId: 'b1v124', type: 'mc', prompt: '¿Qué significa memperbaiki en «memperbaiki kesalahan»?', options: ['Corregir un error', 'Posponer un trabajo', 'Alcanzar una meta'], answer: 0, explanation: 'Memperbaiki puede significar corregir o mejorar.' },
                                        { vocabId: 'b1v124', type: 'translate_es_id', prompt: 'Traduce: «Quiero corregir ese error».', answer: 'Saya ingin memperbaiki kesalahan itu.', explanation: 'Memperbaiki expresa corregir o mejorar algo.' },
                                        { vocabId: 'b1v124', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kami ingin memperbaiki cara kerja kami.', explanation: 'La frase expresa el deseo de mejorar la forma de trabajar.' },
                                        { vocabId: 'b1v124', type: 'write', prompt: 'Escribe un breve plan: explica el problema, la solución y qué vas a corregir para evitar que se repita.', hint: 'Integra masalah, solusi y memperbaiki.', modelAnswer: 'Masalah ini menghambat pekerjaan kami. Kami mencari solusi bersama. Kami ingin memperbaiki cara kerja kami.', explanation: 'La producción presenta el problema, la respuesta y una mejora concreta.' }
                                    ]
                                },
                                {
                                    title: 'Diagnosticar causas y efectos de un problema',
                                    objective: 'Relaciona una dificultad con su causa y explica qué se puede hacer para afrontarla.',
                                    grammar: 'Para describir una situación, presenta primero el masalah y después concreta el hambatan que dificulta resolverlo. Mengatasi introduce la respuesta activa; mencari solusi expresa la búsqueda de una solución.',
                                    reviewVocabIds: ['b1v120', 'b1v121', 'b1v122', 'b1v123'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v121', type: 'mc', prompt: 'Si la falta de tiempo impide terminar una tarea, ¿qué representa la falta de tiempo?', options: ['Un hambatan', 'Una solusi', 'Una mejora'], answer: 0, explanation: 'Hambatan es aquello que dificulta o impide avanzar.' },
                                        { vocabId: 'b1v122', type: 'translate_es_id', prompt: 'Traduce: «Necesitamos buscar una solución».', answer: 'Kita perlu mencari solusi.', explanation: 'Mencoba mengatasi expresa intentar hacer frente a una dificultad.' },
                                        { vocabId: 'b1v120', type: 'order', prompt: 'Ordena: «Necesitamos encontrar una solución para ese problema».', words: ['masalah', 'solusi', 'perlu', 'untuk', 'Kita', 'mencari', 'itu.'], correctOrder: ['Kita', 'perlu', 'mencari', 'solusi', 'untuk', 'masalah', 'itu.'], explanation: 'La frase conecta la búsqueda de una solución con el problema.' },
                                        { vocabId: 'b1v123', type: 'write', prompt: 'Explica un problema, identifica el obstáculo principal y propone una primera respuesta.', hint: 'Integra masalah, hambatan, mengatasi y solusi.', modelAnswer: 'Kami punya masalah dengan jadwal. Kurangnya waktu menjadi hambatan utama. Kami mencoba mengatasi masalah itu dan mencari solusi bersama.', explanation: 'La respuesta organiza la situación, el obstáculo y la acción propuesta.' }
                                    ]
                                },
                                {
                                    title: 'Proponer una mejora después de un problema',
                                    objective: 'Explica qué se puede corregir y cómo evitar que una dificultad se repita.',
                                    grammar: 'Memperbaiki puede referirse a corregir un error o mejorar una manera de hacer algo. Relaciona la mejora con el problema detectado y la solución elegida.',
                                    reviewVocabIds: ['b1v120', 'b1v121', 'b1v122', 'b1v123', 'b1v124'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v124', type: 'mc', prompt: '¿Qué expresa memperbaiki en «memperbaiki cara kerja»?', options: ['Mejorar la forma de trabajar', 'Rechazar una propuesta', 'Evaluar un riesgo'], answer: 0, explanation: 'Memperbaiki puede significar mejorar una manera de hacer algo.' },
                                        { vocabId: 'b1v124', type: 'translate_es_id', prompt: 'Traduce: «Quiero corregir ese error».', answer: 'Saya ingin memperbaiki kesalahan itu.', explanation: 'Memperbaiki se usa aquí con el sentido de mejorar.' },
                                        { vocabId: 'b1v123', type: 'order', prompt: 'Ordena: «Buscamos una solución sencilla para ese problema».', words: ['masalah', 'solusi', 'mencari', 'sederhana', 'untuk', 'Kami', 'itu.'], correctOrder: ['Kami', 'mencari', 'solusi', 'sederhana', 'untuk', 'masalah', 'itu.'], explanation: 'La frase presenta la solución y especifica el problema al que responde.' },
                                        { vocabId: 'b1v124', type: 'write', prompt: 'Escribe un breve plan de mejora: explica qué salió mal, qué solución propones y qué cambiarás.', hint: 'Usa masalah, solusi y memperbaiki.', modelAnswer: 'Kami menemukan masalah dalam pekerjaan. Kami mencari solusi bersama. Kami ingin memperbaiki cara kerja kami agar masalah itu tidak terulang.', explanation: 'La producción enlaza el problema con una solución y una mejora preventiva.' }
                                    ]
                                }

                            ]
                        }
];
units.forEach((unit,index)=>{ unit.unitNumber=31+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1=root.GUARDI_CURRICULUM_BLOCKS.id.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1['31-33']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
