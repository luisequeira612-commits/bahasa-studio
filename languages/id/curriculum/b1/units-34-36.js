(function(root){
'use strict';
const units = [
{
                            id: 'b1_u34',
                            title: 'Unidad 34: opciones, riesgos y consecuencias',
                            desc: 'Compara alternativas, considera riesgos y evalúa las consecuencias antes de decidir.',
                            grammar: 'Pilihan significa opción o elección. Mempertimbangkan expresa considerar algo antes de decidir. Risiko es riesgo y akibat, consecuencia o resultado. Mengevaluasi significa evaluar o valorar. Estas formas ayudan a comparar alternativas y tomar decisiones razonadas.',
                            vocab: [
                                { id: 'b1v125', idn: 'Pilihan', esp: 'Opción; elección', ex: 'Kita punya dua pilihan.', exEsp: 'Tenemos dos opciones.' },
                                { id: 'b1v126', idn: 'Mempertimbangkan', esp: 'Considerar; tener en cuenta', ex: 'Saya mempertimbangkan semua pilihan.', exEsp: 'Considero todas las opciones.' },
                                { id: 'b1v127', idn: 'Risiko', esp: 'Riesgo', ex: 'Setiap pilihan memiliki risiko.', exEsp: 'Cada opción tiene un riesgo.' },
                                { id: 'b1v128', idn: 'Akibat', esp: 'Consecuencia; resultado', ex: 'Kita harus memahami akibatnya.', exEsp: 'Debemos comprender sus consecuencias.' },
                                { id: 'b1v129', idn: 'Mengevaluasi', esp: 'Evaluar; valorar', ex: 'Kami mengevaluasi hasilnya bersama.', exEsp: 'Evaluamos el resultado juntos.' }
                            ],
                            lessons: [
                                {
                                    title: 'Pilihan y mempertimbangkan',
                                    objective: 'Presenta alternativas y explica qué factores consideras antes de elegir.',
                                    grammar: 'Pilihan nombra una opción disponible o el acto de elegir según el contexto. Mempertimbangkan significa tener algo en cuenta antes de tomar una decisión.',
                                    reviewVocabIds: ['b1v115', 'b1v116', 'b1v120', 'b1v123', 'b1v114'],
                                    vocabIds: ['b1v125', 'b1v126'],
                                    exercises: [
                                        { vocabId: 'b1v125', type: 'mc', prompt: '¿Qué palabra significa «opción» o «elección»?', options: ['Pilihan', 'Risiko', 'Akibat'], answer: 0, explanation: 'Pilihan significa opción o elección.' },
                                        { vocabId: 'b1v126', type: 'translate_es_id', prompt: 'Traduce: «Considero todas las opciones».', answer: 'Saya mempertimbangkan semua pilihan.', explanation: 'Mempertimbangkan expresa considerar o tener en cuenta.' },
                                        { vocabId: 'b1v125', type: 'order', prompt: 'Ordena: «Tenemos dos opciones».', words: ['pilihan.', 'dua', 'Kita', 'punya'], correctOrder: ['Kita', 'punya', 'dua', 'pilihan.'], explanation: 'La frase presenta el número de opciones disponibles.' },
                                        { vocabId: 'b1v126', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Saya mempertimbangkan semua pilihan sebelum memutuskan.', explanation: 'La oración indica que se consideran las opciones antes de decidir.' },
                                        { vocabId: 'b1v126', type: 'write', prompt: 'Compara dos opciones para alcanzar una meta y explica qué factores tienes en cuenta.', hint: 'Usa pilihan y mempertimbangkan.', modelAnswer: 'Kita punya dua pilihan. Saya mempertimbangkan waktu dan biaya sebelum memutuskan.', explanation: 'La producción presenta alternativas y los factores considerados.' }
                                    ]
                                },
                                {
                                    title: 'Risiko y akibat',
                                    objective: 'Explica los riesgos de una alternativa y sus posibles consecuencias.',
                                    grammar: 'Risiko se refiere a la posibilidad de un resultado negativo o incierto. Akibat nombra lo que ocurre como resultado de una acción o situación. Se pueden considerar los riesgos antes de conocer las consecuencias.',
                                    reviewVocabIds: ['b1v125', 'b1v126', 'b1v120', 'b1v121', 'b1v122'],
                                    vocabIds: ['b1v127', 'b1v128'],
                                    exercises: [
                                        { vocabId: 'b1v127', type: 'mc', prompt: '¿Qué significa risiko?', options: ['Riesgo', 'Solución', 'Horario'], answer: 0, explanation: 'Risiko significa riesgo.' },
                                        { vocabId: 'b1v128', type: 'translate_es_id', prompt: 'Traduce: «Debemos comprender sus consecuencias».', answer: 'Kita harus memahami akibatnya.', explanation: 'Akibat significa consecuencia o resultado.' },
                                        { vocabId: 'b1v127', type: 'order', prompt: 'Ordena: «Cada opción tiene un riesgo».', words: ['risiko.', 'memiliki', 'pilihan', 'Setiap'], correctOrder: ['Setiap', 'pilihan', 'memiliki', 'risiko.'], explanation: 'Setiap pilihan es el sujeto general de la frase.' },
                                        { vocabId: 'b1v128', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kita harus memahami akibat dari keputusan itu.', explanation: 'La frase relaciona las consecuencias con una decisión.' },
                                        { vocabId: 'b1v128', type: 'write', prompt: 'Describe una decisión y explica un riesgo y una consecuencia posible.', hint: 'Integra risiko y akibat.', modelAnswer: 'Pilihan itu memiliki risiko. Kita harus memahami akibat dari keputusan tersebut.', explanation: 'La producción distingue el riesgo de la consecuencia de una decisión.' }
                                    ]
                                },
                                {
                                    title: 'Mengevaluasi antes de decidir',
                                    objective: 'Valora los resultados y explica por qué una alternativa es más conveniente.',
                                    grammar: 'Mengevaluasi expresa examinar o valorar algo para determinar su calidad, utilidad o resultado. Puede combinarse con hasil para hablar de evaluar resultados y con sebelum memutuskan para indicar el orden de la decisión.',
                                    reviewVocabIds: ['b1v125', 'b1v126', 'b1v127', 'b1v128', 'b1v115', 'b1v123'],
                                    vocabIds: ['b1v129'],
                                    exercises: [
                                        { vocabId: 'b1v129', type: 'mc', prompt: '¿Qué significa mengevaluasi?', options: ['Evaluar o valorar', 'Posponer', 'Preparar'], answer: 0, explanation: 'Mengevaluasi significa evaluar o valorar.' },
                                        { vocabId: 'b1v129', type: 'translate_es_id', prompt: 'Traduce: «Evaluamos el resultado juntos».', answer: 'Kami mengevaluasi hasilnya bersama.', explanation: 'Mengevaluasi expresa la acción de valorar un resultado.' },
                                        { vocabId: 'b1v129', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kami mengevaluasi hasilnya sebelum mengambil keputusan.', explanation: 'La frase sitúa la evaluación antes de tomar una decisión.' },
                                        { vocabId: 'b1v129', type: 'write', prompt: 'Escribe cuatro frases: presenta dos opciones, compara sus riesgos, explica una consecuencia y di cómo evaluarás el resultado.', hint: 'Integra pilihan, risiko, akibat y mengevaluasi.', modelAnswer: 'Kita punya dua pilihan. Setiap pilihan memiliki risiko. Kita harus memahami akibat dari keputusan itu. Kami mengevaluasi hasilnya sebelum memutuskan.', explanation: 'La producción integra alternativas, riesgos, consecuencias y evaluación.' }
                                    ]
                                },
                                {
                                    title: 'Comparar alternativas con criterios claros',
                                    objective: 'Compara dos opciones y explica qué factores debes considerar antes de elegir.',
                                    grammar: 'Pilihan presenta las alternativas disponibles. Mempertimbangkan introduce los factores que se tienen en cuenta, como tiempo, coste o dificultad. La comparación ayuda a explicar por qué una opción resulta más adecuada.',
                                    reviewVocabIds: ['b1v125', 'b1v126', 'b1v127', 'b1v128'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v126', type: 'mc', prompt: '¿Qué haces cuando mempertimbangkan dos opciones?', options: ['Tienes en cuenta sus factores antes de elegir', 'Confirmas que ya se hizo una tarea', 'Rechazas todas las propuestas'], answer: 0, explanation: 'Mempertimbangkan significa considerar o tener en cuenta.' },
                                        { vocabId: 'b1v125', type: 'translate_es_id', prompt: 'Traduce: «Consideramos las opciones y evaluamos el riesgo».', answer: 'Kami mempertimbangkan pilihan dan mengevaluasi risiko.', explanation: 'Pilihan significa opción; mempertimbangkan expresa considerar.' },
                                        { vocabId: 'b1v127', type: 'order', prompt: 'Ordena: «Debemos considerar el riesgo de cada opción».', words: ['risiko', 'mempertimbangkan', 'pilihan.', 'harus', 'Kita', 'setiap'], correctOrder: ['Kita', 'harus', 'mempertimbangkan', 'risiko', 'setiap', 'pilihan.'], explanation: 'La frase identifica el riesgo como factor que se considera.' },
                                        { vocabId: 'b1v126', type: 'write', prompt: 'Compara dos opciones para resolver una situación y explica qué factores considerarías.', hint: 'Incluye pilihan y mempertimbangkan.', modelAnswer: 'Kita punya dua pilihan. Saya mempertimbangkan waktu dan biaya. Pilihan pertama lebih cepat, tetapi pilihan kedua lebih murah.', explanation: 'La respuesta compara alternativas mediante dos criterios concretos.' }
                                    ]
                                },
                                {
                                    title: 'Justificar una decisión y evaluar sus consecuencias',
                                    objective: 'Explica por qué eliges una alternativa y cómo valorarás el resultado.',
                                    grammar: 'Risiko describe una posibilidad incierta o negativa; akibat señala el resultado de una decisión. Mengevaluasi permite valorar después si la opción elegida funcionó como se esperaba.',
                                    reviewVocabIds: ['b1v125', 'b1v126', 'b1v127', 'b1v128', 'b1v129'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v128', type: 'mc', prompt: '¿Qué palabra se refiere al resultado de una acción o decisión?', options: ['Akibat', 'Pilihan', 'Hambatan'], answer: 0, explanation: 'Akibat significa consecuencia o resultado.' },
                                        { vocabId: 'b1v129', type: 'translate_es_id', prompt: 'Traduce: «Evaluamos el resultado juntos».', answer: 'Kami mengevaluasi hasilnya bersama.', explanation: 'Mengevaluasi expresa valorar o examinar un resultado.' },
                                        { vocabId: 'b1v127', type: 'order', prompt: 'Ordena: «Cada opción tiene un riesgo y una consecuencia».', words: ['akibat.', 'risiko', 'memiliki', 'pilihan', 'Setiap', 'dan'], correctOrder: ['Setiap', 'pilihan', 'memiliki', 'risiko', 'dan', 'akibat.'], explanation: 'La oración distingue dos aspectos que se deben valorar.' },
                                        { vocabId: 'b1v129', type: 'write', prompt: 'Describe una decisión, menciona un riesgo y una consecuencia posible y explica cómo evaluarás el resultado.', hint: 'Integra pilihan, risiko, akibat y mengevaluasi.', modelAnswer: 'Kami memilih satu pilihan setelah mempertimbangkan risikonya. Kami memahami akibat keputusan itu. Setelah selesai, kami akan mengevaluasi hasilnya.', explanation: 'La producción sigue el proceso de considerar, decidir y evaluar.' }
                                    ]
                                }

                            ]
                        },
{
                            id: 'b1_u35',
                            title: 'Unidad 35: negociación y acuerdos',
                            desc: 'Expresa propuestas, acepta o rechaza opciones y busca acuerdos mediante compromisos.',
                            grammar: 'Kesepakatan significa acuerdo o consenso. Berunding expresa negociar o deliberar; menyetujui, aprobar o estar de acuerdo con algo; menolak, rechazar; kompromi, compromiso o concesión mutua. Estas formas permiten describir cómo las personas negocian y llegan a un acuerdo.',
                            vocab: [
                                { id: 'a2u36_kesepakatan', idn: 'kesepakatan', esp: 'Acuerdo', ex: 'Kesepakatan dibuat kemarin.', exEsp: 'El acuerdo se hizo ayer.' },
                                { id: 'b1v131', idn: 'Berunding', esp: 'Negociar; deliberar', ex: 'Mereka berunding tentang jadwal baru.', exEsp: 'Negocian sobre el nuevo horario.' },
                                { id: 'b1v132', idn: 'Menyetujui', esp: 'Aprobar; estar de acuerdo con', ex: 'Saya menyetujui usulan itu.', exEsp: 'Estoy de acuerdo con esa propuesta.' },
                                { id: 'b1v133', idn: 'Menolak', esp: 'Rechazar; negarse a', ex: 'Dia menolak tawaran tersebut.', exEsp: 'Él/Ella rechazó esa oferta.' },
                                { id: 'a2u36_kompromi', idn: 'kompromi', esp: 'Compromiso', ex: 'Mereka mencapai kompromi bersama.', exEsp: 'Ellos llegan a un compromiso.' }
                            ],
                            lessons: [
                                {
                                    title: 'Kesepakatan y berunding',
                                    objective: 'Describe una negociación y el acuerdo que las personas intentan alcanzar.',
                                    grammar: 'Kesepakatan nombra el resultado de llegar a un entendimiento. Berunding describe el proceso de negociar o deliberar para encontrar una solución aceptable.',
                                    reviewVocabIds: ['b1v125', 'b1v126', 'b1v123', 'b1v114'],
                                    vocabIds: ['a2u36_kesepakatan', 'b1v131'],
                                    exercises: [
                                        { vocabId: 'a2u36_kesepakatan', type: 'mc', prompt: '¿Qué significa kesepakatan?', options: ['Acuerdo o consenso', 'Obstáculo', 'Horario'], answer: 0, explanation: 'Kesepakatan significa acuerdo o consenso.' },
                                        { vocabId: 'b1v131', type: 'translate_es_id', prompt: 'Traduce: «Negocian sobre el nuevo horario».', answer: 'Mereka berunding tentang jadwal baru.', explanation: 'Berunding expresa negociar o deliberar.' },
                                        { vocabId: 'a2u36_kesepakatan', type: 'order', prompt: 'Ordena: «Queremos llegar a un acuerdo».', words: ['kesepakatan.', 'mencapai', 'ingin', 'Kami'], correctOrder: ['Kami', 'ingin', 'mencapai', 'kesepakatan.'], explanation: 'Ingin mencapai expresa el deseo de llegar a un acuerdo.' },
                                        { vocabId: 'b1v131', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Mereka berunding tentang jadwal baru.', explanation: 'La frase presenta el tema de una negociación.' },
                                        { vocabId: 'a2u36_kesepakatan', type: 'write', prompt: 'Describe una situación en la que dos personas necesitan llegar a un acuerdo y explica qué están negociando.', hint: 'Usa kesepakatan y berunding.', modelAnswer: 'Kami ingin mencapai kesepakatan. Kami berunding tentang jadwal baru.', explanation: 'La producción presenta el objetivo de la negociación y el tema tratado.' }
                                    ]
                                },
                                {
                                    title: 'Menyetujui y menolak propuestas',
                                    objective: 'Expresa si aceptas o rechazas una propuesta y explica tu postura.',
                                    grammar: 'Menyetujui expresa aprobar o estar de acuerdo con una propuesta. Menolak expresa rechazarla o negarse a aceptarla. Ambas formas suelen tomar como objeto la propuesta, oferta o invitación.',
                                    reviewVocabIds: ['a2u36_kesepakatan', 'b1v131', 'b1v125', 'b1v126'],
                                    vocabIds: ['b1v132', 'b1v133'],
                                    exercises: [
                                        { vocabId: 'b1v132', type: 'mc', prompt: 'En «Saya menyetujui usulan itu», ¿qué expresa menyetujui?', options: ['Aprobar o aceptar una propuesta', 'Rechazar una oferta', 'Posponer una decisión'], answer: 0, explanation: 'Menyetujui expresa aprobar o estar de acuerdo con algo.' },
                                        { vocabId: 'b1v133', type: 'translate_es_id', prompt: 'Traduce: «Él/Ella rechazó esa oferta».', answer: 'Dia menolak tawaran tersebut.', explanation: 'Menolak significa rechazar.' },
                                        { vocabId: 'b1v132', type: 'order', prompt: 'Ordena: «Estoy de acuerdo con esa propuesta».', words: ['itu.', 'usulan', 'Saya', 'menyetujui'], correctOrder: ['Saya', 'menyetujui', 'usulan', 'itu.'], explanation: 'Menyetujui toma usulan itu como aquello que se aprueba.' },
                                        { vocabId: 'b1v133', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Dia menolak tawaran tersebut karena terlalu mahal.', explanation: 'La frase expresa un rechazo y presenta su motivo.' },
                                        { vocabId: 'b1v133', type: 'write', prompt: 'Escribe dos frases: una para aceptar una propuesta y otra para rechazar una oferta, con una razón breve.', hint: 'Contrasta menyetujui y menolak.', modelAnswer: 'Saya menyetujui usulan itu karena sangat berguna. Dia menolak tawaran tersebut karena terlalu mahal.', explanation: 'La producción contrasta aceptación y rechazo con motivos.' }
                                    ]
                                },
                                {
                                    title: 'Kompromi y concesiones',
                                    objective: 'Explica cómo las partes pueden ceder en algunos puntos para llegar a un acuerdo.',
                                    grammar: 'Kompromi nombra una solución en la que cada parte acepta alguna concesión. Puede combinarse con mencari para expresar la búsqueda de un punto aceptable para todos.',
                                    reviewVocabIds: ['a2u36_kesepakatan', 'b1v131', 'b1v132', 'b1v133', 'b1v126'],
                                    vocabIds: ['a2u36_kompromi'],
                                    exercises: [
                                        { vocabId: 'a2u36_kompromi', type: 'mc', prompt: '¿Qué significa kompromi?', options: ['Compromiso o concesión mutua', 'Rechazo definitivo', 'Resultado inesperado'], answer: 0, explanation: 'Kompromi describe una concesión mutua para acercar posiciones.' },
                                        { vocabId: 'a2u36_kompromi', type: 'translate_es_id', prompt: 'Traduce: «Necesitamos buscar un compromiso».', answer: 'Kita perlu mencari kompromi.', explanation: 'Mencari kompromi expresa buscar una solución de concesión mutua.' },
                                        { vocabId: 'a2u36_kompromi', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kita perlu mencari kompromi agar semua pihak setuju.', explanation: 'La frase relaciona el compromiso con la aceptación de todas las partes.' },
                                        { vocabId: 'a2u36_kompromi', type: 'write', prompt: 'Resume una negociación en cuatro frases: presenta el tema, una propuesta, un rechazo o aceptación y el compromiso final.', hint: 'Integra berunding, menyetujui, menolak y kompromi.', modelAnswer: 'Kami berunding tentang jadwal baru. Saya menyetujui usulan pertama. Mereka menolak waktu tersebut. Akhirnya, kita mencari kompromi.', explanation: 'La producción recorre el proceso desde la negociación hasta una solución de compromiso.' }
                                    ]
                                },
                                {
                                    title: 'Presentar propuestas durante una negociación',
                                    objective: 'Expón una propuesta, escucha otra postura y explica si estás de acuerdo.',
                                    grammar: 'Berunding describe el proceso de negociar. Menyetujui expresa aceptar una propuesta y menolak expresa rechazarla. Puedes añadir una razón para que la postura quede clara.',
                                    reviewVocabIds: ['a2u36_kesepakatan', 'b1v131', 'b1v132', 'b1v133'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v131', type: 'mc', prompt: '¿Qué acción describe berunding?', options: ['Negociar o deliberar', 'Confirmar un horario', 'Corregir un error'], answer: 0, explanation: 'Berunding se refiere a negociar o deliberar.' },
                                        { vocabId: 'b1v132', type: 'translate_es_id', prompt: 'Traduce: «Negocian sobre el nuevo horario».', answer: 'Mereka berunding tentang jadwal baru.', explanation: 'Menyetujui expresa aceptar o aprobar una propuesta.' },
                                        { vocabId: 'b1v133', type: 'order', prompt: 'Ordena: «Rechazaron la oferta porque era demasiado cara».', words: ['terlalu', 'tawaran', 'itu', 'karena', 'mahal.', 'Mereka', 'menolak'], correctOrder: ['Mereka', 'menolak', 'tawaran', 'itu', 'karena', 'terlalu', 'mahal.'], explanation: 'Menolak introduce la oferta que se rechaza y karena explica el motivo.' },
                                        { vocabId: 'b1v131', type: 'write', prompt: 'Resume una negociación breve: presenta el tema, una propuesta y la respuesta de la otra parte.', hint: 'Usa berunding, menyetujui o menolak.', modelAnswer: 'Kami berunding tentang jadwal baru. Saya menyetujui usulan pertama. Mereka menolak usulan itu karena waktunya kurang sesuai.', explanation: 'La producción presenta el tema y dos posturas distintas.' }
                                    ]
                                },
                                {
                                    title: 'Construir un compromiso compartido',
                                    objective: 'Explica cómo las partes modifican sus propuestas para alcanzar un acuerdo.',
                                    grammar: 'Kesepakatan es el acuerdo alcanzado. Kompromi describe una solución en la que cada parte acepta alguna concesión. Berunding puede continuar hasta encontrar una opción aceptable.',
                                    reviewVocabIds: ['a2u36_kesepakatan', 'a2u36_kompromi', 'b1v131', 'b1v132', 'b1v133'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'a2u36_kompromi', type: 'mc', prompt: '¿Qué describe kompromi?', options: ['Una concesión mutua para acercar posiciones', 'Un rechazo sin explicación', 'Un obstáculo inesperado'], answer: 0, explanation: 'Kompromi es un compromiso o concesión mutua.' },
                                        { vocabId: 'a2u36_kesepakatan', type: 'translate_es_id', prompt: 'Traduce: «Necesitamos buscar un compromiso».', answer: 'Kita perlu mencari kompromi.', explanation: 'Mencapai kesepakatan significa llegar a un acuerdo.' },
                                        { vocabId: 'a2u36_kompromi', type: 'order', prompt: 'Ordena: «Necesitamos buscar un compromiso juntos».', words: ['kompromi', 'perlu', 'bersama.', 'mencari', 'Kita'], correctOrder: ['Kita', 'perlu', 'mencari', 'kompromi', 'bersama.'], explanation: 'Mencari kompromi expresa buscar una solución de concesión mutua.' },
                                        { vocabId: 'a2u36_kesepakatan', type: 'write', prompt: 'Explica en cuatro frases cómo dos partes negocian, hacen una concesión y alcanzan un acuerdo.', hint: 'Integra berunding, menolak, kompromi y kesepakatan.', modelAnswer: 'Kami berunding tentang jadwal. Mereka menolak waktu pertama. Kami mencari kompromi bersama. Akhirnya, kami mencapai kesepakatan.', explanation: 'La secuencia muestra negociación, rechazo, concesión y acuerdo.' }
                                    ]
                                }

                            ]
                        },
{
                            id: 'b1_u36',
                            title: 'Unidad 36: explicar, responder y confirmar información',
                            desc: 'Aclara ideas, responde a otras personas y confirma que la información se ha entendido.',
                            grammar: 'Menerangkan significa explicar; menanggapi, responder o reaccionar a algo; mengonfirmasi, confirmar; menyampaikan, comunicar o transmitir información; memastikan, asegurarse de algo. Estas formas permiten mantener una comunicación clara y comprobar los detalles.',
                            vocab: [
                                { id: 'b1v135', idn: 'Menerangkan', esp: 'Explicar; aclarar', ex: 'Saya menerangkan alasan keputusan itu.', exEsp: 'Explico el motivo de esa decisión.' },
                                { id: 'b1v136', idn: 'Menanggapi', esp: 'Responder; reaccionar a', ex: 'Dia menanggapi pertanyaan itu.', exEsp: 'Él/Ella responde a esa pregunta.' },
                                { id: 'b1v137', idn: 'Mengonfirmasi', esp: 'Confirmar', ex: 'Saya mengonfirmasi jadwal pertemuan.', exEsp: 'Confirmo el horario de la reunión.' },
                                { id: 'b1v138', idn: 'Menyampaikan', esp: 'Comunicar; transmitir; expresar', ex: 'Kami menyampaikan informasi kepada peserta.', exEsp: 'Comunicamos la información a los participantes.' },
                                { id: 'b1v139', idn: 'Memastikan', esp: 'Asegurarse de; comprobar', ex: 'Saya memastikan semua orang memahami rencana itu.', exEsp: 'Me aseguro de que todos entiendan ese plan.' }
                            ],
                            lessons: [
                                {
                                    title: 'Menerangkan y menanggapi',
                                    objective: 'Explica una idea y responde a una pregunta o comentario.',
                                    grammar: 'Menerangkan expresa hacer comprensible una idea, razón o situación. Menanggapi expresa responder o reaccionar a una pregunta, comentario o situación.',
                                    reviewVocabIds: ['a2u36_kesepakatan', 'b1v132', 'b1v133', 'b1v126'],
                                    vocabIds: ['b1v135', 'b1v136'],
                                    exercises: [
                                        { vocabId: 'b1v135', type: 'mc', prompt: '¿Qué significa menerangkan?', options: ['Explicar o aclarar', 'Confirmar una cita', 'Rechazar una propuesta'], answer: 0, explanation: 'Menerangkan significa explicar o aclarar.' },
                                        { vocabId: 'b1v136', type: 'translate_es_id', prompt: 'Traduce: «Él/Ella responde a esa pregunta».', answer: 'Dia menanggapi pertanyaan itu.', explanation: 'Menanggapi expresa responder o reaccionar a algo.' },
                                        { vocabId: 'b1v135', type: 'order', prompt: 'Ordena: «Explico el motivo de esa decisión».', words: ['keputusan', 'alasan', 'Saya', 'itu.', 'menerangkan'], correctOrder: ['Saya', 'menerangkan', 'alasan', 'keputusan', 'itu.'], explanation: 'Menerangkan toma alasan keputusan itu como contenido que se explica.' },
                                        { vocabId: 'b1v136', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Dia menanggapi pertanyaan itu dengan tenang.', explanation: 'La frase describe una respuesta tranquila a una pregunta.' },
                                        { vocabId: 'b1v135', type: 'write', prompt: 'Escribe dos frases: explica una decisión y responde a una pregunta sobre ella.', hint: 'Usa menerangkan y menanggapi.', modelAnswer: 'Saya menerangkan alasan keputusan itu. Dia menanggapi pertanyaan tersebut dengan tenang.', explanation: 'La producción conecta una explicación con una respuesta.' }
                                    ]
                                },
                                {
                                    title: 'Mengonfirmasi y menyampaikan',
                                    objective: 'Confirma un detalle y comunica información relevante a otras personas.',
                                    grammar: 'Mengonfirmasi expresa confirmar que un dato o acuerdo es correcto. Menyampaikan expresa comunicar o transmitir información, un mensaje o una idea a otra persona.',
                                    reviewVocabIds: ['b1v135', 'b1v136', 'a2u36_kesepakatan', 'b1v131'],
                                    vocabIds: ['b1v137', 'b1v138'],
                                    exercises: [
                                        { vocabId: 'b1v137', type: 'mc', prompt: '¿Qué expresa mengonfirmasi?', options: ['Confirmar un dato o acuerdo', 'Explicar un problema', 'Negociar un precio'], answer: 0, explanation: 'Mengonfirmasi significa confirmar.' },
                                        { vocabId: 'b1v138', type: 'translate_es_id', prompt: 'Traduce: «Comunicamos la información a los participantes».', answer: 'Kami menyampaikan informasi kepada peserta.', explanation: 'Menyampaikan significa comunicar o transmitir información.' },
                                        { vocabId: 'b1v137', type: 'order', prompt: 'Ordena: «Confirmo el horario de la reunión».', words: ['pertemuan.', 'jadwal', 'mengonfirmasi', 'Saya'], correctOrder: ['Saya', 'mengonfirmasi', 'jadwal', 'pertemuan.'], explanation: 'Mengonfirmasi toma jadwal pertemuan como dato que se confirma.' },
                                        { vocabId: 'b1v138', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kami menyampaikan informasi baru kepada peserta.', explanation: 'La frase identifica el mensaje y sus destinatarios.' },
                                        { vocabId: 'b1v138', type: 'write', prompt: 'Escribe tres frases: confirma un horario, comunica un cambio y explica a quién va dirigido el mensaje.', hint: 'Integra mengonfirmasi y menyampaikan.', modelAnswer: 'Saya mengonfirmasi jadwal pertemuan. Kami menyampaikan jadwal baru kepada peserta. Semua orang menerima informasi baru.', explanation: 'La producción presenta la confirmación y la comunicación de un cambio.' }
                                    ]
                                },
                                {
                                    title: 'Memastikan que todos comprendan',
                                    objective: 'Comprueba que los detalles son correctos y que las personas han entendido la información.',
                                    grammar: 'Memastikan expresa asegurarse de que algo es correcto o de que una condición se cumple. Puede introducir el resultado que se quiere comprobar, por ejemplo memastikan semua orang memahami informasi.',
                                    reviewVocabIds: ['b1v135', 'b1v136', 'b1v137', 'b1v138', 'a2u36_kesepakatan', 'b1v126'],
                                    vocabIds: ['b1v139'],
                                    exercises: [
                                        { vocabId: 'b1v139', type: 'mc', prompt: '¿Qué significa memastikan?', options: ['Asegurarse de algo o comprobarlo', 'Rechazar una oferta', 'Buscar un compromiso'], answer: 0, explanation: 'Memastikan significa asegurarse de que algo es correcto o se cumple.' },
                                        { vocabId: 'b1v139', type: 'translate_es_id', prompt: 'Traduce: «Me aseguro de que todos entiendan ese plan».', answer: 'Saya memastikan semua orang memahami rencana itu.', explanation: 'Memastikan introduce aquello que se comprueba.' },
                                        { vocabId: 'b1v139', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Saya memastikan semua orang memahami informasi tersebut.', explanation: 'La frase expresa una comprobación de comprensión.' },
                                        { vocabId: 'b1v139', type: 'write', prompt: 'Redacta un mensaje breve en cuatro frases: explica el plan, comunica un cambio, confirma el horario y comprueba que todos lo entendieron.', hint: 'Integra menerangkan, menyampaikan, mengonfirmasi y memastikan.', modelAnswer: 'Saya menerangkan rencana baru. Kami menyampaikan jadwal baru kepada peserta. Saya mengonfirmasi jadwal pertemuan. Saya memastikan semua orang memahami informasi tersebut.', explanation: 'La producción reúne explicación, comunicación, confirmación y comprobación.' }
                                    ]
                                },
                                {
                                    title: 'Transmitir información de forma ordenada',
                                    objective: 'Explica una situación, comunica el dato principal y responde a una pregunta.',
                                    grammar: 'Menerangkan sirve para explicar una idea o razón. Menyampaikan se centra en transmitir un mensaje a otras personas. Menanggapi expresa responder o reaccionar a una pregunta o comentario.',
                                    reviewVocabIds: ['b1v135', 'b1v136', 'b1v138'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v138', type: 'mc', prompt: '¿Qué verbo destaca el acto de comunicar información a otras personas?', options: ['Menyampaikan', 'Memastikan', 'Menolak'], answer: 0, explanation: 'Menyampaikan significa comunicar o transmitir información.' },
                                        { vocabId: 'b1v135', type: 'translate_es_id', prompt: 'Traduce: «Él/Ella responde a esa pregunta».', answer: 'Dia menanggapi pertanyaan itu.', explanation: 'Menerangkan explica el motivo; menyampaikan transmite la información.' },
                                        { vocabId: 'b1v136', type: 'order', prompt: 'Ordena: «Ella responde a la pregunta con calma».', words: ['pertanyaan', 'dengan', 'menanggapi', 'tenang.', 'Dia', 'itu'], correctOrder: ['Dia', 'menanggapi', 'pertanyaan', 'itu', 'dengan', 'tenang.'], explanation: 'Menanggapi introduce la pregunta o comentario al que se responde.' },
                                        { vocabId: 'b1v138', type: 'write', prompt: 'Escribe un mensaje breve: explica un nuevo horario, comunica el dato importante y responde a una pregunta.', hint: 'Integra menerangkan, menyampaikan y menanggapi.', modelAnswer: 'Saya menerangkan jadwal baru. Kami menyampaikan informasi baru kepada peserta. Dia menanggapi pertanyaan itu dengan tenang.', explanation: 'La producción organiza explicación, transmisión y respuesta.' }
                                    ]
                                },
                                {
                                    title: 'Verificar datos y confirmar acuerdos',
                                    objective: 'Confirma un detalle importante y comprueba que todas las personas comprendieron el mensaje.',
                                    grammar: 'Mengonfirmasi expresa confirmar que un dato es correcto. Memastikan añade la idea de comprobar que una condición se cumple, por ejemplo que todos entienden la información.',
                                    reviewVocabIds: ['b1v135', 'b1v136', 'b1v137', 'b1v138', 'b1v139', 'a2u36_kesepakatan'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v137', type: 'mc', prompt: 'Si repites un horario para comprobar que es correcto, ¿qué verbo corresponde?', options: ['Mengonfirmasi', 'Mengatasi', 'Memperbaiki'], answer: 0, explanation: 'Mengonfirmasi significa confirmar un dato o acuerdo.' },
                                        { vocabId: 'b1v139', type: 'translate_es_id', prompt: 'Traduce: «Me aseguro de que todos entiendan ese plan».', answer: 'Saya memastikan semua orang memahami rencana itu.', explanation: 'Memastikan expresa comprobar que algo se cumple.' },
                                        { vocabId: 'b1v137', type: 'order', prompt: 'Ordena: «Confirmamos el acuerdo antes de empezar».', words: ['kesepakatan', 'mengonfirmasi', 'mulai.', 'sebelum', 'Kami'], correctOrder: ['Kami', 'mengonfirmasi', 'kesepakatan', 'sebelum', 'mulai.'], explanation: 'La frase sitúa la confirmación antes de comenzar.' },
                                        { vocabId: 'b1v139', type: 'write', prompt: 'Redacta un mensaje de cierre: confirma un acuerdo y comprueba que todos conocen el siguiente paso.', hint: 'Usa mengonfirmasi y memastikan.', modelAnswer: 'Kami mengonfirmasi kesepakatan hari ini. Saya memastikan semua orang memahami langkah berikutnya.', explanation: 'La producción confirma el acuerdo y verifica la comprensión del paso siguiente.' }
                                    ]
                                }

                            ]
                        }
];
units.forEach((unit,index)=>{ unit.unitNumber=34+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1=root.GUARDI_CURRICULUM_BLOCKS.id.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1['34-36']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
