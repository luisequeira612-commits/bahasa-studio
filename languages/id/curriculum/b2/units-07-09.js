(function(root){
'use strict';
const units = [
{
                            id: 'b2_u7',
                            title: 'Unidad 7: Nominalizaciones con peN-an y per-an',
                            desc: 'Interpreta nominalizaciones de acción, proceso, evento y relación, y contrasta formas próximas por su origen y contexto.',
                            grammar: 'Las nominalizaciones con peN-an y per-an no deben reducirse a una traducción fija. En peN-an, formas como pembelian, pengiriman y pembuatan nombran acciones o procesos; en per-an, formas como pertemuan, perjalanan y peraturan expresan eventos, relaciones o ámbitos según la palabra completa. Penemuan y pertemuan muestran por qué conviene aprender cada forma con su origen y contexto.',
                            vocab: [
                                { id: 'b2u7_pembelian', idn: 'Pembelian', esp: 'Compra; adquisición', ex: 'Pembelian tiket untuk masuk ke tempat wisata itu dapat dilakukan pagi hari.', exEsp: 'La compra de entradas para entrar al lugar turístico puede hacerse por la mañana.' },
                                { id: 'b2u7_pengiriman', idn: 'Pengiriman', esp: 'Envío; expedición', ex: 'Pengiriman barang-barang P.T. Makmur dilakukan dengan truk-truk.', exEsp: 'El envío de las mercancías de P.T. Makmur se realiza en camiones.' },
                                { id: 'b2u7_pembuatan', idn: 'Pembuatan', esp: 'Elaboración; fabricación', ex: 'Pembuatan krupuk ini memakan waktu tiga hari.', exEsp: 'La elaboración de estas galletas de camarón lleva tres días.' },
                                { id: 'b2u7_penemuan', idn: 'Penemuan', esp: 'Descubrimiento; hallazgo', ex: 'Penemuan para ahli itu diterbitkan dalam jurnal ilmiah.', exEsp: 'El descubrimiento de los expertos fue publicado en una revista científica.' },
                                { id: 'b2u7_pergerakan', idn: 'Pergerakan', esp: 'Movimiento', ex: 'Pergerakan kaum wanita di Jawa dipelopori oleh Ibu Kartini.', exEsp: 'El movimiento de las mujeres en Java fue impulsado por Ibu Kartini.' },
                                { id: 'a2u15_pertemuan', idn: 'pertemuan', esp: 'Reunión', ex: 'Pertemuan itu penting.', exEsp: 'Esa reunión es importante.' },
                                { id: 'a2u14_perjalanan', idn: 'perjalanan', esp: 'Viaje', ex: 'Perjalanan saya jauh.', exEsp: 'Mi viaje es largo.' },
                                { id: 'v242', idn: 'Peraturan', esp: 'Reglamento', ex: 'Peraturan itu berlaku.', exEsp: 'Ese reglamento está vigente.' }
                            ],
                            exercises: [],
                            lessons: [
                                {
                                    title: '1. Acción y proceso con peN-an',
                                    objective: 'Reconoce pembelian, pengiriman y pembuatan como nombres de acción o proceso y los interpreta dentro de oraciones completas.',
                                    grammar: 'Pembelian procede de membeli, pengiriman de mengirim y pembuatan de membuat. El significado exacto depende del sustantivo y del contexto: compra, envío o elaboración.',
                                    vocabIds: ['b2u7_pembelian', 'b2u7_pengiriman', 'b2u7_pembuatan'],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { vocabId: 'b2u7_pembelian', type: 'mc', prompt: 'En «Pembelian tiket untuk masuk ke tempat wisata itu dapat dilakukan pagi hari», ¿qué se puede hacer por la mañana?', options: ['La compra de entradas', 'El movimiento de mujeres', 'El descubrimiento de expertos'], answer: 0, explanation: 'Pembelian nombra la acción o proceso de comprar las entradas.' },
                                        { vocabId: 'b2u7_pengiriman', type: 'translate_es_id', prompt: 'Traduce al indonesio: «El envío de las mercancías se realiza en camiones».', answer: 'Pengiriman barang-barang dilakukan dengan truk-truk.', explanation: 'Pengiriman nombra el envío y se conserva el contexto de transporte.' },
                                        { vocabId: 'b2u7_pembuatan', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Pembuatan krupuk ini memakan waktu tiga hari.', explanation: 'Pembuatan nombra la elaboración de krupuk y aparece como sujeto de la oración.' }
                                    ]
                                },
                                {
                                    title: '2. Eventos y relaciones con per-an',
                                    objective: 'Interpreta pertemuan, perjalanan y peraturan según la palabra completa y su contexto.',
                                    grammar: 'Pertemuan, perjalanan y peraturan comparten el patrón per-an, pero no tienen una sola traducción mecánica. Pertemuan nombra un encuentro o reunión, perjalanan un viaje o recorrido y peraturan una regla o reglamento.',
                                    vocabIds: [],
                                    reviewVocabIds: ['a2u15_pertemuan', 'a2u14_perjalanan', 'v242'],
                                    exercises: [
                                        { vocabId: 'a2u15_pertemuan', type: 'mc', prompt: '¿Qué significa «pertemuan» en «Pertemuan itu berlangsung selama dua jam»?', options: ['Encuentro o reunión', 'Descubrimiento', 'Envío'], answer: 0, explanation: 'Pertemuan nombra un encuentro o reunión.' },
                                        { vocabId: 'a2u14_perjalanan', type: 'translate_es_id', prompt: 'Traduce al indonesio: «El viaje fue largo».', answer: 'Perjalanan itu panjang.', explanation: 'Perjalanan se refiere al viaje o recorrido.' },
                                        { vocabId: 'v242', type: 'listen', prompt: 'Escucha y escribe la palabra que significa «reglamento».', answer: 'Peraturan', explanation: 'Peraturan es la forma ya existente del inventario y se reutiliza sin crear un ID nuevo.' }
                                    ]
                                },
                                {
                                    title: '3. Pertemuan frente a penemuan',
                                    objective: 'Distingue un encuentro o reunión de un descubrimiento y relaciona cada forma con su origen léxico.',
                                    grammar: 'Pertemuan se relaciona con bertemu y nombra un encuentro o reunión. Penemuan se relaciona con menemukan y nombra un descubrimiento o hallazgo. La semejanza formal no implica el mismo significado.',
                                    vocabIds: ['b2u7_penemuan'],
                                    reviewVocabIds: ['a2u15_pertemuan', 'b2u7_pembelian'],
                                    exercises: [
                                        { vocabId: 'a2u15_pertemuan', type: 'mc', prompt: '¿Cuál palabra nombra un encuentro o reunión?', options: ['Pertemuan', 'Penemuan', 'Pengiriman'], answer: 0, explanation: 'Pertemuan nombra un encuentro o reunión.' },
                                        { vocabId: 'b2u7_penemuan', type: 'translate_es_id', prompt: 'Traduce al indonesio: «El descubrimiento de los expertos fue publicado en una revista científica».', answer: 'Penemuan para ahli itu diterbitkan dalam jurnal ilmiah.', explanation: 'Penemuan nombra el descubrimiento y conserva el contexto informativo aprobado.' },
                                        { vocabId: 'b2u7_penemuan', type: 'order', prompt: 'Ordena para formar una oración completa.', words: ['para ahli itu', 'diterbitkan', 'Penemuan', 'dalam jurnal ilmiah'], correctOrder: ['Penemuan', 'para ahli itu', 'diterbitkan', 'dalam jurnal ilmiah'], explanation: 'La oración completa presenta penemuan como el descubrimiento que fue publicado.' }
                                    ]
                                },
                                {
                                    title: '4. Nominalizaciones en textos informativos',
                                    objective: 'Identifica nominalizaciones en información sobre producción, movimiento y procesos, sin traducir el patrón de forma automática.',
                                    grammar: 'En un texto informativo, una nominalización puede funcionar como sujeto, tema o resultado. Pembuatan nombra una elaboración; pergerakan puede nombrar un movimiento o proceso colectivo; pembelian y pengiriman permiten reconocer acciones nominalizadas en contextos prácticos.',
                                    vocabIds: ['b2u7_pembuatan', 'b2u7_pergerakan'],
                                    reviewVocabIds: ['b2u7_pembelian', 'b2u7_pengiriman'],
                                    exercises: [
                                        { vocabId: 'b2u7_pembuatan', type: 'mc', prompt: 'En «Pembuatan krupuk ini memakan waktu tiga hari», ¿qué significa pembuatan?', options: ['Elaboración o fabricación', 'Encuentro', 'Reglamento'], answer: 0, explanation: 'Pembuatan nombra el proceso de elaborar o fabricar algo.' },
                                        { vocabId: 'b2u7_pergerakan', type: 'translate_es_id', prompt: 'Traduce al indonesio: «El movimiento de las mujeres en Java fue impulsado por Ibu Kartini».', answer: 'Pergerakan kaum wanita di Jawa dipelopori oleh Ibu Kartini.', explanation: 'Pergerakan nombra el movimiento en el contexto histórico indicado.' },
                                        { vocabId: 'b2u7_pengiriman', type: 'write', prompt: 'Escribe una oración informativa usando pengiriman para hablar de un envío. Usa solo vocabulario ya estudiado.', hint: 'Modelo: «Pengiriman barang-barang dilakukan dengan truk-truk».', modelAnswer: 'Pengiriman barang-barang dilakukan dengan truk-truk.', explanation: 'La producción guiada reutiliza pengiriman en una oración completa y coherente.' }
                                    ]
                                },
                                {
                                    title: '5. Integración y producción guiada',
                                    objective: 'Integra las nominalizaciones aprobadas en lectura y producción, diferenciando acción, proceso, evento y relación.',
                                    grammar: 'La integración recupera pembelian, pengiriman, pembuatan, penemuan y pergerakan junto con pertemuan, perjalanan y peraturan ya existentes. La meta es elegir la palabra convencional adecuada al contexto, no formar nominalizaciones nuevas por analogía.',
                                    vocabIds: ['b2u7_pembelian', 'b2u7_pengiriman', 'b2u7_pembuatan', 'b2u7_penemuan', 'b2u7_pergerakan'],
                                    reviewVocabIds: ['a2u15_pertemuan', 'a2u14_perjalanan', 'v242'],
                                    exercises: [
                                        { vocabId: 'b2u7_pembelian', type: 'mc', prompt: '¿Qué opción completa mejor «___ tiket untuk masuk ke tempat wisata itu dapat dilakukan pagi hari»?', options: ['Pembelian', 'Pertemuan', 'Penemuan'], answer: 0, explanation: 'Pembelian nombra la compra de los billetes o entradas.' },
                                        { vocabId: 'b2u7_pergerakan', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Pergerakan kaum wanita di Jawa dipelopori oleh Ibu Kartini.', explanation: 'La escucha integra pergerakan en un contexto histórico completo.' },
                                        { vocabId: 'a2u15_pertemuan', type: 'translate_es_id', prompt: 'Traduce al indonesio: «La reunión duró dos horas».', answer: 'Pertemuan itu berlangsung selama dua jam.', explanation: 'Pertemuan se reutiliza como forma ya estudiada y no recibe un ID nuevo.' },
                                        { vocabId: 'b2u7_penemuan', type: 'write', prompt: 'Escribe dos oraciones breves: una sobre un encuentro y otra sobre un descubrimiento. Usa pertemuan y penemuan y no inventes vocabulario nuevo.', hint: 'Modelo: «Pertemuan itu berlangsung selama dua jam. Penemuan para ahli itu diterbitkan dalam jurnal ilmiah».', modelAnswer: 'Pertemuan itu berlangsung selama dua jam. Penemuan para ahli itu diterbitkan dalam jurnal ilmiah.', explanation: 'La producción final contrasta explícitamente encuentro y descubrimiento.' }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b2_u8',
                            title: 'Unidad 8: Nominalizaciones con ke-...-an',
                            desc: 'Interpreta nominalizaciones abstractas y de predicados complejos con ke-...-an, y distingue su función mediante el contexto.',
                            grammar: 'Ke-...-an no tiene una traducción única. En esta unidad se estudian nombres de cualidad, estado, evento, institución y colectivo, además de nominalizaciones que contienen negación o material verbal interno. Las formas aprobadas se aprenden como palabras y construcciones documentadas; no se presenta el patrón complejo como una regla productiva libre.',
                            vocab: [
                                { id: 'b2u8_kekotoran', idn: 'Kekotoran', esp: 'Suciedad', ex: 'Kekotoran pada pakaian itu sulit dihilangkan.', exEsp: 'La suciedad de esa ropa es difícil de quitar.' },
                                { id: 'b2u8_kedatangan', idn: 'Kedatangan', esp: 'Llegada', ex: 'Kedatangan tamu membuat keluarga itu senang.', exEsp: 'La llegada de los invitados alegró a esa familia.' },
                                { id: 'b2u8_kementerian', idn: 'Kementerian', esp: 'Ministerio', ex: 'Kementerian itu berada di Jakarta.', exEsp: 'Ese ministerio está en Yakarta.' },
                                { id: 'b2u8_kepulauan', idn: 'Kepulauan', esp: 'Archipiélago', ex: 'Kepulauan itu terdiri atas banyak pulau kecil.', exEsp: 'Ese archipiélago está formado por muchas islas pequeñas.' },
                                { id: 'b2u8_ketidakadilan', idn: 'Ketidakadilan', esp: 'Injusticia', ex: 'Ketidakadilan membuat banyak orang marah.', exEsp: 'La injusticia enfadó a muchas personas.' },
                                { id: 'b2u8_kesalahpahaman', idn: 'Kesalahpahaman', esp: 'Malentendido', ex: 'Kesalahpahaman itu membuat mereka tidak berbicara.', exEsp: 'Ese malentendido hizo que no hablaran.' },
                                { id: 'b2u8_keingintahuan', idn: 'Keingintahuan', esp: 'Curiosidad', ex: 'Keingintahuan anak itu membuatnya banyak bertanya.', exEsp: 'La curiosidad de ese niño hizo que preguntara mucho.' },
                                { id: 'b2u8_keberuntungan', idn: 'Keberuntungan', esp: 'Suerte; fortuna', ex: 'Keberuntungan tidak selalu menentukan hasil akhir.', exEsp: 'La suerte no siempre determina el resultado final.' }
                            ],
                            exercises: [],
                            lessons: [
                                { title: '1. Cualidad, evento, institución y colectivo', objective: 'Reconoce cuatro usos de ke-...-an y los interpreta como palabras completas dentro de oraciones.', grammar: 'Kekotoran, kedatangan, kementerian y kepulauan representan, respectivamente, un estado/cualidad, un evento, una institución y un colectivo geográfico.', vocabIds: ['b2u8_kekotoran','b2u8_kedatangan','b2u8_kementerian','b2u8_kepulauan'], reviewVocabIds: [], exercises: [
                                    { vocabId: 'b2u8_kekotoran', type: 'mc', prompt: 'En «Kekotoran pada pakaian itu sulit dihilangkan», ¿qué es difícil de quitar?', options: ['La suciedad de la ropa','La llegada de los invitados','El ministerio de Yakarta'], answer: 0, explanation: 'Kekotoran nombra la suciedad o estado de estar sucio.' },
                                    { vocabId: 'b2u8_kedatangan', type: 'translate_es_id', prompt: 'Traduce al indonesio: «La llegada de los invitados alegró a esa familia».', answer: 'Kedatangan tamu membuat keluarga itu senang.', explanation: 'Kedatangan nombra el evento de la llegada.' },
                                    { vocabId: 'b2u8_kepulauan', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kepulauan itu terdiri atas banyak pulau kecil.', explanation: 'Kepulauan se interpreta como un colectivo geográfico: un archipiélago.' }
                                ] },
                                { title: '2. Dominios complejos con negación y material interno', objective: 'Reconoce nominalizaciones que contienen material interno más complejo y evita tratarlas como bases simples.', grammar: 'Ketidakadilan contiene negación; kesalahpahaman y keingintahuan contienen material interno; keberuntungan incorpora una base con ber-. Las cuatro formas son construcciones documentadas.', vocabIds: ['b2u8_ketidakadilan','b2u8_kesalahpahaman','b2u8_keingintahuan','b2u8_keberuntungan'], reviewVocabIds: [], exercises: [
                                    { vocabId: 'b2u8_ketidakadilan', type: 'mc', prompt: '¿Qué palabra completa mejor «___ membuat banyak orang marah»?', options: ['Ketidakadilan','Kementerian','Kepulauan'], answer: 0, explanation: 'Ketidakadilan significa injusticia y funciona como el sujeto de la oración.' },
                                    { vocabId: 'b2u8_kesalahpahaman', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Ese malentendido hizo que no hablaran».', answer: 'Kesalahpahaman itu membuat mereka tidak berbicara.', explanation: 'Kesalahpahaman nombra el malentendido que provoca la situación descrita.' },
                                    { vocabId: 'b2u8_keingintahuan', type: 'order', prompt: 'Ordena la oración: «La curiosidad de ese niño hizo que preguntara mucho».', words: ['Keingintahuan anak itu','membuatnya banyak bertanya.'], correctOrder: ['Keingintahuan anak itu','membuatnya banyak bertanya.'], explanation: 'La nominalización funciona como sujeto de la oración completa.' }
                                ] },
                                { title: '3. Elegir la interpretación por el contexto', objective: 'Distingue qué tipo de nominalización expresa cada forma y usa el contexto para evitar equivalencias mecánicas.', grammar: 'El contexto de la oración y el significado convencional de cada palabra permiten decidir la interpretación adecuada.', vocabIds: ['b2u8_kementerian','b2u8_kedatangan','b2u8_keberuntungan'], reviewVocabIds: ['b2u8_kekotoran','b2u8_ketidakadilan'], exercises: [
                                    { vocabId: 'b2u8_kementerian', type: 'mc', prompt: 'En «Kementerian itu berada di Jakarta», ¿qué tipo de entidad se menciona?', options: ['Una institución','Un evento','Una cualidad'], answer: 0, explanation: 'Kementerian significa ministerio y nombra una institución o ámbito.' },
                                    { vocabId: 'b2u8_kedatangan', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kedatangan tamu membuat keluarga itu senang.', explanation: 'El contexto presenta kedatangan como el evento de llegada de los invitados.' },
                                    { vocabId: 'b2u8_keberuntungan', type: 'translate_es_id', prompt: 'Traduce al indonesio: «La suerte no siempre determina el resultado final».', answer: 'Keberuntungan tidak selalu menentukan hasil akhir.', explanation: 'Keberuntungan nombra la suerte o fortuna en una afirmación general.' }
                                ] },
                                { title: '4. Alcance y límites de los dominios complejos', objective: 'Relaciona la estructura interna de las formas aprobadas con su significado sin convertirla en una regla ilimitada.', grammar: 'Las formas aprobadas muestran que una nominalización puede contener material interno distinto, pero esto no autoriza a insertar libremente objetos o cualquier prefijo dentro de ke-...-an.', vocabIds: ['b2u8_ketidakadilan','b2u8_kesalahpahaman','b2u8_keingintahuan','b2u8_keberuntungan'], reviewVocabIds: ['b2u8_kementerian','b2u8_kepulauan'], exercises: [
                                    { vocabId: 'b2u8_kesalahpahaman', type: 'mc', prompt: '¿Qué interpretación corresponde a «Kesalahpahaman itu membuat mereka tidak berbicara»?', options: ['Ese malentendido hizo que no hablaran','Ese archipiélago está en Yakarta','La llegada alegró al ministerio'], answer: 0, explanation: 'La oración muestra kesalahpahaman como el malentendido que desencadena la situación.' },
                                    { vocabId: 'b2u8_keingintahuan', type: 'order', prompt: 'Ordena la oración completa.', words: ['Keingintahuan anak itu','membuatnya banyak bertanya.'], correctOrder: ['Keingintahuan anak itu','membuatnya banyak bertanya.'], explanation: 'La forma aprobada funciona como sujeto y conserva el material interno de su significado.' },
                                    { vocabId: 'b2u8_kepulauan', type: 'write', prompt: 'Escribe una oración breve usando kepulauan. Usa como modelo la oración aprobada: «Kepulauan itu terdiri atas banyak pulau kecil».', hint: 'Puedes reutilizar el modelo aprobado o escribir una variación mínima con el mismo significado.', modelAnswer: 'Kepulauan itu terdiri atas banyak pulau kecil.', explanation: 'La producción es guiada y reutiliza una forma ya aprobada.' }
                                ] },
                                { title: '5. Integración y reformulación guiada', objective: 'Integra las ocho formas aprobadas y relaciona nominalizaciones compactas con su interpretación contextual.', grammar: 'La meta es reconocer e interpretar formas documentadas y reformular su significado, no producir nuevas palabras por analogía.', vocabIds: ['b2u8_kekotoran','b2u8_kedatangan','b2u8_kementerian','b2u8_kepulauan','b2u8_ketidakadilan','b2u8_kesalahpahaman','b2u8_keingintahuan','b2u8_keberuntungan'], reviewVocabIds: [], exercises: [
                                    { vocabId: 'b2u8_kekotoran', type: 'mc', prompt: '¿Cuál palabra nombra la suciedad de una prenda?', options: ['Kekotoran','Kedatangan','Kementerian'], answer: 0, explanation: 'Kekotoran nombra la suciedad.' },
                                    { vocabId: 'b2u8_kepulauan', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Ese archipiélago está formado por muchas islas pequeñas».', answer: 'Kepulauan itu terdiri atas banyak pulau kecil.', explanation: 'Kepulauan nombra el colectivo geográfico.' },
                                    { vocabId: 'b2u8_keingintahuan', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Keingintahuan anak itu membuatnya banyak bertanya.', explanation: 'La escucha recupera una nominalización de dominio complejo en contexto completo.' },
                                    { vocabId: 'b2u8_keberuntungan', type: 'write', prompt: 'Reformula de manera guiada el significado de «Keberuntungan tidak selalu menentukan hasil akhir» en español, sin añadir causas ni agentes.', hint: 'Modelo: «La suerte no siempre determina el resultado final».', modelAnswer: 'La suerte no siempre determina el resultado final.', explanation: 'La reformulación conserva el significado de la oración aprobada sin añadir información.' }
                                ] }
                            ]
                        },
{
                            id: 'b2_u9',
                            title: 'Unidad 9: Construcciones verbales con -nya en textos formales',
                            desc: 'Interpreta el patrón verbal con -nya mediante el complemento, la voz y el contexto; distingue el uso pronominal y evita equivalencias automáticas.',
                            grammar: 'El sufijo -nya tiene varios usos. En esta unidad se estudia un patrón verbal escrito/formal debatido en la bibliografía: algunos análisis lo tratan como nominalización y Grangé (2015) propone una cláusula nominal subordinada, con frecuencia causal. La interpretación depende de la estructura completa, el complemento nominal, la voz y el contexto; -nya no significa por sí solo «porque». Los guiones de los fragmentos indican segmentación morfológica de la fuente, no ortografía corriente. No se generaliza el patrón a cualquier verbo.',
                            vocab: [],
                            exercises: [],
                            lessons: [
                                {
                                    title: '1. -nya pronominal y patrón verbal con complemento',
                                    objective: 'Distingue el -nya pronominal de una construcción verbal con complemento nominal.',
                                    grammar: 'Contrasta los dos fragmentos aprobados: «di-tolak-nya» y «di-tolak-nya banding Hartono». En el primero aparece el uso pronominal de -nya, que puede representar al agente de la voz de paciente; en el segundo, banding Hartono es el complemento nominal que cambia el análisis. No decidas por la forma aislada.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { type: 'mc', prompt: 'En el primer fragmento de esta lección, ¿qué función puede tener -nya?', options: ['Pronombre de tercera persona que representa al agente','Sufijo que siempre significa «porque»','Marca obligatoria de tiempo pasado'], answer: 0, explanation: 'El primer caso admite la lectura pronominal: -nya representa al agente de la acción en voz de paciente.' },
                                        { type: 'mc', prompt: '¿Qué elemento del segundo fragmento ayuda a reconocer el patrón verbal con complemento?', options: ['El complemento nominal banding Hartono','Un marcador de tiempo pasado','Una conjunción equivalente a «porque»'], answer: 0, explanation: 'La presencia y función del complemento nominal permite distinguir el segundo análisis del uso pronominal.' },
                                        { type: 'fill', prompt: 'Parafrasea en español la lectura del segundo fragmento: «el hecho de que se rechazara la apelación de Hartono».', answer: 'La apelación de Hartono fue rechazada.', answerLanguage: 'es', direction: 'id→es', explanation: 'La paráfrasis conserva el evento y su complemento; no convierte -nya en una palabra española fija.' }
                                    ]
                                },
                                {
                                    title: '2. Voz de paciente, complemento y agente',
                                    objective: 'Reconoce cómo se ordenan el verbo con -nya, el complemento y el agente introducido por oleh.',
                                    grammar: 'El quinto fragmento aprobado presenta una construcción en voz de paciente, seguida por el complemento que identifica lo rechazado y por el agente introducido con oleh. La actividad de ordenación conserva únicamente el fragmento fuente; los guiones muestran segmentación morfológica.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { type: 'mc', prompt: 'En el quinto fragmento, ¿qué papel cumple el grupo introducido por oleh?', options: ['Identifica al agente de la acción','Nombra el objeto rechazado','Marca el tiempo pasado'], answer: 0, explanation: 'Oleh introduce al agente en la construcción de voz de paciente.' },
                                        { type: 'order', prompt: 'Reconstruye el fragmento fuente aprobado respetando su orden.', words: ['di-tolak-nya','cabai Indonesia','oleh pasar Taiwan'], correctOrder: ['di-tolak-nya','cabai Indonesia','oleh pasar Taiwan'], explanation: 'El orden conserva verbo en voz de paciente + -nya + complemento nominal + agente con oleh.' },
                                        { type: 'fill', prompt: 'Parafrasea en español el sentido global del quinto fragmento.', answer: 'El mercado taiwanés rechazó el chile indonesio.', answerLanguage: 'es', direction: 'id→es', explanation: 'La paráfrasis mantiene el elemento rechazado y el agente sin añadir información temporal.' }
                                    ]
                                },
                                {
                                    title: '3. Leer la relación entre cláusulas',
                                    objective: 'Interpreta una relación causal a partir de la construcción completa, no del sufijo aislado.',
                                    grammar: 'El tercer fragmento aprobado es «di-per-parah oleh buruk-nya aturan». La expresión buruk-nya aturan se interpreta en el contexto del artículo como la mala condición de una normativa; la relación causal se obtiene de la oración y su contexto, no de una equivalencia fija de -nya.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { type: 'mc', prompt: 'Según el contexto descrito para el tercer fragmento, ¿qué agrava la situación?', options: ['La mala calidad de la normativa','La llegada de un agente','El paso del tiempo'], answer: 0, explanation: 'El contexto relaciona la situación agravada con la deficiencia de la normativa.' },
                                        { type: 'fill', prompt: 'Parafrasea en español la relación expresada en el tercer fragmento.', answer: 'La situación se agrava por la mala calidad de la normativa.', answerLanguage: 'es', direction: 'id→es', explanation: 'La traducción expresa la relación del contexto; no asigna a -nya el significado aislado de «por» o «porque».' },
                                        { type: 'mc', prompt: '¿Qué conclusión sobre -nya es correcta?', options: ['Su interpretación depende de la construcción y del contexto','Siempre funciona como conjunción causal','Siempre convierte cualquier verbo en un sustantivo'], answer: 0, explanation: 'La unidad presenta un patrón contextual y debatido, no una regla productiva sin restricciones.' }
                                    ]
                                },
                                {
                                    title: '4. Cantidad y complemento nominal',
                                    objective: 'Interpreta banyak-nya junto con el complemento y la información contextual.',
                                    grammar: 'El cuarto fragmento aprobado es «di-picu banyak-nya penduduk Jakarta». El artículo lo sitúa en un contexto donde el gran número de habitantes de Yakarta que pasan sus vacaciones en Bandung desencadena un problema. La lectura depende de banyak-nya y su complemento, no de -nya aislado.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { type: 'mc', prompt: 'En el cuarto fragmento, ¿qué expresa banyak-nya penduduk Jakarta?', options: ['La gran cantidad de habitantes de Yakarta','El rechazo de un mercado','La identidad del agente que rechaza'], answer: 0, explanation: 'Banyak-nya se interpreta con el complemento nominal penduduk Jakarta: la gran cantidad de habitantes de Yakarta.' },
                                        { type: 'fill', prompt: 'Parafrasea en español el sentido contextual del cuarto fragmento.', answer: 'El problema fue desencadenado por la gran cantidad de habitantes de Yakarta.', answerLanguage: 'es', direction: 'id→es', explanation: 'La paráfrasis recoge la relación contextual descrita por la fuente sin convertir -nya en una conjunción.' },
                                        { type: 'mc', prompt: '¿Qué ayuda a interpretar el fragmento?', options: ['El núcleo de cantidad y el complemento nominal','La presencia de -nya por sí sola','Una supuesta regla de pasado'], answer: 0, explanation: 'El grupo completo y su contexto determinan la lectura.' }
                                    ]
                                },
                                {
                                    title: '5. Integración y explicación del análisis',
                                    objective: 'Justifica una interpretación con indicios sintácticos y contextuales, y reformula el sentido sin añadir información.',
                                    grammar: 'Integra los cinco fragmentos aprobados de las lecciones anteriores. La bibliografía discute si el patrón se entiende mejor como nominalización o subordinación; Grangé (2015) defiende el segundo análisis. La unidad presenta esa propuesta como análisis académico, no como consenso definitivo ni como descripción de toda variedad del indonesio.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { type: 'mc', prompt: '¿Qué contraste central muestran los dos primeros fragmentos?', options: ['-nya pronominal frente a una construcción con complemento nominal','Presente frente a futuro','Voz de actor frente a una oración sin verbo'], answer: 0, explanation: 'La forma superficial puede parecer similar, pero la función de -nya y la presencia del complemento cambian el análisis.' },
                                        { type: 'mc', prompt: '¿Cuál es la manera más segura de interpretar el patrón estudiado?', options: ['Examinar complemento, voz, orden y contexto','Traducir -nya siempre como «porque»','Aplicar la forma libremente a cualquier verbo'], answer: 0, explanation: 'El patrón se documenta con restricciones y debe leerse en su construcción completa.' },
                                        { type: 'fill', prompt: 'Parafrasea en español la idea central: la interpretación de -nya depende de la construcción y del contexto.', answer: 'La interpretación de -nya depende de la construcción y del contexto.', answerLanguage: 'es', direction: 'id→es', explanation: 'La interpretación depende de la estructura y del contexto discursivo.' },
                                        { type: 'write', answerLanguage: 'es', direction: 'id→es', prompt: 'Explica en español, en dos o tres oraciones, cómo distingues el -nya pronominal del patrón verbal con complemento.', hint: 'Menciona al menos dos indicios: función del agente, presencia del complemento nominal, voz de paciente u orden de los constituyentes. No inventes una oración nueva en indonesio.', modelAnswer: 'El -nya pronominal puede representar al agente de una acción en voz de paciente. En el patrón verbal estudiado, la presencia y la función del complemento nominal, junto con la voz y el contexto, permiten reconocer otra estructura.', explanation: 'La respuesta es una paráfrasis analítica en español. Se evalúa mediante autoevaluación guiada, no como certificación lingüística.' }
                                    ]
                                }
                            ]
                        }
];
units.forEach((unit,index)=>{ unit.unitNumber=7+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2=root.GUARDI_CURRICULUM_BLOCKS.id.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2['07-09']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
