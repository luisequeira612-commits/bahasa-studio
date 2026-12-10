(function(root){
'use strict';
const units = [
{
                            id: 'b2_u13',
                            title: 'Unidad 13: Clíticos pronominales y ambigüedad de -nya',
                            desc: 'Interpreta proclíticos y enclíticos según su posición y el tipo de huésped; distingue las funciones de -ku, -mu y -nya sin asignarles una traducción fija.',
                            grammar: 'El indonesio usa clíticos pronominales unidos a una palabra huésped. Ku- y kau- aparecen antes del verbo como proclíticos y ya se estudiaron en U2. -ku, -mu y -nya aparecen después del huésped como enclíticos; en verbos pueden expresar objeto y en nombres posesión. -nya es especialmente ambiguo: en nombres puede ser posesivo de tercera persona o determinante definido; en verbos activos con meN- puede representar el objeto de tercera persona y en verbos pasivos con di- puede representar al participante de tercera persona asociado al agente. La interpretación depende del huésped, la voz, la sintaxis y el contexto. No debe confundirse automáticamente con el patrón formal debatido de U9.',
                            vocab: [],
                            exercises: [],
                            lessons: [
                                {
                                    title: '1. Proclíticos y enclíticos: posición del clítico',
                                    objective: 'Distingue las formas pronominales que preceden al verbo de las que se posponen a su huésped.',
                                    grammar: 'Ku- y kau- son proclíticos de primera y segunda persona singular, respectivamente; U2 ya los presentó en Buku itu kubaca y Buku itu kaubaca. -ku, -mu y -nya son enclíticos: se adjuntan después de un verbo o un nombre. La diferencia es de posición y distribución, no una equivalencia de traducción palabra por palabra.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { type: 'mc', prompt: '¿Qué diferencia estructural distingue ku-/kau- de -ku/-mu/-nya?', options: ['Ku-/kau- preceden a su huésped verbal; -ku/-mu/-nya se posponen al huésped','Todas las formas aparecen siempre antes del verbo','La diferencia depende únicamente del tiempo verbal'], answer: 0, explanation: 'Ku- y kau- son proclíticos; -ku, -mu y -nya son enclíticos. La categoría depende de su posición respecto del huésped.' },
                                        { type: 'order', prompt: 'Reconstruye el ejemplo ya estudiado en B2 U2.', words: ['kubaca.','Buku','itu'], correctOrder: ['Buku','itu','kubaca.'], explanation: 'Buku itu aparece primero y ku- se incorpora al verbo como proclítico.' },
                                        { type: 'fill', prompt: 'Explica en una oración completa la diferencia de posición entre los dos grupos.', answer: 'Ku- y kau- son proclíticos que preceden al huésped, mientras que -ku, -mu y -nya son enclíticos que aparecen después.', answerLanguage: 'es', direction: 'id→es', explanation: 'La clasificación se basa en la posición del clítico con respecto a la palabra huésped.' }
                                    ]
                                },
                                {
                                    title: '2. Clíticos en nombres: posesión y determinación',
                                    objective: 'Interpreta -ku, -mu y -nya en nombres y reconoce la ambigüedad entre posesión y determinación definida.',
                                    grammar: 'La fuente documenta bukuku (mi libro), bukumu (tu libro) y bukunya, que puede significar su libro o el libro definido según el contexto. -ku y -mu expresan posesión de primera y segunda persona singular; -nya puede expresar posesión de tercera persona o definitud. El contexto resuelve la lectura.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { type: 'mc', prompt: 'En bukunya, ¿qué dos lecturas puede tener -nya cuando se adjunta al nombre buku?', options: ['Posesivo de tercera persona o determinante definido','Primera persona o segunda persona','Marca obligatoria de plural'], answer: 0, explanation: 'La fuente documenta las dos lecturas nominales de -nya: posesión de tercera persona y definitud.' },
                                        { type: 'fill', prompt: 'Explica en una oración completa qué aporta -ku en bukuku.', answer: 'En bukuku, el enclítico -ku expresa que el libro pertenece a la persona que habla.', answerLanguage: 'es', direction: 'id→es', explanation: '-ku representa la primera persona singular en función posesiva cuando se adjunta a un nombre.' },
                                        { type: 'write', answerLanguage: 'es', direction: 'id→es', prompt: 'Compara bukuku, bukumu y bukunya en tres oraciones en español.', hint: 'Distingue primera persona, segunda persona y las dos lecturas posibles de -nya. No inventes nuevas formas indonesias.', modelAnswer: 'Bukuku expresa «mi libro» mediante el enclítico de primera persona -ku. Bukumu expresa «tu libro» mediante -mu. Bukunya puede significar «su libro» o «el libro» definido, por lo que el contexto permite elegir entre posesión y determinación.', explanation: 'La respuesta distingue las personas de -ku y -mu y conserva la ambigüedad documentada de -nya.' }
                                    ]
                                },
                                {
                                    title: '3. Clíticos en verbos: objeto pronominal',
                                    objective: 'Reconoce los enclíticos que expresan el objeto pronominal de un verbo activo.',
                                    grammar: 'En verbos, los enclíticos pueden realizar el objeto pronominal. La fuente documenta mencintaiku («amarme») y mencintaimu («amarte»); la documentación de Universal Dependencies también analiza mencintainya como mencintai + -nya («amarlo/la»). En los ejemplos activos con meN-, el clítico final expresa la persona del objeto y no la del agente.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { type: 'mc', prompt: 'En mencintaimu, ¿qué función cumple -mu?', options: ['Objeto pronominal de segunda persona','Agente de primera persona','Determinante definido del nombre'], answer: 0, explanation: '-mu representa a la persona amada como objeto de segunda persona.' },
                                        { type: 'order', prompt: 'Ordena el procedimiento para interpretar un enclítico en un verbo activo.', words: ['Determinar qué persona representa el clítico final.','Reconocer el verbo activo y su huésped.','Comprobar qué participante funciona como objeto en el contexto.'], correctOrder: ['Reconocer el verbo activo y su huésped.','Determinar qué persona representa el clítico final.','Comprobar qué participante funciona como objeto en el contexto.'], explanation: 'Primero se identifica el huésped verbal; después se interpreta la persona del clítico y su función sintáctica.' },
                                        { type: 'fill', prompt: 'Explica en una oración completa la función de -nya en mencintainya.', answer: 'En mencintainya, -nya representa el objeto de tercera persona unido al verbo activo.', answerLanguage: 'es', direction: 'id→es', explanation: 'La documentación de Universal Dependencies separa mencintai y nya como verbo y clítico de objeto.' }
                                    ]
                                },
                                {
                                    title: '4. Las funciones de -nya: huésped y voz',
                                    objective: 'Distingue las lecturas nominales, el objeto de un verbo activo y el participante de tercera persona en una construcción pasiva.',
                                    grammar: 'La forma -nya no tiene una única función. En bukunya puede ser posesivo o determinante; en mencintainya es objeto de un verbo activo con meN-; en el fragmento segmentado di-tolak-nya de U9 puede representar al participante de tercera persona asociado al agente de la construcción pasiva. Los guiones de di-tolak-nya indican segmentación morfológica del fragmento fuente, no una nueva regla ortográfica.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { type: 'mc', prompt: 'En el fragmento di-tolak-nya ya estudiado en U9, ¿qué lectura pronominal de -nya se reconoce?', options: ['Participante de tercera persona asociado al agente de la construcción pasiva','Determinante definido de un nombre','Objeto de segunda persona de un verbo activo'], answer: 0, explanation: 'En el fragmento pasivo de U9, -nya representa al participante de tercera persona asociado al agente; no es el uso nominal de bukunya.' },
                                        { type: 'fill', prompt: 'Resume en una oración completa por qué no se debe traducir -nya siempre de la misma manera.', answer: 'La función de -nya depende de la categoría de su huésped, la voz verbal y el contexto.', answerLanguage: 'es', direction: 'id→es', explanation: 'El clítico puede tener lecturas distintas en nombres, verbos activos y construcciones pasivas.' },
                                        { type: 'write', answerLanguage: 'es', direction: 'id→es', prompt: 'Compara bukunya, mencintainya y di-tolak-nya en tres o cuatro oraciones.', hint: 'Incluye posesión/definitud, objeto activo y participante de tercera persona en la construcción pasiva. No añadas ejemplos indonesios.', modelAnswer: 'En bukunya, -nya puede expresar posesión de tercera persona o definitud. En mencintainya, -nya representa el objeto de tercera persona de un verbo activo. En di-tolak-nya, fragmento pasivo segmentado de U9, representa al participante de tercera persona asociado al agente. El huésped y la voz ayudan a distinguir las lecturas.', explanation: 'La comparación separa tres funciones documentadas sin asignar a -nya una traducción fija.' }
                                    ]
                                },
                                {
                                    title: '5. Integración con U2 y U9',
                                    objective: 'Integra proclíticos, enclíticos y el patrón formal debatido de U9 sin confundir sus análisis.',
                                    grammar: 'U2 estudió ku- y kau- como proclíticos que identifican al agente de primera y segunda persona. Esta unidad estudia -ku, -mu y -nya como enclíticos en nombres y verbos. U9, por su parte, analizó un patrón formal con -nya cuyo estatus se debate en la bibliografía. La similitud gráfica no demuestra que los tres fenómenos tengan la misma estructura: se debe atender al huésped, la voz, el complemento y el contexto.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { type: 'mc', prompt: '¿Qué estrategia evita confundir los clíticos de esta unidad con el patrón formal de -nya estudiado en U9?', options: ['Analizar el huésped, la voz, el complemento y el contexto antes de clasificar','Traducir toda forma -nya como «porque»','Suponer que cualquier -nya nominaliza el verbo anterior'], answer: 0, explanation: 'U9 estudia un patrón formal debatido; los enclíticos pronominales se interpretan según su huésped y su función.' },
                                        { type: 'fill', prompt: 'Explica en una oración completa cómo se relacionan U2, U9 y esta unidad.', answer: 'U2 estudia proclíticos de agente, U9 analiza un patrón formal debatido con -nya y U13 amplía las funciones de los enclíticos pronominales.', answerLanguage: 'es', direction: 'id→es', explanation: 'La integración conserva la diferencia entre posición, función pronominal y el patrón formal específico de U9.' },
                                        { type: 'order', prompt: 'Ordena un análisis completo de una forma con clítico pronominal.', words: ['Comprobar el contexto y la función sintáctica.','Identificar el huésped y la posición del clítico.','Determinar la persona y la lectura posible.'], correctOrder: ['Identificar el huésped y la posición del clítico.','Determinar la persona y la lectura posible.','Comprobar el contexto y la función sintáctica.'], explanation: 'La interpretación parte de la forma y su posición, identifica la lectura pronominal y la confirma con la sintaxis y el contexto.' },
                                        { type: 'write', answerLanguage: 'es', direction: 'id→es', prompt: 'Escribe un resumen de cuatro oraciones que contraste proclíticos y enclíticos y explique por qué -nya requiere contexto.', hint: 'Incluye ku-/kau-, -ku/-mu/-nya y la diferencia entre U9 y las funciones pronominales. No inventes frases indonesias.', modelAnswer: 'Ku- y kau- son proclíticos que preceden al verbo y representan al agente, como se estudió en U2. -Ku y -mu pueden expresar posesión en nombres u objeto en verbos, mientras que -nya tiene varias lecturas según el huésped. En nombres, -nya puede ser posesivo o determinante; en verbos, puede expresar objeto activo o el participante asociado al agente en una construcción pasiva. El patrón formal debatido de U9 debe analizarse por separado y no se reduce a una traducción fija de -nya.', explanation: 'La producción integra posición, persona, huésped y contexto sin mezclar el patrón formal de U9 con todos los clíticos pronominales.' }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b2_u14',
                            title: 'Unidad 14: Partículas -lah y -kah: énfasis y preguntas',
                            desc: 'Interpreta -lah como partícula de foco y énfasis y -kah como marcador interrogativo; reconoce que la fuerza pragmática depende del contexto y el registro.',
                            grammar: 'Las formas -lah y -kah se describen como partículas o clíticos discursivos y se escriben unidas a la palabra anterior. -lah puede destacar el predicado o marcar énfasis; en imperativos algunas fuentes lo describen como suavizador, pero no garantiza cortesía y puede reforzar el mandato. -kah marca preguntas, especialmente sí/no, y puede poner foco en la palabra a la que se adjunta; con palabras interrogativas como apa puede ser opcional y dar un tono más formal. No se confunden con el clítico pronominal -nya ni con palabras léxicas como silakan o tolong.',
                            vocab: [],
                            exercises: [],
                            lessons: [
                                {
                                    title: '1. Forma y función: partículas unidas al huésped',
                                    objective: 'Reconoce -lah y -kah como partículas discursivas y distingue sus funciones generales de foco e interrogación.',
                                    grammar: 'Las dos formas se escriben unidas a la palabra anterior. La documentación de Universal Dependencies las segmenta como tokens separados para el análisis: baca + lah en bacalah y dia + kah en diakah. -lah se relaciona con foco/énfasis; -kah marca preguntas y puede focalizar la palabra precedente. La etiqueta gramatical puede variar entre fuentes (partícula o clítico).',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { type: 'mc', prompt: '¿Qué contraste general describe mejor las funciones de -lah y -kah?', options: ['-Lah destaca o enfatiza; -kah marca una pregunta','-Lah marca posesión; -kah marca plural','Ambas formas indican siempre cortesía'], answer: 0, explanation: 'La bibliografía asocia -lah con foco/énfasis y -kah con interrogación, especialmente preguntas sí/no.' },
                                        { type: 'fill', prompt: 'Resume en una oración completa la diferencia discursiva entre -lah y -kah.', answer: 'Las dos formas se escriben unidas a la palabra anterior, pero -lah destaca y -kah marca una pregunta.', answerLanguage: 'es', direction: 'id→es', explanation: 'La escritura unida no significa que las partículas tengan la misma función.' },
                                        { type: 'order', prompt: 'Ordena un análisis prudente de una forma que termina en -lah o -kah.', words: ['Comprobar el contexto y el foco de la oración.','Identificar la partícula unida a la palabra anterior.','Determinar si la oración es enfática, imperativa o interrogativa.'], correctOrder: ['Identificar la partícula unida a la palabra anterior.','Determinar si la oración es enfática, imperativa o interrogativa.','Comprobar el contexto y el foco de la oración.'], explanation: 'Primero se identifica la forma, después la función oracional y por último su efecto en el contexto.' }
                                    ]
                                },
                                {
                                    title: '2. -lah: foco y realce del predicado',
                                    objective: 'Interpreta -lah como marca de realce y reconoce su relación con el predicado destacado.',
                                    grammar: 'Sneddon et al. (2010, §§3.50–3.51) describen -lah como partícula de realce: puede marcar el predicado cuando aparece en posición inicial o fuera de su posición habitual. La forma bacalah ya aparece en B1; Bukalah pintu itu! es un ejemplo documentado en la gramática de referencia. El foco no debe traducirse siempre con una palabra española fija.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { type: 'mc', prompt: 'En el ejemplo Bukalah pintu itu!, ¿qué aporta -lah según el análisis de foco?', options: ['Realza el predicado verbal buka','Convierte el verbo en pasado','Marca al poseedor de la puerta'], answer: 0, explanation: 'La partícula destaca el predicado; no añade tiempo pasado ni posesión.' },
                                        { type: 'fill', prompt: 'Explica en una oración completa qué función cumple -lah en Bacalah buku agar kamu memahami pelajaran, ejemplo ya usado en B1.', answer: 'En Bacalah, -lah realza el predicado y destaca la instrucción dentro de la oración.', answerLanguage: 'es', direction: 'id→es', explanation: 'Bacalah ya aparece como ejemplo de producción en B1; U14 explica la función de la partícula.' },
                                        { type: 'write', answerLanguage: 'es', direction: 'id→es', prompt: 'Explica en tres oraciones cómo se relaciona -lah con el foco del predicado usando Bacalah y Bukalah.', hint: 'Usa los ejemplos documentados y no inventes una nueva oración indonesia.', modelAnswer: 'En Bacalah, la partícula -lah se adjunta a baca y destaca la instrucción. En Bukalah pintu itu!, el predicado aparece al inicio y recibe realce. En ambos casos, -lah aporta foco discursivo y no tiene que traducirse con una palabra independiente.', explanation: 'La respuesta conecta la posición del predicado con el realce, sin asignar una traducción fija a la partícula.' }
                                    ]
                                },
                                {
                                    title: '3. -lah en imperativos: cortesía y fuerza',
                                    objective: 'Evita asumir que -lah siempre equivale a «por favor» y analiza su efecto pragmático con el contexto.',
                                    grammar: 'Algunos materiales describen -lah en imperativos como un suavizador, pero Sneddon et al. (2010, §4.40) advierten que no siempre reduce la fuerza: en ciertos usos puede reforzar el mandato y no es un marcador universal de cortesía cotidiana. Para suavizar peticiones también existen recursos léxicos como silakan, tolong y coba, ya vistos en niveles anteriores. La interpretación depende del registro y de la relación entre interlocutores.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { type: 'mc', prompt: '¿Cuál afirmación sobre -lah en imperativos es más precisa?', options: ['Puede realzar o modificar el tono, pero no garantiza que la orden sea más amable','Siempre significa exactamente «por favor»','Convierte cualquier afirmación en una pregunta'], answer: 0, explanation: 'La fuerza pragmática varía; no debe enseñarse -lah como equivalente universal de «por favor».' },
                                        { type: 'fill', prompt: 'Resume en una oración completa por qué -lah no debe traducirse siempre como «por favor».', answer: 'La partícula -lah puede realzar el mandato y no garantiza por sí sola que la orden suene más amable.', answerLanguage: 'es', direction: 'id→es', explanation: 'Sneddon et al. advierten que -lah puede fortalecer el imperativo, aunque otras fuentes también describan usos suavizadores.' },
                                        { type: 'order', prompt: 'Ordena cómo valorarías la cortesía de un imperativo con -lah.', words: ['Comparar con recursos léxicos como silakan o tolong.','Identificar que el enunciado es imperativo y localizar -lah.','Interpretar la fuerza del mandato según el contexto y el registro.'], correctOrder: ['Identificar que el enunciado es imperativo y localizar -lah.','Comparar con recursos léxicos como silakan o tolong.','Interpretar la fuerza del mandato según el contexto y el registro.'], explanation: 'La partícula se analiza junto con el tipo de acto de habla y los recursos de cortesía presentes.' }
                                    ]
                                },
                                {
                                    title: '4. -kah: preguntas y foco interrogativo',
                                    objective: 'Reconoce -kah como marcador de preguntas sí/no y como recurso para focalizar el elemento interrogado.',
                                    grammar: 'La partícula -kah marca preguntas sí/no y puede adjuntarse a la palabra que se desea focalizar. Diakah yang akan datang? contrasta con Dia yang akan datang.; Apakah dia guru? muestra -kah después de apa. Cuando ya existe una palabra interrogativa, -kah puede ser opcional y aportar un tono más formal. La entonación y el contexto también intervienen en la interpretación.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { type: 'mc', prompt: 'En Diakah yang akan datang?, ¿qué efecto aporta -kah?', options: ['Marca la pregunta y focaliza dia','Indica que dia posee algo','Convierte akan en un tiempo pasado'], answer: 0, explanation: '-kah transforma la lectura declarativa en interrogativa y destaca el elemento al que se adjunta.' },
                                        { type: 'fill', prompt: 'Explica en una oración completa qué aporta -kah en Apakah dia guru?', answer: 'En Apakah dia guru?, -kah refuerza la lectura interrogativa de la pregunta sí/no.', answerLanguage: 'es', direction: 'id→es', explanation: 'La documentación de UD indica que apa puede reforzarse opcionalmente con -kah en preguntas.' },
                                        { type: 'write', answerLanguage: 'es', direction: 'id→es', prompt: 'Compara Dia yang akan datang. y Diakah yang akan datang? en tres oraciones en español.', hint: 'Explica el cambio de modalidad y el foco sobre dia; no inventes otra oración indonesia.', modelAnswer: 'Dia yang akan datang. presenta una afirmación sobre quién llegará. Diakah yang akan datang? añade -kah a dia y convierte la secuencia en una pregunta. La partícula también focaliza el elemento al que se adjunta, por lo que no es solo una marca de interrogación general.', explanation: 'La comparación muestra el cambio de modalidad y el foco interrogativo.' }
                                    ]
                                },
                                {
                                    title: '5. Integración: foco, pregunta y clíticos pronominales',
                                    objective: 'Distingue -lah y -kah de -nya y de los recursos léxicos de cortesía al interpretar el discurso.',
                                    grammar: 'U13 estudió -nya como clítico pronominal con funciones nominales y verbales. U14 estudia -lah y -kah como partículas discursivas: una se asocia al foco/realce y la otra a la interrogación. Silakan, tolong y coba son palabras léxicas usadas en peticiones, no equivalentes morfológicos de -lah. Una interpretación completa considera la forma, el tipo de oración, el foco y la situación comunicativa.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { type: 'mc', prompt: '¿Qué análisis distingue correctamente las tres formas?', options: ['-nya puede ser pronominal; -lah realza; -kah marca pregunta','-nya siempre pregunta; -lah expresa posesión; -kah indica cortesía','Las tres son sufijos de tiempo verbal'], answer: 0, explanation: 'Las funciones son distintas y se determinan por la forma y el contexto.' },
                                        { type: 'fill', prompt: 'Resume en una oración completa cómo se distinguen -nya, -lah y -kah.', answer: '-nya expresa relaciones pronominales, -lah aporta realce y -kah marca una pregunta.', answerLanguage: 'es', direction: 'id→es', explanation: 'La comparación integra U13 y U14 sin mezclar clíticos pronominales con partículas discursivas.' },
                                        { type: 'order', prompt: 'Ordena un análisis integrado de una oración con una de estas formas.', words: ['Interpretar el foco o la relación pronominal en el contexto.','Identificar si la forma es -nya, -lah o -kah.','Determinar la categoría del huésped y el tipo de oración.'], correctOrder: ['Identificar si la forma es -nya, -lah o -kah.','Determinar la categoría del huésped y el tipo de oración.','Interpretar el foco o la relación pronominal en el contexto.'], explanation: 'La forma y el huésped orientan la clasificación; el contexto confirma su función.' },
                                        { type: 'write', answerLanguage: 'es', direction: 'id→es', prompt: 'Redacta un resumen de cuatro oraciones que contraste -lah, -kah y -nya e incluya por qué silakan no pertenece al mismo grupo.', hint: 'Usa las funciones de foco, pregunta, referencia pronominal y cortesía léxica. No inventes nuevas frases indonesias.', modelAnswer: '-Lah es una partícula que puede destacar el predicado o reforzar el foco. -Kah marca preguntas sí/no y puede focalizar la palabra anterior. -Nya es un clítico pronominal cuyas funciones dependen del huésped y del contexto. Silakan es una palabra léxica para invitar o dar paso, no una partícula enclítica.', explanation: 'La respuesta separa forma, función discursiva y recurso léxico de cortesía.' }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b2_u15',
                            title: 'Unidad 15: Adición y alcance — pun y pula',
                            desc: 'Interpreta pun y pula como marcadores aditivos y enfáticos; analiza su posición, alcance y relación con juga y las conjunciones concesivas ya conocidas.',
                            grammar: 'Pun es un adjunto focalizador que suele seguir al sujeto y se escribe como palabra independiente; puede significar «también» o «incluso» según el foco y las expectativas. En indefinidos como siapa pun, apa pun y berapa pun también se escribe separado. En walaupun, meskipun y biarpun forma parte de una conjunción y se escribe unido. Pula y juga expresan adición, pero su posición puede cambiar el elemento enfocado: pula puede aparecer después del predicado, como en el ejemplo pasivo de la fuente. La interpretación depende del alcance y del contexto.',
                            vocab: [
                                { id: 'b2u15_pun', idn: 'pun', esp: 'también; incluso; hasta (partícula aditiva y enfática; suele seguir al sujeto)', ex: 'Saya pun mau pergi kalau diberi tiket gratis.', exEsp: 'Yo también iría si me dieran un boleto gratis.' },
                                { id: 'b2u15_pula', idn: 'pula', esp: 'también; además; asimismo (marcador aditivo)', ex: 'Selain itu, oleh desa dikembangkan pula usaha di bidang industri rumah, seperti pertenunan.', exEsp: 'Además, en el pueblo también se desarrollaron actividades de industria doméstica, como el tejido.' }
                            ],
                            exercises: [],
                            lessons: [
                                {
                                    title: '1. Pun independiente: adición y énfasis',
                                    objective: 'Reconoce pun como partícula independiente que sigue al sujeto y destaca su inclusión en la situación.',
                                    grammar: 'Sneddon et al. (2010, §2.221) describen pun como adjunto focalizador: normalmente sigue al sujeto, lo enfatiza y se escribe separado, excepto cuando forma parte de ciertas conjunciones. En Saya pun mau pergi kalau diberi tiket gratis, pun añade al hablante al grupo de personas que irían.',
                                    vocabIds: ['b2u15_pun'],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { vocabId: 'b2u15_pun', type: 'mc', prompt: 'En Saya pun mau pergi kalau diberi tiket gratis, ¿qué aporta pun?', options: ['Incluye y enfatiza al sujeto como participante adicional','Marca el pasado del verbo pergi','Convierte la oración en una pregunta'], answer: 0, explanation: 'Pun sigue al sujeto saya y lo presenta como una adición al conjunto esperado.' },
                                        { vocabId: 'b2u15_pun', type: 'fill', prompt: 'Resume en una oración completa la posición y la función de pun en el ejemplo.', answer: 'Pun sigue al sujeto y lo destaca como otro participante que también realizaría la acción.', answerLanguage: 'es', direction: 'id→es', explanation: 'La posición después del sujeto y el foco aditivo son rasgos centrales de pun.' },
                                        { type: 'order', prompt: 'Ordena el análisis del ejemplo Saya pun mau pergi kalau diberi tiket gratis.', words: ['Interpretar la inclusión del sujeto como adición o énfasis.','Identificar saya como sujeto y localizar pun después de él.','Comprobar qué información previa hace relevante esa adición.'], correctOrder: ['Identificar saya como sujeto y localizar pun después de él.','Interpretar la inclusión del sujeto como adición o énfasis.','Comprobar qué información previa hace relevante esa adición.'], explanation: 'El análisis comienza con el sujeto y la posición de pun; después se determina el foco y se confirma con el contexto.' }
                                    ]
                                },
                                {
                                    title: '2. Pun: «también» e «incluso» según el foco',
                                    objective: 'Distingue la lectura aditiva de pun de su lectura enfática de inclusión inesperada.',
                                    grammar: 'Pun puede significar «también» cuando añade un participante o una acción; con información inesperada puede equivaler a «incluso». En Desa Bangunarjo menjadi terkenal di seluruh kabupaten sampai pedagang kota pun datang ke sana, el foco presenta la llegada de comerciantes de la ciudad como un resultado que supera lo esperado. No debe traducirse siempre con una única palabra española.',
                                    vocabIds: ['b2u15_pun'],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { vocabId: 'b2u15_pun', type: 'mc', prompt: 'En el ejemplo de los comerciantes de la ciudad que también llegaron a Desa Bangunarjo, ¿qué lectura de pun destaca la fuente?', options: ['Incluso: la llegada supera lo esperado','Solo: excluye a otros participantes','Otra vez: repite una acción anterior'], answer: 0, explanation: 'La fuente usa pun para señalar que incluso los comerciantes de la ciudad llegaron allí.' },
                                        { vocabId: 'b2u15_pun', type: 'fill', prompt: 'Explica en una oración completa por qué pun puede traducirse como «incluso» en ese contexto.', answer: 'Pun puede traducirse como «incluso» porque destaca una participación que va más allá de lo esperado.', answerLanguage: 'es', direction: 'id→es', explanation: 'La lectura enfática depende de las expectativas y del foco informativo.' },
                                        { type: 'translate_es_id', prompt: 'Traduce al indonesio: «Yo también iría si me dieran un boleto gratis».', answer: 'Saya pun mau pergi kalau diberi tiket gratis.', explanation: 'La respuesta reproduce el ejemplo documentado por Sneddon et al. (2010, §2.221).' }
                                    ]
                                },
                                {
                                    title: '3. Pula y juga: adición y alcance',
                                    objective: 'Interpreta pula como marcador aditivo y compara su posición con juga.',
                                    grammar: 'Sneddon et al. (2010, §§2.219 y 4.99) agrupan juga y pula entre los marcadores de adición. En Saya makan nasi juga, juga aparece al final y puede enfocar al hablante, la acción o el alimento según el acento. En Selain itu, oleh desa dikembangkan pula usaha di bidang industri rumah, seperti pertenunan, pula sigue al verbo pasivo dikembangkan y marca que esas actividades también se desarrollaron. La posición ayuda a identificar el alcance.',
                                    vocabIds: ['b2u15_pula'],
                                    reviewVocabIds: ['b2u15_pun'],
                                    exercises: [
                                        { vocabId: 'b2u15_pula', type: 'mc', prompt: 'En oleh desa dikembangkan pula usaha di bidang industri rumah, ¿qué función cumple pula?', options: ['Añade otra actividad al conjunto de información','Marca posesión de tercera persona','Introduce una condición hipotética'], answer: 0, explanation: 'Pula señala que las actividades también se desarrollaron; aparece después del verbo pasivo.' },
                                        { vocabId: 'b2u15_pula', type: 'fill', prompt: 'Resume en una oración completa cómo se relacionan pula y juga.', answer: 'Pula y juga pueden marcar adición, pero su posición contribuye a determinar qué elemento queda enfocado.', answerLanguage: 'es', direction: 'id→es', explanation: 'Ambos marcadores presentan una información como adición; el foco puede variar con la posición y el acento.' },
                                        { type: 'write', answerLanguage: 'es', direction: 'id→es', prompt: 'Compara en tres oraciones el uso de juga al final de Saya makan nasi juga y pula después de dikembangkan.', hint: 'Explica qué se añade y por qué la posición ayuda a identificar el alcance. No inventes nuevas oraciones indonesias.', modelAnswer: 'En Saya makan nasi juga, juga marca una adición y el foco puede recaer en el sujeto, la acción o el alimento. En el ejemplo pasivo de la fuente, pula aparece después de dikembangkan y añade otra actividad al discurso. Ambos marcadores expresan adición, pero la posición y el acento determinan el elemento enfocado.', explanation: 'La comparación se centra en la posición del marcador y el alcance de la información añadida.' }
                                    ]
                                },
                                {
                                    title: '4. Pun separado y pun unido: indefinidos y concesión',
                                    objective: 'Distingue pun independiente de las conjunciones concesivas que contienen la misma forma.',
                                    grammar: 'En siapa pun, apa pun y berapa pun, pun se escribe separado y forma expresiones indefinidas («quienquiera», «cualquier cosa», «cuanto sea»). En walaupun, meskipun y biarpun aparece unido porque forma parte de una conjunción concesiva; estas formas ya se estudiaron en B1 U19. La relación histórica y semántica entre los usos no elimina la diferencia ortográfica y sintáctica actual.',
                                    vocabIds: ['b2u15_pun'],
                                    reviewVocabIds: ['b2u15_pula'],
                                    exercises: [
                                        { vocabId: 'b2u15_pun', type: 'mc', prompt: '¿Cuál de estas formas contiene pun independiente y separado?', options: ['siapa pun','walaupun','meskipun'], answer: 0, explanation: 'Siapa pun se escribe en dos palabras; walaupun y meskipun son conjunciones escritas juntas.' },
                                        { vocabId: 'b2u15_pun', type: 'fill', prompt: 'Explica en una oración completa la diferencia ortográfica entre siapa pun y walaupun.', answer: 'En siapa pun, pun es una palabra independiente; en walaupun forma parte de una conjunción concesiva.', answerLanguage: 'es', direction: 'id→es', explanation: 'La misma secuencia gráfica aparece en estructuras distintas y no debe separarse de manera automática.' },
                                        { type: 'order', prompt: 'Agrupa las formas según su escritura y función.', words: ['walaupun, meskipun, biarpun: conjunciones concesivas unidas','siapa pun, apa pun, berapa pun: indefinidos con pun separado'], correctOrder: ['siapa pun, apa pun, berapa pun: indefinidos con pun separado','walaupun, meskipun, biarpun: conjunciones concesivas unidas'], explanation: 'Los indefinidos mantienen pun como palabra separada; las conjunciones concesivas se escriben unidas.' }
                                    ]
                                },
                                {
                                    title: '5. Integración: adición, foco y contexto',
                                    objective: 'Integra pun, pula y juga sin confundirlos con clíticos pronominales o partículas de foco distintas.',
                                    grammar: 'Pun suele seguir al sujeto y enfatizar su inclusión; pula y juga marcan adición y su alcance depende de la posición y el acento. Pun puede significar «incluso» cuando la información supera las expectativas, y forma parte de conjunciones concesivas como walaupun. No se confunde con -nya (U13), -lah/-kah (U14) ni con la lectura restrictiva de otros marcadores. La interpretación debe considerar la estructura y el contexto.',
                                    vocabIds: ['b2u15_pun', 'b2u15_pula'],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { type: 'mc', prompt: '¿Qué análisis distingue correctamente pun y pula?', options: ['Pun suele seguir al sujeto y enfatizarlo; pula puede marcar una adición después del predicado','Pun siempre significa «porque»; pula siempre significa «solo»','Ambos son clíticos posesivos de tercera persona'], answer: 0, explanation: 'Pun focaliza normalmente al sujeto; pula y juga se describen como marcadores aditivos y su alcance depende de la posición.' },
                                        { type: 'fill', prompt: 'Resume en una oración completa cómo se determina el alcance de pun y pula.', answer: 'El alcance de pun y pula se interpreta a partir de su posición, del elemento enfocado y del contexto.', answerLanguage: 'es', direction: 'id→es', explanation: 'No basta con asignar una traducción fija; el foco y la información previa determinan la lectura.' },
                                        { type: 'write', answerLanguage: 'es', direction: 'id→es', prompt: 'Redacta cuatro oraciones que comparen pun, pula y juga y distingan pun separado de las conjunciones concesivas.', hint: 'Incluye posición, adición, énfasis y ortografía; relaciona el análisis con B1 U19.', modelAnswer: 'Pun suele seguir al sujeto y lo presenta como participante adicional o inesperado. Pula y juga también expresan adición, pero la posición ayuda a determinar qué parte de la oración se añade. En siapa pun, pun se escribe separado y forma un indefinido. En walaupun, meskipun y biarpun está unido a la conjunción concesiva.', explanation: 'La respuesta integra alcance, posición, foco y ortografía sin reducir los marcadores a una traducción única.' },
                                        { type: 'translate_es_id', prompt: 'Traduce al indonesio: «Además, el pueblo también ha desarrollado actividades de industria doméstica, como el tejido».', answer: 'Selain itu, oleh desa dikembangkan pula usaha di bidang industri rumah, seperti pertenunan.', explanation: 'La respuesta reproduce el ejemplo documentado de Sneddon et al. (2010, §4.99) sobre el uso aditivo de pula.' }
                                    ]
                                }
                            ]
                        }
];
units.forEach((unit,index)=>{ unit.unitNumber=13+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2=root.GUARDI_CURRICULUM_BLOCKS.id.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2['13-15']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
