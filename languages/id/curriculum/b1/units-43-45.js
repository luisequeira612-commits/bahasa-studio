(function(root){
'use strict';
const units = [
{
                            id: 'b1_u43',
                            title: 'Unidad 43: condiciones, relaciones e influencia',
                            desc: 'Explica de qué depende una situación, qué factores la afectan y cómo se relacionan entre sí.',
                            grammar: 'Kondisi significa condición o situación. Hubungan significa relación o vínculo. Bergantung expresa depender de algo; memengaruhi, afectar o influir en algo; berpengaruh, tener influencia o producir un efecto. Estas formas permiten explicar relaciones entre condiciones y resultados.',
                            vocab: [
                                { id: 'b1v166', idn: 'Kondisi', esp: 'Condición; situación', ex: 'Kondisi kerja berubah setiap tahun.', exEsp: 'Las condiciones de trabajo cambian cada año.' },
                                { id: 'b1v167', idn: 'Hubungan', esp: 'Relación; vínculo', ex: 'Ada hubungan antara waktu dan hasil.', exEsp: 'Hay una relación entre el tiempo y el resultado.' },
                                { id: 'b1v168', idn: 'Bergantung', esp: 'Depender de', ex: 'Hasilnya bergantung pada kondisi.', exEsp: 'El resultado depende de las condiciones.' },
                                { id: 'b1v169', idn: 'Memengaruhi', esp: 'Afectar; influir en', ex: 'Cuaca dapat memengaruhi perjalanan.', exEsp: 'El clima puede afectar el viaje.' },
                                { id: 'b1v170', idn: 'Berpengaruh', esp: 'Tener influencia; influir', ex: 'Pengalaman itu berpengaruh pada keputusan.', exEsp: 'Esa experiencia influye en la decisión.' }
                            ],
                            lessons: [
                                {
                                    title: 'Kondisi y hubungan',
                                    objective: 'Describe una condición y explica la relación entre dos factores.',
                                    grammar: 'Kondisi se refiere a una condición o situación. Hubungan expresa la relación o conexión entre dos elementos, como tiempo y resultado.',
                                    reviewVocabIds: ['b1v154', 'b1v155', 'b1v149', 'b1v150', 'b1v151'],
                                    vocabIds: ['b1v166', 'b1v167'],
                                    exercises: [
                                        { vocabId: 'b1v166', type: 'mc', prompt: '¿Qué significa kondisi?', options: ['Condición o situación', 'Semejanza', 'Declaración'], answer: 0, explanation: 'Kondisi significa condición o situación.' },
                                        { vocabId: 'b1v167', type: 'translate_es_id', prompt: 'Traduce: «Hay una relación entre el tiempo y el resultado».', answer: 'Ada hubungan antara waktu dan hasil.', explanation: 'Hubungan significa relación o vínculo.' },
                                        { vocabId: 'b1v166', type: 'order', prompt: 'Ordena: «Las condiciones de trabajo cambian cada año».', words: ['tahun.', 'kerja', 'setiap', 'berubah', 'Kondisi'], correctOrder: ['Kondisi', 'kerja', 'berubah', 'setiap', 'tahun.'], explanation: 'Kondisi kerja es el sujeto y berubah expresa que cambia.' },
                                        { vocabId: 'b1v167', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Ada hubungan antara waktu dan hasil pekerjaan.', explanation: 'La frase relaciona el tiempo con el resultado del trabajo.' },
                                        { vocabId: 'b1v166', type: 'write', prompt: 'Describe una condición que afecta una actividad y explica qué relación tiene con el resultado.', hint: 'Usa kondisi y hubungan.', modelAnswer: 'Kondisi kerja berubah setiap tahun. Ada hubungan antara waktu dan hasil pekerjaan.', explanation: 'La producción presenta una condición y una relación entre factores.' }
                                    ]
                                },
                                {
                                    title: 'Bergantung y memengaruhi',
                                    objective: 'Explica de qué depende un resultado y qué factor puede afectarlo.',
                                    grammar: 'Bergantung expresa depender y suele combinarse con pada para introducir aquello de lo que depende algo. Memengaruhi expresa afectar o influir directamente en una situación, actividad o resultado.',
                                    reviewVocabIds: ['b1v166', 'b1v167', 'b1v154', 'b1v157'],
                                    vocabIds: ['b1v168', 'b1v169'],
                                    exercises: [
                                        { vocabId: 'b1v168', type: 'mc', prompt: '¿Qué expresa bergantung?', options: ['Depender de algo', 'Negar una afirmación', 'Comparar dos cosas'], answer: 0, explanation: 'Bergantung significa depender.' },
                                        { vocabId: 'b1v169', type: 'translate_es_id', prompt: 'Traduce: «El clima puede afectar el viaje».', answer: 'Cuaca dapat memengaruhi perjalanan.', explanation: 'Memengaruhi significa afectar o influir en.' },
                                        { vocabId: 'b1v168', type: 'order', prompt: 'Ordena: «El resultado depende de las condiciones».', words: ['kondisi.', 'bergantung', 'Hasilnya', 'pada'], correctOrder: ['Hasilnya', 'bergantung', 'pada', 'kondisi.'], explanation: 'Bergantung pada introduce el factor del que depende el resultado.' },
                                        { vocabId: 'b1v169', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Cuaca dapat memengaruhi perjalanan kami.', explanation: 'La frase presenta el clima como factor que afecta el viaje.' },
                                        { vocabId: 'b1v169', type: 'write', prompt: 'Explica de qué depende un resultado y qué factor puede influir en él.', hint: 'Integra bergantung y memengaruhi.', modelAnswer: 'Hasilnya bergantung pada kondisi. Cuaca dapat memengaruhi perjalanan kami.', explanation: 'La producción conecta una condición de la que depende un resultado y un factor que lo afecta.' }
                                    ]
                                },
                                {
                                    title: 'Berpengaruh en los resultados',
                                    objective: 'Explica cómo una experiencia o condición ejerce influencia sobre una decisión.',
                                    grammar: 'Berpengaruh significa tener influencia o producir un efecto. Puede combinarse con pada para señalar aquello sobre lo que se ejerce influencia.',
                                    reviewVocabIds: ['b1v166', 'b1v167', 'b1v168', 'b1v169', 'b1v140', 'b1v141'],
                                    vocabIds: ['b1v170'],
                                    exercises: [
                                        { vocabId: 'b1v170', type: 'mc', prompt: '¿Qué significa berpengaruh?', options: ['Tener influencia o producir un efecto', 'Depender de un horario', 'Admitir un error'], answer: 0, explanation: 'Berpengaruh significa tener influencia.' },
                                        { vocabId: 'b1v170', type: 'translate_es_id', prompt: 'Traduce: «Esa experiencia influye en la decisión».', answer: 'Pengalaman itu berpengaruh pada keputusan.', explanation: 'Berpengaruh pada indica aquello sobre lo que algo influye.' },
                                        { vocabId: 'b1v170', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Pengalaman itu berpengaruh pada keputusan akhir.', explanation: 'La frase explica la influencia de una experiencia en una decisión final.' },
                                        { vocabId: 'b1v170', type: 'write', prompt: 'Escribe cuatro frases que expliquen una situación, dos factores relacionados, de qué depende el resultado y qué experiencia influye en la decisión.', hint: 'Integra kondisi, hubungan, bergantung y berpengaruh.', modelAnswer: 'Kondisi kerja berubah setiap tahun. Ada hubungan antara waktu dan hasil pekerjaan. Hasilnya bergantung pada kondisi. Pengalaman itu berpengaruh pada keputusan akhir.', explanation: 'La producción integra condiciones, relaciones, dependencia e influencia.' }
                                    ]
                                }
                            ,
                                {
                                    title: 'Identificar factores que condicionan un resultado',
                                    objective: 'Explica de qué condiciones depende un resultado y qué relación existe entre dos factores.',
                                    grammar: 'Kondisi describe una condición o situación. Hubungan expresa una relación entre elementos. Bergantung pada indica que un resultado depende de una condición.',
                                    reviewVocabIds: ['b1v166', 'b1v167', 'b1v168'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v168', type: 'mc', prompt: '¿Qué expresa bergantung pada?', options: ["Depender de una condición","Negar una acusación","Hacer una estimación"], answer: 0, explanation: 'Bergantung pada indica dependencia de una condición o factor.' },
                                        { vocabId: 'b1v168', type: 'translate_es_id', prompt: 'Traduce: «El resultado depende de las condiciones».', answer: 'Hasilnya bergantung pada kondisi.', explanation: 'Bergantung pada conecta el resultado con la condición de la que depende.' },
                                        { vocabId: 'b1v167', type: 'order', prompt: 'Ordena: «Existe una relación entre el tiempo y el resultado del trabajo».', words: ["pekerjaan.","hasil","waktu","antara","hubungan","Ada","dan"], correctOrder: ["Ada","hubungan","antara","waktu","dan","hasil","pekerjaan."], explanation: 'Hubungan antara presenta la relación entre dos factores.' },
                                        { vocabId: 'b1v166', type: 'write', prompt: 'Describe una situación y explica qué dos factores están relacionados y de qué condición depende el resultado.', hint: 'Usa kondisi, hubungan y bergantung.', modelAnswer: 'Kondisi kerja berubah setiap tahun. Ada hubungan antara waktu dan hasil pekerjaan. Hasilnya bergantung pada kondisi.', explanation: 'La producción conecta una condición, una relación y una dependencia.' }
                                    ]
                                },
                                {
                                    title: 'Explicar cómo una experiencia influye en una decisión',
                                    objective: 'Describe la influencia de una experiencia y distingue influir de depender.',
                                    grammar: 'Memengaruhi expresa afectar o influir directamente en algo. Berpengaruh pada indica tener influencia sobre un resultado o decisión. Bergantung pada expresa dependencia, no necesariamente influencia.',
                                    reviewVocabIds: ['b1v166', 'b1v167', 'b1v168', 'b1v169', 'b1v170'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v170', type: 'mc', prompt: '¿Qué expresa berpengaruh pada?', options: ["Tener influencia sobre algo","Depender de una fecha","Negar un hecho"], answer: 0, explanation: 'Berpengaruh pada expresa tener influencia sobre un resultado o una decisión.' },
                                        { vocabId: 'b1v170', type: 'translate_es_id', prompt: 'Traduce: «Esa experiencia influye en la decisión final».', answer: 'Pengalaman itu berpengaruh pada keputusan akhir.', explanation: 'Berpengaruh pada señala la influencia de una experiencia en una decisión.' },
                                        { vocabId: 'b1v169', type: 'order', prompt: 'Ordena: «Esa decisión afecta el resultado».', words: ["hasil.","memengaruhi","itu","Keputusan"], correctOrder: ["Keputusan","itu","memengaruhi","hasil."], explanation: 'Memengaruhi expresa afectar o influir directamente en algo.' },
                                        { vocabId: 'b1v170', type: 'write', prompt: 'Escribe tres frases: presenta una experiencia, explica qué decisión influye y menciona el resultado.', hint: 'Integra pengalaman, memengaruhi y berpengaruh.', modelAnswer: 'Pengalaman itu berpengaruh pada keputusan akhir. Keputusan itu memengaruhi hasil. Kondisi juga berpengaruh pada keputusan.', explanation: 'La producción conecta una experiencia, su influencia y el resultado.' }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b1_u44',
                            title: 'Unidad 44: estimaciones, posibilidades y potencial',
                            desc: 'Formula estimaciones, expresa posibilidades y distingue lo probable de lo seguro.',
                            grammar: 'Perkiraan significa estimación o previsión y memperkirakan, estimar o calcular. Kemungkinan expresa posibilidad; berpotensi, tener potencial; diperkirakan, se estima o se prevé. Estas formas permiten hablar de escenarios futuros sin presentar una previsión como un hecho seguro.',
                            vocab: [
                                { id: 'b1v171', idn: 'Perkiraan', esp: 'Estimación; previsión', ex: 'Perkiraan itu berdasarkan data terbaru.', exEsp: 'Esa estimación se basa en los datos más recientes.' },
                                { id: 'b1v172', idn: 'Memperkirakan', esp: 'Estimar; calcular; prever', ex: 'Kami memperkirakan biaya perjalanan.', exEsp: 'Estimamos el costo del viaje.' },
                                { id: 'b1v173', idn: 'Kemungkinan', esp: 'Posibilidad; probabilidad', ex: 'Ada kemungkinan hujan besok.', exEsp: 'Existe la posibilidad de que llueva mañana.' },
                                { id: 'b1v174', idn: 'Berpotensi', esp: 'Tener potencial; ser susceptible de', ex: 'Ide itu berpotensi berhasil.', exEsp: 'Esa idea tiene potencial para funcionar.' },
                                { id: 'b1v175', idn: 'Diperkirakan', esp: 'Se estima; se prevé', ex: 'Biaya itu diperkirakan meningkat.', exEsp: 'Se estima que ese costo aumentará.' }
                            ],
                            lessons: [
                                {
                                    title: 'Perkiraan y memperkirakan',
                                    objective: 'Distingue una estimación del acto de calcular o prever un resultado.',
                                    grammar: 'Perkiraan es una estimación o previsión. Memperkirakan expresa hacer esa estimación. Se puede presentar una perkiraan y explicar qué datos se usan para memperkirakan un costo o resultado.',
                                    reviewVocabIds: ['b1v166', 'b1v168', 'b1v170', 'b1v149', 'b1v151'],
                                    vocabIds: ['b1v171', 'b1v172'],
                                    exercises: [
                                        { vocabId: 'b1v171', type: 'mc', prompt: '¿Qué significa perkiraan?', options: ['Estimación o previsión', 'Prevención', 'Recurso'], answer: 0, explanation: 'Perkiraan significa estimación o previsión.' },
                                        { vocabId: 'b1v172', type: 'translate_es_id', prompt: 'Traduce: «Estimamos el costo del viaje».', answer: 'Kami memperkirakan biaya perjalanan.', explanation: 'Memperkirakan expresa estimar o calcular.' },
                                        { vocabId: 'b1v171', type: 'order', prompt: 'Ordena: «Esa estimación se basa en los datos más recientes».', words: ['terbaru.', 'data', 'berdasarkan', 'itu', 'Perkiraan'], correctOrder: ['Perkiraan', 'itu', 'berdasarkan', 'data', 'terbaru.'], explanation: 'Berdasarkan data terbaru explica la base de la estimación.' },
                                        { vocabId: 'b1v172', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kami memperkirakan biaya perjalanan sebelum berangkat.', explanation: 'La frase presenta una estimación antes de iniciar el viaje.' },
                                        { vocabId: 'b1v171', type: 'write', prompt: 'Describe una estimación que necesitas hacer y explica qué información usarás.', hint: 'Integra perkiraan y memperkirakan.', modelAnswer: 'Perkiraan itu berdasarkan data terbaru. Kami memperkirakan biaya perjalanan sebelum berangkat.', explanation: 'La producción presenta una estimación y el proceso de calcularla.' }
                                    ]
                                },
                                {
                                    title: 'Kemungkinan y berpotensi',
                                    objective: 'Expresa que algo es posible y que una idea tiene potencial.',
                                    grammar: 'Kemungkinan nombra una posibilidad o probabilidad. Berpotensi expresa que una persona, idea o situación tiene potencial para producir un resultado.',
                                    reviewVocabIds: ['b1v171', 'b1v172', 'b1v153', 'b1v168'],
                                    vocabIds: ['b1v173', 'b1v174'],
                                    exercises: [
                                        { vocabId: 'b1v173', type: 'mc', prompt: '¿Qué significa kemungkinan?', options: ['Posibilidad o probabilidad', 'Estimación exacta', 'Prevención'], answer: 0, explanation: 'Kemungkinan significa posibilidad o probabilidad.' },
                                        { vocabId: 'b1v174', type: 'translate_es_id', prompt: 'Traduce: «Esa idea tiene potencial para funcionar».', answer: 'Ide itu berpotensi berhasil.', explanation: 'Berpotensi expresa tener potencial.' },
                                        { vocabId: 'b1v173', type: 'order', prompt: 'Ordena: «Existe la posibilidad de que llueva mañana».', words: ['besok.', 'hujan', 'kemungkinan', 'Ada'], correctOrder: ['Ada', 'kemungkinan', 'hujan', 'besok.'], explanation: 'Ada kemungkinan presenta la existencia de una posibilidad.' },
                                        { vocabId: 'b1v174', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Ide itu berpotensi berhasil jika kita bekerja sama.', explanation: 'La frase expresa el potencial de una idea bajo una condición.' },
                                        { vocabId: 'b1v174', type: 'write', prompt: 'Describe una idea, expresa una posibilidad y explica qué podría ayudarla a tener éxito.', hint: 'Usa kemungkinan y berpotensi.', modelAnswer: 'Ada kemungkinan ide itu berhasil. Ide itu berpotensi berhasil jika kita bekerja sama.', explanation: 'La producción expresa posibilidad y potencial sin asegurar el resultado.' }
                                    ]
                                },
                                {
                                    title: 'Diperkirakan y previsiones',
                                    objective: 'Comunica una previsión y diferencia una estimación de un hecho confirmado.',
                                    grammar: 'Diperkirakan es una forma pasiva que significa se estima o se prevé. Permite presentar una previsión sin identificar a quien la realiza. No expresa certeza absoluta.',
                                    reviewVocabIds: ['b1v171', 'b1v172', 'b1v173', 'b1v174', 'b1v152'],
                                    vocabIds: ['b1v175'],
                                    exercises: [
                                        { vocabId: 'b1v175', type: 'mc', prompt: '¿Qué significa diperkirakan?', options: ['Se estima o se prevé', 'Se demuestra con certeza', 'Se evita'], answer: 0, explanation: 'Diperkirakan significa se estima o se prevé.' },
                                        { vocabId: 'b1v175', type: 'translate_es_id', prompt: 'Traduce: «Se estima que ese costo aumentará».', answer: 'Biaya itu diperkirakan meningkat.', explanation: 'Diperkirakan presenta una estimación o previsión.' },
                                        { vocabId: 'b1v175', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Biaya itu diperkirakan meningkat tahun depan.', explanation: 'La frase presenta una previsión para el próximo año.' },
                                        { vocabId: 'b1v175', type: 'write', prompt: 'Escribe un breve informe de cuatro frases: presenta una estimación, menciona una posibilidad, explica el potencial y formula una previsión sin afirmar que sea segura.', hint: 'Integra perkiraan, kemungkinan, berpotensi y diperkirakan.', modelAnswer: 'Perkiraan itu berdasarkan data terbaru. Ada kemungkinan biaya meningkat. Ide itu berpotensi berhasil. Biaya itu diperkirakan meningkat tahun depan.', explanation: 'La producción distingue estimación, posibilidad, potencial y previsión.' }
                                    ]
                                }
                            ,
                                {
                                    title: 'Construir una previsión a partir de datos',
                                    objective: 'Explica cómo se estima un costo o resultado usando información disponible.',
                                    grammar: 'Perkiraan es una estimación; memperkirakan es el acto de calcular o prever. Berdasarkan introduce los datos que sirven de base. Una previsión debe presentarse como estimación, no como certeza.',
                                    reviewVocabIds: ['b1v171', 'b1v172', 'b1v175'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v172', type: 'mc', prompt: '¿Qué significa memperkirakan?', options: ["Estimar o calcular","Evitar una situación","Admitir un error"], answer: 0, explanation: 'Memperkirakan significa estimar, calcular o prever.' },
                                        { vocabId: 'b1v172', type: 'translate_es_id', prompt: 'Traduce: «Estimamos el costo del viaje».', answer: 'Kami memperkirakan biaya perjalanan.', explanation: 'Memperkirakan expresa estimar o calcular un costo.' },
                                        { vocabId: 'b1v171', type: 'order', prompt: 'Ordena: «Esa estimación se basa en los datos más recientes».', words: ["terbaru.","data","berdasarkan","itu","Perkiraan"], correctOrder: ["Perkiraan","itu","berdasarkan","data","terbaru."], explanation: 'Berdasarkan data terbaru explica la base de la estimación.' },
                                        { vocabId: 'b1v171', type: 'write', prompt: 'Escribe un informe breve: presenta una estimación y explica qué datos usas para calcularla.', hint: 'Integra perkiraan, memperkirakan y berdasarkan.', modelAnswer: 'Perkiraan itu berdasarkan data terbaru. Kami memperkirakan biaya perjalanan sebelum berangkat.', explanation: 'La producción presenta una estimación y explica su fundamento.' }
                                    ]
                                },
                                {
                                    title: 'Comunicar posibilidades sin afirmar certezas',
                                    objective: 'Expresa que una idea podría funcionar y distingue potencial de una previsión segura.',
                                    grammar: 'Kemungkinan expresa posibilidad o probabilidad. Berpotensi indica que algo tiene potencial para producir un resultado. Diperkirakan presenta una previsión; ninguna de estas formas garantiza que el resultado ocurra.',
                                    reviewVocabIds: ['b1v171', 'b1v172', 'b1v173', 'b1v174', 'b1v175'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v174', type: 'mc', prompt: '¿Qué significa berpotensi?', options: ["Tener potencial","Estar confirmado","Negar una acusación"], answer: 0, explanation: 'Berpotensi expresa tener potencial para producir un resultado.' },
                                        { vocabId: 'b1v174', type: 'translate_es_id', prompt: 'Traduce: «Esa idea tiene potencial para funcionar».', answer: 'Ide itu berpotensi berhasil.', explanation: 'Berpotensi expresa tener potencial, sin garantizar el resultado.' },
                                        { vocabId: 'b1v175', type: 'order', prompt: 'Ordena: «Se estima que ese costo aumentará».', words: ["meningkat.","diperkirakan","itu","Biaya"], correctOrder: ["Biaya","itu","diperkirakan","meningkat."], explanation: 'Diperkirakan presenta una estimación o previsión.' },
                                        { vocabId: 'b1v173', type: 'write', prompt: 'Describe una posibilidad, explica qué idea tiene potencial y presenta una previsión sin afirmar que sea segura.', hint: 'Integra kemungkinan, berpotensi y diperkirakan.', modelAnswer: 'Ada kemungkinan biaya meningkat. Ide itu berpotensi berhasil. Biaya itu diperkirakan meningkat tahun depan.', explanation: 'La producción distingue posibilidad, potencial y previsión.' }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b1_u45',
                            title: 'Unidad 45: anticipación, prevención y precauciones',
                            desc: 'Anticipa posibles dificultades, previene problemas y evita riesgos innecesarios.',
                            grammar: 'Antisipasi significa anticipación o previsión preventiva y mengantisipasi, anticipar. Pencegahan significa prevención; mencegah, prevenir o impedir; menghindari, evitar. Estas formas permiten describir acciones tomadas antes de que aparezca un problema.',
                            vocab: [
                                { id: 'b1v176', idn: 'Antisipasi', esp: 'Anticipación; previsión preventiva', ex: 'Antisipasi dilakukan sebelum masalah terjadi.', exEsp: 'La anticipación se realiza antes de que ocurra un problema.' },
                                { id: 'b1v177', idn: 'Mengantisipasi', esp: 'Anticipar; prever', ex: 'Kami mengantisipasi perubahan cuaca.', exEsp: 'Anticipamos el cambio del clima.' },
                                { id: 'b1v178', idn: 'Pencegahan', esp: 'Prevención', ex: 'Pencegahan masalah membutuhkan persiapan.', exEsp: 'La prevención de problemas requiere preparación.' },
                                { id: 'b1v179', idn: 'Mencegah', esp: 'Prevenir; impedir', ex: 'Kita dapat mencegah kesalahan.', exEsp: 'Podemos prevenir errores.' },
                                { id: 'b1v180', idn: 'Menghindari', esp: 'Evitar; eludir', ex: 'Saya ingin menghindari risiko yang tidak perlu.', exEsp: 'Quiero evitar riesgos innecesarios.' }
                            ],
                            lessons: [
                                {
                                    title: 'Antisipasi y mengantisipasi',
                                    objective: 'Explica cómo prever una dificultad antes de que ocurra.',
                                    grammar: 'Antisipasi es la previsión que se realiza para prepararse ante una situación posible. Mengantisipasi expresa la acción de anticipar o prever esa situación.',
                                    reviewVocabIds: ['b1v171', 'b1v172', 'b1v173', 'b1v154', 'b1v155'],
                                    vocabIds: ['b1v176', 'b1v177'],
                                    exercises: [
                                        { vocabId: 'b1v176', type: 'mc', prompt: '¿Qué significa antisipasi?', options: ['Anticipación o previsión preventiva', 'Consecuencia', 'Conclusión'], answer: 0, explanation: 'Antisipasi es la preparación anticipada ante una situación posible.' },
                                        { vocabId: 'b1v177', type: 'translate_es_id', prompt: 'Traduce: «Anticipamos el cambio del clima».', answer: 'Kami mengantisipasi perubahan cuaca.', explanation: 'Mengantisipasi significa anticipar o prever.' },
                                        { vocabId: 'b1v176', type: 'order', prompt: 'Ordena: «La anticipación se realiza antes de que ocurra un problema».', words: ['masalah', 'sebelum', 'terjadi.', 'dilakukan', 'Antisipasi'], correctOrder: ['Antisipasi', 'dilakukan', 'sebelum', 'masalah', 'terjadi.'], explanation: 'Antisipasi es el sujeto y dilakukan sebelum masalah terjadi sitúa la acción antes del problema.' },
                                        { vocabId: 'b1v177', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kami mengantisipasi perubahan cuaca sebelum bepergian.', explanation: 'La frase presenta una acción preventiva antes de viajar.' },
                                        { vocabId: 'b1v176', type: 'write', prompt: 'Describe una dificultad que podría aparecer y explica cómo te prepararías con anticipación.', hint: 'Integra antisipasi y mengantisipasi.', modelAnswer: 'Antisipasi dilakukan sebelum masalah terjadi. Kami mengantisipasi perubahan cuaca sebelum bepergian.', explanation: 'La producción conecta la previsión con una acción anticipada.' }
                                    ]
                                },
                                {
                                    title: 'Pencegahan y mencegah',
                                    objective: 'Describe una medida preventiva y explica qué problema intenta impedir.',
                                    grammar: 'Pencegahan es la prevención de un problema o situación no deseada. Mencegah es el verbo que expresa prevenir o impedir que algo ocurra.',
                                    reviewVocabIds: ['b1v176', 'b1v177', 'b1v168', 'b1v169'],
                                    vocabIds: ['b1v178', 'b1v179'],
                                    exercises: [
                                        { vocabId: 'b1v178', type: 'mc', prompt: '¿Qué significa pencegahan?', options: ['Prevención', 'Estimación', 'Comparación'], answer: 0, explanation: 'Pencegahan significa prevención.' },
                                        { vocabId: 'b1v179', type: 'translate_es_id', prompt: 'Traduce: «Podemos prevenir errores».', answer: 'Kita dapat mencegah kesalahan.', explanation: 'Mencegah significa prevenir o impedir.' },
                                        { vocabId: 'b1v178', type: 'order', prompt: 'Ordena: «La prevención de problemas requiere preparación».', words: ['persiapan.', 'membutuhkan', 'masalah', 'Pencegahan'], correctOrder: ['Pencegahan', 'masalah', 'membutuhkan', 'persiapan.'], explanation: 'Pencegahan masalah es el sujeto de la oración.' },
                                        { vocabId: 'b1v179', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kita dapat mencegah kesalahan dengan memeriksa pekerjaan.', explanation: 'La frase presenta una medida concreta para prevenir errores.' },
                                        { vocabId: 'b1v179', type: 'write', prompt: 'Propón una medida de prevención y explica qué error o problema puede impedir.', hint: 'Usa pencegahan y mencegah.', modelAnswer: 'Pencegahan masalah membutuhkan persiapan. Kita dapat mencegah kesalahan dengan memeriksa pekerjaan.', explanation: 'La producción presenta una medida preventiva y su propósito.' }
                                    ]
                                },
                                {
                                    title: 'Menghindari riesgos innecesarios',
                                    objective: 'Explica qué riesgo conviene evitar y qué acción puede reducirlo.',
                                    grammar: 'Menghindari significa evitar o eludir algo. Puede tomar como objeto un riesgo, un error o una situación que se desea prevenir.',
                                    reviewVocabIds: ['b1v176', 'b1v177', 'b1v178', 'b1v179', 'b1v127'],
                                    vocabIds: ['b1v180'],
                                    exercises: [
                                        { vocabId: 'b1v180', type: 'mc', prompt: '¿Qué significa menghindari?', options: ['Evitar o eludir', 'Anticipar', 'Reconocer'], answer: 0, explanation: 'Menghindari significa evitar.' },
                                        { vocabId: 'b1v180', type: 'translate_es_id', prompt: 'Traduce: «Quiero evitar riesgos innecesarios».', answer: 'Saya ingin menghindari risiko yang tidak perlu.', explanation: 'Menghindari expresa evitar un riesgo o situación.' },
                                        { vocabId: 'b1v180', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Saya ingin menghindari risiko yang tidak perlu.', explanation: 'La frase expresa el deseo de evitar riesgos innecesarios.' },
                                        { vocabId: 'b1v180', type: 'write', prompt: 'Escribe cuatro frases: anticipa un riesgo, propone una prevención, explica qué error quieres impedir y qué situación deseas evitar.', hint: 'Integra antisipasi, pencegahan, mencegah y menghindari.', modelAnswer: 'Antisipasi membantu menghindari risiko. Pencegahan masalah membutuhkan persiapan. Kita dapat mencegah kesalahan. Saya ingin menghindari risiko yang tidak perlu.', explanation: 'La producción integra previsión, prevención y evitación de riesgos.' }
                                    ]
                                }
                            ,
                                {
                                    title: 'Anticipar riesgos antes de actuar',
                                    objective: 'Identifica una situación posible y explica cómo prepararse para reducir riesgos.',
                                    grammar: 'Antisipasi nombra la previsión preventiva; mengantisipasi expresa anticipar una situación. Mencegah se centra en impedir que ocurra un problema.',
                                    reviewVocabIds: ['b1v176', 'b1v177', 'b1v179', 'b1v180'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v177', type: 'mc', prompt: '¿Qué expresa mengantisipasi?', options: ["Anticipar o prever","Incumplir una norma","Asignar recursos"], answer: 0, explanation: 'Mengantisipasi expresa prever una situación antes de que ocurra.' },
                                        { vocabId: 'b1v179', type: 'translate_es_id', prompt: 'Traduce: «Podemos prevenir errores».', answer: 'Kita dapat mencegah kesalahan.', explanation: 'Mencegah significa prevenir o impedir que algo ocurra.' },
                                        { vocabId: 'b1v176', type: 'order', prompt: 'Ordena: «La anticipación se realiza antes de que ocurra un problema».', words: ["terjadi.","masalah","sebelum","dilakukan","Antisipasi"], correctOrder: ["Antisipasi","dilakukan","sebelum","masalah","terjadi."], explanation: 'La frase sitúa la preparación antes de que aparezca el problema.' },
                                        { vocabId: 'b1v180', type: 'write', prompt: 'Describe un riesgo posible, explica cómo lo anticipas y qué acción puede evitarlo.', hint: 'Integra antisipasi, mengantisipasi, mencegah y menghindari.', modelAnswer: 'Antisipasi dilakukan sebelum masalah terjadi. Kami mengantisipasi perubahan cuaca. Kita dapat mencegah kesalahan. Saya ingin menghindari risiko yang tidak perlu.', explanation: 'La producción relaciona previsión, prevención y evitación.' }
                                    ]
                                },
                                {
                                    title: 'Elegir medidas de prevención adecuadas',
                                    objective: 'Propone una medida preventiva y distingue impedir un problema de evitar una exposición innecesaria.',
                                    grammar: 'Pencegahan nombra la prevención; mencegah expresa impedir que ocurra algo. Menghindari significa evitar una situación o riesgo. Una medida preventiva actúa antes de que aparezca el problema.',
                                    reviewVocabIds: ['b1v176', 'b1v178', 'b1v179', 'b1v180'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v178', type: 'mc', prompt: '¿Qué diferencia mejor pencegahan de mencegah?', options: ["Pencegahan es el concepto de prevención; mencegah es la acción de prevenir","Ambas significan solicitar apoyo","Pencegahan significa incumplir"], answer: 0, explanation: 'Pencegahan es un sustantivo; mencegah es el verbo prevenir.' },
                                        { vocabId: 'b1v178', type: 'translate_es_id', prompt: 'Traduce: «La prevención de problemas requiere preparación».', answer: 'Pencegahan masalah membutuhkan persiapan.', explanation: 'Pencegahan significa prevención.' },
                                        { vocabId: 'b1v180', type: 'order', prompt: 'Ordena: «Quiero evitar riesgos innecesarios».', words: ["tidak","risiko","Saya","ingin","perlu.","menghindari","yang"], correctOrder: ["Saya","ingin","menghindari","risiko","yang","tidak","perlu."], explanation: 'Menghindari toma risiko yang tidak perlu como aquello que se desea evitar.' },
                                        { vocabId: 'b1v179', type: 'write', prompt: 'Propón dos medidas para impedir errores y evitar riesgos innecesarios.', hint: 'Usa pencegahan, mencegah y menghindari.', modelAnswer: 'Pencegahan masalah membutuhkan persiapan. Kita dapat mencegah kesalahan dengan memeriksa pekerjaan. Saya ingin menghindari risiko yang tidak perlu.', explanation: 'La producción presenta medidas concretas y explica su finalidad.' }
                                    ]
                                }
                            ]
                        }
];
units.forEach((unit,index)=>{ unit.unitNumber=43+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1=root.GUARDI_CURRICULUM_BLOCKS.id.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1['43-45']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
