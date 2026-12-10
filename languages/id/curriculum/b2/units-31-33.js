(function(root){
'use strict';
const units = [
{
                                id: 'b2_u31',
                                title: 'Unidad 31: entah ... entah — alternativas no resueltas',
                                subtitle: 'dos posibilidades y un resultado',
                                description: 'Interpreta alternativas inciertas introducidas por entah y su relación con el resultado de la oración.',
                                goal: 'Reconocer las dos alternativas, la elipsis habitual en la segunda y la posibilidad de presentar primero la cláusula de resultado.',
                                vocab: [],
                                lessons: [
                                    {
                                        title: '1. Entah A, entah B: dos posibilidades',
                                        objective: 'Identifica las dos alternativas que presenta la correlación entah ... entah.',
                                        grammar: 'Sneddon et al. (2010), §4.95 describe una construcción que presenta dos posibles causas o circunstancias con entah y después indica el resultado. En «Entah dia bodoh entah malas, dia tidak pernah menyelesaikan pekerjaannya», las alternativas son bodoh y malas; el resultado es que nunca termina su trabajo.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u31_l1_e1', type: 'mc', prompt: 'En «Entah dia bodoh entah malas, dia tidak pernah menyelesaikan pekerjaannya», ¿qué elementos son las alternativas?', options: ['bodoh y malas', 'dia y pekerjaannya', 'tidak y pernah'], answer: 0, explanation: 'Las dos posibilidades se introducen con entah; la cláusula final expresa el resultado.' },
                                            { id: 'b2u31_l1_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Sea porque es tonto o porque es perezoso, nunca termina su trabajo».', answer: 'Entah dia bodoh entah malas, dia tidak pernah menyelesaikan pekerjaannya.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.95.' },
                                            { id: 'b2u31_l1_e3', type: 'order', prompt: 'Ordena el ejemplo documentado.', words: ['Entah', 'dia', 'bodoh', 'entah', 'malas,', 'dia', 'tidak', 'pernah', 'menyelesaikan', 'pekerjaannya.'], correctOrder: ['Entah', 'dia', 'bodoh', 'entah', 'malas,', 'dia', 'tidak', 'pernah', 'menyelesaikan', 'pekerjaannya.'], explanation: 'Las alternativas preceden al resultado en este ejemplo.' }
                                        ]
                                    },
                                    {
                                        title: '2. Entah ... entah tidak: sí o no',
                                        objective: 'Reconoce una alternativa afirmativa y su contraparte negativa con elipsis.',
                                        grammar: 'La fuente documenta «Entah disetujui entah tidak, dia tetap akan mengusulkan gagasannya». La segunda parte omite el verbo repetido: entah tidak equivale aquí a «no se sabe si se aprueba o no». La cláusula principal expresa lo que ocurrirá en cualquiera de los dos casos.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u31_l2_e1', type: 'mc', prompt: '¿Qué se omite en «entah disetujui entah tidak»?', options: ['La repetición de disetujui después de tidak', 'El sujeto de la oración principal', 'La primera partícula entah'], answer: 0, explanation: 'La segunda alternativa elide el predicado que ya aparece en la primera.' },
                                            { id: 'b2u31_l2_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Sea aprobado o no, él seguirá proponiendo su idea».', answer: 'Entah disetujui entah tidak, dia tetap akan mengusulkan gagasannya.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.95.' },
                                            { id: 'b2u31_l2_e3', type: 'order', prompt: 'Ordena el ejemplo documentado.', words: ['Entah', 'disetujui', 'entah', 'tidak,', 'dia', 'tetap', 'akan', 'mengusulkan', 'gagasannya.'], correctOrder: ['Entah', 'disetujui', 'entah', 'tidak,', 'dia', 'tetap', 'akan', 'mengusulkan', 'gagasannya.'], explanation: 'La segunda alternativa negativa aparece abreviada; no se repite disetujui.' }
                                        ]
                                    },
                                    {
                                        title: '3. Elipsis dentro de las alternativas',
                                        objective: 'Interpreta la omisión de un elemento compartido en la segunda alternativa.',
                                        grammar: 'En el primer ejemplo, «Entah dia bodoh entah malas», el sujeto dia se expresa en la primera alternativa y no se repite antes de malas. Sneddon et al. señala que la elipsis de elementos de la cláusula en los miembros con entah es habitual. No hay que interpretar malas como una alternativa sin sujeto.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u31_l3_e1', type: 'mc', prompt: 'En «Entah dia bodoh entah malas», ¿qué se recupera antes de malas?', options: ['El sujeto dia', 'El verbo menyelesaikan', 'La cláusula de resultado'], answer: 0, explanation: 'El sujeto compartido no necesita repetirse en la segunda alternativa.' },
                                            { id: 'b2u31_l3_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «No se sabe si es tonto o perezoso; nunca termina su trabajo».', answer: 'Entah dia bodoh entah malas, dia tidak pernah menyelesaikan pekerjaannya.', answerLanguage: 'id', direction: 'es→id', explanation: 'Se reutiliza el ejemplo fuente de §4.95; no se crea una oración indonesia nueva.' },
                                            { id: 'b2u31_l3_e3', type: 'write', prompt: 'Explica en español qué elemento se omite en la segunda alternativa del ejemplo y por qué se puede recuperar.', answerLanguage: 'es', hint: 'Compara «dia bodoh» con «malas».', modelAnswer: 'El sujeto dia se expresa en la primera alternativa y se recupera en la segunda; por eso no es necesario repetirlo antes de malas.' }
                                        ]
                                    },
                                    {
                                        title: '4. El resultado puede aparecer primero',
                                        objective: 'Reconoce la posición final de las alternativas cuando la cláusula de resultado abre la oración.',
                                        grammar: '§4.95 indica que la cláusula que expresa el resultado también puede aparecer primero. El ejemplo de los monos comienza con «Kalau mati secara alami biasanya monyet ini tidak ditemukan» y añade después dos explicaciones posibles con entah. La correlación no exige que las alternativas aparezcan al principio.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u31_l4_e1', type: 'mc', prompt: 'En el ejemplo de los monos, ¿qué aparece primero?', options: ['La consecuencia: normalmente no se encuentran', 'Las dos alternativas con entah', 'Una pregunta directa'], answer: 0, explanation: 'La fuente permite colocar primero la cláusula que expresa el resultado.' },
                                            { id: 'b2u31_l4_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio el ejemplo documentado sobre los monos y las dos posibles explicaciones.', answer: 'Kalau mati secara alami biasanya monyet ini tidak ditemukan, entah dikubur oleh monyet lainnya, entah kebiasaan monyet itu menyembunyikan diri sebelum mati.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.95.' },
                                            { id: 'b2u31_l4_e3', type: 'order', prompt: 'Ordena el comienzo del ejemplo documentado.', words: ['Kalau', 'mati', 'secara', 'alami', 'biasanya', 'monyet', 'ini', 'tidak', 'ditemukan,'], correctOrder: ['Kalau', 'mati', 'secara', 'alami', 'biasanya', 'monyet', 'ini', 'tidak', 'ditemukan,'], explanation: 'La oración presenta primero el resultado general antes de enumerar las alternativas.' }
                                        ]
                                    },
                                    {
                                        title: '5. Integración: alternativas y resultado',
                                        objective: 'Distingue las dos alternativas inciertas, la elipsis y el orden de la cláusula de resultado.',
                                        grammar: 'La construcción entah ... entah no afirma cuál alternativa es verdadera. Puede presentar dos causas o circunstancias antes del resultado, o añadirlas después de la cláusula que expresa el resultado. La elipsis de elementos repetidos es habitual. No se debe confundir esta estructura con una pregunta directa.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u31_l5_e1', type: 'mc', prompt: '¿Qué tienen en común los ejemplos de §4.95?', options: ['Presentan alternativas no resueltas con entah', 'Afirman que ambas alternativas son verdaderas', 'Formulan preguntas directas al interlocutor'], answer: 0, explanation: 'Entah presenta posibilidades cuya elección no se resuelve en la oración.' },
                                            { id: 'b2u31_l5_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «No se sabe si fue aprobado o no; él seguirá proponiendo su idea».', answer: 'Entah disetujui entah tidak, dia tetap akan mengusulkan gagasannya.', answerLanguage: 'id', direction: 'es→id', explanation: 'Reutiliza el ejemplo documentado de §4.95.' },
                                            { id: 'b2u31_l5_e3', type: 'order', prompt: 'Ordena la oración completa con las alternativas antes del resultado.', words: ['Entah', 'dia', 'bodoh', 'entah', 'malas,', 'dia', 'tidak', 'pernah', 'menyelesaikan', 'pekerjaannya.'], correctOrder: ['Entah', 'dia', 'bodoh', 'entah', 'malas,', 'dia', 'tidak', 'pernah', 'menyelesaikan', 'pekerjaannya.'], explanation: 'El ejemplo combina las alternativas y el resultado en una sola oración.' },
                                            { id: 'b2u31_l5_e4', type: 'write', prompt: 'Reconstruye de memoria un ejemplo documentado de U31 y explica en español cómo se relacionan sus alternativas con el resultado.', answerLanguage: 'id', hint: 'Elige uno de los tres ejemplos fuente; no inventes una oración indonesia nueva.', modelAnswer: 'Entah dia bodoh entah malas, dia tidak pernah menyelesaikan pekerjaannya.' }
                                        ]
                                    }
                                ]
                            },
{
                                id: 'b2_u32',
                                title: 'Unidad 32: kalau/apabila ... maka — condición y consecuencia explícita',
                                subtitle: 'marcar con claridad el resultado de una condición',
                                description: 'Relaciona una cláusula condicional introducida por kalau o apabila con una cláusula de consecuencia que comienza con maka.',
                                goal: 'Distinguir el conector de condición de maka, que introduce explícitamente la consecuencia en la estructura correlativa descrita en §4.96.',
                                vocab: [],
                                lessons: [
                                    {
                                        title: '1. Maka introduce la consecuencia',
                                        objective: 'Identifica maka como el marcador que abre la cláusula de consecuencia después de una condición.',
                                        grammar: 'Sneddon et al. (2010), §4.96 explica que kalau y apabila introducen una cláusula subordinada de condición. Esta puede coaparecer con una cláusula que comienza con maka, «entonces», y expresa la consecuencia. En «Apabila pemerintah Sri Langka tidak mengambil langkah tegas, maka India akan protes», la condición es que el gobierno no tome medidas firmes y la consecuencia es que India protestará.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u32_l1_e1', type: 'mc', prompt: 'En «Apabila pemerintah Sri Langka tidak mengambil langkah tegas, maka India akan protes», ¿qué introduce maka?', options: ['La consecuencia de la condición', 'La condición subordinada', 'Una concesión'], answer: 0, explanation: 'La cláusula que comienza con maka expresa lo que ocurre como consecuencia.' },
                                            { id: 'b2u32_l1_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Si el gobierno de Sri Lanka no toma medidas firmes, entonces India protestará».', answer: 'Apabila pemerintah Sri Langka tidak mengambil langkah tegas, maka India akan protes.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.96.' },
                                            { id: 'b2u32_l1_e3', type: 'order', prompt: 'Ordena el ejemplo documentado.', words: ['Apabila', 'pemerintah', 'Sri', 'Langka', 'tidak', 'mengambil', 'langkah', 'tegas,', 'maka', 'India', 'akan', 'protes.'], correctOrder: ['Apabila', 'pemerintah', 'Sri', 'Langka', 'tidak', 'mengambil', 'langkah', 'tegas,', 'maka', 'India', 'akan', 'protes.'], explanation: 'La condición aparece primero; maka introduce la consecuencia.' }
                                        ]
                                    },
                                    {
                                        title: '2. Kalau y apabila presentan la condición',
                                        objective: 'Reconoce los dos conectores condicionales documentados en la estructura con maka.',
                                        grammar: 'La sección 4.96 presenta tanto apabila como kalau antes de maka. Ambos introducen la condición; el marcador maka no reemplaza ese conector, sino que abre la cláusula que expresa el resultado. El segundo ejemplo es «Kalau teori ini benar, maka jawaban itu harus kita pertimbangkan lagi».',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u32_l2_e1', type: 'mc', prompt: 'En el ejemplo «Kalau teori ini benar, maka jawaban itu harus kita pertimbangkan lagi», ¿qué palabra introduce la condición?', options: ['Kalau', 'Maka', 'Harus'], answer: 0, explanation: 'Kalau introduce la condición «si esta teoría es correcta».' },
                                            { id: 'b2u32_l2_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Si esta teoría es correcta, entonces debemos reconsiderar esa respuesta».', answer: 'Kalau teori ini benar, maka jawaban itu harus kita pertimbangkan lagi.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.96.' },
                                            { id: 'b2u32_l2_e3', type: 'order', prompt: 'Ordena el segundo ejemplo documentado.', words: ['Kalau', 'teori', 'ini', 'benar,', 'maka', 'jawaban', 'itu', 'harus', 'kita', 'pertimbangkan', 'lagi.'], correctOrder: ['Kalau', 'teori', 'ini', 'benar,', 'maka', 'jawaban', 'itu', 'harus', 'kita', 'pertimbangkan', 'lagi.'], explanation: 'Kalau introduce la condición y maka marca el comienzo de la consecuencia.' }
                                        ]
                                    },
                                    {
                                        title: '3. Separar condición y consecuencia',
                                        objective: 'Distingue el contenido de la cláusula condicional del contenido de la consecuencia.',
                                        grammar: 'La primera parte responde a «¿bajo qué condición?»; la parte que comienza con maka responde a «¿qué consecuencia se sigue?». En el ejemplo del gobierno, la condición es la falta de medidas firmes y la consecuencia es la protesta de India. En el ejemplo de la teoría, la condición es que la teoría sea correcta y la consecuencia es reconsiderar la respuesta.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u32_l3_e1', type: 'mc', prompt: 'En el ejemplo del gobierno de Sri Langka, ¿cuál es la consecuencia?', options: ['India akan protes', 'pemerintah Sri Langka tidak mengambil langkah tegas', 'Apabila'], answer: 0, explanation: 'La consecuencia aparece después de maka: India protestará.' },
                                            { id: 'b2u32_l3_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Si esta teoría es correcta, entonces debemos reconsiderar esa respuesta».', answer: 'Kalau teori ini benar, maka jawaban itu harus kita pertimbangkan lagi.', answerLanguage: 'id', direction: 'es→id', explanation: 'Se reutiliza el segundo ejemplo documentado de §4.96.' },
                                            { id: 'b2u32_l3_e3', type: 'order', prompt: 'Ordena el ejemplo del gobierno de Sri Langka.', words: ['Apabila', 'pemerintah', 'Sri', 'Langka', 'tidak', 'mengambil', 'langkah', 'tegas,', 'maka', 'India', 'akan', 'protes.'], correctOrder: ['Apabila', 'pemerintah', 'Sri', 'Langka', 'tidak', 'mengambil', 'langkah', 'tegas,', 'maka', 'India', 'akan', 'protes.'], explanation: 'La coma separa la condición inicial de la cláusula de consecuencia.' }
                                        ]
                                    },
                                    {
                                        title: '4. Maka frente a una condición simple',
                                        objective: 'Compara la condición básica ya estudiada con la correlación explícita de B2.',
                                        grammar: 'B1 U18 ya enseña kalau/jika como conectores de condición y practica resultados como «Kalau hujan, saya akan pulang». U32 no vuelve a enseñar esa base: añade la organización explícita «condición, maka consecuencia», tal como la describe §4.96. Maka pertenece a la cláusula de resultado, no a la condición.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u32_l4_e1', type: 'mc', prompt: '¿Qué añade la estructura de U32 frente a la condición básica de B1 U18?', options: ['Maka marca explícitamente el comienzo de la consecuencia', 'Maka sustituye siempre a kalau', 'Maka convierte la condición en una concesión'], answer: 0, explanation: 'La condición sigue introducida por kalau o apabila; maka hace explícita la cláusula de consecuencia.' },
                                            { id: 'b2u32_l4_e2', type: 'mc', prompt: '¿Cuál de estas palabras abre la cláusula de consecuencia en los dos ejemplos de §4.96?', options: ['maka', 'apabila', 'kalau'], answer: 0, explanation: 'Maka precede a la cláusula que expresa el resultado.' },
                                            { id: 'b2u32_l4_e3', type: 'order', prompt: 'Ordena el ejemplo sobre la teoría y la respuesta.', words: ['Kalau', 'teori', 'ini', 'benar,', 'maka', 'jawaban', 'itu', 'harus', 'kita', 'pertimbangkan', 'lagi.'], correctOrder: ['Kalau', 'teori', 'ini', 'benar,', 'maka', 'jawaban', 'itu', 'harus', 'kita', 'pertimbangkan', 'lagi.'], explanation: 'La condición precede a la cláusula de consecuencia marcada por maka.' }
                                        ]
                                    },
                                    {
                                        title: '5. Integración: condición y resultado',
                                        objective: 'Interpreta y reconstruye los dos ejemplos documentados sin confundir los conectores.',
                                        grammar: 'Recuerda la distribución: kalau o apabila introducen la condición; maka introduce la consecuencia. La construcción permite hacer visible la relación entre ambas cláusulas. Los dos ejemplos de §4.96 muestran una condición negativa sobre medidas gubernamentales y una condición sobre la validez de una teoría.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u32_l5_e1', type: 'mc', prompt: '¿Qué análisis describe correctamente «Kalau teori ini benar, maka jawaban itu harus kita pertimbangkan lagi»?', options: ['Kalau introduce la condición y maka introduce la consecuencia', 'Maka introduce la condición y kalau la consecuencia', 'Las dos palabras expresan concesión'], answer: 0, explanation: 'La condición es que la teoría sea correcta; la consecuencia es reconsiderar la respuesta.' },
                                            { id: 'b2u32_l5_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Si el gobierno de Sri Lanka no toma medidas firmes, entonces India protestará».', answer: 'Apabila pemerintah Sri Langka tidak mengambil langkah tegas, maka India akan protes.', answerLanguage: 'id', direction: 'es→id', explanation: 'Recupera el ejemplo documentado de §4.96.' },
                                            { id: 'b2u32_l5_e3', type: 'write', prompt: 'Explica en español qué diferencia hay entre el conector condicional y el marcador de consecuencia en los ejemplos de U32.', answerLanguage: 'es', hint: 'Indica qué función cumplen kalau/apabila y qué función cumple maka.', modelAnswer: 'Kalau y apabila introducen la condición; maka introduce la cláusula que expresa la consecuencia.' },
                                            { id: 'b2u32_l5_e4', type: 'write', prompt: 'Reconstruye de memoria uno de los dos ejemplos documentados de U32; no inventes una oración indonesia nueva.', answerLanguage: 'id', hint: 'Elige el ejemplo del gobierno de Sri Langka o el de la teoría; identifica mentalmente la condición y la consecuencia.', modelAnswer: 'Kalau teori ini benar, maka jawaban itu harus kita pertimbangkan lagi.' }
                                        ]
                                    }
                                ]
                            },
{
                                id: 'b2_u33',
                                title: 'Unidad 33: jangankan ... pun — escala de expectativa',
                                subtitle: 'ni siquiera X; incluso Y',
                                description: 'Interpreta la correlación jangankan ... pun y el aumento de expectativa entre dos miembros.',
                                goal: 'Reconocer cómo jangankan introduce el primer miembro y pun marca el segundo como una extensión escalar de la misma predicación.',
                                vocab: [],
                                lessons: [
                                    {
                                        title: '1. Jangankan ... pun: dos miembros en escala',
                                        objective: 'Identifica la relación entre el primer miembro con jangankan y el segundo con pun.',
                                        grammar: 'Sneddon et al. (2010), §4.97 describe una construcción en la que la acción se aplica al primer sintagma y, de manera todavía más sorprendente, también al segundo. En «Jangankan orang lain, orang tuanya sendiri pun tidak dihormati», jangankan introduce orang lain y pun marca orang tuanya sendiri como el segundo miembro de la escala.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u33_l1_e1', type: 'mc', prompt: 'En «Jangankan orang lain, orang tuanya sendiri pun tidak dihormati», ¿qué función cumple pun?', options: ['Marca el segundo miembro de la correlación', 'Introduce la primera alternativa', 'Niega el verbo'], answer: 0, explanation: 'Jangankan introduce el primer miembro; pun aparece en el segundo.' },
                                            { id: 'b2u33_l1_e2', type: 'translate_es_id', prompt: 'Traduce el ejemplo documentado: «No respeta a otras personas; ni siquiera respeta a sus propios padres».', answer: 'Jangankan orang lain, orang tuanya sendiri pun tidak dihormati.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.97.' },
                                            { id: 'b2u33_l1_e3', type: 'order', prompt: 'Ordena el ejemplo documentado.', words: ['Jangankan', 'orang', 'lain,', 'orang', 'tuanya', 'sendiri', 'pun', 'tidak', 'dihormati.'], correctOrder: ['Jangankan', 'orang', 'lain,', 'orang', 'tuanya', 'sendiri', 'pun', 'tidak', 'dihormati.'], explanation: 'El primer miembro sigue a jangankan y el segundo lleva pun.' }
                                        ]
                                    },
                                    {
                                        title: '2. Jangankan rumah, kamar pun ...',
                                        objective: 'Interpreta la escala cuando el segundo miembro es algo que tampoco se alcanza o posee.',
                                        grammar: 'El ejemplo «Jangankan rumah, kamar pun belum punya» muestra que ni siquiera se tiene kamar (una habitación), mucho menos rumah (una casa). La traducción de la fuente conserva la relación escalar: «He doesn’t even have a room yet, much less a house». No inviertas el orden de los dos miembros.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u33_l2_e1', type: 'mc', prompt: 'En «Jangankan rumah, kamar pun belum punya», ¿qué indica la cláusula final?', options: ['Que todavía no tiene ni una habitación', 'Que ya tiene una casa', 'Que está buscando una habitación'], answer: 0, explanation: 'La fuente traduce el ejemplo como que ni siquiera tiene una habitación, mucho menos una casa.' },
                                            { id: 'b2u33_l2_e2', type: 'translate_es_id', prompt: 'Traduce el ejemplo documentado: «No tiene ni siquiera una habitación todavía, mucho menos una casa».', answer: 'Jangankan rumah, kamar pun belum punya.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.97.' },
                                            { id: 'b2u33_l2_e3', type: 'order', prompt: 'Ordena el ejemplo sobre la casa y la habitación.', words: ['Jangankan', 'rumah,', 'kamar', 'pun', 'belum', 'punya.'], correctOrder: ['Jangankan', 'rumah,', 'kamar', 'pun', 'belum', 'punya.'], explanation: 'La primera frase nominal aparece tras jangankan; la segunda precede a pun.' }
                                        ]
                                    },
                                    {
                                        title: '3. El segundo miembro también puede ser el hablante',
                                        objective: 'Reconoce el segundo miembro escalar cuando incluye al hablante y su reacción.',
                                        grammar: 'En «Jangankan Ida Betara, saya pun risih kalau melihat jemuran di depan pura», jangankan introduce Ida Betara y pun acompaña saya. La unidad conserva el ejemplo de la fuente sin ampliar su referencia cultural ni inventar una interpretación adicional.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u33_l3_e1', type: 'mc', prompt: 'En el tercer ejemplo de §4.97, ¿qué sintagma aparece con pun?', options: ['saya', 'Ida Betara', 'jemuran'], answer: 0, explanation: 'El segundo miembro de la correlación es saya pun.' },
                                            { id: 'b2u33_l3_e2', type: 'translate_es_id', prompt: 'Traduce el ejemplo documentado: «Por no hablar de Ida Betara, incluso yo me siento incómodo al ver ropa tendida delante del templo».', answer: 'Jangankan Ida Betara, saya pun risih kalau melihat jemuran di depan pura.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.97.' },
                                            { id: 'b2u33_l3_e3', type: 'order', prompt: 'Ordena el ejemplo documentado con saya.', words: ['Jangankan', 'Ida', 'Betara,', 'saya', 'pun', 'risih', 'kalau', 'melihat', 'jemuran', 'di', 'depan', 'pura.'], correctOrder: ['Jangankan', 'Ida', 'Betara,', 'saya', 'pun', 'risih', 'kalau', 'melihat', 'jemuran', 'di', 'depan', 'pura.'], explanation: 'Pun sigue al segundo miembro, saya.' }
                                        ]
                                    },
                                    {
                                        title: '4. Pun escalar, no una suma cualquiera',
                                        objective: 'Distingue la lectura escalar de jangankan ... pun de un uso aditivo aislado de pun.',
                                        grammar: 'B2 U15 ya presentó pun como partícula focalizadora/aditiva. En U33 se estudia su función dentro de la correlación: jangankan abre el primer miembro y pun marca el segundo, que amplía la expectativa de la misma predicación. No reduzcas el patrón a dos elementos simplemente enumerados.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u33_l4_e1', type: 'mc', prompt: '¿Qué diferencia a la construcción de U33 del uso aditivo aislado de pun?', options: ['Pun aparece en el segundo miembro de una escala introducida por jangankan', 'Pun sustituye a todos los conectores', 'Jangankan introduce una pregunta'], answer: 0, explanation: 'La relación entre los dos miembros es parte central de la construcción.' },
                                            { id: 'b2u33_l4_e2', type: 'mc', prompt: '¿Dónde aparece jangankan en los ejemplos documentados?', options: ['Antes del primer miembro', 'Después de pun', 'Al final de la oración'], answer: 0, explanation: 'Jangankan introduce el primer sintagma de la correlación.' },
                                            { id: 'b2u33_l4_e3', type: 'order', prompt: 'Reconstruye el ejemplo documentado con rumah y kamar.', words: ['Jangankan', 'rumah,', 'kamar', 'pun', 'belum', 'punya.'], correctOrder: ['Jangankan', 'rumah,', 'kamar', 'pun', 'belum', 'punya.'], explanation: 'El orden conserva la secuencia jangankan + primer miembro, segundo miembro + pun.' }
                                        ]
                                    },
                                    {
                                        title: '5. Integración: expectativa y alcance',
                                        objective: 'Interpreta y reconstruye la correlación con los tres ejemplos de §4.97.',
                                        grammar: 'La forma general es jangankan + primer miembro, segundo miembro + pun + predicación. La fuente muestra que el segundo miembro puede ser una persona, una posesión o el propio hablante. El sentido exacto depende de los miembros y del contexto; no agregues una tercera alternativa que la oración no contiene.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u33_l5_e1', type: 'mc', prompt: '¿Qué análisis resume mejor jangankan ... pun?', options: ['Una escala en la que la predicación alcanza también al segundo miembro', 'Una pregunta con dos respuestas', 'Una condición seguida de consecuencia'], answer: 0, explanation: 'La fuente describe una extensión escalar de la acción al segundo miembro.' },
                                            { id: 'b2u33_l5_e2', type: 'translate_es_id', prompt: 'Traduce el ejemplo documentado sobre otras personas y los padres.', answer: 'Jangankan orang lain, orang tuanya sendiri pun tidak dihormati.', answerLanguage: 'id', direction: 'es→id', explanation: 'Se reutiliza literalmente el primer ejemplo de §4.97.' },
                                            { id: 'b2u33_l5_e3', type: 'write', prompt: 'Explica en español qué aporta jangankan y qué aporta pun en esta correlación.', answerLanguage: 'es', hint: 'Describe la función del primer miembro y la extensión escalar al segundo.', modelAnswer: 'Jangankan introduce el primer miembro de la escala; pun marca el segundo, al que también se aplica la predicación.' },
                                            { id: 'b2u33_l5_e4', type: 'write', prompt: 'Reconstruye de memoria uno de los tres ejemplos documentados de U33.', answerLanguage: 'id', hint: 'Elige el ejemplo de orang lain, rumah o Ida Betara; no inventes una oración indonesia nueva.', modelAnswer: 'Jangankan rumah, kamar pun belum punya.' }
                                        ]
                                    }
                                ]
                            }
];
units.forEach((unit,index)=>{ unit.unitNumber=31+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2=root.GUARDI_CURRICULUM_BLOCKS.id.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2['31-33']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
