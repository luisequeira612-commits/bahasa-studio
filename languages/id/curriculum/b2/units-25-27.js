(function(root){
'use strict';
const units = [
{
                                id: 'b2_u25',
                                title: 'Unidad 25: secuencia inmediata — begitu ... baru',
                                subtitle: 'no antes de / solo entonces; begitu temporal',
                                description: 'Distingue begitu temporal, que introduce una acción seguida inmediatamente por otra, de begitu de grado–resultado de U24.',
                                goal: 'Reconocer begitu ... baru como correlación temporal inmediata y no confundirla con begitu ... sehingga/sampai de U24.',
                                vocab: [],
                                lessons: [
                                    {
                                        title: '1. Begitu introduce la primera acción',
                                        objective: 'Reconoce begitu como marcador de una primera acción cuya segunda acción ocurre inmediatamente después.',
                                        grammar: 'Sneddon et al. (2010), §4.89, describe begitu como introductor de la primera cláusula en una correlación temporal; la segunda cláusula no necesita un marcador formal y sigue inmediatamente. Ejemplo documentado: «Begitu timbul penyakit baru, segera juga ditemukan obatnya».',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u25_l1_e1', type: 'mc', prompt: '¿Qué función tiene begitu en «Begitu timbul penyakit baru, segera juga ditemukan obatnya»?', options: ['Introduce la primera acción de una secuencia temporal inmediata', 'Expresa el grado de timbul', 'Introduce una corrección contrastiva'], answer: 0, explanation: 'En §4.89, begitu introduce la primera cláusula; la segunda acción sigue inmediatamente.' },
                                            { id: 'b2u25_l1_e2', type: 'translate_es_id', prompt: 'Traduce: «En cuanto aparece una nueva enfermedad, enseguida también se descubre su medicamento».', answer: 'Begitu timbul penyakit baru, segera juga ditemukan obatnya.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.89.' },
                                            { id: 'b2u25_l1_e3', type: 'order', prompt: 'Ordena la oración documentada.', words: ['Begitu', 'timbul', 'penyakit', 'baru,', 'segera', 'juga', 'ditemukan', 'obatnya.'], correctOrder: ['Begitu', 'timbul', 'penyakit', 'baru,', 'segera', 'juga', 'ditemukan', 'obatnya.'], explanation: 'Begitu abre la primera cláusula y segera juga introduce la acción que sigue inmediatamente.' }
                                        ]
                                    },
                                    {
                                        title: '2. La segunda acción ocurre enseguida',
                                        objective: 'Interpreta la relación temporal entre las dos cláusulas y reconoce la función de segera juga en el ejemplo fuente.',
                                        grammar: 'La correlación de §4.89 no necesita un conector formal en la segunda cláusula. El segundo acontecimiento se presenta como inmediatamente posterior al primero. En el ejemplo fuente aparece además segera juga, que hace explícita esa inmediatez.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u25_l2_e1', type: 'mc', prompt: '¿Qué relación hay entre timbul penyakit baru y ditemukan obatnya?', options: ['La segunda acción sigue inmediatamente a la primera', 'La segunda acción es una consecuencia de grado', 'La segunda acción corrige a la primera'], answer: 0, explanation: 'La sección §4.89 trata esta estructura como una secuencia temporal inmediata.' },
                                            { id: 'b2u25_l2_e2', type: 'translate_es_id', prompt: 'Traduce: «En cuanto aparece una nueva enfermedad, enseguida también se descubre su medicamento».', answer: 'Begitu timbul penyakit baru, segera juga ditemukan obatnya.', answerLanguage: 'id', direction: 'es→id', explanation: 'Se reutiliza el ejemplo documentado para recuperación activa.' },
                                            { id: 'b2u25_l2_e3', type: 'mc', prompt: 'En el ejemplo fuente, ¿qué refuerza la idea de inmediatez?', options: ['segera juga', 'penyakit baru', 'obatnya'], answer: 0, explanation: 'Segera significa «enseguida/inmediatamente» y aparece junto a juga en la segunda cláusula.' }
                                        ]
                                    },
                                    {
                                        title: '3. Otro ejemplo documentado: llega la estación lluviosa',
                                        objective: 'Reconoce la misma correlación temporal en un segundo ejemplo de §4.89.',
                                        grammar: 'La fuente documenta «Begitu musim hujan tiba, jalan itu tertutup air». La llegada de la estación lluviosa se presenta primero y la segunda situación sigue inmediatamente.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u25_l3_e1', type: 'mc', prompt: '¿Qué ocurre primero en «Begitu musim hujan tiba, jalan itu tertutup air»?', options: ['Musim hujan tiba', 'Jalan itu tertutup air', 'Ninguna de las dos'], answer: 0, explanation: 'Begitu introduce la primera acción: llega la estación lluviosa.' },
                                            { id: 'b2u25_l3_e2', type: 'translate_es_id', prompt: 'Traduce: «En cuanto llega la estación lluviosa, esas carreteras quedan cubiertas de agua».', answer: 'Begitu musim hujan tiba, jalan itu tertutup air.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.89.' },
                                            { id: 'b2u25_l3_e3', type: 'order', prompt: 'Ordena la oración documentada.', words: ['Begitu', 'musim', 'hujan', 'tiba,', 'jalan', 'itu', 'tertutup', 'air.'], correctOrder: ['Begitu', 'musim', 'hujan', 'tiba,', 'jalan', 'itu', 'tertutup', 'air.'], explanation: 'La primera cláusula comienza con begitu y la segunda sigue sin un conector correlativo adicional.' }
                                        ]
                                    },
                                    {
                                        title: '4. No confundir el begitu temporal con U24',
                                        objective: 'Distingue la secuencia temporal de §4.89 de la correlación de grado y resultado de §4.88.',
                                        grammar: 'U24 enseña begitu + grado ... sehingga/sampai + resultado. U25 enseña begitu + primera acción ... segunda acción inmediata. En U25, begitu no modifica un adjetivo para expresar intensidad; introduce una cláusula temporal.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u25_l4_e1', type: 'mc', prompt: '¿Cuál estructura corresponde a U25?', options: ['begitu + primera acción ... segunda acción inmediata', 'begitu + grado ... sehingga + resultado', 'bukan hanya ... melainkan juga'], answer: 0, explanation: 'U25 desarrolla el uso temporal de begitu descrito en §4.89.' },
                                            { id: 'b2u25_l4_e2', type: 'translate_es_id', prompt: 'Traduce: «En cuanto llega la estación lluviosa, esas carreteras quedan cubiertas de agua».', answer: 'Begitu musim hujan tiba, jalan itu tertutup air.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.89.' },
                                            { id: 'b2u25_l4_e3', type: 'mc', prompt: '¿Qué NO expresa begitu en U25?', options: ['Un grado de intensidad que produce un resultado', 'Una primera acción temporal', 'El inicio de la primera cláusula'], answer: 0, explanation: 'El uso de grado–resultado pertenece a U24; U25 trata el uso temporal.' }
                                        ]
                                    },
                                    {
                                        title: '5. Integración: secuencia inmediata y producción guiada',
                                        objective: 'Selecciona la lectura temporal adecuada y reconstruye los ejemplos documentados de §4.89.',
                                        grammar: 'En la correlación temporal de §4.89, begitu introduce la primera cláusula y la segunda acción ocurre inmediatamente después. La segunda cláusula no requiere un marcador formal; el contexto puede incluir expresiones como segera juga.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u25_l5_e1', type: 'mc', prompt: '¿Qué patrón resume U25?', options: ['begitu + primera acción ... segunda acción inmediata', 'begitu + adjetivo ... sehingga + consecuencia', 'bukan ... melainkan ...'], answer: 0, explanation: 'U25 se centra en la secuencia temporal inmediata de §4.89.' },
                                            { id: 'b2u25_l5_e2', type: 'translate_es_id', prompt: 'Traduce: «En cuanto aparece una nueva enfermedad, enseguida también se descubre su medicamento».', answer: 'Begitu timbul penyakit baru, segera juga ditemukan obatnya.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.89.' },
                                            { id: 'b2u25_l5_e3', type: 'translate_es_id', prompt: 'Traduce: «En cuanto llega la estación lluviosa, esas carreteras quedan cubiertas de agua».', answer: 'Begitu musim hujan tiba, jalan itu tertutup air.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.89.' },
                                            { id: 'b2u25_l5_e4', type: 'write', prompt: 'Reconstruye de memoria un ejemplo documentado de U25 y explica en español por qué pertenece al uso temporal de begitu.', answerLanguage: 'id', hint: 'Elige uno de los dos ejemplos fuente trabajados en la unidad; no inventes una oración indonesia nueva.', modelAnswer: 'Begitu musim hujan tiba, jalan itu tertutup air.' }
                                        ]
                                    }
                                ],
                            },
{
                                id: 'b2_u26',
                                title: 'Unidad 26: cambio proporcional — makin / semakin ... makin / semakin',
                                subtitle: 'cuanto más ..., más ...; progresión paralela',
                                description: 'Expresa cómo aumenta el grado de una cualidad o situación a medida que aumenta el grado de otra, usando correlaciones con makin, semakin, kian, tambah o bertambah.',
                                goal: 'Reconocer y producir la correlación proporcional de §4.90 y distinguirla del simple modificador makin en una sola cláusula.',
                                vocab: [],
                                lessons: [
                                    {
                                        title: '1. La correlación makin ... makin',
                                        objective: 'Reconoce la relación proporcional entre dos cláusulas con adverbios de aumento.',
                                        grammar: 'Sneddon et al. (2010), §4.90 describe dos cláusulas adjetivales en relación correlativa: al aumentar el grado del primer adjetivo, también aumenta el grado del segundo. Cada cláusula lleva un modificador como makin, semakin, kian, tambah o bertambah. Ejemplo documentado: «Ali makin besar makin sombong».',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u26_l1_e1', type: 'mc', prompt: '¿Qué relación expresa «Ali makin besar makin sombong»?', options: ['A medida que aumenta una cualidad, también aumenta la otra', 'Una causa seguida de una consecuencia puntual', 'Una corrección entre dos nombres'], answer: 0, explanation: '§4.90 describe una relación correlativa proporcional: el aumento del primer grado acompaña al aumento del segundo.' },
                                            { id: 'b2u26_l1_e2', type: 'translate_es_id', prompt: 'Traduce: «Cuanto mayor se hace Ali, más arrogante se vuelve».', answer: 'Ali makin besar makin sombong.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.90.' },
                                            { id: 'b2u26_l1_e3', type: 'order', prompt: 'Ordena la oración documentada.', words: ['Ali', 'makin', 'besar', 'makin', 'sombong.'], correctOrder: ['Ali', 'makin', 'besar', 'makin', 'sombong.'], explanation: 'Las dos cláusulas correlativas se organizan como makin + grado ... makin + grado.' }
                                        ]
                                    },
                                    {
                                        title: '2. Variantes de makin y semakin',
                                        objective: 'Reconoce las variantes documentadas del modificador en la misma construcción.',
                                        grammar: 'Además de makin, §4.90 enumera semakin, kian, tambah y bertambah como modificadores que pueden aparecer en la correlación. La fuente documenta «Orang itu tambah tua tambah kaya» además del ejemplo con makin.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u26_l2_e1', type: 'mc', prompt: '¿Cuál de estas formas aparece documentada como modificador de aumento en §4.90?', options: ['semakin', 'walaupun', 'karena'], answer: 0, explanation: '§4.90 enumera makin, semakin, kian, tambah y bertambah.' },
                                            { id: 'b2u26_l2_e2', type: 'translate_es_id', prompt: 'Traduce: «Cuanto mayor se hace esa persona, más rica se vuelve».', answer: 'Orang itu tambah tua tambah kaya.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.90.' },
                                            { id: 'b2u26_l2_e3', type: 'mc', prompt: 'En «Orang itu tambah tua tambah kaya», ¿qué función cumple tambah?', options: ['Marca aumento en cada miembro de la correlación', 'Introduce una condición', 'Introduce una concesión'], answer: 0, explanation: 'En el ejemplo fuente, tambah modifica ambos miembros de la correlación.' }
                                        ]
                                    },
                                    {
                                        title: '3. Añadir lama: progresión a lo largo del tiempo',
                                        objective: 'Interpreta makin lama makin como una progresión que aumenta con el paso del tiempo.',
                                        grammar: '§4.90 permite que la primera cláusula contenga lama «largo/de tiempo». La construcción expresa que la segunda cualidad aumenta a medida que pasa el tiempo. Ejemplo documentado: «Ali makin lama makin kurus».',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u26_l3_e1', type: 'mc', prompt: '¿Qué añade lama en «Ali makin lama makin kurus»?', options: ['La dimensión temporal de la progresión', 'Una negación', 'Una comparación con un segundo objeto'], answer: 0, explanation: 'La fuente explica que lama en la primera cláusula indica que el aumento del segundo grado ocurre con el paso del tiempo.' },
                                            { id: 'b2u26_l3_e2', type: 'translate_es_id', prompt: 'Traduce: «Con el paso del tiempo, Ali se vuelve cada vez más delgado».', answer: 'Ali makin lama makin kurus.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.90.' },
                                            { id: 'b2u26_l3_e3', type: 'order', prompt: 'Ordena la oración documentada.', words: ['Ali', 'makin', 'lama', 'makin', 'kurus.'], correctOrder: ['Ali', 'makin', 'lama', 'makin', 'kurus.'], explanation: 'La secuencia temporal makin lama precede al segundo miembro de la correlación.' }
                                        ]
                                    },
                                    {
                                        title: '4. Tiempo y cambio: lama y hari',
                                        objective: 'Reconoce las dos formas documentadas para expresar el paso del tiempo dentro de esta correlación.',
                                        grammar: 'La fuente también permite hari «día» en lugar de lama con este sentido temporal. Ejemplo documentado: «Golongan itu bertambah hari bertambah kuat». El punto de U26 es la progresión proporcional, no simplemente la frecuencia de una acción.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u26_l4_e1', type: 'mc', prompt: '¿Qué palabra puede sustituir a lama en la construcción temporal descrita en §4.90?', options: ['hari', 'namun', 'sehingga'], answer: 0, explanation: '§4.90 indica que hari puede reemplazar a lama con el mismo sentido de duración en esta construcción.' },
                                            { id: 'b2u26_l4_e2', type: 'translate_es_id', prompt: 'Traduce: «Ese grupo se hace cada vez más fuerte con el paso de los días».', answer: 'Golongan itu bertambah hari bertambah kuat.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.90.' },
                                            { id: 'b2u26_l4_e3', type: 'mc', prompt: '¿Qué distingue U26 de un simple «makin» en una sola cláusula?', options: ['La correlación vincula el aumento de dos grados', 'Makіn solo puede aparecer con sustantivos', 'La estructura siempre necesita sehingga'], answer: 0, explanation: 'La construcción correlativa relaciona dos grados que aumentan conjuntamente; no necesita sehingga.' }
                                        ]
                                    },
                                    {
                                        title: '5. Integración y contraste',
                                        objective: 'Selecciona la correlación proporcional adecuada y distingue cambio progresivo de otras relaciones ya estudiadas.',
                                        grammar: 'U26 resume §4.90: dos miembros correlativos muestran aumentos paralelos. Puede aparecer makin, semakin, kian, tambah o bertambah; lama o hari pueden situar la progresión en el tiempo. No se debe confundir con U24, donde begitu/sedemikian introduce grado y sehingga/sampai introduce resultado.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u26_l5_e1', type: 'mc', prompt: '¿Cuál patrón resume U26?', options: ['aumento del primer grado ... aumento del segundo grado', 'grado ... resultado con sehingga/sampai', 'condición ... resultado con maka'], answer: 0, explanation: 'U26 trata la correlación proporcional de §4.90.' },
                                            { id: 'b2u26_l5_e2', type: 'translate_es_id', prompt: 'Traduce: «El precio de los productos aumenta cada vez más con el paso del tiempo».', answer: 'Harga barang semakin lama semakin tinggi.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.90.' },
                                            { id: 'b2u26_l5_e3', type: 'translate_es_id', prompt: 'Traduce: «Cuanto más a menudo se encuentran, más a menudo discuten».', answer: 'Makin sering mereka bertemu, makin sering mereka bertengkar.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado en material de referencia de Sneddon; se mantiene como ejemplo source-bound para la correlación de aumento.' },
                                            { id: 'b2u26_l5_e4', type: 'write', prompt: 'Reconstruye de memoria un ejemplo documentado de U26 y explica en español qué aumenta en los dos miembros.', answerLanguage: 'id', hint: 'Elige uno de los ejemplos fuente trabajados en la unidad; no inventes una oración indonesia nueva.', modelAnswer: 'Harga barang semakin lama semakin tinggi.' }
                                        ]
                                    }
                                ]
                            },
{
                                id: 'b2_u27',
                                title: 'Unidad 27: concesión correlativa — meskipun ... namun',
                                subtitle: 'aunque X, sin embargo Y; contraste concesivo',
                                description: 'Refuerza la relación concesiva mediante una correlación explícita: meskipun, meski o biarpun introducen la primera cláusula y namun, toh o juga hacen explícito el contraste en la segunda.',
                                goal: 'Reconocer la concesión correlativa de §4.91, mantener meskipun/biarpun/meski antes de la segunda cláusula y distinguir namun, toh y juga según la estructura documentada.',
                                vocab: [],
                                lessons: [
                                    {
                                        title: '1. Meskipun ... namun: la concesión explícita',
                                        objective: 'Reconoce que meskipun introduce la primera cláusula concesiva y namun introduce la segunda cláusula en una correlación que enfatiza el contraste.',
                                        grammar: 'Sneddon et al. (2010), §4.91, describe meskipun como introductor de una cláusula de concesión y explica que puede aparecer en relación correlativa con una segunda cláusula que comienza con namun. La cláusula con meskipun debe ir primero. Ejemplo documentado: «Meskipun sawahnya banyak, namun kenikmatan hidup sedikit».',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u27_l1_e1', type: 'mc', prompt: '¿Qué relación expresa «Meskipun sawahnya banyak, namun kenikmatan hidup sedikit»?', options: ['Concesión y contraste', 'Causa y consecuencia', 'Adición de dos elementos'], answer: 0, explanation: 'La fuente describe meskipun ... namun como una relación correlativa de concesión que enfatiza el contraste.' },
                                            { id: 'b2u27_l1_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Aunque tiene muchos arrozales, sin embargo los placeres de la vida son pocos».', answer: 'Meskipun sawahnya banyak, namun kenikmatan hidup sedikit.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.91.' },
                                            { id: 'b2u27_l1_e3', type: 'order', prompt: 'Ordena la oración documentada.', words: ['Meskipun', 'sawahnya', 'banyak,', 'namun', 'kenikmatan', 'hidup', 'sedikit.'], correctOrder: ['Meskipun', 'sawahnya', 'banyak,', 'namun', 'kenikmatan', 'hidup', 'sedikit.'], explanation: 'La cláusula con meskipun aparece primero y la segunda comienza con namun.' }
                                        ]
                                    },
                                    {
                                        title: '2. Biarpun también puede introducir la primera cláusula',
                                        objective: 'Reconoce biarpun como otra subordinator concesiva que puede participar en la misma correlación con namun.',
                                        grammar: 'La fuente indica que otros subordinadores de concesión también pueden aparecer en esta estructura, entre ellos biarpun. Ejemplo documentado: «Biarpun sumbangannya tidak seberapa, namun dia mempunyai peranan dalam proyek raksasa ini».',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u27_l2_e1', type: 'mc', prompt: '¿Qué palabra introduce la primera cláusula concesiva en el ejemplo de esta lección?', options: ['Biarpun', 'Namun', 'Juga'], answer: 0, explanation: 'Biarpun introduce la primera cláusula; namun introduce la segunda.' },
                                            { id: 'b2u27_l2_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Aunque su contribución no sea gran cosa, sin embargo tiene un papel en este proyecto gigantesco».', answer: 'Biarpun sumbangannya tidak seberapa, namun dia mempunyai peranan dalam proyek raksasa ini.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.91.' },
                                            { id: 'b2u27_l2_e3', type: 'order', prompt: 'Ordena la oración documentada.', words: ['Biarpun', 'sumbangannya', 'tidak', 'seberapa,', 'namun', 'dia', 'mempunyai', 'peranan', 'dalam', 'proyek', 'raksasa', 'ini.'], correctOrder: ['Biarpun', 'sumbangannya', 'tidak', 'seberapa,', 'namun', 'dia', 'mempunyai', 'peranan', 'dalam', 'proyek', 'raksasa', 'ini.'], explanation: 'Biarpun introduce la concesión y namun marca el segundo miembro contrastivo.' }
                                        ]
                                    },
                                    {
                                        title: '3. Variantes del segundo miembro: namun, toh y juga',
                                        objective: 'Distingue las formas documentadas para reforzar el contraste en la segunda cláusula.',
                                        grammar: '§4.91 permite namun como marcador de la segunda cláusula, toh con sentido de «sin embargo» y juga después del predicado con sentido de «de todos modos». La fuente muestra también combinaciones fuertes de namun, toh y juga.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u27_l3_e1', type: 'mc', prompt: 'En «Meskipun hujan lebat, si Amat pergi juga», ¿qué aporta juga?', options: ['La idea de que la segunda acción ocurre de todos modos', 'La condición de la primera cláusula', 'La negación de la segunda acción'], answer: 0, explanation: 'La fuente explica que juga después del predicado puede expresar «anyway», reforzando que la acción ocurre pese a la primera situación.' },
                                            { id: 'b2u27_l3_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Aunque llovía mucho, Amat se fue de todos modos».', answer: 'Meskipun hujan lebat, si Amat pergi juga.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.91.' },
                                            { id: 'b2u27_l3_e3', type: 'mc', prompt: '¿Qué combinación presenta la fuente como especialmente enfática?', options: ['Meskipun ... namun ... toh ... juga', 'Meskipun ... sehingga ... maka', 'Meskipun ... asal ... melainkan'], answer: 0, explanation: 'La fuente indica que namun, toh y juga pueden aparecer juntos para dar un énfasis especialmente fuerte al contraste.' }
                                        ]
                                    },
                                    {
                                        title: '4. Meski y la concesión sin repetir el patrón completo',
                                        objective: 'Reconoce meski como variante documentada y diferencia la correlación concesiva de una construcción relacionada con tetapi ... juga.',
                                        grammar: 'La fuente presenta «Meski keterangan Suryaman seru, toh terasa kurang meyakinkan». También señala una construcción estrechamente relacionada en la que la primera cláusula no lleva conjunción y la segunda termina en juga, con frecuencia introducida por tetapi: «Dia tidak diundang, tetapi dia datang juga».',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u27_l4_e1', type: 'mc', prompt: '¿Cuál es la función de meski en «Meski keterangan Suryaman seru, toh terasa kurang meyakinkan»?', options: ['Introduce la primera cláusula concesiva', 'Introduce la segunda cláusula', 'Introduce una consecuencia'], answer: 0, explanation: 'Meski es una variante concesiva que introduce la primera cláusula; toh aparece en la segunda.' },
                                            { id: 'b2u27_l4_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Aunque la explicación de Suryaman fue estridente, no resultó del todo convincente».', answer: 'Meski keterangan Suryaman seru, toh terasa kurang meyakinkan.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.91.' },
                                            { id: 'b2u27_l4_e3', type: 'mc', prompt: '¿Qué estructura relacionada documenta también §4.91?', options: ['Una primera cláusula sin conjunción y una segunda con tetapi ... juga', 'Una primera cláusula con asal y una segunda con melainkan', 'Una primera cláusula con sehingga y una segunda con maka'], answer: 0, explanation: 'La fuente da «Dia tidak diundang, tetapi dia datang juga» como construcción estrechamente relacionada.' }
                                        ]
                                    },
                                    {
                                        title: '5. Integración: concesión, contraste y orden',
                                        objective: 'Integra las variantes documentadas y evita invertir el orden de la correlación concesiva.',
                                        grammar: 'En la correlación de §4.91, la cláusula con meskipun, meski o biarpun debe ir primero. La segunda puede comenzar con namun o toh, o contener juga después del predicado; la fuente también documenta la combinación «Meskipun sakit, namun anak-anak ini toh sekolah juga».',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u27_l5_e1', type: 'mc', prompt: '¿Qué orden exige la correlación concesiva de §4.91?', options: ['Primero la cláusula con meskipun/meski/biarpun; después la segunda cláusula', 'Primero la cláusula con namun y después meskipun', 'El orden es siempre indiferente'], answer: 0, explanation: 'La fuente indica explícitamente que la cláusula con meskipun debe aparecer primero.' },
                                            { id: 'b2u27_l5_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Aunque están enfermos, sin embargo estos niños van a la escuela de todos modos».', answer: 'Meskipun sakit, namun anak-anak ini toh sekolah juga.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.91.' },
                                            { id: 'b2u27_l5_e3', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Aunque llovía mucho, Amat se fue de todos modos».', answer: 'Meskipun hujan lebat, si Amat pergi juga.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.91.' },
                                            { id: 'b2u27_l5_e4', type: 'write', prompt: 'Reconstruye de memoria un ejemplo documentado de U27 y explica en español qué hace concesivo al primer miembro y qué refuerza el contraste en el segundo.', answerLanguage: 'id', hint: 'Elige uno de los ejemplos fuente trabajados en la unidad; no inventes una oración indonesia nueva.', modelAnswer: 'Meskipun sakit, namun anak-anak ini toh sekolah juga.' }
                                        ]
                                    }
                                ]
                            }
];
units.forEach((unit,index)=>{ unit.unitNumber=25+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2=root.GUARDI_CURRICULUM_BLOCKS.id.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2['25-27']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
