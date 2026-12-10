(function(root){
'use strict';
const units = [
{
                            id: 'b2_u1',
                            title: 'Unidad 1: Voz, agente y foco discursivo',
                            desc: 'Elegir entre meN- y di- para mantener o cambiar el punto de partida de un texto.',
                            grammar: 'La activa con meN- presenta al agente como sujeto: “Ana membaca buku”. La pasiva con di- coloca en primer plano aquello que recibe la acción: “Buku dibaca oleh Ana”. Oleh puede introducir al agente, pero no es obligatorio: “Buku dibaca” sigue expresando la acción sobre el libro sin identificar quién la realiza. La elección depende del foco y de la continuidad del discurso; no cambia por sí sola el tiempo ni el aspecto.',
                            vocab: [
                                { id: 'v211', idn: 'Membaca', esp: 'Leer (forma activa)', ex: 'Ana membaca buku.', exEsp: 'Ana lee un libro.' },
                                { id: 'v212', idn: 'Menulis', esp: 'Escribir (forma activa)', ex: 'Rina menulis surat.', exEsp: 'Rina escribe una carta.' },
                                { id: 'v213', idn: 'Menjual', esp: 'Vender (forma activa)', ex: 'Mereka menjual buah.', exEsp: 'Ellos venden fruta.' },
                                { id: 'v214', idn: 'Mengajar', esp: 'Enseñar (forma activa)', ex: 'Guru mengajar murid.', exEsp: 'El profesor enseña al alumno.' },
                                { id: 'v8', idn: 'Dibaca', esp: 'Leído/a; se lee', ex: 'Buku dibaca oleh Rina.', exEsp: 'El libro es leído por Rina.' },
                                { id: 'b1v001', idn: 'Ditulis', esp: 'Escrito/a; se escribe', ex: 'Surat ditulis oleh Rina.', exEsp: 'La carta es escrita por Rina.' },
                                { id: 'b1v002', idn: 'Dijual', esp: 'Vendido/a; se vende', ex: 'Buah dijual di pasar.', exEsp: 'La fruta se vende en el mercado.' },
                                { id: 'b1v003', idn: 'Diajar', esp: 'Enseñado/a; recibe enseñanza', ex: 'Murid diajar oleh guru.', exEsp: 'El alumno recibe enseñanza del profesor.' },
                                { id: 'b1v004', idn: 'Oleh', esp: 'Por (agente en una pasiva)', ex: 'Buku dibaca oleh Ana.', exEsp: 'El libro es leído por Ana.' }
                            ],
                            exercises: [],
                            lessons: [
                                {
                                    title: 'Mismo acontecimiento, distinto punto de partida',
                                    objective: 'Contrasta activa y pasiva e identifica quién realiza la acción y qué elemento la recibe.',
                                    grammar: 'La activa presenta al agente como sujeto. La pasiva coloca al participante afectado al principio. La acción y sus participantes se mantienen aunque cambie el foco.',
                                    vocabIds: [],
                                    reviewVocabIds: ['v211', 'v212', 'v213', 'v214', 'v8', 'b1v001', 'b1v002', 'b1v003', 'b1v004'],
                                    exercises: [
                                        { vocabId: 'v8', type: 'mc', prompt: 'En «Buku dibaca oleh Ana», ¿qué elemento recibe la acción?', options: ['Buku (el libro)', 'Ana', 'Oleh'], answer: 0, explanation: 'Buku es lo que se lee; Ana es quien realiza la acción.' },
                                        { vocabId: 'v211', type: 'mc', prompt: '¿Qué oración expresa el mismo acontecimiento que «Buku dibaca oleh Ana»?', options: ['Ana membaca buku.', 'Buku membaca Ana.', 'Ana dibaca buku.'], answer: 0, explanation: 'Ana membaca buku conserva los participantes: Ana lee y buku recibe la acción.' },
                                        { vocabId: 'v211', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Ana lee un libro».', answer: 'Ana membaca buku.', explanation: 'Membaca presenta a Ana como agente y buku como aquello que se lee.' },
                                        { vocabId: 'b1v001', type: 'order', prompt: 'Ordena la oración: «La carta es escrita por Rina».', words: ['Surat', 'ditulis', 'oleh', 'Rina.'], correctOrder: ['Surat', 'ditulis', 'oleh', 'Rina.'], explanation: 'La carta ocupa el primer plano; oleh introduce a Rina como agente.' },
                                        { vocabId: 'b1v003', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Murid diajar oleh guru.', explanation: 'Murid recibe la enseñanza y guru realiza la acción.' }
                                    ]
                                },
                                {
                                    title: 'Agente explícito u omitido',
                                    objective: 'Interpreta cuándo se menciona al agente con oleh y cuándo queda sin expresar.',
                                    grammar: 'Oleh puede introducir al agente en una pasiva, pero no es obligatorio. Si se omite, la oración sigue presentando al participante afectado y la acción; el contexto puede dejar claro quién actúa.',
                                    vocabIds: [],
                                    reviewVocabIds: ['v8', 'b1v001', 'b1v002', 'b1v003', 'b1v004'],
                                    exercises: [
                                        { vocabId: 'v8', type: 'mc', prompt: 'En «Buku dibaca», ¿qué información queda sin expresar?', options: ['Quién realiza la acción', 'Qué recibe la acción', 'Que ocurre una lectura'], answer: 0, explanation: 'Buku sigue siendo lo que se lee; no se identifica al agente.' },
                                        { vocabId: 'b1v004', type: 'mc', prompt: '¿Qué función cumple «oleh» en «Buku dibaca oleh Ana»?', options: ['Introduce al agente', 'Indica el lugar', 'Marca el tiempo pasado'], answer: 0, explanation: 'Oleh introduce a Ana como quien realiza la acción en esta pasiva.' },
                                        { vocabId: 'b1v002', type: 'translate_es_id', prompt: 'Traduce: «La fruta se vende en el mercado».', answer: 'Buah dijual di pasar.', explanation: 'Dijual es la forma pasiva; di pasar indica el lugar.' },
                                        { vocabId: 'v8', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Buku dibaca oleh Ana.', explanation: 'Oleh Ana expresa quién realiza la lectura.' },
                                        { vocabId: 'b1v001', type: 'write', prompt: 'Transforma «Rina menulis surat» en una pasiva que mantenga explícito al agente.', hint: 'Coloca surat al principio, usa ditulis y añade oleh antes de Rina.', modelAnswer: 'Surat ditulis oleh Rina.', explanation: 'La carta pasa al primer plano y Rina sigue siendo el agente.' }
                                    ]
                                },
                                {
                                    title: 'Continuidad del foco en un texto breve',
                                    objective: 'Elige la voz que mantiene el tema de varias oraciones y justifica el cambio de foco.',
                                    grammar: 'Un texto puede mantener como tema aquello que recibe la acción mediante pasivas sucesivas. La activa vuelve a poner al agente en primer plano. No hay una voz obligatoria: la elección depende de qué información conecta mejor con lo anterior.',
                                    vocabIds: [],
                                    reviewVocabIds: ['v211', 'v212', 'v213', 'v214', 'v8', 'b1v001', 'b1v002', 'b1v003', 'b1v004'],
                                    exercises: [
                                        { vocabId: 'b1v002', type: 'mc', prompt: 'El texto ya trata sobre «buah». ¿Qué oración mantiene ese elemento como punto de partida?', options: ['Buah dijual di pasar.', 'Mereka menjual buah.', 'Guru mengajar murid.'], answer: 0, explanation: 'La pasiva mantiene buah al principio y conserva ese foco.' },
                                        { vocabId: 'v214', type: 'translate_es_id', prompt: 'Traduce: «El profesor enseña al alumno».', answer: 'Guru mengajar murid.', explanation: 'Guru realiza la acción de enseñar y murid la recibe.' },
                                        { vocabId: 'v8', type: 'order', prompt: 'Ordena la oración: «El libro es leído por Ana».', words: ['Buku', 'dibaca', 'oleh', 'Ana.'], correctOrder: ['Buku', 'dibaca', 'oleh', 'Ana.'], explanation: 'Buku es el elemento que recibe la acción y aparece al inicio.' },
                                        { vocabId: 'b1v001', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Surat ditulis oleh Rina.', explanation: 'Surat recibe la acción de escribir y Rina es el agente.' },
                                        { vocabId: 'v211', type: 'write', prompt: 'Escribe un mini texto de tres o cuatro oraciones sobre Ana y un libro. Mantén «buku» como tema en al menos dos oraciones.', hint: 'Puedes empezar con «Ana membaca buku» y continuar con una o dos pasivas con «dibaca».', modelAnswer: 'Ana membaca buku. Buku dibaca oleh Ana. Buku dibaca di rumah.', explanation: 'El texto presenta primero al agente y después mantiene buku como tema mediante la pasiva.' },
                                        { vocabId: 'v212', type: 'write', prompt: 'Reescribe «Rina menulis surat» para poner la carta en primer plano y explica en una frase por qué elegiste esa voz.', hint: 'Usa «Surat ditulis oleh Rina». Después explica en español qué elemento quieres mantener como tema.', modelAnswer: 'Surat ditulis oleh Rina. Pongo la carta en primer plano para mantenerla como tema.', explanation: 'La pasiva coloca surat al inicio y mantiene a Rina como agente explícito.' }
                                    ]
                                },
                                {
                                    title: 'Elegir la voz según el foco',
                                    objective: 'Selecciona activa o pasiva para mantener como punto de partida al agente o al participante afectado en un contexto breve.',
                                    grammar: 'La activa con meN- presenta al agente como sujeto; la pasiva con di- permite mantener al participante afectado al inicio. Primero identifica qué elemento conecta con la oración anterior y después elige la voz.',
                                    vocabIds: ['v211', 'v212', 'v213', 'v214', 'v8', 'b1v001', 'b1v002', 'b1v003', 'b1v004'],
                                    reviewVocabIds: ['v211', 'v212', 'v213', 'v214', 'v8', 'b1v001', 'b1v002', 'b1v003', 'b1v004'],
                                    exercises: [
                                        { vocabId: 'v211', type: 'mc', prompt: 'El diálogo ya trata sobre Ana. ¿Qué opción vuelve a poner a Ana como punto de partida?', options: ['Ana membaca buku.', 'Buku dibaca oleh Ana.', 'Buku dibaca.'], answer: 0, explanation: 'La activa coloca a Ana como sujeto y, por tanto, como punto de partida.' },
                                        { vocabId: 'v8', type: 'mc', prompt: 'El texto ya trata sobre buku. ¿Qué opción mantiene buku al inicio?', options: ['Buku dibaca oleh Ana.', 'Ana membaca buku.', 'Ana mengajar murid.'], answer: 0, explanation: 'La pasiva coloca buku al principio y mantiene ese participante como foco.' },
                                        { vocabId: 'b1v002', type: 'translate_es_id', prompt: 'Traduce: «La fruta se vende en el mercado».', answer: 'Buah dijual di pasar.', explanation: 'Dijual mantiene buah como participante afectado y di pasar añade el lugar.' },
                                        { vocabId: 'b1v001', type: 'order', prompt: 'Ordena: «La carta es escrita por Rina».', words: ['ditulis', 'Rina.', 'Surat', 'oleh'], correctOrder: ['Surat', 'ditulis', 'oleh', 'Rina.'], explanation: 'Surat aparece primero y oleh introduce al agente Rina.' },
                                        { vocabId: 'v214', type: 'write', prompt: 'Escribe dos oraciones sobre un profesor y un alumno: una activa y una pasiva. Mantén el mismo acontecimiento.', hint: 'Puedes usar Guru mengajar murid y Murid diajar oleh guru.', modelAnswer: 'Guru mengajar murid. Murid diajar oleh guru.', explanation: 'Las dos oraciones conservan los mismos participantes y cambian el punto de partida.' }
                                    ]
                                },
                                {
                                    title: 'Consolidar agente, paciente y foco',
                                    objective: 'Recupera de memoria los roles de los participantes y justifica una elección de voz dentro de un mini texto.',
                                    grammar: 'Antes de elegir la construcción, identifica agente, participante afectado y elemento que debe mantenerse conectado con el contexto. La voz organiza el foco; no cambia por sí sola quién realiza la acción.',
                                    vocabIds: ['v211', 'v212', 'v213', 'v214', 'v8', 'b1v001', 'b1v002', 'b1v003', 'b1v004'],
                                    reviewVocabIds: ['v211', 'v212', 'v213', 'v214', 'v8', 'b1v001', 'b1v002', 'b1v003', 'b1v004'],
                                    exercises: [
                                        { vocabId: 'b1v003', type: 'mc', prompt: 'En «Murid diajar oleh guru», ¿quién recibe la enseñanza?', options: ['Murid', 'Guru', 'Oleh'], answer: 0, explanation: 'Murid es el participante afectado; guru es el agente.' },
                                        { vocabId: 'b1v004', type: 'mc', prompt: '¿Qué aporta «oleh» en una pasiva?', options: ['Introduce al agente', 'Marca el lugar', 'Marca el tiempo'], answer: 0, explanation: 'Oleh introduce al participante que realiza la acción.' },
                                        { vocabId: 'v212', type: 'translate_es_id', prompt: 'Traduce: «Rina escribe una carta».', answer: 'Rina menulis surat.', explanation: 'La activa presenta a Rina como agente y surat como participante afectado.' },
                                        { vocabId: 'v8', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Buku dibaca oleh Rina.', explanation: 'Buku recibe la acción y Rina aparece como agente introducido por oleh.' },
                                        { vocabId: 'v213', type: 'write', prompt: 'Escribe un mini texto de tres oraciones sobre fruta. Usa una activa y una pasiva, y explica en español por qué una de ellas mantiene la fruta como foco.', hint: 'Usa menjual y dijual como base.', modelAnswer: 'Mereka menjual buah. Buah dijual di pasar. La segunda mantiene buah como foco.', explanation: 'La producción obliga a recuperar los roles y relacionarlos con la organización del discurso.' }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b2_u2',
                            title: 'Unidad 2: ku- y kau- con participante antepuesto',
                            desc: 'Reconocer el agente pronominal ligado y el foco discursivo cuando el participante afectado aparece en primer plano.',
                            grammar: 'Las formas ku- y kau- se unen al verbo y representan al agente de primera y segunda persona respectivamente. En ejemplos como «Buku itu kubaca» o «Buku itu kaubaca», el participante afectado aparece al inicio y la forma verbal incorpora al agente; la construcción no debe reducirse a una traducción palabra por palabra ni a una etiqueta universal de pasiva. La forma aislada tampoco determina el tiempo o el aspecto.',
                            vocab: [
                                { id: 'b2u2_kubaca', idn: 'Kubaca', esp: 'Lo leo / lo leí (según el contexto)', ex: 'Buku itu kubaca.', exEsp: 'Ese libro lo leo / lo leí, según el contexto.' },
                                { id: 'b2u2_kaubaca', idn: 'Kaubaca', esp: 'Lo lees / lo leíste (según el contexto)', ex: 'Buku itu kaubaca.', exEsp: 'Ese libro lo lees / lo leíste, según el contexto.' },
                                { id: 'b2u2_kutulis', idn: 'Kutulis', esp: 'Lo escribo / lo escribí (según el contexto)', ex: 'Surat itu kutulis.', exEsp: 'Esa carta la escribo / la escribí, según el contexto.' },
                                { id: 'b2u2_kautulis', idn: 'Kautulis', esp: 'Lo escribes / lo escribiste (según el contexto)', ex: 'Surat itu kautulis.', exEsp: 'Esa carta la escribes / la escribiste, según el contexto.' }
                            ],
                            exercises: [],
                            lessons: [
                                {
                                    title: 'Reconocer ku- y kau- como agentes ligados',
                                    objective: 'Identifica la persona del agente y el participante afectado sin confundir el orden superficial con los roles semánticos.',
                                    grammar: 'Ku- representa aquí al agente de primera persona y kau- al agente de segunda persona. Ambos aparecen unidos al verbo y no deben tratarse como simples pronombres independientes pegados mecánicamente a la raíz.',
                                    vocabIds: ['b2u2_kubaca', 'b2u2_kaubaca', 'b2u2_kutulis', 'b2u2_kautulis'],
                                    reviewVocabIds: ['v211', 'v212', 'v8', 'b1v001'],
                                    exercises: [
                                        { vocabId: 'b2u2_kubaca', type: 'mc', prompt: 'En «Buku itu kubaca», ¿quién realiza la acción de leer?', options: ['La persona que habla', 'La persona a la que se habla', 'El libro'], answer: 0, explanation: 'Ku- representa al agente de primera persona: quien habla realiza la lectura.' },
                                        { vocabId: 'b2u2_kaubaca', type: 'mc', prompt: 'En «Buku itu kaubaca», ¿quién realiza la acción de leer?', options: ['La persona que habla', 'La persona a la que se habla', 'El libro'], answer: 1, explanation: 'Kau- representa al agente de segunda persona: la persona a la que se habla realiza la lectura.' },
                                        { vocabId: 'b2u2_kutulis', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Esa carta la escribo / la escribí, según el contexto».', answer: 'Surat itu kutulis.', explanation: 'Kutulis incorpora el agente de primera persona en la forma verbal.' },
                                        { vocabId: 'b2u2_kaubaca', type: 'order', prompt: 'Ordena: «Ese libro lo lees».', words: ['kaubaca.', 'Buku', 'itu'], correctOrder: ['Buku', 'itu', 'kaubaca.'], explanation: 'El participante afectado aparece primero y kaubaca incorpora al agente de segunda persona.' },
                                        { vocabId: 'b2u2_kautulis', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Surat itu kautulis.', explanation: 'Kautulis incorpora al agente de segunda persona y surat itu aparece como participante afectado.' }
                                    ]
                                },
                                {
                                    title: 'Interpretar el foco en contexto',
                                    objective: 'Relaciona el participante antepuesto con el agente ligado y evita inferir tiempo solo por la forma verbal.',
                                    grammar: 'El contexto decide si una traducción española usa presente, pasado u otra paráfrasis apropiada. La construcción pone en primer plano el participante afectado, mientras ku- o kau- identifica al agente pronominal ligado.',
                                    vocabIds: ['b2u2_kubaca', 'b2u2_kaubaca', 'b2u2_kutulis', 'b2u2_kautulis'],
                                    reviewVocabIds: ['v211', 'v212', 'v8', 'b1v001'],
                                    exercises: [
                                        { vocabId: 'b2u2_kubaca', type: 'mc', prompt: 'El diálogo ya trata sobre «buku itu». ¿Qué oración mantiene ese elemento como punto de partida?', options: ['Buku itu kubaca.', 'Aku membaca buku itu.', 'Guru mengajar murid.'], answer: 0, explanation: 'Buku itu aparece al inicio y queda como punto de partida del enunciado.' },
                                        { vocabId: 'b2u2_kutulis', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Esa carta la escribí, según el contexto».', answer: 'Surat itu kutulis.', explanation: 'Kutulis identifica al agente de primera persona; el contexto permite interpretar el tiempo.' },
                                        { vocabId: 'b2u2_kautulis', type: 'order', prompt: 'Ordena: «Esa carta la escribes».', words: ['kautulis.', 'itu', 'Surat'], correctOrder: ['Surat', 'itu', 'kautulis.'], explanation: 'Surat itu ocupa el primer plano y kautulis incorpora al agente de segunda persona.' },
                                        { vocabId: 'b2u2_kaubaca', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Buku itu kaubaca.', explanation: 'La oración presenta buku itu primero y kau- identifica al agente de segunda persona.' },
                                        { vocabId: 'b2u2_kubaca', type: 'write', prompt: 'Explica en una frase quién realiza la acción y qué elemento aparece en primer plano en «Buku itu kubaca».', hint: 'Menciona al agente de primera persona y a buku itu.', modelAnswer: 'Yo realizo la acción y buku itu aparece en primer plano.', explanation: 'La explicación distingue al agente de primera persona del participante afectado antepuesto.' }
                                    ]
                                },
                                {
                                    title: 'Reescribir con guía',
                                    objective: 'Transforma oraciones activas en el patrón estudiado sin cambiar quién realiza la acción ni qué participante queda en primer plano.',
                                    grammar: 'Al pasar de una activa a una construcción con ku- o kau-, conserva los roles semánticos. No añadas un pronombre independiente que duplique al agente ligado y no atribuyas tiempo a la forma por sí sola.',
                                    vocabIds: ['b2u2_kubaca', 'b2u2_kaubaca', 'b2u2_kutulis', 'b2u2_kautulis'],
                                    reviewVocabIds: ['v211', 'v212', 'v8', 'b1v001'],
                                    exercises: [
                                        { vocabId: 'b2u2_kubaca', type: 'mc', prompt: '¿Qué opción conserva el significado de «Aku membaca buku itu» y pone «buku itu» al inicio?', options: ['Buku itu kubaca.', 'Buku itu kaubaca.', 'Buku itu kutulis.', 'Buku itu kautulis.'], answer: 0, explanation: 'Kubaca mantiene al hablante como agente y buku itu como participante afectado antepuesto.' },
                                        { vocabId: 'b2u2_kaubaca', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Ese libro lo lees».', answer: 'Buku itu kaubaca.', explanation: 'Kau- identifica al agente de segunda persona y buku itu queda en primer plano.' },
                                        { vocabId: 'b2u2_kutulis', type: 'order', prompt: 'Ordena: «Esa carta la escribo».', words: ['itu', 'kutulis.', 'Surat'], correctOrder: ['Surat', 'itu', 'kutulis.'], explanation: 'Surat itu se presenta primero y kutulis incorpora al agente de primera persona.' },
                                        { vocabId: 'b2u2_kautulis', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Surat itu kautulis.', explanation: 'Kautulis incorpora al agente de segunda persona y surat itu queda al inicio.' },
                                        { vocabId: 'b2u2_kutulis', type: 'write', prompt: 'Reescribe «Aku menulis surat itu» con el patrón estudiado y explica qué participante queda en primer plano.', hint: 'Usa «Surat itu kutulis». Después indica que surat itu aparece al inicio.', modelAnswer: 'Surat itu kutulis. Surat itu aparece en primer plano.', explanation: 'La transformación conserva al hablante como agente y coloca surat itu al principio.' },
                                        { vocabId: 'b2u2_kautulis', type: 'write', prompt: 'Escribe tres o cuatro oraciones breves sobre una carta que tú y otra persona escriben, usando al menos una forma con ku- y una con kau-.', hint: 'Puedes reutilizar Surat itu kutulis y Surat itu kautulis, pero cambia el contexto para que quede claro quién escribe.', modelAnswer: 'Surat itu kutulis. Surat itu kautulis setelah kamu membacanya. Kami membahas surat itu.', explanation: 'La producción guiada obliga a distinguir al agente de primera y segunda persona y mantiene el participante como tema.' }
                                    ]
                                }
,
                                {
                                    title: 'Contrastar ku- y kau- con las formas anteriores',
                                    objective: 'Distingue el agente de primera y segunda persona y compáralo con activa y pasiva sin cambiar los roles del acontecimiento.',
                                    grammar: 'Ku- y kau- incorporan al agente pronominal en el verbo. Frente a la activa con meN-, el agente no aparece como pronombre independiente en estas construcciones; frente a la pasiva con di-, el participante afectado puede aparecer antepuesto mientras el agente queda incorporado.',
                                    vocabIds: ['b2u2_kubaca', 'b2u2_kaubaca', 'b2u2_kutulis', 'b2u2_kautulis'],
                                    reviewVocabIds: ['v211', 'v212', 'v8', 'b1v001'],
                                    exercises: [
                                        { vocabId: 'b2u2_kubaca', type: 'mc', prompt: '¿Qué construcción expresa «yo» como agente dentro del verbo?', options: ['Buku itu kubaca.', 'Buku itu kaubaca.', 'Buku itu dibaca oleh Ana.'], answer: 0, explanation: 'Ku- identifica al agente de primera persona dentro de kubaca.' },
                                        { vocabId: 'b2u2_kaubaca', type: 'mc', prompt: '¿Qué construcción expresa «tú» como agente dentro del verbo?', options: ['Buku itu kubaca.', 'Buku itu kaubaca.', 'Aku membaca buku itu.'], answer: 1, explanation: 'Kau- identifica al agente de segunda persona dentro de kaubaca.' },
                                        { vocabId: 'b2u2_kutulis', type: 'translate_es_id', prompt: 'Traduce: «Esa carta la escribo yo».', answer: 'Surat itu kutulis.', explanation: 'Kutulis incorpora al agente de primera persona y surat itu queda antepuesto.' },
                                        { vocabId: 'b2u2_kautulis', type: 'order', prompt: 'Ordena: «Esa carta la escribes tú».', words: ['kautulis.', 'itu', 'Surat'], correctOrder: ['Surat', 'itu', 'kautulis.'], explanation: 'Surat itu aparece primero y kautulis incorpora al agente de segunda persona.' },
                                        { vocabId: 'b2u2_kubaca', type: 'write', prompt: 'Explica en español una diferencia entre «Aku membaca buku itu» y «Buku itu kubaca».', hint: 'Indica dónde aparece el agente y qué elemento aparece primero.', modelAnswer: 'En la primera, aku aparece como agente independiente; en la segunda, ku- está unido al verbo y buku itu aparece primero.', explanation: 'La comparación centra la atención en la forma del agente y en el foco.' }
                                    ]
                                },
                                {
                                    title: 'Recuperación espaciada: agente y participante afectado',
                                    objective: 'Recupera ku-/kau- desde el significado y produce la construcción adecuada sin depender de una traducción palabra por palabra.',
                                    grammar: 'Para recuperar la forma, pregunta primero quién actúa y qué participante aparece en primer plano. Después selecciona ku- para primera persona o kau- para segunda persona y comprueba la forma verbal completa.',
                                    vocabIds: ['b2u2_kubaca', 'b2u2_kaubaca', 'b2u2_kutulis', 'b2u2_kautulis'],
                                    reviewVocabIds: ['v211', 'v212', 'v8', 'b1v001'],
                                    exercises: [
                                        { vocabId: 'b2u2_kubaca', type: 'mc', prompt: 'Quieres decir que tú lees el libro y el libro ya es el tema. ¿Qué opción corresponde?', options: ['Buku itu kubaca.', 'Buku itu kaubaca.', 'Buku itu dibaca oleh aku.'], answer: 0, explanation: 'El hablante es el agente: ku- aparece en kubaca.' },
                                        { vocabId: 'b2u2_kaubaca', type: 'mc', prompt: 'Quieres decir que la persona a la que hablas lee el libro y el libro ya es el tema. ¿Qué opción corresponde?', options: ['Buku itu kubaca.', 'Buku itu kaubaca.', 'Aku membaca buku itu.'], answer: 1, explanation: 'La segunda persona se incorpora mediante kau-.' },
                                        { vocabId: 'b2u2_kutulis', type: 'translate_es_id', prompt: 'Traduce: «Esa carta la escribí yo, según el contexto».', answer: 'Surat itu kutulis.', explanation: 'La forma kutulis identifica al agente de primera persona; el tiempo procede del contexto.' },
                                        { vocabId: 'b2u2_kaubaca', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Buku itu kaubaca.', explanation: 'Buku itu es el participante antepuesto y kau- identifica al agente de segunda persona.' },
                                        { vocabId: 'b2u2_kautulis', type: 'write', prompt: 'Escribe dos oraciones: una con ku- y otra con kau-, manteniendo «surat itu» como tema.', hint: 'Usa kutulis y kautulis y deja claro quién escribe en cada oración.', modelAnswer: 'Surat itu kutulis. Surat itu kautulis.', explanation: 'La práctica recupera ambas personas con el mismo participante como punto de partida.' }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b2_u3',
                            title: 'Unidad 3: Integrar voz y foco en contexto',
                            desc: 'Compara activa, pasiva y agente pronominal ligado para seguir el foco sin cambiar los roles de los participantes.',
                            grammar: 'La activa con meN-, la pasiva con di- y las construcciones con ku-/kau- permiten organizar de manera distinta la información. Para interpretarlas, identifica quién realiza la acción, qué participante resulta afectado y qué elemento conecta con el contexto anterior. No son transformaciones mecánicas ni intercambiables en todos los contextos; ku-/kau- tampoco determina por sí solo el tiempo o el aspecto.',
                            vocab: [
                                { id: 'b2u2_kubaca', idn: 'Kubaca', esp: 'Lo leo / lo leí (según el contexto)', ex: 'Buku itu kubaca.', exEsp: 'Ese libro lo leo / lo leí, según el contexto.' },
                                { id: 'b2u2_kaubaca', idn: 'Kaubaca', esp: 'Lo lees / lo leíste (según el contexto)', ex: 'Buku itu kaubaca.', exEsp: 'Ese libro lo lees / lo leíste, según el contexto.' },
                                { id: 'b2u2_kutulis', idn: 'Kutulis', esp: 'Lo escribo / lo escribí (según el contexto)', ex: 'Surat itu kutulis.', exEsp: 'Esa carta la escribo / la escribí, según el contexto.' },
                                { id: 'b2u2_kautulis', idn: 'Kautulis', esp: 'Lo escribes / lo escribiste (según el contexto)', ex: 'Surat itu kautulis.', exEsp: 'Esa carta la escribes / la escribiste, según el contexto.' }
                            ],
                            exercises: [],
                            lessons: [
                                {
                                    title: 'Reconocer quién actúa y qué queda en primer plano',
                                    objective: 'Compara las construcciones de U1 y U2, identifica agente y participante afectado y conserva el acontecimiento al cambiar el punto de partida.',
                                    grammar: 'En una activa como «Ana membaca buku itu», Ana es el agente. En «Buku itu dibaca oleh Ana», el libro queda en primer plano y Ana sigue siendo el agente. En «Buku itu kubaca», el agente es quien habla. La elección depende del contexto.',
                                    vocabIds: ['b2u2_kubaca', 'b2u2_kaubaca', 'b2u2_kutulis', 'b2u2_kautulis'],
                                    reviewVocabIds: ['v211', 'v212', 'v213', 'v214', 'v8', 'b1v001', 'b1v002', 'b1v003', 'b1v004'],
                                    exercises: [
                                        { vocabId: 'v8', type: 'mc', prompt: '¿Qué oración expresa el mismo acontecimiento que «Buku itu dibaca oleh Ana»?', options: ['Ana membaca buku itu.', 'Buku membaca Ana.', 'Ana dibaca buku itu.'], answer: 0, explanation: 'Ana sigue siendo quien lee y buku itu lo que recibe la acción; cambia el punto de partida, no los participantes.' },
                                        { vocabId: 'b2u2_kubaca', type: 'mc', prompt: 'En «Buku itu kubaca», ¿quién realiza la acción?', options: ['La persona que habla', 'La persona a la que se habla', 'El libro'], answer: 0, explanation: 'Ku- identifica al agente de primera persona; buku itu es el participante afectado.' },
                                        { vocabId: 'b1v001', type: 'translate_es_id', prompt: 'Traduce al indonesio: «La carta la escribe Rina».', answer: 'Surat itu ditulis oleh Rina.', explanation: 'La pasiva mantiene surat itu en primer plano y oleh Rina identifica al agente.' },
                                        { vocabId: 'b1v001', type: 'order', prompt: 'Ordena la oración: «La carta es escrita por Rina».', words: ['oleh', 'Surat', 'Rina.', 'itu', 'ditulis'], correctOrder: ['Surat', 'itu', 'ditulis', 'oleh', 'Rina.'], explanation: 'Surat itu aparece como punto de partida y Rina es el agente introducido por oleh.' },
                                        { vocabId: 'b2u2_kaubaca', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Buku itu kaubaca.', explanation: 'Kau- identifica al agente de segunda persona; buku itu aparece antepuesto.' }
                                    ]
                                },
                                {
                                    title: 'Seguir el foco cuando cambia el contexto',
                                    objective: 'Sigue el tema de un diálogo breve y distingue cuándo cambia el agente o el punto de partida sin confundir los roles.',
                                    grammar: 'El elemento inicial suele enlazar con lo que ya se está tratando. La activa puede volver a poner al agente en primer plano; la pasiva o la construcción con ku-/kau- pueden mantener al participante afectado al inicio. La interpretación temporal procede del contexto, no de ku-/kau- por sí solo.',
                                    vocabIds: ['b2u2_kubaca', 'b2u2_kaubaca', 'b2u2_kutulis', 'b2u2_kautulis'],
                                    reviewVocabIds: ['v211', 'v212', 'v213', 'v214', 'v8', 'b1v001', 'b1v002', 'b1v003', 'b1v004'],
                                    exercises: [
                                        { vocabId: 'b2u2_kutulis', type: 'mc', prompt: 'El diálogo ya trata sobre «surat itu». ¿Qué oración mantiene la carta como punto de partida?', options: ['Surat itu kutulis.', 'Aku menulis surat itu.', 'Mereka menjual buah.'], answer: 0, explanation: 'Surat itu ocupa el inicio y ku- identifica al agente de primera persona.' },
                                        { vocabId: 'b2u2_kaubaca', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Ese libro lo lees tú, según el contexto».', answer: 'Buku itu kaubaca.', explanation: 'Kau- representa al agente de segunda persona; el contexto permite elegir la traducción temporal.' },
                                        { vocabId: 'v8', type: 'order', prompt: 'Ordena la oración: «El libro es leído por Ana».', words: ['dibaca', 'Ana.', 'Buku', 'oleh', 'itu'], correctOrder: ['Buku', 'itu', 'dibaca', 'oleh', 'Ana.'], explanation: 'La oración mantiene buku itu como punto de partida y expresa a Ana como agente.' },
                                        { vocabId: 'b2u2_kautulis', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Surat itu kautulis.', explanation: 'Kau- identifica a la persona a la que se habla como agente de la escritura.' },
                                        { vocabId: 'b2u2_kubaca', type: 'write', prompt: 'Explica qué cambia entre «Buku itu kubaca» y «Aku membaca buku itu» y qué participantes se mantienen.', hint: 'Identifica al agente en ambas oraciones y explica qué elemento aparece primero.', modelAnswer: 'En las dos oraciones yo leo el libro. En la primera, buku itu aparece primero y ku- identifica al agente; en la segunda, aku aparece como sujeto.', explanation: 'La respuesta distingue el cambio de organización informativa de los roles semánticos.' }
                                    ]
                                },
                                {
                                    title: 'Reescribir sin cambiar los participantes',
                                    objective: 'Integra los patrones de U1 y U2 en un texto breve y justifica una elección de perspectiva.',
                                    grammar: 'Antes de reescribir, localiza el agente y el participante afectado. Después elige una construcción que encaje con el contexto y comprueba que no has invertido los papeles. No conviertas las tres construcciones en equivalencias universales.',
                                    vocabIds: ['b2u2_kubaca', 'b2u2_kaubaca', 'b2u2_kutulis', 'b2u2_kautulis'],
                                    reviewVocabIds: ['v211', 'v212', 'v213', 'v214', 'v8', 'b1v001', 'b1v002', 'b1v003', 'b1v004'],
                                    exercises: [
                                        { vocabId: 'b2u2_kautulis', type: 'mc', prompt: 'En «Surat itu kautulis», ¿quién es el agente?', options: ['La persona a la que se habla', 'La persona que habla', 'La carta'], answer: 0, explanation: 'Kau- identifica al agente de segunda persona; surat itu es el participante afectado.' },
                                        { vocabId: 'b1v001', type: 'mc', prompt: 'En «Surat itu ditulis oleh Rina», ¿quién realiza la acción?', options: ['Rina', 'Surat itu', 'La persona a la que se habla'], answer: 0, explanation: 'Oleh Rina introduce al agente; surat itu recibe la acción.' },
                                        { vocabId: 'b2u2_kubaca', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Ese libro lo leí yo, según el contexto».', answer: 'Buku itu kubaca.', explanation: 'Ku- identifica al agente de primera persona; el contexto permite interpretar el tiempo.' },
                                        { vocabId: 'b2u2_kutulis', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Surat itu kutulis.', explanation: 'Ku- identifica al agente de primera persona y surat itu aparece en primer plano.' },
                                        { vocabId: 'b2u2_kaubaca', type: 'write', prompt: 'Escribe un mini texto de tres o cuatro oraciones que mantenga un libro como tema y use una forma de U2 y una construcción de U1.', hint: 'Puedes usar «Buku itu kubaca», «Buku itu dibaca oleh Ana» y una activa. Aclara quién realiza cada acción.', modelAnswer: 'Buku itu kubaca kemarin. Buku itu dibaca oleh Ana setelah itu. Ana membaca surat di rumah.', explanation: 'El texto integra los patrones y mantiene claros los agentes de cada oración.' },
                                        { vocabId: 'v212', type: 'write', prompt: 'Reescribe «Rina menulis surat» para poner la carta en primer plano y justifica brevemente la elección.', hint: 'Usa la pasiva con ditulis y conserva a Rina como agente explícito.', modelAnswer: 'Surat itu ditulis oleh Rina. La carta queda como punto de partida y Rina sigue siendo quien escribe.', explanation: 'La transformación conserva los roles semánticos y cambia el punto de partida.' }
                                    ]
                                }
,
                                {
                                    title: 'Elegir una construcción para mantener el tema',
                                    objective: 'Integra activa, pasiva y ku-/kau- para continuar un texto breve sin invertir los roles de los participantes.',
                                    grammar: 'La elección depende de qué elemento debe conectar con el contexto anterior. La activa puede destacar al agente; la pasiva y ku-/kau- pueden mantener un participante afectado al inicio, pero no son equivalentes en todos los contextos.',
                                    vocabIds: ['b2u2_kubaca', 'b2u2_kaubaca', 'b2u2_kutulis', 'b2u2_kautulis'],
                                    reviewVocabIds: ['v211', 'v212', 'v213', 'v214', 'v8', 'b1v001', 'b1v002', 'b1v003', 'b1v004'],
                                    exercises: [
                                        { vocabId: 'v211', type: 'mc', prompt: 'El texto ya trata sobre Ana. ¿Qué opción la mantiene como punto de partida?', options: ['Ana membaca buku itu.', 'Buku itu dibaca oleh Ana.', 'Buku itu kubaca.'], answer: 0, explanation: 'La activa coloca a Ana como sujeto y punto de partida.' },
                                        { vocabId: 'v8', type: 'mc', prompt: 'El texto ya trata sobre buku itu y el agente es Ana. ¿Qué opción mantiene buku itu al inicio?', options: ['Buku itu dibaca oleh Ana.', 'Ana membaca buku itu.', 'Buku itu kubaca.'], answer: 0, explanation: 'La pasiva mantiene buku itu al inicio y conserva a Ana como agente.' },
                                        { vocabId: 'b2u2_kubaca', type: 'mc', prompt: 'El texto ya trata sobre buku itu y el agente es quien habla. ¿Qué opción encaja?', options: ['Buku itu kubaca.', 'Buku itu kaubaca.', 'Ana membaca buku itu.'], answer: 0, explanation: 'Ku- identifica al agente de primera persona y buku itu queda antepuesto.' },
                                        { vocabId: 'b2u2_kaubaca', type: 'translate_es_id', prompt: 'Traduce: «Ese libro lo lees tú».', answer: 'Buku itu kaubaca.', explanation: 'Kau- identifica al agente de segunda persona y buku itu queda en primer plano.' },
                                        { vocabId: 'v212', type: 'write', prompt: 'Escribe tres oraciones sobre una carta usando una activa, una pasiva y una forma con ku- o kau-.', hint: 'Mantén claros el agente y la carta en cada oración.', modelAnswer: 'Rina menulis surat. Surat itu ditulis oleh Rina. Surat itu kutulis setelah itu.', explanation: 'El texto integra las tres organizaciones del foco sin invertir los roles.' }
                                    ]
                                },
                                {
                                    title: 'Síntesis: mantener el foco sin invertir los roles',
                                    objective: 'Combina las construcciones estudiadas en una producción guiada y explica por qué cada elección mantiene el sentido.',
                                    grammar: 'La síntesis exige comprobar dos cosas: quién realiza la acción y qué elemento debe aparecer primero para enlazar con el contexto. Si cambia el foco, deben mantenerse constantes los roles semánticos del acontecimiento que se quiere expresar.',
                                    vocabIds: ['b2u2_kubaca', 'b2u2_kaubaca', 'b2u2_kutulis', 'b2u2_kautulis'],
                                    reviewVocabIds: ['v211', 'v212', 'v213', 'v214', 'v8', 'b1v001', 'b1v002', 'b1v003', 'b1v004'],
                                    exercises: [
                                        { vocabId: 'b1v001', type: 'mc', prompt: 'En «Surat itu ditulis oleh Rina», ¿quién es el agente?', options: ['Rina', 'Surat itu', 'La persona que habla'], answer: 0, explanation: 'Oleh Rina introduce al agente; surat itu recibe la acción.' },
                                        { vocabId: 'b2u2_kautulis', type: 'mc', prompt: 'En «Surat itu kautulis», ¿quién es el agente?', options: ['La persona a la que se habla', 'La persona que habla', 'La carta'], answer: 0, explanation: 'Kau- representa al agente de segunda persona.' },
                                        { vocabId: 'b2u2_kubaca', type: 'translate_es_id', prompt: 'Traduce: «Ese libro lo leo yo, según el contexto».', answer: 'Buku itu kubaca.', explanation: 'Ku- identifica al agente de primera persona y el contexto determina la interpretación temporal.' },
                                        { vocabId: 'v8', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Buku dibaca oleh Ana.', explanation: 'La pasiva mantiene buku como participante afectado y Ana como agente.' },
                                        { vocabId: 'b2u2_kaubaca', type: 'write', prompt: 'Escribe un mini diálogo de cuatro oraciones sobre un libro: usa una activa, una pasiva y al menos una forma con ku- o kau-.', hint: 'Haz que el libro sea el tema en varias respuestas y cambia el agente al menos una vez.', modelAnswer: 'Aku membaca buku itu. Buku itu dibaca oleh Ana. Buku itu kubaca lagi. Buku itu kaubaca juga.', explanation: 'La producción integra los tres patrones y obliga a recuperar quién actúa en cada oración.' }
                                    ]
                                }
                            ]
                        }
];
units.forEach((unit,index)=>{ unit.unitNumber=1+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2=root.GUARDI_CURRICULUM_BLOCKS.id.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2['01-03']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
