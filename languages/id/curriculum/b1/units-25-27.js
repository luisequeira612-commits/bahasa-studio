(function(root){
'use strict';
const units = [
{
                            id: 'b1_u25',
                            title: 'Unidad 25: describir el carácter y la personalidad',
                            desc: 'Describe cómo es una persona mediante adjetivos de carácter y comportamiento.',
                            grammar: 'Los adjetivos suelen aparecer después del sujeto o del sustantivo: teman saya ramah, ibu saya sabar. Yang permite ampliar la descripción: orang yang rajin. Pendiam se forma históricamente con peN- sobre la base diam y funciona como adjetivo para describir a una persona reservada; se aprende como una forma léxica, no como un nuevo patrón general de nombres de agente.',
                            vocab: [
                                { id: 'v457', idn: 'Ramah', esp: 'Amable; amistoso/a', ex: 'Guru itu ramah.', exEsp: 'Ese/a profesor/a es amable.' },
                                { id: 'b1v078', idn: 'Sabar', esp: 'Paciente', ex: 'Ibu saya sabar.', exEsp: 'Mi madre es paciente.' },
                                { id: 'b1v079', idn: 'Pendiam', esp: 'Callado/a; reservado/a', ex: 'Teman saya pendiam.', exEsp: 'Mi amigo/a es reservado/a.' },
                                { id: 'b1v080', idn: 'Rajin', esp: 'Aplicado/a; trabajador/a; diligente', ex: 'Teman saya rajin belajar.', exEsp: 'Mi amigo/a estudia con dedicación.' },
                                { id: 'b1v081', idn: 'Malas', esp: 'Perezoso/a; poco dispuesto/a a trabajar', ex: 'Anak itu malas belajar.', exEsp: 'Ese niño es perezoso para estudiar.' },
                                { id: 'b1v082', idn: 'Lucu', esp: 'Gracioso/a; divertido/a', ex: 'Teman saya lucu.', exEsp: 'Mi amigo/a es gracioso/a.' },
                                { id: 'b1v083', idn: 'Sopan', esp: 'Educado/a; cortés; respetuoso/a', ex: 'Dia sopan kepada orang tua.', exEsp: 'Es respetuoso/a con las personas mayores.' }
                            ],
                            lessons: [
                                {
                                    title: 'Ramah, sabar y rajin',
                                    objective: 'Describe cualidades positivas de una persona mediante frases completas.',
                                    grammar: 'Ramah describe una actitud amable; sabar, la paciencia; rajin, la dedicación al trabajo o al estudio. El adjetivo aparece después del sujeto: Ibu saya sabar. Para enlazar cualidades se usa dan.',
                                    reviewVocabIds: ['v457', 'b1v073', 'b1v074'],
                                    vocabIds: ['b1v078', 'b1v080'],
                                    exercises: [
                                        { vocabId: 'b1v078', type: 'mc', prompt: '¿Qué adjetivo describe a una persona que mantiene la calma y no se irrita fácilmente?', options: ['Malas', 'Sabar', 'Pendiam'], answer: 1, explanation: 'Sabar significa paciente: alguien que sabe mantener la calma.' },
                                        { vocabId: 'v457', type: 'translate_es_id', prompt: 'Traduce: «Mi madre es paciente y amable».', answer: 'Ibu saya sabar dan ramah.', explanation: 'Sabar y ramah describen dos cualidades de la misma persona.' },
                                        { vocabId: 'b1v078', type: 'order', prompt: 'Ordena: «Mi madre es paciente y amable».', words: ['ramah.', 'Ibu', 'sabar', 'dan', 'saya'], correctOrder: ['Ibu', 'saya', 'sabar', 'dan', 'ramah.'], explanation: 'El sujeto aparece primero y los adjetivos después.' },
                                        { vocabId: 'b1v080', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Teman saya rajin belajar.', explanation: 'Rajin describe la dedicación con la que el amigo estudia.' },
                                        { vocabId: 'b1v080', type: 'write', prompt: 'Describe a una persona que conozcas con dos o tres cualidades positivas. Escribe al menos dos frases.', hint: 'Puedes usar ramah, sabar y rajin.', modelAnswer: 'Guru saya ramah dan sabar. Dia juga rajin bekerja.', explanation: 'La descripción usa adjetivos después del sujeto y los enlaza con dan.' }
                                    ]
                                },
                                {
                                    title: 'Pendiam, lucu y malas',
                                    objective: 'Distingue una personalidad reservada, un carácter gracioso y la falta de ganas de hacer algo.',
                                    grammar: 'Pendiam describe a una persona callada o reservada; no significa necesariamente pemalu («tímido»). Lucu significa gracioso o divertido. Malas expresa poca disposición para hacer algo y puede aparecer antes de un verbo: malas belajar. Pendiam deriva de diam mediante peN- y funciona como adjetivo lexicalizado.',
                                    reviewVocabIds: ['b1v078', 'b1v080', 'b1v075', 'b1v076'],
                                    vocabIds: ['b1v079', 'b1v081', 'b1v082'],
                                    exercises: [
                                        { vocabId: 'b1v079', type: 'mc', prompt: '¿Qué palabra describe a alguien que habla poco y suele ser reservado?', options: ['Lucu', 'Pendiam', 'Rajin'], answer: 1, explanation: 'Pendiam describe a una persona callada o reservada; no equivale necesariamente a tímida.' },
                                        { vocabId: 'b1v079', type: 'translate_es_id', prompt: 'Traduce: «Mi amigo es callado, pero gracioso».', answer: 'Teman saya pendiam, tetapi lucu.', explanation: 'Pendiam describe el carácter reservado y lucu el sentido del humor.' },
                                        { vocabId: 'b1v079', type: 'order', prompt: 'Ordena: «Mi amigo es callado, pero gracioso».', words: ['lucu.', 'Teman', 'tetapi', 'pendiam,', 'saya'], correctOrder: ['Teman', 'saya', 'pendiam,', 'tetapi', 'lucu.'], explanation: 'Tetapi introduce el contraste entre dos rasgos de carácter.' },
                                        { vocabId: 'b1v082', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Dia pendiam, tetapi lucu.', explanation: 'La frase contrasta una personalidad reservada con un carácter divertido.' },
                                        { vocabId: 'b1v081', type: 'write', prompt: 'Escribe dos frases que contrasten el carácter de una persona con su comportamiento en una actividad.', hint: 'Usa pendiam, lucu o malas belajar.', modelAnswer: 'Teman saya pendiam, tetapi lucu. Anak itu malas belajar.', explanation: 'La descripción diferencia rasgos de personalidad y disposición para una actividad.' }
                                    ]
                                },
                                {
                                    title: 'Sopan y descripción con yang',
                                    objective: 'Describe el comportamiento respetuoso e integra varios adjetivos en una frase relativa.',
                                    grammar: 'Sopan describe un comportamiento educado y respetuoso. Puede aparecer con kepada para señalar hacia quién se muestra respeto: sopan kepada orang tua. Yang permite reunir varios detalles en una descripción: teman yang ramah, sabar, dan sopan.',
                                    reviewVocabIds: ['b1v079', 'b1v081', 'b1v082', 'v457'],
                                    vocabIds: ['b1v083'],
                                    exercises: [
                                        { vocabId: 'b1v083', type: 'mc', prompt: '¿Qué adjetivo describe a alguien que muestra respeto y buenos modales?', options: ['Sopan', 'Malas', 'Lucu'], answer: 0, explanation: 'Sopan significa educado, cortés o respetuoso.' },
                                        { vocabId: 'b1v083', type: 'translate_es_id', prompt: 'Traduce: «Ese niño es respetuoso con sus padres».', answer: 'Anak itu sopan kepada orang tuanya.', explanation: 'Sopan describe el comportamiento respetuoso; kepada introduce a quién se dirige.' },
                                        { vocabId: 'b1v083', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Dia sopan kepada orang tua.', explanation: 'La frase describe una conducta respetuosa hacia las personas mayores.' },
                                        { vocabId: 'b1v083', type: 'write', prompt: 'Describe a alguien con una frase que use yang y al menos tres adjetivos de esta unidad.', hint: 'Combina ramah, sabar, sopan, rajin, pendiam o lucu.', modelAnswer: 'Saya punya teman yang ramah, sabar, dan sopan. Dia juga rajin belajar.', explanation: 'Yang conecta el sustantivo con una descripción más completa.' }
                                    ]
                                },
                                {
                                    "title": "Contrastar rasgos y comportamientos",
                                    "objective": "Compara cualidades personales y explica cómo se manifiestan en situaciones cotidianas.",
                                    "grammar": "Ramah y sopan describen la amabilidad y el respeto; rajin y malas expresan disposiciones opuestas ante una actividad. Pendiam y lucu pueden coexistir: una persona reservada también puede tener sentido del humor.",
                                    "reviewVocabIds": ["v457","b1v078","b1v079","b1v080","b1v081","b1v082","b1v083"],
                                    "vocabIds": [],
                                    "exercises": [
                                        {
                                            "vocabId": "b1v081",
                                            "type": "mc",
                                            "prompt": "¿Qué frase presenta un contraste entre personalidad y disposición para estudiar?",
                                            "options": [
                                                "Teman saya pendiam dan lucu.",
                                                "Anak itu malas belajar, tetapi sopan.",
                                                "Guru itu ramah dan sabar."
                                            ],
                                            "answer": 1,
                                            "explanation": "Malas belajar describe poca disposición para estudiar; sopan describe una conducta respetuosa."
                                        },
                                        {
                                            "vocabId": "b1v083",
                                            "type": "order",
                                            "prompt": "Ordena: «Mi amigo es reservado, pero siempre es respetuoso».",
                                            "words": [
                                                "sopan.",
                                                "tetapi",
                                                "Teman",
                                                "pendiam,",
                                                "saya"
                                            ],
                                            "correctOrder": [
                                                "Teman",
                                                "saya",
                                                "pendiam,",
                                                "tetapi",
                                                "sopan."
                                            ],
                                            "explanation": "Tetapi conecta dos rasgos que contrastan sin ser incompatibles."
                                        }
                                    ]
                                },
                                {
                                    "title": "Retratar a una persona con varios rasgos",
                                    "objective": "Construye una descripción breve que combine personalidad, hábitos y comportamiento respetuoso.",
                                    "grammar": "Una descripción completa puede presentar primero a la persona, añadir cualidades con dan y matizar con tetapi. Yang permite integrar los rasgos en una frase que identifica a alguien.",
                                    "reviewVocabIds": ["v457","b1v078","b1v079","b1v080","b1v081","b1v082","b1v083"],
                                    "vocabIds": [],
                                    "exercises": [
                                        {
                                            "vocabId": "b1v080",
                                            "type": "write",
                                            "prompt": "Escribe tres frases para presentar a una persona: incluye dos cualidades, un comportamiento y un contraste.",
                                            "hint": "Combina ramah, rajin, sopan, pendiam o lucu con dan y tetapi.",
                                            "modelAnswer": "Teman saya ramah dan rajin. Dia pendiam, tetapi lucu. Dia juga sopan kepada orang tua.",
                                            "explanation": "La descripción integra rasgos positivos, un contraste y una conducta respetuosa."
                                        },
                                        {
                                            "vocabId": "v457",
                                            "type": "mc",
                                            "prompt": "¿Qué opción describe a una persona con una frase relativa usando yang?",
                                            "options": [
                                                "Teman saya yang ramah dan sabar.",
                                                "Teman saya tetapi ramah.",
                                                "Teman saya malas kepada rumah."
                                            ],
                                            "answer": 0,
                                            "explanation": "Yang introduce una descripción que caracteriza al sustantivo teman."
                                        }
                                    ]
                                }
]
                        },
{
                            id: 'b1_u26',
                            title: 'Unidad 26: describir lugares y ambientes',
                            desc: 'Describe si un lugar es animado, tranquilo, cómodo, limpio o bonito.',
                            grammar: 'Ramai describe un lugar concurrido, activo o bullicioso; sepi describe un lugar tranquilo, vacío o con poca actividad. Ninguno es siempre positivo o negativo: el contexto decide. Nyaman describe comodidad o agrado; bersih, limpieza; indah, belleza. Como con otros adjetivos, se colocan después del sujeto o sustantivo: rumah ini nyaman.',
                            vocab: [
                                { id: 'b1v084', idn: 'Nyaman', esp: 'Cómodo/a; agradable', ex: 'Rumah ini nyaman.', exEsp: 'Esta casa es cómoda.' },
                                { id: 'b1v085', idn: 'Ramai', esp: 'Concurrido/a; animado/a; bullicioso/a', ex: 'Pasar itu ramai.', exEsp: 'Ese mercado está concurrido.' },
                                { id: 'b1v086', idn: 'Sepi', esp: 'Tranquilo/a; vacío/a; poco concurrido/a', ex: 'Jalan itu sepi.', exEsp: 'Esa calle está tranquila.' },
                                { id: 'b1v087', idn: 'Indah', esp: 'Hermoso/a; bonito/a; bello/a', ex: 'Taman itu indah.', exEsp: 'Ese jardín es bonito.' },
                                { id: 'v383', idn: 'Bersih', esp: 'Limpio/a', ex: 'Rumah ini bersih.', exEsp: 'Esta casa está limpia.' }
                            ],
                            lessons: [
                                {
                                    title: 'Ramai y sepi: el ambiente de un lugar',
                                    objective: 'Compara lugares concurridos y tranquilos sin asumir que uno sea siempre mejor.',
                                    grammar: 'Ramai puede describir un lugar lleno de gente, animado o ruidoso. Sepi describe poca gente, silencio o falta de actividad. El contexto determina si esa característica resulta agradable o no: un mercado puede ser ramai y una calle puede estar sepi por la noche.',
                                    reviewVocabIds: ['v383', 'b1v078', 'b1v079'],
                                    vocabIds: ['b1v085', 'b1v086'],
                                    exercises: [
                                        { vocabId: 'b1v085', type: 'mc', prompt: '¿Qué adjetivo describe un mercado con mucha gente y actividad?', options: ['Sepi', 'Nyaman', 'Ramai'], answer: 2, explanation: 'Ramai describe un lugar concurrido o con mucha actividad.' },
                                        { vocabId: 'b1v085', type: 'translate_es_id', prompt: 'Traduce: «El mercado está concurrido, pero la calle está tranquila».', answer: 'Pasar itu ramai, tetapi jalan itu sepi.', explanation: 'Ramai y sepi contrastan dos ambientes distintos.' },
                                        { vocabId: 'b1v086', type: 'order', prompt: 'Ordena: «El mercado está concurrido, pero la calle está tranquila».', words: ['sepi.', 'Pasar', 'jalan', 'itu', 'ramai,', 'tetapi', 'itu'], correctOrder: ['Pasar', 'itu', 'ramai,', 'tetapi', 'jalan', 'itu', 'sepi.'], explanation: 'La frase compara dos lugares y usa tetapi para marcar el contraste.' },
                                        { vocabId: 'b1v085', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Pasar itu ramai, tetapi taman itu sepi.', explanation: 'La frase contrasta un mercado concurrido con un jardín tranquilo.' },
                                        { vocabId: 'b1v086', type: 'write', prompt: 'Compara dos lugares: uno concurrido y otro tranquilo. Explica cuál ambiente prefieres.', hint: 'Usa ramai, sepi y tetapi.', modelAnswer: 'Pasar itu ramai, tetapi taman itu sepi. Saya suka taman yang sepi.', explanation: 'La descripción compara los ambientes y expresa una preferencia.' }
                                    ]
                                },
                                {
                                    title: 'Nyaman y bersih: comodidad y limpieza',
                                    objective: 'Describe cómo se siente un lugar y si está limpio.',
                                    grammar: 'Nyaman se refiere a la comodidad o sensación agradable que ofrece un lugar. Bersih describe que está limpio. Pueden combinarse para describir una casa, habitación, aula o espacio público: rumah ini nyaman dan bersih.',
                                    reviewVocabIds: ['b1v085', 'b1v086', 'v383', 'b1v080', 'b1v081'],
                                    vocabIds: ['b1v084'],
                                    exercises: [
                                        { vocabId: 'b1v084', type: 'mc', prompt: '¿Qué adjetivo describe un lugar en el que uno se siente cómodo?', options: ['Nyaman', 'Ramai', 'Indah'], answer: 0, explanation: 'Nyaman describe comodidad o una sensación agradable.' },
                                        { vocabId: 'b1v084', type: 'translate_es_id', prompt: 'Traduce: «Esta casa es cómoda y limpia».', answer: 'Rumah ini nyaman dan bersih.', explanation: 'Nyaman describe la comodidad y bersih la limpieza.' },
                                        { vocabId: 'b1v084', type: 'order', prompt: 'Ordena: «Esta casa es cómoda y limpia».', words: ['bersih.', 'Rumah', 'dan', 'nyaman', 'ini'], correctOrder: ['Rumah', 'ini', 'nyaman', 'dan', 'bersih.'], explanation: 'El sujeto rumah ini va seguido de los adjetivos enlazados con dan.' },
                                        { vocabId: 'b1v084', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Rumah ini nyaman dan bersih.', explanation: 'La frase combina dos cualidades de una casa.' },
                                        { vocabId: 'b1v084', type: 'write', prompt: 'Describe una habitación o un lugar que te resulte cómodo. Incluye una frase sobre su limpieza.', hint: 'Usa nyaman y bersih.', modelAnswer: 'Rumah saya nyaman. Rumah saya juga bersih.', explanation: 'Nyaman y bersih describen cualidades diferentes del mismo lugar.' }
                                    ]
                                },
                                {
                                    title: 'Indah y descripción completa de un lugar',
                                    objective: 'Integra belleza, ambiente, comodidad y limpieza en una descripción breve.',
                                    grammar: 'Indah describe algo bello o agradable a la vista. Para describir un lugar con más precisión, combina indah con ramai o sepi para el ambiente, nyaman para la comodidad y bersih para la limpieza. Los adjetivos pueden enlazarse con dan o contrastarse con tetapi.',
                                    reviewVocabIds: ['b1v084', 'b1v085', 'b1v086', 'v383', 'b1v082', 'b1v083'],
                                    vocabIds: ['b1v087'],
                                    exercises: [
                                        { vocabId: 'b1v087', type: 'mc', prompt: '¿Qué adjetivo describe un jardín o paisaje que resulta bello a la vista?', options: ['Indah', 'Sepi', 'Bersih'], answer: 0, explanation: 'Indah significa hermoso o bonito.' },
                                        { vocabId: 'b1v087', type: 'translate_es_id', prompt: 'Traduce: «El jardín es bonito y tranquilo».', answer: 'Taman itu indah dan sepi.', explanation: 'Indah describe la belleza y sepi el ambiente tranquilo.' },
                                        { vocabId: 'b1v087', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Taman itu indah dan bersih.', explanation: 'La frase describe la belleza y limpieza de un jardín.' },
                                        { vocabId: 'b1v087', type: 'write', prompt: 'Describe un lugar en tres o cuatro frases. Incluye su belleza, ambiente, comodidad o limpieza.', hint: 'Usa al menos tres entre indah, nyaman, ramai, sepi y bersih.', modelAnswer: 'Taman itu indah dan bersih. Tempat itu nyaman. Pada pagi hari, taman itu sepi. Pada sore hari, taman itu ramai.', explanation: 'La descripción combina características visuales, ambiente y comodidad.' }
                                    ]
                                },
                                {
                                    "title": "Elegir un lugar según el ambiente",
                                    "objective": "Explica por qué un entorno puede resultar agradable aunque esté concurrido o tranquilo.",
                                    "grammar": "Ramai y sepi describen niveles de actividad distintos; nyaman y bersih describen comodidad y limpieza. Indah añade una valoración visual. La elección depende de la actividad y de la preferencia de cada persona.",
                                    "reviewVocabIds": ["b1v084","b1v085","b1v086","b1v087","v383"],
                                    "vocabIds": [],
                                    "exercises": [
                                        {
                                            "vocabId": "b1v085",
                                            "type": "mc",
                                            "prompt": "Quieres descansar sin mucha actividad alrededor. ¿Qué descripción encaja mejor?",
                                            "options": [
                                                "Tempat itu ramai.",
                                                "Tempat itu sepi dan nyaman.",
                                                "Tempat itu ramai dan bising."
                                            ],
                                            "answer": 1,
                                            "explanation": "Sepi indica poca actividad o poca gente; nyaman añade la idea de comodidad."
                                        },
                                        {
                                            "vocabId": "b1v087",
                                            "type": "order",
                                            "prompt": "Ordena: «El jardín es bonito, limpio y cómodo».",
                                            "words": [
                                                "nyaman.",
                                                "indah,",
                                                "Taman",
                                                "bersih,",
                                                "itu"
                                            ],
                                            "correctOrder": [
                                                "Taman",
                                                "itu",
                                                "indah,",
                                                "bersih,",
                                                "nyaman."
                                            ],
                                            "explanation": "Los adjetivos se colocan después del sustantivo y pueden enumerarse con comas."
                                        }
                                    ]
                                },
                                {
                                    "title": "Describir y comparar dos entornos",
                                    "objective": "Redacta una comparación breve que integre ambiente, comodidad, limpieza y belleza.",
                                    "grammar": "Para comparar entornos se puede presentar cada lugar con sus adjetivos y enlazar las diferencias con tetapi. El mismo lugar puede ser ramai a una hora y sepi a otra; la descripción debe indicar el contexto.",
                                    "reviewVocabIds": ["b1v084","b1v085","b1v086","b1v087","v383"],
                                    "vocabIds": [],
                                    "exercises": [
                                        {
                                            "vocabId": "b1v086",
                                            "type": "write",
                                            "prompt": "Compara un mercado y un jardín en tres frases. Incluye ambiente, comodidad y limpieza.",
                                            "hint": "Usa ramai, sepi, nyaman y bersih; puedes añadir indah.",
                                            "modelAnswer": "Pasar itu ramai. Taman itu sepi dan nyaman. Taman itu juga indah dan bersih.",
                                            "explanation": "La comparación distingue la actividad del mercado y las cualidades tranquilas del jardín."
                                        },
                                        {
                                            "vocabId": "b1v084",
                                            "type": "mc",
                                            "prompt": "¿Qué frase distingue correctamente una característica del ambiente y otra de la comodidad?",
                                            "options": [
                                                "Jalan itu nyaman karena ramai.",
                                                "Rumah itu sepi dan indah.",
                                                "Pasar itu ramai, tetapi rumah itu nyaman."
                                            ],
                                            "answer": 2,
                                            "explanation": "Ramai describe la actividad del mercado y nyaman la comodidad de la casa."
                                        }
                                    ]
                                }
]
                        },
{
                            id: 'b1_u27',
                            title: 'Unidad 27: expresar opiniones y desacuerdo',
                            desc: 'Expresa tu punto de vista, muestra acuerdo o desacuerdo y explica cómo llegas a una opinión.',
                            grammar: 'Pendapat significa opinión. Menurut saya y bagi saya introducen el punto de vista del hablante. Setuju y tidak setuju expresan acuerdo y desacuerdo. Berpikir y merasa presentan procesos de pensamiento o percepción personal; no son equivalentes en todos los contextos.',
                            vocab: [
                                { id: 'b1v088', idn: 'Pendapat', esp: 'Opinión; punto de vista', ex: 'Menurut saya, pendapat itu masuk akal.', exEsp: 'En mi opinión, ese punto de vista tiene sentido.' },
                                { id: 'b1v089', idn: 'Menurut saya', esp: 'En mi opinión; según yo', ex: 'Menurut saya, rencana ini baik.', exEsp: 'En mi opinión, este plan es bueno.' },
                                { id: 'b1v090', idn: 'Bagi saya', esp: 'Para mí; desde mi punto de vista', ex: 'Bagi saya, masalah ini penting.', exEsp: 'Para mí, este problema es importante.' },
                                { id: 'b1v091', idn: 'Setuju', esp: 'Estar de acuerdo', ex: 'Saya setuju dengan pendapat itu.', exEsp: 'Estoy de acuerdo con esa opinión.' },
                                { id: 'b1v092', idn: 'Tidak setuju', esp: 'No estar de acuerdo', ex: 'Saya tidak setuju dengan keputusan itu.', exEsp: 'No estoy de acuerdo con esa decisión.' },
                                { id: 'b1v093', idn: 'Berpikir', esp: 'Pensar; considerar', ex: 'Saya berpikir bahwa rencana itu baik.', exEsp: 'Pienso que ese plan es bueno.' },
                                { id: 'b1v094', idn: 'Merasa', esp: 'Sentir; considerar; tener la sensación de', ex: 'Saya merasa keputusan itu adil.', exEsp: 'Siento que esa decisión es justa.' }
                            ],
                            lessons: [
                                {
                                    title: 'Introducir una opinión',
                                    objective: 'Presenta tu punto de vista con pendapat, menurut saya y bagi saya.',
                                    grammar: 'Pendapat es el sustantivo «opinión». Menurut saya y bagi saya son expresiones que sitúan lo que sigue como una valoración personal. No conviene tratarlas como traducciones mecánicamente intercambiables en todas las frases.',
                                    reviewVocabIds: ['b1v076', 'b1v080'],
                                    vocabIds: ['b1v088', 'b1v089', 'b1v090'],
                                    exercises: [
                                        { vocabId: 'b1v088', type: 'mc', prompt: '¿Qué palabra significa «opinión» o «punto de vista»?', options: ['Pendapat', 'Setuju', 'Berpikir'], answer: 0, explanation: 'Pendapat es el sustantivo que nombra una opinión o punto de vista.' },
                                        { vocabId: 'b1v089', type: 'translate_es_id', prompt: 'Traduce: «En mi opinión, este plan es bueno».', answer: 'Menurut saya, rencana ini baik.', explanation: 'Menurut saya introduce el punto de vista personal.' },
                                        { vocabId: 'b1v090', type: 'order', prompt: 'Ordena: «Para mí, este problema es importante».', words: ['penting.', 'Bagi', 'ini', 'saya,', 'masalah'], correctOrder: ['Bagi', 'saya,', 'masalah', 'ini', 'penting.'], explanation: 'Bagi saya introduce el punto de vista y la valoración aparece después.' },
                                        { vocabId: 'b1v089', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Menurut saya, rencana ini baik.', explanation: 'La oración presenta una valoración personal.' },
                                        { vocabId: 'b1v088', type: 'write', prompt: 'Escribe dos frases de opinión sobre un plan, una comida o un lugar. Usa pendapat en una frase y menurut saya en la otra.', hint: 'Puedes hablar de un plan bueno, una comida interesante o un lugar nyaman.', modelAnswer: 'Pendapat saya tentang rencana ini positif. Menurut saya, tempat itu nyaman.', explanation: 'Pendapat nombra la opinión y menurut saya introduce el punto de vista.' }
                                    ]
                                },
                                {
                                    title: 'Acuerdo y desacuerdo',
                                    objective: 'Expresa acuerdo o desacuerdo de forma clara y respetuosa.',
                                    grammar: 'Setuju expresa acuerdo. Tidak setuju expresa desacuerdo. Con dengan se señala la idea, persona o decisión con la que se coincide o discrepa: setuju dengan pendapat itu.',
                                    reviewVocabIds: ['b1v088', 'b1v089', 'b1v090'],
                                    vocabIds: ['b1v091', 'b1v092'],
                                    exercises: [
                                        { vocabId: 'b1v091', type: 'mc', prompt: '¿Qué expresión indica que compartes una opinión?', options: ['Tidak setuju', 'Setuju', 'Merasa'], answer: 1, explanation: 'Setuju expresa acuerdo.' },
                                        { vocabId: 'b1v092', type: 'translate_es_id', prompt: 'Traduce: «No estoy de acuerdo con esa decisión».', answer: 'Saya tidak setuju dengan keputusan itu.', explanation: 'Tidak setuju expresa desacuerdo y dengan introduce la decisión.' },
                                        { vocabId: 'b1v091', type: 'order', prompt: 'Ordena: «Estoy de acuerdo con esa opinión».', words: ['pendapat', 'Saya', 'itu.', 'setuju', 'dengan'], correctOrder: ['Saya', 'setuju', 'dengan', 'pendapat', 'itu.'], explanation: 'Setuju se combina con dengan para señalar aquello con lo que se está de acuerdo.' },
                                        { vocabId: 'b1v092', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Saya tidak setuju dengan keputusan itu.', explanation: 'La frase expresa un desacuerdo explícito con una decisión.' },
                                        { vocabId: 'b1v091', type: 'write', prompt: 'Escribe una respuesta respetuosa: primero muestra acuerdo y después explica brevemente por qué.', hint: 'Empieza con Saya setuju dengan pendapat itu y añade una razón con karena.', modelAnswer: 'Saya setuju dengan pendapat itu karena rencananya masuk akal.', explanation: 'El acuerdo puede acompañarse de una razón para hacer la respuesta más completa.' }
                                    ]
                                },
                                {
                                    title: 'Berpikir y merasa: explicar la propia postura',
                                    objective: 'Distingue pensamiento y percepción personal al justificar una opinión.',
                                    grammar: 'Berpikir se centra en pensar o considerar algo. Merasa puede expresar una sensación o una valoración personal, como merasa keputusan itu adil. En una opinión argumentada, ambos pueden combinarse con una razón.',
                                    reviewVocabIds: ['b1v091', 'b1v092', 'b1v065', 'b1v067'],
                                    vocabIds: ['b1v093', 'b1v094'],
                                    exercises: [
                                        { vocabId: 'b1v093', type: 'mc', prompt: 'En «Saya berpikir bahwa rencana itu baik», ¿qué expresa berpikir?', options: ['Pensar o considerar', 'Estar de acuerdo', 'Sentir una emoción física'], answer: 0, explanation: 'Berpikir presenta una actividad de pensamiento o consideración.' },
                                        { vocabId: 'b1v094', type: 'translate_es_id', prompt: 'Traduce: «Siento que esa decisión es justa».', answer: 'Saya merasa keputusan itu adil.', explanation: 'Merasa introduce una valoración o percepción personal.' },
                                        { vocabId: 'b1v093', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Saya berpikir bahwa rencana itu baik.', explanation: 'Berpikir presenta la valoración como un pensamiento o consideración.' },
                                        { vocabId: 'b1v094', type: 'write', prompt: 'Escribe tres frases: una con menurut saya, una con berpikir y una con merasa. Explica tu opinión sobre un tema sencillo.', hint: 'Puedes justificar la opinión con karena y usar keputusan, rencana o tempat.', modelAnswer: 'Menurut saya, rencana ini baik. Saya berpikir bahwa rencana ini masuk akal karena sederhana. Saya merasa keputusan itu tepat.', explanation: 'Las tres estructuras presentan una postura personal desde ángulos ligeramente distintos.' }
                                    ]
                                },
                                {
                                    "title": "Justificar una opinión con razones",
                                    "objective": "Sostén una opinión sencilla y distingue la postura personal de la razón que la apoya.",
                                    "grammar": "Menurut saya y bagi saya introducen una perspectiva personal. Berpikir expresa una actividad de reflexión y merasa una impresión o sentimiento. Karena permite añadir una razón sin convertir la opinión en una certeza objetiva.",
                                    "reviewVocabIds": ["b1v088","b1v089","b1v090","b1v091","b1v092","b1v093","b1v094"],
                                    "vocabIds": [],
                                    "exercises": [
                                        {
                                            "vocabId": "b1v089",
                                            "type": "order",
                                            "prompt": "Ordena: «En mi opinión, el lugar es cómodo porque está tranquilo».",
                                            "words": [
                                                "nyaman",
                                                "Menurut",
                                                "karena",
                                                "tempat",
                                                "sepi.",
                                                "saya,",
                                                "itu"
                                            ],
                                            "correctOrder": [
                                                "Menurut",
                                                "saya,",
                                                "tempat",
                                                "itu",
                                                "nyaman",
                                                "karena",
                                                "sepi."
                                            ],
                                            "explanation": "Menurut saya introduce la opinión y karena presenta la razón."
                                        },
                                        {
                                            "vocabId": "b1v093",
                                            "type": "write",
                                            "prompt": "Escribe dos frases: expresa una opinión sobre un lugar y justifícala con una razón.",
                                            "hint": "Usa menurut saya o bagi saya y conecta la razón con karena.",
                                            "modelAnswer": "Menurut saya, taman itu indah. Saya berpikir tempat itu nyaman karena sepi.",
                                            "explanation": "La respuesta presenta una postura y una razón que la apoya."
                                        }
                                    ]
                                },
{
                                    "title": "Repaso acumulativo de B1 U23–U27",
                                    "objective": "Recupera expresiones de experiencia, narración temporal, carácter y descripción de lugares para formular una opinión.",
                                    "grammar": "El repaso conecta pernah y belum pernah con experiencias; dulu, ketika y kemudian con secuencias; ramah y sabar con carácter; nyaman e indah con lugares. Menurut saya permite presentar la opinión sobre esas experiencias o descripciones.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [
                                        "a2u16_pernah",
                                        "b1v073",
                                        "b1v075",
                                        "b1v076",
                                        "a2u3_ketika",
                                        "a2u3_kemudian",
                                        "v457",
                                        "b1v078",
                                        "b1v084",
                                        "b1v085",
                                        "b1v087"
                                    ],
                                    "exercises": [
                                        {
                                            "vocabId": "a2u16_pernah",
                                            "type": "mc",
                                            "prompt": "En «Saya pernah pergi ke Bali», ¿qué expresa pernah?",
                                            "options": [
                                                "Una experiencia pasada",
                                                "Una obligación",
                                                "Una posibilidad futura"
                                            ],
                                            "answer": 0,
                                            "explanation": "Pernah indica que alguien ha tenido esa experiencia."
                                        },
                                        {
                                            "vocabId": "b1v076",
                                            "type": "translate_es_id",
                                            "prompt": "Traduce: «Antes vivía en el pueblo y después me mudé a la ciudad».",
                                            "answer": "Dulu saya tinggal di desa, kemudian pindah ke kota.",
                                            "explanation": "Dulu sitúa la situación en el pasado y kemudian ordena la acción siguiente."
                                        },
                                        {
                                            "vocabId": "v457",
                                            "type": "order",
                                            "prompt": "Ordena: «Mi amigo es amable y paciente».",
                                            "words": [
                                                "sabar.",
                                                "dan",
                                                "ramah",
                                                "Teman",
                                                "saya"
                                            ],
                                            "correctOrder": [
                                                "Teman",
                                                "saya",
                                                "ramah",
                                                "dan",
                                                "sabar."
                                            ],
                                            "explanation": "Ramah y sabar describen el carácter del amigo."
                                        },
                                        {
                                            "vocabId": "b1v084",
                                            "type": "listen",
                                            "prompt": "Escucha y escribe la oración completa.",
                                            "answer": "Menurut saya, tempat itu nyaman dan indah.",
                                            "explanation": "La frase presenta una opinión y describe el lugar como cómodo y bonito."
                                        }
                                    ]
                                }
                            ]
                        }
];
units.forEach((unit,index)=>{ unit.unitNumber=25+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1=root.GUARDI_CURRICULUM_BLOCKS.id.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1['25-27']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
