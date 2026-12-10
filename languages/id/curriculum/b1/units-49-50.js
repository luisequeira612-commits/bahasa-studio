(function(root){
'use strict';
const units = [
{
                            id: 'b1_u49',
                            title: 'Unidad 49: naturaleza, conservación y sostenibilidad',
                            desc: 'Describe acciones para cuidar la naturaleza, reducir residuos y promover prácticas sostenibles.',
                            grammar: 'Alam significa naturaleza. Berkelanjutan significa sostenible o que puede mantenerse a largo plazo. Pelestarian es conservación o preservación; mengurangi, reducir; limbah, residuos o desechos. Estas formas permiten hablar de acciones para cuidar la naturaleza y reducir los residuos.',
                            vocab: [
                                { id: 'b1v193', idn: 'Alam', esp: 'Naturaleza', ex: 'Kita harus menjaga alam.', exEsp: 'Debemos cuidar la naturaleza.' },
                                { id: 'b1v194', idn: 'Berkelanjutan', esp: 'Sostenible; sustentable', ex: 'Kita membutuhkan pembangunan berkelanjutan.', exEsp: 'Necesitamos un desarrollo sostenible.' },
                                { id: 'b1v195', idn: 'Pelestarian', esp: 'Conservación; preservación', ex: 'Pelestarian alam membutuhkan kerja sama.', exEsp: 'La conservación de la naturaleza requiere cooperación.' },
                                { id: 'b1v196', idn: 'Mengurangi', esp: 'Reducir; disminuir', ex: 'Kami berusaha mengurangi limbah.', exEsp: 'Intentamos reducir los residuos.' },
                                { id: 'b1v197', idn: 'Limbah', esp: 'Residuos; desechos', ex: 'Limbah plastik dapat mencemari air.', exEsp: 'Los residuos plásticos pueden contaminar el agua.' }
                            ],
                            lessons: [
                                    {
                                                                        title: 'Alam y pelestarian',
                                                                        objective: 'Describe por qué es importante conservar la naturaleza y cooperar para protegerla.',
                                                                        grammar: 'Alam significa naturaleza. Pelestarian expresa la acción de conservar o preservar algo para protegerlo a largo plazo.',
                                                                        reviewVocabIds: ['b1v166', 'b1v167', 'b1v154', 'b1v157'],
                                                                        vocabIds: ['b1v193', 'b1v195'],
                                                                        exercises: [
                                                                            { vocabId: 'b1v193', type: 'mc', prompt: '¿Qué significa alam?', options: ['Naturaleza', 'Residuo', 'Solicitud'], answer: 0, explanation: 'Alam significa naturaleza.' },
                                                                            { vocabId: 'b1v195', type: 'translate_es_id', prompt: 'Traduce: «La conservación de la naturaleza requiere cooperación».', answer: 'Pelestarian alam membutuhkan kerja sama.', explanation: 'Pelestarian significa conservación o preservación.' },
                                                                            { vocabId: 'b1v193', type: 'order', prompt: 'Ordena: «Debemos cuidar la naturaleza».', words: ['alam.', 'menjaga', 'harus', 'Kita'], correctOrder: ['Kita', 'harus', 'menjaga', 'alam.'], explanation: 'Harus expresa necesidad y menjaga alam, cuidar la naturaleza.' },
                                                                            { vocabId: 'b1v195', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Pelestarian alam membutuhkan kerja sama semua orang.', explanation: 'La frase destaca la cooperación para conservar la naturaleza.' },
                                                                            { vocabId: 'b1v193', type: 'write', prompt: 'Explica por qué es importante cuidar la naturaleza y qué tipo de cooperación puede ayudar.', hint: 'Usa alam y pelestarian.', modelAnswer: 'Kita harus menjaga alam. Pelestarian alam membutuhkan kerja sama semua orang.', explanation: 'La producción conecta el cuidado de la naturaleza con la conservación colectiva.' }
                                                                        ]
                                                                    },
                                    {
                                                                        title: 'Limbah y acciones responsables',
                                                                        objective: 'Identifica residuos y describe algunos efectos que pueden tener en el agua y el suelo.',
                                                                        grammar: 'Limbah se refiere a residuos o desechos que quedan después de una actividad. Puede combinarse con plastik para especificar el tipo de residuo y con air o tanah para señalar dónde puede causar contaminación.',
                                                                        reviewVocabIds: ['b1v193', 'b1v195', 'b1v183'],
                                                                        vocabIds: ['b1v197'],
                                                                        exercises: [
                                                                            { vocabId: 'b1v197', type: 'mc', prompt: '¿Qué significa limbah?', options: ['Residuos o desechos', 'Naturaleza', 'Participación'], answer: 0, explanation: 'Limbah significa residuos o desechos.' },
                                                                            { vocabId: 'b1v197', type: 'translate_es_id', prompt: 'Traduce: «Los residuos plásticos pueden contaminar el agua».', answer: 'Limbah plastik dapat mencemari air.', explanation: 'Limbah plastik significa residuos plásticos.' },
                                                                            { vocabId: 'b1v197', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Limbah plastik dapat mencemari air dan tanah.', explanation: 'La frase señala dos posibles efectos de los residuos plásticos.' },
                                                                            { vocabId: 'b1v197', type: 'write', prompt: 'Escribe un texto breve en cuatro frases: identifica un residuo, explica su impacto, describe cómo afecta al agua y al suelo y relaciona la acción con la conservación de la naturaleza.', hint: 'Usa limbah y menciona el agua y el suelo.', modelAnswer: 'Limbah plastik dapat mencemari air dan tanah. Kita harus menjaga alam. Pelestarian alam membutuhkan kerja sama semua orang.', explanation: 'La producción identifica el residuo y describe dos posibles efectos.' }
                                                                        ]
                                                                    },
                                    {
                                                                        title: 'Berkelanjutan y mengurangi',
                                                                        objective: 'Describe prácticas sostenibles y explica cómo reducir el consumo o los residuos.',
                                                                        grammar: 'Berkelanjutan describe algo sostenible, que puede mantenerse a largo plazo. Mengurangi expresa reducir o disminuir una cantidad, un consumo o un residuo.',
                                                                        reviewVocabIds: ['b1v193', 'b1v195', 'b1v181', 'b1v183', 'b1v197'],
                                                                        vocabIds: ['b1v194', 'b1v196'],
                                                                        exercises: [
                                                                            { vocabId: 'b1v194', type: 'mc', prompt: '¿Qué significa berkelanjutan?', options: ['Sostenible', 'Temporal', 'Peligroso'], answer: 0, explanation: 'Berkelanjutan significa sostenible o sustentable.' },
                                                                            { vocabId: 'b1v196', type: 'translate_es_id', prompt: 'Traduce: «Intentamos reducir los residuos».', answer: 'Kami berusaha mengurangi limbah.', explanation: 'Mengurangi significa reducir o disminuir.' },
                                                                            { vocabId: 'b1v194', type: 'order', prompt: 'Ordena: «Necesitamos un desarrollo sostenible».', words: ['berkelanjutan.', 'pembangunan', 'membutuhkan', 'Kita'], correctOrder: ['Kita', 'membutuhkan', 'pembangunan', 'berkelanjutan.'], explanation: 'Pembangunan berkelanjutan significa desarrollo sostenible.' },
                                                                            { vocabId: 'b1v196', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kami berusaha mengurangi limbah plastik setiap hari.', explanation: 'La frase describe una acción habitual para reducir residuos plásticos.' },
                                                                            { vocabId: 'b1v196', type: 'write', prompt: 'Propón dos prácticas sostenibles y explica cómo pueden reducir los residuos.', hint: 'Integra berkelanjutan y mengurangi.', modelAnswer: 'Kita membutuhkan pembangunan berkelanjutan. Kami berusaha mengurangi limbah plastik setiap hari.', explanation: 'La producción relaciona sostenibilidad con la reducción de residuos.' }
                                                                        ]
                                                                    }
                            ,
                                {
                                    title: 'Promover prácticas sostenibles',
                                    objective: 'Explica por qué una práctica sostenible ayuda a conservar la naturaleza a largo plazo.',
                                    grammar: 'Berkelanjutan describe algo que puede mantenerse a largo plazo. Pelestarian expresa conservar o preservar; ambas ideas se relacionan cuando una comunidad protege la naturaleza mediante acciones sostenibles.',
                                    reviewVocabIds: ['b1v193', 'b1v194', 'b1v195'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v194', type: 'mc', prompt: '¿Qué significa berkelanjutan?', options: ["Sostenible o sustentable","Temporal","Contaminado"], answer: 0, explanation: 'Berkelanjutan significa sostenible o sustentable.' },
                                        { vocabId: 'b1v194', type: 'translate_es_id', prompt: 'Traduce: «Necesitamos un desarrollo sostenible».', answer: 'Kita membutuhkan pembangunan berkelanjutan.', explanation: 'Pembangunan berkelanjutan significa desarrollo sostenible.' },
                                        { vocabId: 'b1v195', type: 'order', prompt: 'Ordena: «La conservación de la naturaleza requiere cooperación».', words: ["kerja","membutuhkan","alam","Pelestarian","sama."], correctOrder: ["Pelestarian","alam","membutuhkan","kerja","sama."], explanation: 'Pelestarian alam es el sujeto; membutuhkan kerja sama expresa que requiere cooperación.' },
                                        { vocabId: 'b1v193', type: 'write', prompt: 'Propón una práctica sostenible y explica cómo ayuda a conservar la naturaleza.', hint: 'Integra alam, berkelanjutan y pelestarian.', modelAnswer: 'Kita harus menjaga alam. Kita membutuhkan pembangunan berkelanjutan. Pelestarian alam membutuhkan kerja sama semua orang.', explanation: 'La producción conecta una práctica sostenible con la conservación colectiva.' }
                                    ]
                                },
                                {
                                    title: 'Reducir residuos y explicar sus efectos',
                                    objective: 'Describe cómo reducir residuos y explica por qué esa acción protege el agua y el suelo.',
                                    grammar: 'Mengurangi significa reducir o disminuir. Limbah nombra los residuos; limbah plastik puede contaminar el agua y el suelo.',
                                    reviewVocabIds: ['b1v193', 'b1v196', 'b1v197'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v197', type: 'mc', prompt: '¿Qué significa limbah?', options: ["Residuos o desechos","Naturaleza","Sostenibilidad"], answer: 0, explanation: 'Limbah significa residuos o desechos.' },
                                        { vocabId: 'b1v196', type: 'translate_es_id', prompt: 'Traduce: «Intentamos reducir los residuos».', answer: 'Kami berusaha mengurangi limbah.', explanation: 'Mengurangi significa reducir o disminuir.' },
                                        { vocabId: 'b1v197', type: 'order', prompt: 'Ordena: «Los residuos plásticos pueden contaminar el agua».', words: ["air.","dapat","plastik","mencemari","Limbah"], correctOrder: ["Limbah","plastik","dapat","mencemari","air."], explanation: 'Dapat mencemari expresa que los residuos pueden contaminar el agua.' },
                                        { vocabId: 'b1v196', type: 'write', prompt: 'Escribe una propuesta breve para reducir residuos y explica cómo puede beneficiar a la naturaleza.', hint: 'Usa limbah, mengurangi y alam.', modelAnswer: 'Kami berusaha mengurangi limbah plastik setiap hari. Limbah plastik dapat mencemari air dan tanah. Kita harus menjaga alam.', explanation: 'La producción presenta una acción y explica sus efectos ambientales.' }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b1_u50',
                            title: 'Unidad 50: proyecto integrador y presentación final',
                            desc: 'Diseña una propuesta, valora su viabilidad, presenta su ejecución y define cómo dar seguimiento a los resultados.',
                            grammar: 'Rancangan significa diseño o plan; kelayakan, viabilidad o factibilidad; pelaksanaan, ejecución o implementación; mempresentasikan, presentar formalmente; menindaklanjuti, dar seguimiento. Esta unidad integra planificación, negociación, comunicación, evidencia, prevención, recursos y evaluación en un proyecto completo.',
                            vocab: [
                                { id: 'b1v198', idn: 'Rancangan', esp: 'Diseño; plan; propuesta', ex: 'Rancangan proyek itu sudah siap.', exEsp: 'El plan del proyecto ya está listo.' },
                                { id: 'b1v199', idn: 'Kelayakan', esp: 'Viabilidad; factibilidad', ex: 'Kami menilai kelayakan rencana itu.', exEsp: 'Evaluamos la viabilidad de ese plan.' },
                                { id: 'b1v200', idn: 'Pelaksanaan', esp: 'Ejecución; implementación', ex: 'Pelaksanaan proyek dimulai besok.', exEsp: 'La ejecución del proyecto comienza mañana.' },
                                { id: 'b1v201', idn: 'Mempresentasikan', esp: 'Presentar; exponer formalmente', ex: 'Kami mempresentasikan rancangan kepada tim.', exEsp: 'Presentamos el plan al equipo.' },
                                { id: 'b1v202', idn: 'Menindaklanjuti', esp: 'Dar seguimiento; tomar medidas posteriores', ex: 'Kami menindaklanjuti hasil evaluasi.', exEsp: 'Damos seguimiento a los resultados de la evaluación.' }
                            ],
                            lessons: [
                                {
                                    title: 'Rancangan y kelayakan del proyecto',
                                    objective: 'Presenta un plan y valora si puede realizarse con los recursos disponibles.',
                                    grammar: 'Rancangan es el diseño o plan de una iniciativa. Kelayakan expresa si ese plan es viable o factible. Se puede valorar la kelayakan de un proyecto antes de iniciar su ejecución.',
                                    reviewVocabIds: ['b1v171', 'b1v172', 'b1v173', 'b1v181', 'b1v185'],
                                    vocabIds: ['b1v198', 'b1v199'],
                                    exercises: [
                                        { vocabId: 'b1v198', type: 'mc', prompt: '¿Qué significa rancangan?', options: ['Diseño o plan', 'Ejecución', 'Seguimiento'], answer: 0, explanation: 'Rancangan significa diseño, plan o propuesta.' },
                                        { vocabId: 'b1v199', type: 'translate_es_id', prompt: 'Traduce: «Evaluamos la viabilidad de ese plan».', answer: 'Kami menilai kelayakan rencana itu.', explanation: 'Kelayakan expresa viabilidad o factibilidad.' },
                                        { vocabId: 'b1v198', type: 'order', prompt: 'Ordena: «El plan del proyecto ya está listo».', words: ['siap.', 'proyek', 'Rancangan', 'sudah', 'itu'], correctOrder: ['Rancangan', 'proyek', 'itu', 'sudah', 'siap.'], explanation: 'Rancangan proyek itu es el sujeto y sudah siap expresa que ya está listo.' },
                                        { vocabId: 'b1v199', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kami menilai kelayakan rencana itu sebelum memulai proyek.', explanation: 'La frase valora la viabilidad antes de iniciar el proyecto.' },
                                        { vocabId: 'b1v198', type: 'write', prompt: 'Presenta una propuesta y explica qué recursos y condiciones necesitas para valorar su viabilidad.', hint: 'Integra rancangan y kelayakan.', modelAnswer: 'Rancangan proyek itu sudah siap. Kami menilai kelayakan rencana itu sebelum memulai proyek.', explanation: 'La producción presenta el plan y la valoración previa de su viabilidad.' }
                                    ]
                                },
                                {
                                    title: 'Pelaksanaan y presentación',
                                    objective: 'Describe cómo se ejecuta un proyecto y cómo se presenta el plan al equipo.',
                                    grammar: 'Pelaksanaan nombra la ejecución o implementación de una actividad. Mempresentasikan expresa presentar formalmente una propuesta, un plan o unos resultados a un grupo.',
                                    reviewVocabIds: ['b1v198', 'b1v199', 'b1v188', 'b1v189', 'b1v191'],
                                    vocabIds: ['b1v200', 'b1v201'],
                                    exercises: [
                                        { vocabId: 'b1v200', type: 'mc', prompt: '¿Qué significa pelaksanaan?', options: ['Ejecución o implementación', 'Viabilidad', 'Solicitud'], answer: 0, explanation: 'Pelaksanaan significa ejecución o implementación.' },
                                        { vocabId: 'b1v201', type: 'translate_es_id', prompt: 'Traduce: «Presentamos el plan al equipo».', answer: 'Kami mempresentasikan rancangan kepada tim.', explanation: 'Mempresentasikan significa presentar formalmente.' },
                                        { vocabId: 'b1v200', type: 'order', prompt: 'Ordena: «La ejecución del proyecto comienza mañana».', words: ['besok.', 'proyek', 'dimulai', 'Pelaksanaan'], correctOrder: ['Pelaksanaan', 'proyek', 'dimulai', 'besok.'], explanation: 'Pelaksanaan proyek es el sujeto y dimulai besok indica cuándo empieza.' },
                                        { vocabId: 'b1v201', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kami mempresentasikan rancangan kepada tim sebelum pelaksanaan proyek.', explanation: 'La frase sitúa la presentación antes de ejecutar el proyecto.' },
                                        { vocabId: 'b1v201', type: 'write', prompt: 'Explica en tres frases cómo presentarás tu propuesta y cuándo comenzará su ejecución.', hint: 'Usa mempresentasikan y pelaksanaan.', modelAnswer: 'Kami mempresentasikan rancangan kepada tim. Tim menilai kelayakan rencana itu. Pelaksanaan proyek dimulai besok.', explanation: 'La producción conecta la presentación, la valoración y la ejecución.' }
                                    ]
                                },
                                {
                                    title: 'Menindaklanjuti los resultados',
                                    objective: 'Explica cómo revisar los resultados y dar seguimiento después de terminar un proyecto.',
                                    grammar: 'Menindaklanjuti expresa dar seguimiento o tomar medidas posteriores a una decisión, evaluación o actividad. Puede tomar como objeto hasil evaluasi para hablar de actuar a partir de los resultados de una evaluación.',
                                    reviewVocabIds: ['b1v198', 'b1v199', 'b1v200', 'b1v201', 'b1v140', 'b1v141', 'b1v152'],
                                    vocabIds: ['b1v202'],
                                    exercises: [
                                        { vocabId: 'b1v202', type: 'mc', prompt: '¿Qué significa menindaklanjuti?', options: ['Dar seguimiento o tomar medidas posteriores', 'Presentar un plan', 'Prevenir un problema'], answer: 0, explanation: 'Menindaklanjuti significa dar seguimiento o actuar después de una evaluación o decisión.' },
                                        { vocabId: 'b1v202', type: 'translate_es_id', prompt: 'Traduce: «Damos seguimiento a los resultados de la evaluación».', answer: 'Kami menindaklanjuti hasil evaluasi.', explanation: 'Menindaklanjuti expresa dar seguimiento a unos resultados.' },
                                        { vocabId: 'b1v202', type: 'listen', prompt: 'Escucha y escribe la oración completa.', answer: 'Kami menindaklanjuti hasil evaluasi untuk meningkatkan kualitas proyek.', explanation: 'La frase explica el propósito del seguimiento.' },
                                        { vocabId: 'b1v202', type: 'write', prompt: 'Redacta un resumen final de cinco frases: presenta el plan, valora su viabilidad, describe la ejecución, menciona un resultado y explica cómo darás seguimiento.', hint: 'Integra rancangan, kelayakan, pelaksanaan y menindaklanjuti.', modelAnswer: 'Rancangan proyek itu sudah siap. Kami menilai kelayakan rencana itu. Pelaksanaan proyek dimulai besok. Kami mengevaluasi hasilnya setelah proyek selesai. Kami menindaklanjuti hasil evaluasi untuk meningkatkan kualitas proyek.', explanation: 'La producción integra planificación, viabilidad, ejecución, evaluación y seguimiento.' }
                                    ]
                                }
                            ,
                                {
                                    title: 'Comprobar la viabilidad de un plan',
                                    objective: 'Explica cómo valorar si una propuesta puede realizarse antes de iniciar el proyecto.',
                                    grammar: 'Rancangan es el diseño o plan de una iniciativa. Kelayakan expresa si el plan es viable o factible. La valoración debe preceder a la ejecución.',
                                    reviewVocabIds: ['b1v198', 'b1v199', 'b1v200'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v199', type: 'mc', prompt: '¿Qué significa kelayakan?', options: ["Viabilidad o factibilidad","Ejecución","Seguimiento"], answer: 0, explanation: 'Kelayakan expresa viabilidad o factibilidad.' },
                                        { vocabId: 'b1v199', type: 'translate_es_id', prompt: 'Traduce: «Evaluamos la viabilidad de ese plan».', answer: 'Kami menilai kelayakan rencana itu.', explanation: 'Menilai significa evaluar; kelayakan, viabilidad.' },
                                        { vocabId: 'b1v198', type: 'order', prompt: 'Ordena: «El plan del proyecto ya está listo».', words: ["siap.","proyek","Rancangan","sudah","itu"], correctOrder: ["Rancangan","proyek","itu","sudah","siap."], explanation: 'Rancangan proyek itu es el sujeto; sudah siap indica que ya está listo.' },
                                        { vocabId: 'b1v198', type: 'write', prompt: 'Presenta un plan y explica qué debes valorar antes de iniciar su ejecución.', hint: 'Integra rancangan, kelayakan y pelaksanaan.', modelAnswer: 'Rancangan proyek itu sudah siap. Kami menilai kelayakan rencana itu. Pelaksanaan proyek dimulai besok.', explanation: 'La producción conecta la propuesta con la valoración previa a ejecutarla.' }
                                    ]
                                },
                                {
                                    title: 'Presentar el proyecto y dar seguimiento',
                                    objective: 'Describe cómo presentar una propuesta, iniciar su ejecución y revisar los resultados posteriores.',
                                    grammar: 'Mempresentasikan expresa presentar formalmente un plan. Pelaksanaan es la ejecución; menindaklanjuti, dar seguimiento o actuar después de una evaluación.',
                                    reviewVocabIds: ['b1v198', 'b1v200', 'b1v201', 'b1v202'],
                                    vocabIds: [],
                                    exercises: [
                                        { vocabId: 'b1v202', type: 'mc', prompt: '¿Qué significa menindaklanjuti?', options: ["Dar seguimiento o tomar medidas posteriores","Valorar la viabilidad","Organizar una solicitud"], answer: 0, explanation: 'Menindaklanjuti significa dar seguimiento o actuar después de una evaluación.' },
                                        { vocabId: 'b1v201', type: 'translate_es_id', prompt: 'Traduce: «Presentamos el plan al equipo».', answer: 'Kami mempresentasikan rancangan kepada tim.', explanation: 'Mempresentasikan significa presentar formalmente.' },
                                        { vocabId: 'b1v200', type: 'order', prompt: 'Ordena: «La ejecución del proyecto comienza mañana».', words: ["besok.","proyek","dimulai","Pelaksanaan"], correctOrder: ["Pelaksanaan","proyek","dimulai","besok."], explanation: 'Pelaksanaan proyek es el sujeto y dimulai besok indica cuándo comienza.' },
                                        { vocabId: 'b1v202', type: 'write', prompt: 'Resume cómo presentarás el plan, cuándo se ejecutará y cómo darás seguimiento a los resultados.', hint: 'Integra rancangan, pelaksanaan, mempresentasikan y menindaklanjuti.', modelAnswer: 'Kami mempresentasikan rancangan kepada tim. Pelaksanaan proyek dimulai besok. Kami menindaklanjuti hasil evaluasi.', explanation: 'La producción recorre presentación, ejecución y seguimiento.' }
                                    ]
                                }
                            ]
                        }
];
units.forEach((unit,index)=>{ unit.unitNumber=49+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1=root.GUARDI_CURRICULUM_BLOCKS.id.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B1['49-50']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
