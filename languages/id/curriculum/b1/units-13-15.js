(function(root){
'use strict';
const units = [
{
                            id: 'b1_u13',
                            title: 'Unidad 13: ke-an — cualidades y estados',
                            desc: 'Relaciona adjetivos conocidos con nombres de cualidad y habla de salud e higiene en frases completas.',
                            grammar: 'En algunas palabras, ke-an forma nombres relacionados con cualidades o estados: sehat → kesehatan; bersih → kebersihan. No traduzcas el afijo por una sola palabra: aprende cada derivado y observa el contexto. Estas formas ya aparecieron en niveles anteriores; aquí se comparan y se usan en textos breves.',
                            vocab: [
                                { id: 'b1u12_kesehatan', idn: 'Kesehatan', esp: 'Salud', ex: 'Kesehatan sangat penting.', exEsp: 'La salud es muy importante.' },
                                { id: 'a2u20_kebersihan', idn: 'kebersihan', esp: 'Limpieza', ex: 'Kebersihan lingkungan sangat penting.', exEsp: 'La limpieza del entorno es muy importante.' },
                                { id: 'v360', idn: 'Sehat', esp: 'Sano/a; estar bien de salud', ex: 'Saya sehat.', exEsp: 'Estoy sano/a.' },
                                { id: 'v383', idn: 'Bersih', esp: 'Limpio/a', ex: 'Kamar saya bersih.', exEsp: 'Mi habitación está limpia.' }
                            ],
                            lessons: [
                                {
                                    title: 'De adjetivo a nombre de cualidad',
                                    objective: 'Distingue el adjetivo que describe una cualidad del nombre que la presenta como estado o concepto.',
                                    grammar: 'Sehat describe cómo está una persona; kesehatan nombra la salud. Bersih describe algo limpio; kebersihan nombra la limpieza. La relación ayuda a reconocer familias, pero no convierte ke-an en una traducción fija.',
                                    reviewVocabIds: ['v360', 'b1u12_kesehatan', 'v383'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1u12_kesehatan', type: 'mc', prompt: 'Lee: «Kesehatan sangat penting». ¿Qué forma nombra el estado de salud?', options: ['Kesehatan', 'Sehat', 'Bersih'], answer: 0, explanation: 'Kesehatan es el nombre relacionado con la salud; sehat es el adjetivo.' },
                                        { vocabId: 'b1u12_kesehatan', type: 'translate_es_id', prompt: 'Traduce al indonesio: «La salud es muy importante».', answer: 'Kesehatan sangat penting.', explanation: 'Kesehatan nombra la salud; sangat penting expresa que es muy importante.' },
                                        { vocabId: 'v383', type: 'order', prompt: 'Ordena: «Mi habitación está limpia».', words: ['Kamar', 'saya', 'bersih.'], correctOrder: ['Kamar', 'saya', 'bersih.'], explanation: 'Kamar saya bersih significa «Mi habitación está limpia».' },
                                        { vocabId: 'b1u12_kesehatan', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kesehatan sangat penting.', explanation: 'La oración dice que la salud es muy importante.' },
                                        { vocabId: 'v360', type: 'write', prompt: 'Escribe dos frases: una sobre tu estado de salud y otra sobre la limpieza de tu habitación.', hint: 'Usa las formas estudiadas para describir un estado y una cualidad.', modelAnswer: 'Saya sehat. Kamar saya bersih.', explanation: 'El modelo combina sehat como adjetivo y bersih para describir la habitación.' }
                                    ]
                                },
                                {
                                    title: 'Comparar salud e higiene',
                                    objective: 'Interpreta kebersihan en una frase completa y contrástala con sehat y kesehatan.',
                                    grammar: 'Kebersihan es un nombre de cualidad. En «Kebersihan lingkungan sangat penting», el contexto muestra que se habla de la limpieza como importancia de la limpieza.',
                                    reviewVocabIds: ['a2u20_kebersihan', 'v383', 'v360'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'a2u20_kebersihan', type: 'mc', prompt: 'En «Kebersihan lingkungan sangat penting», ¿qué significa «kebersihan»?', options: ['Limpieza', 'Salud', 'Familia'], answer: 0, explanation: 'Kebersihan significa limpieza; el resto de la frase indica que es una importancia de la limpieza.' },
                                        { vocabId: 'a2u20_kebersihan', type: 'translate_es_id', prompt: 'Traduce al indonesio: «La limpieza del entorno es muy importante».', answer: 'Kebersihan lingkungan sangat penting.', explanation: 'Es la frase estudiada para hablar de la limpieza del entorno como importancia de la limpieza.' },
                                        { vocabId: 'a2u20_kebersihan', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kebersihan lingkungan sangat penting.', explanation: 'Escucha la frase completa sobre la importancia de la limpieza del entorno.' },
                                        { vocabId: 'a2u20_kebersihan', type: 'order', prompt: 'Ordena: «La limpieza del entorno es muy importante».', words: ['Kebersihan', 'lingkungan', 'sangat', 'penting.'], correctOrder: ['Kebersihan', 'lingkungan', 'sangat', 'penting.'], explanation: 'Kebersihan lingkungan sangat penting presenta la importancia de la limpieza.' },
                                        { vocabId: 'v360', type: 'mc', prompt: '¿Cuál de estas frases usa «sehat» como adjetivo?', options: ['Saya sehat.', 'Kesehatan sangat penting.', 'Kebersihan lingkungan sangat penting.'], answer: 0, explanation: 'Saya sehat describe el estado de una persona; kesehatan y kebersihan son nombres.' }
                                    ]
                                },
                                {
                                    title: 'Leer y producir frases sobre cualidades',
                                    objective: 'Integra los nombres de cualidad y sus adjetivos en frases completas.',
                                    grammar: 'Reconoce la función de cada forma por su uso en la oración: sehat y bersih describen; kesehatan y kebersihan nombran estados o cualidades.',
                                    reviewVocabIds: ['b1u12_kesehatan', 'a2u20_kebersihan', 'v360', 'v383'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1u12_kesehatan', type: 'mc', prompt: 'Lee: «Kesehatan sangat penting. Kamar saya bersih». ¿Qué dos temas aparecen?', options: ['Salud e higiene', 'Familia y oportunidades', 'Accidentes y cultura'], answer: 0, explanation: 'La primera frase habla de la salud y la segunda describe una habitación limpia.' },
                                        { vocabId: 'v360', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Estoy sano/a».', answer: 'Saya sehat.', explanation: 'Saya sehat expresa que la persona está sana.' },
                                        { vocabId: 'v383', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kamar saya bersih.', explanation: 'La oración describe una habitación limpia.' },
                                        { vocabId: 'v360', type: 'order', prompt: 'Ordena: «Estoy sano/a».', words: ['Saya', 'sehat.'], correctOrder: ['Saya', 'sehat.'], explanation: 'Saya sehat significa «Estoy sano/a».' }
                                    ]
                                },
                                {
                                    "title": "Relacionar salud y limpieza en contexto",
                                    "objective": "Reconoce los nombres de cualidad y los adjetivos que aparecen en frases breves.",
                                    "grammar": "Kesehatan y kebersihan nombran conceptos; sehat y bersih describen estados o cualidades. Observa qué función cumple cada forma en la oración.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [
                                        "b1u12_kesehatan",
                                        "a2u20_kebersihan",
                                        "v360",
                                        "v383"
                                    ],
                                    "exercises": [
                                        {
                                            "vocabId": "a2u20_kebersihan",
                                            "type": "mc",
                                            "prompt": "¿Qué palabra nombra la limpieza?",
                                            "options": [
                                                "Kebersihan",
                                                "Bersih",
                                                "Sehat"
                                            ],
                                            "answer": 0,
                                            "explanation": "Kebersihan nombra la cualidad de estar limpio."
                                        },
                                        {
                                            "vocabId": "a2u20_kebersihan",
                                            "type": "translate_es_id",
                                            "prompt": "Traduce: La limpieza del entorno es muy importante.",
                                            "answer": "Kebersihan lingkungan sangat penting.",
                                            "explanation": "Kebersihan nombra la limpieza; la frase completa expresa su importancia."
                                        }
                                    ]
                                },
                                {
                                    "title": "Producir descripciones de cualidad",
                                    "objective": "Organiza y escribe frases que distinguen un estado de salud de una cualidad de limpieza.",
                                    "grammar": "Sehat y bersih funcionan como descripciones; kesehatan y kebersihan nombran los conceptos relacionados. La posición de cada forma en la frase ayuda a reconocer su función.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [
                                        "b1u12_kesehatan",
                                        "a2u20_kebersihan",
                                        "v360",
                                        "v383"
                                    ],
                                    "exercises": [
                                        {
                                            "vocabId": "v383",
                                            "type": "order",
                                            "prompt": "Ordena: «Mi habitación está limpia».",
                                            "words": [
                                                "Kamar",
                                                "saya",
                                                "bersih."
                                            ],
                                            "correctOrder": [
                                                "Kamar",
                                                "saya",
                                                "bersih."
                                            ],
                                            "explanation": "Kamar saya bersih describe una habitación limpia."
                                        },
                                        {
                                            "vocabId": "v360",
                                            "type": "write",
                                            "prompt": "Escribe dos frases: una sobre tu salud y otra sobre la limpieza de tu habitación.",
                                            "hint": "Usa sehat y bersih como descripciones.",
                                            "modelAnswer": "Saya sehat. Kamar saya bersih.",
                                            "explanation": "El modelo usa sehat y bersih para describir dos estados o cualidades."
                                        }
                                    ]
                                }
                                ]
                        },
{
                            id: 'b1_u14',
                            title: 'Unidad 14: ke-an — conceptos en contexto',
                            desc: 'Interpreta nombres ya conocidos de familia, oportunidad, situación, accidente y cultura dentro de textos breves.',
                            grammar: 'Algunas palabras con ke-an son formas lexicalizadas cuyo significado se aprende como una unidad: kesempatan (oportunidad), keadaan (situación o estado), kecelakaan (accidente) y kebudayaan (cultura). Keluarga también forma parte del vocabulario conocido. No deduzcas una traducción única del afijo; atiende a cada palabra y a su contexto.',
                            vocab: [
                                { id: 'v20', idn: 'Keluarga', esp: 'Familia', ex: 'Ini keluarga saya.', exEsp: 'Esta es mi familia.' },
                                { id: 'a2u12_kesempatan', idn: 'Kesempatan', esp: 'Oportunidad', ex: 'Saya punya kesempatan.', exEsp: 'Tengo una oportunidad.' },
                                { id: 'b1u12_kecelakaan', idn: 'Kecelakaan', esp: 'Accidente', ex: 'Kecelakaan itu terjadi kemarin.', exEsp: 'El accidente ocurrió ayer.' },
                                { id: 'b1u12_keadaan', idn: 'Keadaan', esp: 'Situación; estado; condición', ex: 'Keadaan sekarang lebih baik.', exEsp: 'La situación actual está mejor.' },
                                { id: 'b1u12_kebudayaan', idn: 'Kebudayaan', esp: 'Cultura', ex: 'Kebudayaan Indonesia beragam.', exEsp: 'La cultura indonesia es diversa.' }
                            ],
                            lessons: [
                                {
                                    title: 'Familia y oportunidad',
                                    objective: 'Reconoce el significado de palabras completas y reutiliza vocabulario conocido en frases propias.',
                                    grammar: 'Kesempatan significa oportunidad y keluarga significa familia. Son palabras que conviene aprender en expresiones completas, no traducir mediante una regla mecánica del afijo.',
                                    reviewVocabIds: ['v20', 'a2u12_kesempatan'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'a2u12_kesempatan', type: 'mc', prompt: 'Lee: «Saya punya kesempatan». ¿Qué significa «kesempatan»?', options: ['Oportunidad', 'Familia', 'Accidente'], answer: 0, explanation: 'Kesempatan significa oportunidad.' },
                                        { vocabId: 'a2u12_kesempatan', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Tengo una oportunidad».', answer: 'Saya punya kesempatan.', explanation: 'Saya punya kesempatan significa «Tengo una oportunidad».' },
                                        { vocabId: 'v20', type: 'order', prompt: 'Ordena: «Esta es mi familia».', words: ['Ini', 'keluarga', 'saya.'], correctOrder: ['Ini', 'keluarga', 'saya.'], explanation: 'Ini keluarga saya significa «Esta es mi familia».' },
                                        { vocabId: 'a2u12_kesempatan', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Saya punya kesempatan.', explanation: 'La frase dice «Tengo una oportunidad».' },
                                        { vocabId: 'v20', type: 'write', prompt: 'Escribe dos frases: presenta a tu familia y menciona una oportunidad que tengas.', hint: 'Usa una frase con cada nombre ya estudiado.', modelAnswer: 'Ini keluarga saya. Saya punya kesempatan.', explanation: 'El modelo presenta a la familia y después expresa que existe una oportunidad.' }
                                    ]
                                },
                                {
                                    title: 'Situaciones y accidentes',
                                    objective: 'Distingue una situación de un suceso y comprende ambas palabras dentro de oraciones completas.',
                                    grammar: 'Keadaan se refiere a una situación, estado o condición; kecelakaan nombra un accidente. Sus significados concretos no se obtienen traduciendo ke-an de una sola manera.',
                                    reviewVocabIds: ['b1u12_keadaan', 'b1u12_kecelakaan'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1u12_keadaan', type: 'mc', prompt: 'En «Keadaan sekarang lebih baik», ¿qué significa «keadaan»?', options: ['Situación o estado', 'Oportunidad', 'Cultura'], answer: 0, explanation: 'Keadaan se refiere a la situación o condición actual.' },
                                        { vocabId: 'b1u12_keadaan', type: 'translate_es_id', prompt: 'Traduce al indonesio: «La situación actual está mejor».', answer: 'Keadaan sekarang lebih baik.', explanation: 'Keadaan sekarang lebih baik expresa que la situación actual está mejor.' },
                                        { vocabId: 'b1u12_kecelakaan', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kecelakaan itu terjadi kemarin.', explanation: 'La frase informa de un accidente ocurrido ayer.' },
                                        { vocabId: 'b1u12_kecelakaan', type: 'order', prompt: 'Ordena: «El accidente ocurrió ayer».', words: ['Kecelakaan', 'itu', 'terjadi', 'kemarin.'], correctOrder: ['Kecelakaan', 'itu', 'terjadi', 'kemarin.'], explanation: 'Kecelakaan itu terjadi kemarin significa «El accidente ocurrió ayer».' },
                                        { vocabId: 'b1u12_kecelakaan', type: 'mc', prompt: 'En «Kecelakaan itu terjadi kemarin», ¿qué pasó?', options: ['Ocurrió un accidente', 'La situación mejoró', 'La familia tuvo una oportunidad'], answer: 0, explanation: 'Kecelakaan itu terjadi kemarin informa de un accidente.' }
                                    ]
                                },
                                {
                                    title: 'Cultura en contexto',
                                    objective: 'Interpreta kebudayaan en una frase y relaciona el tema cultural con otros nombres ya conocidos.',
                                    grammar: 'Kebudayaan significa cultura. Se aprende como una palabra completa; el contexto indica de qué cultura se habla y qué se afirma sobre ella.',
                                    reviewVocabIds: ['b1u12_kebudayaan', 'v20', 'a2u12_kesempatan'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1u12_kebudayaan', type: 'mc', prompt: 'Lee: «Kebudayaan Indonesia penting». ¿Qué tema nombra «kebudayaan»?', options: ['La cultura', 'La salud', 'La limpieza'], answer: 0, explanation: 'Kebudayaan nombra la cultura.' },
                                        { vocabId: 'b1u12_kebudayaan', type: 'translate_es_id', prompt: 'Traduce al indonesio: «La cultura de Indonesia es importante».', answer: 'Kebudayaan Indonesia penting.', explanation: 'Kebudayaan Indonesia penting expresa que la cultura indonesia es importante.' },
                                        { vocabId: 'b1u12_kebudayaan', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kebudayaan Indonesia penting.', explanation: 'La frase dice que la cultura indonesia es importante.' },
                                        { vocabId: 'b1u12_kebudayaan', type: 'order', prompt: 'Ordena: «La cultura de Indonesia es importante».', words: ['Kebudayaan', 'Indonesia', 'penting.'], correctOrder: ['Kebudayaan', 'Indonesia', 'penting.'], explanation: 'Kebudayaan Indonesia penting significa «La cultura indonesia es importante».' }
                                    ]
                                },
                                {
                                    "title": "Relacionar familia y oportunidad",
                                    "objective": "Reconoce keluarga y kesempatan en expresiones completas y distingue sus significados.",
                                    "grammar": "Keluarga nombra a la familia y kesempatan a una oportunidad. Aprende cada palabra en una expresión completa, sin atribuirle una traducción mecánica al afijo.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [
                                        "v20",
                                        "a2u12_kesempatan",
                                        "b1u12_kecelakaan",
                                        "b1u12_keadaan",
                                        "b1u12_kebudayaan"
                                    ],
                                    "exercises": [
                                        {
                                            "vocabId": "v20",
                                            "type": "mc",
                                            "prompt": "En «Ini keluarga saya», ¿qué significa «keluarga»?",
                                            "options": [
                                                "Familia",
                                                "Oportunidad",
                                                "Accidente"
                                            ],
                                            "answer": 0,
                                            "explanation": "Keluarga significa familia."
                                        },
                                        {
                                            "vocabId": "a2u12_kesempatan",
                                            "type": "translate_es_id",
                                            "prompt": "Traduce: Tengo una oportunidad.",
                                            "answer": "Saya punya kesempatan.",
                                            "explanation": "Kesempatan nombra la oportunidad."
                                        }
                                    ]
                                },
                                {
                                    "title": "Integrar situaciones, accidentes y cultura",
                                    "objective": "Relaciona keadaan, kecelakaan y kebudayaan con el contexto de cada frase.",
                                    "grammar": "Keadaan se refiere a una situación o condición, kecelakaan a un accidente y kebudayaan a la cultura. Cada palabra tiene un significado propio que se reconoce en la oración.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [
                                        "v20",
                                        "a2u12_kesempatan",
                                        "b1u12_kecelakaan",
                                        "b1u12_keadaan",
                                        "b1u12_kebudayaan"
                                    ],
                                    "exercises": [
                                        {
                                            "vocabId": "b1u12_keadaan",
                                            "type": "order",
                                            "prompt": "Ordena: «La situación actual está mejor».",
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
                                            "explanation": "Keadaan sekarang lebih baik habla de una situación actual."
                                        },
                                        {
                                            "vocabId": "b1u12_kecelakaan",
                                            "type": "listen",
                                            "prompt": "Escucha y escribe la oración completa.",
                                            "answer": "Kecelakaan itu terjadi kemarin.",
                                            "explanation": "La frase informa de un accidente ocurrido ayer."
                                        }
                                    ]
                                }
                                ]
                        },
{
                            id: 'b1_u15',
                            title: 'Unidad 15: yang — nombres y adjetivos',
                            desc: 'Aprende a precisar personas y cosas con descripciones introducidas por yang.',
                            grammar: 'Yang introduce una descripción que especifica el nombre anterior: teman yang baik (el amigo que es bueno), buku yang saya baca (el libro que leo). No cambia según género ni número. En esta unidad se combina primero con adjetivos conocidos y después con cláusulas breves.',
                            vocab: [
                                { id: 'b1v051', idn: 'Yang', esp: 'Partícula que introduce una descripción o cláusula relativa', ex: 'Teman yang baik membaca buku.', exEsp: 'El amigo que es bueno lee un libro.' },
                                { id: 'v53', idn: 'Teman', esp: 'Amigo/a', ex: 'Teman saya membaca buku.', exEsp: 'Mi amigo/a lee un libro.' },
                                { id: 'v1002', idn: 'Baik', esp: 'Bueno/a; bien', ex: 'Teman saya baik.', exEsp: 'Mi amigo/a es bueno/a.' },
                                { id: 'v52', idn: 'Buku', esp: 'Libro', ex: 'Ini buku saya.', exEsp: 'Este es mi libro.' },
                                { id: 'v211', idn: 'Membaca', esp: 'Leer (forma activa)', ex: 'Saya membaca buku.', exEsp: 'Leo un libro.' }
                            ],
                            lessons: [
                                {
                                    title: 'Yang + adjetivo',
                                    objective: 'Identifica cómo yang enlaza un nombre con una descripción adjetival.',
                                    grammar: 'En teman yang baik, el nombre teman queda precisado por yang baik. La descripción va después del nombre; yang no se traduce siempre con una sola palabra española.',
                                    reviewVocabIds: ['v1002', 'b1u10_pelajaran', 'v53', 'v52', 'v211'],
                                    vocabIds: ['b1v051'],
                                    exercises: [
                                        { vocabId: 'b1v051', type: 'mc', prompt: 'En «teman yang baik», ¿qué función cumple la palabra que enlaza el nombre con su descripción?', options: ['Introduce la descripción que sigue', 'Marca una acción pasada', 'Indica pluralidad'], answer: 0, explanation: 'Yang introduce la descripción baik y permite precisar a qué amigo se refiere la frase.' },
                                        { vocabId: 'v53', type: 'translate_es_id', prompt: 'Traduce: «El amigo que es bueno lee un libro».', answer: 'Teman yang baik membaca buku.', explanation: 'Teman es el nombre; yang baik lo describe y membaca buku completa la oración.' },
                                        { vocabId: 'b1v051', type: 'order', prompt: 'Ordena la frase: «El amigo que es bueno lee un libro».', words: ['Teman', 'yang', 'baik', 'membaca', 'buku.'], correctOrder: ['Teman', 'yang', 'baik', 'membaca', 'buku.'], explanation: 'La descripción yang baik aparece inmediatamente después del nombre teman.' },
                                        { vocabId: 'b1v051', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Teman yang baik membaca buku.', explanation: 'La frase identifica al amigo mediante la descripción yang baik.' },
                                        { vocabId: 'b1v051', type: 'write', prompt: 'Escribe dos frases breves para describir a un amigo usando yang.', hint: 'Puedes combinar teman, yang y baik; añade una segunda oración con membaca buku.', modelAnswer: 'Teman saya baik. Teman yang baik membaca buku.', explanation: 'La segunda oración usa yang baik para precisar el nombre teman.' }
                                    ]
                                },
                                {
                                    title: 'Yang + cláusula breve',
                                    objective: 'Reconoce una cláusula que especifica un libro mediante la acción de leer.',
                                    grammar: 'En buku yang saya baca, la cláusula saya baca identifica el libro. El nombre aparece primero y la información que lo precisa comienza con yang.',
                                    reviewVocabIds: ['v52', 'v211', 'b1v051', 'v1002'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v051', type: 'mc', prompt: 'En «buku yang saya baca», ¿qué parte identifica el libro?', options: ['Solo buku', 'La cláusula yang saya baca', 'Solo saya'], answer: 1, explanation: 'Yang saya baca aporta la información que permite identificar el libro.' },
                                        { vocabId: 'v52', type: 'translate_es_id', prompt: 'Traduce: «El libro que leo es mío».', answer: 'Buku yang saya baca milik saya.', explanation: 'Buku yang saya baca significa «el libro que leo»; milik saya indica que es mío.' },
                                        { vocabId: 'b1v051', type: 'order', prompt: 'Ordena: «El libro que leo es mío».', words: ['Buku', 'yang', 'saya', 'baca', 'milik', 'saya.'], correctOrder: ['Buku', 'yang', 'saya', 'baca', 'milik', 'saya.'], explanation: 'La cláusula relativa yang saya baca sigue al nombre buku.' },
                                        { vocabId: 'b1v051', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Buku yang saya baca milik saya.', explanation: 'La oración identifica el libro por la acción de leerlo y después expresa pertenencia.' },
                                        { vocabId: 'b1v051', type: 'write', prompt: 'Describe un libro usando una cláusula que comience con yang.', hint: 'Usa buku yang saya baca y completa la idea con milik saya.', modelAnswer: 'Buku yang saya baca milik saya.', explanation: 'La cláusula yang saya baca precisa el nombre buku.' }
                                    ]
                                },
                                {
                                    title: 'Leer descripciones relativas',
                                    objective: 'Integra descripciones adjetivales y cláusulas breves en un texto coherente.',
                                    grammar: 'Compara teman yang baik y buku yang saya baca. En ambos casos, yang introduce información que precisa el nombre anterior; lo que sigue puede ser un adjetivo o una cláusula.',
                                    reviewVocabIds: ['b1u11_pertanyaan', 'b1u11_percakapan', 'b1v051', 'v1002'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v051', type: 'mc', prompt: 'Lee: «Teman saya membaca buku. Buku yang saya baca milik saya». ¿Qué frase identifica el libro?', options: ['Teman saya', 'Buku yang saya baca', 'Milik saya'], answer: 1, explanation: 'Buku yang saya baca identifica el libro mediante la cláusula introducida por yang.' },
                                        { vocabId: 'v1002', type: 'translate_es_id', prompt: 'Traduce: «Mi amigo lee el libro que es bueno».', answer: 'Teman saya membaca buku yang baik.', explanation: 'Yang baik describe al nombre buku.' },
                                        { vocabId: 'b1v051', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Teman saya membaca buku yang baik.', explanation: 'La oración contiene una descripción relativa con yang baik.' },
                                        { vocabId: 'b1v051', type: 'write', prompt: 'Escribe un pequeño texto de dos frases sobre un amigo y un libro, usando yang al menos una vez.', hint: 'Puedes presentar a tu amigo y después describir el libro que lees.', modelAnswer: 'Teman saya membaca buku. Buku yang saya baca milik saya.', explanation: 'El texto combina una oración principal con una cláusula relativa introducida por yang.' }
                                    ]
                                },
                                {
                                    "title": "Aplicar yang + adjetivo en contexto",
                                    "objective": "Interpreta la descripción introducida por yang después de un nombre.",
                                    "grammar": "En teman yang baik, la expresión yang baik describe al nombre teman. La descripción sigue al nombre y ayuda a identificarlo.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [
                                        "b1v051",
                                        "v53",
                                        "v1002",
                                        "v52",
                                        "v211"
                                    ],
                                    "exercises": [
                                        {
                                            "vocabId": "b1v051",
                                            "type": "mc",
                                            "prompt": "En «Teman yang baik membaca buku», ¿qué aporta «yang baik»?",
                                            "options": [
                                                "Describe a teman",
                                                "Nombra una acción pasada",
                                                "Indica pluralidad"
                                            ],
                                            "answer": 0,
                                            "explanation": "Yang baik describe al nombre teman."
                                        },
                                        {
                                            "vocabId": "v53",
                                            "type": "translate_es_id",
                                            "prompt": "Traduce: El amigo que es bueno lee un libro.",
                                            "answer": "Teman yang baik membaca buku.",
                                            "explanation": "Teman yang baik identifica al amigo mediante una descripción."
                                        }
                                    ]
                                },
                                {
                                    "title": "Usar yang para identificar un libro",
                                    "objective": "Reconoce y produce una cláusula relativa que precisa el nombre buku.",
                                    "grammar": "En buku yang saya baca, la cláusula yang saya baca identifica el libro. La información relativa aparece después del nombre principal.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [
                                        "b1v051",
                                        "v53",
                                        "v1002",
                                        "v52",
                                        "v211"
                                    ],
                                    "exercises": [
                                        {
                                            "vocabId": "b1v051",
                                            "type": "order",
                                            "prompt": "Ordena: «El libro que leo es mío».",
                                            "words": [
                                                "Buku",
                                                "yang",
                                                "saya",
                                                "baca",
                                                "milik",
                                                "saya."
                                            ],
                                            "correctOrder": [
                                                "Buku",
                                                "yang",
                                                "saya",
                                                "baca",
                                                "milik",
                                                "saya."
                                            ],
                                            "explanation": "Buku yang saya baca identifica el libro antes de indicar que es mío."
                                        },
                                        {
                                            "vocabId": "b1v051",
                                            "type": "write",
                                            "prompt": "Escribe una frase sobre un libro usando «yang».",
                                            "hint": "Puedes usar buku yang saya baca y completar con milik saya.",
                                            "modelAnswer": "Buku yang saya baca milik saya.",
                                            "explanation": "La cláusula yang saya baca precisa el nombre buku."
                                        }
                                    ]
                                }
                                ]
                        }
];
units.forEach((unit,index)=>{ unit.unitNumber=13+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1=root.GUARDI_CURRICULUM_BLOCKS.id.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1['13-15']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
