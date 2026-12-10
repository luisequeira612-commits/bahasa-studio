(function(root){
'use strict';
const units = [
{
                            id: 'b1_u1',
                            title: 'Unidad 1: Voz pasiva con di-',
                            desc: 'Reconocer quién recibe la acción en verbos formados con raíces ya conocidas.',
                            grammar: 'El prefijo di- se une al verbo para formar una voz pasiva y poner en primer plano aquello que recibe la acción. En “Buku dibaca oleh Rina”, el libro recibe la acción de leer. En “Surat ditulis oleh Rina”, la carta recibe la acción de escribir. El agente puede aparecer después de oleh o quedar sin mencionar. No confundas el prefijo unido di- con la preposición di separada, que indica lugar (di rumah = en casa).',
                            vocab: [
                                { id: 'v8', idn: 'Dibaca', esp: 'Leído/a; se lee', ex: 'Buku dibaca oleh Rina.', exEsp: 'El libro es leído por Rina.' },
                                { id: 'b1v001', idn: 'Ditulis', esp: 'Escrito/a; se escribe', ex: 'Surat ditulis oleh Rina.', exEsp: 'La carta es escrita por Rina.' },
                                { id: 'b1v002', idn: 'Dijual', esp: 'Vendido/a; se vende', ex: 'Buah dijual di pasar.', exEsp: 'La fruta se vende en el mercado.' },
                                { id: 'b1v003', idn: 'Diajar', esp: 'Enseñado/a; recibe enseñanza', ex: 'Murid diajar oleh guru.', exEsp: 'El alumno recibe enseñanza del profesor.' }
                            ],
                            exercises: [
                                { vocabId: 'v8', type: 'mc', prompt: 'En “Buku dibaca oleh Rina”, ¿qué recibe la acción?', options: ['Buku (el libro)', 'Rina', 'Oleh'], answer: 0, explanation: 'Buku es el elemento que recibe la acción de leer.' },
                                { vocabId: 'b1v001', type: 'translate_es_id', prompt: 'Traduce al indonesio: La carta es escrita por Rina.', answer: 'Surat ditulis oleh Rina.', explanation: 'Ditulis forma la voz pasiva a partir de tulis.' },
                                { vocabId: 'b1v002', type: 'listen', prompt: 'Escucha y escribe la forma pasiva para “se vende”.', answer: 'Dijual', explanation: 'Dijual se forma con di- y la raíz jual.' },
                                { vocabId: 'b1v003', type: 'mc', prompt: 'Completa: “Murid ___ oleh guru.”', options: ['mengajar', 'diajar', 'pengajar'], answer: 1, explanation: 'Diajar presenta al alumno como receptor de la enseñanza.' },
                                { vocabId: 'v8', type: 'translate_es_id', prompt: 'Traduce: El libro es leído por Rina.', answer: 'Buku dibaca oleh Rina.', explanation: 'Dibaca es la forma pasiva correspondiente a baca.' },
                                { vocabId: 'b1v001', type: 'write', prompt: 'Escribe una oración breve usando “ditulis”.', hint: 'Puedes mencionar qué se escribe y quién lo escribe.', modelAnswer: 'Surat ditulis oleh Rina.', explanation: 'Ejemplo orientativo: Surat ditulis oleh Rina. — La carta es escrita por Rina.' },
                                { vocabId: 'b1v002', type: 'mc', prompt: '¿Qué indica di- en “Buah dijual di pasar”?', options: ['Que la fruta realiza la venta', 'Que la fruta recibe la acción de vender', 'Que la oración está en futuro'], answer: 1, explanation: 'El prefijo unido di- marca la voz pasiva; el di separado indica lugar.' }
                            ]
                        ,
                            lessons: [
                              {
                                "title": "Reconocer el paciente y el agente",
                                "objective": "Identifica qué elemento recibe la acción y quién la realiza en una oración pasiva.",
                                "grammar": "En una pasiva con di-, el elemento que recibe la acción ocupa el primer plano. Oleh puede introducir al agente, mientras que el lugar se expresa con di separado.",
                                "vocabIds": [
                                  "v8",
                                  "b1v001",
                                  "b1v002",
                                  "b1v003"
                                ],
                                "reviewVocabIds": [],
                                "exercises": [
                                  {
                                    "vocabId": "v8",
                                    "type": "mc",
                                    "prompt": "En «Buku dibaca oleh Rina», ¿qué elemento recibe la acción?",
                                    "options": [
                                      "Buku",
                                      "Rina",
                                      "Oleh"
                                    ],
                                    "answer": 0,
                                    "explanation": "Buku es el elemento leído; Rina es quien realiza la acción."
                                  },
                                  {
                                    "vocabId": "b1v001",
                                    "type": "translate_es_id",
                                    "prompt": "Traduce: La carta es escrita por Rina.",
                                    "answer": "Surat ditulis oleh Rina.",
                                    "explanation": "Ditulis presenta la carta como elemento que recibe la acción."
                                  },
                                  {
                                    "vocabId": "b1v002",
                                    "type": "order",
                                    "prompt": "Ordena la oración: «La fruta se vende en el mercado».",
                                    "words": [
                                      "Buah",
                                      "dijual",
                                      "di",
                                      "pasar."
                                    ],
                                    "correctOrder": [
                                      "Buah",
                                      "dijual",
                                      "di",
                                      "pasar."
                                    ],
                                    "explanation": "Di- unido a jual forma la pasiva; di pasar indica el lugar."
                                  },
                                  {
                                    "vocabId": "b1v003",
                                    "type": "listen",
                                    "prompt": "Escucha la oración y escribe quién recibe la enseñanza.",
                                    "answer": "Murid diajar oleh guru.",
                                    "explanation": "Murid recibe la enseñanza y guru es el agente."
                                  }
                                ]
                              },
                              {
                                "title": "Distinguir el prefijo pasivo y la preposición de lugar",
                                "objective": "Distingue di- unido al verbo de di separado que introduce un lugar.",
                                "grammar": "El di unido a la raíz forma una pasiva, como dijual; el di separado de di pasar indica ubicación. No son la misma función.",
                                "exercises": [
                                  {
                                    "vocabId": "b1v002",
                                    "type": "mc",
                                    "prompt": "En «Buah dijual di pasar», ¿qué función tiene el primer di, dentro de dijual?",
                                    "options": [
                                      "Forma la voz pasiva",
                                      "Indica el lugar",
                                      "Introduce al agente"
                                    ],
                                    "answer": 0,
                                    "explanation": "Dijual contiene di- unido a jual; di pasar es separado y expresa el lugar."
                                  },
                                  {
                                    "vocabId": "v8",
                                    "type": "translate_es_id",
                                    "prompt": "Traduce al indonesio: El libro es leído por Rina.",
                                    "answer": "Buku dibaca oleh Rina.",
                                    "explanation": "Dibaca presenta el libro como elemento que recibe la acción."
                                  }
                                ],
                                "vocabIds": [],
                                "reviewVocabIds": [
                                  "v8",
                                  "b1v001",
                                  "b1v002",
                                  "b1v003"
                                ]
                              },
                              {
                                "title": "Reconocer el paciente y el agente en contexto",
                                "objective": "Identifica qué elemento recibe la acción y quién la realiza en una oración pasiva.",
                                "grammar": "El paciente recibe la acción y suele aparecer al principio; oleh puede introducir al agente que la realiza.",
                                "exercises": [
                                  {
                                    "vocabId": "b1v001",
                                    "type": "mc",
                                    "prompt": "En «Surat ditulis oleh Rina», ¿quién realiza la acción?",
                                    "options": [
                                      "Rina",
                                      "Surat",
                                      "Oleh"
                                    ],
                                    "answer": 0,
                                    "explanation": "Rina es el agente; surat es el elemento que recibe la acción de escribir."
                                  },
                                  {
                                    "vocabId": "b1v003",
                                    "type": "order",
                                    "prompt": "Ordena la oración: «El alumno recibe enseñanza del profesor».",
                                    "words": [
                                      "oleh",
                                      "Murid",
                                      "guru.",
                                      "diajar"
                                    ],
                                    "correctOrder": [
                                      "Murid",
                                      "diajar",
                                      "oleh",
                                      "guru."
                                    ],
                                    "explanation": "Murid es el paciente y guru es el agente introducido por oleh."
                                  }
                                ],
                                "vocabIds": [],
                                "reviewVocabIds": [
                                  "v8",
                                  "b1v001",
                                  "b1v002",
                                  "b1v003"
                                ]
                              },
                              {
                                "title": "Producir oraciones pasivas con di-",
                                "objective": "Produce oraciones breves usando formas pasivas que ya aparecen en la unidad.",
                                "grammar": "Construye la pasiva con el elemento que recibe la acción en primer plano; añade oleh si quieres expresar al agente.",
                                "exercises": [
                                  {
                                    "vocabId": "b1v001",
                                    "type": "write",
                                    "prompt": "Escribe la oración del ejemplo que indica que la carta es escrita por Rina.",
                                    "hint": "Usa la forma ditulis y el agente Rina.",
                                    "modelAnswer": "Surat ditulis oleh Rina.",
                                    "explanation": "El modelo usa ditulis para presentar la carta como paciente."
                                  },
                                  {
                                    "vocabId": "b1v002",
                                    "type": "write",
                                    "prompt": "Escribe la oración del ejemplo que indica que la fruta se vende en el mercado.",
                                    "hint": "Usa Buah, dijual y di pasar.",
                                    "modelAnswer": "Buah dijual di pasar.",
                                    "explanation": "Dijual expresa la acción pasiva y di pasar indica el lugar."
                                  }
                                ],
                                "vocabIds": [],
                                "reviewVocabIds": [
                                  "v8",
                                  "b1v001",
                                  "b1v002",
                                  "b1v003"
                                ]
                              },
                              {
                                "title": "Recuperación espaciada de B1 U1",
                                "objective": "Distingue el prefijo pasivo di- de la preposición di que introduce un lugar.",
                                "grammar": "Compara dibaca o dijual, donde di- forma el verbo pasivo, con di pasar, donde di es una preposición separada. La presencia de oleh es posible, pero no obligatoria.",
                                "vocabIds": [],
                                "reviewVocabIds": [
                                  "v8",
                                  "b1v001",
                                  "b1v002",
                                  "b1v003"
                                ],
                                "exercises": [
                                  {
                                    "vocabId": "b1v002",
                                    "type": "mc",
                                    "prompt": "En «Buah dijual di pasar», ¿qué función tiene el segundo di?",
                                    "options": [
                                      "Forma la voz pasiva",
                                      "Indica el lugar donde se vende la fruta",
                                      "Introduce al agente"
                                    ],
                                    "answer": 1,
                                    "explanation": "El di separado de di pasar indica ubicación; dijual contiene el prefijo pasivo."
                                  },
                                  {
                                    "vocabId": "b1v003",
                                    "type": "translate_es_id",
                                    "prompt": "Traduce: El alumno recibe enseñanza del profesor.",
                                    "answer": "Murid diajar oleh guru.",
                                    "explanation": "Diajar es la forma pasiva; oleh introduce al profesor como agente."
                                  },
                                  {
                                    "vocabId": "v8",
                                    "type": "listen",
                                    "prompt": "Escucha y escribe la oración completa.",
                                    "answer": "Buku dibaca oleh Rina.",
                                    "explanation": "La oración presenta buku como paciente y Rina como agente."
                                  },
                                  {
                                    "vocabId": "b1v001",
                                    "type": "order",
                                    "prompt": "Ordena la oración: «La carta es escrita por Rina».",
                                    "words": [
                                      "Surat",
                                      "ditulis",
                                      "oleh",
                                      "Rina."
                                    ],
                                    "correctOrder": [
                                      "Surat",
                                      "ditulis",
                                      "oleh",
                                      "Rina."
                                    ],
                                    "explanation": "El objeto que recibe la acción aparece antes del verbo pasivo."
                                  }
                                ]
                              }
                            ]
                        },
{
                            id: 'b1_u2',
                            title: 'Unidad 2: Contrastar meN- y di-',
                            desc: 'Comparar formas activas y pasivas construidas a partir de las mismas raíces.',
                            grammar: 'En la activa, el sujeto realiza la acción: “Ana membaca buku”. En la pasiva, aquello que recibe la acción pasa al primer plano: “Buku dibaca oleh Ana”. Observa las parejas de formas con las raíces baca, tulis, jual y ajar; el prefijo meN- adopta formas distintas según el sonido inicial de la raíz.',
                            vocab: [
                                { id: 'v211', idn: 'Membaca', esp: 'Leer (forma activa)', ex: 'Ana membaca buku.', exEsp: 'Ana lee un libro.' },
                                { id: 'v212', idn: 'Menulis', esp: 'Escribir (forma activa)', ex: 'Rina menulis surat.', exEsp: 'Rina escribe una carta.' },
                                { id: 'v213', idn: 'Menjual', esp: 'Vender (forma activa)', ex: 'Mereka menjual buah.', exEsp: 'Ellos venden fruta.' },
                                { id: 'v214', idn: 'Mengajar', esp: 'Enseñar (forma activa)', ex: 'Guru mengajar murid.', exEsp: 'El profesor enseña al alumno.' },
                                { id: 'b1v004', idn: 'Oleh', esp: 'Por (agente en una pasiva)', ex: 'Buku dibaca oleh Ana.', exEsp: 'El libro es leído por Ana.' }
                            ],
                            exercises: [
                                { vocabId: 'v211', type: 'mc', prompt: '¿Cuál es la forma activa de “leer” en “Ana ___ buku”?', options: ['membaca', 'dibaca', 'baca oleh'], answer: 0, explanation: 'Membaca presenta a Ana como quien realiza la acción.' },
                                { vocabId: 'v212', type: 'translate_es_id', prompt: 'Traduce: Rina escribe una carta.', answer: 'Rina menulis surat.', explanation: 'Menulis es la forma activa derivada de tulis.' },
                                { vocabId: 'v213', type: 'listen', prompt: 'Escucha y escribe la forma activa de “vender”.', answer: 'Menjual', explanation: 'Menjual es la forma activa derivada de jual.' },
                                { vocabId: 'v214', type: 'mc', prompt: 'En “Guru mengajar murid”, ¿quién realiza la acción?', options: ['Guru (el profesor)', 'Murid (el alumno)', 'La acción no tiene agente'], answer: 0, explanation: 'En esta oración activa, guru realiza la acción de enseñar.' },
                                { vocabId: 'b1v004', type: 'write', prompt: 'Escribe una oración pasiva breve usando “oleh”.', hint: 'Puedes usar la forma dibaca que ya estudiaste en U1.', modelAnswer: 'Buku dibaca oleh Ana.', explanation: 'Oleh introduce al agente de la oración pasiva en este ejemplo.' }
                            ]
                        ,
                            lessons: [
                              {
                                "title": "Comparar activa y pasiva con la misma raíz",
                                "objective": "Relaciona una acción activa con su equivalente pasivo sin confundir quién realiza y quién recibe la acción.",
                                "grammar": "En la activa, el sujeto realiza la acción: Ana membaca buku. En la pasiva, buku pasa al primer plano: Buku dibaca oleh Ana. La raíz se mantiene, pero cambia la forma verbal y la organización de la oración.",
                                "vocabIds": [
                                  "v211",
                                  "v212",
                                  "v213",
                                  "v214",
                                  "b1v004"
                                ],
                                "reviewVocabIds": [
                                  "v8",
                                  "b1v001",
                                  "b1v002",
                                  "b1v003"
                                ],
                                "exercises": [
                                  {
                                    "vocabId": "v211",
                                    "type": "mc",
                                    "prompt": "¿Cuál oración presenta a Ana como quien realiza la acción de leer?",
                                    "options": [
                                      "Ana membaca buku.",
                                      "Buku dibaca oleh Ana.",
                                      "Buku di meja."
                                    ],
                                    "answer": 0,
                                    "explanation": "Membaca es la forma activa y Ana realiza la acción."
                                  },
                                  {
                                    "vocabId": "v213",
                                    "type": "translate_es_id",
                                    "prompt": "Traduce: Ellos venden fruta.",
                                    "answer": "Mereka menjual buah.",
                                    "explanation": "Menjual es la forma activa de vender."
                                  },
                                  {
                                    "vocabId": "v212",
                                    "type": "order",
                                    "prompt": "Ordena la oración: «Rina escribe una carta».",
                                    "words": [
                                      "Rina",
                                      "menulis",
                                      "surat."
                                    ],
                                    "correctOrder": [
                                      "Rina",
                                      "menulis",
                                      "surat."
                                    ],
                                    "explanation": "En la activa, el sujeto agente precede al verbo."
                                  },
                                  {
                                    "vocabId": "v211",
                                    "type": "listen",
                                    "prompt": "Escucha y escribe la oración pasiva completa.",
                                    "answer": "Buku dibaca oleh Ana.",
                                    "explanation": "La pasiva pone buku en primer plano y puede nombrar al agente con oleh."
                                  },
                                  {
                                    "vocabId": "v214",
                                    "type": "mc",
                                    "prompt": "¿Qué oración expresa que el profesor realiza la acción de enseñar?",
                                    "options": [
                                      "Guru mengajar murid.",
                                      "Murid diajar oleh guru.",
                                      "Guru diajar oleh murid."
                                    ],
                                    "answer": 0,
                                    "explanation": "Mengajar es la forma activa: guru realiza la acción."
                                  }
                                ]
                              },
                              {
                                "title": "Elegir el foco activo o pasivo",
                                "objective": "Elige la forma activa o pasiva según quién realiza la acción y qué elemento recibe el foco.",
                                "grammar": "En la activa el sujeto realiza la acción; en la pasiva el elemento afectado pasa al primer plano. Las formas se relacionan por la misma raíz.",
                                "exercises": [
                                  {
                                    "vocabId": "v211",
                                    "type": "mc",
                                    "prompt": "¿Qué oración presenta a Ana como quien realiza la acción de leer?",
                                    "options": [
                                      "Ana membaca buku.",
                                      "Buku dibaca oleh Ana.",
                                      "Buku di meja."
                                    ],
                                    "answer": 0,
                                    "explanation": "Membaca es la forma activa y Ana realiza la acción."
                                  },
                                  {
                                    "vocabId": "v212",
                                    "type": "translate_es_id",
                                    "prompt": "Traduce al indonesio: Rina escribe una carta.",
                                    "answer": "Rina menulis surat.",
                                    "explanation": "Menulis es la forma activa de escribir."
                                  }
                                ],
                                "vocabIds": [],
                                "reviewVocabIds": [
                                  "v211",
                                  "v212",
                                  "v213",
                                  "v214",
                                  "b1v004"
                                ]
                              },
                              {
                                "title": "Reconocer el agente con oleh",
                                "objective": "Identifica el agente de una pasiva y distingue su función de la del sujeto activo.",
                                "grammar": "Oleh introduce al agente cuando se expresa en una oración pasiva; en una activa, el sujeto realiza directamente la acción.",
                                "exercises": [
                                  {
                                    "vocabId": "b1v004",
                                    "type": "mc",
                                    "prompt": "En «Buku dibaca oleh Ana», ¿qué introduce oleh?",
                                    "options": [
                                      "Al agente que realiza la acción",
                                      "El lugar donde ocurre la acción",
                                      "El objeto leído"
                                    ],
                                    "answer": 0,
                                    "explanation": "Oleh introduce a Ana como agente de la lectura."
                                  },
                                  {
                                    "vocabId": "v213",
                                    "type": "order",
                                    "prompt": "Ordena la oración: «Ellos venden fruta».",
                                    "words": [
                                      "buah.",
                                      "menjual",
                                      "Mereka"
                                    ],
                                    "correctOrder": [
                                      "Mereka",
                                      "menjual",
                                      "buah."
                                    ],
                                    "explanation": "En la activa, el sujeto agente precede al verbo."
                                  }
                                ],
                                "vocabIds": [],
                                "reviewVocabIds": [
                                  "v211",
                                  "v212",
                                  "v213",
                                  "v214",
                                  "b1v004"
                                ]
                              },
                              {
                                "title": "Producir pares de activa y pasiva",
                                "objective": "Relaciona una oración activa con una pasiva usando las raíces ya estudiadas.",
                                "grammar": "Mantén el mismo hecho principal y cambia el foco: el agente inicia la activa y el paciente ocupa el primer plano en la pasiva.",
                                "exercises": [
                                  {
                                    "vocabId": "v214",
                                    "type": "write",
                                    "prompt": "Escribe la oración activa del ejemplo con mengajar.",
                                    "hint": "Usa Guru, mengajar y murid.",
                                    "modelAnswer": "Guru mengajar murid.",
                                    "explanation": "Guru realiza la acción de enseñar."
                                  },
                                  {
                                    "vocabId": "v212",
                                    "type": "write",
                                    "prompt": "Escribe la oración activa del ejemplo con menulis.",
                                    "hint": "Usa Rina y surat.",
                                    "modelAnswer": "Rina menulis surat.",
                                    "explanation": "Menulis presenta a Rina como agente de la escritura."
                                  }
                                ],
                                "vocabIds": [],
                                "reviewVocabIds": [
                                  "v211",
                                  "v212",
                                  "v213",
                                  "v214",
                                  "b1v004"
                                ]
                              },
                              {
                                "title": "Recuperación espaciada de B1 U2",
                                "objective": "Transforma el foco entre agente y paciente usando las formas activas y pasivas ya estudiadas.",
                                "grammar": "El cambio de activa a pasiva no cambia el hecho principal: cambia qué participante se presenta como tema. Oleh puede mantener visible al agente.",
                                "vocabIds": [],
                                "reviewVocabIds": [
                                  "v8",
                                  "b1v001",
                                  "b1v002",
                                  "b1v003",
                                  "v211",
                                  "v212",
                                  "v213",
                                  "v214",
                                  "b1v004"
                                ],
                                "exercises": [
                                  {
                                    "vocabId": "v212",
                                    "type": "translate_es_id",
                                    "prompt": "Traduce: La carta es escrita por Rina.",
                                    "answer": "Surat ditulis oleh Rina.",
                                    "explanation": "La carta pasa al primer plano y Rina aparece después de oleh."
                                  },
                                  {
                                    "vocabId": "v213",
                                    "type": "order",
                                    "prompt": "Ordena la oración pasiva: «La fruta es vendida por ellos».",
                                    "words": [
                                      "Buah",
                                      "dijual",
                                      "oleh",
                                      "mereka."
                                    ],
                                    "correctOrder": [
                                      "Buah",
                                      "dijual",
                                      "oleh",
                                      "mereka."
                                    ],
                                    "explanation": "Buah recibe la acción; mereka es el agente."
                                  },
                                  {
                                    "vocabId": "v214",
                                    "type": "listen",
                                    "prompt": "Escucha y escribe la oración activa.",
                                    "answer": "Guru mengajar murid.",
                                    "explanation": "Guru realiza la acción de enseñar al alumno."
                                  },
                                  {
                                    "vocabId": "v211",
                                    "type": "write",
                                    "prompt": "Escribe una oración propia con membaca y después indica qué elemento recibe la acción en su versión pasiva.",
                                    "hint": "Puedes usar Ana, buku y la forma dibaca que ya conoces.",
                                    "modelAnswer": "Ana membaca buku. Buku dibaca oleh Ana.",
                                    "explanation": "La primera oración es activa; la segunda pone buku en primer plano."
                                  },
                                  {
                                    "vocabId": "b1v004",
                                    "type": "mc",
                                    "prompt": "¿Qué significa oleh en una oración pasiva?",
                                    "options": [
                                      "Por (marca al agente)",
                                      "Leer",
                                      "Vender"
                                    ],
                                    "answer": 0,
                                    "explanation": "Oleh introduce al agente de una oración pasiva."
                                  }
                                ]
                              }
                            ]
                        },
{
                            id: 'b1_u3',
                            title: 'Unidad 3: Reconocer ber- y ter-',
                            desc: 'Reconocer formas frecuentes con ber- y ter- a partir de raíces ya conocidas.',
                            grammar: 'ber- aparece en verbos como bekerja y bermain. ter- tiene varios usos según la palabra y el contexto; en estas formas puede expresar un estado o resultado, y no debe traducirse con una única regla para todos los verbos. Aprende terbaca, tertulis y terjual como formas léxicas en sus ejemplos.',
                            vocab: [
                                { id: 'b1v005', idn: 'Bekerja', esp: 'Trabajar', ex: 'Ayah bekerja di kantor.', exEsp: 'Papá trabaja en la oficina.' },
                                { id: 'b1v006', idn: 'Bermain', esp: 'Jugar', ex: 'Anak-anak bermain di taman.', exEsp: 'Los niños juegan en el parque.' },
                                { id: 'b1v007', idn: 'Terbaca', esp: 'Legible; se alcanza a leer (según contexto)', ex: 'Tulisan itu masih terbaca.', exEsp: 'Esa escritura todavía se alcanza a leer.' },
                                { id: 'b1v008', idn: 'Tertulis', esp: 'Escrito; consignado', ex: 'Nama saya tertulis di sini.', exEsp: 'Mi nombre está escrito aquí.' },
                                { id: 'b1v009', idn: 'Terjual', esp: 'Vendido; se ha vendido', ex: 'Semua tiket sudah terjual.', exEsp: 'Todas las entradas ya se han vendido.' }
                            ],
                            exercises: [
                                { vocabId: 'b1v005', type: 'mc', prompt: '¿Qué forma contiene el prefijo ber-?', options: ['bekerja', 'tertulis', 'terjual'], answer: 0, explanation: 'Bekerja se forma con ber- y la raíz kerja.' },
                                { vocabId: 'b1v006', type: 'translate_es_id', prompt: 'Traduce: Los niños juegan en el parque.', answer: 'Anak-anak bermain di taman.', explanation: 'Bermain se forma con ber- y la raíz main.' },
                                { vocabId: 'b1v007', type: 'listen', prompt: 'Escucha y escribe la forma que significa “se alcanza a leer”.', answer: 'Terbaca', explanation: 'Terbaca se interpreta aquí como “legible” o “que se alcanza a leer”.' },
                                { vocabId: 'b1v008', type: 'mc', prompt: 'En “Nama saya tertulis di sini”, ¿qué indica tertulis?', options: ['Que el nombre está escrito/consignado', 'Que alguien está escribiendo ahora', 'Que el nombre escribe algo'], answer: 0, explanation: 'Tertulis describe el estado de algo que está escrito.' },
                                { vocabId: 'b1v009', type: 'write', prompt: 'Escribe una oración sencilla usando “terjual”.', hint: 'Puedes indicar que todas las entradas ya se vendieron.', modelAnswer: 'Semua tiket sudah terjual.', explanation: 'Ejemplo orientativo: Semua tiket sudah terjual. — Todas las entradas ya se han vendido.' }
                            ]
                        ,
                            lessons: [
                              {
                                "title": "Describir actividades con ber-",
                                "objective": "Reconoce y utiliza bekerja y bermain para hablar de actividades habituales.",
                                "grammar": "En estas palabras, ber- forma verbos como trabajar y jugar. Aprende cada forma dentro de su oración; no atribuyas al prefijo una traducción idéntica en todos los casos.",
                                "vocabIds": [
                                  "b1v005",
                                  "b1v006",
                                  "b1v007",
                                  "b1v008",
                                  "b1v009"
                                ],
                                "reviewVocabIds": [],
                                "exercises": [
                                  {
                                    "vocabId": "b1v005",
                                    "type": "mc",
                                    "prompt": "¿Qué oración expresa que el padre trabaja en la oficina?",
                                    "options": [
                                      "Ayah bekerja di kantor.",
                                      "Ayah bermain di taman.",
                                      "Tulisan itu tertulis."
                                    ],
                                    "answer": 0,
                                    "explanation": "Bekerja significa trabajar."
                                  },
                                  {
                                    "vocabId": "b1v006",
                                    "type": "translate_es_id",
                                    "prompt": "Traduce: Los niños juegan en el parque.",
                                    "answer": "Anak-anak bermain di taman.",
                                    "explanation": "Bermain significa jugar."
                                  },
                                  {
                                    "vocabId": "b1v005",
                                    "type": "order",
                                    "prompt": "Ordena la oración: «Papá trabaja en la oficina».",
                                    "words": [
                                      "Ayah",
                                      "bekerja",
                                      "di",
                                      "kantor."
                                    ],
                                    "correctOrder": [
                                      "Ayah",
                                      "bekerja",
                                      "di",
                                      "kantor."
                                    ],
                                    "explanation": "Bekerja expresa la actividad realizada por ayah."
                                  },
                                  {
                                    "vocabId": "b1v006",
                                    "type": "listen",
                                    "prompt": "Escucha y escribe la oración completa.",
                                    "answer": "Anak-anak bermain di taman.",
                                    "explanation": "La oración describe dónde juegan los niños."
                                  },
                                  {
                                    "vocabId": "b1v006",
                                    "type": "write",
                                    "prompt": "Escribe una oración propia con bermain.",
                                    "hint": "Menciona quién juega y dónde; puedes usar anak-anak y di taman.",
                                    "modelAnswer": "Anak-anak bermain di taman.",
                                    "explanation": "La respuesta es un modelo; puedes escribir otra oración correcta con bermain."
                                  }
                                ]
                              },
                              {
                                "title": "Distinguir actividades con ber-",
                                "objective": "Reconoce bekerja y bermain como verbos para describir actividades.",
                                "grammar": "En estas palabras ber- forma verbos como trabajar y jugar; aprende cada forma dentro de su ejemplo.",
                                "exercises": [
                                  {
                                    "vocabId": "b1v005",
                                    "type": "mc",
                                    "prompt": "¿Qué significa bekerja en el ejemplo de Ayah?",
                                    "options": [
                                      "Trabajar",
                                      "Jugar",
                                      "Estar escrito"
                                    ],
                                    "answer": 0,
                                    "explanation": "Bekerja significa trabajar."
                                  },
                                  {
                                    "vocabId": "b1v006",
                                    "type": "translate_es_id",
                                    "prompt": "Traduce al indonesio: Los niños juegan en el parque.",
                                    "answer": "Anak-anak bermain di taman.",
                                    "explanation": "Bermain significa jugar."
                                  }
                                ],
                                "vocabIds": [],
                                "reviewVocabIds": [
                                  "b1v005",
                                  "b1v006",
                                  "b1v007",
                                  "b1v008",
                                  "b1v009"
                                ]
                              },
                              {
                                "title": "Interpretar estados y resultados con ter-",
                                "objective": "Interpreta terbaca, tertulis y terjual según el contexto de cada ejemplo.",
                                "grammar": "Ter- tiene varios usos; en estas formas describe un estado o resultado. No lo traduzcas con una sola regla para todos los verbos.",
                                "exercises": [
                                  {
                                    "vocabId": "b1v007",
                                    "type": "mc",
                                    "prompt": "En «Tulisan itu masih terbaca», ¿qué expresa terbaca?",
                                    "options": [
                                      "Que todavía se alcanza a leer",
                                      "Que ya se ha vendido",
                                      "Que alguien está trabajando"
                                    ],
                                    "answer": 0,
                                    "explanation": "Terbaca describe aquí algo que todavía es legible."
                                  },
                                  {
                                    "vocabId": "b1v008",
                                    "type": "translate_es_id",
                                    "prompt": "Traduce al indonesio: Mi nombre está escrito aquí.",
                                    "answer": "Nama saya tertulis di sini.",
                                    "explanation": "Tertulis describe el estado de algo que está escrito."
                                  }
                                ],
                                "vocabIds": [],
                                "reviewVocabIds": [
                                  "b1v005",
                                  "b1v006",
                                  "b1v007",
                                  "b1v008",
                                  "b1v009"
                                ]
                              },
                              {
                                "title": "Producir descripciones con ber- y ter-",
                                "objective": "Produce frases breves con formas ya estudiadas y reconoce su significado contextual.",
                                "grammar": "Usa bekerja para describir trabajar y terjual para expresar el resultado de una venta; conserva las frases modelo de la unidad.",
                                "exercises": [
                                  {
                                    "vocabId": "b1v005",
                                    "type": "write",
                                    "prompt": "Escribe la frase del ejemplo con bekerja.",
                                    "hint": "Usa Ayah y di kantor.",
                                    "modelAnswer": "Ayah bekerja di kantor.",
                                    "explanation": "La frase del ejemplo significa que papá trabaja en la oficina."
                                  },
                                  {
                                    "vocabId": "b1v009",
                                    "type": "write",
                                    "prompt": "Escribe la frase del ejemplo con terjual.",
                                    "hint": "Usa Semua tiket y sudah.",
                                    "modelAnswer": "Semua tiket sudah terjual.",
                                    "explanation": "Terjual expresa aquí el resultado de vender todas las entradas."
                                  }
                                ],
                                "vocabIds": [],
                                "reviewVocabIds": [
                                  "b1v005",
                                  "b1v006",
                                  "b1v007",
                                  "b1v008",
                                  "b1v009"
                                ]
                              },
                              {
                                "title": "Recuperación espaciada de B1 U3",
                                "objective": "Distingue terbaca, tertulis y terjual como formas léxicas con significados relacionados con estado o resultado.",
                                "grammar": "Ter- tiene varios usos según la palabra y el contexto. En las formas de esta unidad puede expresar un estado o resultado; aprende terbaca, tertulis y terjual con sus ejemplos concretos.",
                                "vocabIds": [],
                                "reviewVocabIds": [
                                  "b1v005",
                                  "b1v006",
                                  "b1v007",
                                  "b1v008",
                                  "b1v009"
                                ],
                                "exercises": [
                                  {
                                    "vocabId": "b1v007",
                                    "type": "mc",
                                    "prompt": "¿Qué forma indica que un texto todavía se alcanza a leer?",
                                    "options": [
                                      "terbaca",
                                      "bekerja",
                                      "bermain"
                                    ],
                                    "answer": 0,
                                    "explanation": "Terbaca puede describir algo que es legible."
                                  },
                                  {
                                    "vocabId": "b1v008",
                                    "type": "translate_es_id",
                                    "prompt": "Traduce: Mi nombre está escrito aquí.",
                                    "answer": "Nama saya tertulis di sini.",
                                    "explanation": "Tertulis describe el estado de algo que está escrito."
                                  },
                                  {
                                    "vocabId": "b1v009",
                                    "type": "order",
                                    "prompt": "Ordena la oración: «Todas las entradas ya se han vendido».",
                                    "words": [
                                      "Semua",
                                      "tiket",
                                      "sudah",
                                      "terjual."
                                    ],
                                    "correctOrder": [
                                      "Semua",
                                      "tiket",
                                      "sudah",
                                      "terjual."
                                    ],
                                    "explanation": "Terjual expresa aquí el resultado de vender todas las entradas."
                                  },
                                  {
                                    "vocabId": "b1v007",
                                    "type": "listen",
                                    "prompt": "Escucha y escribe la oración completa.",
                                    "answer": "Tulisan itu masih terbaca.",
                                    "explanation": "La frase indica que el texto todavía es legible."
                                  },
                                  {
                                    "vocabId": "b1v005",
                                    "type": "mc",
                                    "prompt": "¿Qué significa bekerja?",
                                    "options": [
                                      "Trabajar",
                                      "Jugar",
                                      "Legible"
                                    ],
                                    "answer": 0,
                                    "explanation": "Bekerja significa trabajar."
                                  },
                                  {
                                    "vocabId": "b1v006",
                                    "type": "translate_es_id",
                                    "prompt": "Traduce al indonesio: Los niños juegan en el parque.",
                                    "answer": "Anak-anak bermain di taman.",
                                    "explanation": "Bermain significa jugar."
                                  }
                                ]
                              }
                            ]
                        }
];
units.forEach((unit,index)=>{ unit.unitNumber=1+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1=root.GUARDI_CURRICULUM_BLOCKS.id.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1['01-03']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
