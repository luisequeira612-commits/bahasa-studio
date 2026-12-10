(function(root){
'use strict';
const units = [
{
                                "id": "b1_u4",
                                "title": "Unidad 4: Usar -kan para dar, enviar y explicar",
                                "desc": "Expresa acciones dirigidas a un objeto y, según el verbo, a una persona destinataria.",
                                "grammar": "En varios verbos, -kan aparece cuando la acción se realiza sobre algo o se hace llegar algo a un destinatario: memberikan buku kepada Rina, mengirimkan dokumen kepada Rina, menjelaskan cara membaca kepada siswa. No es una regla única para todos los verbos: aprende cada familia con sus participantes y su contexto.",
                                "vocab": [
                                    {
                                        "id": "b1u4_memberikan",
                                        "idn": "Memberikan",
                                        "esp": "Dar; entregar algo a alguien",
                                        "ex": "Saya memberikan buku kepada Rina.",
                                        "exEsp": "Le doy un libro a Rina."
                                    },
                                    {
                                        "id": "b1u4_mengirimkan",
                                        "idn": "Mengirimkan",
                                        "esp": "Enviar algo a alguien; hacer llegar",
                                        "ex": "Saya mengirimkan dokumen kepada Rina.",
                                        "exEsp": "Le envío el documento a Rina."
                                    },
                                    {
                                        "id": "b1u4_menjelaskan",
                                        "idn": "Menjelaskan",
                                        "esp": "Explicar algo a alguien",
                                        "ex": "Guru menjelaskan cara membaca kepada siswa.",
                                        "exEsp": "El profesor explica la lección a los estudiantes."
                                    },
                                    {
                                        "id": "b1u4_membersihkan",
                                        "idn": "Membersihkan",
                                        "esp": "Limpiar algo",
                                        "ex": "Saya membersihkan rumah setiap pagi.",
                                        "exEsp": "Limpio la casa cada mañana."
                                    }
                                ],
                                "exercises": [
                                    {
                                        "vocabId": "b1u4_memberikan",
                                        "type": "mc",
                                        "prompt": "En «Saya memberikan buku kepada Rina», ¿qué expresa memberikan?",
                                        "options": [
                                            "Dar algo a una destinataria",
                                            "Visitar un lugar",
                                            "Entrar en una sala"
                                        ],
                                        "answer": 0,
                                        "explanation": "La oración presenta un objeto (buku) y una destinataria (kepada Rina)."
                                    },
                                    {
                                        "vocabId": "b1u4_memberikan",
                                        "type": "translate_es_id",
                                        "prompt": "Traduce al indonesio: Le doy un libro a Rina.",
                                        "answer": "Saya memberikan buku kepada Rina.",
                                        "explanation": "Memberikan aparece con el objeto buku y la destinataria kepada Rina."
                                    },
                                    {
                                        "vocabId": "b1u4_mengirimkan",
                                        "type": "mc",
                                        "prompt": "¿Qué significa «Saya mengirimkan dokumen kepada Rina»?",
                                        "options": ["Le envío el documento a Rina.","Le doy el documento a Rina.","Me reúno con Rina."],
                                        "answer": 0,
                                        "explanation": "Mengirimkan expresa enviar o hacer llegar algo a alguien."
                                    },
                                    {
                                        "vocabId": "b1u4_menjelaskan",
                                        "type": "listen",
                                        "prompt": "Escucha y escribe la forma verbal.",
                                        "answer": "Menjelaskan",
                                        "explanation": "Menjelaskan significa explicar algo a alguien; observa el objeto explicado en la oración."
                                    },
                                    {
                                        "vocabId": "b1u4_menjelaskan",
                                        "type": "mc",
                                        "prompt": "En «Guru menjelaskan cara membaca kepada siswa», ¿qué se explica?",
                                        "options": [
                                            "La lección",
                                            "La oficina",
                                            "La sala"
                                        ],
                                        "answer": 0,
                                        "explanation": "Cara membaca es lo que se explica; kepada siswa indica a quién se explica."
                                    },
                                    {
                                        "vocabId": "b1u4_membersihkan",
                                        "type": "write",
                                        "prompt": "Escribe una frase propia usando «membersihkan».",
                                        "hint": "Menciona qué limpias y, si quieres, cuándo lo haces.",
                                        "modelAnswer": "Saya membersihkan rumah setiap pagi.",
                                        "explanation": "Membersihkan lleva como objeto aquello que se limpia."
                                    }
                                ]
                            ,
                            "lessons": [
                              {
                                "title": "Organizar el objeto y el destinatario con -kan",
                                "objective": "Reconoce qué se entrega, envía o explica y a quién llega la acción.",
                                "grammar": "En estos verbos con -kan, observa el objeto y, cuando aparece, el destinatario introducido por kepada. La relación depende del verbo y de su uso concreto.",
                                "vocabIds": [
                                  "b1u4_memberikan",
                                  "b1u4_mengirimkan",
                                  "b1u4_menjelaskan",
                                  "b1u4_membersihkan"
                                ],
                                "reviewVocabIds": [],
                                "exercises": [
                                  {
                                    "vocabId": "b1u4_mengirimkan",
                                    "type": "mc",
                                    "prompt": "En «Saya mengirimkan dokumen kepada Rina», ¿qué se envía?",
                                    "options": [
                                      "El documento",
                                      "La casa",
                                      "La lección"
                                    ],
                                    "answer": 0,
                                    "explanation": "Dokumen es el objeto enviado; kepada Rina señala a la destinataria."
                                  },
                                  {
                                    "vocabId": "b1u4_menjelaskan",
                                    "type": "translate_es_id",
                                    "prompt": "Traduce: El profesor explica la lección a los estudiantes.",
                                    "answer": "Guru menjelaskan cara membaca kepada siswa.",
                                    "explanation": "Menjelaskan presenta lo explicado y a quién se explica."
                                  },
                                  {
                                    "vocabId": "b1u4_memberikan",
                                    "type": "order",
                                    "prompt": "Ordena la oración: «Le doy un libro a Rina».",
                                    "words": [
                                      "Saya",
                                      "memberikan",
                                      "buku",
                                      "kepada",
                                      "Rina."
                                    ],
                                    "correctOrder": [
                                      "Saya",
                                      "memberikan",
                                      "buku",
                                      "kepada",
                                      "Rina."
                                    ],
                                    "explanation": "El objeto buku precede al destinatario introducido por kepada."
                                  },
                                  {
                                    "vocabId": "b1u4_membersihkan",
                                    "type": "listen",
                                    "prompt": "Escucha y escribe la oración completa.",
                                    "answer": "Saya membersihkan rumah setiap pagi.",
                                    "explanation": "Membersihkan expresa limpiar algo; rumah es el objeto."
                                  }
                                ]
                              },
                              {
                                "title": "Expresar entrega y destinatario con -kan",
                                "objective": "Identifica el objeto y el destinatario en acciones de dar o enviar.",
                                "grammar": "En memberikan y mengirimkan, el objeto aparece junto al verbo y kepada introduce a la persona destinataria.",
                                "exercises": [
                                  {
                                    "vocabId": "b1u4_memberikan",
                                    "type": "translate_es_id",
                                    "prompt": "Traduce al indonesio: Le doy un libro a Rina.",
                                    "answer": "Saya memberikan buku kepada Rina.",
                                    "explanation": "Buku es el objeto y kepada Rina identifica a la destinataria."
                                  },
                                  {
                                    "vocabId": "b1u4_mengirimkan",
                                    "type": "order",
                                    "prompt": "Ordena la oración: «Le envío el documento a Rina».",
                                    "words": [
                                      "kepada",
                                      "Rina.",
                                      "dokumen",
                                      "Saya",
                                      "mengirimkan"
                                    ],
                                    "correctOrder": [
                                      "Saya",
                                      "mengirimkan",
                                      "dokumen",
                                      "kepada",
                                      "Rina."
                                    ],
                                    "explanation": "La oración presenta primero el envío, luego el documento y finalmente a la destinataria."
                                  }
                                ],
                                "vocabIds": [],
                                "reviewVocabIds": [
                                  "b1u4_memberikan",
                                  "b1u4_mengirimkan",
                                  "b1u4_menjelaskan",
                                  "b1u4_membersihkan"
                                ]
                              },
                              {
                                "title": "Distinguir verbos con -kan por su contexto",
                                "objective": "Distingue dar, enviar, explicar y limpiar a partir de los ejemplos de la unidad.",
                                "grammar": "No atribuyas a -kan una sola traducción: interpreta cada verbo y sus participantes dentro de la frase.",
                                "exercises": [
                                  {
                                    "vocabId": "b1u4_menjelaskan",
                                    "type": "mc",
                                    "prompt": "¿Qué expresa menjelaskan en el ejemplo del profesor?",
                                    "options": [
                                      "Explicar algo a alguien",
                                      "Enviar algo a alguien",
                                      "Limpiar una casa"
                                    ],
                                    "answer": 0,
                                    "explanation": "Menjelaskan significa explicar; el ejemplo incluye a quien recibe la explicación."
                                  },
                                  {
                                    "vocabId": "b1u4_membersihkan",
                                    "type": "mc",
                                    "prompt": "¿Qué significa membersihkan?",
                                    "options": [
                                      "Limpiar algo",
                                      "Dar algo a alguien",
                                      "Enviar un documento"
                                    ],
                                    "answer": 0,
                                    "explanation": "Membersihkan significa limpiar algo."
                                  }
                                ],
                                "vocabIds": [],
                                "reviewVocabIds": [
                                  "b1u4_memberikan",
                                  "b1u4_mengirimkan",
                                  "b1u4_menjelaskan",
                                  "b1u4_membersihkan"
                                ]
                              },
                              {
                                "title": "Producir frases con objeto y destinatario",
                                "objective": "Escribe frases con verbos de la unidad conservando el objeto o el destinatario.",
                                "grammar": "Comprueba qué elemento recibe la acción y, cuando corresponda, quién es la persona destinataria.",
                                "exercises": [
                                  {
                                    "vocabId": "b1u4_memberikan",
                                    "type": "write",
                                    "prompt": "Escribe la frase del ejemplo con memberikan.",
                                    "hint": "Usa buku y kepada Rina.",
                                    "modelAnswer": "Saya memberikan buku kepada Rina.",
                                    "explanation": "La frase muestra el objeto buku y la destinataria Rina."
                                  },
                                  {
                                    "vocabId": "b1u4_membersihkan",
                                    "type": "write",
                                    "prompt": "Escribe la frase del ejemplo con membersihkan.",
                                    "hint": "Usa rumah y setiap pagi.",
                                    "modelAnswer": "Saya membersihkan rumah setiap pagi.",
                                    "explanation": "La frase del ejemplo significa que limpio la casa cada mañana."
                                  }
                                ],
                                "vocabIds": [],
                                "reviewVocabIds": [
                                  "b1u4_memberikan",
                                  "b1u4_mengirimkan",
                                  "b1u4_menjelaskan",
                                  "b1u4_membersihkan"
                                ]
                              },
                              {
                                "title": "Repaso acumulativo de B1 U1–U4",
                                "objective": "Integra voz pasiva, contraste activa-pasiva, formas ber-/ter- y verbos con -kan en oraciones completas.",
                                "grammar": "Repasa las formas ya estudiadas: dibaca y ditulis en pasiva; membaca y menulis en activa; bekerja y bermain para actividades; terbaca, tertulis y terjual como formas léxicas; y memberikan, mengirimkan y menjelaskan con sus objetos y destinatarios.",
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
                                  "b1v004",
                                  "b1v005",
                                  "b1v006",
                                  "b1v007",
                                  "b1v008",
                                  "b1v009",
                                  "b1u4_memberikan",
                                  "b1u4_mengirimkan",
                                  "b1u4_menjelaskan",
                                  "b1u4_membersihkan"
                                ],
                                "exercises": [
                                  {
                                    "vocabId": "b1u4_memberikan",
                                    "type": "mc",
                                    "prompt": "¿Qué oración presenta una voz pasiva?",
                                    "options": [
                                      "Buku dibaca oleh Rina.",
                                      "Rina membaca buku.",
                                      "Rina bekerja di kantor."
                                    ],
                                    "answer": 0,
                                    "explanation": "Dibaca es una forma pasiva con di-."
                                  },
                                  {
                                    "vocabId": "b1u4_mengirimkan",
                                    "type": "translate_es_id",
                                    "prompt": "Traduce: Envío el documento a Rina.",
                                    "answer": "Saya mengirimkan dokumen kepada Rina.",
                                    "explanation": "Mengirimkan expresa hacer llegar el documento a su destinataria."
                                  },
                                  {
                                    "vocabId": "b1u4_menjelaskan",
                                    "type": "listen",
                                    "prompt": "Escucha y escribe la oración completa.",
                                    "answer": "Guru menjelaskan cara membaca kepada siswa.",
                                    "explanation": "Menjelaskan se usa con el contenido explicado y el destinatario."
                                  },
                                  {
                                    "vocabId": "b1u4_membersihkan",
                                    "type": "write",
                                    "prompt": "Escribe dos oraciones breves: una con un verbo pasivo de U1 y otra con un verbo con -kan de U4.",
                                    "hint": "Puedes usar surat ditulis y memberikan buku kepada Rina.",
                                    "modelAnswer": "Surat ditulis oleh Rina. Saya memberikan buku kepada Rina.",
                                    "explanation": "La primera oración repasa la voz pasiva; la segunda, un verbo con -kan y su destinataria."
                                  }
                                ]
                              }
                            ]
                        },
{
                                "id": "b1_u5",
                                "title": "Unidad 5: Contrastar -kan e -i en acciones dirigidas",
                                "desc": "Compara verbos que expresan recordar y colocar algo, acudir a un lugar y encontrarse con alguien.",
                                "grammar": "Compara el verbo completo y sus participantes. Mengingatkan suele expresar recordar algo a alguien; memasukkan, introducir algo en un lugar. Mendatangi dirige la acción hacia un lugar o persona; menemui se usa para encontrarse con alguien. La elección de -kan o -i depende del verbo y del sentido, no de una sustitución mecánica.",
                                "vocab": [
                                    {
                                        "id": "b1u5_mengingatkan",
                                        "idn": "Mengingatkan",
                                        "esp": "Recordar algo a alguien; avisar",
                                        "ex": "Ibu mengingatkan saya tentang rapat.",
                                        "exEsp": "Mamá me recuerda la reunión."
                                    },
                                    {
                                        "id": "b1u5_memasukkan",
                                        "idn": "Memasukkan",
                                        "esp": "Meter; introducir algo en un lugar",
                                        "ex": "Saya memasukkan buku ke tas.",
                                        "exEsp": "Meto el libro en la bolsa."
                                    },
                                    {
                                        "id": "b1u5_mendatangi",
                                        "idn": "Mendatangi",
                                        "esp": "Acudir a; visitar un lugar o a alguien",
                                        "ex": "Kami mendatangi kantor itu.",
                                        "exEsp": "Acudimos a esa oficina."
                                    },
                                    {
                                        "id": "b1u5_menemui",
                                        "idn": "Menemui",
                                        "esp": "Reunirse con; encontrarse con alguien",
                                        "ex": "Saya menemui guru setelah kelas.",
                                        "exEsp": "Me reúno con el profesor después de clase."
                                    }
                                ],
                                "exercises": [
                                    {
                                        "vocabId": "b1u5_mengingatkan",
                                        "type": "mc",
                                        "prompt": "¿Qué expresa «Ibu mengingatkan saya tentang rapat»?",
                                        "options": [
                                            "Mamá me recuerda la reunión",
                                            "Mamá entra en la reunión",
                                            "Mamá limpia la reunión"
                                        ],
                                        "answer": 0,
                                        "explanation": "Mengingatkan expresa recordar o avisar algo a alguien."
                                    },
                                    {
                                        "vocabId": "b1u5_mengingatkan",
                                        "type": "translate_es_id",
                                        "prompt": "Traduce al indonesio: Mamá me recuerda la reunión.",
                                        "answer": "Ibu mengingatkan saya tentang rapat.",
                                        "explanation": "La frase incluye a la persona recordada (saya) y el asunto (tentang rapat)."
                                    },
                                    {
                                        "vocabId": "b1u5_memasukkan",
                                        "type": "mc",
                                        "prompt": "¿Qué significa «Saya memasukkan buku ke tas»?",
                                        "options": ["Meto el libro en la bolsa.","Saco el libro de la bolsa.","Limpio la bolsa."],
                                        "answer": 0,
                                        "explanation": "Memasukkan expresa introducir algo en un lugar; ke tas indica el destino."
                                    },
                                    {
                                        "vocabId": "b1u5_mendatangi",
                                        "type": "listen",
                                        "prompt": "Escucha y escribe la forma verbal.",
                                        "answer": "Mendatangi",
                                        "explanation": "Mendatangi dirige la acción hacia el lugar o persona visitados."
                                    },
                                    {
                                        "vocabId": "b1u5_menemui",
                                        "type": "mc",
                                        "prompt": "¿Qué significa «Saya menemui guru setelah kelas»?",
                                        "options": [
                                            "Me reúno con el profesor después de clase",
                                            "Limpio el aula después de clase",
                                            "Entro en el aula después de clase"
                                        ],
                                        "answer": 0,
                                        "explanation": "Menemui se usa para encontrarse con una persona."
                                    },
                                    {
                                        "vocabId": "b1u5_memasukkan",
                                        "type": "write",
                                        "prompt": "Escribe una frase propia usando «memasukkan».",
                                        "hint": "Indica qué introduces y en qué lugar.",
                                        "modelAnswer": "Saya memasukkan buku ke tas.",
                                        "explanation": "El ejemplo muestra el objeto y el destino de la acción."
                                    }
                                ]
                            ,
                                "lessons": [
  {
    "title": "Elegir el verbo según la relación",
    "objective": "Distingue qué expresa cada verbo con -kan o -i a partir de sus participantes y del contexto.",
    "grammar": "Mengingatkan expresa recordar algo a alguien; memasukkan introduce algo en un lugar; mendatangi dirige la acción hacia un lugar o persona; menemui se usa para encontrarse con alguien. Aprende cada verbo en su construcción habitual.",
    "vocabIds": [
      "b1u5_mengingatkan",
      "b1u5_memasukkan",
      "b1u5_mendatangi",
      "b1u5_menemui"
    ],
    "reviewVocabIds": [],
    "exercises": [
      {
        "vocabId": "b1u5_mengingatkan",
        "type": "mc",
        "prompt": "¿Qué información aparece en «Ibu mengingatkan saya tentang rapat»?",
        "options": [
          "Una persona recuerda a otra un asunto",
          "Una persona entra en una sala",
          "Una persona se reúne con un profesor"
        ],
        "answer": 0,
        "explanation": "Mengingatkan presenta a alguien que recuerda o avisa algo a otra persona."
      },
      {
        "vocabId": "b1u5_mendatangi",
        "type": "translate_es_id",
        "prompt": "Traduce: Acudimos a esa oficina.",
        "answer": "Kami mendatangi kantor itu.",
        "explanation": "Mendatangi dirige la acción hacia el lugar visitado."
      },
      {
        "vocabId": "b1u5_menemui",
        "type": "order",
        "prompt": "Ordena la oración: «Me reúno con el profesor después de clase».",
        "words": [
          "Saya",
          "menemui",
          "guru",
          "setelah",
          "kelas."
        ],
        "correctOrder": [
          "Saya",
          "menemui",
          "guru",
          "setelah",
          "kelas."
        ],
        "explanation": "Menemui se usa aquí para encontrarse con una persona."
      },
      {
        "vocabId": "b1u5_mengingatkan",
        "type": "listen",
        "prompt": "Escucha y escribe la oración completa.",
        "answer": "Ibu mengingatkan saya tentang rapat.",
        "explanation": "La oración indica quién recuerda, a quién y cuál es el asunto."
      }
    ]
  },
  {
    "title": "Usar -kan e -i en situaciones concretas",
    "objective": "Selecciona y produce el verbo adecuado para introducir un objeto, visitar un lugar o encontrarse con alguien.",
    "grammar": "No sustituyas -kan por -i de forma automática. La elección depende del verbo y de la relación expresada; conserva las construcciones completas de los ejemplos.",
    "vocabIds": [],
    "reviewVocabIds": [
      "b1u5_mengingatkan",
      "b1u5_memasukkan",
      "b1u5_mendatangi",
      "b1u5_menemui"
    ],
    "exercises": [
      {
        "vocabId": "b1u5_memasukkan",
        "type": "mc",
        "prompt": "¿Qué verbo corresponde a introducir un libro en una bolsa?",
        "options": [
          "memasukkan",
          "menemui",
          "mengingatkan"
        ],
        "answer": 0,
        "explanation": "Memasukkan expresa introducir algo en un lugar."
      },
      {
        "vocabId": "b1u5_memasukkan",
        "type": "translate_es_id",
        "prompt": "Traduce: Meto el libro en la bolsa.",
        "answer": "Saya memasukkan buku ke tas.",
        "explanation": "La frase presenta el objeto buku y el destino ke tas."
      },
      {
        "vocabId": "b1u5_mendatangi",
        "type": "listen",
        "prompt": "Escucha y escribe la oración completa.",
        "answer": "Kami mendatangi kantor itu.",
        "explanation": "Mendatangi indica que acudimos a esa oficina."
      },
      {
        "vocabId": "b1u5_menemui",
        "type": "write",
        "prompt": "Escribe una oración propia con «menemui».",
        "hint": "Puedes mencionar a una persona y cuándo te encuentras con ella.",
        "modelAnswer": "Saya menemui guru setelah kelas.",
        "explanation": "El modelo usa menemui para un encuentro con una persona."
      }
    ]
  },
  {
    "title": "Contrastar -kan e -i en situaciones",
    "objective": "Elige el verbo adecuado cuando la acción se dirige a una persona, un objeto o un destino.",
    "grammar": "Compara el sentido completo de mengingatkan, memasukkan, mendatangi y menemui. No conviertas -kan e -i en una regla mecánica: cada verbo mantiene sus participantes habituales.",
    "vocabIds": [
      "b1u5_mengingatkan",
      "b1u5_memasukkan",
      "b1u5_mendatangi",
      "b1u5_menemui"
    ],
    "reviewVocabIds": [],
    "exercises": [
      {
        "vocabId": "b1u5_mengingatkan",
        "type": "translate_es_id",
        "prompt": "Traduce: Le recuerdo a Ana la reunión.",
        "answer": "Ibu mengingatkan saya tentang rapat.",
        "explanation": "Mengingatkan puede dirigirse a una persona e introducir el asunto recordado con tentang."
      },
      {
        "vocabId": "b1u5_memasukkan",
        "type": "order",
        "prompt": "Ordena: «Meto el teléfono en la bolsa».",
        "words": [
          "tas.",
          "ke",
          "Saya",
          "telepon",
          "memasukkan"
        ],
        "correctOrder": [
          "Saya",
          "memasukkan",
          "telepon",
          "ke",
          "tas."
        ],
        "explanation": "Memasukkan expresa introducir un objeto y ke marca el destino."
      }
    ]
  },
  {
    "title": "Distinguir lugar y persona",
    "objective": "Relaciona mendatangi con el lugar o persona visitados y menemui con la persona con la que se encuentra alguien.",
    "grammar": "Mendatangi puede señalar el destino de una visita; menemui se usa para encontrarse o reunirse con una persona. Aprende ambas construcciones en frases completas.",
    "vocabIds": [
      "b1u5_mendatangi",
      "b1u5_menemui"
    ],
    "reviewVocabIds": [
      "b1u5_mengingatkan",
      "b1u5_memasukkan"
    ],
    "exercises": [
      {
        "vocabId": "b1u5_mendatangi",
        "type": "listen",
        "prompt": "Escucha y escribe la oración completa.",
        "answer": "Kami mendatangi kantor itu.",
        "explanation": "Mendatangi dirige la acción hacia la oficina visitada."
      },
      {
        "vocabId": "b1u5_menemui",
        "type": "write",
        "prompt": "Escribe una oración indicando con quién te encuentras después de una actividad.",
        "hint": "Usa menemui y una persona.",
        "modelAnswer": "Saya menemui guru setelah kelas.",
        "explanation": "Menemui se usa aquí para un encuentro con una persona."
      }
    ]
  },
  {
    "title": "Usar los cuatro verbos en contexto",
    "objective": "Integra los cuatro verbos de la unidad en una breve situación cotidiana sin confundir sus complementos.",
    "grammar": "La recuperación espaciada combina recordar, introducir, acudir y encontrarse. El contexto determina qué verbo resulta adecuado.",
    "vocabIds": [],
    "reviewVocabIds": [
      "b1u5_mengingatkan",
      "b1u5_memasukkan",
      "b1u5_mendatangi",
      "b1u5_menemui"
    ],
    "exercises": [
      {
        "vocabId": "b1u5_mengingatkan",
        "type": "mc",
        "prompt": "¿Qué verbo completa «Saya ___ Rina tentang rapat» si quiero recordarle la reunión?",
        "options": [
          "mengingatkan",
          "memasukkan",
          "menemui"
        ],
        "answer": 0,
        "explanation": "Mengingatkan expresa recordar o avisar algo a alguien."
      },
      {
        "vocabId": "b1u5_menemui",
        "type": "translate_es_id",
        "prompt": "Traduce: Me reúno con el profesor después de la clase.",
        "answer": "Saya menemui guru setelah kelas.",
        "explanation": "Menemui expresa el encuentro con una persona."
      }
    ]
  }
]
                            },
{
                                "id": "b1_u6",
                                "title": "Unidad 6: Verbos con -i y pasivas correspondientes",
                                "desc": "Usa -i con personas, eventos y lugares, y reconoce las pasivas con di-.",
                                "grammar": "En estos verbos, -i dirige la acción hacia una persona, evento o lugar: menemui guru, menghadiri rapat, mencintai keluarga, memasuki ruangan. La pasiva conserva la familia verbal: menjelaskan → dijelaskan y menemui → ditemui. El significado y la estructura deben aprenderse por verbo y contexto.",
                                "vocab": [
                                    {
                                        "id": "b1u6_menghadiri",
                                        "idn": "Menghadiri",
                                        "esp": "Asistir a; acudir a un evento",
                                        "ex": "Mereka menghadiri rapat.",
                                        "exEsp": "Ellos asisten a la reunión."
                                    },
                                    {
                                        "id": "b1u6_mencintai",
                                        "idn": "Mencintai",
                                        "esp": "Amar; querer profundamente",
                                        "ex": "Dia mencintai keluarganya.",
                                        "exEsp": "Él/ella ama a su familia."
                                    },
                                    {
                                        "id": "b1u6_memasuki",
                                        "idn": "Memasuki",
                                        "esp": "Entrar en; acceder a un lugar",
                                        "ex": "Mereka memasuki ruangan.",
                                        "exEsp": "Ellos entran en la sala."
                                    },
                                    {
                                        "id": "b1u6_dijelaskan",
                                        "idn": "Dijelaskan",
                                        "esp": "Ser explicado; explicado por alguien",
                                        "ex": "Cara membaca dijelaskan oleh guru.",
                                        "exEsp": "La lección es explicada por el profesor."
                                    },
                                    {
                                        "id": "b1u6_ditemui",
                                        "idn": "Ditemui",
                                        "esp": "Ser recibido; encontrarse con alguien (pasiva)",
                                        "ex": "Saya ditemui oleh guru setelah kelas.",
                                        "exEsp": "Fui recibido por el profesor después de clase."
                                    }
                                ],
                                "exercises": [
                                    {
                                        "vocabId": "b1u6_menghadiri",
                                        "type": "mc",
                                        "prompt": "¿Qué significa «Mereka menghadiri rapat»?",
                                        "options": [
                                            "Ellos asisten a la reunión",
                                            "Ellos limpian la sala",
                                            "Ellos envían la reunión"
                                        ],
                                        "answer": 0,
                                        "explanation": "Menghadiri se usa para asistir a un evento."
                                    },
                                    {
                                        "vocabId": "b1u6_mencintai",
                                        "type": "translate_es_id",
                                        "prompt": "Traduce al indonesio: Él/ella ama a su familia.",
                                        "answer": "Dia mencintai keluarganya.",
                                        "explanation": "Mencintai expresa amar; keluarga es la familia."
                                    },
                                    {
                                        "vocabId": "b1u6_memasuki",
                                        "type": "listen",
                                        "prompt": "Escucha y escribe la forma verbal.",
                                        "answer": "Memasuki",
                                        "explanation": "Memasuki dirige la acción hacia el lugar al que se entra."
                                    },
                                    {
                                        "vocabId": "b1u6_dijelaskan",
                                        "type": "mc",
                                        "prompt": "¿Qué significa «Cara membaca dijelaskan oleh guru»?",
                                        "options": ["La lección es explicada por el profesor.","El profesor entra en la lección.","La lección explica al profesor."],
                                        "answer": 0,
                                        "explanation": "Dijelaskan es la forma pasiva correspondiente a menjelaskan."
                                    },
                                    {
                                        "vocabId": "b1u6_ditemui",
                                        "type": "mc",
                                        "prompt": "¿Qué significa «Saya ditemui oleh guru setelah kelas»?",
                                        "options": ["Fui recibido por el profesor después de clase.","Me reuní con el profesor antes de clase.","El profesor recibió una lección después de clase."],
                                        "answer": 0,
                                        "explanation": "Ditemui es la pasiva de menemui; el sujeto recibe la acción."
                                    },
                                    {
                                        "vocabId": "b1u6_dijelaskan",
                                        "type": "mc",
                                        "prompt": "¿Qué relación hay entre «Guru menjelaskan cara membaca» y «Cara membaca dijelaskan oleh guru»?",
                                        "options": [
                                            "La segunda presenta la misma acción en voz pasiva",
                                            "La segunda expresa una acción futura",
                                            "Son acciones sin relación"
                                        ],
                                        "answer": 0,
                                        "explanation": "La primera es activa; la segunda destaca lo explicado y usa di-."
                                    },
                                    {
                                        "vocabId": "b1u6_menghadiri",
                                        "type": "write",
                                        "prompt": "Escribe una frase propia usando «menghadiri».",
                                        "hint": "Menciona un evento al que asistes.",
                                        "modelAnswer": "Mereka menghadiri rapat.",
                                        "explanation": "Menghadiri se construye aquí con el evento rapat."
                                    }
                                ]
                            ,
                                "lessons": [
  {
    "title": "Dirigir acciones a eventos, personas y lugares",
    "objective": "Reconoce los complementos habituales de los verbos con -i que aparecen en la unidad.",
    "grammar": "Menghadiri se usa con eventos, mencintai con aquello o aquella persona que se ama y memasuki con el lugar al que se entra. Aprende las combinaciones en frases completas.",
    "vocabIds": [
      "b1u6_menghadiri",
      "b1u6_mencintai",
      "b1u6_memasuki",
      "b1u6_dijelaskan",
      "b1u6_ditemui"
    ],
    "reviewVocabIds": [
      "b1u5_mendatangi",
      "b1u5_menemui"
    ],
    "exercises": [
      {
        "vocabId": "b1u6_menghadiri",
        "type": "mc",
        "prompt": "¿Qué expresa «Mereka menghadiri rapat»?",
        "options": [
          "Asisten a la reunión",
          "Entran en la sala",
          "Explican la reunión"
        ],
        "answer": 0,
        "explanation": "Menghadiri se utiliza para asistir a un evento."
      },
      {
        "vocabId": "b1u6_menghadiri",
        "type": "translate_es_id",
        "prompt": "Traduce: Ellos asisten a la reunión.",
        "answer": "Mereka menghadiri rapat.",
        "explanation": "Menghadiri aparece con el evento rapat."
      },
      {
        "vocabId": "b1u6_mencintai",
        "type": "order",
        "prompt": "Ordena la oración: «Él/ella ama a su familia».",
        "words": [
          "Dia",
          "mencintai",
          "keluarganya."
        ],
        "correctOrder": [
          "Dia",
          "mencintai",
          "keluarganya."
        ],
        "explanation": "Mencintai expresa amor y keluarga se presenta con el posesivo -nya."
      },
      {
        "vocabId": "b1u6_memasuki",
        "type": "listen",
        "prompt": "Escucha y escribe la oración completa.",
        "answer": "Mereka memasuki ruangan.",
        "explanation": "Memasuki dirige la acción hacia la sala a la que entran."
      }
    ]
  },
  {
    "title": "Reconocer la pasiva y comparar la acción",
    "objective": "Relaciona las formas activas con sus pasivas y produce una oración usando un verbo de la unidad.",
    "grammar": "Dijelaskan es una forma pasiva de menjelaskan y ditemui corresponde a menemui. En la pasiva, el participante que recibe la acción ocupa el primer plano; oleh puede introducir al agente.",
    "vocabIds": [],
    "reviewVocabIds": [
      "b1u6_menghadiri",
      "b1u6_mencintai",
      "b1u6_memasuki",
      "b1u6_dijelaskan",
      "b1u6_ditemui"
    ],
    "exercises": [
      {
        "vocabId": "b1u6_dijelaskan",
        "type": "mc",
        "prompt": "¿Qué relación expresa «Cara membaca dijelaskan oleh guru»?",
        "options": [
          "La lección es explicada por el profesor",
          "El profesor entra en la lección",
          "La lección explica al profesor"
        ],
        "answer": 0,
        "explanation": "Dijelaskan presenta la acción de explicar en voz pasiva."
      },
      {
        "vocabId": "b1u6_ditemui",
        "type": "translate_es_id",
        "prompt": "Traduce: Fui recibido por el profesor después de clase.",
        "answer": "Saya ditemui oleh guru setelah kelas.",
        "explanation": "Ditemui es la forma pasiva relacionada con menemui."
      },
      {
        "vocabId": "b1u6_dijelaskan",
        "type": "listen",
        "prompt": "Escucha y escribe la oración completa.",
        "answer": "Cara membaca dijelaskan oleh guru.",
        "explanation": "La lección recibe la acción y el profesor aparece como agente."
      },
      {
        "vocabId": "b1u6_menghadiri",
        "type": "write",
        "prompt": "Escribe una oración propia usando «menghadiri».",
        "hint": "Menciona un evento al que asistes.",
        "modelAnswer": "Mereka menghadiri rapat.",
        "explanation": "El modelo usa menghadiri con el evento rapat."
      }
    ]
  },
  {
    "title": "Asistir, amar y entrar",
    "objective": "Distingue los complementos habituales de menghadiri, mencintai y memasuki.",
    "grammar": "Menghadiri se usa con eventos, mencintai con aquello o aquella persona que se ama y memasuki con el lugar al que se entra. La combinación debe aprenderse como parte del verbo.",
    "vocabIds": [
      "b1u6_menghadiri",
      "b1u6_mencintai",
      "b1u6_memasuki"
    ],
    "reviewVocabIds": [
      "b1u5_mendatangi",
      "b1u5_menemui"
    ],
    "exercises": [
      {
        "vocabId": "b1u6_menghadiri",
        "type": "translate_es_id",
        "prompt": "Traduce: Ellos asisten a la reunión.",
        "answer": "Mereka menghadiri rapat.",
        "explanation": "Menghadiri se usa para asistir a un evento."
      },
      {
        "vocabId": "b1u6_memasuki",
        "type": "order",
        "prompt": "Ordena: «Ellos entran en la sala».",
        "words": [
          "ruangan.",
          "memasuki",
          "Mereka"
        ],
        "correctOrder": [
          "Mereka",
          "memasuki",
          "ruangan."
        ],
        "explanation": "Memasuki dirige la acción hacia el lugar al que se entra."
      }
    ]
  },
  {
    "title": "Reconocer las pasivas correspondientes",
    "objective": "Relaciona menjelaskan y menemui con sus formas pasivas dijelaskan y ditemui en contextos completos.",
    "grammar": "La pasiva con di- pone en primer plano aquello que recibe la acción. Dijelaskan corresponde a menjelaskan y ditemui a menemui.",
    "vocabIds": [
      "b1u6_dijelaskan",
      "b1u6_ditemui"
    ],
    "reviewVocabIds": [
      "b1u6_menghadiri",
      "b1u6_memasuki"
    ],
    "exercises": [
      {
        "vocabId": "b1u6_dijelaskan",
        "type": "translate_es_id",
        "prompt": "Traduce: La forma de leer es explicada por el profesor.",
        "answer": "Cara membaca dijelaskan oleh guru.",
        "explanation": "Dijelaskan presenta como foco aquello que recibe la explicación."
      },
      {
        "vocabId": "b1u6_ditemui",
        "type": "listen",
        "prompt": "Escucha y escribe la oración completa.",
        "answer": "Saya ditemui oleh guru setelah kelas.",
        "explanation": "Ditemui expresa que el sujeto recibe el encuentro o la atención."
      }
    ]
  },
  {
    "title": "Comparar acción y pasiva",
    "objective": "Integra las formas activas con -i y las pasivas con di- sin confundir quién realiza y quién recibe la acción.",
    "grammar": "Las formas activas como menghadiri y menemui presentan la acción desde quien la realiza; las pasivas dijelaskan y ditemui destacan el elemento que recibe la acción.",
    "vocabIds": [],
    "reviewVocabIds": [
      "b1u6_menghadiri",
      "b1u6_mencintai",
      "b1u6_memasuki",
      "b1u6_dijelaskan",
      "b1u6_ditemui"
    ],
    "exercises": [
      {
        "vocabId": "b1u6_menghadiri",
        "type": "mc",
        "prompt": "¿Cuál oración indica que ellos asisten a la reunión?",
        "options": [
          "Mereka menghadiri rapat.",
          "Rapat dihadiri mereka.",
          "Mereka memasuki rapat."
        ],
        "answer": 0,
        "explanation": "Menghadiri presenta la acción activa de asistir a un evento."
      },
      {
        "vocabId": "b1u6_dijelaskan",
        "type": "translate_es_id",
        "prompt": "Traduce: La lección es explicada por el profesor.",
        "answer": "Cara membaca dijelaskan oleh guru.",
        "explanation": "Dijelaskan es la forma pasiva correspondiente a menjelaskan en este ejemplo."
      }
    ]
  }
]
                            }
];
units.forEach((unit,index)=>{ unit.unitNumber=4+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1=root.GUARDI_CURRICULUM_BLOCKS.id.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1['04-06']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
