(function(root){
'use strict';
const units = [
{
                            id: 'b1_u40',
                            title: 'Unidad 40: cambios, adaptación e impacto',
                            desc: 'Describe cambios, explica cómo adaptarte a una situación nueva y reconoce sus efectos.',
                            grammar: 'Perubahan significa cambio; menyesuaikan, ajustar o adaptar algo; beradaptasi, adaptarse; dampak, impacto o efecto. Kebiasaan significa costumbre o hábito y se reutiliza con su ID canónico de A2. Estas formas permiten explicar cómo las personas se adaptan y cómo los cambios afectan sus hábitos.',
                            vocab: [
                                { id: 'b1v154', idn: 'Perubahan', esp: 'Cambio; transformación', ex: 'Perubahan itu penting bagi pekerjaan kami.', exEsp: 'Ese cambio es importante para nuestro trabajo.' },
                                { id: 'b1v155', idn: 'Menyesuaikan', esp: 'Ajustar; adaptar', ex: 'Kami menyesuaikan jadwal dengan keadaan baru.', exEsp: 'Adaptamos el horario a la nueva situación.' },
                                { id: 'b1v156', idn: 'Beradaptasi', esp: 'Adaptarse', ex: 'Dia belajar beradaptasi dengan lingkungan baru.', exEsp: 'Él/Ella aprende a adaptarse a un entorno nuevo.' },
                                { id: 'b1v157', idn: 'Dampak', esp: 'Impacto; efecto', ex: 'Perubahan itu memiliki dampak besar.', exEsp: 'Ese cambio tiene un gran impacto.' },
                                { id: 'a2u34_kebiasaan', idn: 'kebiasaan', esp: 'Costumbre', ex: 'Kebiasaan itu berbeda di setiap daerah.', exEsp: 'Esa costumbre es diferente en cada región.' }
                            ],
                            lessons: [
                                {
                                    title: 'Perubahan y menyesuaikan',
                                    objective: 'Describe un cambio y explica qué necesitas ajustar ante una nueva situación.',
                                    grammar: 'Perubahan nombra un cambio o transformación. Menyesuaikan expresa ajustar algo para que corresponda con una situación, necesidad o condición nueva.',
                                    reviewVocabIds: ['b1v149', 'b1v150', 'b1v151', 'b1v117', 'b1v116'],
                                    vocabIds: ['b1v154', 'b1v155'],
                                    exercises: [
                                        { vocabId: 'b1v154', type: 'mc', prompt: '¿Qué significa perubahan?', options: ['Cambio o transformación', 'Prueba', 'Elogio'], answer: 0, explanation: 'Perubahan significa cambio o transformación.' },
                                        { vocabId: 'b1v155', type: 'translate_es_id', prompt: 'Traduce: «Adaptamos el horario a la nueva situación».', answer: 'Kami menyesuaikan jadwal dengan keadaan baru.', explanation: 'Menyesuaikan significa ajustar o adaptar algo.' },
                                        { vocabId: 'b1v154', type: 'order', prompt: 'Ordena: «Ese cambio es importante para nuestro trabajo».', words: ['kami.', 'pekerjaan', 'bagi', 'penting', 'itu', 'Perubahan'], correctOrder: ['Perubahan', 'itu', 'penting', 'bagi', 'pekerjaan', 'kami.'], explanation: 'Perubahan itu es el sujeto y penting bagi pekerjaan kami expresa que es importante para nuestro trabajo.' },
                                        { vocabId: 'b1v155', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kami menyesuaikan jadwal dengan keadaan baru.', explanation: 'La frase expresa un ajuste ante una situación nueva.' },
                                        { vocabId: 'b1v154', type: 'write', prompt: 'Describe un cambio en tu rutina y explica qué aspecto necesitas ajustar.', hint: 'Usa perubahan y menyesuaikan.', modelAnswer: 'Perubahan itu penting bagi pekerjaan kami. Kami menyesuaikan jadwal dengan keadaan baru.', explanation: 'La producción presenta un cambio y una adaptación concreta.' }
                                    ]
                                },
                                {
                                    title: 'Beradaptasi con nuevas situaciones',
                                    objective: 'Explica cómo una persona se adapta a un entorno o circunstancia diferente.',
                                    grammar: 'Beradaptasi significa adaptarse. Suele combinarse con dengan para indicar aquello a lo que una persona se adapta, como lingkungan baru o keadaan baru.',
                                    reviewVocabIds: ['b1v154', 'b1v155', 'b1v140', 'b1v142'],
                                    vocabIds: ['b1v156', 'b1v157'],
                                    exercises: [
                                        { vocabId: 'b1v156', type: 'mc', prompt: '¿Qué significa beradaptasi?', options: ['Adaptarse', 'Criticar', 'Demostrar'], answer: 0, explanation: 'Beradaptasi significa adaptarse.' },
                                        { vocabId: 'b1v157', type: 'translate_es_id', prompt: 'Traduce: «Ese cambio tiene un gran impacto».', answer: 'Perubahan itu memiliki dampak besar.', explanation: 'Dampak significa impacto o efecto.' },
                                        { vocabId: 'b1v156', type: 'order', prompt: 'Ordena: «Aprende a adaptarse a un entorno nuevo».', words: ['baru.', 'dengan', 'beradaptasi', 'belajar', 'Dia', 'lingkungan'], correctOrder: ['Dia', 'belajar', 'beradaptasi', 'dengan', 'lingkungan', 'baru.'], explanation: 'Belajar beradaptasi dengan lingkungan baru expresa aprender a adaptarse a un entorno nuevo.' },
                                        { vocabId: 'b1v157', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Perubahan itu memiliki dampak besar pada kehidupan sehari-hari.', explanation: 'La frase describe el efecto de un cambio en la vida diaria.' },
                                        { vocabId: 'b1v157', type: 'write', prompt: 'Describe una situación nueva, explica cómo te adaptarías y menciona un efecto posible.', hint: 'Integra beradaptasi y dampak.', modelAnswer: 'Dia belajar beradaptasi dengan lingkungan baru. Perubahan itu memiliki dampak besar pada kehidupan sehari-hari.', explanation: 'La producción conecta adaptación y efectos de un cambio.' }
                                    ]
                                },
                                {
                                    title: 'Kebiasaan y cambios a largo plazo',
                                    objective: 'Explica cómo un cambio puede modificar una costumbre o un hábito.',
                                    grammar: 'Kebiasaan significa costumbre o hábito. Se usa para hablar de prácticas habituales de una persona o comunidad. Puede relacionarse con perubahan para explicar cómo una nueva situación modifica una rutina.',
                                    reviewVocabIds: ['b1v154', 'b1v155', 'b1v156', 'b1v157', 'b1v115', 'b1v140'],
                                    vocabIds: ['a2u34_kebiasaan'],
                                    exercises: [
                                        { vocabId: 'a2u34_kebiasaan', type: 'mc', prompt: '¿Qué significa kebiasaan?', options: ['Costumbre o hábito', 'Cambio', 'Evidencia'], answer: 0, explanation: 'Kebiasaan significa costumbre o hábito.' },
                                        { vocabId: 'a2u34_kebiasaan', type: 'translate_es_id', prompt: 'Traduce: «Esa costumbre es diferente en cada región».', answer: 'Kebiasaan itu berbeda di setiap daerah.', explanation: 'Kebiasaan se refiere a una costumbre o práctica habitual.' },
                                        { vocabId: 'a2u34_kebiasaan', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kebiasaan itu berbeda di setiap daerah.', explanation: 'La frase compara costumbres entre regiones.' },
                                        { vocabId: 'a2u34_kebiasaan', type: 'write', prompt: 'Escribe un texto breve en cuatro frases: describe una costumbre, explica qué cambio la afecta, cómo se adapta la gente y cuál puede ser el impacto.', hint: 'Integra kebiasaan, perubahan, menyesuaikan y dampak.', modelAnswer: 'Kebiasaan itu berbeda di setiap daerah. Perubahan itu memiliki dampak besar pada kehidupan sehari-hari. Orang-orang menyesuaikan kebiasaan mereka. Perubahan itu memiliki dampak besar.', explanation: 'La producción integra una costumbre, un cambio, una adaptación y su impacto.' }
                                    ]
                                }
                            ,
                                {
                                    title: 'Planificar ajustes ante un cambio',
                                    objective: 'Describe un cambio y decide qué aspecto de una rutina o plan necesita ajustarse.',
                                    grammar: 'Perubahan nombra el cambio; menyesuaikan expresa ajustar algo a una situación nueva. Antes de actuar, identifica qué parte del horario o de la actividad debe adaptarse.',
                                    reviewVocabIds: ['b1v154', 'b1v155', 'b1v156', 'a2u34_kebiasaan'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v155', type: 'mc', prompt: '¿Qué significa menyesuaikan jadwal?', options: ["Ajustar el horario","Elogiar al equipo","Demostrar una afirmación"], answer: 0, explanation: 'Menyesuaikan significa ajustar o adaptar algo a una condición.' },
                                        { vocabId: 'b1v155', type: 'translate_es_id', prompt: 'Traduce: «Adaptamos el horario a la nueva situación».', answer: 'Kami menyesuaikan jadwal dengan keadaan baru.', explanation: 'Menyesuaikan jadwal expresa ajustar el horario.' },
                                        { vocabId: 'b1v156', type: 'order', prompt: 'Ordena: «Aprende a adaptarse a un entorno nuevo».', words: ["baru.","dengan","beradaptasi","belajar","Dia","lingkungan"], correctOrder: ["Dia","belajar","beradaptasi","dengan","lingkungan","baru."], explanation: 'Beradaptasi dengan lingkungan baru expresa adaptarse a un entorno nuevo.' },
                                        { vocabId: 'b1v154', type: 'write', prompt: 'Describe un cambio en una rutina y explica qué necesitas ajustar para responder a la nueva situación.', hint: 'Integra perubahan y menyesuaikan.', modelAnswer: 'Perubahan itu penting bagi pekerjaan kami. Kami menyesuaikan jadwal dengan keadaan baru.', explanation: 'La producción presenta el cambio y un ajuste concreto.' }
                                    ]
                                },
                                {
                                    title: 'Valorar el impacto de nuevas costumbres',
                                    objective: 'Explica cómo una adaptación puede modificar un hábito y producir efectos en la vida diaria.',
                                    grammar: 'Kebiasaan se refiere a una práctica habitual. Beradaptasi describe el proceso de ajustarse a un entorno; dampak señala el efecto que puede producir un cambio en esas prácticas.',
                                    reviewVocabIds: ['b1v154', 'b1v155', 'b1v156', 'b1v157', 'a2u34_kebiasaan'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v157', type: 'mc', prompt: '¿Qué significa dampak?', options: ["Impacto o efecto","Costumbre","Prueba"], answer: 0, explanation: 'Dampak significa impacto o efecto.' },
                                        { vocabId: 'a2u34_kebiasaan', type: 'translate_es_id', prompt: 'Traduce: «Esa costumbre es diferente en cada región».', answer: 'Kebiasaan itu berbeda di setiap daerah.', explanation: 'Kebiasaan se refiere a una costumbre o práctica habitual.' },
                                        { vocabId: 'b1v157', type: 'order', prompt: 'Ordena: «Ese cambio tiene un gran impacto».', words: ["besar.","dampak","memiliki","itu","Perubahan"], correctOrder: ["Perubahan","itu","memiliki","dampak","besar."], explanation: 'Memiliki dampak besar expresa tener un gran impacto.' },
                                        { vocabId: 'b1v157', type: 'write', prompt: 'Explica qué hábito puede cambiar, cómo se adapta la gente y qué efecto podría producir el cambio.', hint: 'Integra kebiasaan, beradaptasi y dampak.', modelAnswer: 'Kebiasaan itu berbeda di setiap daerah. Dia belajar beradaptasi dengan lingkungan baru. Perubahan itu memiliki dampak besar.', explanation: 'La producción conecta una costumbre, la adaptación y el efecto de un cambio.' }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b1_u41',
                            title: 'Unidad 41: declaraciones, afirmaciones y reconocimiento',
                            desc: 'Presenta declaraciones, enfatiza una idea y distingue entre admitir o negar algo.',
                            grammar: 'Pernyataan significa declaración o afirmación y se reutiliza con su ID canónico de A2. Menyatakan expresa declarar o afirmar; menegaskan, recalcar o enfatizar; mengakui, reconocer o admitir; menyangkal, negar o desmentir. Estas formas permiten informar sobre lo que una persona afirma y cómo responde a una acusación o idea.',
                            vocab: [
                                { id: 'a2u40_pernyataan', idn: 'pernyataan', esp: 'Declaración', ex: 'Pernyataan resmi akan diumumkan besok.', exEsp: 'La declaración oficial se anunciará mañana.' },
                                { id: 'b1v158', idn: 'Menyatakan', esp: 'Declarar; afirmar; expresar', ex: 'Dia menyatakan pendapatnya dengan jelas.', exEsp: 'Él/Ella expresa su opinión claramente.' },
                                { id: 'b1v159', idn: 'Menegaskan', esp: 'Recalcar; enfatizar; afirmar con firmeza', ex: 'Dia menegaskan bahwa informasi itu benar.', exEsp: 'Él/Ella recalca que esa información es correcta.' },
                                { id: 'b1v160', idn: 'Mengakui', esp: 'Reconocer; admitir', ex: 'Dia mengakui kesalahannya.', exEsp: 'Él/Ella reconoce su error.' },
                                { id: 'b1v161', idn: 'Menyangkal', esp: 'Negar; desmentir', ex: 'Dia menyangkal tuduhan tersebut.', exEsp: 'Él/Ella niega esa acusación.' }
                            ],
                            lessons: [
                                {
                                    title: 'Pernyataan y menyatakan',
                                    objective: 'Distingue una declaración de la acción de expresar una afirmación.',
                                    grammar: 'Pernyataan es una declaración o afirmación. Menyatakan es el verbo que expresa declarar, afirmar o expresar una idea. Se puede presentar una pernyataan y explicar quién la menyatakan.',
                                    reviewVocabIds: ['b1v149', 'b1v150', 'b1v151', 'b1v153', 'b1v135'],
                                    vocabIds: ['a2u40_pernyataan', 'b1v158'],
                                    exercises: [
                                        { vocabId: 'a2u40_pernyataan', type: 'mc', prompt: '¿Qué significa pernyataan?', options: ['Declaración o afirmación', 'Comparación', 'Costumbre'], answer: 0, explanation: 'Pernyataan significa declaración.' },
                                        { vocabId: 'b1v158', type: 'translate_es_id', prompt: 'Traduce: «Él/Ella expresa su opinión claramente».', answer: 'Dia menyatakan pendapatnya dengan jelas.', explanation: 'Menyatakan expresa declarar o expresar una idea.' },
                                        { vocabId: 'a2u40_pernyataan', type: 'order', prompt: 'Ordena: «La declaración oficial se anunciará mañana».', words: ['besok.', 'resmi', 'Pernyataan', 'akan', 'diumumkan'], correctOrder: ['Pernyataan', 'resmi', 'akan', 'diumumkan', 'besok.'], explanation: 'Pernyataan resmi es el sujeto y akan diumumkan expresa una acción futura en pasiva.' },
                                        { vocabId: 'b1v158', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Dia menyatakan pendapatnya dengan jelas.', explanation: 'La frase describe cómo alguien expresa su opinión.' },
                                        { vocabId: 'b1v158', type: 'write', prompt: 'Escribe dos frases: presenta una declaración y explica qué afirma una persona.', hint: 'Usa pernyataan y menyatakan.', modelAnswer: 'Pernyataan resmi akan diumumkan besok. Dia menyatakan pendapatnya dengan jelas.', explanation: 'La producción distingue el contenido de una declaración y el acto de afirmarla.' }
                                    ]
                                },
                                {
                                    title: 'Menegaskan y mengakui',
                                    objective: 'Enfatiza una afirmación y admite un hecho o error.',
                                    grammar: 'Menegaskan expresa afirmar algo con firmeza o recalcarlo. Mengakui expresa reconocer o admitir un hecho, una responsabilidad o un error.',
                                    reviewVocabIds: ['a2u40_pernyataan', 'b1v158', 'b1v149', 'b1v152'],
                                    vocabIds: ['b1v159', 'b1v160'],
                                    exercises: [
                                        { vocabId: 'b1v159', type: 'mc', prompt: '¿Qué significa menegaskan?', options: ['Recalcar o enfatizar', 'Negar una acusación', 'Comparar dos opciones'], answer: 0, explanation: 'Menegaskan significa recalcar o afirmar con firmeza.' },
                                        { vocabId: 'b1v160', type: 'translate_es_id', prompt: 'Traduce: «Él/Ella reconoce su error».', answer: 'Dia mengakui kesalahannya.', explanation: 'Mengakui significa reconocer o admitir.' },
                                        { vocabId: 'b1v159', type: 'order', prompt: 'Ordena: «Él/Ella recalca que esa información es correcta».', words: ['benar.', 'informasi', 'bahwa', 'menegaskan', 'Dia', 'itu'], correctOrder: ['Dia', 'menegaskan', 'bahwa', 'informasi', 'itu', 'benar.'], explanation: 'Bahwa introduce el contenido de la afirmación.' },
                                        { vocabId: 'b1v160', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Dia mengakui kesalahannya dan meminta maaf.', explanation: 'La frase relaciona admitir un error con pedir disculpas.' },
                                        { vocabId: 'b1v160', type: 'write', prompt: 'Escribe dos frases: enfatiza un hecho y admite un error o una responsabilidad.', hint: 'Integra menegaskan y mengakui.', modelAnswer: 'Dia menegaskan bahwa informasi itu benar. Dia mengakui kesalahannya.', explanation: 'La producción contrasta afirmar algo con firmeza y admitir un error.' }
                                    ]
                                },
                                {
                                    title: 'Menyangkal una acusación',
                                    objective: 'Explica cuándo una persona niega una acusación y distingue la negación de una admisión.',
                                    grammar: 'Menyangkal significa negar o desmentir una acusación, afirmación o hecho atribuido a alguien. Puede tomar como objeto una acusación concreta.',
                                    reviewVocabIds: ['a2u40_pernyataan', 'b1v158', 'b1v159', 'b1v160', 'b1v146'],
                                    vocabIds: ['b1v161'],
                                    exercises: [
                                        { vocabId: 'b1v161', type: 'mc', prompt: '¿Qué significa menyangkal?', options: ['Negar o desmentir', 'Reconocer un error', 'Elogiar a alguien'], answer: 0, explanation: 'Menyangkal significa negar o desmentir.' },
                                        { vocabId: 'b1v161', type: 'translate_es_id', prompt: 'Traduce: «Él/Ella niega esa acusación».', answer: 'Dia menyangkal tuduhan tersebut.', explanation: 'Menyangkal expresa negar una acusación.' },
                                        { vocabId: 'b1v161', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Dia menyangkal tuduhan tersebut dalam pernyataan resmi.', explanation: 'La frase sitúa la negación dentro de una declaración oficial.' },
                                        { vocabId: 'b1v161', type: 'write', prompt: 'Resume una situación en cuatro frases: presenta una declaración, explica qué se afirma, qué se admite y qué se niega.', hint: 'Integra pernyataan, menyatakan, mengakui y menyangkal.', modelAnswer: 'Pernyataan resmi akan diumumkan besok. Dia menyatakan pendapatnya dengan jelas. Dia mengakui kesalahannya. Dia menyangkal tuduhan tersebut.', explanation: 'La producción distingue una declaración, una afirmación, una admisión y una negación.' }
                                    ]
                                }
                            ,
                                {
                                    title: 'Diferenciar una afirmación de una admisión',
                                    objective: 'Distingue lo que una persona declara de aquello que reconoce como cierto.',
                                    grammar: 'Menyatakan presenta una opinión o afirmación; mengakui admite un hecho o error. Menegaskan añade firmeza a una afirmación. La elección depende de si la persona expresa una postura o reconoce una responsabilidad.',
                                    reviewVocabIds: ['a2u40_pernyataan', 'b1v158', 'b1v159', 'b1v160'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v160', type: 'mc', prompt: '¿Qué expresa mengakui?', options: ["Reconocer o admitir","Negar una acusación","Comparar opciones"], answer: 0, explanation: 'Mengakui significa reconocer o admitir un hecho o error.' },
                                        { vocabId: 'b1v158', type: 'translate_es_id', prompt: 'Traduce: «Él/Ella expresa su opinión claramente».', answer: 'Dia menyatakan pendapatnya dengan jelas.', explanation: 'Menyatakan expresa declarar o expresar una idea.' },
                                        { vocabId: 'b1v160', type: 'order', prompt: 'Ordena: «Él/Ella reconoce su error».', words: ["kesalahannya.","mengakui","Dia"], correctOrder: ["Dia","mengakui","kesalahannya."], explanation: 'Mengakui kesalahannya expresa admitir un error.' },
                                        { vocabId: 'b1v159', type: 'write', prompt: 'Escribe dos frases: presenta una opinión y admite un error relacionado con la situación.', hint: 'Integra menyatakan, menegaskan y mengakui.', modelAnswer: 'Dia menyatakan pendapatnya dengan jelas. Dia menegaskan bahwa informasi itu benar. Dia mengakui kesalahannya.', explanation: 'La producción distingue expresar una postura, afirmarla con firmeza y admitir un error.' }
                                    ]
                                },
                                {
                                    title: 'Responder a una acusación con claridad',
                                    objective: 'Explica cómo se presenta una declaración y cómo se niega una acusación concreta.',
                                    grammar: 'Menyangkal significa negar o desmentir una acusación. Puede aparecer en una declaración oficial. Distingue menyangkal de mengakui: la primera niega algo atribuido; la segunda admite un hecho.',
                                    reviewVocabIds: ['a2u40_pernyataan', 'b1v158', 'b1v160', 'b1v161'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v161', type: 'mc', prompt: '¿Qué significa menyangkal?', options: ["Negar o desmentir","Reconocer un error","Recalcar una idea"], answer: 0, explanation: 'Menyangkal significa negar o desmentir una acusación o afirmación.' },
                                        { vocabId: 'b1v161', type: 'translate_es_id', prompt: 'Traduce: «Él/Ella niega esa acusación».', answer: 'Dia menyangkal tuduhan tersebut.', explanation: 'Menyangkal expresa negar una acusación.' },
                                        { vocabId: 'a2u40_pernyataan', type: 'order', prompt: 'Ordena: «La declaración oficial se anunciará mañana».', words: ["besok.","resmi","Pernyataan","akan","diumumkan"], correctOrder: ["Pernyataan","resmi","akan","diumumkan","besok."], explanation: 'Pernyataan resmi es el sujeto; akan diumumkan expresa una acción futura en pasiva.' },
                                        { vocabId: 'b1v161', type: 'write', prompt: 'Resume una situación: presenta una declaración, explica qué se afirma y aclara qué acusación se niega.', hint: 'Usa pernyataan, menyatakan y menyangkal.', modelAnswer: 'Pernyataan resmi akan diumumkan besok. Dia menyatakan pendapatnya dengan jelas. Dia menyangkal tuduhan tersebut.', explanation: 'La producción relaciona una declaración con una afirmación y una negación.' }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b1_u42',
                            title: 'Unidad 42: comparar alternativas y señalar contrastes',
                            desc: 'Compara opciones, identifica semejanzas y explica diferencias entre situaciones.',
                            grammar: 'Perbandingan significa comparación y membandingkan, comparar; membandingkan se reutiliza con su ID canónico de A2. Sebaliknya puede expresar contraste o lo contrario, sementara introduce una comparación entre situaciones simultáneas o diferentes, y kesamaan significa semejanza o similitud.',
                            vocab: [
                                { id: 'b1v162', idn: 'Perbandingan', esp: 'Comparación', ex: 'Perbandingan itu menunjukkan perbedaan.', exEsp: 'Esa comparación muestra una diferencia.' },
                                { id: 'a2u13_membandingkan', idn: 'membandingkan', esp: 'Comparar', ex: 'Saya membandingkan pakaian.', exEsp: 'Comparo ropa.' },
                                { id: 'b1v163', idn: 'Sebaliknya', esp: 'Por el contrario; a la inversa', ex: 'Dia memilih cara sederhana; saya, sebaliknya, memilih cara lain.', exEsp: 'Él/Ella elige un método sencillo; yo, por el contrario, elijo otro.' },
                                { id: 'b1v164', idn: 'Sementara', esp: 'Mientras; mientras que', ex: 'Saya bekerja, sementara dia belajar.', exEsp: 'Yo trabajo, mientras que él/ella estudia.' },
                                { id: 'b1v165', idn: 'Kesamaan', esp: 'Semejanza; similitud', ex: 'Kami menemukan kesamaan dalam pendapat.', exEsp: 'Encontramos semejanzas en las opiniones.' }
                            ],
                            lessons: [
                                {
                                    title: 'Perbandingan y membandingkan',
                                    objective: 'Presenta una comparación sencilla entre dos opciones o situaciones.',
                                    grammar: 'Perbandingan nombra la comparación o el resultado de comparar. Membandingkan expresa la acción de comparar dos o más elementos para observar diferencias o semejanzas.',
                                    reviewVocabIds: ['b1v125', 'b1v126', 'b1v127', 'b1v149', 'b1v150'],
                                    vocabIds: ['b1v162', 'a2u13_membandingkan'],
                                    exercises: [
                                        { vocabId: 'b1v162', type: 'mc', prompt: '¿Qué significa perbandingan?', options: ['Comparación', 'Declaración', 'Impacto'], answer: 0, explanation: 'Perbandingan significa comparación.' },
                                        { vocabId: 'a2u13_membandingkan', type: 'translate_es_id', prompt: 'Traduce: «Comparo ropa».', answer: 'Saya membandingkan pakaian.', explanation: 'Membandingkan significa comparar.' },
                                        { vocabId: 'b1v162', type: 'order', prompt: 'Ordena: «Esa comparación muestra una diferencia».', words: ['perbedaan.', 'menunjukkan', 'itu', 'Perbandingan'], correctOrder: ['Perbandingan', 'itu', 'menunjukkan', 'perbedaan.'], explanation: 'Perbandingan itu es el sujeto de menunjukkan.' },
                                        { vocabId: 'a2u13_membandingkan', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Saya membandingkan dua pilihan sebelum memutuskan.', explanation: 'La frase compara dos opciones antes de tomar una decisión.' },
                                        { vocabId: 'b1v162', type: 'write', prompt: 'Compara dos opciones que conozcas y explica qué diferencia observas.', hint: 'Usa perbandingan y membandingkan.', modelAnswer: 'Saya membandingkan dua pilihan sebelum memutuskan. Perbandingan itu menunjukkan perbedaan.', explanation: 'La producción conecta la acción de comparar con una diferencia observada.' }
                                    ]
                                },
                                {
                                    title: 'Sebaliknya y sementara',
                                    objective: 'Contrasta dos situaciones y explica qué ocurre en cada una.',
                                    grammar: 'Sebaliknya introduce una idea opuesta o un contraste con lo anterior. Sementara puede relacionar dos acciones simultáneas o presentar una diferencia entre dos situaciones.',
                                    reviewVocabIds: ['b1v162', 'a2u13_membandingkan', 'b1v154', 'b1v155'],
                                    vocabIds: ['b1v163', 'b1v164'],
                                    exercises: [
                                        { vocabId: 'b1v163', type: 'mc', prompt: '¿Qué expresa sebaliknya?', options: ['Un contraste o lo contrario', 'Una causa', 'Una conclusión'], answer: 0, explanation: 'Sebaliknya expresa contraste o lo contrario.' },
                                        { vocabId: 'b1v164', type: 'translate_es_id', prompt: 'Traduce: «Yo trabajo, mientras que él/ella estudia».', answer: 'Saya bekerja, sementara dia belajar.', explanation: 'Sementara relaciona dos situaciones.' },
                                        { vocabId: 'b1v163', type: 'order', prompt: 'Ordena: «Él/Ella elige un método sencillo; yo, por el contrario, elijo otro».', words: ['lain.', 'sebaliknya,', 'cara', 'saya,', 'Dia', 'memilih', 'sederhana;', 'cara'], correctOrder: ['Dia', 'memilih', 'cara', 'sederhana;', 'saya,', 'sebaliknya,', 'cara', 'lain.'], explanation: 'Sebaliknya introduce el contraste con la elección anterior.' },
                                        { vocabId: 'b1v164', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Saya bekerja, sementara dia belajar di rumah.', explanation: 'La frase contrasta dos actividades que ocurren al mismo tiempo.' },
                                        { vocabId: 'b1v164', type: 'write', prompt: 'Escribe dos frases que comparen dos rutinas o situaciones usando sementara y sebaliknya.', hint: 'Contrasta las acciones o preferencias de dos personas.', modelAnswer: 'Saya bekerja, sementara dia belajar di rumah. Dia memilih cara sederhana; saya, sebaliknya, memilih cara lain.', explanation: 'La producción utiliza una relación simultánea y un contraste.' }
                                    ]
                                },
                                {
                                    title: 'Kesamaan y diferencias',
                                    objective: 'Explica qué tienen en común dos opciones y en qué se diferencian.',
                                    grammar: 'Kesamaan significa semejanza o similitud. Puede usarse para señalar una característica compartida entre personas, ideas u opciones.',
                                    reviewVocabIds: ['b1v162', 'a2u13_membandingkan', 'b1v163', 'b1v164', 'b1v126'],
                                    vocabIds: ['b1v165'],
                                    exercises: [
                                        { vocabId: 'b1v165', type: 'mc', prompt: '¿Qué significa kesamaan?', options: ['Semejanza o similitud', 'Diferencia', 'Acusación'], answer: 0, explanation: 'Kesamaan significa semejanza o similitud.' },
                                        { vocabId: 'b1v165', type: 'translate_es_id', prompt: 'Traduce: «Encontramos semejanzas en las opiniones».', answer: 'Kami menemukan kesamaan dalam pendapat.', explanation: 'Kesamaan expresa una característica compartida.' },
                                        { vocabId: 'b1v165', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kami menemukan kesamaan dalam pendapat mereka.', explanation: 'La frase identifica semejanzas entre opiniones.' },
                                        { vocabId: 'b1v165', type: 'write', prompt: 'Escribe un texto de cuatro frases: compara dos opciones, menciona una diferencia, una semejanza y concluye cuál prefieres.', hint: 'Integra perbandingan, sebaliknya y kesamaan.', modelAnswer: 'Saya membandingkan dua pilihan. Perbandingan itu menunjukkan perbedaan. Kami juga menemukan kesamaan dalam pendapat. Saya memilih pilihan pertama.', explanation: 'La producción reúne comparación, diferencia, semejanza y preferencia.' }
                                    ]
                                },
                                {
                                    title: 'Comparar semejanzas y diferencias en contexto',
                                    objective: 'Compara dos opciones y explica qué característica comparten y en qué se distinguen.',
                                    grammar: 'Perbandingan nombra la comparación; membandingkan expresa la acción de comparar. Kesamaan señala una característica compartida y sebaliknya introduce un contraste.',
                                    reviewVocabIds: ['b1v162', 'a2u13_membandingkan', 'b1v163', 'b1v164', 'b1v165'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v165', type: 'mc', prompt: '¿Qué significa kesamaan?', options: ["Semejanza o similitud","Una acusación","Una previsión"], answer: 0, explanation: 'Kesamaan significa semejanza o similitud.' },
                                        { vocabId: 'b1v165', type: 'translate_es_id', prompt: 'Traduce: «Encontramos semejanzas en las opiniones».', answer: 'Kami menemukan kesamaan dalam pendapat.', explanation: 'Kesamaan expresa una característica compartida.' },
                                        { vocabId: 'b1v163', type: 'order', prompt: 'Ordena: «Él/Ella elige un método sencillo; yo, por el contrario, elijo otro».', words: ["lain.","sebaliknya,","cara","saya,","Dia","memilih","sederhana;","cara"], correctOrder: ["Dia","memilih","cara","sederhana;","saya,","sebaliknya,","cara","lain."], explanation: 'Sebaliknya introduce el contraste con la elección anterior.' },
                                        { vocabId: 'b1v162', type: 'write', prompt: 'Compara dos opciones: indica una semejanza, una diferencia y cuál prefieres.', hint: 'Integra membandingkan, kesamaan y sebaliknya.', modelAnswer: 'Saya membandingkan dua pilihan. Kami menemukan kesamaan dalam pendapat. Pilihan pertama lebih murah; pilihan kedua, sebaliknya, lebih cepat. Saya memilih pilihan pertama.', explanation: 'La producción reúne comparación, semejanza, contraste y preferencia.' }
                                    ]
                                },
                                {
                                    "title": "Repaso acumulativo de B1 U38–U42",
                                    "objective": "Integra comentarios, pruebas, cambios y declaraciones para formular una conclusión fundamentada.",
                                    "grammar": "Umpan balik y kritik se relacionan con la evaluación; bukti y fakta con la evidencia; perubahan y dampak con los cambios; pernyataan y mengakui con las declaraciones. Usa cada grupo para construir una explicación coherente.",
                                    "vocabIds": [],
                                    "reviewVocabIds": [
                                        "b1v145",
                                        "b1v146",
                                        "b1v148",
                                        "b1v149",
                                        "b1v150",
                                        "b1v152",
                                        "b1v154",
                                        "b1v156",
                                        "b1v157",
                                        "a2u40_pernyataan",
                                        "b1v159",
                                        "b1v160"
                                    ],
                                    "exercises": [
                                        {
                                            "vocabId": "b1v145",
                                            "type": "mc",
                                            "prompt": "¿Qué significa umpan balik?",
                                            "options": [
                                                "Comentarios o retroalimentación",
                                                "Un cambio",
                                                "Una declaración"
                                            ],
                                            "answer": 0,
                                            "explanation": "Umpan balik es la retroalimentación que se recibe sobre un trabajo o una acción."
                                        },
                                        {
                                            "vocabId": "b1v149",
                                            "type": "translate_es_id",
                                            "prompt": "Traduce: «La prueba se basa en hechos».",
                                            "answer": "Keputusan itu berdasarkan fakta.",
                                            "explanation": "Berdasarkan expresa que algo se basa en una fuente o fundamento."
                                        },
                                        {
                                            "vocabId": "b1v154",
                                            "type": "order",
                                            "prompt": "Ordena: «Ese cambio es importante para nuestro trabajo».",
                                            "words": [
                                                "kami.",
                                                "pekerjaan",
                                                "bagi",
                                                "penting",
                                                "itu",
                                                "Perubahan"
                                            ],
                                            "correctOrder": [
                                                "Perubahan",
                                                "itu",
                                                "penting",
                                                "bagi",
                                                "pekerjaan",
                                                "kami."
                                            ],
                                            "explanation": "Perubahan itu es el sujeto; penting bagi pekerjaan kami expresa su importancia."
                                        },
                                        {
                                            "vocabId": "a2u40_pernyataan",
                                            "type": "listen",
                                            "prompt": "Escucha y escribe la oración completa.",
                                            "answer": "Dia mengakui pernyataan itu.",
                                            "explanation": "Mengakui expresa reconocer o admitir una declaración."
                                        }
                                    ]
                                }
                            ]
                        }
];
units.forEach((unit,index)=>{ unit.unitNumber=40+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1=root.GUARDI_CURRICULUM_BLOCKS.id.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1['40-42']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
