(function(root){
'use strict';
const units = [
{
                            id: 'b1_u16',
                            title: 'Unidad 16: yang — personas, cosas y lugares',
                            desc: 'Amplía las cláusulas relativas con orang, hal y tempat para precisar de quién o de qué se habla.',
                            grammar: 'La estructura nombre + yang + descripción también se usa con nombres de personas, cosas y lugares: orang yang baik (la persona que es buena), hal yang baik (la cosa buena), tempat yang dekat (el lugar que está cerca). El nombre principal indica de qué se habla; la parte con yang lo especifica.',
                            vocab: [
                                { id: 'b1v052', idn: 'Orang', esp: 'Persona; gente', ex: 'Orang yang baik membaca buku.', exEsp: 'La persona buena lee un libro.' },
                                { id: 'b1v053', idn: 'Tempat', esp: 'Lugar', ex: 'Tempat yang dekat itu baik.', exEsp: 'El lugar que está cerca es bueno.' },
                                { id: 'b1v054', idn: 'Hal', esp: 'Asunto; cosa; hecho', ex: 'Hal yang baik itu ada di sini.', exEsp: 'La cosa buena está aquí.' },
                                { id: 'v1002', idn: 'Baik', esp: 'Bueno/a; bien', ex: 'Orang yang baik membaca buku.', exEsp: 'La persona buena lee un libro.' },
                                { id: 'v53', idn: 'Teman', esp: 'Amigo/a', ex: 'Teman saya membaca buku.', exEsp: 'Mi amigo/a lee un libro.' },
                                { id: 'v52', idn: 'Buku', esp: 'Libro', ex: 'Ini buku saya.', exEsp: 'Este es mi libro.' },
                                { id: 'v211', idn: 'Membaca', esp: 'Leer (forma activa)', ex: 'Teman saya membaca buku.', exEsp: 'Mi amigo/a lee un libro.' }
                            ],
                            lessons: [
                                {
                                    title: 'Personas: orang yang...',
                                    objective: 'Usa orang yang para identificar a una persona mediante una característica o una acción.',
                                    grammar: 'Orang significa persona. En orang yang baik, la descripción yang baik especifica a la persona. También puede seguir una cláusula: orang yang membaca buku, la persona que lee un libro.',
                                    reviewVocabIds: ['b1v051', 'v53', 'v1002'],
                                    vocabIds: ['b1v052'],
                                    exercises: [
                                        { vocabId: 'b1v052', type: 'mc', prompt: 'En «orang yang baik», ¿qué nombre se está describiendo?', options: ['Baik', 'Yang', 'Orang'], answer: 2, explanation: 'Orang es el nombre principal; yang baik lo describe.' },
                                        { vocabId: 'v1002', type: 'translate_es_id', prompt: 'Traduce: «La persona buena lee un libro».', answer: 'Orang yang baik membaca buku.', explanation: 'Orang yang baik identifica a la persona; itu teman saya completa la oración.' },
                                        { vocabId: 'b1v052', type: 'order', prompt: 'Ordena: «La persona que es buena es mi amigo/a».', words: ['Orang', 'yang', 'baik', 'itu', 'teman', 'saya.'], correctOrder: ['Orang', 'yang', 'baik', 'itu', 'teman', 'saya.'], explanation: 'La cláusula yang baik aparece después de orang.' },
                                        { vocabId: 'b1v052', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Orang yang baik membaca buku.', explanation: 'La frase identifica a la persona por su cualidad.' },
                                        { vocabId: 'v53', type: 'write', prompt: 'Escribe una frase para describir a una persona usando orang yang.', hint: 'Usa orang yang baik y completa la oración con una información conocida.', modelAnswer: 'Teman saya adalah orang yang baik.', explanation: 'La expresión orang yang baik describe a una persona.' }
                                    ]
                                },
                                {
                                    title: 'Cosas: hal yang...',
                                    objective: 'Interpreta hal yang como una expresión que identifica un asunto o una cosa.',
                                    grammar: 'Hal puede referirse a un asunto, una cosa o un hecho. En hal yang baik, la parte yang baik especifica de qué asunto o cosa se habla.',
                                    reviewVocabIds: ['b1v051', 'b1v052', 'v52', 'v211'],
                                    vocabIds: ['b1v054'],
                                    exercises: [
                                        { vocabId: 'b1v054', type: 'mc', prompt: 'En «hal yang baik», ¿qué aporta yang baik?', options: ['Una descripción de hal', 'El nombre de una persona', 'Una marca de pasado'], answer: 0, explanation: 'Yang baik describe el asunto o la cosa nombrada por hal.' },
                                        { vocabId: 'b1v054', type: 'translate_es_id', prompt: 'Traduce: «La cosa buena está aquí».', answer: 'Hal yang baik itu ada di sini.', explanation: 'Hal yang baik identifica la cosa; itu ada di sini indica que está aquí.' },
                                        { vocabId: 'b1v054', type: 'order', prompt: 'Ordena: «La cosa buena está aquí».', words: ['Hal', 'yang', 'baik', 'itu', 'ada', 'di', 'sini.'], correctOrder: ['Hal', 'yang', 'baik', 'itu', 'ada', 'di', 'sini.'], explanation: 'La expresión relativa yang baik sigue al nombre hal.' },
                                        { vocabId: 'b1v054', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Hal yang baik itu ada di sini.', explanation: 'La frase identifica una cosa o un asunto por medio de yang baik.' },
                                        { vocabId: 'b1v054', type: 'write', prompt: 'Escribe una frase sobre una cosa o un asunto usando hal yang.', hint: 'Puedes usar hal yang baik y completar con ada di sini.', modelAnswer: 'Hal yang baik itu ada di sini.', explanation: 'Yang baik precisa el significado del nombre hal.' }
                                    ]
                                },
                                {
                                    title: 'Lugares y texto integrado',
                                    objective: 'Combina orang, hal y tempat con descripciones relativas en un texto breve.',
                                    grammar: 'Tempat significa lugar. En tempat yang dekat, la cláusula yang dekat identifica el lugar. La misma estructura funciona con orang y hal: cambia el nombre principal, no la forma yang.',
                                    reviewVocabIds: ['b1v051', 'b1v052', 'b1v054', 'v53', 'v1002', 'v52'],
                                    vocabIds: ['b1v053'],
                                    exercises: [
                                        { vocabId: 'b1v053', type: 'mc', prompt: '¿Qué palabra nombra un lugar en la expresión «tempat yang dekat»?', options: ['Yang', 'Tempat', 'Dekat'], answer: 1, explanation: 'Tempat significa lugar; yang dekat lo describe.' },
                                        { vocabId: 'b1v053', type: 'translate_es_id', prompt: 'Traduce: «El lugar que está cerca es bueno».', answer: 'Tempat yang dekat itu baik.', explanation: 'Tempat es el nombre principal y yang dekat es la descripción relativa.' },
                                        { vocabId: 'b1v053', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Tempat yang dekat itu baik.', explanation: 'La frase identifica un lugar mediante la descripción yang dekat.' },
                                        { vocabId: 'v52', type: 'write', prompt: 'Escribe tres frases breves: una sobre una persona, otra sobre una cosa y otra sobre un lugar. Usa yang en cada una.', hint: 'Combina orang, hal y tempat con yang baik o yang dekat.', modelAnswer: 'Orang yang baik membaca buku. Hal yang baik itu ada di sini. Tempat yang dekat itu baik.', explanation: 'El texto aplica la misma estructura relativa a personas, cosas y lugares.' }
                                    ]
                                },
                                {
                                    "title": "Distinguir personas y cosas descritas con yang",
                                    "objective": "Identifica el nombre principal y la descripción que lo sigue en una frase.",
                                    "grammar": "Orang yang baik describe a una persona; hal yang baik describe un asunto o una cosa. Yang introduce la información que precisa el nombre anterior.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [
                                        "b1v052",
                                        "b1v053",
                                        "b1v054",
                                        "v1002",
                                        "v53",
                                        "v52",
                                        "v211"
                                    ],
                                    "exercises": [
                                        {
                                            "vocabId": "b1v052",
                                            "type": "mc",
                                            "prompt": "En «Orang yang baik membaca buku», ¿qué nombre se describe?",
                                            "options": [
                                                "Orang",
                                                "Baik",
                                                "Buku"
                                            ],
                                            "answer": 0,
                                            "explanation": "Orang es el nombre principal; yang baik lo describe."
                                        },
                                        {
                                            "vocabId": "v1002",
                                            "type": "translate_es_id",
                                            "prompt": "Traduce: La persona buena lee un libro.",
                                            "answer": "Orang yang baik membaca buku.",
                                            "explanation": "Orang yang baik identifica a la persona mediante su cualidad."
                                        }
                                    ]
                                },
                                {
                                    "title": "Describir lugares con yang",
                                    "objective": "Construye una descripción relativa para identificar un lugar y la integra en un texto breve.",
                                    "grammar": "Tempat significa lugar. En tempat yang dekat, yang dekat describe al nombre tempat. La misma estructura también aparece con orang y hal.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [
                                        "b1v052",
                                        "b1v053",
                                        "b1v054",
                                        "v1002",
                                        "v53",
                                        "v52",
                                        "v211"
                                    ],
                                    "exercises": [
                                        {
                                            "vocabId": "b1v053",
                                            "type": "order",
                                            "prompt": "Ordena: «El lugar que está cerca es bueno».",
                                            "words": [
                                                "Tempat",
                                                "yang",
                                                "dekat",
                                                "itu",
                                                "baik."
                                            ],
                                            "correctOrder": [
                                                "Tempat",
                                                "yang",
                                                "dekat",
                                                "itu",
                                                "baik."
                                            ],
                                            "explanation": "Tempat yang dekat identifica el lugar mediante la descripción yang dekat."
                                        },
                                        {
                                            "vocabId": "b1v053",
                                            "type": "write",
                                            "prompt": "Escribe tres frases breves: una sobre una persona, otra sobre una cosa y otra sobre un lugar.",
                                            "hint": "Puedes usar orang yang baik, hal yang baik y tempat yang dekat.",
                                            "modelAnswer": "Orang yang baik membaca buku. Hal yang baik itu ada di sini. Tempat yang dekat itu baik.",
                                            "explanation": "El modelo aplica yang a personas, cosas y lugares."
                                        }
                                    ]
                                }
                                ]
                        },
{
                            id: 'b1_u17',
                            title: 'Unidad 17: yang — preguntas, voz pasiva y superlativos',
                            desc: 'Practica apa yang, yang mana, cláusulas relativas pasivas y yang paling; termina con un repaso acumulativo.',
                            grammar: 'Apa yang pregunta por aquello que realiza o recibe una acción: apa yang dia baca? Yang mana pregunta cuál de varias opciones: buku yang mana? En una relativa pasiva, el nombre se precisa con yang + forma pasiva: buku yang dibaca Rina (el libro que lee Rina). Yang paling + adjetivo expresa el grado máximo: buku yang paling baik. Paling se incluye con estado cross_checked_secondary; la consulta directa de su entrada oficial KBBI VI no estuvo disponible.',
                            vocab: [
                                { id: 'v298', idn: 'Apa', esp: 'Qué', ex: 'Apa yang dia baca?', exEsp: '¿Qué lee él/ella?' },
                                { id: 'v348', idn: 'Mana', esp: 'Dónde; cuál (según el contexto)', ex: 'Buku yang mana?', exEsp: '¿Qué libro? / ¿Cuál libro?' },
                                { id: 'v52', idn: 'Buku', esp: 'Libro', ex: 'Buku yang dibaca Rina ada di sini.', exEsp: 'El libro que lee Rina está aquí.' },
                                { id: 'v211', idn: 'Membaca', esp: 'Leer (forma activa)', ex: 'Saya membaca buku.', exEsp: 'Leo un libro.' },
                                { id: 'v8', idn: 'Dibaca', esp: 'Leído/a; se lee', ex: 'Buku dibaca oleh Rina.', exEsp: 'El libro es leído por Rina.' },
                                { id: 'b1v001', idn: 'Ditulis', esp: 'Escrito/a; se escribe', ex: 'Surat ditulis oleh Rina.', exEsp: 'La carta es escrita por Rina.' },
                                { id: 'b1v055', idn: 'Paling', esp: 'El/la más; grado máximo', ex: 'Buku yang paling baik itu milik saya.', exEsp: 'El libro que es el mejor es mío.' },
                                { id: 'b1u12_kesehatan', idn: 'Kesehatan', esp: 'Salud', ex: 'Kesehatan sangat penting.', exEsp: 'La salud es muy importante.' },
                                { id: 'a2u20_kebersihan', idn: 'Kebersihan', esp: 'Limpieza', ex: 'Kebersihan lingkungan sangat penting.', exEsp: 'La limpieza del entorno es muy importante.' },
                                { id: 'v1002', idn: 'Baik', esp: 'Bueno/a; bien', ex: 'Buku yang paling baik itu milik saya.', exEsp: 'El libro que es el mejor es mío.' }
                            ],
                            lessons: [
                                {
                                    title: 'Apa yang y yang mana',
                                    objective: 'Formula preguntas sobre el contenido de una acción y sobre cuál de varias opciones se elige.',
                                    grammar: 'Apa yang pregunta «qué es lo que…»: apa yang dia baca? Yang mana pregunta «cuál»: buku yang mana? La palabra yang permanece igual; apa y mana determinan el tipo de pregunta.',
                                    reviewVocabIds: ['b1v051', 'v8', 'b1v001', 'v298', 'v348', 'v52', 'v211'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'v298', type: 'mc', prompt: 'En «Apa yang dia baca?», ¿qué se pregunta?', options: ['Qué lee él/ella', 'Dónde está el libro', 'Quién escribió el libro'], answer: 0, explanation: 'Apa yang dia baca pregunta por el contenido de la acción de leer.' },
                                        { vocabId: 'v298', type: 'translate_es_id', prompt: 'Traduce: «¿Qué lee él/ella?».', answer: 'Apa yang dia baca?', explanation: 'Apa yang introduce la pregunta por aquello que dia baca.' },
                                        { vocabId: 'v298', type: 'order', prompt: 'Ordena: «¿Qué lee él/ella?».', words: ['Apa', 'yang', 'dia', 'baca?'], correctOrder: ['Apa', 'yang', 'dia', 'baca?'], explanation: 'La pregunta empieza con apa yang y continúa con el sujeto y el verbo.' },
                                        { vocabId: 'v298', type: 'listen', prompt: 'Escucha y escribe la pregunta completa.', answer: 'Apa yang dia baca?', explanation: 'La pregunta solicita saber qué lee esa persona.' },
                                        { vocabId: 'v348', type: 'write', prompt: 'Escribe una pregunta con yang mana para pedir que alguien identifique un libro entre varias opciones.', hint: 'Comienza con buku yang mana y añade una cláusula breve.', modelAnswer: 'Buku yang mana yang dibaca Rina?', explanation: 'Yang mana pregunta cuál de los libros se identifica; la segunda cláusula precisa la opción.' }
                                    ]
                                },
                                {
                                    title: 'Cláusulas relativas con voz pasiva',
                                    objective: 'Distingue una relativa activa de una pasiva y reconoce el papel de dibaca y ditulis.',
                                    grammar: 'Compara buku yang saya baca (el libro que yo leo) con buku yang dibaca Rina (el libro que lee Rina). En la segunda, dibaca es pasiva: el libro recibe la acción. También se puede decir surat yang ditulis Rina para identificar una carta por la acción de escribirla.',
                                    reviewVocabIds: ['v8', 'b1v001', 'v298', 'v348'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'v8', type: 'mc', prompt: 'En «Buku yang dibaca Rina», ¿qué papel tiene el libro?', options: ['Realiza la acción de leer', 'Recibe la acción de leer', 'Es quien escribe la carta'], answer: 1, explanation: 'Dibaca es una forma pasiva: el libro recibe la acción de leer.' },
                                        { vocabId: 'v8', type: 'translate_es_id', prompt: 'Traduce: «El libro que lee Rina está aquí».', answer: 'Buku yang dibaca Rina ada di sini.', explanation: 'Yang dibaca Rina identifica el libro mediante una cláusula pasiva.' },
                                        { vocabId: 'v8', type: 'order', prompt: 'Ordena: «El libro que lee Rina está aquí».', words: ['Buku', 'yang', 'dibaca', 'Rina', 'ada', 'di', 'sini.'], correctOrder: ['Buku', 'yang', 'dibaca', 'Rina', 'ada', 'di', 'sini.'], explanation: 'La forma pasiva dibaca sigue a yang y precede al agente Rina.' },
                                        { vocabId: 'b1v001', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Surat yang ditulis Rina ada di sini.', explanation: 'Yang ditulis Rina identifica la carta mediante una cláusula pasiva.' },
                                        { vocabId: 'v8', type: 'write', prompt: 'Escribe una oración que identifique un libro mediante una acción pasiva.', hint: 'Usa buku yang dibaca Rina y completa con ada di sini.', modelAnswer: 'Buku yang dibaca Rina ada di sini.', explanation: 'La cláusula pasiva yang dibaca Rina describe el libro.' }
                                    ]
                                },

                                {
                                    title: 'Formar superlativos con paling',
                                    objective: 'Usa paling para expresar el grado máximo de una cualidad en una descripción breve.',
                                    grammar: 'Paling precede al adjetivo para expresar el grado máximo: buku ini paling baik. La forma se aprende dentro de la expresión completa, no como una traducción fija del afijo.',
                                    reviewVocabIds: ['b1u12_kesehatan', 'a2u20_kebersihan', 'v360', 'v383', 'v20', 'a2u12_kesempatan', 'b1u12_kecelakaan', 'b1u12_keadaan', 'b1u12_kebudayaan', 'b1v051', 'v53', 'v1002', 'v52', 'v211', 'b1v052', 'b1v053', 'b1v054', 'v298', 'v348', 'v8', 'b1v001'],
                                    vocabIds: ['b1v055'],
                                    exercises: [
                                        { vocabId: 'b1v055', type: 'mc', prompt: '¿Qué palabra expresa el grado máximo en «Buku ini paling baik»?', options: ['Paling', 'Yang mana', 'Dibaca'], answer: 0, explanation: 'Paling marca el grado máximo de la cualidad baik.' },
                                        { vocabId: 'b1v055', type: 'order', prompt: 'Ordena: «Este libro es el mejor».', words: ['Buku', 'ini', 'paling', 'baik.'], correctOrder: ['Buku', 'ini', 'paling', 'baik.'], explanation: 'Paling baik expresa que el libro tiene el grado máximo de la cualidad.' }
                                    ]
                                },
                                {
                                    title: 'Integrar preguntas, relativas y superlativos',
                                    objective: 'Combina una pregunta de selección con una descripción relativa en voz pasiva.',
                                    grammar: 'Yang mana pregunta cuál de varias opciones; yang dibaca Rina identifica el libro mediante una relativa pasiva. Paling puede añadir una descripción de grado máximo.',
                                    reviewVocabIds: ['b1u12_kesehatan', 'a2u20_kebersihan', 'v360', 'v383', 'v20', 'a2u12_kesempatan', 'b1u12_kecelakaan', 'b1u12_keadaan', 'b1u12_kebudayaan', 'b1v051', 'v53', 'v1002', 'v52', 'v211', 'b1v052', 'b1v053', 'b1v054', 'v298', 'v348', 'v8', 'b1v001', 'b1v055'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'v348', type: 'order', prompt: 'Ordena: «¿Cuál es el libro que lee Rina?».', words: ['Buku', 'yang', 'mana', 'yang', 'dibaca', 'Rina?'], correctOrder: ['Buku', 'yang', 'mana', 'yang', 'dibaca', 'Rina?'], explanation: 'Yang mana pregunta cuál; yang dibaca Rina identifica el libro mediante una relativa pasiva.' },
                                        { vocabId: 'v8', type: 'write', prompt: 'Escribe una oración que combine una relativa pasiva y una descripción superlativa.', hint: 'Puedes usar buku yang dibaca Rina y yang paling baik.', modelAnswer: 'Buku yang dibaca Rina adalah buku yang paling baik.', explanation: 'La primera relativa identifica el libro y yang paling baik expresa el grado máximo.' }
                                    ]
                                },
                                {
                                    title: 'Yang paling y repaso acumulativo',
                                    objective: 'Interpreta yang paling en una descripción superlativa y recupera vocabulario de ke-an.',
                                    grammar: 'Yang paling + adjetivo expresa el grado máximo dentro de un grupo: buku yang paling baik. El uso de paling se ha contrastado con fuentes gramaticales secundarias; la entrada directa de KBBI VI no se pudo consultar, por lo que no se presenta como validación primaria.',
                                    reviewVocabIds: ['b1u12_kesehatan', 'a2u20_kebersihan', 'v360', 'v383', 'v20', 'a2u12_kesempatan', 'b1u12_kecelakaan', 'b1u12_keadaan', 'b1u12_kebudayaan', 'b1v051', 'v53', 'v1002', 'v52', 'v211', 'b1v052', 'b1v053', 'b1v054', 'v298', 'v348', 'v8', 'b1v001', 'b1v055'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v055', type: 'mc', prompt: 'En «buku yang paling baik», ¿qué expresa paling?', options: ['El grado máximo de la cualidad', 'Una acción pasada', 'El agente de una acción'], answer: 0, explanation: 'Paling expresa el grado máximo; yang introduce la descripción del libro.' },
                                        { vocabId: 'v52', type: 'translate_es_id', prompt: 'Traduce: «El libro que es el mejor es mío».', answer: 'Buku yang paling baik itu milik saya.', explanation: 'Yang paling baik expresa que el libro alcanza el grado máximo de la cualidad.' },
                                        { vocabId: 'v1002', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Buku yang paling baik itu milik saya.', explanation: 'La oración usa yang paling baik como descripción superlativa.' },
                                        { vocabId: 'b1u12_kesehatan', type: 'mc', prompt: 'En el repaso «Kesehatan dan kebersihan itu penting», ¿qué palabra nombra la salud?', options: ['Kebersihan', 'Kesehatan', 'Yang'], answer: 1, explanation: 'Kesehatan significa salud; kebersihan significa limpieza. Ambas recuperan el bloque anterior de ke-an.' },
                                        { vocabId: 'b1v055', type: 'write', prompt: 'Escribe dos frases: una que identifique el mejor libro y otra que conecte salud y limpieza usando las dos palabras.', hint: 'Usa yang paling baik y las dos formas kesehatan y kebersihan.', modelAnswer: 'Buku yang paling baik itu milik saya. Kesehatan dan kebersihan itu penting.', explanation: 'La primera frase usa el superlativo relativo; la segunda recupera el vocabulario de ke-an de U13–U14.' }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b1_u18',
                            title: 'Unidad 18: condiciones — kalau, jika, seandainya y asalkan',
                            desc: 'Distingue condiciones posibles, situaciones imaginarias y requisitos suficientes.',
                            grammar: 'Kalau es el conector más común para condiciones reales o posibles; jika expresa una condición similar en un registro más neutro o formal. Seandainya presenta una situación imaginaria o poco probable. Asalkan introduce un requisito suficiente: el resultado se cumple con tal de que esa condición se satisfaga. El verbo no cambia de forma por tratarse de una condición.',
                            vocab: [
                                { id: 'b1v056', idn: 'Kalau', esp: 'Si; en caso de que (condición posible)', ex: 'Kalau hujan, saya akan pulang.', exEsp: 'Si llueve, volveré a casa.' },
                                { id: 'b1v057', idn: 'Jika', esp: 'Si (condición neutra o formal)', ex: 'Jika hujan, saya akan pulang.', exEsp: 'Si llueve, volveré a casa.' },
                                { id: 'b1v058', idn: 'Seandainya', esp: 'Si; si imaginario (hipotético)', ex: 'Seandainya saya punya waktu, saya akan belajar.', exEsp: 'Si tuviera tiempo, estudiaría.' },
                                { id: 'b1v059', idn: 'Asalkan', esp: 'Siempre que; con tal de que', ex: 'Saya akan datang asalkan ada waktu.', exEsp: 'Iré siempre que haya tiempo.' }
                            ],
                            lessons: [
                                {
                                    title: 'Condiciones posibles: kalau y jika',
                                    objective: 'Expresa una condición posible y reconoce la diferencia de registro entre kalau y jika.',
                                    grammar: 'Kalau es muy frecuente en conversación y también puede aparecer en prosa neutral. Jika es una alternativa neutra o más formal, habitual en instrucciones y escritura cuidada. Ambos introducen una condición posible; no cambian la forma del verbo.',
                                    reviewVocabIds: ['v258', 'v280'],
                                    vocabIds: ['b1v056', 'b1v057'],
                                    exercises: [
                                        { vocabId: 'b1v056', type: 'mc', prompt: '¿Qué conector suele ser la opción más común en una conversación cotidiana para expresar «si llueve»?', options: ['Kalau', 'Seandainya', 'Asalkan'], answer: 0, explanation: 'Kalau es la opción más común para una condición posible en la conversación cotidiana.' },
                                        { vocabId: 'b1v057', type: 'translate_es_id', prompt: 'Traduce: «Si llueve, volveré a casa».', answer: 'Jika hujan, saya akan pulang.', explanation: 'Jika introduce la condición; saya akan pulang expresa el resultado futuro.' },
                                        { vocabId: 'b1v056', type: 'order', prompt: 'Ordena: «Si llueve, volveré a casa».', words: ['saya', 'Kalau', 'pulang.', 'hujan,', 'akan'], correctOrder: ['Kalau', 'hujan,', 'saya', 'akan', 'pulang.'], explanation: 'Cuando la condición aparece primero, se separa del resultado con una coma.' },
                                        { vocabId: 'b1v057', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Jika hujan, saya akan pulang.', explanation: 'La frase usa jika para presentar una condición posible.' },
                                        { vocabId: 'b1v056', type: 'write', prompt: 'Escribe dos oraciones: una con kalau y otra con jika. Expresa condiciones posibles.', hint: 'Puedes usar hujan, ada waktu, pulang o belajar.', modelAnswer: 'Kalau hujan, saya akan pulang. Jika ada waktu, saya akan belajar di rumah.', explanation: 'Kalau y jika pueden introducir condiciones posibles; la diferencia principal aquí es el registro.' }
                                    ]
                                },
                                {
                                    title: 'Hipótesis y requisitos: seandainya y asalkan',
                                    objective: 'Diferencia una situación imaginaria de una condición que funciona como requisito.',
                                    grammar: 'Seandainya invita a imaginar una situación que no se presenta como un hecho: seandainya saya punya waktu. Asalkan expresa una condición que basta para permitir el resultado: saya akan datang asalkan ada waktu.',
                                    reviewVocabIds: ['v37', 'v281', 'b1v056', 'b1v057'],
                                    vocabIds: ['b1v058', 'b1v059'],
                                    exercises: [
                                        { vocabId: 'b1v058', type: 'mc', prompt: '¿Qué conector presenta con mayor claridad una situación imaginaria o poco probable?', options: ['Jika', 'Seandainya', 'Kalau'], answer: 1, explanation: 'Seandainya marca explícitamente una hipótesis o situación imaginaria.' },
                                        { vocabId: 'b1v058', type: 'translate_es_id', prompt: 'Traduce: «Si tuviera tiempo, estudiaría indonesio».', answer: 'Seandainya saya punya waktu, saya akan belajar bahasa Indonesia.', explanation: 'Seandainya presenta la situación imaginaria; saya akan belajar expresa el resultado.' },
                                        { vocabId: 'b1v058', type: 'order', prompt: 'Ordena: «Si tuviera tiempo, estudiaría indonesio».', words: ['bahasa', 'Seandainya', 'Indonesia.', 'saya', 'belajar', 'punya', 'waktu,', 'akan', 'saya'], correctOrder: ['Seandainya', 'saya', 'punya', 'waktu,', 'saya', 'akan', 'belajar', 'bahasa', 'Indonesia.'], explanation: 'La condición hipotética va primero y el resultado después de la coma.' },
                                        { vocabId: 'b1v058', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Seandainya saya punya waktu, saya akan belajar bahasa Indonesia.', explanation: 'La oración expresa una situación imaginaria mediante seandainya.' },
                                        { vocabId: 'b1v059', type: 'write', prompt: 'Escribe una oración con asalkan para indicar un requisito suficiente para que puedas ir a casa o llegar a un lugar.', hint: 'Usa asalkan ada waktu o asalkan pekerjaan selesai.', modelAnswer: 'Saya boleh pulang asalkan pekerjaan selesai.', explanation: 'Asalkan introduce el requisito que debe cumplirse para que el resultado sea posible.' }
                                    ]
                                },

                                {
                                    title: 'Comparar condiciones posibles e hipotéticas',
                                    objective: 'Distingue una condición posible de una situación imaginaria y reconoce el registro de cada conector.',
                                    grammar: 'Kalau y jika presentan condiciones posibles; seandainya marca con más claridad una hipótesis. La elección depende de la relación entre las dos partes.',
                                    reviewVocabIds: ['b1v056', 'b1v057', 'b1v058', 'b1v059'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v056', type: 'mc', prompt: '¿Qué diferencia principal distingue kalau de jika en los ejemplos de la unidad?', options: ['Kalau suele ser más conversacional; jika es más neutro o formal', 'Kalau expresa concesión; jika expresa contraste', 'Ambos cambian la forma del verbo'], answer: 0, explanation: 'Los dos presentan condiciones posibles; la diferencia destacada es principalmente de registro.' },
                                        { vocabId: 'b1v057', type: 'order', prompt: 'Ordena: «Si llueve, volveré a casa».', words: ['Jika', 'hujan,', 'saya', 'akan', 'pulang.'], correctOrder: ['Jika', 'hujan,', 'saya', 'akan', 'pulang.'], explanation: 'Jika introduce una condición posible y la segunda parte expresa el resultado.' }
                                    ]
                                },
                                {
                                    title: 'Producir condiciones y requisitos',
                                    objective: 'Organiza una hipótesis y formula un requisito suficiente con conectores distintos.',
                                    grammar: 'Seandainya presenta una situación imaginaria; asalkan indica el requisito que debe cumplirse para que el resultado sea posible.',
                                    reviewVocabIds: ['b1v056', 'b1v057', 'b1v058', 'b1v059'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v058', type: 'order', prompt: 'Ordena: «Si tuviera tiempo, estudiaría indonesio».', words: ['bahasa', 'Seandainya', 'Indonesia.', 'saya', 'belajar', 'punya', 'waktu,', 'akan', 'saya'], correctOrder: ['Seandainya', 'saya', 'punya', 'waktu,', 'saya', 'akan', 'belajar', 'bahasa', 'Indonesia.'], explanation: 'La hipótesis con seandainya aparece antes del resultado.' },
                                        { vocabId: 'b1v059', type: 'write', prompt: 'Escribe una frase con asalkan que indique un requisito suficiente.', hint: 'Puedes usar pekerjaan selesai para explicar cuándo puedes volver a casa.', modelAnswer: 'Saya boleh pulang asalkan pekerjaan selesai.', explanation: 'Asalkan introduce el requisito que permite que se cumpla el resultado.' }
                                    ]
                                },
                                {
                                    title: 'Elegir el tipo de condición',
                                    objective: 'Selecciona el conector según la posibilidad, la hipótesis o el requisito expresado.',
                                    grammar: 'Compara: kalau/jika para condiciones posibles, seandainya para situaciones imaginarias y asalkan para un requisito suficiente. No son sufijos ni cambian la conjugación verbal; la relación lógica entre las dos partes determina la elección.',
                                    reviewVocabIds: ['b1v056', 'b1v057', 'b1v058', 'b1v059'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v059', type: 'mc', prompt: 'En «Saya boleh pulang asalkan pekerjaan selesai», ¿qué expresa asalkan?', options: ['Una condición suficiente o requisito', 'Una concesión', 'Un contraste entre dos ideas'], answer: 0, explanation: 'Asalkan presenta el requisito que permite que se cumpla el resultado.' },
                                        { vocabId: 'b1v059', type: 'translate_es_id', prompt: 'Traduce: «Iré siempre que haya tiempo».', answer: 'Saya akan datang asalkan ada waktu.', explanation: 'Asalkan indica que tener tiempo es la condición suficiente para ir.' },
                                        { vocabId: 'b1v059', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Saya akan datang asalkan ada waktu.', explanation: 'La condición con asalkan aparece después del resultado.' },
                                        { vocabId: 'b1v058', type: 'write', prompt: 'Escribe un texto de tres frases: una condición posible, una hipótesis y un requisito suficiente.', hint: 'Usa kalau, seandainya y asalkan al menos una vez cada uno.', modelAnswer: 'Kalau hujan, saya akan pulang. Seandainya saya punya waktu, saya akan belajar. Saya akan datang asalkan ada waktu.', explanation: 'El texto diferencia una posibilidad, una situación imaginaria y un requisito.' }
                                    ]
                                }
                            ]
                        }
];
units.forEach((unit,index)=>{ unit.unitNumber=16+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1=root.GUARDI_CURRICULUM_BLOCKS.id.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1['16-18']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
