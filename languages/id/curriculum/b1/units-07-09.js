(function(root){
'use strict';
const units = [
{
                            id: 'b1_u7',
                            title: 'Unidad 7: Nombres de agente con pe-/peN- (1)',
                            desc: 'Identifica a quien vende, compra o participa en una actividad mediante nombres de agente frecuentes.',
                            grammar: 'En estas palabras, pe-/peN- forma nombres de personas relacionados con una actividad: penjual (quien vende), pembeli (quien compra) y pemain (quien juega o participa). La forma concreta depende de la raíz y no se obtiene aplicando una sola terminación mecánica. Como reconocimiento, observa también pembelian (compra) y pengiriman (envío): son nombres de acción con peN-an y no son vocabulario productivo de esta unidad.',
                            vocab: [
                                { id: 'b1u7_penjual', idn: 'Penjual', esp: 'Vendedor/a; quien vende', ex: 'Penjual menjual buku.', exEsp: 'El vendedor vende libros.' },
                                { id: 'b1u7_pembeli', idn: 'Pembeli', esp: 'Comprador/a; quien compra', ex: 'Pembeli membeli buah.', exEsp: 'El comprador compra fruta.' },
                                { id: 'b1u7_pemain', idn: 'Pemain', esp: 'Jugador/a; participante', ex: 'Pemain bermain sepak bola.', exEsp: 'El jugador juega al fútbol.' }
                            ],
                            exercises: [
                                { vocabId: 'b1u7_penjual', type: 'mc', prompt: '¿Quién vende libros en «Penjual menjual buku»?', options: ['El vendedor', 'El comprador', 'El jugador'], answer: 0, explanation: 'Penjual nombra a la persona que vende.' },
                                { vocabId: 'b1u7_penjual', type: 'translate_es_id', prompt: 'Traduce al indonesio: El vendedor vende libros.', answer: 'Penjual menjual buku.', explanation: 'Penjual es el nombre de la persona que realiza la actividad de vender.' },
                                { vocabId: 'b1u7_pembeli', type: 'listen', prompt: 'Escucha y escribe el nombre de la persona que compra.', answer: 'Pembeli', explanation: 'Pembeli significa comprador o compradora.' },
                                { vocabId: 'b1u7_pemain', type: 'mc', prompt: '¿Qué significa «pemain»?', options: ['Jugador/a; participante', 'Vendedor/a', 'Comprador/a'], answer: 0, explanation: 'Pemain nombra a quien juega o participa en una actividad.' },
                                { vocabId: 'b1u7_pembeli', type: 'translate_es_id', prompt: 'Traduce al indonesio: El comprador compra fruta.', answer: 'Pembeli membeli buah.', explanation: 'Pembeli nombra a quien compra; membeli es la forma verbal ya estudiada.' },
                                { vocabId: 'b1u7_pemain', type: 'write', prompt: 'Escribe una frase breve con «pemain».', hint: 'Puedes usar bermain y una actividad deportiva.', modelAnswer: 'Pemain bermain sepak bola.', explanation: 'El ejemplo relaciona pemain con la actividad que realiza.' }
                            ]
                        ,
                                "lessons": [
  {
    "title": "Identificar a la persona por su actividad",
    "objective": "Distingue penjual, pembeli y pemain en frases que muestran qué actividad realiza cada persona.",
    "grammar": "Los nombres de agente relacionan a una persona con una actividad: penjual vende, pembeli compra y pemain juega o participa. Observa la palabra completa y su contexto.",
    "vocabIds": [
      "b1u7_penjual",
      "b1u7_pembeli",
      "b1u7_pemain"
    ],
    "reviewVocabIds": [
      "b1u5_mengingatkan",
      "b1u6_menghadiri"
    ],
    "exercises": [
      {
        "vocabId": "b1u7_penjual",
        "type": "mc",
        "prompt": "En «Penjual menjual buku», ¿quién realiza la venta?",
        "options": [
          "Penjual",
          "Pembeli",
          "Pemain"
        ],
        "answer": 0,
        "explanation": "Penjual nombra a quien vende."
      },
      {
        "vocabId": "b1u7_pembeli",
        "type": "translate_es_id",
        "prompt": "Traduce: El comprador compra fruta.",
        "answer": "Pembeli membeli buah.",
        "explanation": "Pembeli es la persona que compra."
      },
      {
        "vocabId": "b1u7_pemain",
        "type": "order",
        "prompt": "Ordena la oración: «El jugador juega al fútbol».",
        "words": [
          "Pemain",
          "bermain",
          "sepak",
          "bola."
        ],
        "correctOrder": [
          "Pemain",
          "bermain",
          "sepak",
          "bola."
        ],
        "explanation": "Pemain nombra al participante y bermain expresa jugar."
      },
      {
        "vocabId": "b1u7_penjual",
        "type": "listen",
        "prompt": "Escucha y escribe la oración completa.",
        "answer": "Penjual menjual buku.",
        "explanation": "La oración presenta al vendedor realizando la venta."
      }
    ]
  },
  {
    "title": "Relacionar nombres de agente y acciones",
    "objective": "Interpreta y produce frases que distinguen vendedor, comprador y jugador.",
    "grammar": "Compara cada nombre con el verbo de su ejemplo: penjual–menjual, pembeli–membeli y pemain–bermain. Pembelian y pengiriman son solo formas de reconocimiento mencionadas en la explicación, no vocabulario productivo de esta unidad.",
    "vocabIds": [],
    "reviewVocabIds": [
      "b1u7_penjual",
      "b1u7_pembeli",
      "b1u7_pemain"
    ],
    "exercises": [
      {
        "vocabId": "b1u7_pembeli",
        "type": "mc",
        "prompt": "¿Qué persona compra los productos?",
        "options": [
          "Pembeli",
          "Penjual",
          "Pemain"
        ],
        "answer": 0,
        "explanation": "Pembeli significa comprador o compradora."
      },
      {
        "vocabId": "b1u7_pemain",
        "type": "translate_es_id",
        "prompt": "Traduce: El jugador juega al fútbol.",
        "answer": "Pemain bermain sepak bola.",
        "explanation": "Pemain nombra a quien participa en la actividad."
      },
      {
        "vocabId": "b1u7_pembeli",
        "type": "listen",
        "prompt": "Escucha y escribe la oración completa.",
        "answer": "Pembeli membeli buah.",
        "explanation": "La oración relaciona pembeli con la acción membeli."
      },
      {
        "vocabId": "b1u7_penjual",
        "type": "write",
        "prompt": "Escribe una oración propia con «penjual».",
        "hint": "Puedes decir qué vende esa persona.",
        "modelAnswer": "Penjual menjual buku.",
        "explanation": "El modelo usa penjual para nombrar a quien vende."
      }
    ]
  },
  {
    "title": "Comparar persona y actividad",
    "objective": "Relaciona penjual, pembeli y pemain con las actividades que identifican a cada persona.",
    "grammar": "Penjual se relaciona con menjual, pembeli con membeli y pemain con bermain. La relación se aprende en contexto y no como una terminación mecánica única.",
    "vocabIds": [
      "b1u7_penjual",
      "b1u7_pembeli",
      "b1u7_pemain"
    ],
    "reviewVocabIds": [],
    "exercises": [
      {
        "vocabId": "b1u7_penjual",
        "type": "order",
        "prompt": "Ordena: «El vendedor vende libros».",
        "words": [
          "buku.",
          "menjual",
          "Penjual"
        ],
        "correctOrder": [
          "Penjual",
          "menjual",
          "buku."
        ],
        "explanation": "Penjual nombra a quien vende y menjual expresa la actividad."
      },
      {
        "vocabId": "b1u7_pembeli",
        "type": "listen",
        "prompt": "Escucha y escribe la oración completa.",
        "answer": "Pembeli membeli buah.",
        "explanation": "Pembeli nombra a la persona que compra."
      }
    ]
  },
  {
    "title": "Reconocer formas de agente en frases",
    "objective": "Identifica el nombre de agente adecuado según la actividad descrita.",
    "grammar": "Cada palabra nombra a la persona asociada con una actividad concreta: vender, comprar o jugar/participar. Observa el contexto completo.",
    "vocabIds": [],
    "reviewVocabIds": [
      "b1u7_penjual",
      "b1u7_pembeli",
      "b1u7_pemain"
    ],
    "exercises": [
      {
        "vocabId": "b1u7_pemain",
        "type": "translate_es_id",
        "prompt": "Traduce: El jugador juega al fútbol.",
        "answer": "Pemain bermain sepak bola.",
        "explanation": "Pemain identifica a quien juega o participa."
      },
      {
        "vocabId": "b1u7_penjual",
        "type": "mc",
        "prompt": "¿Quién compra fruta?",
        "options": [
          "Pembeli",
          "Penjual",
          "Pemain"
        ],
        "answer": 0,
        "explanation": "Pembeli significa comprador o compradora."
      }
    ]
  },
  {
    "title": "Integrar los tres nombres de agente",
    "objective": "Usa penjual, pembeli y pemain para interpretar una situación breve con diferentes roles.",
    "grammar": "Los nombres de agente permiten identificar a las personas por su actividad. El verbo de la oración ayuda a reconocer el papel de cada una.",
    "vocabIds": [],
    "reviewVocabIds": [
      "b1u7_penjual",
      "b1u7_pembeli",
      "b1u7_pemain"
    ],
    "exercises": [
      {
        "vocabId": "b1u7_pemain",
        "type": "write",
        "prompt": "Escribe una oración propia con «pemain» y una actividad.",
        "hint": "Puedes usar bermain y una actividad deportiva.",
        "modelAnswer": "Pemain bermain sepak bola.",
        "explanation": "El modelo relaciona pemain con la actividad que realiza."
      },
      {
        "vocabId": "b1u7_pembeli",
        "type": "translate_es_id",
        "prompt": "Traduce: El comprador compra fruta.",
        "answer": "Pembeli membeli buah.",
        "explanation": "Pembeli nombra a quien realiza la compra."
      }
    ]
  }
]
                            },
{
                            id: 'b1_u8',
                            title: 'Unidad 8: Nombres de agente con pe-/peN- (2)',
                            desc: 'Reconoce nombres de personas relacionados con escribir, enseñar y trabajar.',
                            grammar: 'Los nombres penulis, pengajar y pekerja identifican a personas por su actividad: escribir, enseñar y trabajar. Compara cada forma con la raíz y con los verbos que ya conoces (menulis, mengajar y bekerja). Aprende las palabras completas en contexto; los cambios de forma de peN- dependen del sonido inicial de la raíz.',
                            vocab: [
                                { id: 'b1u8_penulis', idn: 'Penulis', esp: 'Escritor/a; quien escribe', ex: 'Penulis menulis surat.', exEsp: 'El escritor escribe una carta.' },
                                { id: 'b1u8_pengajar', idn: 'Pengajar', esp: 'Docente; instructor/a', ex: 'Pengajar mengajar murid.', exEsp: 'El docente enseña al alumno.' },
                                { id: 'b1u8_pekerja', idn: 'Pekerja', esp: 'Trabajador/a; quien trabaja', ex: 'Pekerja bekerja di kantor.', exEsp: 'El trabajador trabaja en la oficina.' }
                            ],
                            exercises: [
                                { vocabId: 'b1u8_penulis', type: 'mc', prompt: '¿Quién escribe una carta en «Penulis menulis surat»?', options: ['El escritor', 'El docente', 'El trabajador'], answer: 0, explanation: 'Penulis nombra a la persona que escribe.' },
                                { vocabId: 'b1u8_penulis', type: 'translate_es_id', prompt: 'Traduce al indonesio: El escritor escribe una carta.', answer: 'Penulis menulis surat.', explanation: 'Penulis es el nombre de agente relacionado con menulis.' },
                                { vocabId: 'b1u8_pengajar', type: 'listen', prompt: 'Escucha y escribe el nombre de la persona que enseña.', answer: 'Pengajar', explanation: 'Pengajar significa docente o instructor.' },
                                { vocabId: 'b1u8_pekerja', type: 'mc', prompt: '¿Qué significa «pekerja»?', options: ['Trabajador/a', 'Escritor/a', 'Docente'], answer: 0, explanation: 'Pekerja nombra a la persona que trabaja.' },
                                { vocabId: 'b1u8_pekerja', type: 'translate_es_id', prompt: 'Traduce al indonesio: El trabajador trabaja en la oficina.', answer: 'Pekerja bekerja di kantor.', explanation: 'Pekerja se relaciona con el verbo bekerja.' },
                                { vocabId: 'b1u8_pengajar', type: 'write', prompt: 'Escribe una frase breve con «pengajar».', hint: 'Puedes usar mengajar y murid.', modelAnswer: 'Pengajar mengajar murid.', explanation: 'El ejemplo presenta al pengajar como la persona que enseña.' }
                            ]
                        ,
                                "lessons": [
  {
    "title": "Reconocer escritor, docente y trabajador",
    "objective": "Distingue penulis, pengajar y pekerja en oraciones que describen sus actividades.",
    "grammar": "Penulis se relaciona con escribir, pengajar con enseñar y pekerja con trabajar. Compara los nombres con menulis, mengajar y bekerja sin asumir que todas las palabras con peN- se forman igual.",
    "vocabIds": [
      "b1u8_penulis",
      "b1u8_pengajar",
      "b1u8_pekerja"
    ],
    "reviewVocabIds": [
      "b1u7_penjual",
      "b1u7_pembeli",
      "b1u7_pemain"
    ],
    "exercises": [
      {
        "vocabId": "b1u8_penulis",
        "type": "mc",
        "prompt": "¿Quién escribe una carta en «Penulis menulis surat»?",
        "options": [
          "Penulis",
          "Pengajar",
          "Pekerja"
        ],
        "answer": 0,
        "explanation": "Penulis nombra a la persona que escribe."
      },
      {
        "vocabId": "b1u8_penulis",
        "type": "translate_es_id",
        "prompt": "Traduce: El escritor escribe una carta.",
        "answer": "Penulis menulis surat.",
        "explanation": "Penulis se relaciona con la actividad menulis."
      },
      {
        "vocabId": "b1u8_pengajar",
        "type": "order",
        "prompt": "Ordena la oración: «El docente enseña al alumno».",
        "words": [
          "Pengajar",
          "mengajar",
          "murid."
        ],
        "correctOrder": [
          "Pengajar",
          "mengajar",
          "murid."
        ],
        "explanation": "Pengajar nombra al docente y mengajar expresa enseñar."
      },
      {
        "vocabId": "b1u8_pekerja",
        "type": "listen",
        "prompt": "Escucha y escribe la oración completa.",
        "answer": "Pekerja bekerja di kantor.",
        "explanation": "La oración presenta al trabajador en su lugar de trabajo."
      }
    ]
  },
  {
    "title": "Comparar los nombres de agente",
    "objective": "Relaciona penulis, pengajar y pekerja con las actividades de escribir, enseñar y trabajar.",
    "grammar": "Penulis se relaciona con menulis, pengajar con mengajar y pekerja con bekerja. Aprende las palabras completas en contexto, porque las formas de peN- no siguen una sola regla mecánica.",
    "vocabIds": [
      "b1u8_penulis",
      "b1u8_pengajar",
      "b1u8_pekerja"
    ],
    "reviewVocabIds": [
      "b1u7_penjual",
      "b1u7_pembeli",
      "b1u7_pemain"
    ],
    "exercises": [
      {
        "vocabId": "b1u8_penulis",
        "type": "order",
        "prompt": "Ordena: «El escritor escribe una carta».",
        "words": [
          "surat.",
          "menulis",
          "Penulis"
        ],
        "correctOrder": [
          "Penulis",
          "menulis",
          "surat."
        ],
        "explanation": "Penulis identifica a quien escribe y menulis expresa la actividad."
      },
      {
        "vocabId": "b1u8_pengajar",
        "type": "translate_es_id",
        "prompt": "Traduce: El docente enseña al alumno.",
        "answer": "Pengajar mengajar murid.",
        "explanation": "Pengajar nombra al docente y mengajar la actividad de enseñar."
      }
    ]
  },
  {
    "title": "Distinguir escritor, docente y trabajador",
    "objective": "Interpreta los tres nombres de agente a partir de la actividad que aparece en la oración.",
    "grammar": "El verbo o contexto permite identificar el papel: penulis escribe, pengajar enseña y pekerja trabaja.",
    "vocabIds": [],
    "reviewVocabIds": [
      "b1u8_penulis",
      "b1u8_pengajar",
      "b1u8_pekerja"
    ],
    "exercises": [
      {
        "vocabId": "b1u8_pekerja",
        "type": "listen",
        "prompt": "Escucha y escribe la oración completa.",
        "answer": "Pekerja bekerja di kantor.",
        "explanation": "Pekerja nombra a la persona que trabaja."
      },
      {
        "vocabId": "b1u8_penulis",
        "type": "mc",
        "prompt": "¿Qué palabra identifica a quien escribe una carta?",
        "options": [
          "Penulis",
          "Pengajar",
          "Pekerja"
        ],
        "answer": 0,
        "explanation": "Penulis significa escritor o persona que escribe."
      }
    ]
  },
  {
    "title": "Preparar el repaso acumulativo",
    "objective": "Recupera las formas de las cuatro unidades antes del checkpoint final U5–U8.",
    "grammar": "Relaciona los verbos con -kan/-i, las pasivas correspondientes y los nombres de agente. Esta lección prepara la recuperación acumulativa sin introducir vocabulario nuevo.",
    "vocabIds": [],
    "reviewVocabIds": [
      "b1u5_mengingatkan",
      "b1u5_memasukkan",
      "b1u5_mendatangi",
      "b1u5_menemui",
      "b1u6_menghadiri",
      "b1u6_mencintai",
      "b1u6_memasuki",
      "b1u6_dijelaskan",
      "b1u6_ditemui",
      "b1u7_penjual",
      "b1u7_pembeli",
      "b1u7_pemain",
      "b1u8_penulis",
      "b1u8_pengajar",
      "b1u8_pekerja"
    ],
    "exercises": [
      {
        "vocabId": "b1u8_pekerja",
        "type": "mc",
        "prompt": "¿Qué papel tiene «Pekerja» en «Pekerja bekerja di kantor»?",
        "options": [
          "La persona que trabaja",
          "La persona que enseña",
          "La persona que escribe"
        ],
        "answer": 0,
        "explanation": "Pekerja nombra a quien trabaja; la frase lo muestra en su lugar de trabajo."
      },
      {
        "vocabId": "b1u8_pengajar",
        "type": "mc",
        "prompt": "¿Con qué actividad se relaciona «Pengajar»?",
        "options": [
          "mengajar",
          "menulis",
          "bekerja"
        ],
        "answer": 0,
        "explanation": "Pengajar nombra al docente y se relaciona con la actividad mengajar."
      }
    ]
  },
  {
    "title": "Repaso acumulativo de B1 U5–U8",
    "objective": "Recupera el vocabulario y las construcciones de las cuatro unidades del bloque en contextos breves.",
    "grammar": "El repaso reúne los verbos con -kan/-i, sus pasivas y los nombres de agente con pe-/peN-. Las formas se recuperan dentro de frases y no como reglas mecánicas aisladas.",
    "vocabIds": [
      "b1u8_penulis",
      "b1u8_pengajar",
      "b1u8_pekerja"
    ],
    "reviewVocabIds": [
      "b1u5_mengingatkan",
      "b1u5_memasukkan",
      "b1u5_mendatangi",
      "b1u5_menemui",
      "b1u6_menghadiri",
      "b1u6_mencintai",
      "b1u6_memasuki",
      "b1u6_dijelaskan",
      "b1u6_ditemui",
      "b1u7_penjual",
      "b1u7_pembeli",
      "b1u7_pemain"
    ],
    "exercises": [
      {
        "vocabId": "b1u8_pekerja",
        "type": "mc",
        "prompt": "¿Qué palabra nombra a la persona que trabaja?",
        "options": [
          "Pekerja",
          "Penulis",
          "Pengajar"
        ],
        "answer": 0,
        "explanation": "Pekerja significa trabajador o trabajadora."
      },
      {
        "vocabId": "b1u8_pengajar",
        "type": "translate_es_id",
        "prompt": "Traduce: El docente enseña al alumno.",
        "answer": "Pengajar mengajar murid.",
        "explanation": "Pengajar nombra al docente; mengajar es la acción de enseñar."
      },
      {
        "vocabId": "b1u8_penulis",
        "type": "listen",
        "prompt": "Escucha y escribe la oración completa.",
        "answer": "Penulis menulis surat.",
        "explanation": "Penulis y menulis pertenecen a la misma familia de actividad."
      },
      {
        "vocabId": "b1u8_penulis",
        "type": "write",
        "prompt": "Escribe una oración propia con «penulis».",
        "hint": "Puedes mencionar qué escribe esa persona.",
        "modelAnswer": "Penulis menulis surat.",
        "explanation": "El modelo presenta a la persona que escribe una carta."
      }
    ]
  }
]
                            },
{
                            id: 'b1_u9',
                            title: 'Unidad 9: Nombres de agente con pe-/peN- (3)',
                            desc: 'Identifica a líderes, residentes y lectores en frases cotidianas.',
                            grammar: 'Pemimpin, penduduk y pembaca nombran personas por su papel o actividad. Observa las palabras completas y su contexto: pemimpin es un líder, penduduk es quien reside en un lugar y pembaca es quien lee. La forma derivada puede presentar cambios en la raíz; no generalices una única regla para todas las palabras.',
                            vocab: [
                                { id: 'b1u9_pemimpin', idn: 'Pemimpin', esp: 'Líder; persona que dirige', ex: 'Pemimpin itu datang.', exEsp: 'Ese líder llega.' },
                                { id: 'b1u9_penduduk', idn: 'Penduduk', esp: 'Habitante; residente', ex: 'Penduduk tinggal di desa.', exEsp: 'Los habitantes viven en el pueblo.' },
                                { id: 'b1u9_pembaca', idn: 'Pembaca', esp: 'Lector/a; quien lee', ex: 'Pembaca membaca buku.', exEsp: 'El lector lee un libro.' }
                            ],
                            exercises: [
                                { vocabId: 'b1u9_pemimpin', type: 'mc', prompt: '¿Qué significa «pemimpin»?', options: ['Líder', 'Habitante', 'Lector'], answer: 0, explanation: 'Pemimpin nombra a una persona que dirige o lidera.' },
                                { vocabId: 'b1u9_pemimpin', type: 'translate_es_id', prompt: 'Traduce al indonesio: Ese líder llega.', answer: 'Pemimpin itu datang.', explanation: 'Pemimpin es el nombre de la persona que dirige.' },
                                { vocabId: 'b1u9_penduduk', type: 'listen', prompt: 'Escucha y escribe la palabra que significa habitante o residente.', answer: 'Penduduk', explanation: 'Penduduk se refiere a los habitantes de un lugar.' },
                                { vocabId: 'b1u9_pembaca', type: 'mc', prompt: '¿Quién lee un libro en «Pembaca membaca buku»?', options: ['El lector', 'El líder', 'El habitante'], answer: 0, explanation: 'Pembaca nombra a la persona que lee.' },
                                { vocabId: 'b1u9_penduduk', type: 'translate_es_id', prompt: 'Traduce al indonesio: Los habitantes viven en el pueblo.', answer: 'Penduduk tinggal di desa.', explanation: 'Penduduk nombra a las personas que viven en un lugar.' },
                                { vocabId: 'b1u9_pembaca', type: 'write', prompt: 'Escribe una frase breve con «pembaca».', hint: 'Puedes usar membaca y buku.', modelAnswer: 'Pembaca membaca buku.', explanation: 'El ejemplo relaciona pembaca con la actividad membaca.' }
                            ]
                        ,
                                "lessons": [
                                    {
                                        "title": "Comprender los nombres de agente en contexto",
                                        "objective": "Identifica líderes, habitantes y lectores en oraciones completas.",
                                        "grammar": "Pemimpin nombra a quien dirige, penduduk a quienes residen en un lugar y pembaca a quien lee. La forma se aprende como palabra completa y se interpreta por su contexto.",
                                        "vocabIds": [
                                            "b1u9_pemimpin",
                                            "b1u9_penduduk",
                                            "b1u9_pembaca"
                                        ],
                                        "reviewVocabIds": [
                                            "b1u7_penjual",
                                            "b1u7_pembeli",
                                            "b1u7_pemain"
                                        ],
                                        "exercises": [
                                            {
                                                "vocabId": "b1u9_pemimpin",
                                                "type": "mc",
                                                "prompt": "En «Pemimpin itu datang», ¿quién llega?",
                                                "options": [
                                                    "El líder",
                                                    "El habitante",
                                                    "El lector"
                                                ],
                                                "answer": 0,
                                                "explanation": "Pemimpin nombra a la persona que dirige."
                                            },
                                            {
                                                "vocabId": "b1u9_penduduk",
                                                "type": "translate_es_id",
                                                "prompt": "Traduce: Los habitantes viven en el pueblo.",
                                                "answer": "Penduduk tinggal di desa.",
                                                "explanation": "Penduduk se refiere a quienes residen en un lugar."
                                            },
                                            {
                                                "vocabId": "b1u9_pembaca",
                                                "type": "order",
                                                "prompt": "Ordena la oración: «El lector lee un libro».",
                                                "words": [
                                                    "Pembaca",
                                                    "membaca",
                                                    "buku."
                                                ],
                                                "correctOrder": [
                                                    "Pembaca",
                                                    "membaca",
                                                    "buku."
                                                ],
                                                "explanation": "Pembaca nombra a quien realiza la acción de leer."
                                            },
                                            {
                                                "vocabId": "b1u9_pemimpin",
                                                "type": "listen",
                                                "prompt": "Escucha y escribe la oración completa.",
                                                "answer": "Pemimpin itu datang.",
                                                "explanation": "La oración indica que el líder llega."
                                            }
                                        ]
                                    },
                                    {
                                        "title": "Distinguir papeles y actividades",
                                        "objective": "Relaciona cada nombre de agente con su papel sin confundirlo con la acción verbal.",
                                        "grammar": "Pemimpin, penduduk y pembaca designan personas. Compara las frases de la unidad y observa qué información aporta el resto de la oración.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [
                                            "b1u9_pemimpin",
                                            "b1u9_penduduk",
                                            "b1u9_pembaca"
                                        ],
                                        "exercises": [
                                            {
                                                "vocabId": "b1u9_penduduk",
                                                "type": "mc",
                                                "prompt": "¿Qué palabra se refiere a los residentes de un lugar?",
                                                "options": [
                                                    "Penduduk",
                                                    "Pemimpin",
                                                    "Pembaca"
                                                ],
                                                "answer": 0,
                                                "explanation": "Penduduk significa habitante o residente."
                                            },
                                            {
                                                "vocabId": "b1u9_pembaca",
                                                "type": "translate_es_id",
                                                "prompt": "Traduce: El lector lee un libro.",
                                                "answer": "Pembaca membaca buku.",
                                                "explanation": "Pembaca nombra a la persona que lee."
                                            },
                                            {
                                                "vocabId": "b1u9_penduduk",
                                                "type": "listen",
                                                "prompt": "Escucha y escribe la oración completa.",
                                                "answer": "Penduduk tinggal di desa.",
                                                "explanation": "La oración dice que los habitantes viven en el pueblo."
                                            },
                                            {
                                                "vocabId": "b1u9_pemimpin",
                                                "type": "write",
                                                "prompt": "Escribe una oración breve con «pemimpin».",
                                                "hint": "Puedes indicar que ese líder llega.",
                                                "modelAnswer": "Pemimpin itu datang.",
                                                "explanation": "El modelo presenta al líder como participante de la oración."
                                            }
                                        ]
                                    },
                                    {
                                        "title": "Interpretar los papeles en situaciones cotidianas",
                                        "objective": "Distingue quién dirige, quién reside y quién lee a partir de la información de la frase.",
                                        "grammar": "Pemimpin, penduduk y pembaca nombran personas; la frase que acompaña a cada nombre muestra su papel. No confundas el nombre de la persona con el verbo que expresa la actividad.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [
                                            "b1u9_pemimpin",
                                            "b1u9_penduduk",
                                            "b1u9_pembaca"
                                        ],
                                        "exercises": [
                                            {
                                                "vocabId": "b1u9_penduduk",
                                                "type": "mc",
                                                "prompt": "En «Penduduk tinggal di desa», ¿qué significa «penduduk»?",
                                                "options": [
                                                    "Las personas que viven en un lugar",
                                                    "La persona que dirige",
                                                    "La persona que lee"
                                                ],
                                                "answer": 0,
                                                "explanation": "Penduduk se refiere a quienes residen en un lugar."
                                            },
                                            {
                                                "vocabId": "b1u9_pembaca",
                                                "type": "translate_es_id",
                                                "prompt": "Traduce: El lector lee un libro.",
                                                "answer": "Pembaca membaca buku.",
                                                "explanation": "Pembaca nombra a la persona que lee."
                                            }
                                        ]
                                    },
                                    {
                                        "title": "Producir frases con nombres de agente",
                                        "objective": "Relaciona cada nombre de agente con una frase breve y produce una oración con el vocabulario de la unidad.",
                                        "grammar": "El nombre de agente identifica a la persona; el verbo y el resto de la frase aportan la acción. Mantén la palabra completa y usa el contexto para interpretarla.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [
                                            "b1u9_pemimpin",
                                            "b1u9_penduduk",
                                            "b1u9_pembaca"
                                        ],
                                        "exercises": [
                                            {
                                                "vocabId": "b1u9_pemimpin",
                                                "type": "order",
                                                "prompt": "Ordena la oración: «Ese líder llega».",
                                                "words": [
                                                    "Pemimpin",
                                                    "itu",
                                                    "datang."
                                                ],
                                                "correctOrder": [
                                                    "Pemimpin",
                                                    "itu",
                                                    "datang."
                                                ],
                                                "explanation": "Pemimpin itu datang presenta al líder como la persona que llega."
                                            },
                                            {
                                                "vocabId": "b1u9_pembaca",
                                                "type": "write",
                                                "prompt": "Escribe una frase breve con «pembaca».",
                                                "hint": "Puedes decir qué lee esa persona.",
                                                "modelAnswer": "Pembaca membaca buku.",
                                                "explanation": "El modelo relaciona pembaca con la actividad membaca."
                                            }
                                        ]
                                    },
                                    {
                                        "title": "Integrar los nombres de agente en contexto",
                                        "objective": "Comprueba que puedes reconocer y usar los tres nombres de agente en frases sencillas.",
                                        "grammar": "Pemimpin se refiere a quien dirige, penduduk a quienes viven en un lugar y pembaca a quien lee. El contexto permite distinguir los papeles sin tratar los nombres como verbos.",
                                        "vocabIds": [],
                                        "reviewVocabIds": [
                                            "b1u9_pemimpin",
                                            "b1u9_penduduk",
                                            "b1u9_pembaca"
                                        ],
                                        "exercises": [
                                            {
                                                "vocabId": "b1u9_pemimpin",
                                                "type": "mc",
                                                "prompt": "¿Qué palabra nombra a una persona que dirige?",
                                                "options": [
                                                    "Pemimpin",
                                                    "Penduduk",
                                                    "Pembaca"
                                                ],
                                                "answer": 0,
                                                "explanation": "Pemimpin significa líder o persona que dirige."
                                            },
                                            {
                                                "vocabId": "b1u9_penduduk",
                                                "type": "listen",
                                                "prompt": "Escucha y escribe la oración completa.",
                                                "answer": "Penduduk tinggal di desa.",
                                                "explanation": "La oración presenta a los habitantes viviendo en el pueblo."
                                            }
                                        ]
                                    }
                                ]
                            }
];
units.forEach((unit,index)=>{ unit.unitNumber=7+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1=root.GUARDI_CURRICULUM_BLOCKS.id.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1['07-09']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
