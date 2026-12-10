(function(root){
'use strict';
const units = [
{
                            id: 'b1_u46',
                            title: 'Unidad 46: recursos, ahorro y eficiencia',
                            desc: 'Habla de recursos disponibles, explica cómo ahorrar y propone una distribución eficiente.',
                            grammar: 'Sumber daya significa recursos y penggunaan, uso o utilización. Menghemat expresa ahorrar o conservar; efisien, eficiente; mengalokasikan, asignar o distribuir recursos. Estas formas permiten explicar cómo utilizar recursos de manera responsable.',
                            vocab: [
                                { id: 'b1v181', idn: 'Sumber daya', esp: 'Recursos', ex: 'Kami menggunakan sumber daya dengan bijak.', exEsp: 'Utilizamos los recursos con prudencia.' },
                                { id: 'b1v182', idn: 'Penggunaan', esp: 'Uso; utilización', ex: 'Penggunaan air harus diperhatikan.', exEsp: 'Hay que prestar atención al uso del agua.' },
                                { id: 'b1v183', idn: 'Menghemat', esp: 'Ahorrar; economizar; conservar', ex: 'Kita perlu menghemat energi.', exEsp: 'Necesitamos ahorrar energía.' },
                                { id: 'b1v184', idn: 'Efisien', esp: 'Eficiente', ex: 'Cara ini lebih efisien.', exEsp: 'Este método es más eficiente.' },
                                { id: 'b1v185', idn: 'Mengalokasikan', esp: 'Asignar; distribuir recursos', ex: 'Kami mengalokasikan waktu untuk setiap tugas.', exEsp: 'Asignamos tiempo a cada tarea.' }
                            ],
                            lessons: [
                                {
                                    title: 'Sumber daya y penggunaan',
                                    objective: 'Identifica recursos disponibles y describe cómo se utilizan.',
                                    grammar: 'Sumber daya se refiere a los recursos disponibles para una actividad. Penggunaan nombra el uso o la utilización de esos recursos.',
                                    reviewVocabIds: ['b1v176', 'b1v178', 'b1v171', 'b1v166'],
                                    vocabIds: ['b1v181', 'b1v182'],
                                    exercises: [
                                        { vocabId: 'b1v181', type: 'mc', prompt: '¿Qué significa sumber daya?', options: ['Recursos', 'Resultados', 'Costumbres'], answer: 0, explanation: 'Sumber daya significa recursos.' },
                                        { vocabId: 'b1v182', type: 'translate_es_id', prompt: 'Traduce: «Hay que prestar atención al uso del agua».', answer: 'Penggunaan air harus diperhatikan.', explanation: 'Penggunaan significa uso o utilización.' },
                                        { vocabId: 'b1v181', type: 'order', prompt: 'Ordena: «Utilizamos los recursos con prudencia».', words: ['bijak.', 'dengan', 'sumber daya', 'menggunakan', 'Kami'], correctOrder: ['Kami', 'menggunakan', 'sumber daya', 'dengan', 'bijak.'], explanation: 'Dengan bijak describe cómo se utilizan los recursos.' },
                                        { vocabId: 'b1v182', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Penggunaan air harus diperhatikan setiap hari.', explanation: 'La frase expresa que el uso del agua debe vigilarse diariamente.' },
                                        { vocabId: 'b1v181', type: 'write', prompt: 'Describe qué recursos necesitas para una actividad y cómo deben utilizarse.', hint: 'Usa sumber daya y penggunaan.', modelAnswer: 'Kami menggunakan sumber daya dengan bijak. Penggunaan air harus diperhatikan setiap hari.', explanation: 'La producción presenta recursos y la forma de utilizarlos.' }
                                    ]
                                },
                                {
                                    title: 'Menghemat y efisien',
                                    objective: 'Explica cómo ahorrar recursos y elegir un método eficiente.',
                                    grammar: 'Menghemat expresa ahorrar o conservar recursos para evitar desperdicios. Efisien describe un método que logra un resultado utilizando bien el tiempo, la energía o los materiales.',
                                    reviewVocabIds: ['b1v181', 'b1v182', 'b1v115', 'b1v117'],
                                    vocabIds: ['b1v183', 'b1v184'],
                                    exercises: [
                                        { vocabId: 'b1v183', type: 'mc', prompt: '¿Qué significa menghemat?', options: ['Ahorrar o conservar', 'Asignar', 'Negociar'], answer: 0, explanation: 'Menghemat significa ahorrar o conservar.' },
                                        { vocabId: 'b1v184', type: 'translate_es_id', prompt: 'Traduce: «Este método es más eficiente».', answer: 'Cara ini lebih efisien.', explanation: 'Efisien significa eficiente.' },
                                        { vocabId: 'b1v183', type: 'order', prompt: 'Ordena: «Necesitamos ahorrar energía».', words: ['energi.', 'menghemat', 'perlu', 'Kita'], correctOrder: ['Kita', 'perlu', 'menghemat', 'energi.'], explanation: 'Perlu expresa necesidad y menghemat, ahorrar.' },
                                        { vocabId: 'b1v184', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Cara ini lebih efisien dan dapat menghemat energi.', explanation: 'La frase relaciona eficiencia con ahorro de energía.' },
                                        { vocabId: 'b1v183', type: 'write', prompt: 'Compara dos métodos de trabajo y explica cuál ahorra más recursos y por qué es más eficiente.', hint: 'Integra menghemat y efisien.', modelAnswer: 'Kita perlu menghemat energi. Cara ini lebih efisien dan dapat menghemat energi.', explanation: 'La producción relaciona el ahorro de recursos con la eficiencia.' }
                                    ]
                                },
                                {
                                    title: 'Mengalokasikan recursos',
                                    objective: 'Explica cómo distribuir tiempo, materiales o presupuesto entre varias tareas.',
                                    grammar: 'Mengalokasikan expresa asignar o distribuir recursos para distintos usos. Puede tomar como objeto waktu, dana u otros recursos, y combinarse con untuk para indicar el propósito.',
                                    reviewVocabIds: ['b1v181', 'b1v182', 'b1v183', 'b1v184', 'b1v119'],
                                    vocabIds: ['b1v185'],
                                    exercises: [
                                        { vocabId: 'b1v185', type: 'mc', prompt: '¿Qué significa mengalokasikan?', options: ['Asignar o distribuir recursos', 'Ahorrar', 'Negar'], answer: 0, explanation: 'Mengalokasikan significa asignar o distribuir recursos.' },
                                        { vocabId: 'b1v185', type: 'translate_es_id', prompt: 'Traduce: «Asignamos tiempo a cada tarea».', answer: 'Kami mengalokasikan waktu untuk setiap tugas.', explanation: 'Mengalokasikan expresa asignar recursos.' },
                                        { vocabId: 'b1v185', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kami mengalokasikan waktu untuk setiap tugas dengan bijak.', explanation: 'La frase describe una distribución cuidadosa del tiempo.' },
                                        { vocabId: 'b1v185', type: 'write', prompt: 'Escribe cuatro frases: identifica los recursos, describe su uso, explica cómo ahorrar y di cómo distribuirás el tiempo entre las tareas.', hint: 'Integra sumber daya, penggunaan, menghemat y mengalokasikan.', modelAnswer: 'Kami menggunakan sumber daya dengan bijak. Penggunaan air harus diperhatikan. Kita perlu menghemat energi. Kami mengalokasikan waktu untuk setiap tugas dengan bijak.', explanation: 'La producción integra uso responsable, ahorro y distribución de recursos.' }
                                    ]
                                }
                            ,
                                {
                                    title: 'Medir el uso responsable de los recursos',
                                    objective: 'Describe qué recursos se utilizan y cómo se puede controlar su consumo.',
                                    grammar: 'Sumber daya identifica los recursos disponibles; penggunaan nombra su utilización. Menghemat expresa ahorrar o conservar para reducir el desperdicio.',
                                    reviewVocabIds: ['b1v181', 'b1v182', 'b1v183'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v182', type: 'mc', prompt: '¿Qué nombra penggunaan?', options: ["El uso o la utilización","La responsabilidad","Una solicitud formal"], answer: 0, explanation: 'Penggunaan nombra el uso o la utilización de algo.' },
                                        { vocabId: 'b1v181', type: 'translate_es_id', prompt: 'Traduce: «Utilizamos los recursos con prudencia».', answer: 'Kami menggunakan sumber daya dengan bijak.', explanation: 'Sumber daya significa recursos; dengan bijak indica utilizarlos con prudencia.' },
                                        { vocabId: 'b1v183', type: 'order', prompt: 'Ordena: «Necesitamos ahorrar energía».', words: ["energi.","menghemat","perlu","Kita"], correctOrder: ["Kita","perlu","menghemat","energi."], explanation: 'Perlu expresa necesidad y menghemat significa ahorrar.' },
                                        { vocabId: 'b1v181', type: 'write', prompt: 'Explica qué recursos necesita una actividad, cómo se utilizan y qué puedes hacer para ahorrar.', hint: 'Integra sumber daya, penggunaan y menghemat.', modelAnswer: 'Kami menggunakan sumber daya dengan bijak. Penggunaan air harus diperhatikan. Kita perlu menghemat energi.', explanation: 'La producción relaciona los recursos, su uso y el ahorro.' }
                                    ]
                                },
                                {
                                    title: 'Distribuir recursos según las prioridades',
                                    objective: 'Explica cómo asignar tiempo o materiales y por qué un método puede ser más eficiente.',
                                    grammar: 'Mengalokasikan expresa asignar o distribuir recursos para un propósito. Efisien describe un método que aprovecha bien el tiempo, la energía o los materiales.',
                                    reviewVocabIds: ['b1v181', 'b1v183', 'b1v184', 'b1v185'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v185', type: 'mc', prompt: '¿Qué significa mengalokasikan?', options: ["Asignar o distribuir recursos","Evitar un riesgo","Incumplir una regla"], answer: 0, explanation: 'Mengalokasikan significa asignar o distribuir recursos.' },
                                        { vocabId: 'b1v184', type: 'translate_es_id', prompt: 'Traduce: «Este método es más eficiente».', answer: 'Cara ini lebih efisien.', explanation: 'Efisien significa eficiente.' },
                                        { vocabId: 'b1v185', type: 'order', prompt: 'Ordena: «Asignamos tiempo a cada tarea».', words: ["tugas.","untuk","waktu","mengalokasikan","Kami","setiap"], correctOrder: ["Kami","mengalokasikan","waktu","untuk","setiap","tugas."], explanation: 'Mengalokasikan waktu untuk setiap tugas describe la distribución del tiempo.' },
                                        { vocabId: 'b1v185', type: 'write', prompt: 'Describe cómo distribuyes el tiempo entre tareas y qué método permite aprovechar mejor los recursos.', hint: 'Integra mengalokasikan, sumber daya y efisien.', modelAnswer: 'Kami mengalokasikan waktu untuk setiap tugas. Cara ini lebih efisien dan dapat menghemat energi.', explanation: 'La producción explica una asignación y su efecto en la eficiencia.' }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b1_u47',
                            title: 'Unidad 47: reglamentos, procedimientos y responsabilidad',
                            desc: 'Comprende reglas, sigue procedimientos y explica las responsabilidades de cada persona.',
                            grammar: 'Peraturan significa reglamento y se reutiliza con el ID canónico A1. Prosedur significa procedimiento. Mematuhi expresa cumplir una regla; melanggar, infringirla o incumplirla; tanggung jawab, responsabilidad. Estas formas permiten describir normas y responsabilidades en situaciones cotidianas o laborales.',
                            vocab: [
                                { id: 'v242', idn: 'Peraturan', esp: 'Reglamento', ex: 'Peraturan itu berlaku.', exEsp: 'Ese reglamento está vigente.' },
                                { id: 'b1v186', idn: 'Prosedur', esp: 'Procedimiento', ex: 'Kami mengikuti prosedur yang benar.', exEsp: 'Seguimos el procedimiento correcto.' },
                                { id: 'a2u10_mematuhi', idn: 'Mematuhi', esp: 'Cumplir; obedecer', ex: 'Saya mematuhi aturan.', exEsp: 'Cumplo la regla.' },
                                { id: 'a2u10_melanggar', idn: 'Melanggar', esp: 'Infringir; incumplir', ex: 'Dia melanggar aturan.', exEsp: 'Él o ella infringe la regla.' },
                                { id: 'b1v187', idn: 'Tanggung jawab', esp: 'Responsabilidad', ex: 'Setiap anggota memiliki tanggung jawab.', exEsp: 'Cada miembro tiene una responsabilidad.' }
                            ],
                            lessons: [
                                {
                                    title: 'Peraturan y prosedur',
                                    objective: 'Distingue una norma de los pasos establecidos para cumplirla.',
                                    grammar: 'Peraturan es una regla o reglamento. Prosedur es el conjunto de pasos que se siguen para realizar una actividad de forma establecida.',
                                    reviewVocabIds: ['b1v181', 'b1v182', 'b1v185', 'b1v166', 'b1v167'],
                                    vocabIds: ['v242', 'b1v186'],
                                    exercises: [
                                        { vocabId: 'v242', type: 'mc', prompt: '¿Qué significa peraturan?', options: ['Reglamento', 'Procedimiento', 'Responsabilidad'], answer: 0, explanation: 'Peraturan significa reglamento o normativa.' },
                                        { vocabId: 'b1v186', type: 'translate_es_id', prompt: 'Traduce: «Seguimos el procedimiento correcto».', answer: 'Kami mengikuti prosedur yang benar.', explanation: 'Prosedur significa procedimiento.' },
                                        { vocabId: 'v242', type: 'order', prompt: 'Ordena: «Ese reglamento está vigente».', words: ['berlaku.', 'itu', 'Peraturan'], correctOrder: ['Peraturan', 'itu', 'berlaku.'], explanation: 'Peraturan itu es el sujeto y berlaku expresa que está vigente.' },
                                        { vocabId: 'b1v186', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kami mengikuti prosedur yang benar setiap hari.', explanation: 'La frase presenta el seguimiento habitual de un procedimiento.' },
                                        { vocabId: 'b1v186', type: 'write', prompt: 'Describe una actividad y explica qué reglamento o procedimiento se debe seguir.', hint: 'Usa peraturan y prosedur.', modelAnswer: 'Peraturan itu berlaku. Kami mengikuti prosedur yang benar setiap hari.', explanation: 'La producción diferencia la norma de los pasos que se siguen.' }
                                    ]
                                },
                                {
                                    title: 'Mematuhi y melanggar reglas',
                                    objective: 'Explica si una persona cumple una regla o la infringe.',
                                    grammar: 'Mematuhi expresa cumplir u obedecer una regla. Melanggar expresa infringirla o incumplirla. Ambos verbos pueden tomar como objeto aturan o peraturan.',
                                    reviewVocabIds: ['v242', 'b1v186', 'b1v181', 'b1v179'],
                                    vocabIds: ['a2u10_mematuhi', 'a2u10_melanggar'],
                                    exercises: [
                                        { vocabId: 'a2u10_mematuhi', type: 'mc', prompt: '¿Qué significa mematuhi?', options: ['Cumplir u obedecer', 'Infringir', 'Solicitar'], answer: 0, explanation: 'Mematuhi significa cumplir u obedecer una regla.' },
                                        { vocabId: 'a2u10_melanggar', type: 'translate_es_id', prompt: 'Traduce: «Él o ella infringe la regla».', answer: 'Dia melanggar aturan.', explanation: 'Melanggar significa infringir o incumplir.' },
                                        { vocabId: 'a2u10_mematuhi', type: 'order', prompt: 'Ordena: «Cumplo la regla».', words: ['aturan.', 'mematuhi', 'Saya'], correctOrder: ['Saya', 'mematuhi', 'aturan.'], explanation: 'Mematuhi toma aturan como la regla que se cumple.' },
                                        { vocabId: 'a2u10_melanggar', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Dia melanggar aturan karena tidak membaca peraturan.', explanation: 'La frase explica una infracción y su motivo.' },
                                        { vocabId: 'a2u10_mematuhi', type: 'write', prompt: 'Compara dos situaciones: una persona cumple una regla y otra la infringe.', hint: 'Contrasta mematuhi y melanggar.', modelAnswer: 'Saya mematuhi aturan. Dia melanggar aturan karena tidak membaca peraturan.', explanation: 'La producción contrasta el cumplimiento y la infracción de una norma.' }
                                    ]
                                },
                                {
                                    title: 'Tanggung jawab de cada persona',
                                    objective: 'Explica qué responsabilidad corresponde a cada miembro de un equipo.',
                                    grammar: 'Tanggung jawab significa responsabilidad. Puede combinarse con memiliki para expresar tener una responsabilidad y con setiap anggota para hablar de cada miembro de un grupo.',
                                    reviewVocabIds: ['v242', 'b1v186', 'a2u10_mematuhi', 'a2u10_melanggar', 'b1v185'],
                                    vocabIds: ['b1v187'],
                                    exercises: [
                                        { vocabId: 'b1v187', type: 'mc', prompt: '¿Qué significa tanggung jawab?', options: ['Responsabilidad', 'Procedimiento', 'Estimación'], answer: 0, explanation: 'Tanggung jawab significa responsabilidad.' },
                                        { vocabId: 'b1v187', type: 'translate_es_id', prompt: 'Traduce: «Cada miembro tiene una responsabilidad».', answer: 'Setiap anggota memiliki tanggung jawab.', explanation: 'Tanggung jawab es la responsabilidad que tiene cada miembro.' },
                                        { vocabId: 'b1v187', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Setiap anggota memiliki tanggung jawab untuk mengikuti prosedur.', explanation: 'La frase relaciona la responsabilidad con seguir un procedimiento.' },
                                        { vocabId: 'b1v187', type: 'write', prompt: 'Escribe cuatro frases: menciona un reglamento, un procedimiento, una regla que se debe cumplir y la responsabilidad de cada miembro.', hint: 'Integra peraturan, prosedur, mematuhi y tanggung jawab.', modelAnswer: 'Peraturan itu berlaku. Kami mengikuti prosedur yang benar. Setiap anggota harus mematuhi aturan. Setiap anggota memiliki tanggung jawab.', explanation: 'La producción integra normas, procedimientos y responsabilidades.' }
                                    ]
                                },
                                {
                                    title: 'Aplicar procedimientos y asumir responsabilidades',
                                    objective: 'Explica cómo una persona cumple una norma, sigue un procedimiento y responde por sus tareas.',
                                    grammar: 'Mematuhi expresa cumplir una regla; melanggar, infringirla. Tanggung jawab nombra la responsabilidad de cada miembro. Un procedimiento describe los pasos que deben seguirse.',
                                    reviewVocabIds: ['v242', 'b1v186', 'a2u10_mematuhi', 'a2u10_melanggar', 'b1v187'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v187', type: 'mc', prompt: '¿Qué expresa tanggung jawab?', options: ["Responsabilidad","Solicitud","Prevención"], answer: 0, explanation: 'Tanggung jawab significa responsabilidad.' },
                                        { vocabId: 'b1v186', type: 'translate_es_id', prompt: 'Traduce: «Seguimos el procedimiento correcto».', answer: 'Kami mengikuti prosedur yang benar.', explanation: 'Prosedur significa procedimiento.' },
                                        { vocabId: 'a2u10_mematuhi', type: 'order', prompt: 'Ordena: «Cada miembro debe cumplir la regla».', words: ["aturan.","mematuhi","harus","anggota","Setiap"], correctOrder: ["Setiap","anggota","harus","mematuhi","aturan."], explanation: 'Setiap anggota harus mematuhi aturan expresa una obligación para cada miembro.' },
                                        { vocabId: 'b1v187', type: 'write', prompt: 'Describe un reglamento, los pasos que debe seguir el equipo y la responsabilidad de cada miembro.', hint: 'Integra peraturan, prosedur, mematuhi y tanggung jawab.', modelAnswer: 'Peraturan itu berlaku. Kami mengikuti prosedur yang benar. Setiap anggota harus mematuhi aturan. Setiap anggota memiliki tanggung jawab.', explanation: 'La producción conecta normas, procedimientos y responsabilidad.' }
                                    ]
                                },
                                {
                                    "title": "Repaso acumulativo de B1 U43–U47",
                                    "objective": "Recupera vocabulario de relaciones, estimaciones, prevención y recursos para explicar una decisión responsable.",
                                    "grammar": "Kondisi y bergantung expresan relaciones; perkiraan y kemungkinan presentan estimaciones; antisipasi y pencegahan se refieren a la prevención; sumber daya y menghemat describen el uso eficiente de recursos. Conecta la condición, la previsión y la acción.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [
                                        "b1v166",
                                        "b1v168",
                                        "b1v169",
                                        "b1v171",
                                        "b1v173",
                                        "b1v174",
                                        "b1v176",
                                        "b1v178",
                                        "b1v179",
                                        "b1v181",
                                        "b1v183",
                                        "b1v184"
                                    ],
                                    "exercises": [
                                        {
                                            "vocabId": "b1v166",
                                            "type": "mc",
                                            "prompt": "¿Qué significa kondisi?",
                                            "options": [
                                                "Condición o estado",
                                                "Relación",
                                                "Influencia"
                                            ],
                                            "answer": 0,
                                            "explanation": "Kondisi significa condición o estado de una situación."
                                        },
                                        {
                                            "vocabId": "b1v173",
                                            "type": "translate_es_id",
                                            "prompt": "Traduce: «Esa posibilidad es grande».",
                                            "answer": "Kemungkinan itu besar.",
                                            "explanation": "Kemungkinan significa posibilidad."
                                        },
                                        {
                                            "vocabId": "b1v176",
                                            "type": "order",
                                            "prompt": "Ordena: «La anticipación se realiza antes de que ocurra un problema».",
                                            "words": [
                                                "masalah",
                                                "sebelum",
                                                "terjadi.",
                                                "dilakukan",
                                                "Antisipasi"
                                            ],
                                            "correctOrder": [
                                                "Antisipasi",
                                                "dilakukan",
                                                "sebelum",
                                                "masalah",
                                                "terjadi."
                                            ],
                                            "explanation": "La frase sitúa la anticipación antes de que ocurra el problema."
                                        },
                                        {
                                            "vocabId": "b1v183",
                                            "type": "listen",
                                            "prompt": "Escucha y escribe la oración completa.",
                                            "answer": "Kita harus menghemat sumber daya.",
                                            "explanation": "La frase presenta la obligación de ahorrar recursos."
                                        }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b1_u48',
                            title: 'Unidad 48: participación, solicitudes y apoyo comunitario',
                            desc: 'Explica cómo participar en una iniciativa, presentar una solicitud y organizar apoyo.',
                            grammar: 'Partisipasi significa participación. Mengajukan expresa presentar o solicitar formalmente algo; permohonan, solicitud o petición; menyelenggarakan, organizar o llevar a cabo una actividad; dukungan, apoyo. Estas formas permiten describir cómo se propone y organiza una iniciativa colectiva.',
                            vocab: [
                                { id: 'b1v188', idn: 'Partisipasi', esp: 'Participación', ex: 'Partisipasi warga sangat penting.', exEsp: 'La participación de los vecinos es muy importante.' },
                                { id: 'b1v189', idn: 'Mengajukan', esp: 'Presentar; solicitar; proponer formalmente', ex: 'Kami mengajukan usulan kepada panitia.', exEsp: 'Presentamos una propuesta al comité.' },
                                { id: 'b1v190', idn: 'Permohonan', esp: 'Solicitud; petición', ex: 'Permohonan itu sudah diterima.', exEsp: 'La solicitud ya fue recibida.' },
                                { id: 'b1v191', idn: 'Menyelenggarakan', esp: 'Organizar; llevar a cabo', ex: 'Mereka menyelenggarakan kegiatan bersama.', exEsp: 'Organizan una actividad en conjunto.' },
                                { id: 'b1v192', idn: 'Dukungan', esp: 'Apoyo; respaldo', ex: 'Kami membutuhkan dukungan masyarakat.', exEsp: 'Necesitamos el apoyo de la comunidad.' }
                            ],
                            lessons: [
                                {
                                    title: 'Partisipasi y mengajukan propuestas',
                                    objective: 'Describe la participación en una iniciativa y cómo presentar una propuesta.',
                                    grammar: 'Partisipasi nombra la participación en una actividad o decisión. Mengajukan expresa presentar una propuesta, solicitud o petición a una persona o grupo.',
                                    reviewVocabIds: ['b1v187', 'b1v186', 'b1v158', 'a2u36_kesepakatan', 'b1v145'],
                                    vocabIds: ['b1v188', 'b1v189'],
                                    exercises: [
                                        { vocabId: 'b1v188', type: 'mc', prompt: '¿Qué significa partisipasi?', options: ['Participación', 'Solicitud', 'Apoyo'], answer: 0, explanation: 'Partisipasi significa participación.' },
                                        { vocabId: 'b1v189', type: 'translate_es_id', prompt: 'Traduce: «Presentamos una propuesta al comité».', answer: 'Kami mengajukan usulan kepada panitia.', explanation: 'Mengajukan expresa presentar o solicitar formalmente.' },
                                        { vocabId: 'b1v188', type: 'order', prompt: 'Ordena: «La participación de los vecinos es muy importante».', words: ['penting.', 'warga', 'sangat', 'Partisipasi'], correctOrder: ['Partisipasi', 'warga', 'sangat', 'penting.'], explanation: 'Partisipasi warga es el sujeto de la frase.' },
                                        { vocabId: 'b1v189', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kami mengajukan usulan kepada panitia untuk kegiatan baru.', explanation: 'La frase explica qué propuesta se presenta y a quién.' },
                                        { vocabId: 'b1v188', type: 'write', prompt: 'Describe una iniciativa comunitaria y explica cómo pueden participar las personas y presentar propuestas.', hint: 'Usa partisipasi y mengajukan.', modelAnswer: 'Partisipasi warga sangat penting. Kami mengajukan usulan kepada panitia untuk kegiatan baru.', explanation: 'La producción conecta participación y presentación de propuestas.' }
                                    ]
                                },
                                {
                                    title: 'Permohonan y dukungan',
                                    objective: 'Explica cómo presentar una solicitud y pedir apoyo para una iniciativa.',
                                    grammar: 'Permohonan es una solicitud o petición formal. Dukungan es el apoyo o respaldo que una persona o comunidad ofrece a una iniciativa.',
                                    reviewVocabIds: ['b1v188', 'b1v189', 'b1v187', 'a2u36_kesepakatan'],
                                    vocabIds: ['b1v190', 'b1v192'],
                                    exercises: [
                                        { vocabId: 'b1v190', type: 'mc', prompt: '¿Qué significa permohonan?', options: ['Solicitud o petición', 'Participación', 'Procedimiento'], answer: 0, explanation: 'Permohonan significa solicitud o petición.' },
                                        { vocabId: 'b1v192', type: 'translate_es_id', prompt: 'Traduce: «Necesitamos el apoyo de la comunidad».', answer: 'Kami membutuhkan dukungan masyarakat.', explanation: 'Dukungan significa apoyo o respaldo.' },
                                        { vocabId: 'b1v190', type: 'order', prompt: 'Ordena: «La solicitud ya fue recibida».', words: ['diterima.', 'sudah', 'itu', 'Permohonan'], correctOrder: ['Permohonan', 'itu', 'sudah', 'diterima.'], explanation: 'Permohonan itu es el sujeto y sudah diterima expresa que ya fue recibida.' },
                                        { vocabId: 'b1v192', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kami membutuhkan dukungan masyarakat untuk kegiatan itu.', explanation: 'La frase explica para qué se necesita el apoyo comunitario.' },
                                        { vocabId: 'b1v192', type: 'write', prompt: 'Escribe una petición breve: explica qué iniciativa propones, qué solicitud presentas y qué apoyo necesitas.', hint: 'Integra permohonan y dukungan.', modelAnswer: 'Permohonan itu sudah diterima. Kami membutuhkan dukungan masyarakat untuk kegiatan itu.', explanation: 'La producción presenta una solicitud y el apoyo necesario.' }
                                    ]
                                },
                                {
                                    title: 'Menyelenggarakan actividades',
                                    objective: 'Explica cómo organizar una actividad y coordinar la participación de la comunidad.',
                                    grammar: 'Menyelenggarakan expresa organizar o llevar a cabo una actividad, reunión o evento. Puede combinarse con kegiatan para hablar de una actividad organizada.',
                                    reviewVocabIds: ['b1v188', 'b1v189', 'b1v190', 'b1v192', 'b1v181'],
                                    vocabIds: ['b1v191'],
                                    exercises: [
                                        { vocabId: 'b1v191', type: 'mc', prompt: '¿Qué significa menyelenggarakan?', options: ['Organizar o llevar a cabo', 'Solicitar', 'Prevenir'], answer: 0, explanation: 'Menyelenggarakan significa organizar o llevar a cabo.' },
                                        { vocabId: 'b1v191', type: 'translate_es_id', prompt: 'Traduce: «Organizan una actividad en conjunto».', answer: 'Mereka menyelenggarakan kegiatan bersama.', explanation: 'Menyelenggarakan expresa organizar una actividad.' },
                                        { vocabId: 'b1v191', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Mereka menyelenggarakan kegiatan bersama pada hari Sabtu.', explanation: 'La frase presenta una actividad organizada para el sábado.' },
                                        { vocabId: 'b1v191', type: 'write', prompt: 'Escribe cuatro frases: presenta una iniciativa, explica cómo solicitar apoyo, menciona la participación y describe la actividad que organizarán.', hint: 'Integra partisipasi, mengajukan, dukungan y menyelenggarakan.', modelAnswer: 'Partisipasi warga sangat penting. Kami mengajukan usulan kepada panitia. Kami membutuhkan dukungan masyarakat. Mereka menyelenggarakan kegiatan bersama pada hari Sabtu.', explanation: 'La producción recorre una iniciativa desde la propuesta hasta su organización.' }
                                    ]
                                }
                            ,
                                {
                                    title: 'Participar y presentar propuestas',
                                    objective: 'Explica cómo las personas participan en una iniciativa y presentan propuestas a un comité.',
                                    grammar: 'Partisipasi nombra la participación; mengajukan expresa presentar formalmente una propuesta o solicitud. Puede indicarse el destinatario con kepada.',
                                    reviewVocabIds: ['b1v188', 'b1v189', 'b1v190'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v188', type: 'mc', prompt: '¿Qué significa partisipasi?', options: ["Participación","Responsabilidad","Prevención"], answer: 0, explanation: 'Partisipasi significa participación.' },
                                        { vocabId: 'b1v188', type: 'translate_es_id', prompt: 'Traduce: «La participación de los vecinos es muy importante».', answer: 'Partisipasi warga sangat penting.', explanation: 'Partisipasi warga se refiere a la participación de los vecinos.' },
                                        { vocabId: 'b1v189', type: 'order', prompt: 'Ordena: «Presentamos una propuesta al comité».', words: ["panitia.","kepada","usulan","mengajukan","Kami"], correctOrder: ["Kami","mengajukan","usulan","kepada","panitia."], explanation: 'Kepada panitia indica a quién se presenta la propuesta.' },
                                        { vocabId: 'b1v189', type: 'write', prompt: 'Describe una iniciativa comunitaria y explica cómo pueden participar las personas y presentar propuestas.', hint: 'Usa partisipasi, mengajukan y permohonan.', modelAnswer: 'Partisipasi warga sangat penting. Kami mengajukan usulan kepada panitia. Permohonan itu sudah diterima.', explanation: 'La producción presenta participación y una propuesta formal.' }
                                    ]
                                },
                                {
                                    title: 'Solicitar apoyo y organizar una actividad',
                                    objective: 'Describe una solicitud, explica qué apoyo se necesita y cómo se organizará una actividad colectiva.',
                                    grammar: 'Permohonan es una solicitud formal; dukungan, el apoyo recibido. Menyelenggarakan expresa organizar o llevar a cabo una actividad.',
                                    reviewVocabIds: ['b1v188', 'b1v190', 'b1v191', 'b1v192'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v192', type: 'mc', prompt: '¿Qué significa dukungan?', options: ["Apoyo o respaldo","Procedimiento","Uso de recursos"], answer: 0, explanation: 'Dukungan significa apoyo o respaldo.' },
                                        { vocabId: 'b1v190', type: 'translate_es_id', prompt: 'Traduce: «La solicitud ya fue recibida».', answer: 'Permohonan itu sudah diterima.', explanation: 'Permohonan significa solicitud o petición.' },
                                        { vocabId: 'b1v191', type: 'order', prompt: 'Ordena: «Organizan una actividad en conjunto».', words: ["bersama.","kegiatan","menyelenggarakan","Mereka"], correctOrder: ["Mereka","menyelenggarakan","kegiatan","bersama."], explanation: 'Menyelenggarakan kegiatan bersama describe organizar una actividad en conjunto.' },
                                        { vocabId: 'b1v192', type: 'write', prompt: 'Escribe un breve plan: presenta la solicitud, indica qué apoyo necesitas y describe la actividad que organizarán.', hint: 'Integra permohonan, dukungan y menyelenggarakan.', modelAnswer: 'Permohonan itu sudah diterima. Kami membutuhkan dukungan masyarakat. Mereka menyelenggarakan kegiatan bersama.', explanation: 'La producción recorre la solicitud, el apoyo y la organización.' }
                                    ]
                                }
                            ]
                        }
];
units.forEach((unit,index)=>{ unit.unitNumber=46+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1=root.GUARDI_CURRICULUM_BLOCKS.id.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1['46-48']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
