(function(root){
'use strict';
const units = [
{
                            id: 'b1_u19',
                            title: 'Unidad 19: concesión — walaupun, meskipun y biarpun',
                            desc: 'Expresa que una situación no impide que ocurra el resultado esperado.',
                            grammar: 'Walaupun y meskipun introducen una concesión: se reconoce un obstáculo, pero el resultado ocurre de todos modos. Ambas son opciones neutrales; meskipun puede sonar algo más medida o escrita. Biarpun también expresa concesión y suele sonar más conversacional o personal. Tetap en la oración principal puede reforzar la idea de «aun así», pero no es obligatorio.',
                            vocab: [
                                { id: 'b1v060', idn: 'Walaupun', esp: 'Aunque; a pesar de que', ex: 'Walaupun hujan, saya tetap pergi.', exEsp: 'Aunque llueve, de todos modos voy.' },
                                { id: 'b1v061', idn: 'Meskipun', esp: 'Aunque; a pesar de que (neutro, algo más formal)', ex: 'Meskipun hujan, saya tetap pulang.', exEsp: 'Aunque llueve, de todos modos vuelvo a casa.' },
                                { id: 'b1v062', idn: 'Biarpun', esp: 'Aunque; incluso si (conversacional)', ex: 'Biarpun rumah jauh, saya tetap datang.', exEsp: 'Aunque la casa esté lejos, de todos modos voy.' }
                            ],
                            lessons: [
                                {
                                    title: 'Walaupun y meskipun',
                                    objective: 'Reconoce una concesión y usa walaupun o meskipun para presentar un obstáculo.',
                                    grammar: 'La concesión reconoce una circunstancia que normalmente favorecería otro resultado, pero afirma que el resultado ocurre igualmente. Walaupun y meskipun pueden introducir una oración completa; si la cláusula aparece primero, se escribe una coma antes del resultado.',
                                    reviewVocabIds: ['b1v056', 'b1v057'],
                                    vocabIds: ['b1v060', 'b1v061'],
                                    exercises: [
                                        { vocabId: 'b1v060', type: 'mc', prompt: '¿Qué relación expresa walaupun en una oración como «Walaupun hujan, saya tetap pergi»?', options: ['Una condición necesaria', 'Una concesión: el resultado ocurre pese al obstáculo', 'Una causa directa'], answer: 1, explanation: 'Walaupun presenta un obstáculo que no impide que ocurra el resultado.' },
                                        { vocabId: 'b1v060', type: 'translate_es_id', prompt: 'Traduce: «Aunque llueve, de todos modos vuelvo a casa».', answer: 'Walaupun hujan, saya tetap pulang.', explanation: 'Walaupun introduce el obstáculo; tetap refuerza que el resultado ocurre aun así.' },
                                        { vocabId: 'b1v060', type: 'order', prompt: 'Ordena: «Aunque llueve, de todos modos vuelvo a casa».', words: ['tetap', 'Walaupun', 'pulang.', 'hujan,', 'saya'], correctOrder: ['Walaupun', 'hujan,', 'saya', 'tetap', 'pulang.'], explanation: 'La cláusula concesiva inicial se separa del resultado con una coma.' },
                                        { vocabId: 'b1v061', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Meskipun hujan, saya tetap pulang.', explanation: 'Meskipun expresa la misma relación concesiva que walaupun.' },
                                        { vocabId: 'b1v061', type: 'write', prompt: 'Escribe dos frases con el mismo sentido general: una con walaupun y otra con meskipun.', hint: 'Usa hujan y tetap; cambia el conector.', modelAnswer: 'Walaupun hujan, saya tetap pulang. Meskipun hujan, saya tetap pergi.', explanation: 'Ambos conectores expresan concesión; meskipun puede sonar algo más medido o escrito.' }
                                    ]
                                },
                                {
                                    title: 'Biarpun y el registro conversacional',
                                    objective: 'Usa biarpun en una concesión de tono conversacional o personal.',
                                    grammar: 'Biarpun comparte la relación concesiva de walaupun y meskipun, pero suele sonar más conversacional, personal o decidido. No significa que el obstáculo sea una condición para el resultado: el resultado se mantiene a pesar de él.',
                                    reviewVocabIds: ['b1v058', 'b1v059', 'b1v060', 'b1v061'],
                                    vocabIds: ['b1v062'],
                                    exercises: [
                                        { vocabId: 'b1v062', type: 'mc', prompt: '¿Qué conector suele sonar más conversacional o personal al expresar una concesión?', options: ['Meskipun', 'Biarpun', 'Jika'], answer: 1, explanation: 'Biarpun es frecuente en expresiones personales y conversacionales.' },
                                        { vocabId: 'b1v062', type: 'translate_es_id', prompt: 'Traduce: «Aunque la casa esté lejos, de todos modos voy».', answer: 'Biarpun rumah jauh, saya tetap datang.', explanation: 'Biarpun presenta la distancia como un obstáculo que no impide ir.' },
                                        { vocabId: 'b1v062', type: 'order', prompt: 'Ordena: «Aunque la casa esté lejos, de todos modos voy».', words: ['saya', 'Biarpun', 'datang.', 'jauh,', 'rumah', 'tetap'], correctOrder: ['Biarpun', 'rumah', 'jauh,', 'saya', 'tetap', 'datang.'], explanation: 'La cláusula con biarpun aparece primero y va seguida de una coma.' },
                                        { vocabId: 'b1v062', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Biarpun rumah jauh, saya tetap datang.', explanation: 'La frase expresa una decisión que se mantiene a pesar de la distancia.' },
                                        { vocabId: 'b1v062', type: 'write', prompt: 'Escribe una frase personal con biarpun y un resultado que se mantiene.', hint: 'Puedes usar rumah jauh y tetap datang.', modelAnswer: 'Biarpun rumah jauh, saya tetap datang.', explanation: 'Biarpun presenta el obstáculo; la oración principal afirma que el resultado se mantiene.' }
                                    ]
                                },

                                {
                                    title: 'Comparar concesiones con un mismo resultado',
                                    objective: 'Reconoce que walaupun y meskipun expresan concesión y pueden presentar el mismo obstáculo.',
                                    grammar: 'Walaupun y meskipun presentan una circunstancia que no impide el resultado. El significado concesivo se mantiene aunque cambie el conector.',
                                    reviewVocabIds: ['b1v060', 'b1v061', 'b1v062'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v060', type: 'mc', prompt: '¿Qué tienen en común walaupun y meskipun?', options: ['Ambos expresan una concesión', 'Ambos expresan un requisito suficiente', 'Ambos introducen una hipótesis imaginaria'], answer: 0, explanation: 'Los dos presentan un obstáculo a pesar del cual ocurre el resultado.' },
                                        { vocabId: 'b1v061', type: 'translate_es_id', prompt: 'Traduce: «Aunque llueve, de todos modos vuelvo a casa».', answer: 'Meskipun hujan, saya tetap pulang.', explanation: 'Meskipun introduce el obstáculo y tetap refuerza la continuidad del resultado.' }
                                    ]
                                },
                                {
                                    title: 'Producir concesiones en contexto',
                                    objective: 'Construye dos frases concesivas y conserva el resultado a pesar del obstáculo.',
                                    grammar: 'Biarpun comparte el sentido concesivo de walaupun y meskipun, pero suele sonar más conversacional o personal.',
                                    reviewVocabIds: ['b1v056', 'b1v057', 'b1v058', 'b1v059', 'b1v060', 'b1v061', 'b1v062'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v062', type: 'order', prompt: 'Ordena: «Aunque la casa esté lejos, de todos modos voy».', words: ['saya', 'Biarpun', 'datang.', 'jauh,', 'rumah', 'tetap'], correctOrder: ['Biarpun', 'rumah', 'jauh,', 'saya', 'tetap', 'datang.'], explanation: 'La cláusula con biarpun presenta el obstáculo antes del resultado.' },
                                        { vocabId: 'b1v060', type: 'write', prompt: 'Escribe dos frases concesivas: una con walaupun y otra con biarpun.', hint: 'Puedes usar hujan, rumah jauh y tetap.', modelAnswer: 'Walaupun hujan, saya tetap pulang. Biarpun rumah jauh, saya tetap datang.', explanation: 'Ambas frases mantienen el resultado a pesar de una circunstancia adversa.' }
                                    ]
                                },
                                {
                                    title: 'Elegir una concesión',
                                    objective: 'Distingue el sentido concesivo y selecciona el conector según el tono.',
                                    grammar: 'Walaupun y meskipun son opciones neutrales; biarpun suele ser más conversacional. En los tres casos, el resultado contradice la consecuencia que normalmente se esperaría del obstáculo. Tetap puede reforzar esa persistencia.',
                                    reviewVocabIds: ['b1v056', 'b1v057', 'b1v058', 'b1v059', 'b1v060', 'b1v061', 'b1v062'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v061', type: 'mc', prompt: '¿Cuál afirmación describe mejor walaupun, meskipun y biarpun?', options: ['Todos expresan una causa', 'Los tres expresan concesión, con diferencias de registro', 'Todos expresan un requisito'], answer: 1, explanation: 'Los tres son concesivos; biarpun tiende a sonar más conversacional.' },
                                        { vocabId: 'b1v061', type: 'translate_es_id', prompt: 'Traduce: «Aunque llueve, seguiremos trabajando».', answer: 'Meskipun hujan, kami akan tetap bekerja.', explanation: 'Meskipun introduce el obstáculo y la cláusula principal expresa el resultado que continúa.' },
                                        { vocabId: 'b1v060', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Walaupun hujan, saya tetap belajar.', explanation: 'Walaupun introduce una circunstancia que no impide que la persona siga estudiando.' },
                                        { vocabId: 'b1v062', type: 'write', prompt: 'Escribe dos frases: una con walaupun o meskipun y otra con biarpun. En ambas, el resultado debe ocurrir a pesar del obstáculo.', hint: 'Puedes usar hujan, rumah jauh y tetap.', modelAnswer: 'Walaupun hujan, saya tetap belajar. Biarpun rumah jauh, saya tetap datang.', explanation: 'El texto practica una concesión neutral y otra de tono más conversacional.' }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b1_u20',
                            title: 'Unidad 20: contraste — tetapi y namun',
                            desc: 'Distingue el contraste dentro de una oración del conector que enlaza oraciones.',
                            grammar: 'Tetapi es una conjunción coordinante que enlaza dos partes contrastivas dentro de una misma oración: Saya akan pergi, tetapi hujan. Namun suele funcionar como conector entre oraciones: Hujan. Namun, saya tetap pergi. No añadas automáticamente tetapi después de una cláusula que ya comienza con meskipun o walaupun; en escritura cuidada se elige una sola estructura.',
                            vocab: [
                                { id: 'b1v063', idn: 'Tetapi', esp: 'Pero; sin embargo (entre cláusulas de una oración)', ex: 'Saya akan pergi, tetapi hujan.', exEsp: 'Iré, pero está lloviendo.' },
                                { id: 'b1v064', idn: 'Namun', esp: 'Sin embargo; no obstante (entre oraciones)', ex: 'Hujan. Namun, saya tetap pergi.', exEsp: 'Llueve. Sin embargo, de todos modos voy.' }
                            ],
                            lessons: [
                                {
                                    title: 'Tetapi: contraste dentro de una oración',
                                    objective: 'Usa tetapi para coordinar dos ideas contrastivas dentro de una misma oración.',
                                    grammar: 'Tetapi enlaza dos cláusulas contrastivas dentro de una oración: Saya akan pergi, tetapi hujan. No introduce por sí solo una nueva oración independiente; para ese uso, namun es una opción adecuada.',
                                    reviewVocabIds: ['b1v060', 'b1v061'],
                                    vocabIds: ['b1v063'],
                                    exercises: [
                                        { vocabId: 'b1v063', type: 'mc', prompt: '¿Dónde se usa normalmente tetapi en una oración contrastiva?', options: ['Entre dos cláusulas de una misma oración', 'Solo al comienzo de un párrafo', 'Para introducir una condición hipotética'], answer: 0, explanation: 'Tetapi coordina dos cláusulas dentro de una misma oración.' },
                                        { vocabId: 'b1v063', type: 'translate_es_id', prompt: 'Traduce: «Iré, pero está lloviendo».', answer: 'Saya akan pergi, tetapi hujan.', explanation: 'Tetapi enlaza la intención de ir con la circunstancia contrastiva.' },
                                        { vocabId: 'b1v063', type: 'order', prompt: 'Ordena: «Iré, pero está lloviendo».', words: ['hujan.', 'Saya', 'tetapi', 'akan', 'pergi,'], correctOrder: ['Saya', 'akan', 'pergi,', 'tetapi', 'hujan.'], explanation: 'Tetapi aparece entre las dos partes contrastivas de la oración.' },
                                        { vocabId: 'b1v063', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Saya akan pergi, tetapi hujan.', explanation: 'La oración coordina dos ideas contrastivas mediante tetapi.' },
                                        { vocabId: 'b1v063', type: 'write', prompt: 'Escribe una oración con dos ideas contrastivas enlazadas por tetapi.', hint: 'Puedes usar hujan y akan pulang o akan pergi.', modelAnswer: 'Hujan, tetapi saya akan pulang.', explanation: 'Tetapi conecta dos cláusulas contrastivas dentro de la misma oración.' }
                                    ]
                                },
                                {
                                    title: 'Namun: contraste entre oraciones',
                                    objective: 'Usa namun para introducir una oración que contrasta con la anterior.',
                                    grammar: 'Namun suele aparecer al comienzo de una nueva oración o después de una pausa: Hujan. Namun, saya tetap pergi. En escritura, la oración que comienza con namun suele llevar una coma después del conector.',
                                    reviewVocabIds: ['b1v062', 'b1v060', 'b1v063'],
                                    vocabIds: ['b1v064'],
                                    exercises: [
                                        { vocabId: 'b1v064', type: 'mc', prompt: 'En «Hujan. Namun, saya tetap pergi», ¿qué función cumple namun?', options: ['Introduce una condición', 'Enlaza una nueva oración con la anterior mediante contraste', 'Marca una hipótesis imaginaria'], answer: 1, explanation: 'Namun introduce una oración nueva que contrasta con la anterior.' },
                                        { vocabId: 'b1v064', type: 'translate_es_id', prompt: 'Traduce: «Llueve. Sin embargo, de todos modos vuelvo a casa».', answer: 'Hujan. Namun, saya tetap pulang.', explanation: 'Namun enlaza la segunda oración con la primera mediante contraste.' },
                                        { vocabId: 'b1v064', type: 'order', prompt: 'Ordena: «Llueve. Sin embargo, de todos modos vuelvo a casa».', words: ['Namun,', 'pulang.', 'Hujan.', 'saya', 'tetap'], correctOrder: ['Hujan.', 'Namun,', 'saya', 'tetap', 'pulang.'], explanation: 'Namun aparece al comienzo de la segunda oración y va seguido de una coma.' },
                                        { vocabId: 'b1v064', type: 'listen', prompt: 'Escucha y escribe las dos oraciones completas.', answer: 'Hujan. Namun, saya tetap pulang.', explanation: 'La segunda oración introduce el contraste mediante namun.' },
                                        { vocabId: 'b1v064', type: 'write', prompt: 'Escribe dos oraciones: la segunda debe comenzar con namun y contrastar con la primera.', hint: 'Usa Hujan. Namun, saya tetap pergi.', modelAnswer: 'Hujan. Namun, saya tetap pergi.', explanation: 'Namun enlaza la segunda oración con la primera sin convertirlas en una sola oración coordinada.' }
                                    ]
                                },

                                {
                                    title: 'Distinguir contraste dentro y entre oraciones',
                                    objective: 'Selecciona tetapi o namun según la estructura que conecta las ideas.',
                                    grammar: 'Tetapi coordina cláusulas dentro de una oración; namun suele iniciar otra oración que contrasta con la anterior.',
                                    reviewVocabIds: ['b1v060', 'b1v061', 'b1v062', 'b1v063', 'b1v064'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v063', type: 'mc', prompt: '¿Qué diferencia principal distingue tetapi de namun?', options: ['Tetapi coordina cláusulas; namun suele iniciar una oración nueva', 'Tetapi expresa hipótesis; namun expresa concesión', 'Los dos solo aparecen al final de una oración'], answer: 0, explanation: 'Tetapi enlaza partes de una misma oración y namun introduce una oración contrastiva.' },
                                        { vocabId: 'b1v064', type: 'translate_es_id', prompt: 'Traduce: «Llueve. Sin embargo, de todos modos vuelvo a casa».', answer: 'Hujan. Namun, saya tetap pulang.', explanation: 'Namun inicia la segunda oración y establece el contraste con la primera.' }
                                    ]
                                },
                                {
                                    title: 'Integrar dos estructuras de contraste',
                                    objective: 'Produce versiones contrastivas con tetapi y namun sin mezclar sus funciones.',
                                    grammar: 'Puedes expresar el mismo contraste dentro de una oración con tetapi o dividirlo en dos oraciones y comenzar la segunda con namun.',
                                    reviewVocabIds: ['b1v060', 'b1v061', 'b1v062', 'b1v063', 'b1v064'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v063', type: 'order', prompt: 'Ordena: «Llueve, pero volveré a casa».', words: ['pulang.', 'Hujan,', 'tetapi', 'saya', 'akan'], correctOrder: ['Hujan,', 'tetapi', 'saya', 'akan', 'pulang.'], explanation: 'Tetapi conecta las dos cláusulas dentro de la misma oración.' },
                                        { vocabId: 'b1v064', type: 'write', prompt: 'Escribe dos versiones del mismo contraste: una con tetapi y otra con namun.', hint: 'La primera debe ser una sola oración; la segunda debe tener dos.', modelAnswer: 'Hujan, tetapi saya tetap pergi. Hujan. Namun, saya tetap pergi.', explanation: 'Tetapi coordina cláusulas y namun introduce una segunda oración contrastiva.' }
                                    ]
                                },
                                {
                                    title: 'Elegir una estructura de contraste',
                                    objective: 'Distingue tetapi y namun y evita duplicar automáticamente los marcadores concesivos.',
                                    grammar: 'Usa tetapi para contrastar cláusulas en una oración y namun para iniciar una oración que contrasta con la anterior. Con meskipun o walaupun, no es necesario añadir automáticamente tetapi: Meskipun hujan, saya tetap pergi es una construcción completa.',
                                    reviewVocabIds: ['b1v056', 'b1v057', 'b1v058', 'b1v059', 'b1v060', 'b1v061', 'b1v062', 'b1v063', 'b1v064'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v063', type: 'mc', prompt: '¿Cuál oración usa una concesión sin duplicar innecesariamente el contraste?', options: ['Meskipun hujan, saya tetap pergi.', 'Meskipun hujan, tetapi saya tetap pergi.', 'Meskipun hujan, maka saya tetap pergi.'], answer: 0, explanation: 'Meskipun ya introduce la concesión; no hace falta añadir tetapi automáticamente.' },
                                        { vocabId: 'b1v063', type: 'translate_es_id', prompt: 'Traduce: «Llueve, pero volveré a casa».', answer: 'Hujan, tetapi saya akan pulang.', explanation: 'Tetapi coordina el hecho de que llueve con el resultado contrastivo.' },
                                        { vocabId: 'b1v064', type: 'listen', prompt: 'Escucha y escribe las dos oraciones completas.', answer: 'Hujan. Namun, saya akan pulang.', explanation: 'Namun inicia una segunda oración que contrasta con la primera.' },
                                        { vocabId: 'b1v063', type: 'write', prompt: 'Escribe dos versiones del mismo contraste: una con tetapi dentro de una oración y otra con namun al comienzo de una segunda oración.', hint: 'No combines meskipun con tetapi de forma automática.', modelAnswer: 'Hujan, tetapi saya tetap pergi. Hujan. Namun, saya tetap pergi.', explanation: 'Las dos versiones expresan contraste con estructuras distintas: coordinación dentro de una oración y enlace entre oraciones.' }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b1_u21',
                            title: 'Unidad 21: causa y consecuencia',
                            desc: 'Explica por qué ocurre algo y presenta sus resultados con conectores adecuados al registro.',
                            grammar: 'Karena y sebab introducen una causa: responden a «¿por qué?». Oleh karena itu suele enlazar una oración con una consecuencia lógica; sehingga introduce un resultado dentro de la misma construcción; akibatnya presenta una consecuencia como resultado de lo anterior. Makanya es una opción coloquial y conversacional, no la mejor elección para un informe formal.',
                            vocab: [
                                { id: 'b1v065', idn: 'Karena', esp: 'Porque; debido a que', ex: 'Saya pulang karena hujan.', exEsp: 'Volví a casa porque llovía.' },
                                { id: 'b1v066', idn: 'Sebab', esp: 'Porque; pues (causa)', ex: 'Saya belajar sebab saya punya waktu.', exEsp: 'Estudio porque tengo tiempo.' },
                                { id: 'b1v067', idn: 'Oleh karena itu', esp: 'Por lo tanto; por esa razón', ex: 'Hujan turun. Oleh karena itu, saya pulang.', exEsp: 'Llovió. Por lo tanto, volví a casa.' },
                                { id: 'b1v068', idn: 'Sehingga', esp: 'De modo que; así que (resultado)', ex: 'Hujan turun sehingga jalan basah.', exEsp: 'Llovió, de modo que la calle quedó mojada.' },
                                { id: 'b1v069', idn: 'Akibatnya', esp: 'Como consecuencia; como resultado', ex: 'Hujan turun. Akibatnya, jalan basah.', exEsp: 'Llovió. Como resultado, la calle quedó mojada.' },
                                { id: 'b1v070', idn: 'Makanya', esp: 'Por eso; por esa razón (coloquial)', ex: 'Hujan turun, makanya saya tinggal di rumah.', exEsp: 'Está lloviendo; por eso me quedo en casa.' }
                            ],
                            lessons: [
                                {
                                    title: 'Expresar la causa: karena y sebab',
                                    objective: 'Identifica la razón de un hecho y distingue dos conectores causales frecuentes.',
                                    grammar: 'Karena es muy común para introducir una causa. Sebab también expresa causa y puede sonar más explicativo o escrito. Ambos pueden aparecer antes o después de la consecuencia; si la causa aparece al final, no se necesita invertir el orden verbal.',
                                    reviewVocabIds: ['b1v056', 'b1v060'],
                                    vocabIds: ['b1v065', 'b1v066'],
                                    exercises: [
                                        { vocabId: 'b1v065', type: 'mc', prompt: 'En «Saya pulang karena hujan», ¿qué introduce karena?', options: ['La razón por la que vuelvo a casa', 'El resultado de volver a casa', 'Una situación imaginaria'], answer: 0, explanation: 'Karena introduce la causa o razón.' },
                                        { vocabId: 'b1v065', type: 'translate_es_id', prompt: 'Traduce: «Volví a casa porque llovía».', answer: 'Saya pulang karena hujan.', explanation: 'Karena enlaza la acción de volver a casa con su causa.' },
                                        { vocabId: 'b1v066', type: 'order', prompt: 'Ordena: «Estudio porque tengo tiempo».', words: ['punya', 'Saya', 'sebab', 'waktu.', 'belajar', 'saya'], correctOrder: ['Saya', 'belajar', 'sebab', 'saya', 'punya', 'waktu.'], explanation: 'Sebab introduce la razón por la que la persona estudia.' },
                                        { vocabId: 'b1v066', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Saya belajar sebab saya punya waktu.', explanation: 'Sebab presenta la causa de la acción de estudiar.' },
                                        { vocabId: 'b1v065', type: 'write', prompt: 'Escribe dos frases: una con karena y otra con sebab. En ambas, explica una causa.', hint: 'Puedes usar hujan, punya waktu, belajar o pulang.', modelAnswer: 'Saya pulang karena hujan. Saya belajar sebab saya punya waktu.', explanation: 'Karena y sebab expresan una relación causal.' }
                                    ]
                                },
                                {
                                    title: 'Presentar consecuencias: sehingga, oleh karena itu y akibatnya',
                                    objective: 'Distingue un resultado dentro de la oración de un conector que enlaza dos oraciones.',
                                    grammar: 'Sehingga introduce el resultado dentro de una construcción: Hujan turun sehingga jalan basah. Oleh karena itu suele iniciar una nueva oración que presenta una conclusión o consecuencia. Akibatnya también puede iniciar una oración y destaca el resultado producido.',
                                    reviewVocabIds: ['b1v065', 'b1v066', 'b1v057', 'b1v061'],
                                    vocabIds: ['b1v067', 'b1v068', 'b1v069'],
                                    exercises: [
                                        { vocabId: 'b1v068', type: 'mc', prompt: '¿Qué conector introduce el resultado dentro de una misma construcción, como en «Hujan turun sehingga jalan basah»?', options: ['Karena', 'Sehingga', 'Makanya'], answer: 1, explanation: 'Sehingga introduce el resultado que se deriva de la primera parte.' },
                                        { vocabId: 'b1v068', type: 'translate_es_id', prompt: 'Traduce: «Llovió, de modo que la calle quedó mojada».', answer: 'Hujan turun sehingga jalan basah.', explanation: 'Sehingga enlaza el hecho inicial con el resultado.' },
                                        { vocabId: 'b1v068', type: 'order', prompt: 'Ordena: «Llovió, de modo que la calle quedó mojada».', words: ['basah.', 'turun', 'Hujan', 'sehingga', 'jalan'], correctOrder: ['Hujan', 'turun', 'sehingga', 'jalan', 'basah.'], explanation: 'Sehingga introduce la consecuencia dentro de la misma oración.' },
                                        { vocabId: 'b1v067', type: 'listen', prompt: 'Escucha y escribe las dos oraciones completas.', answer: 'Hujan turun. Oleh karena itu, saya pulang.', explanation: 'Oleh karena itu enlaza la segunda oración con la causa anterior.' },
                                        { vocabId: 'b1v069', type: 'write', prompt: 'Escribe dos oraciones relacionadas: presenta primero una causa y después su consecuencia con oleh karena itu o akibatnya.', hint: 'Usa hujan turun y una consecuencia como jalan basah o saya pulang.', modelAnswer: 'Hujan turun. Oleh karena itu, saya pulang. Hujan turun. Akibatnya, jalan basah.', explanation: 'Oleh karena itu y akibatnya pueden presentar una consecuencia al comienzo de una nueva oración.' }
                                    ]
                                },

                                {
                                    title: 'Makanya y la consecuencia conversacional',
                                    objective: 'Reconoce makanya como conector coloquial y lo distingue de las formas neutrales de consecuencia.',
                                    grammar: 'Makanya presenta una consecuencia en conversación. Para una explicación formal o escrita, suelen preferirse oleh karena itu o akibatnya.',
                                    reviewVocabIds: ['b1v065', 'b1v066', 'b1v067', 'b1v068', 'b1v069'],
                                    vocabIds: ['b1v070'],
                                    exercises: [
                                        { vocabId: 'b1v070', type: 'mc', prompt: '¿Qué conector suele tener un tono más coloquial y conversacional?', options: ['Oleh karena itu', 'Makanya', 'Sehingga'], answer: 1, explanation: 'Makanya suele aparecer en conversaciones para presentar una consecuencia.' },
                                        { vocabId: 'b1v070', type: 'order', prompt: 'Ordena: «Llueve; por eso me quedo en casa».', words: ['rumah.', 'Hujan', 'tinggal', 'makanya', 'saya', 'di', 'turun,'], correctOrder: ['Hujan', 'turun,', 'makanya', 'saya', 'tinggal', 'di', 'rumah.'], explanation: 'Makanya introduce la consecuencia en un registro conversacional.' }
                                    ]
                                },
                                {
                                    title: 'Integrar causas y consecuencias',
                                    objective: 'Relaciona una causa con sus resultados y elige un conector adecuado para cada estructura.',
                                    grammar: 'Sehingga suele conectar causa y resultado dentro de una construcción; oleh karena itu y akibatnya pueden iniciar una nueva oración; makanya es más coloquial.',
                                    reviewVocabIds: ['b1v065', 'b1v066', 'b1v067', 'b1v068', 'b1v069', 'b1v070'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v068', type: 'mc', prompt: 'En «Hujan turun sehingga jalan basah», ¿qué introduce sehingga?', options: ['La causa', 'El resultado', 'Una hipótesis'], answer: 1, explanation: 'Sehingga introduce el resultado que se deriva de la lluvia.' },
                                        { vocabId: 'b1v067', type: 'write', prompt: 'Escribe dos versiones de una relación causa-consecuencia: una neutral o formal y otra conversacional.', hint: 'Usa oleh karena itu en la primera y makanya en la segunda.', modelAnswer: 'Hujan turun. Oleh karena itu, saya pulang. Hujan turun, makanya saya tinggal di rumah.', explanation: 'Las dos versiones expresan consecuencia, pero usan conectores de distinto registro.' }
                                    ]
                                },
                                {
                                    title: 'Makanya y el registro conversacional',
                                    objective: 'Reconoce makanya como conector coloquial de consecuencia y elige un registro adecuado.',
                                    grammar: 'Makanya suele aparecer en conversación para presentar una consecuencia o explicar por qué se hizo algo. En textos formales, prefiere oleh karena itu o akibatnya. No es un sufijo ni una regla productiva: se aprende como conector lexicalizado.',
                                    reviewVocabIds: ['b1v065', 'b1v066', 'b1v067', 'b1v068', 'b1v069', 'b1v070', 'b1v063', 'b1v064'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v070', type: 'mc', prompt: '¿Qué conector tiene un tono más coloquial y conversacional?', options: ['Oleh karena itu', 'Makanya', 'Sehingga'], answer: 1, explanation: 'Makanya es más coloquial; los otros conectores funcionan mejor en escritura neutral o formal.' },
                                        { vocabId: 'b1v070', type: 'translate_es_id', prompt: 'Traduce en un registro conversacional: «Está lloviendo; por eso me quedo en casa».', answer: 'Hujan turun, makanya saya tinggal di rumah.', explanation: 'Makanya presenta la consecuencia en un tono conversacional.' },
                                        { vocabId: 'b1v070', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Hujan turun, makanya saya tinggal di rumah.', explanation: 'La frase usa makanya para explicar la consecuencia de la lluvia.' },
                                        { vocabId: 'b1v070', type: 'write', prompt: 'Escribe dos versiones de una relación causa-consecuencia: una formal y otra conversacional.', hint: 'Usa oleh karena itu en la formal y makanya en la conversacional.', modelAnswer: 'Hujan turun. Oleh karena itu, saya pulang. Hujan turun, makanya saya tinggal di rumah.', explanation: 'El significado general es parecido, pero el registro cambia.' }
                                    ]
                                }
                            ]
                        }
];
units.forEach((unit,index)=>{ unit.unitNumber=19+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1=root.GUARDI_CURRICULUM_BLOCKS.id.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1['19-21']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
