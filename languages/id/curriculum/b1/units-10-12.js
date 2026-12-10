(function(root){
'use strict';
const units = [
{
                            id: 'b1_u10',
                            title: 'Unidad 10: Nominalizaciones con -an y pe-an',
                            desc: 'Reconoce nombres frecuentes de contenido, actividad y trabajo en frases y contextos cotidianos.',
                            grammar: 'Las nominalizaciones pueden nombrar contenidos, actividades o resultados. Compara pelajaran (lección o contenido de estudio) y pekerjaan (trabajo o empleo) con pengalaman, ya estudiada en A2. Las formas con -an y pe-an no tienen una traducción única: algunas son lexicalizadas y se aprenden en contexto.',
                            vocab: [
                                { id: 'b1u10_pelajaran', idn: 'Pelajaran', esp: 'Lección; materia; contenido de estudio', ex: 'Guru menjelaskan pelajaran itu.', exEsp: 'El profesor explica esa lección.' },
                                { id: 'b1u10_pekerjaan', idn: 'Pekerjaan', esp: 'Trabajo; empleo', ex: 'Pekerjaan itu membutuhkan waktu.', exEsp: 'Ese trabajo requiere tiempo.' }
                            ],
                            exercises: [
                                { vocabId: 'b1u10_pelajaran', type: 'mc', prompt: 'En «Guru menjelaskan pelajaran itu», ¿qué significa «pelajaran»?', options: ['Lección o contenido de estudio', 'Lugar de trabajo', 'Experiencia'], answer: 0, explanation: 'Pelajaran se refiere a una lección o contenido de estudio.' },
                                { vocabId: 'b1u10_pelajaran', type: 'translate_es_id', prompt: 'Traduce al indonesio: lección (contenido de estudio).', answer: 'Pelajaran', explanation: 'Pelajaran es una lección o materia de estudio.' },
                                { vocabId: 'b1u10_pelajaran', type: 'listen', prompt: 'Escucha y escribe la palabra para «lección».', answer: 'Pelajaran', explanation: 'Pelajaran significa lección o contenido de estudio.' },
                                { vocabId: 'b1u10_pekerjaan', type: 'mc', prompt: '¿Qué significa «pekerjaan»?', options: ['Trabajo o empleo', 'Reunión', 'Pregunta'], answer: 0, explanation: 'Pekerjaan significa trabajo o empleo.' },
                                { vocabId: 'b1u10_pekerjaan', type: 'translate_es_id', prompt: 'Traduce al indonesio: trabajo (empleo).', answer: 'Pekerjaan', explanation: 'Pekerjaan nombra un trabajo o empleo.' },
                                { vocabId: 'b1u10_pekerjaan', type: 'write', prompt: 'Escribe una frase sencilla usando «pekerjaan».', hint: 'Puedes describir tu trabajo.', modelAnswer: 'Pekerjaan saya menarik.', explanation: 'El modelo usa pekerjaan para hablar del trabajo de una persona.' }
                            ]
                        ,
                                "lessons": [
                                    {
                                        "title": "Interpretar nombres de contenido y trabajo",
                                        "objective": "Distingue pelajaran y pekerjaan según el contexto de estudio o empleo.",
                                        "grammar": "Pelajaran puede referirse a una lección, materia o contenido de estudio; pekerjaan a un trabajo o empleo. No asignes una traducción fija a todos los nombres derivados: aprende cada forma en su contexto.",
                                        "vocabIds": [
                                            "b1u10_pelajaran",
                                            "b1u10_pekerjaan"
                                        ],
                                        "reviewVocabIds": [
                                            "a2u12_pengalaman"
                                        ],
                                        "exercises": [
                                            {
                                                "vocabId": "b1u10_pelajaran",
                                                "type": "mc",
                                                "prompt": "En «Guru menjelaskan pelajaran itu», ¿qué significa pelajaran?",
                                                "options": [
                                                    "Lección o contenido de estudio",
                                                    "Trabajo o empleo",
                                                    "Conversación"
                                                ],
                                                "answer": 0,
                                                "explanation": "Pelajaran se refiere a una lección o materia."
                                            },
                                            {
                                                "vocabId": "b1u10_pelajaran",
                                                "type": "translate_es_id",
                                                "prompt": "Traduce: El profesor explica esa lección.",
                                                "answer": "Guru menjelaskan pelajaran itu.",
                                                "explanation": "La frase utiliza pelajaran como contenido que se explica."
                                            },
                                            {
                                                "vocabId": "b1u10_pekerjaan",
                                                "type": "order",
                                                "prompt": "Ordena la oración: «Mi trabajo es interesante».",
                                                "words": [
                                                    "Pekerjaan",
                                                    "saya",
                                                    "menarik."
                                                ],
                                                "correctOrder": [
                                                    "Pekerjaan",
                                                    "saya",
                                                    "menarik."
                                                ],
                                                "explanation": "Pekerjaan saya se refiere a mi trabajo."
                                            },
                                            {
                                                "vocabId": "b1u10_pekerjaan",
                                                "type": "listen",
                                                "prompt": "Escucha y escribe la oración completa.",
                                                "answer": "Pekerjaan itu membutuhkan waktu.",
                                                "explanation": "La oración indica que ese trabajo requiere tiempo."
                                            }
                                        ]
                                    },
                                    {
                                        "title": "Usar las nominalizaciones en frases",
                                        "objective": "Interpreta y produce frases sencillas con pelajaran y pekerjaan.",
                                        "grammar": "Observa qué función cumple cada nombre en la frase: pelajaran identifica el contenido que se estudia y pekerjaan nombra el trabajo o empleo. El contexto aclara el sentido.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [
                                            "b1u10_pelajaran",
                                            "b1u10_pekerjaan"
                                        ],
                                        "exercises": [
                                            {
                                                "vocabId": "b1u10_pekerjaan",
                                                "type": "mc",
                                                "prompt": "¿Qué palabra nombra un empleo o trabajo?",
                                                "options": [
                                                    "Pekerjaan",
                                                    "Pelajaran",
                                                    "Pelajar"
                                                ],
                                                "answer": 0,
                                                "explanation": "Pekerjaan significa trabajo o empleo."
                                            },
                                            {
                                                "vocabId": "b1u10_pelajaran",
                                                "type": "translate_es_id",
                                                "prompt": "Traduce: Esa lección es fácil.",
                                                "answer": "Pelajaran itu mudah.",
                                                "explanation": "Pelajaran nombra la lección y mudah significa fácil."
                                            },
                                            {
                                                "vocabId": "b1u10_pelajaran",
                                                "type": "listen",
                                                "prompt": "Escucha y escribe la oración completa.",
                                                "answer": "Guru menjelaskan pelajaran itu.",
                                                "explanation": "La oración presenta al profesor explicando la lección."
                                            },
                                            {
                                                "vocabId": "b1u10_pekerjaan",
                                                "type": "write",
                                                "prompt": "Escribe una frase sencilla con «pekerjaan».",
                                                "hint": "Puedes describir tu trabajo.",
                                                "modelAnswer": "Pekerjaan saya menarik.",
                                                "explanation": "El modelo habla del trabajo de una persona."
                                            }
                                        ]
                                    },
                                    {
                                        "title": "Diferenciar estudio y empleo en contexto",
                                        "objective": "Distingue pelajaran y pekerjaan según el tema del que habla una oración.",
                                        "grammar": "Pelajaran se refiere a una lección, materia o contenido de estudio; pekerjaan nombra un trabajo o empleo. El contexto aclara qué sentido corresponde en cada frase.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [
                                            "b1u10_pelajaran",
                                            "b1u10_pekerjaan"
                                        ],
                                        "exercises": [
                                            {
                                                "vocabId": "b1u10_pelajaran",
                                                "type": "mc",
                                                "prompt": "¿Qué palabra se refiere al contenido que se estudia?",
                                                "options": [
                                                    "Pelajaran",
                                                    "Pekerjaan",
                                                    "Persona"
                                                ],
                                                "answer": 0,
                                                "explanation": "Pelajaran identifica una lección o materia de estudio."
                                            },
                                            {
                                                "vocabId": "b1u10_pekerjaan",
                                                "type": "translate_es_id",
                                                "prompt": "Traduce: Ese trabajo requiere tiempo.",
                                                "answer": "Pekerjaan itu membutuhkan waktu.",
                                                "explanation": "Pekerjaan nombra el trabajo o empleo; la frase indica que requiere tiempo."
                                            }
                                        ]
                                    },
                                    {
                                        "title": "Construir frases con pelajaran y pekerjaan",
                                        "objective": "Organiza y produce frases completas con los dos nombres de la unidad.",
                                        "grammar": "Observa la función de cada palabra dentro de la oración: pelajaran puede ser el contenido que se explica y pekerjaan puede nombrar el trabajo de alguien.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [
                                            "b1u10_pelajaran",
                                            "b1u10_pekerjaan"
                                        ],
                                        "exercises": [
                                            {
                                                "vocabId": "b1u10_pelajaran",
                                                "type": "order",
                                                "prompt": "Ordena la oración: «Esa lección es fácil».",
                                                "words": [
                                                    "Pelajaran",
                                                    "itu",
                                                    "mudah."
                                                ],
                                                "correctOrder": [
                                                    "Pelajaran",
                                                    "itu",
                                                    "mudah."
                                                ],
                                                "explanation": "Pelajaran itu mudah describe una lección."
                                            },
                                            {
                                                "vocabId": "b1u10_pekerjaan",
                                                "type": "write",
                                                "prompt": "Escribe una frase sencilla con «pekerjaan».",
                                                "hint": "Puedes describir tu trabajo.",
                                                "modelAnswer": "Pekerjaan saya menarik.",
                                                "explanation": "El modelo usa pekerjaan para hablar del trabajo de una persona."
                                            }
                                        ]
                                    },
                                    {
                                        "title": "Comprobar el sentido de cada nominalización",
                                        "objective": "Selecciona la palabra adecuada y reconoce ambas formas dentro de frases completas.",
                                        "grammar": "No traduzcas todos los nombres derivados con una sola regla. Aprende pelajaran y pekerjaan como formas completas y confirma su significado con el contexto.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [
                                            "b1u10_pelajaran",
                                            "b1u10_pekerjaan"
                                        ],
                                        "exercises": [
                                            {
                                                "vocabId": "b1u10_pekerjaan",
                                                "type": "listen",
                                                "prompt": "Escucha y escribe la oración completa.",
                                                "answer": "Pekerjaan itu membutuhkan waktu.",
                                                "explanation": "La frase indica que ese trabajo requiere tiempo."
                                            },
                                            {
                                                "vocabId": "b1u10_pelajaran",
                                                "type": "translate_es_id",
                                                "prompt": "Traduce: El profesor explica esa lección.",
                                                "answer": "Guru menjelaskan pelajaran itu.",
                                                "explanation": "Pelajaran nombra el contenido que explica el profesor."
                                            }
                                        ]
                                    }
                                ]
                            },
{
                            id: 'b1_u11',
                            title: 'Unidad 11: Nominalizaciones con per-an',
                            desc: 'Interpreta nombres de interacción, intercambio y encuentro en frases completas.',
                            grammar: 'Las formas per-an aparecen en nombres como percakapan, perkenalan y pertemuan. No todas se interpretan mediante una regla mecánica: observa la palabra completa y su contexto. Pertemuan ya se estudió en A2 y se reutiliza aquí como comparación, sin crear otra entrada de vocabulario.',
                            vocab: [
                                { id: 'b1u11_pertanyaan', idn: 'Pertanyaan', esp: 'Pregunta; cuestión', ex: 'Pertanyaan itu mudah.', exEsp: 'Esa pregunta es fácil.' },
                                { id: 'b1u11_percakapan', idn: 'Percakapan', esp: 'Conversación', ex: 'Percakapan mereka berlangsung singkat.', exEsp: 'La conversación de ellos fue breve.' },
                                { id: 'b1u11_perkenalan', idn: 'Perkenalan', esp: 'Presentación; acto de presentarse', ex: 'Perkenalan itu berlangsung singkat.', exEsp: 'La presentación fue breve.' }
                            ],
                            exercises: [
                                { vocabId: 'b1u11_pertanyaan', type: 'mc', prompt: '¿Qué significa «pertanyaan»?', options: ['Pregunta o cuestión', 'Conversación', 'Trabajo'], answer: 0, explanation: 'Pertanyaan significa pregunta o cuestión.' },
                                { vocabId: 'b1u11_pertanyaan', type: 'translate_es_id', prompt: 'Traduce al indonesio: pregunta.', answer: 'Pertanyaan', explanation: 'Pertanyaan es una pregunta o cuestión.' },
                                { vocabId: 'b1u11_percakapan', type: 'listen', prompt: 'Escucha y escribe la palabra para «conversación».', answer: 'Percakapan', explanation: 'Percakapan significa conversación.' },
                                { vocabId: 'b1u11_percakapan', type: 'mc', prompt: 'En «Percakapan mereka berlangsung singkat», ¿qué se describe?', options: ['Una conversación', 'Un accidente', 'Una lección'], answer: 0, explanation: 'Percakapan nombra la conversación.' },
                                { vocabId: 'b1u11_perkenalan', type: 'translate_es_id', prompt: 'Traduce al indonesio: presentación (acto de presentarse).', answer: 'Perkenalan', explanation: 'Perkenalan se refiere a una presentación o acto de presentarse.' },
                                { vocabId: 'b1u11_perkenalan', type: 'write', prompt: 'Escribe una frase breve usando «perkenalan».', hint: 'Describe una presentación.', modelAnswer: 'Perkenalan itu berlangsung singkat.', explanation: 'El modelo usa perkenalan como nombre de una presentación.' }
                            ]
                        ,
                                "lessons": [
                                    {
                                        "title": "Comprender preguntas, conversaciones y presentaciones",
                                        "objective": "Identifica el tipo de interacción que nombra cada palabra de la unidad.",
                                        "grammar": "Pertanyaan es una pregunta o cuestión; percakapan es una conversación; perkenalan es una presentación o acto de presentarse. Aprende las formas completas y observa cómo aparecen en las frases.",
                                        "vocabIds": [
                                            "b1u11_pertanyaan",
                                            "b1u11_percakapan",
                                            "b1u11_perkenalan"
                                        ],
                                        "reviewVocabIds": [
                                            "b1u10_pelajaran",
                                            "b1u10_pekerjaan"
                                        ],
                                        "exercises": [
                                            {
                                                "vocabId": "b1u11_pertanyaan",
                                                "type": "mc",
                                                "prompt": "¿Qué significa «pertanyaan»?",
                                                "options": [
                                                    "Pregunta o cuestión",
                                                    "Conversación",
                                                    "Presentación"
                                                ],
                                                "answer": 0,
                                                "explanation": "Pertanyaan significa pregunta o cuestión."
                                            },
                                            {
                                                "vocabId": "b1u11_percakapan",
                                                "type": "translate_es_id",
                                                "prompt": "Traduce: La conversación de ellos fue breve.",
                                                "answer": "Percakapan mereka berlangsung singkat.",
                                                "explanation": "Percakapan nombra la conversación."
                                            },
                                            {
                                                "vocabId": "b1u11_perkenalan",
                                                "type": "order",
                                                "prompt": "Ordena la oración: «La presentación fue breve».",
                                                "words": [
                                                    "Perkenalan",
                                                    "itu",
                                                    "berlangsung",
                                                    "singkat."
                                                ],
                                                "correctOrder": [
                                                    "Perkenalan",
                                                    "itu",
                                                    "berlangsung",
                                                    "singkat."
                                                ],
                                                "explanation": "Perkenalan itu es el sujeto de la frase."
                                            },
                                            {
                                                "vocabId": "b1u11_pertanyaan",
                                                "type": "listen",
                                                "prompt": "Escucha y escribe la oración completa.",
                                                "answer": "Pertanyaan itu mudah.",
                                                "explanation": "La frase indica que esa pregunta es fácil."
                                            }
                                        ]
                                    },
                                    {
                                        "title": "Describir una interacción breve",
                                        "objective": "Usa el vocabulario de interacción en frases completas y reconoce sus diferencias.",
                                        "grammar": "Una pertanyaan puede aparecer dentro de una percakapan; perkenalan describe el acto de presentarse. No son sinónimos: cada nombre señala una parte distinta de la interacción.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [
                                            "b1u11_pertanyaan",
                                            "b1u11_percakapan",
                                            "b1u11_perkenalan"
                                        ],
                                        "exercises": [
                                            {
                                                "vocabId": "b1u11_percakapan",
                                                "type": "mc",
                                                "prompt": "¿Qué palabra nombra una conversación?",
                                                "options": [
                                                    "Percakapan",
                                                    "Pertanyaan",
                                                    "Perkenalan"
                                                ],
                                                "answer": 0,
                                                "explanation": "Percakapan significa conversación."
                                            },
                                            {
                                                "vocabId": "b1u11_pertanyaan",
                                                "type": "translate_es_id",
                                                "prompt": "Traduce: Esa pregunta es fácil.",
                                                "answer": "Pertanyaan itu mudah.",
                                                "explanation": "Pertanyaan es el nombre de una pregunta."
                                            },
                                            {
                                                "vocabId": "b1u11_perkenalan",
                                                "type": "listen",
                                                "prompt": "Escucha y escribe la oración completa.",
                                                "answer": "Perkenalan itu berlangsung singkat.",
                                                "explanation": "La frase describe una presentación breve."
                                            },
                                            {
                                                "vocabId": "b1u11_perkenalan",
                                                "type": "write",
                                                "prompt": "Escribe una frase breve usando «perkenalan».",
                                                "hint": "Puedes describir una presentación breve.",
                                                "modelAnswer": "Perkenalan itu berlangsung singkat.",
                                                "explanation": "El modelo usa perkenalan como nombre de una presentación."
                                            }
                                        ]
                                    },
                                    {
                                        "title": "Distinguir los elementos de una interacción",
                                        "objective": "Reconoce si una frase habla de una pregunta, una conversación o una presentación.",
                                        "grammar": "Pertanyaan, percakapan y perkenalan nombran partes distintas de una interacción. Una pregunta puede aparecer dentro de una conversación y una presentación describe el acto de presentarse.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [
                                            "b1u11_pertanyaan",
                                            "b1u11_percakapan",
                                            "b1u11_perkenalan"
                                        ],
                                        "exercises": [
                                            {
                                                "vocabId": "b1u11_pertanyaan",
                                                "type": "mc",
                                                "prompt": "¿Qué palabra nombra una pregunta o cuestión?",
                                                "options": [
                                                    "Pertanyaan",
                                                    "Percakapan",
                                                    "Perkenalan"
                                                ],
                                                "answer": 0,
                                                "explanation": "Pertanyaan significa pregunta o cuestión."
                                            },
                                            {
                                                "vocabId": "b1u11_percakapan",
                                                "type": "translate_es_id",
                                                "prompt": "Traduce: La conversación de ellos fue breve.",
                                                "answer": "Percakapan mereka berlangsung singkat.",
                                                "explanation": "Percakapan nombra la conversación."
                                            }
                                        ]
                                    },
                                    {
                                        "title": "Describir preguntas y presentaciones",
                                        "objective": "Construye frases breves para describir una pregunta y una presentación.",
                                        "grammar": "Pertanyaan identifica una pregunta; perkenalan se refiere a una presentación o al acto de presentarse. No son intercambiables aunque aparezcan en una misma interacción.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [
                                            "b1u11_pertanyaan",
                                            "b1u11_percakapan",
                                            "b1u11_perkenalan"
                                        ],
                                        "exercises": [
                                            {
                                                "vocabId": "b1u11_perkenalan",
                                                "type": "order",
                                                "prompt": "Ordena la oración: «La presentación fue breve».",
                                                "words": [
                                                    "Perkenalan",
                                                    "itu",
                                                    "berlangsung",
                                                    "singkat."
                                                ],
                                                "correctOrder": [
                                                    "Perkenalan",
                                                    "itu",
                                                    "berlangsung",
                                                    "singkat."
                                                ],
                                                "explanation": "Perkenalan itu berlangsung singkat describe una presentación breve."
                                            },
                                            {
                                                "vocabId": "b1u11_pertanyaan",
                                                "type": "write",
                                                "prompt": "Escribe una frase sencilla con «pertanyaan».",
                                                "hint": "Puedes describir una pregunta como fácil.",
                                                "modelAnswer": "Pertanyaan itu mudah.",
                                                "explanation": "El modelo presenta pertanyaan como una pregunta concreta."
                                            }
                                        ]
                                    },
                                    {
                                        "title": "Integrar el vocabulario de interacción",
                                        "objective": "Relaciona cada nombre con su significado y reconoce su uso en una frase completa.",
                                        "grammar": "Usa la palabra completa que corresponda: pertanyaan para una pregunta, percakapan para una conversación y perkenalan para una presentación.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [
                                            "b1u11_pertanyaan",
                                            "b1u11_percakapan",
                                            "b1u11_perkenalan"
                                        ],
                                        "exercises": [
                                            {
                                                "vocabId": "b1u11_percakapan",
                                                "type": "mc",
                                                "prompt": "¿Qué palabra nombra una conversación?",
                                                "options": [
                                                    "Percakapan",
                                                    "Pertanyaan",
                                                    "Perkenalan"
                                                ],
                                                "answer": 0,
                                                "explanation": "Percakapan significa conversación."
                                            },
                                            {
                                                "vocabId": "b1u11_pertanyaan",
                                                "type": "listen",
                                                "prompt": "Escucha y escribe la oración completa.",
                                                "answer": "Pertanyaan itu mudah.",
                                                "explanation": "La frase indica que esa pregunta es fácil."
                                            }
                                        ]
                                    }
                                ]
                            },
{
                            id: 'b1_u12',
                            title: 'Unidad 12: ke-an — estados y conceptos',
                            desc: 'Reconoce nombres de estado, condición y conceptos abstractos formados con ke-an.',
                            grammar: 'ke-an puede formar nombres relacionados con estados, condiciones o conceptos abstractos, pero no aporta siempre una traducción fija. Compara kesehatan, keadaan y kebudayaan con kebersihan y kesempatan, ya estudiadas en A2, y keluarga, aprendida en A1. Aprende cada palabra dentro de una frase.',
                            vocab: [
                                { id: 'b1u12_kesehatan', idn: 'Kesehatan', esp: 'Salud', ex: 'Kesehatan sangat penting.', exEsp: 'La salud es muy importante.' },
                                { id: 'b1u12_kecelakaan', idn: 'Kecelakaan', esp: 'Accidente', ex: 'Kecelakaan itu terjadi kemarin.', exEsp: 'El accidente ocurrió ayer.' },
                                { id: 'b1u12_keadaan', idn: 'Keadaan', esp: 'Situación; estado; condición', ex: 'Keadaan sekarang lebih baik.', exEsp: 'La situación actual está mejor.' },
                                { id: 'b1u12_kebudayaan', idn: 'Kebudayaan', esp: 'Cultura', ex: 'Kebudayaan Indonesia beragam.', exEsp: 'La cultura indonesia es diversa.' }
                            ],
                            exercises: [
                                { vocabId: 'b1u12_kesehatan', type: 'mc', prompt: '¿Qué significa «kesehatan»?', options: ['Salud', 'Limpieza', 'Accidente'], answer: 0, explanation: 'Kesehatan significa salud.' },
                                { vocabId: 'b1u12_kesehatan', type: 'translate_es_id', prompt: 'Traduce al indonesio: salud.', answer: 'Kesehatan', explanation: 'Kesehatan nombra la salud.' },
                                { vocabId: 'b1u12_kecelakaan', type: 'listen', prompt: 'Escucha y escribe la palabra para «accidente».', answer: 'Kecelakaan', explanation: 'Kecelakaan significa accidente.' },
                                { vocabId: 'b1u12_kecelakaan', type: 'mc', prompt: 'En «Kecelakaan itu terjadi kemarin», ¿qué ocurrió?', options: ['Un accidente', 'Una reunión', 'Una conversación'], answer: 0, explanation: 'Kecelakaan es el nombre del accidente.' },
                                { vocabId: 'b1u12_keadaan', type: 'translate_es_id', prompt: 'Traduce al indonesio: situación o condición.', answer: 'Keadaan', explanation: 'Keadaan se refiere a una situación, estado o condición.' },
                                { vocabId: 'b1u12_kebudayaan', type: 'write', prompt: 'Escribe una frase breve usando «kebudayaan».', hint: 'Puedes hablar de la cultura de Indonesia.', modelAnswer: 'Kebudayaan Indonesia beragam.', explanation: 'El modelo usa kebudayaan para hablar de la cultura.' }
                            ]
                        ,
                                "lessons": [
                                    {
                                        "title": "Interpretar estados, sucesos y conceptos",
                                        "objective": "Distingue salud, accidente, situación y cultura en ejemplos completos.",
                                        "grammar": "Kesehatan nombra la salud; kecelakaan, un accidente; keadaan, una situación o condición; kebudayaan, la cultura. Aunque varias palabras contienen ke-an, sus significados se aprenden por separado y en contexto.",
                                        "vocabIds": [
                                            "b1u12_kesehatan",
                                            "b1u12_kecelakaan",
                                            "b1u12_keadaan",
                                            "b1u12_kebudayaan"
                                        ],
                                        "reviewVocabIds": [
                                            "b1u11_pertanyaan",
                                            "b1u11_percakapan",
                                            "b1u11_perkenalan"
                                        ],
                                        "exercises": [
                                            {
                                                "vocabId": "b1u12_kesehatan",
                                                "type": "mc",
                                                "prompt": "¿Qué significa «kesehatan»?",
                                                "options": [
                                                    "Salud",
                                                    "Accidente",
                                                    "Cultura"
                                                ],
                                                "answer": 0,
                                                "explanation": "Kesehatan significa salud."
                                            },
                                            {
                                                "vocabId": "b1u12_kecelakaan",
                                                "type": "translate_es_id",
                                                "prompt": "Traduce: El accidente ocurrió ayer.",
                                                "answer": "Kecelakaan itu terjadi kemarin.",
                                                "explanation": "Kecelakaan nombra el accidente."
                                            },
                                            {
                                                "vocabId": "b1u12_keadaan",
                                                "type": "order",
                                                "prompt": "Ordena la oración: «La situación actual está mejor».",
                                                "words": [
                                                    "Keadaan",
                                                    "sekarang",
                                                    "lebih",
                                                    "baik."
                                                ],
                                                "correctOrder": [
                                                    "Keadaan",
                                                    "sekarang",
                                                    "lebih",
                                                    "baik."
                                                ],
                                                "explanation": "Keadaan sekarang se refiere a la situación actual."
                                            },
                                            {
                                                "vocabId": "b1u12_kebudayaan",
                                                "type": "listen",
                                                "prompt": "Escucha y escribe la oración completa.",
                                                "answer": "Kebudayaan Indonesia beragam.",
                                                "explanation": "La oración dice que la cultura indonesia es diversa."
                                            }
                                        ]
                                    },
                                    {
                                        "title": "Distinguir estados y sucesos",
                                        "objective": "Diferencia salud y accidente a partir del significado de cada nombre.",
                                        "grammar": "Kesehatan nombra la salud y kecelakaan un accidente. Aunque ambas formas contienen ke-an, sus significados concretos se aprenden por separado.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [
                                            "b1u12_kesehatan",
                                            "b1u12_kecelakaan",
                                            "b1u12_keadaan",
                                            "b1u12_kebudayaan"
                                        ],
                                        "exercises": [
                                            {
                                                "vocabId": "b1u12_kecelakaan",
                                                "type": "mc",
                                                "prompt": "¿Qué palabra nombra un accidente?",
                                                "options": [
                                                    "Kecelakaan",
                                                    "Kesehatan",
                                                    "Kebudayaan"
                                                ],
                                                "answer": 0,
                                                "explanation": "Kecelakaan significa accidente."
                                            },
                                            {
                                                "vocabId": "b1u12_kesehatan",
                                                "type": "translate_es_id",
                                                "prompt": "Traduce: La salud es muy importante.",
                                                "answer": "Kesehatan sangat penting.",
                                                "explanation": "Kesehatan nombra la salud."
                                            }
                                        ]
                                    },
                                    {
                                        "title": "Describir condiciones y cultura",
                                        "objective": "Interpreta keadaan y kebudayaan dentro de frases completas.",
                                        "grammar": "Keadaan se refiere a una situación o condición; kebudayaan nombra la cultura. El contexto de la oración permite distinguir estos conceptos.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [
                                            "b1u12_kesehatan",
                                            "b1u12_kecelakaan",
                                            "b1u12_keadaan",
                                            "b1u12_kebudayaan"
                                        ],
                                        "exercises": [
                                            {
                                                "vocabId": "b1u12_keadaan",
                                                "type": "order",
                                                "prompt": "Ordena la oración: «La situación actual está mejor».",
                                                "words": [
                                                    "Keadaan",
                                                    "sekarang",
                                                    "lebih",
                                                    "baik."
                                                ],
                                                "correctOrder": [
                                                    "Keadaan",
                                                    "sekarang",
                                                    "lebih",
                                                    "baik."
                                                ],
                                                "explanation": "Keadaan sekarang se refiere a la situación actual."
                                            },
                                            {
                                                "vocabId": "b1u12_kebudayaan",
                                                "type": "write",
                                                "prompt": "Escribe una frase breve con «kebudayaan».",
                                                "hint": "Puedes hablar de la cultura de Indonesia.",
                                                "modelAnswer": "Kebudayaan Indonesia beragam.",
                                                "explanation": "El modelo usa kebudayaan para hablar de la cultura."
                                            }
                                        ]
                                    },
                                    {
                                        "title": "Elegir el término según el contexto",
                                        "objective": "Selecciona el nombre adecuado para hablar de cultura o de un accidente.",
                                        "grammar": "No deduzcas el significado de cada palabra solo por el afijo ke-an. Reconoce kesehatan, kecelakaan, keadaan y kebudayaan como formas completas con significados propios.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [
                                            "b1u12_kesehatan",
                                            "b1u12_kecelakaan",
                                            "b1u12_keadaan",
                                            "b1u12_kebudayaan"
                                        ],
                                        "exercises": [
                                            {
                                                "vocabId": "b1u12_kebudayaan",
                                                "type": "mc",
                                                "prompt": "¿Qué palabra se refiere a la cultura?",
                                                "options": [
                                                    "Kebudayaan",
                                                    "Kesehatan",
                                                    "Keadaan"
                                                ],
                                                "answer": 0,
                                                "explanation": "Kebudayaan significa cultura."
                                            },
                                            {
                                                "vocabId": "b1u12_kecelakaan",
                                                "type": "translate_es_id",
                                                "prompt": "Traduce: El accidente ocurrió ayer.",
                                                "answer": "Kecelakaan itu terjadi kemarin.",
                                                "explanation": "Kecelakaan nombra el accidente."
                                            }
                                        ]
                                    },
                                    {
                                        "title": "Repaso acumulativo de B1 U9–U12",
                                        "objective": "Recupera vocabulario de nombres de agente, nominalizaciones y conceptos con ke-an en contextos breves.",
                                        "grammar": "Este repaso conecta los papeles de las personas (U9), los nombres de estudio y trabajo (U10), la interacción (U11) y los estados o conceptos (U12). Las palabras se recuperan dentro de frases; no se trata el afijo como una regla de traducción única.",
                                        "vocabIds": [
                                            "b1u12_kesehatan",
                                            "b1u12_kecelakaan",
                                            "b1u12_keadaan",
                                            "b1u12_kebudayaan"
                                        ],
                                        "reviewVocabIds": [
                                            "b1u9_pemimpin",
                                            "b1u9_penduduk",
                                            "b1u9_pembaca",
                                            "b1u10_pelajaran",
                                            "b1u10_pekerjaan",
                                            "b1u11_pertanyaan",
                                            "b1u11_percakapan",
                                            "b1u11_perkenalan"
                                        ],
                                        "exercises": [
                                            {
                                                "vocabId": "b1u12_keadaan",
                                                "type": "mc",
                                                "prompt": "¿Qué palabra se refiere a una situación o condición?",
                                                "options": [
                                                    "Keadaan",
                                                    "Kesehatan",
                                                    "Kebudayaan"
                                                ],
                                                "answer": 0,
                                                "explanation": "Keadaan significa situación, estado o condición."
                                            },
                                            {
                                                "vocabId": "b1u12_kebudayaan",
                                                "type": "translate_es_id",
                                                "prompt": "Traduce: La cultura indonesia es diversa.",
                                                "answer": "Kebudayaan Indonesia beragam.",
                                                "explanation": "Kebudayaan nombra la cultura."
                                            },
                                            {
                                                "vocabId": "b1u12_kesehatan",
                                                "type": "listen",
                                                "prompt": "Escucha y escribe la oración completa.",
                                                "answer": "Kesehatan sangat penting.",
                                                "explanation": "La oración indica que la salud es muy importante."
                                            },
                                            {
                                                "vocabId": "b1u12_kecelakaan",
                                                "type": "write",
                                                "prompt": "Escribe una oración breve con «kecelakaan».",
                                                "hint": "Puedes decir cuándo ocurrió el accidente.",
                                                "modelAnswer": "Kecelakaan itu terjadi kemarin.",
                                                "explanation": "El modelo sitúa el accidente en el día de ayer."
                                            }
                                        ]
                                    }
                                ]
                            }
];
units.forEach((unit,index)=>{ unit.unitNumber=10+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1=root.GUARDI_CURRICULUM_BLOCKS.id.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1['10-12']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
