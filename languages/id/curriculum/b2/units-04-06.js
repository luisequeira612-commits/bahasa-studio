(function(root){
'use strict';
const units = [
{
                            id: 'b2_u4',
                            title: 'Unidad 4: Interpretar las funciones de -kan',
                            desc: 'Distingue el cambio de estado causado de los usos léxicos de transferencia y explicación; identifica los participantes en contexto.',
                            grammar: 'El sufijo -kan no tiene una sola función. En «membersihkan», la base bersih expresa el estado limpio y el verbo presenta una acción que causa que algo quede limpio. En «memberikan», «mengirimkan» y «menjelaskan» se estudian patrones léxicos concretos. No deduzcas una lectura ni un participante nuevo por la terminación aislada: interpreta el verbo completo y la oración.',
                            vocab: [
                                { id: 'b1u4_memberikan', idn: 'Memberikan', esp: 'Dar; entregar algo a alguien', ex: 'Saya memberikan buku kepada Rina.', exEsp: 'Le doy un libro a Rina.' },
                                { id: 'b1u4_mengirimkan', idn: 'Mengirimkan', esp: 'Enviar algo a alguien; hacer llegar', ex: 'Saya mengirimkan dokumen kepada Rina.', exEsp: 'Le envío el documento a Rina.' },
                                { id: 'b1u4_menjelaskan', idn: 'Menjelaskan', esp: 'Explicar algo a alguien', ex: 'Guru menjelaskan cara membaca kepada siswa.', exEsp: 'El profesor explica cómo leer a los estudiantes.' },
                                { id: 'b1u4_membersihkan', idn: 'Membersihkan', esp: 'Limpiar algo', ex: 'Saya membersihkan rumah setiap pagi.', exEsp: 'Limpio la casa cada mañana.' }
                            ],
                            exercises: [],
                            lessons: [
                                {
                                    title: '1. Del estado al cambio causado',
                                    objective: 'Distingue una propiedad o estado de la acción que causa ese estado.',
                                    grammar: '«Kamar ini sudah bersih» describe el estado: esta habitación ya está limpia. «Siti sudah membersihkan kamar ini» presenta a Siti como agente de una acción que causa que la habitación quede limpia. No confundas bersih (estado) con membersihkan (acción).',
                                    vocabIds: ['b1u4_membersihkan'],
                                    reviewVocabIds: ['b1u4_memberikan', 'b1u4_mengirimkan', 'b1u4_menjelaskan'],
                                    exercises: [
                                        { vocabId: 'b1u4_membersihkan', type: 'mc', prompt: '¿Qué oración describe el estado de limpieza, sin expresar quién lo causó?', options: ['Kamar ini sudah bersih.', 'Siti sudah membersihkan kamar ini.', 'Saya membersihkan rumah setiap pagi.'], answer: 0, explanation: 'La primera oración describe cómo está la habitación; no presenta una acción causante.' },
                                        { vocabId: 'b1u4_membersihkan', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Siti ya ha limpiado esta habitación».', answer: 'Siti sudah membersihkan kamar ini.', explanation: 'Membersihkan expresa la acción de limpiar; kamar ini es la entidad afectada.' },
                                        { vocabId: 'b1u4_membersihkan', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kamar ini sudah bersih.', explanation: 'Reconoce la descripción del estado, no una acción de limpieza.' }
                                    ]
                                },
                                {
                                    title: '2. Quién causa y qué resulta afectado',
                                    objective: 'Identifica al agente causante y a la entidad cuyo estado cambia.',
                                    grammar: 'En «Siti sudah membersihkan kamar ini», Siti inicia y realiza la acción; kamar ini es la entidad que queda limpia. La oración no obliga a expresar quién ensució la habitación ni describe el proceso paso a paso. Esta lectura causativa está documentada para membersihkan a partir de bersih; no debe extenderse automáticamente a cualquier palabra terminada en -kan.',
                                    vocabIds: ['b1u4_membersihkan'],
                                    reviewVocabIds: ['b1u4_memberikan', 'b1u4_mengirimkan', 'b1u4_menjelaskan'],
                                    exercises: [
                                        { vocabId: 'b1u4_membersihkan', type: 'mc', prompt: 'En «Siti sudah membersihkan kamar ini», ¿qué participante resulta afectado por la acción?', options: ['Kamar ini', 'Siti', 'La persona que escucha'], answer: 0, explanation: 'La habitación es la entidad que queda limpia; Siti es quien causa el cambio.' },
                                        { vocabId: 'b1u4_membersihkan', type: 'order', prompt: 'Ordena: «Siti ya ha limpiado esta habitación».', words: ['kamar', 'Siti', 'sudah', 'membersihkan', 'ini.'], correctOrder: ['Siti', 'sudah', 'membersihkan', 'kamar', 'ini.'], explanation: 'Siti es el agente y kamar ini la entidad afectada.' },
                                        { vocabId: 'b1u4_membersihkan', type: 'write', prompt: 'Escribe una oración breve con «membersihkan» e identifica quién realiza la acción y qué se limpia.', hint: 'Usa el modelo «Saya membersihkan rumah setiap pagi» o cambia solo el lugar por otro que ya conozcas.', modelAnswer: 'Saya membersihkan rumah setiap pagi. Saya realiza la acción y rumah es lo que queda limpio.', explanation: 'La respuesta debe conservar el agente y la entidad afectada sin atribuir una función universal a -kan.' }
                                    ]
                                },
                                {
                                    title: '3. Dar y enviar: contenido y destinatario',
                                    objective: 'Reconoce el contenido transferido y la persona destinataria en dos verbos concretos.',
                                    grammar: 'En «Saya memberikan buku kepada Rina», buku es lo que se entrega y kepada Rina identifica a la destinataria. En «Saya mengirimkan dokumen kepada Rina», dokumen es lo enviado. Aprende estas relaciones con cada verbo y su contexto: no significan que todo -kan añada siempre un destinatario.',
                                    vocabIds: ['b1u4_memberikan', 'b1u4_mengirimkan'],
                                    reviewVocabIds: ['b1u4_menjelaskan', 'b1u4_membersihkan'],
                                    exercises: [
                                        { vocabId: 'b1u4_memberikan', type: 'mc', prompt: 'En «Saya memberikan buku kepada Rina», ¿qué se entrega?', options: ['Un libro', 'Un documento', 'Una habitación limpia'], answer: 0, explanation: 'Buku es el contenido que se entrega; kepada Rina identifica a la destinataria.' },
                                        { vocabId: 'b1u4_mengirimkan', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Le envío el documento a Rina».', answer: 'Saya mengirimkan dokumen kepada Rina.', explanation: 'Dokumen es lo enviado y kepada Rina señala a la destinataria.' },
                                        { vocabId: 'b1u4_mengirimkan', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Saya mengirimkan dokumen kepada Rina.', explanation: 'Identifica quién envía, qué se envía y a quién llega.' }
                                    ]
                                },
                                {
                                    title: '4. Explicar: contenido y persona destinataria',
                                    objective: 'Distingue lo que se explica de la persona a quien se dirige la explicación.',
                                    grammar: 'En «Guru menjelaskan cara membaca kepada siswa», cara membaca es el contenido (cómo leer) y kepada siswa indica a quién se explica. La estructura se aprende con el verbo menjelaskan y el ejemplo completo; no se usa como prueba de que todo -kan tenga la misma valencia.',
                                    vocabIds: ['b1u4_menjelaskan'],
                                    reviewVocabIds: ['b1u4_memberikan', 'b1u4_mengirimkan', 'b1u4_membersihkan'],
                                    exercises: [
                                        { vocabId: 'b1u4_menjelaskan', type: 'mc', prompt: 'En «Guru menjelaskan cara membaca kepada siswa», ¿qué se explica?', options: ['Cómo leer', 'Cómo limpiar la habitación', 'Cómo enviar un documento'], answer: 0, explanation: 'Cara membaca expresa el contenido explicado; kepada siswa indica a quién se explica.' },
                                        { vocabId: 'b1u4_menjelaskan', type: 'order', prompt: 'Ordena: «El profesor explica cómo leer a los estudiantes».', words: ['siswa.', 'Guru', 'kepada', 'menjelaskan', 'cara', 'membaca'], correctOrder: ['Guru', 'menjelaskan', 'cara', 'membaca', 'kepada', 'siswa.'], explanation: 'El contenido explicado sigue a menjelaskan; kepada siswa identifica a los destinatarios.' },
                                        { vocabId: 'b1u4_menjelaskan', type: 'translate_es_id', prompt: 'Traduce al indonesio: «El profesor explica cómo leer a los estudiantes».', answer: 'Guru menjelaskan cara membaca kepada siswa.', explanation: 'Cara membaca es el contenido de la explicación y kepada siswa señala a los destinatarios.' }
                                    ]
                                },
                                {
                                    title: '5. Integrar las funciones en contexto',
                                    objective: 'Interpreta oraciones completas, compara participantes y produce un texto breve sin generalizar el significado de -kan.',
                                    grammar: 'Antes de interpretar una forma con -kan, observa el verbo completo y los participantes de la oración. Membersihkan presenta aquí un cambio de estado causado; memberikan, mengirimkan y menjelaskan se trabajan como patrones léxicos concretos. El sufijo aislado no basta para decidir la función.',
                                    vocabIds: ['b1u4_memberikan', 'b1u4_mengirimkan', 'b1u4_menjelaskan', 'b1u4_membersihkan'],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1u4_membersihkan', type: 'mc', prompt: '¿Qué conclusión es segura a partir de estos ejemplos?', options: ['-kan siempre significa «hacer que».', 'Hay que interpretar el verbo completo y su contexto.', 'Todo verbo con -kan añade siempre un destinatario.'], answer: 1, explanation: 'Los ejemplos muestran patrones distintos; la terminación aislada no determina una única función.' },
                                        { vocabId: 'b1u4_memberikan', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Saya memberikan buku kepada Rina.', explanation: 'Buku es lo entregado y kepada Rina identifica a la destinataria.' },
                                        { vocabId: 'b1u4_menjelaskan', type: 'write', prompt: 'Escribe un mini texto de tres o cuatro oraciones usando al menos dos de los verbos de U4. Explica quién actúa y qué participante recibe o experimenta la acción.', hint: 'Puedes combinar «Saya memberikan buku kepada Rina», «Saya mengirimkan dokumen kepada Rina» y «Siti sudah membersihkan kamar ini». No inventes una regla general para -kan.', modelAnswer: 'Saya memberikan buku kepada Rina. Saya mengirimkan dokumen kepada Rina. Siti sudah membersihkan kamar ini.', explanation: 'La producción integra patrones ya presentados y conserva claros los participantes de cada oración.' },
                                        { vocabId: 'b1u4_membersihkan', type: 'write', prompt: 'Compara «Kamar ini sudah bersih» y «Siti sudah membersihkan kamar ini». ¿Cuál describe un estado y cuál presenta una acción causante?', hint: 'Nombra la entidad afectada y el agente cuando aparece.', modelAnswer: 'La primera describe el estado de la habitación. La segunda presenta a Siti como agente que causa que la habitación quede limpia.', explanation: 'La comparación distingue estado y causación sin afirmar que -kan siempre tenga esa lectura.' }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b2_u5',
                            title: 'Unidad 5: Interpretar los usos de -i',
                            desc: 'Analiza cómo se organizan los participantes en ejemplos concretos con -i, sin atribuir al sufijo una sola función.',
                            grammar: 'El sufijo -i no tiene una traducción ni una función única. En el par estudiado, menawari perfila al oferente, al destinatario potencial y al tema ofrecido en una construcción de objeto doble; menawarkan perfila al oferente y al tema, y puede expresar el destinatario con kepada. Esta diferencia es propia de este par léxico y admite variación: no convierte -i y -kan en sufijos intercambiables. Datangi y panasi ilustran otras lecturas descritas para -i (aplicativa/meta y causativa), pero aquí solo se reconocen. Menjatuhi/dijatuhi se observan únicamente para reconocer el cambio de voz y de participante en primer plano.',
                            vocab: [
                                { id: 'b2u5_menawari', idn: 'Menawari', esp: 'Ofrecer algo a alguien (con el destinatario como objeto)', ex: 'Mereka menawari saya bantuan.', exEsp: 'Ellos me ofrecieron ayuda.' },
                                { id: 'b2u5_menawarkan', idn: 'Menawarkan', esp: 'Ofrecer algo (el destinatario puede expresarse con kepada)', ex: 'Mereka menawarkan bantuan kepada saya.', exEsp: 'Ellos me ofrecieron ayuda.' },
                                { id: 'v448', idn: 'Bantuan', esp: 'Ayuda / asistencia', ex: 'Saya perlu bantuan.', exEsp: 'Necesito ayuda.' },
                                { id: 'b1v145', idn: 'Umpan balik', esp: 'Comentarios; retroalimentación', ex: 'Saya menerima umpan balik dari guru.', exEsp: 'Recibo comentarios del profesor.' }
                            ],
                            exercises: [],
                            lessons: [
                                {
                                    title: '1. Dos formas de ofrecer',
                                    objective: 'Reconoce las dos formas del par léxico y sus ejemplos completos.',
                                    grammar: 'Compara los ejemplos fuente: «Mereka menawari saya bantuan» y «Mereka menawarkan bantuan kepada saya». El primer ejemplo presenta al destinatario saya como objeto junto al tema bantuan; el segundo presenta bantuan como objeto y kepada saya como destinatario oblicuo. Son preferencias documentadas para este par, no una regla universal.',
                                    vocabIds: ['b2u5_menawari', 'b2u5_menawarkan'],
                                    reviewVocabIds: ['v448'],
                                    exercises: [
                                        { vocabId: 'b2u5_menawari', type: 'mc', prompt: 'En «Mereka menawari saya bantuan», ¿qué forma verbal presenta la oferta?', options: ['menawari', 'menawarkan', 'menjatuhi'], answer: 0, explanation: 'La forma del ejemplo A es menawari; el estudio la analiza en una construcción de objeto doble.' },
                                        { vocabId: 'b2u5_menawari', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Ellos me ofrecieron ayuda».', answer: 'Mereka menawari saya bantuan.', explanation: 'La oración reproduce el ejemplo citado en el paquete de revisión; saya es el destinatario potencial y bantuan el tema.' },
                                        { vocabId: 'b2u5_menawarkan', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Mereka menawarkan bantuan kepada saya.', explanation: 'Reconoce menawarkan y la expresión kepada saya para el destinatario.' }
                                    ]
                                },
                                {
                                    title: '2. Oferente, destinatario y tema',
                                    objective: 'Identifica los participantes del evento de ofrecer sin confundir su papel semántico con su función gramatical.',
                                    grammar: 'En ambos ejemplos, mereka es quien ofrece y bantuan es lo ofrecido. En A, saya es el destinatario potencial realizado como objeto; en B, kepada saya expresa al destinatario como oblicuo. La etiqueta «destinatario» describe el papel en el evento, no una traducción fija del sufijo.',
                                    vocabIds: ['b2u5_menawari', 'b2u5_menawarkan'],
                                    reviewVocabIds: ['v448'],
                                    exercises: [
                                        { vocabId: 'b2u5_menawari', type: 'mc', prompt: 'En el ejemplo A, ¿qué papel cumple «saya»?', options: ['Destinatario potencial', 'Oferente', 'Tema ofrecido'], answer: 0, explanation: 'Saya es la persona a quien se dirige la oferta; mereka es el oferente y bantuan el tema.' },
                                        { vocabId: 'b2u5_menawari', type: 'order', prompt: 'Ordena la oración fuente: «Ellos me ofrecieron ayuda».', words: ['bantuan.', 'Mereka', 'saya', 'menawari'], correctOrder: ['Mereka', 'menawari', 'saya', 'bantuan.'], explanation: 'La secuencia conserva el destinatario saya y el tema bantuan en el ejemplo con menawari.' },
                                        { vocabId: 'b2u5_menawarkan', type: 'translate_es_id', prompt: 'Escribe la oración en la que «ayuda» es el objeto y el destinatario aparece con kepada.', answer: 'Mereka menawarkan bantuan kepada saya.', explanation: 'Bantuan es el tema ofrecido; kepada saya expresa el destinatario.' }
                                    ]
                                },
                                {
                                    title: '3. Dos construcciones, no dos sufijos intercambiables',
                                    objective: 'Compara el perfil construccional de menawari y menawarkan en el par documentado.',
                                    grammar: 'El estudio de corpus describe una preferencia por la construcción de objeto doble con menawari y por la construcción monotransitiva con menawarkan. También informa variación para menawari. Por eso, memoriza el contraste de este par, no una fórmula que permita sustituir -i por -kan en cualquier verbo.',
                                    vocabIds: ['b2u5_menawari', 'b2u5_menawarkan'],
                                    reviewVocabIds: ['v448'],
                                    exercises: [
                                        { vocabId: 'b2u5_menawari', type: 'mc', prompt: '¿Qué ejemplo presenta dos objetos nominales, con el destinatario sin preposición?', options: ['Mereka menawari saya bantuan.', 'Mereka menawarkan bantuan kepada saya.', 'Rumah itu dijatuhi mangga.'], answer: 0, explanation: 'En el ejemplo A, saya y bantuan aparecen como objetos en el patrón de objeto doble descrito para menawari.' },
                                        { vocabId: 'b2u5_menawarkan', type: 'order', prompt: 'Ordena la oración fuente: «Ellos ofrecieron ayuda y expresaron el destinatario con kepada».', words: ['saya.', 'Mereka', 'kepada', 'bantuan', 'menawarkan'], correctOrder: ['Mereka', 'menawarkan', 'bantuan', 'kepada', 'saya.'], explanation: 'El tema bantuan aparece como objeto y kepada saya expresa al destinatario.' },
                                        { vocabId: 'b2u5_menawari', type: 'listen', prompt: 'Escucha y escribe el ejemplo completo con menawari.', answer: 'Mereka menawari saya bantuan.', explanation: 'Identifica el patrón concreto del ejemplo A; no lo generalices a todos los verbos con -i.' }
                                    ]
                                },
                                {
                                    title: '4. La polisemia de -i y los límites de la regla',
                                    objective: 'Reconoce que -i aparece en lecturas diferentes y evita una equivalencia morfológica única.',
                                    grammar: 'Arka et al. (2009) describen, entre otros, datangi con una lectura aplicativa/meta y panasi con una lectura causativa. Se presentan solo para reconocer la diversidad de patrones: no son vocabulario de producción ni autorizan a formar libremente nuevos verbos con -i. No enseñes «-i = lugar» ni «-i siempre añade un participante».',
                                    vocabIds: ['b2u5_menawari'],
                                    reviewVocabIds: ['b2u5_menawarkan', 'v448'],
                                    exercises: [
                                        { vocabId: 'b2u5_menawari', type: 'mc', prompt: '¿Qué afirmación resume mejor el uso de -i en esta unidad?', options: ['-i siempre significa «lugar».', '-i tiene lecturas distintas según la raíz y la construcción.', '-i y -kan siempre son intercambiables.'], answer: 1, explanation: 'La unidad presenta ejemplos acotados de lecturas distintas; el sufijo aislado no basta para predecir el significado.' },
                                        { vocabId: 'b2u5_menawari', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Le ofrezco ayuda a Rina».', answer: 'Saya menawari Rina bantuan.', explanation: 'Este es un ejemplo didáctico construido para practicar el patrón de menawari; no es una cita de la fuente académica y queda not_checked en naturalidad.' },
                                        { vocabId: 'b2u5_menawarkan', type: 'mc', prompt: '¿Cómo se presentan «datangi» y «panasi» en esta unidad?', options: ['Como vocabulario nuevo de producción.', 'Como formas de reconocimiento de lecturas diferentes de -i.', 'Como formas intercambiables con menawari.'], answer: 1, explanation: 'Se reconocen como ejemplos de lecturas descritas en la fuente, sin añadirlos al inventario activo.' }
                                    ]
                                },
                                {
                                    title: '5. Integrar el patrón y reconocer la voz de paciente',
                                    objective: 'Produce un texto guiado con el par léxico aprobado y reconoce un ejemplo documentado de voz de paciente.',
                                    grammar: 'En «Mangga menjatuhi rumah» y «Rumah itu dijatuhi mangga», la entidad rumah pasa a sujeto en la segunda oración. El par se usa solo para reconocer el cambio de voz; menjatuhi y dijatuhi no se incorporan al vocabulario activo ni se pide producirlos. La producción guiada usa menawari/menawarkan y palabras ya conocidas.',
                                    vocabIds: ['b2u5_menawari', 'b2u5_menawarkan'],
                                    reviewVocabIds: ['v448', 'b1v145'],
                                    exercises: [
                                        { vocabId: 'b2u5_menawari', type: 'listen', prompt: 'Escucha y escribe la oración de voz de paciente.', answer: 'Rumah itu dijatuhi mangga.', explanation: 'Reconoce la oración del ejemplo documentado; dijatuhi se mantiene fuera del vocabulario activo.' },
                                        { vocabId: 'b2u5_menawari', type: 'mc', prompt: 'En «Rumah itu dijatuhi mangga», ¿qué participante pasa a sujeto?', options: ['Rumah itu (la casa)', 'Mangga (el mango)', 'El oferente'], answer: 0, explanation: 'La casa aparece como sujeto en la oración de voz de paciente; el mango queda como el participante que cae.' },
                                        { vocabId: 'b2u5_menawari', type: 'write', prompt: 'Escribe un mini texto de tres oraciones que use las dos formas aprobadas y cierre con una reacción. Usa solo vocabulario ya estudiado.', hint: 'Modelo: «Saya menawari Rina bantuan. Saya menawarkan bantuan kepada Rina. Rina menerima bantuan itu». Cambia el orden o los participantes solo si conservas el patrón de cada verbo.', modelAnswer: 'Saya menawari Rina bantuan. Saya menawarkan bantuan kepada Rina. Rina menerima bantuan itu.', explanation: 'La producción integra las dos construcciones del par y reutiliza menerima (B1) y bantuan (A2), sin añadir vocabulario nuevo.' },
                                        { vocabId: 'b2u5_menawarkan', type: 'write', prompt: 'Explica brevemente en español por qué menawari y menawarkan no deben tratarse como sufijos intercambiables.', hint: 'Menciona el destinatario, el tema y la variación observada para menawari.', modelAnswer: 'En el par estudiado, menawari suele perfilar al oferente, al destinatario potencial y al tema en una construcción de objeto doble. Menawarkan perfila al oferente y al tema, y puede expresar el destinatario con kepada. El estudio también registra variación, así que no es una regla universal.', explanation: 'La respuesta resume el contraste léxico acotado y evita generalizarlo a todos los verbos con -i y -kan.' }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b2_u6',
                            title: 'Unidad 6: Construcción verbal con memper-',
                            desc: 'Reconoce y usa un conjunto reducido de verbos convencionales con memper- y bases adjetivales, sin tratar el patrón como una regla productiva libre.',
                            grammar: 'Las formas estudian un patrón causativo convencional: el sujeto provoca que el objeto tenga en mayor grado la propiedad de la base. No todos los adjetivos forman libremente verbos con memper-, y el contraste con meN-kan depende de cada forma y construcción.',
                            vocab: [
                                { id: 'b2u6_memperkuat', idn: 'Memperkuat', esp: 'Fortalecer', ex: 'Tim berusaha memperkuat kerja sama.', exEsp: 'El equipo intenta fortalecer la cooperación.' },
                                { id: 'b2u6_memperlemah', idn: 'Memperlemah', esp: 'Debilitar', ex: 'Keputusan itu dapat memperlemah hubungan.', exEsp: 'Esa decisión puede debilitar la relación.' },
                                { id: 'b2u6_memperluas', idn: 'Memperluas', esp: 'Ampliar', ex: 'Kami ingin memperluas kerja sama.', exEsp: 'Queremos ampliar la cooperación.' },
                                { id: 'b2u6_memperpanjang', idn: 'Memperpanjang', esp: 'Prolongar', ex: 'Kami perlu memperpanjang waktu kerja.', exEsp: 'Necesitamos prolongar el tiempo de trabajo.' },
                                { id: 'b2u6_memperbesar', idn: 'Memperbesar', esp: 'Aumentar / agrandar', ex: 'Kami ingin memperbesar jumlah produksi.', exEsp: 'Queremos aumentar la producción.' },
                                { id: 'b2u6_memperkecil', idn: 'Memperkecil', esp: 'Reducir / hacer más pequeño', ex: 'Kami berusaha memperkecil risiko.', exEsp: 'Intentamos reducir el riesgo.' },
                                { id: 'b2u6_mempermudah', idn: 'Mempermudah', esp: 'Facilitar', ex: 'Cara ini mempermudah pekerjaan.', exEsp: 'Este método facilita el trabajo.' },
                                { id: 'b2u6_mempercepat', idn: 'Mempercepat', esp: 'Acelerar', ex: 'Cara baru itu mempercepat proses kerja.', exEsp: 'Ese método nuevo acelera el proceso de trabajo.' }
                            ],
                            exercises: [],
                            lessons: [
                                {
                                    title: '1. Fortalecer y debilitar',
                                    objective: 'Reconoce memperkuat y memperlemah en oraciones completas e identifica la propiedad afectada.',
                                    grammar: 'En ambos ejemplos, el sujeto provoca un cambio de grado en una propiedad del objeto: fortalecer la cooperación o debilitar una relación. Aprende las formas como verbos convencionales; no supongas que cualquier adjetivo admite el mismo patrón.',
                                    vocabIds: ['b2u6_memperkuat', 'b2u6_memperlemah'],
                                    reviewVocabIds: ['b2u5_menawari', 'b2u5_menawarkan'],
                                    exercises: [
                                        { vocabId: 'b2u6_memperkuat', type: 'mc', prompt: 'En «Tim berusaha memperkuat kerja sama», ¿qué se intenta hacer?', options: ['Fortalecer la cooperación', 'Reducir la cooperación', 'Acelerar el trabajo'], answer: 0, explanation: 'Memperkuat expresa el aumento de fuerza o solidez de la cooperación en este contexto.' },
                                        { vocabId: 'b2u6_memperlemah', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Esa decisión puede debilitar la relación».', answer: 'Keputusan itu dapat memperlemah hubungan.', explanation: 'La oración usa la forma aprobada memperlemah con hubungan como objeto afectado.' },
                                        { vocabId: 'b2u6_memperkuat', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Tim berusaha memperkuat kerja sama.', explanation: 'Reconoce memperkuat dentro de una oración completa y conserva el objeto kerja sama.' }
                                    ]
                                },
                                {
                                    title: '2. Dimensión y extensión',
                                    objective: 'Distingue ampliar, prolongar y aumentar/reducir el tamaño según el objeto de la oración.',
                                    grammar: 'Memperluas se usa aquí para ampliar una cooperación; memperpanjang para prolongar un tiempo de trabajo; memperbesar para aumentar una cantidad de producción. El significado se aprende junto con la forma y su contexto, no como una regla mecánica aplicable a cualquier base.',
                                    vocabIds: ['b2u6_memperluas', 'b2u6_memperpanjang', 'b2u6_memperbesar'],
                                    reviewVocabIds: ['b2u6_memperkuat'],
                                    exercises: [
                                        { vocabId: 'b2u6_memperluas', type: 'mc', prompt: '¿Qué verbo aparece con «kerja sama» en «Kami ingin memperluas kerja sama»?', options: ['memperluas', 'memperpanjang', 'memperkecil'], answer: 0, explanation: 'Memperluas significa ampliar y en el ejemplo afecta a kerja sama.' },
                                        { vocabId: 'b2u6_memperpanjang', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Necesitamos prolongar el tiempo de trabajo».', answer: 'Kami perlu memperpanjang waktu kerja.', explanation: 'La oración aprobada usa memperpanjang con waktu kerja.' },
                                        { vocabId: 'b2u6_memperbesar', type: 'order', prompt: 'Ordena: «Queremos aumentar la producción».', words: ['jumlah produksi.', 'Kami', 'memperbesar', 'ingin'], correctOrder: ['Kami', 'ingin', 'memperbesar', 'jumlah produksi.'], explanation: 'La oración conserva el sujeto, la intención y el objeto cuyo tamaño/cantidad se aumenta.' }
                                    ]
                                },
                                {
                                    title: '3. Facilidad y velocidad',
                                    objective: 'Interpreta mempermudah y mempercepat como verbos convencionales dentro de contextos completos.',
                                    grammar: 'Mempermudah presenta una acción que hace más fácil una tarea; mempercepat presenta una acción que hace más rápido un proceso. El estudiante debe reconocer el verbo completo y el objeto afectado, sin convertir estas formas en una receta productiva.',
                                    vocabIds: ['b2u6_mempermudah', 'b2u6_mempercepat'],
                                    reviewVocabIds: ['b2u6_memperpanjang'],
                                    exercises: [
                                        { vocabId: 'b2u6_mempermudah', type: 'mc', prompt: 'En «Cara ini mempermudah pekerjaan», ¿qué propiedad de pekerjaan cambia?', options: ['Se vuelve más fácil', 'Se vuelve más largo', 'Se vuelve más grande'], answer: 0, explanation: 'Mempermudah indica que el método facilita el trabajo.' },
                                        { vocabId: 'b2u6_mempercepat', type: 'order', prompt: 'Ordena: «Ese método nuevo acelera el proceso de trabajo».', words: ['proses kerja.', 'Cara baru itu', 'mempercepat'], correctOrder: ['Cara baru itu', 'mempercepat', 'proses kerja.'], explanation: 'El método nuevo es el causante y proses kerja es lo que se acelera.' },
                                        { vocabId: 'b2u6_mempercepat', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Cara baru itu mempercepat proses kerja.', explanation: 'Identifica mempercepat y el objeto proses kerja dentro de la oración aprobada.' }
                                    ]
                                },
                                {
                                    title: '4. Contraste acotado con meN-kan',
                                    objective: 'Reconoce que memper- y algunas formas meN-kan pueden relacionarse semánticamente sin ser intercambiables por regla general.',
                                    grammar: 'Las fuentes describen una relación entre memper- y ciertas formas meN-kan, pero advierten que la sustitución depende de la base y del significado y que existe variación entre hablantes. Esta lección usa el contraste solo para reconocimiento y no pide formar alternativas nuevas.',
                                    vocabIds: ['b2u6_memperbesar', 'b2u6_memperpanjang'],
                                    reviewVocabIds: ['b2u6_memperluas', 'b2u6_mempercepat'],
                                    exercises: [
                                        { vocabId: 'b2u6_memperbesar', type: 'mc', prompt: '¿Qué regla general es segura a partir de esta unidad?', options: ['Todo adjetivo puede recibir memper- libremente.', 'Memper- y meN-kan siempre son intercambiables.', 'Conviene aprender las formas convencionales y su contexto.'], answer: 2, explanation: 'La construcción tiene productividad limitada y el contraste con meN-kan depende de cada forma y construcción.' },
                                        { vocabId: 'b2u6_memperpanjang', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Necesitamos prolongar el tiempo de trabajo».', answer: 'Kami perlu memperpanjang waktu kerja.', explanation: 'Se reutiliza una forma aprobada para reforzar el contexto y evitar inventar una alternativa con meN-kan.' },
                                        { vocabId: 'b2u6_memperluas', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kami ingin memperluas kerja sama.', explanation: 'Reconoce memperluas como una forma convencional del inventario estudiado.' }
                                    ]
                                },
                                {
                                    title: '5. Integración y producción guiada',
                                    objective: 'Integra las ocho formas aprobadas en lectura y producción guiada, sin crear verbos nuevos por analogía.',
                                    grammar: 'La producción final recupera únicamente verbos ya aprobados: memperkuat, memperlemah, memperluas, memperpanjang, memperbesar, memperkecil, mempermudah y mempercepat. La meta es elegir una forma convencional adecuada al contexto, no demostrar una regla productiva general.',
                                    vocabIds: ['b2u6_memperkuat', 'b2u6_memperluas', 'b2u6_mempermudah', 'b2u6_memperkecil'],
                                    reviewVocabIds: ['b2u6_memperlemah', 'b2u6_memperpanjang', 'b2u6_memperbesar', 'b2u6_mempercepat'],
                                    exercises: [
                                        { vocabId: 'b2u6_memperkuat', type: 'mc', prompt: '¿Cuál de estas formas pertenece al inventario aprobado de U6?', options: ['memperkuat', 'memperkuatan', 'memperkuati'], answer: 0, explanation: 'Memperkuat es una de las ocho formas aprobadas; las otras opciones no forman parte del inventario de U6.' },
                                        { vocabId: 'b2u6_memperluas', type: 'write', prompt: 'Escribe dos oraciones: una sobre ampliar una cooperación y otra sobre facilitar un trabajo. Usa memperluas y mempermudah.', hint: 'Puedes usar «Kami ingin memperluas kerja sama» y «Cara ini mempermudah pekerjaan» como modelo, pero cambia al menos un elemento.', modelAnswer: 'Kami ingin memperluas kerja sama. Cara ini mempermudah pekerjaan.', explanation: 'La producción guiada integra dos formas aprobadas en contextos distintos.' },
                                        { vocabId: 'b2u6_mempercepat', type: 'write', prompt: 'Escribe una oración sobre acelerar un proceso. Usa mempercepat y un objeto ya estudiado.', hint: 'Modelo: «Cara baru itu mempercepat proses kerja».', modelAnswer: 'Cara baru itu mempercepat proses kerja.', explanation: 'La producción usa mempercepat con un contexto ya aprobado.' },
                                        { vocabId: 'b2u6_memperkecil', type: 'write', prompt: 'Explica brevemente en español por qué no debes formar libremente verbos nuevos con memper- a partir de cualquier adjetivo.', hint: 'Menciona la convencionalidad del inventario y evita presentar memper- como una regla universal.', modelAnswer: 'Porque el patrón tiene productividad limitada y las fuentes muestran un conjunto de formas convencionalizadas; por eso conviene aprender cada verbo con su contexto y no crear formas nuevas por analogía.', explanation: 'La respuesta resume el guardarraíl central de U6: reconocer formas acreditadas sin generalizar la construcción a cualquier adjetivo.' }
                                    ]
                                }
                            ]
                        }
];
units.forEach((unit,index)=>{ unit.unitNumber=4+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2=root.GUARDI_CURRICULUM_BLOCKS.id.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2['04-06']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
