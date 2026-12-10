(function(root){
'use strict';
const units = [
{
                            id: 'b1_u28',
                            title: 'Unidad 28: expresar posibilidad y certeza',
                            desc: 'Habla de lo probable, lo aparente y lo seguro con distintos grados de certeza.',
                            grammar: 'Kira-kira y mungkin expresan estimación o posibilidad. Sepertinya y tampaknya presentan una inferencia basada en lo que parece observarse. Pasti expresa certeza. Estas formas no tienen el mismo grado de compromiso con la verdad: mungkin deja abierta la posibilidad y pasti la presenta como segura.',
                            vocab: [
                                { id: 'b1v095', idn: 'Kira-kira', esp: 'Aproximadamente; más o menos; quizá', ex: 'Kira-kira ada dua puluh orang.', exEsp: 'Hay aproximadamente veinte personas.' },
                                { id: 'b1v096', idn: 'Mungkin', esp: 'Quizá; posiblemente', ex: 'Mungkin dia datang besok.', exEsp: 'Quizá venga mañana.' },
                                { id: 'b1v097', idn: 'Sepertinya', esp: 'Parece que; al parecer', ex: 'Sepertinya hujan akan turun.', exEsp: 'Parece que va a llover.' },
                                { id: 'b1v098', idn: 'Tampaknya', esp: 'Parece que; aparentemente', ex: 'Tampaknya mereka sudah pergi.', exEsp: 'Parece que ya se fueron.' },
                                { id: 'b1v099', idn: 'Pasti', esp: 'Seguro; seguramente; sin duda', ex: 'Dia pasti datang.', exEsp: 'Seguro que viene.' }
                            ],
                            lessons: [
                                {
                                    title: 'Kira-kira y mungkin',
                                    objective: 'Expresa una cantidad aproximada o una posibilidad abierta.',
                                    grammar: 'Kira-kira puede aproximar una cantidad o expresar una estimación. Mungkin expresa posibilidad: algo puede ocurrir, pero no se presenta como seguro. El contexto determina cuál de los sentidos de kira-kira es relevante.',
                                    reviewVocabIds: ['b1v088', 'b1v093'],
                                    vocabIds: ['b1v095', 'b1v096'],
                                    exercises: [
                                        { vocabId: 'b1v095', type: 'mc', prompt: 'En «Kira-kira ada dua puluh orang», ¿qué aporta kira-kira?', options: ['Una cantidad aproximada', 'Una certeza absoluta', 'Un desacuerdo'], answer: 0, explanation: 'Kira-kira indica que la cantidad es aproximada.' },
                                        { vocabId: 'b1v096', type: 'translate_es_id', prompt: 'Traduce: «Quizá venga mañana».', answer: 'Mungkin dia datang besok.', explanation: 'Mungkin deja abierta la posibilidad de que llegue mañana.' },
                                        { vocabId: 'b1v095', type: 'order', prompt: 'Ordena: «Hay aproximadamente veinte personas».', words: ['orang.', 'dua', 'Kira-kira', 'puluh', 'ada'], correctOrder: ['Kira-kira', 'ada', 'dua', 'puluh', 'orang.'], explanation: 'Kira-kira aparece antes de la cantidad aproximada.' },
                                        { vocabId: 'b1v096', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Mungkin dia datang besok.', explanation: 'Mungkin presenta una posibilidad, no una certeza.' },
                                        { vocabId: 'b1v095', type: 'write', prompt: 'Escribe dos estimaciones: una sobre una cantidad y otra sobre una situación futura. Usa kira-kira al menos una vez.', hint: 'Puedes usar kira-kira ada sepuluh orang y mungkin para una posibilidad.', modelAnswer: 'Kira-kira ada sepuluh orang di sana. Mungkin mereka datang besok.', explanation: 'Kira-kira aproxima una cantidad; mungkin expresa una posibilidad.' }
                                    ]
                                },
                                {
                                    title: 'Sepertinya y tampaknya',
                                    objective: 'Presenta una conclusión basada en lo que parece observarse.',
                                    grammar: 'Sepertinya y tampaknya suelen introducir una inferencia o impresión: «parece que». Se parecen a mungkin, pero pueden señalar que la conclusión se basa en indicios observables.',
                                    reviewVocabIds: ['b1v095', 'b1v096', 'b1v065'],
                                    vocabIds: ['b1v097', 'b1v098'],
                                    exercises: [
                                        { vocabId: 'b1v097', type: 'mc', prompt: '¿Qué expresión equivale aproximadamente a «parece que»?', options: ['Sepertinya', 'Pasti', 'Setuju'], answer: 0, explanation: 'Sepertinya presenta una impresión o inferencia: «parece que».' },
                                        { vocabId: 'b1v098', type: 'translate_es_id', prompt: 'Traduce: «Parece que ya se fueron».', answer: 'Tampaknya mereka sudah pergi.', explanation: 'Tampaknya presenta la conclusión como algo que parece cierto según los indicios.' },
                                        { vocabId: 'b1v097', type: 'order', prompt: 'Ordena: «Parece que va a llover».', words: ['turun.', 'Sepertinya', 'akan', 'hujan'], correctOrder: ['Sepertinya', 'hujan', 'akan', 'turun.'], explanation: 'Sepertinya introduce la impresión de que lloverá.' },
                                        { vocabId: 'b1v098', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Tampaknya mereka sudah pergi.', explanation: 'Tampaknya presenta una inferencia a partir de indicios.' },
                                        { vocabId: 'b1v097', type: 'write', prompt: 'Escribe dos observaciones sobre una situación usando sepertinya y tampaknya.', hint: 'Puedes hablar de lluvia, personas que ya se fueron o una tienda que está cerrada.', modelAnswer: 'Sepertinya hujan akan turun. Tampaknya mereka sudah pergi.', explanation: 'Ambas expresiones presentan una conclusión basada en lo que parece observarse.' }
                                    ]
                                },
                                {
                                    title: 'Pasti y escala de certeza',
                                    objective: 'Diferencia una posibilidad de una afirmación de certeza y combina los marcadores en un contexto breve.',
                                    grammar: 'Mungkin presenta una posibilidad; sepertinya y tampaknya una inferencia; pasti una certeza fuerte. La elección depende del grado de seguridad que quiera expresar el hablante.',
                                    reviewVocabIds: ['b1v096', 'b1v097', 'b1v098'],
                                    vocabIds: ['b1v099'],
                                    exercises: [
                                        { vocabId: 'b1v099', type: 'mc', prompt: '¿Qué marcador expresa el mayor grado de certeza en este bloque?', options: ['Mungkin', 'Sepertinya', 'Pasti'], answer: 2, explanation: 'Pasti presenta el hecho como seguro.' },
                                        { vocabId: 'b1v099', type: 'translate_es_id', prompt: 'Traduce: «Seguro que viene».', answer: 'Dia pasti datang.', explanation: 'Pasti expresa certeza.' },
                                        { vocabId: 'b1v099', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Dia pasti datang.', explanation: 'La oración presenta la llegada como segura.' },
                                        { vocabId: 'b1v099', type: 'write', prompt: 'Escribe un mini-diálogo de tres frases en el que una persona exprese posibilidad, otra haga una inferencia y después aparezca una afirmación de certeza.', hint: 'Usa mungkin, sepertinya o tampaknya y pasti.', modelAnswer: 'Mungkin dia datang besok. Sepertinya dia sudah siap. Dia pasti datang.', explanation: 'El diálogo muestra una escala desde posibilidad hasta inferencia y certeza.' }
                                    ]
                                },
                                {
                                    "title": "Distinguir posibilidad e inferencia",
                                    "objective": "Elige entre una posibilidad abierta y una conclusión basada en indicios.",
                                    "grammar": "Mungkin presenta una posibilidad sin afirmar que sea probable; sepertinya y tampaknya suelen introducir una impresión apoyada en lo que se observa. Kira-kira también puede expresar una estimación aproximada, especialmente de cantidades.",
                                    "reviewVocabIds": ["b1v095","b1v096","b1v097","b1v098","b1v099"],
                                    "vocabIds": [],
                                    "exercises": [
                                        {
                                            "vocabId": "b1v096",
                                            "type": "mc",
                                            "prompt": "Ves el suelo mojado y el cielo oscuro. ¿Qué frase presenta una inferencia?",
                                            "options": [
                                                "Mungkin hujan turun.",
                                                "Sepertinya hujan sudah turun.",
                                                "Pasti ada dua puluh orang."
                                            ],
                                            "answer": 1,
                                            "explanation": "Sepertinya presenta una conclusión que parece apoyarse en indicios observables."
                                        },
                                        {
                                            "vocabId": "b1v095",
                                            "type": "order",
                                            "prompt": "Ordena: «Parece que hay aproximadamente veinte personas».",
                                            "words": [
                                                "orang.",
                                                "ada",
                                                "Sepertinya",
                                                "dua",
                                                "kira-kira",
                                                "puluh"
                                            ],
                                            "correctOrder": [
                                                "Sepertinya",
                                                "ada",
                                                "kira-kira",
                                                "dua",
                                                "puluh",
                                                "orang."
                                            ],
                                            "explanation": "Sepertinya presenta la impresión general y kira-kira aproxima la cantidad."
                                        }
                                    ]
                                },
                                {
                                    "title": "Ajustar el grado de certeza",
                                    "objective": "Comunica una estimación, una posibilidad, una inferencia y una afirmación segura en un contexto coherente.",
                                    "grammar": "Kira-kira aproxima una cantidad; mungkin deja abierta una posibilidad; sepertinya y tampaknya expresan una impresión; pasti presenta un grado alto de certeza. No deben intercambiarse sin considerar la evidencia disponible.",
                                    "reviewVocabIds": ["b1v095","b1v096","b1v097","b1v098","b1v099"],
                                    "vocabIds": [],
                                    "exercises": [
                                        {
                                            "vocabId": "b1v099",
                                            "type": "write",
                                            "prompt": "Escribe un breve intercambio de tres frases: primero una posibilidad, luego una inferencia y finalmente una afirmación segura.",
                                            "hint": "Usa mungkin, sepertinya o tampaknya y pasti.",
                                            "modelAnswer": "Mungkin Rina datang sore ini. Sepertinya dia sudah dekat. Dia pasti tiba sebelum malam.",
                                            "explanation": "El intercambio avanza desde una posibilidad hasta una inferencia y una afirmación de certeza."
                                        },
                                        {
                                            "vocabId": "b1v097",
                                            "type": "mc",
                                            "prompt": "¿Qué expresión presenta normalmente una conclusión basada en lo que parece observarse?",
                                            "options": [
                                                "Kira-kira",
                                                "Sepertinya",
                                                "Pasti"
                                            ],
                                            "answer": 1,
                                            "explanation": "Sepertinya introduce una impresión o inferencia, mientras pasti expresa mayor certeza."
                                        }
                                    ]
                                }
]
                        },
{
                            id: 'b1_u29',
                            title: 'Unidad 29: consejos, obligación y recomendaciones',
                            desc: 'Da consejos y expresa distintos grados de necesidad, obligación y recomendación de manera adecuada.',
                            grammar: 'Seharusnya expresa lo que sería conveniente o lo que se espera que ocurra. Harus y wajib expresan obligación; wajib suele sonar más fuerte o normativo. Perlu expresa necesidad. Menyarankan significa recomendar y permite formular consejos sin imponerlos directamente.',
                            vocab: [
                                { id: 'b1v100', idn: 'Seharusnya', esp: 'Debería; lo adecuado sería', ex: 'Kamu seharusnya istirahat.', exEsp: 'Deberías descansar.' },
                                { id: 'b1v101', idn: 'Harus', esp: 'Tener que; deber', ex: 'Kita harus belajar.', exEsp: 'Tenemos que estudiar.' },
                                { id: 'b1v102', idn: 'Wajib', esp: 'Obligatorio; tener la obligación de', ex: 'Semua siswa wajib memakai seragam.', exEsp: 'Todos los estudiantes deben llevar uniforme.' },
                                { id: 'b1v103', idn: 'Perlu', esp: 'Necesitar; ser necesario', ex: 'Kita perlu berhati-hati.', exEsp: 'Tenemos que / es necesario tener cuidado.' },
                                { id: 'b1v104', idn: 'Menyarankan', esp: 'Recomendar; aconsejar', ex: 'Saya menyarankan agar kamu istirahat.', exEsp: 'Te recomiendo que descanses.' }
                            ],
                            lessons: [
                                {
                                    title: 'Seharusnya: consejo y expectativa',
                                    objective: 'Formula un consejo sobre lo que sería conveniente hacer.',
                                    grammar: 'Seharusnya presenta una recomendación o expectativa: lo adecuado sería hacer algo. Es menos directo que una obligación expresada con harus o wajib.',
                                    reviewVocabIds: ['b1v091', 'b1v096'],
                                    vocabIds: ['b1v100'],
                                    exercises: [
                                        { vocabId: 'b1v100', type: 'mc', prompt: '¿Qué expresa seharusnya en «Kamu seharusnya istirahat»?', options: ['Una recomendación sobre lo conveniente', 'Una cantidad aproximada', 'Una certeza absoluta'], answer: 0, explanation: 'Seharusnya presenta lo que sería conveniente o apropiado hacer.' },
                                        { vocabId: 'b1v100', type: 'translate_es_id', prompt: 'Traduce: «Deberías descansar».', answer: 'Kamu seharusnya istirahat.', explanation: 'Seharusnya formula un consejo.' },
                                        { vocabId: 'b1v100', type: 'order', prompt: 'Ordena: «Deberías descansar más».', words: ['lebih', 'Kamu', 'seharusnya', 'istirahat'], correctOrder: ['Kamu', 'seharusnya', 'istirahat', 'lebih'], explanation: 'Seharusnya aparece después del sujeto y antes de la acción.' },
                                        { vocabId: 'b1v100', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kamu seharusnya istirahat.', explanation: 'La frase expresa un consejo sobre lo conveniente.' },
                                        { vocabId: 'b1v100', type: 'write', prompt: 'Escribe dos consejos para una persona que está cansada. Usa seharusnya al menos una vez.', hint: 'Puedes recomendar istirahat, makan o tidur.', modelAnswer: 'Kamu seharusnya istirahat. Kamu seharusnya tidur lebih awal.', explanation: 'Seharusnya presenta recomendaciones sobre acciones convenientes.' }
                                    ]
                                },
                                {
                                    title: 'Harus, wajib y perlu',
                                    objective: 'Distingue obligación fuerte de necesidad práctica.',
                                    grammar: 'Harus expresa obligación o necesidad fuerte. Wajib se usa para algo obligatorio, especialmente cuando existe una norma o requisito. Perlu expresa necesidad sin implicar siempre una regla formal.',
                                    reviewVocabIds: ['b1v100', 'b1v099', 'b1v065'],
                                    vocabIds: ['b1v101', 'b1v102', 'b1v103'],
                                    exercises: [
                                        { vocabId: 'b1v101', type: 'mc', prompt: '¿Qué marcador expresa «tener que/deber»?', options: ['Harus', 'Perlu', 'Seharusnya'], answer: 0, explanation: 'Harus expresa obligación o necesidad fuerte.' },
                                        { vocabId: 'b1v102', type: 'translate_es_id', prompt: 'Traduce: «Todos los estudiantes deben llevar uniforme».', answer: 'Semua siswa wajib memakai seragam.', explanation: 'Wajib presenta el uniforme como un requisito obligatorio.' },
                                        { vocabId: 'b1v103', type: 'order', prompt: 'Ordena: «Tenemos que tener cuidado».', words: ['berhati-hati.', 'Kita', 'perlu'], correctOrder: ['Kita', 'perlu', 'berhati-hati.'], explanation: 'Perlu se coloca antes de la acción que se considera necesaria.' },
                                        { vocabId: 'b1v101', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kita harus belajar.', explanation: 'Harus presenta el estudio como una obligación o necesidad fuerte.' },
                                        { vocabId: 'b1v103', type: 'write', prompt: 'Escribe tres frases: una con harus para una obligación, una con wajib para una norma y una con perlu para una necesidad práctica.', hint: 'Usa belajar, memakai seragam y berhati-hati.', modelAnswer: 'Kita harus belajar. Semua siswa wajib memakai seragam. Kita perlu berhati-hati.', explanation: 'Las tres formas expresan necesidad, pero no con el mismo grado ni el mismo contexto.' }
                                    ]
                                },
                                {
                                    title: 'Menyarankan y consejo respetuoso',
                                    objective: 'Formula una recomendación explícita e integra opiniones, razones y grados de certeza.',
                                    grammar: 'Menyarankan significa recomendar o aconsejar. Puede introducir una propuesta con agar, supaya u otra construcción de finalidad. En una respuesta más completa se puede combinar con menurut saya, mungkin o seharusnya para suavizar el consejo.',
                                    reviewVocabIds: ['b1v088', 'b1v096', 'b1v100', 'b1v101'],
                                    vocabIds: ['b1v104'],
                                    exercises: [
                                        { vocabId: 'b1v104', type: 'mc', prompt: '¿Qué verbo significa «recomendar» o «aconsejar»?', options: ['Menyarankan', 'Merasa', 'Berpikir'], answer: 0, explanation: 'Menyarankan significa recomendar o aconsejar.' },
                                        { vocabId: 'b1v104', type: 'translate_es_id', prompt: 'Traduce: «Te recomiendo que descanses».', answer: 'Saya menyarankan agar kamu istirahat.', explanation: 'Menyarankan expresa la recomendación y agar introduce la acción recomendada.' },
                                        { vocabId: 'b1v104', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Saya menyarankan agar kamu istirahat.', explanation: 'La frase formula una recomendación explícita.' },
                                        { vocabId: 'b1v104', type: 'write', prompt: 'Escribe un consejo respetuoso de cuatro frases sobre un problema cotidiano. Incluye una opinión, una razón, un grado de posibilidad y una recomendación.', hint: 'Combina menurut saya, karena, mungkin o sepertinya y menyarankan.', modelAnswer: 'Menurut saya, kamu perlu istirahat karena kamu terlihat lelah. Mungkin kamu terlalu sibuk. Sepertinya pekerjaan itu bisa ditunda. Saya menyarankan agar kamu istirahat lebih banyak.', explanation: 'El texto integra opinión, causa, posibilidad o inferencia y una recomendación explícita.' }
                                    ]
                                },
                                {
                                    "title": "Elegir el grado de obligación según la situación",
                                    "objective": "Distingue un consejo, una necesidad práctica y una obligación establecida según el contexto.",
                                    "grammar": "Seharusnya presenta lo que sería conveniente; harus expresa obligación o necesidad fuerte; wajib suele señalar una regla o requisito; perlu presenta una necesidad práctica. La situación determina cuál encaja mejor.",
                                    "reviewVocabIds": [
                                        "b1v100",
                                        "b1v101",
                                        "b1v102",
                                        "b1v103"
                                    ],
                                    "vocabIds": [],
                                    "exercises": [
                                        {
                                            "vocabId": "b1v101",
                                            "type": "mc",
                                            "prompt": "En «Kita harus belajar», ¿qué expresa harus?",
                                            "options": [
                                                "Una obligación o necesidad fuerte",
                                                "Una posibilidad aproximada",
                                                "Una recomendación muy indirecta"
                                            ],
                                            "answer": 0,
                                            "explanation": "Harus expresa que algo se debe hacer o es necesario."
                                        },
                                        {
                                            "vocabId": "b1v102",
                                            "type": "translate_es_id",
                                            "prompt": "Traduce: «Todos los estudiantes deben llevar uniforme».",
                                            "answer": "Semua siswa wajib memakai seragam.",
                                            "explanation": "Wajib presenta el uniforme como un requisito obligatorio."
                                        },
                                        {
                                            "vocabId": "b1v103",
                                            "type": "order",
                                            "prompt": "Ordena: «Tenemos que tener cuidado».",
                                            "words": [
                                                "berhati-hati.",
                                                "Kita",
                                                "perlu"
                                            ],
                                            "correctOrder": [
                                                "Kita",
                                                "perlu",
                                                "berhati-hati."
                                            ],
                                            "explanation": "Perlu introduce la acción que se considera necesaria."
                                        },
                                        {
                                            "vocabId": "b1v100",
                                            "type": "write",
                                            "prompt": "Escribe tres frases sobre una misma situación: un consejo, una obligación y una necesidad práctica. Usa seharusnya, harus o wajib y perlu.",
                                            "hint": "Puedes hablar de estudiar, llevar uniforme y tener cuidado.",
                                            "modelAnswer": "Kamu seharusnya istirahat. Kita harus belajar. Semua siswa wajib memakai seragam. Kita perlu berhati-hati.",
                                            "explanation": "La práctica compara los distintos grados de consejo, obligación y necesidad."
                                        }
                                    ]
                                },
                                {
                                    "title": "Explicar y justificar una recomendación",
                                    "objective": "Formula un consejo completo, explica el motivo y presenta una recomendación respetuosa.",
                                    "grammar": "Una recomendación puede combinar una opinión con una razón y una propuesta. Menyarankan expresa recomendar; seharusnya suaviza el consejo, mientras perlu destaca una necesidad.",
                                    "reviewVocabIds": [
                                        "b1v088",
                                        "b1v096",
                                        "b1v100",
                                        "b1v103",
                                        "b1v104"
                                    ],
                                    "vocabIds": [],
                                    "exercises": [
                                        {
                                            "vocabId": "b1v104",
                                            "type": "mc",
                                            "prompt": "¿Qué forma expresa de manera explícita que alguien recomienda una acción?",
                                            "options": [
                                                "Menyarankan",
                                                "Wajib",
                                                "Berusaha"
                                            ],
                                            "answer": 0,
                                            "explanation": "Menyarankan significa recomendar o aconsejar."
                                        },
                                        {
                                            "vocabId": "b1v104",
                                            "type": "translate_es_id",
                                            "prompt": "Traduce: «Te recomiendo que descanses».",
                                            "answer": "Saya menyarankan agar kamu istirahat.",
                                            "explanation": "Menyarankan introduce la recomendación y karena presenta la razón."
                                        },
                                        {
                                            "vocabId": "b1v100",
                                            "type": "order",
                                            "prompt": "Ordena: «Deberías descansar».",
                                            "words": [
                                                "istirahat.",
                                                "Kamu",
                                                "seharusnya"
                                            ],
                                            "correctOrder": [
                                                "Kamu",
                                                "seharusnya",
                                                "istirahat."
                                            ],
                                            "explanation": "Seharusnya aparece después del sujeto y antes de la acción recomendada."
                                        },
                                        {
                                            "vocabId": "b1v104",
                                            "type": "write",
                                            "prompt": "Escribe un consejo de cuatro frases: presenta tu opinión, explica una razón, indica qué sería conveniente y formula una recomendación.",
                                            "hint": "Integra menurut saya, karena, seharusnya y menyarankan.",
                                            "modelAnswer": "Menurut saya, kamu seharusnya istirahat. Kamu terlihat lelah karena kamu belajar setiap hari. Kamu perlu tidur lebih awal. Saya menyarankan agar kamu istirahat.",
                                            "explanation": "La producción conecta opinión, motivo, necesidad y recomendación."
                                        }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b1_u30',
                            title: 'Unidad 30: planes y metas',
                            desc: 'Habla de planes, metas y esfuerzos con los que quieres avanzar hacia un objetivo.',
                            grammar: 'Rencana significa plan y tujuan, objetivo o meta. Berencana expresa tener planes; merencanakan expresa planear algo de forma más explícita. Berusaha significa esforzarse o intentar. Estas formas permiten pasar de una intención general a una meta y al esfuerzo necesario para alcanzarla.',
                            vocab: [
                                { id: 'b1v105', idn: 'Rencana', esp: 'Plan', ex: 'Saya punya rencana untuk belajar.', exEsp: 'Tengo un plan para estudiar.' },
                                { id: 'b1v106', idn: 'Tujuan', esp: 'Objetivo; meta', ex: 'Tujuan saya adalah berbicara lebih lancar.', exEsp: 'Mi objetivo es hablar con más fluidez.' },
                                { id: 'b1v107', idn: 'Berencana', esp: 'Tener planes; planear', ex: 'Saya berencana pergi bulan depan.', exEsp: 'Planeo ir el próximo mes.' },
                                { id: 'b1v108', idn: 'Merencanakan', esp: 'Planear; planificar', ex: 'Kami sedang merencanakan perjalanan.', exEsp: 'Estamos planeando el viaje.' },
                                { id: 'b1v109', idn: 'Berusaha', esp: 'Esforzarse; intentar', ex: 'Saya berusaha belajar setiap hari.', exEsp: 'Me esfuerzo por estudiar todos los días.' }
                            ],
                            lessons: [
                                {
                                    title: 'Rencana y tujuan',
                                    objective: 'Distingue un plan de la meta que quieres alcanzar.',
                                    grammar: 'Rencana nombra el plan o proyecto; tujuan nombra el objetivo que orienta ese plan. Untuk introduce el propósito en expresiones como rencana untuk belajar.',
                                    reviewVocabIds: ['b1v100', 'b1v104'],
                                    vocabIds: ['b1v105', 'b1v106'],
                                    exercises: [
                                        { vocabId: 'b1v105', type: 'mc', prompt: '¿Qué palabra significa «plan»?', options: ['Rencana', 'Tujuan', 'Berusaha'], answer: 0, explanation: 'Rencana significa plan.' },
                                        { vocabId: 'b1v106', type: 'translate_es_id', prompt: 'Traduce: «Mi objetivo es hablar con más fluidez».', answer: 'Tujuan saya adalah berbicara lebih lancar.', explanation: 'Tujuan nombra la meta y adalah introduce la identificación del objetivo.' },
                                        { vocabId: 'b1v105', type: 'order', prompt: 'Ordena: «Tengo un plan para estudiar».', words: ['belajar.', 'Saya', 'untuk', 'punya', 'rencana'], correctOrder: ['Saya', 'punya', 'rencana', 'untuk', 'belajar.'], explanation: 'Rencana nombra el plan y untuk introduce la actividad prevista.' },
                                        { vocabId: 'b1v106', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Tujuan saya adalah berbicara lebih lancar.', explanation: 'La oración presenta una meta personal.' },
                                        { vocabId: 'b1v105', type: 'write', prompt: 'Escribe dos frases: una sobre un plan y otra sobre el objetivo de ese plan.', hint: 'Usa rencana en una frase y tujuan en la otra.', modelAnswer: 'Saya punya rencana untuk belajar setiap hari. Tujuan saya adalah berbicara lebih lancar.', explanation: 'La primera frase presenta el plan y la segunda su objetivo.' }
                                    ]
                                },
                                {
                                    title: 'Berencana y merencanakan',
                                    objective: 'Expresa que tienes previsto hacer algo y que estás planificando una actividad.',
                                    grammar: 'Berencana puede presentar la intención o el plan de hacer algo. Merencanakan pone el foco en la acción de planificar algo concreto. En ambos casos el contexto determina cuánto detalle tiene el plan.',
                                    reviewVocabIds: ['b1v105', 'b1v106'],
                                    vocabIds: ['b1v107', 'b1v108'],
                                    exercises: [
                                        { vocabId: 'b1v107', type: 'mc', prompt: 'En «Saya berencana pergi bulan depan», ¿qué expresa berencana?', options: ['Tener previsto hacer algo', 'Estar de acuerdo', 'Sentir una emoción'], answer: 0, explanation: 'Berencana expresa que alguien tiene previsto hacer algo.' },
                                        { vocabId: 'b1v107', type: 'translate_es_id', prompt: 'Traduce: «Planeo ir el próximo mes».', answer: 'Saya berencana pergi bulan depan.', explanation: 'Berencana presenta un plan o intención futura.' },
                                        { vocabId: 'b1v108', type: 'order', prompt: 'Ordena: «Estamos planeando el viaje».', words: ['perjalanan.', 'sedang', 'Kami', 'merencanakan'], correctOrder: ['Kami', 'sedang', 'merencanakan', 'perjalanan.'], explanation: 'Sedang marca la acción en curso de planificar.' },
                                        { vocabId: 'b1v108', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kami sedang merencanakan perjalanan.', explanation: 'Merencanakan presenta la actividad de planificar el viaje.' },
                                        { vocabId: 'b1v107', type: 'write', prompt: 'Escribe tres frases sobre algo que planeas hacer el próximo mes.', hint: 'Usa berencana y menciona cuándo o con quién realizarás el plan.', modelAnswer: 'Saya berencana pergi ke kota bulan depan. Saya berencana pergi dengan keluarga. Kami berencana tinggal selama dua hari.', explanation: 'Berencana permite presentar varios planes relacionados.' }
                                    ]
                                },
                                {
                                    title: 'Berusaha hacia una meta',
                                    objective: 'Explica el esfuerzo que haces para avanzar hacia un objetivo.',
                                    grammar: 'Berusaha expresa esfuerzo o intento. Puede combinarse con untuk y una acción: berusaha belajar setiap hari. Así se conecta el esfuerzo con la meta presentada anteriormente.',
                                    reviewVocabIds: ['b1v105', 'b1v106', 'b1v107', 'b1v108'],
                                    vocabIds: ['b1v109'],
                                    exercises: [
                                        { vocabId: 'b1v109', type: 'mc', prompt: '¿Qué expresa berusaha?', options: ['Esforzarse o intentar', 'Planificar un viaje', 'Estar seguro'], answer: 0, explanation: 'Berusaha expresa esfuerzo o intento.' },
                                        { vocabId: 'b1v109', type: 'translate_es_id', prompt: 'Traduce: «Me esfuerzo por estudiar todos los días».', answer: 'Saya berusaha belajar setiap hari.', explanation: 'Berusaha presenta el esfuerzo y la acción aparece después.' },
                                        { vocabId: 'b1v109', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Saya berusaha belajar setiap hari.', explanation: 'La frase relaciona el esfuerzo con una rutina de estudio.' },
                                        { vocabId: 'b1v109', type: 'write', prompt: 'Escribe cuatro frases sobre una meta: presenta tu objetivo, tu plan, cuándo lo harás y el esfuerzo que harás para conseguirlo.', hint: 'Integra tujuan, rencana, berencana y berusaha.', modelAnswer: 'Tujuan saya adalah berbicara lebih lancar. Saya punya rencana untuk belajar setiap hari. Saya berencana belajar pada pagi hari. Saya berusaha berlatih setiap hari.', explanation: 'La producción integra meta, plan, intención y esfuerzo.' }
                                    ]
                                },
                                {
                                    "title": "Convertir una meta en un plan concreto",
                                    "objective": "Relaciona un objetivo personal con un plan y con una actividad prevista.",
                                    "grammar": "Tujuan identifica el resultado que quieres alcanzar y rencana nombra el plan. Berencana presenta lo que tienes previsto hacer; merencanakan destaca la acción de organizar ese plan.",
                                    "reviewVocabIds": [
                                        "b1v105",
                                        "b1v106",
                                        "b1v107",
                                        "b1v108"
                                    ],
                                    "vocabIds": [],
                                    "exercises": [
                                        {
                                            "vocabId": "b1v105",
                                            "type": "mc",
                                            "prompt": "¿Qué diferencia mejor rencana de tujuan?",
                                            "options": [
                                                "Rencana es el plan; tujuan es la meta",
                                                "Rencana es el esfuerzo; tujuan es el horario",
                                                "Ambas significan obligación"
                                            ],
                                            "answer": 0,
                                            "explanation": "Rencana nombra el plan y tujuan el objetivo que se busca."
                                        },
                                        {
                                            "vocabId": "b1v106",
                                            "type": "translate_es_id",
                                            "prompt": "Traduce: «Mi objetivo es hablar con más fluidez».",
                                            "answer": "Tujuan saya adalah berbicara lebih lancar.",
                                            "explanation": "La primera frase presenta el plan y la segunda identifica la meta."
                                        },
                                        {
                                            "vocabId": "b1v107",
                                            "type": "order",
                                            "prompt": "Ordena: «Planeo estudiar cada día».",
                                            "words": [
                                                "setiap hari.",
                                                "Saya",
                                                "berencana",
                                                "belajar"
                                            ],
                                            "correctOrder": [
                                                "Saya",
                                                "berencana",
                                                "belajar",
                                                "setiap hari."
                                            ],
                                            "explanation": "Berencana expresa una actividad prevista."
                                        },
                                        {
                                            "vocabId": "b1v105",
                                            "type": "write",
                                            "prompt": "Escribe cuatro frases: indica una meta, presenta tu plan y explica qué tienes previsto hacer para avanzar.",
                                            "hint": "Usa tujuan, rencana y berencana.",
                                            "modelAnswer": "Tujuan saya adalah berbicara lebih lancar. Saya punya rencana untuk belajar setiap hari. Saya berencana belajar pada pagi hari. Saya berencana berlatih setiap hari.",
                                            "explanation": "La producción conecta una meta con un plan y acciones previstas."
                                        }
                                    ]
                                },
                                {
                                    "title": "Mantener el esfuerzo a lo largo del plan",
                                    "objective": "Explica cómo sostienes el esfuerzo y cómo se relaciona con el plan y la meta.",
                                    "grammar": "Berusaha expresa esfuerzo o intento. Puede combinarse con acciones previstas para explicar cómo trabajas hacia una meta. Recupera rencana y tujuan para mantener clara la relación entre esfuerzo y objetivo.",
                                    "reviewVocabIds": [
                                        "b1v105",
                                        "b1v106",
                                        "b1v107",
                                        "b1v108",
                                        "b1v109"
                                    ],
                                    "vocabIds": [],
                                    "exercises": [
                                        {
                                            "vocabId": "b1v109",
                                            "type": "mc",
                                            "prompt": "En «Saya berusaha belajar setiap hari», ¿qué expresa berusaha?",
                                            "options": [
                                                "El esfuerzo por realizar una acción",
                                                "Una obligación establecida por una norma",
                                                "Una decisión ya terminada"
                                            ],
                                            "answer": 0,
                                            "explanation": "Berusaha expresa esforzarse o intentar hacer algo."
                                        },
                                        {
                                            "vocabId": "b1v109",
                                            "type": "translate_es_id",
                                            "prompt": "Traduce: «Me esfuerzo por estudiar todos los días».",
                                            "answer": "Saya berusaha belajar setiap hari.",
                                            "explanation": "Berusaha presenta el esfuerzo y la acción aparece después."
                                        },
                                        {
                                            "vocabId": "b1v109",
                                            "type": "order",
                                            "prompt": "Ordena: «Me esfuerzo por estudiar cada día».",
                                            "words": [
                                                "setiap hari.",
                                                "Saya",
                                                "belajar",
                                                "berusaha"
                                            ],
                                            "correctOrder": [
                                                "Saya",
                                                "berusaha",
                                                "belajar",
                                                "setiap hari."
                                            ],
                                            "explanation": "Berusaha precede a la acción que requiere esfuerzo."
                                        },
                                        {
                                            "vocabId": "b1v106",
                                            "type": "write",
                                            "prompt": "Escribe cuatro frases sobre una meta y el esfuerzo que haces para alcanzarla. Incluye un plan y una actividad que repites.",
                                            "hint": "Integra tujuan, rencana, berencana y berusaha.",
                                            "modelAnswer": "Tujuan saya adalah berbicara lebih lancar. Saya punya rencana untuk belajar setiap hari. Saya berencana belajar pada pagi hari. Saya berusaha belajar setiap hari.",
                                            "explanation": "La producción enlaza meta, plan, intención y esfuerzo sostenido."
                                        }
                                    ]
                                }
                            ]
                        }
];
units.forEach((unit,index)=>{ unit.unitNumber=28+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1=root.GUARDI_CURRICULUM_BLOCKS.id.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1['28-30']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
