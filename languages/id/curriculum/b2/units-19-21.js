(function(root){
'use strict';
const units = [
{
                            id: 'b2_u19',
                            title: 'Unidad 19: relativas nominalizadas y cláusulas identificativas',
                            subtitle: 'yang sin antecedente expreso, función nominal y foco',
                            description: 'Interpreta relativas con yang cuando se omite el nombre antecedente; distingue su función como sujeto, objeto o predicado y reconoce las cláusulas identificativas.',
                            goal: 'Reconocer el antecedente omitido, conservar la voz que exige la función sintáctica y distinguir el foco identificativo y su negación.',
                            vocab: [],
                            lessons: [
                                {
                                    title: '1. El antecedente omitido',
                                    objective: 'Reconoce cuándo una relativa con yang puede funcionar como sintagma nominal sin repetir el nombre antecedente.',
                                    grammar: 'En B1 se estudió la relativa con un nombre expreso. En esta unidad, cuando el nombre ya se entiende por el contexto, puede omitirse; la frase que comienza con yang pasa a funcionar como sintagma nominal. No se traduce como un pronombre fijo: la referencia se recupera del contexto.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { id: 'b2u19_l1_e1', type: 'mc', prompt: '¿Qué ocurre cuando el nombre antecedente de una relativa puede recuperarse del contexto?', options: ['Se omite y la frase con yang funciona como sintagma nominal.', 'Se repite obligatoriamente después de yang.', 'Se sustituye por un pronombre personal dentro de la relativa.'], answer: 0, explanation: 'La relativa nominalizada ocupa el lugar del nombre que se omite.' },
                                        { id: 'b2u19_l1_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Ese es mi amigo».', answer: 'Yang itu teman saya.', answerLanguage: 'id', direction: 'es→id', explanation: 'La frase con yang funciona como sintagma nominal; el referente se recupera del contexto.' },
                                        { id: 'b2u19_l1_e3', type: 'listen', audioText: 'Yang itu teman saya.', prompt: 'Escucha y escribe la relativa nominalizada.', answer: 'Yang itu teman saya.', explanation: 'El nombre antecedente se recupera del contexto; la frase completa funciona como sintagma nominal.' }
                                    ]
                                },
                                {
                                    title: '2. Función de sujeto, objeto o predicado',
                                    objective: 'Identifica la función que desempeña la relativa nominalizada dentro de la cláusula principal.',
                                    grammar: 'La relativa nominalizada puede ocupar la función de sujeto, objeto o predicado de una cláusula mayor. Su función se reconoce por la relación con el verbo y con el resto de la oración; no se añade un pronombre para repetir el nombre omitido.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { id: 'b2u19_l2_e1', type: 'listen', audioText: 'Andi memilih yang besar.', prompt: 'Escucha y escribe la relativa nominalizada que funciona como objeto.', answer: 'Andi memilih yang besar.', explanation: 'La frase con yang ocupa la función de objeto del verbo principal.' },
                                        { id: 'b2u19_l2_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Andi eligió el grande».', answer: 'Andi memilih yang besar.', answerLanguage: 'id', direction: 'es→id', explanation: 'La relativa nominalizada aparece como objeto del verbo principal memilih.' },
                                        { id: 'b2u19_l2_e3', type: 'write', prompt: 'Explica en español cómo puede funcionar una relativa nominalizada después del verbo principal.', answerLanguage: 'es', hint: 'Piensa en la posición de objeto.', modelAnswer: 'La relativa nominalizada puede ocupar la función de objeto del verbo principal.' }
                                    ]
                                },
                                {
                                    title: '3. Voz verbal cuando el antecedente es paciente',
                                    objective: 'Conserva la voz pasiva si el nombre omitido representa al paciente del verbo de la relativa.',
                                    grammar: 'Si el nombre omitido sería paciente del verbo de la relativa, la forma verbal se mantiene en pasiva aunque el nombre ya no aparezca. La omisión del antecedente no elimina la relación sintáctica ni autoriza a cambiar la voz por influencia del español.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { id: 'b2u19_l3_e1', type: 'listen', audioText: 'Yang dibangun Pak Dani tidak begitu besar.', prompt: 'Escucha y escribe la relativa nominalizada en voz pasiva.', answer: 'Yang dibangun Pak Dani tidak begitu besar.', explanation: 'El antecedente omitido es paciente de dibangun, por eso se conserva la voz pasiva.' },
                                        { id: 'b2u19_l3_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Lo que construyó Pak Dani no es muy grande».', answer: 'Yang dibangun Pak Dani tidak begitu besar.', answerLanguage: 'id', direction: 'es→id', explanation: 'El antecedente omitido es paciente de dibangun, por eso se conserva la voz pasiva.' },
                                        { id: 'b2u19_l3_e3', type: 'fill', prompt: 'Cuando el antecedente omitido sería paciente, el verbo de la relativa debe estar en voz ___.', answer: 'pasiva', explanation: 'La elipsis del antecedente no cambia la voz exigida por su función.' }
                                    ]
                                },
                                {
                                    title: '4. Cláusulas identificativas y foco',
                                    objective: 'Distingue una cláusula identificativa por el predicado destacado antes de la relativa nominalizada.',
                                    grammar: 'En una cláusula identificativa, el predicado que se desea destacar aparece antes de la relativa nominalizada, que funciona como sujeto. El contenido de la relativa suele darse por conocido o recuperable en el contexto. La partícula -lah puede reforzar el foco del predicado, pero no es obligatoria y ya fue estudiada en B2 U14.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { id: 'b2u19_l4_e1', type: 'listen', audioText: 'Hadi yang berangkat tadi.', prompt: 'Escucha y escribe la cláusula identificativa.', answer: 'Hadi yang berangkat tadi.', explanation: 'La cláusula identificativa destaca Hadi y presenta la relativa nominalizada como sujeto.' },
                                        { id: 'b2u19_l4_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Hadi fue quien se marchó hace un momento».', answer: 'Hadi yang berangkat tadi.', answerLanguage: 'id', direction: 'es→id', explanation: 'La cláusula identificativa destaca Hadi y presenta la relativa nominalizada como sujeto.' },
                                        { id: 'b2u19_l4_e3', type: 'write', prompt: 'Explica en español qué se destaca en una cláusula identificativa y qué función cumple la relativa nominalizada.', answerLanguage: 'es', hint: 'Describe el orden predicado–sujeto.', modelAnswer: 'La cláusula identificativa destaca el predicado y presenta la relativa nominalizada como sujeto.' }
                                    ]
                                },
                                {
                                    title: '5. Negación y contraste integrado',
                                    objective: 'Distingue la negación del predicado nominal de la negación interna del predicado verbal de la relativa.',
                                    grammar: 'La negación del predicado nominal de una cláusula identificativa usa bukan. Si se niega el predicado verbal dentro de la relativa, se usa tidak según la regla usual. La posición de la negación determina qué parte de la estructura queda negada; bukan y tidak no son intercambiables en estos dos contextos.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { id: 'b2u19_l5_e1', type: 'mc', prompt: '¿Qué negador corresponde al predicado nominal de una cláusula identificativa?', options: ['bukan', 'tidak', 'belum'], answer: 0, explanation: 'Bukan niega el predicado nominal; tidak niega el predicado verbal.' },
                                        { id: 'b2u19_l5_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «No soy yo quien siempre llega tarde».', answer: 'Bukan saya yang selalu terlambat.', answerLanguage: 'id', direction: 'es→id', explanation: 'Bukan niega el predicado nominal saya; la relativa nominalizada funciona como sujeto.' },
                                        { id: 'b2u19_l5_e3', type: 'write', prompt: 'Explica en español la diferencia entre bukan y tidak en las dos posiciones de negación estudiadas.', answerLanguage: 'es', hint: 'Distingue el predicado nominal de la relativa verbal.', modelAnswer: 'Bukan niega el predicado nominal; tidak niega el predicado verbal dentro de la relativa.' },
                                        { id: 'b2u19_l5_e4', type: 'listen', audioText: 'Bukan saya yang selalu terlambat.', prompt: 'Escucha y escribe la cláusula identificativa negativa.', answer: 'Bukan saya yang selalu terlambat.', explanation: 'Bukan niega el predicado nominal saya; la relativa nominalizada funciona como sujeto.' }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b2_u20',
                            title: 'Unidad 20: coordinación correlativa — baik ... maupun',
                            subtitle: 'inclusión paralela, negación y listas de más de dos elementos',
                            description: 'Usa baik ... maupun para incluir dos o más elementos paralelos y reconoce su lectura negativa cuando el predicado contiene negación.',
                            goal: 'Mantener la misma función sintáctica en los miembros coordinados, ubicar ambos marcadores y distinguir inclusión conjunta de lectura ni...ni.',
                            vocab: [],
                            lessons: [
                                {
                                    title: '1. Incluir dos miembros: baik ... maupun',
                                    objective: 'Identifica los dos elementos coordinados y la función de cada marcador.',
                                    grammar: 'La construcción correlativa baik ... maupun destaca que una afirmación se aplica a dos elementos. Baik aparece antes del primer miembro y maupun antes del segundo. No se traduce baik como el adjetivo «bueno»: la pareja completa funciona como una estructura de coordinación. Ejemplo documentado: Baik Ana maupun Ira tinggal di Jakarta.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { id: 'b2u20_l1_e1', type: 'mc', prompt: 'En «Baik Ana maupun Ira tinggal di Jakarta», ¿qué elementos se coordinan?', options: ['Ana e Ira, ambos sujetos de tinggal', 'Ira y Jakarta, dos lugares', 'Ana y tinggal, dos verbos'], answer: 0, explanation: 'Baik precede al primer sujeto y maupun al segundo; ambos realizan la misma función sintáctica.' },
                                        { id: 'b2u20_l1_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Tanto Ana como Ira viven en Yakarta».', answer: 'Baik Ana maupun Ira tinggal di Jakarta.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.82.' },
                                        { id: 'b2u20_l1_e3', type: 'write', prompt: 'Explica en español qué función cumplen baik y maupun en la oración del ejemplo.', answerLanguage: 'es', hint: 'Indica dónde aparece cada marcador y qué relación establece.', modelAnswer: 'Baik introduce el primer miembro y maupun el segundo; juntos presentan los dos elementos como incluidos en la misma afirmación.' }
                                    ]
                                },
                                {
                                    title: '2. Coordinar frases con la misma función',
                                    objective: 'Reconoce que los dos miembros pueden ser frases preposicionales y no solamente sujetos.',
                                    grammar: 'Los miembros de baik ... maupun deben mantener una relación paralela. En «Baik di kota maupun di desa sepak bola digemari orang», los dos miembros son frases preposicionales con di: di kota y di desa. La estructura no exige que los elementos coordinados sean nombres de personas; pueden ser frases que ocupan la misma función.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { id: 'b2u20_l2_e1', type: 'mc', prompt: 'En «Baik di kota maupun di desa sepak bola digemari orang», ¿qué se coordina?', options: ['Dos frases preposicionales: di kota y di desa', 'Un sujeto y un verbo', 'Dos cláusulas con sujetos distintos'], answer: 0, explanation: 'Los dos miembros comienzan con di y expresan lugares en paralelo.' },
                                        { id: 'b2u20_l2_e2', type: 'order', prompt: 'Ordena la oración documentada: «El fútbol gusta tanto en la ciudad como en el pueblo».', words: ['Baik', 'di', 'kota', 'maupun', 'di', 'desa', 'sepak', 'bola', 'digemari', 'orang.'], correctOrder: ['Baik', 'di', 'kota', 'maupun', 'di', 'desa', 'sepak', 'bola', 'digemari', 'orang.'], explanation: 'Baik y maupun enmarcan dos frases preposicionales paralelas.' },
                                        { id: 'b2u20_l2_e3', type: 'translate_es_id', prompt: 'Traduce al indonesio: «El fútbol es apreciado tanto en la ciudad como en el pueblo».', answer: 'Baik di kota maupun di desa sepak bola digemari orang.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.82.' }
                                    ]
                                },
                                {
                                    title: '3. Lectura negativa: ni ... ni ...',
                                    objective: 'Interpreta el efecto de la negación del predicado sobre la pareja correlativa.',
                                    grammar: 'Cuando el predicado que acompaña a baik ... maupun está negado, la construcción puede expresar «ni ... ni ...». En «Baik kepandaian maupun kecantikan tidak berguna untuk mencapai kebahagiaan», tidak niega el predicado berguna: ninguno de los dos elementos resulta útil. No se debe interpretar automáticamente como «no ambos».',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { id: 'b2u20_l3_e1', type: 'mc', prompt: '¿Qué significa la oración «Baik kepandaian maupun kecantikan tidak berguna untuk mencapai kebahagiaan»?', options: ['Ni la inteligencia ni la belleza sirven para alcanzar la felicidad.', 'Solo la inteligencia sirve para alcanzar la felicidad.', 'La inteligencia y la belleza son igualmente útiles.'], answer: 0, explanation: 'La negación del predicado produce la lectura «ni ... ni ...» descrita en la fuente.' },
                                        { id: 'b2u20_l3_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Ni la inteligencia ni la belleza sirven para alcanzar la felicidad».', answer: 'Baik kepandaian maupun kecantikan tidak berguna untuk mencapai kebahagiaan.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.82.' },
                                        { id: 'b2u20_l3_e3', type: 'write', prompt: 'Explica en español por qué la oración anterior se interpreta como «ni ... ni ...».', answerLanguage: 'es', hint: 'Observa la posición de tidak y el predicado que niega.', modelAnswer: 'Tidak niega el predicado berguna; por eso la construcción niega la utilidad de ambos miembros coordinados.' }
                                    ]
                                },
                                {
                                    title: '4. Cuando baik se omite',
                                    objective: 'Reconoce que baik puede omitirse en algunos usos y que maupun puede introducir el segundo miembro.',
                                    grammar: 'La fuente documenta casos en que baik no aparece y se conserva maupun antes del segundo miembro: «Mereka berjuang untuk bangsa maupun untuk keluarga». Esta variante no significa que baik y maupun sean siempre intercambiables ni autoriza a omitir baik en cualquier contexto; se aprende como una posibilidad documentada.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { id: 'b2u20_l4_e1', type: 'mc', prompt: '¿Qué muestra «Mereka berjuang untuk bangsa maupun untuk keluarga»?', options: ['Un ejemplo en el que baik se omite y maupun se conserva', 'Que maupun debe aparecer al inicio', 'Que baik y maupun significan «bueno»'], answer: 0, explanation: 'Sneddon et al. documentan esta variante sin baik antes del primer miembro.' },
                                        { id: 'b2u20_l4_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Luchan tanto por la nación como por la familia».', answer: 'Mereka berjuang untuk bangsa maupun untuk keluarga.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.82; baik está omitido.' },
                                        { id: 'b2u20_l4_e3', type: 'order', prompt: 'Ordena la oración documentada.', words: ['Mereka', 'berjuang', 'untuk', 'bangsa', 'maupun', 'untuk', 'keluarga.'], correctOrder: ['Mereka', 'berjuang', 'untuk', 'bangsa', 'maupun', 'untuk', 'keluarga.'], explanation: 'Maupun introduce el segundo miembro paralelo: untuk keluarga.' }
                                    ]
                                },
                                {
                                    title: '5. Coordinar más de dos elementos',
                                    objective: 'Ubica baik antes del primer miembro y maupun antes del último cuando hay una lista de tres o más elementos.',
                                    grammar: 'Cuando se coordinan más de dos elementos, baik se coloca antes del primero y maupun antes del último; los miembros intermedios quedan dentro de la misma coordinación. Ejemplo documentado: «Baik orang Cina, orang Jepang, orang India maupun orang Portugis berdagang di Jakarta». La pareja no exige que solo existan dos elementos.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { id: 'b2u20_l5_e1', type: 'mc', prompt: 'En la lista «Baik orang Cina, orang Jepang, orang India maupun orang Portugis ...», ¿dónde aparecen los marcadores?', options: ['Baik antes del primer miembro y maupun antes del último', 'Baik y maupun juntos antes del primer miembro', 'Maupun después de cada miembro'], answer: 0, explanation: 'La fuente indica que en listas de más de dos elementos baik precede al primero y maupun al último.' },
                                        { id: 'b2u20_l5_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Tanto los chinos, los japoneses y los indios como los portugueses comerciaban en Yakarta».', answer: 'Baik orang Cina, orang Jepang, orang India maupun orang Portugis berdagang di Jakarta.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.82.' },
                                        { id: 'b2u20_l5_e3', type: 'order', prompt: 'Ordena la oración documentada completa.', words: ['Baik', 'orang', 'Cina,', 'orang', 'Jepang,', 'orang', 'India', 'maupun', 'orang', 'Portugis', 'berdagang', 'di', 'Jakarta.'], correctOrder: ['Baik', 'orang', 'Cina,', 'orang', 'Jepang,', 'orang', 'India', 'maupun', 'orang', 'Portugis', 'berdagang', 'di', 'Jakarta.'], explanation: 'Los miembros intermedios aparecen entre el primer miembro y el último.' },
                                        { id: 'b2u20_l5_e4', type: 'write', prompt: 'Escribe una oración en indonesio con baik ... maupun que coordine dos elementos paralelos que ya conozcas.', answerLanguage: 'id', hint: 'Coloca baik antes del primer elemento y maupun antes del segundo. Comprueba que ambos cumplen la misma función.', modelAnswer: 'Baik Ana maupun Ira tinggal di Jakarta.', explanation: 'La respuesta modelo es un ejemplo documentado; tu producción puede usar otros elementos ya estudiados si conserva el paralelismo.' }
                                    ]
                                }
                            ]
                        },
{
                                id: 'b2_u21',
                                title: 'Unidad 21: corrección contrastiva — bukan ... melainkan/tetapi',
                                subtitle: 'alcance de bukan, bukannya y la alternativa que corrige',
                                description: 'Distingue la negación de una proposición o identidad de la negación verbal con tidak, y usa melainkan/tetapi para presentar la corrección.',
                                goal: 'Interpretar la alternativa rechazada, el alcance de bukan/bukannya y la función correctiva de melainkan/tetapi sin confundirlo con la negación básica de A1.',
                                vocab: [
                                    { id: 'b2u21_melainkan', idn: 'melainkan', esp: 'sino; sino más bien; introduce la alternativa que corrige lo negado', ex: 'Bukan dia bodoh, melainkan dia malas.', exEsp: 'No es que sea tonto, sino que es perezoso.', source: 'Sneddon et al. (2010), §4.84.', category: 'conjunction', tags: ['contrastive-correction', 'formal-register'] }
                                ],
                                lessons: [
                                    {
                                        title: '1. Bukan ... melainkan: corregir una proposición',
                                        objective: 'Reconoce que bukan puede rechazar una proposición completa y que melainkan presenta la alternativa correcta.',
                                        grammar: 'Cuando bukan aparece al inicio, puede negar la primera proposición completa. La cláusula con melainkan no añade simplemente otra idea: corrige la alternativa rechazada. En «Bukan dia bodoh, melainkan dia malas», no se afirma que sea tonto; se corrige esa interpretación con «es perezoso». Melainkan equivale aquí a «sino (más bien)».',
                                        vocabIds: ['b2u21_melainkan'],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u21_l1_e1', type: 'mc', prompt: 'En «Bukan dia bodoh, melainkan dia malas», ¿qué función cumple la segunda cláusula?', options: ['Corrige la proposición rechazada por bukan', 'Añade una segunda característica sin corregir nada', 'Niega que la persona exista'], answer: 0, explanation: 'Melainkan introduce la alternativa que reemplaza la proposición negada.' },
                                            { id: 'b2u21_l1_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «No es que sea tonto, sino que es perezoso».', answer: 'Bukan dia bodoh, melainkan dia malas.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.84.' },
                                            { id: 'b2u21_l1_e3', type: 'write', prompt: 'Explica en español por qué melainkan no significa simplemente «y» en el ejemplo.', answerLanguage: 'es', hint: 'Compara la primera proposición negada con la alternativa posterior.', modelAnswer: 'Melainkan introduce una corrección: rechaza que sea tonto y presenta que es perezoso como la alternativa correcta.' }
                                        ]
                                    },
                                    {
                                        title: '2. Bukannya ... tetapi: negación dentro de otra negación',
                                        objective: 'Distingue el alcance de bukannya y el de tidak cuando aparecen en la misma cláusula.',
                                        grammar: 'En «Bukannya saya tidak mau membeli rumah, tetapi uang saya tidak cukup», bukannya introduce una interpretación que se rechaza («no es que yo no quiera comprar una casa»). El tidak interior niega mau, mientras que la segunda cláusula con tetapi aporta la razón real: el dinero no es suficiente. No conviertas automáticamente la doble negación en una afirmación simple.',
                                        vocabIds: [],
                                        reviewVocabIds: ['b2u21_melainkan'],
                                        exercises: [
                                            { id: 'b2u21_l2_e1', type: 'mc', prompt: 'En «Bukannya saya tidak mau membeli rumah, tetapi uang saya tidak cukup», ¿qué niega tidak en la primera cláusula?', options: ['La voluntad de comprar una casa', 'La existencia del dinero', 'La segunda cláusula completa'], answer: 0, explanation: 'Tidak niega mau; bukannya rechaza la interpretación completa de que no quiera comprar.' },
                                            { id: 'b2u21_l2_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «No es que no quiera comprar una casa, pero no tengo suficiente dinero».', answer: 'Bukannya saya tidak mau membeli rumah, tetapi uang saya tidak cukup.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.84.' },
                                            { id: 'b2u21_l2_e3', type: 'order', prompt: 'Ordena la oración documentada.', words: ['Bukannya', 'saya', 'tidak', 'mau', 'membeli', 'rumah,', 'tetapi', 'uang', 'saya', 'tidak', 'cukup.'], correctOrder: ['Bukannya', 'saya', 'tidak', 'mau', 'membeli', 'rumah,', 'tetapi', 'uang', 'saya', 'tidak', 'cukup.'], explanation: 'Bukannya rechaza la primera interpretación; tetapi introduce la explicación correctiva.' }
                                        ]
                                    },
                                    {
                                        title: '3. Un mismo sujeto, dos predicados',
                                        objective: 'Identifica la corrección cuando el sujeto compartido se expresa una sola vez.',
                                        grammar: 'La fuente también documenta bukannya después del sujeto cuando este se comparte entre las dos alternativas: «Ia bukannya memerankan si Doel, melainkan menjadi sutradara». Ia es el sujeto de ambos predicados; bukannya rechaza la primera actividad y melainkan introduce la que sí corresponde. Memerankan significa «interpretar un papel» y sutradara, «director».',
                                        vocabIds: [],
                                        reviewVocabIds: ['b2u21_melainkan'],
                                        exercises: [
                                            { id: 'b2u21_l3_e1', type: 'mc', prompt: 'En «Ia bukannya memerankan si Doel, melainkan menjadi sutradara», ¿quién realiza las dos acciones contrastadas?', options: ['El mismo sujeto, ia', 'Dos personas diferentes', 'El personaje Si Doel y el director'], answer: 0, explanation: 'El sujeto ia se comparte; lo que cambia es el predicado: memerankan frente a menjadi sutradara.' },
                                            { id: 'b2u21_l3_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «No interpreta a Si Doel, sino que es director».', answer: 'Ia bukannya memerankan si Doel, melainkan menjadi sutradara.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.84.' },
                                            { id: 'b2u21_l3_e3', type: 'write', prompt: 'Explica en español qué se mantiene y qué cambia entre las dos partes de la oración.', answerLanguage: 'es', hint: 'Observa el sujeto ia y los dos predicados.', modelAnswer: 'El sujeto ia se mantiene para las dos partes; se rechaza memerankan si Doel y se corrige con menjadi sutradara.' }
                                        ]
                                    },
                                    {
                                        title: '4. Bukan tidak ... y la alternativa implícita',
                                        objective: 'Interpreta una negación enfática y reconoce cuándo la corrección puede quedar implícita.',
                                        grammar: '«Saya bukan tidak percaya kepadamu» contiene bukan y tidak: no significa «no confío en ti», sino «no es que no confíe en ti». En algunos contextos, la alternativa que se corrige queda implícita. La fuente también ofrece «Dia bukan bodoh, melainkan malas saja»: bukan rechaza la etiqueta bodoh y la alternativa es malas saja.',
                                        vocabIds: [],
                                        reviewVocabIds: ['b2u21_melainkan'],
                                        exercises: [
                                            { id: 'b2u21_l4_e1', type: 'mc', prompt: '¿Qué expresa «Saya bukan tidak percaya kepadamu»?', options: ['No es que no confíe en ti', 'No confío en ti en absoluto', 'No te conozco'], answer: 0, explanation: 'Bukan rechaza la proposición negativa tidak percaya; no equivale a una negación simple.' },
                                            { id: 'b2u21_l4_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «No es que no confíe en ti».', answer: 'Saya bukan tidak percaya kepadamu.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.84.' },
                                            { id: 'b2u21_l4_e3', type: 'translate_es_id', prompt: 'Traduce al indonesio: «No es tonto, sino simplemente perezoso».', answer: 'Dia bukan bodoh, melainkan malas saja.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.84.' }
                                        ]
                                    },
                                    {
                                        title: '5. Tidak ... melainkan: corregir una acción o destino',
                                        objective: 'Distingue la negación verbal con tidak de la corrección contrastiva con melainkan.',
                                        grammar: 'Cuando no se enfatiza la negación de identidad o de una proposición completa, puede aparecer tidak en el predicado verbal: «Kami tidak pergi ke Solo, melainkan ke Yogya». Tidak niega pergi; melainkan corrige el destino rechazado (Solo) por el destino correcto (Yogya). No se debe sustituir bukan y tidak mecánicamente: observa qué elemento se niega.',
                                        vocabIds: [],
                                        reviewVocabIds: ['b2u21_melainkan'],
                                        exercises: [
                                            { id: 'b2u21_l5_e1', type: 'mc', prompt: 'En «Kami tidak pergi ke Solo, melainkan ke Yogya», ¿qué corrige melainkan?', options: ['El destino: Solo se reemplaza por Yogya', 'El sujeto kami', 'La negación tidak'], answer: 0, explanation: 'Tidak niega el verbo pergi; melainkan introduce el destino alternativo.' },
                                            { id: 'b2u21_l5_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «No vamos a Solo, sino a Yogyakarta».', answer: 'Kami tidak pergi ke Solo, melainkan ke Yogya.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.84; Yogya es la forma usada en el ejemplo.' },
                                            { id: 'b2u21_l5_e3', type: 'order', prompt: 'Ordena la oración documentada.', words: ['Kami', 'tidak', 'pergi', 'ke', 'Solo,', 'melainkan', 'ke', 'Yogya.'], correctOrder: ['Kami', 'tidak', 'pergi', 'ke', 'Solo,', 'melainkan', 'ke', 'Yogya.'], explanation: 'Tidak niega pergi; melainkan introduce el destino que reemplaza a Solo.' },
                                            { id: 'b2u21_l5_e4', type: 'write', prompt: 'Escribe en indonesio una oración que use bukan ... melainkan para corregir una afirmación.', answerLanguage: 'id', hint: 'Puedes reutilizar el patrón documentado de la unidad.', modelAnswer: 'Bukan dia bodoh, melainkan dia malas.' }
                                        ]
                                    }
                                ]
                            }
];
units.forEach((unit,index)=>{ unit.unitNumber=19+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2=root.GUARDI_CURRICULUM_BLOCKS.id.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2['19-21']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
