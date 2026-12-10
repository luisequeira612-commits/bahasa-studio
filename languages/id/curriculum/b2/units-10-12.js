(function(root){
'use strict';
const units = [
{
                            id: 'b2_u10',
                            title: 'Unidad 10: Integrar nominalizaciones en textos formales',
                            desc: 'Integra nombres de acción, proceso y concepto con el patrón verbal -nya mediante lectura, análisis y reformulación contextual.',
                            grammar: 'Esta unidad integra material ya estudiado en U7–U9. peN-an, per-an y ke-...-an conservan sus análisis propios; el patrón verbal con -nya sigue siendo una construcción debatida y dependiente del contexto. No se traducen los afijos de forma fija ni se reconstruyen agentes, causas o tiempos que el texto no expresa. El trabajo se centra en reconocer relaciones, recuperar participantes y reformular en español sin alterar el sentido.',
                            vocab: [],
                            exercises: [],
                            lessons: [
                                {
                                    title: '1. Reconocer las familias en un dossier',
                                    objective: 'Localiza formas de acción, proceso, evento e institución en el material recuperado de U7–U9 sin clasificar por terminación aislada.',
                                    grammar: 'Recupera pembelian y pergerakan de U7, junto con kedatangan, kementerian y ketidakadilan de U8. Son formas ya estudiadas y se reutilizan con su ID y glosa originales. El dossier también remite a los fragmentos aprobados de U9; no se inventa un texto indonesio continuo.',
                                    vocabIds: [],
                                    reviewVocabIds: ["b2u7_pembelian","b2u7_pergerakan","b2u8_kedatangan","b2u8_kementerian","b2u8_ketidakadilan"],
                                    exercises: [
                                        { vocabId: 'b2u7_pembelian', type: 'mc', prompt: '¿Qué procedimiento evita una clasificación precipitada de pembelian, pergerakan y kedatangan?', options: ['Examinar la forma, su función y el contexto','Asignar el mismo significado a todos los afijos','Clasificar solo por la terminación'], answer: 0, explanation: 'Las formas se interpretan en sus familias y contextos; la terminación por sí sola no determina toda la función.' },
                                        { vocabId: 'b2u8_ketidakadilan', type: 'mc', prompt: '¿Por qué ketidakadilan no debe tratarse como equivalente estructural de cualquier forma con -nya?', options: ['Porque pertenecen a patrones distintos y requieren análisis propio','Porque ambas formas siempre son verbos','Porque los dos elementos expresan obligatoriamente pasado'], answer: 0, explanation: 'La integración compara fenómenos sin fusionarlos en una sola regla.' },
                                        { vocabId: 'b2u8_kedatangan', type: 'fill', prompt: 'Completa la paráfrasis metodológica en español: «Primero identifico la forma; después reviso su función y el ____».', answer: 'contexto', answerLanguage: 'es', direction: 'id→es', explanation: 'El contexto permite interpretar la función concreta sin traducir el afijo de forma mecánica.' }
                                    ]
                                },
                                {
                                    title: '2. Acción, proceso y evento',
                                    objective: 'Compara las formas recuperadas de U7 y U8 sin imponer una equivalencia única entre sus afijos.',
                                    grammar: 'Pembelian, pergerakan y kedatangan sirven para recuperar nombres relacionados con acción, proceso o evento. La unidad no propone que peN-an, per-an y ke-...-an sean intercambiables: se conserva el análisis y el contexto de cada forma en su unidad original.',
                                    vocabIds: [],
                                    reviewVocabIds: ["b2u7_pembelian","b2u7_pergerakan","b2u8_kedatangan","b2u8_kementerian","b2u8_ketidakadilan"],
                                    exercises: [
                                        { vocabId: 'b2u7_pergerakan', type: 'mc', prompt: 'Al comparar pembelian y pergerakan, ¿qué debe conservarse?', options: ['El análisis particular de cada forma y su contexto','Una traducción fija común para sus afijos','La idea de que ambas expresan siempre el mismo evento'], answer: 0, explanation: 'La comparación es integradora, no una reducción de las familias a una sola plantilla.' },
                                        { vocabId: 'b2u8_kedatangan', type: 'order', prompt: 'Ordena el procedimiento para comparar dos formas ya estudiadas.', words: ['Revisar el contexto.', 'Identificar cada forma.', 'Comparar sus funciones sin igualar los afijos.'], correctOrder: ['Identificar cada forma.', 'Revisar el contexto.', 'Comparar sus funciones sin igualar los afijos.'], explanation: 'Primero se reconocen las formas, luego se interpreta su contexto y finalmente se comparan sus funciones.' },
                                        { vocabId: 'b2u7_pembelian', type: 'fill', prompt: 'Completa en español: «Comparar dos nominalizaciones no significa que sus afijos sean ____».', answer: 'intercambiables', answerLanguage: 'es', direction: 'id→es', explanation: 'Cada familia conserva sus restricciones y su análisis.' }
                                    ]
                                },
                                {
                                    title: '3. Recuperar participantes y relaciones',
                                    objective: 'Distingue la información explícita de la que puede recuperarse del contexto, especialmente en los fragmentos de U9.',
                                    grammar: 'Los fragmentos aprobados de U9 permiten observar complemento nominal, voz de paciente, agente y relaciones entre cláusulas. El análisis de Grangé (2015) es una propuesta académica relevante, no un consenso universal. No se añade un agente ni se interpreta -nya como una conjunción causal por sí sola.',
                                    vocabIds: [],
                                    reviewVocabIds: ["b2u7_pembelian","b2u7_pergerakan","b2u8_kedatangan","b2u8_kementerian","b2u8_ketidakadilan"],
                                    exercises: [
                                        { vocabId: 'b2u8_kementerian', type: 'mc', prompt: 'Si un fragmento no identifica expresamente al agente, ¿qué debe hacer el lector?', options: ['Dejarlo sin identificar salvo que el contexto aporte evidencia','Inventar el agente más probable','Suponer que -nya siempre lo identifica'], answer: 0, explanation: 'La interpretación debe distinguir lo explícito de lo que el contexto realmente permite recuperar.' },
                                        { vocabId: 'b2u8_ketidakadilan', type: 'fill', prompt: 'Completa en español: «No añado participantes que la oración ni el contexto ____».', answer: 'justifican', answerLanguage: 'es', direction: 'id→es', explanation: 'La paráfrasis debe conservar la información disponible, sin completar huecos con conjeturas.' },
                                        { vocabId: 'b2u7_pergerakan', type: 'write', answerLanguage: 'es', direction: 'id→es', prompt: 'Explica en español, en dos o tres oraciones, cómo distingues un participante explícito de uno que solo podría recuperarse del contexto.', hint: 'Indica qué aparece en la estructura y qué evidencia contextual sería necesaria. No inventes ejemplos indonesios.', modelAnswer: 'Un participante explícito aparece expresado en la oración. Solo recupero uno omitido cuando el contexto aporta indicios suficientes; si no los aporta, dejo la información abierta.', explanation: 'La producción evalúa una explicación metodológica en español, no la creación de una estructura indonesia nueva.' }
                                    ]
                                },
                                {
                                    title: '4. Reformular sin cambiar el significado',
                                    objective: 'Evalúa si una paráfrasis conserva participantes y relaciones sin añadir causa, tiempo o agente.',
                                    grammar: 'Una reformulación puede hacer más explícita una relación, pero no debe convertir una hipótesis en un hecho. En los fragmentos con -nya, la relación se interpreta a partir de la construcción completa y del contexto; en las nominalizaciones léxicas, la paráfrasis debe conservar el significado de la forma concreta.',
                                    vocabIds: [],
                                    reviewVocabIds: ["b2u7_pembelian","b2u7_pergerakan","b2u8_kedatangan","b2u8_kementerian","b2u8_ketidakadilan"],
                                    exercises: [
                                        { vocabId: 'b2u8_kedatangan', type: 'mc', prompt: '¿Qué paráfrasis es más fiel cuando la fuente no identifica al agente?', options: ['Una formulación que conserva el agente sin especificarlo','Una frase que inventa quién realizó la acción','Una traducción que convierte -nya en «porque»'], answer: 0, explanation: 'Una paráfrasis fiel no introduce participantes ni relaciones no respaldados por la fuente.' },
                                        { vocabId: 'b2u8_kementerian', type: 'order', prompt: 'Ordena la revisión de una paráfrasis.', words: ['Comprobar que no añadí información.', 'Identificar la estructura de partida.', 'Comparar participantes y relación discursiva.'], correctOrder: ['Identificar la estructura de partida.', 'Comparar participantes y relación discursiva.', 'Comprobar que no añadí información.'], explanation: 'La revisión parte de la estructura y comprueba después que la reformulación conserva su contenido.' },
                                        { vocabId: 'b2u8_ketidakadilan', type: 'fill', prompt: 'Completa en español: «Una paráfrasis fiel conserva el sentido y evita añadir información ____».', answer: 'no expresada', answerLanguage: 'es', direction: 'id→es', explanation: 'La paráfrasis no debe introducir causas, tiempos ni agentes que la fuente no expresa.' }
                                    ]
                                },
                                {
                                    title: '5. Edición integrada y recuperación acumulativa',
                                    objective: 'Integra las familias léxicas y el análisis de -nya en una tarea de lectura, comparación y edición guiada.',
                                    grammar: 'La lectura integrada mantiene separados los análisis de U7, U8 y U9. El objetivo es justificar una interpretación con indicios de forma, sintaxis y contexto, reconocer los límites de la evidencia y redactar una paráfrasis española clara. No se exige producir nuevas nominalizaciones ni construcciones con -nya.',
                                    vocabIds: [],
                                    reviewVocabIds: ["b2u7_pembelian","b2u7_pergerakan","b2u8_kedatangan","b2u8_kementerian","b2u8_ketidakadilan"],
                                    exercises: [
                                        { vocabId: 'b2u7_pembelian', type: 'mc', prompt: '¿Cuál es el criterio más sólido para editar una explicación que integra U7–U9?', options: ['Mantener cada análisis y justificar la lectura con el contexto','Unificar todos los fenómenos bajo una regla de nominalización','Traducir cada afijo con una palabra española fija'], answer: 0, explanation: 'La integración compara los fenómenos sin borrar sus diferencias estructurales.' },
                                        { vocabId: 'b2u7_pergerakan', type: 'fill', prompt: 'Completa en español: «La evidencia documental orienta el análisis, pero no equivale a una certificación ____».', answer: 'nativa', answerLanguage: 'es', direction: 'id→es', explanation: 'La bibliografía y la revisión estructural no sustituyen una evaluación por hablantes competentes.' },
                                        { vocabId: 'b2u8_kementerian', type: 'order', prompt: 'Ordena las etapas de una edición responsable.', words: ['Redactar una paráfrasis prudente.', 'Identificar las formas y sus fuentes.', 'Comprobar participantes y relaciones.'], correctOrder: ['Identificar las formas y sus fuentes.', 'Comprobar participantes y relaciones.', 'Redactar una paráfrasis prudente.'], explanation: 'La edición parte de la fuente, analiza las relaciones y solo después reformula.' },
                                        { vocabId: 'b2u8_ketidakadilan', type: 'write', answerLanguage: 'es', direction: 'id→es', prompt: 'Escribe un mini texto de tres o cuatro oraciones en español explicando cómo compararías los tres grupos del dossier U10 sin confundir sus estructuras.', hint: 'Incluye: familias de acción/proceso, nominalizaciones abstractas y el patrón verbal con -nya. Explica qué evidencia usarías y qué no concluirías.', modelAnswer: 'Primero compararía las familias de acción y proceso de U7 con las formas de U8, conservando el análisis de cada una. Después revisaría los fragmentos con -nya atendiendo al complemento, la voz y el contexto. Finalmente redactaría una paráfrasis que conserve los participantes y no añada una causa o un agente que la fuente no exprese.', explanation: 'La respuesta integra los tres bloques con una producción guiada en español y mantiene explícitos los límites de la evidencia.' }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b2_u11',
                            title: 'Unidad 11: Reduplicación — forma, alcance y significado',
                            desc: 'Interpreta reduplicación nominal, verbal, parcial e imitativa a partir de formas y oraciones documentadas, sin convertir patrones restringidos en reglas libres.',
                            grammar: 'El indonesio distingue reduplicación completa, imitativa, parcial y afijada. La reduplicación nominal puede expresar pluralidad, pero no es obligatoria porque los nombres simples tienen número general. En verbos, la forma y la posición de los afijos pueden distinguir iteración activa, reciprocidad e iteración pasiva. Las formas imitativas y parciales son léxicamente restringidas y no se generan por analogía. Los datos del indonesio de Yakarta se presentan como variación documentada, no como norma universal del estándar.',
                            vocab: [
                                { id: 'b2u11_pulau_pulau', idn: 'pulau-pulau', esp: 'islas; reduplicación nominal de pulau' },
                                { id: 'b2u11_dua_dua', idn: 'dua-dua', esp: 'de dos en dos; agrupación' },
                                { id: 'b2u11_memukul_memukul', idn: 'memukul-mukul', esp: 'golpear repetidamente; iteración activa' },
                                { id: 'b2u11_pukul_memukul', idn: 'pukul-memukul', esp: 'golpearse mutuamente; reciprocidad' },
                                { id: 'b2u11_dipukul_pukul', idn: 'dipukul-pukul', esp: 'ser golpeado repetidamente; iteración pasiva' },
                                { id: 'b2u11_melihat_lihat', idn: 'melihat-lihat', esp: 'mirar alrededor; curiosear' },
                                { id: 'b2u11_sayur_mayur', idn: 'sayur-mayur', esp: 'verduras variadas; tipos diversos de verduras' },
                                { id: 'b2u11_gerak_gerik', idn: 'gerak-gerik', esp: 'movimientos variados; gestos' },
                                { id: 'b2u11_kaya_raya', idn: 'kaya-raya', esp: 'riquísimo; extraordinariamente rico' },
                                { id: 'b2u11_lelaki', idn: 'lelaki', esp: 'hombre; forma parcialmente reduplicada de laki' },
                                { id: 'b2u11_dedaunan', idn: 'dedaunan', esp: 'follaje; conjunto de hojas' },
                                { id: 'b2u11_pepohonan', idn: 'pepohonan', esp: 'árboles; conjunto de árboles' },
                                { id: 'b2u11_kecil_kecil', idn: 'kecil-kecil', esp: 'muy pequeño; lectura contrastiva: aunque todavía sea muy joven' },
                                { id: 'b2u11_keras_keras', idn: 'keras-keras', esp: 'fuertemente; muy fuerte, uso adverbial' }
                            ],
                            exercises: [],
                            lessons: [
                                {
                                    title: '1. Reduplicación nominal y número general',
                                    objective: 'Interpreta la reduplicación nominal sin asumir que el plural debe marcarse siempre mediante repetición.',
                                    grammar: 'Los nombres simples indonesios no codifican una oposición obligatoria singular/plural. Pulau-pulau aparece en una oración sobre varias islas, pero la reduplicación nominal es opcional y su interpretación depende del contexto. Dua-dua expresa agrupación de dos en dos; no debe confundirse con una regla universal para todos los numerales.',
                                    vocabIds: ['b2u11_pulau_pulau', 'b2u11_dua_dua'],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { vocabId: 'b2u11_pulau_pulau', type: 'mc', prompt: 'En el ejemplo documentado «Pulau-pulau Bali, Lombok dan Sumbawa terletak di sebelah timur pulau Jawa», ¿qué conclusión es correcta?', options: ['La reduplicación marca pluralidad en este contexto, pero no es obligatoria para todos los nombres','Todo nombre plural debe repetirse siempre','Pulau-pulau significa exactamente dos islas'], answer: 0, explanation: 'La reduplicación nominal puede marcar pluralidad, pero los nombres simples indonesios tienen número general y no exigen una marca plural obligatoria.' },
                                        { vocabId: 'b2u11_pulau_pulau', type: 'translate_es_id', prompt: 'Traduce al indonesio: «Las islas de Bali, Lombok y Sumbawa están situadas al este de la isla de Java».', answer: 'Pulau-pulau Bali, Lombok dan Sumbawa terletak di sebelah timur pulau Jawa.', explanation: 'La frase reproduce un ejemplo documentado de reduplicación nominal; no implica que la reduplicación sea obligatoria en todos los plurales.' },
                                        { vocabId: 'b2u11_dua_dua', type: 'mc', prompt: '¿Qué lectura expresa dua-dua en el ejemplo académico?', options: ['De dos en dos; agrupación','Dos veces en el pasado','Un par de objetos idénticos obligatoriamente'], answer: 0, explanation: 'La reduplicación de numerales ordinales puede expresar agrupación; aquí se documenta la lectura «de dos en dos».' }
                                    ]
                                },
                                {
                                    title: '2. Reduplicación verbal y afijación',
                                    objective: 'Distingue iteración activa, reciprocidad e iteración pasiva en patrones verbales documentados.',
                                    grammar: 'La familia de pukul muestra que la posición de la base repetida y los afijos importa: memukul-mukul es iteración en voz activa, pukul-memukul es recíproco y dipukul-pukul expresa iteración pasiva. Melihat-lihat es un ejemplo lexicalizado/contextual de acción casual. Estas formas no autorizan a crear paradigmas nuevos por repetición mecánica.',
                                    vocabIds: ['b2u11_memukul_memukul', 'b2u11_pukul_memukul', 'b2u11_dipukul_pukul', 'b2u11_melihat_lihat'],
                                    reviewVocabIds: ['b2u11_pulau_pulau', 'b2u11_dua_dua'],
                                    exercises: [
                                        { vocabId: 'b2u11_memukul_memukul', type: 'mc', prompt: '¿Qué forma de la familia pukul expresa iteración en voz activa?', options: ['memukul-mukul','pukul-memukul','dipukul-pukul'], answer: 0, explanation: 'La fuente identifica memukul-mukul como iteración en voz activa.' },
                                        { vocabId: 'b2u11_pukul_memukul', type: 'order', prompt: 'Ordena el procedimiento para analizar una forma verbal reduplicada.', words: ['Interpretar la voz y la lectura en contexto.','Reconocer la forma completa y sus afijos.','Compararla con los patrones documentados.'], correctOrder: ['Reconocer la forma completa y sus afijos.','Compararla con los patrones documentados.','Interpretar la voz y la lectura en contexto.'], explanation: 'Primero se identifica la forma, después se compara con patrones atestiguados y finalmente se interpreta la construcción completa.' },
                                        { vocabId: 'b2u11_dipukul_pukul', type: 'fill', prompt: 'Completa en español: «dipukul-pukul expresa iteración en voz ____».', answer: 'pasiva', answerLanguage: 'es', direction: 'id→es', explanation: 'Dipukul-pukul es el patrón documentado de iteración en voz pasiva.' }
                                    ]
                                },
                                {
                                    title: '3. Formas imitativas y reduplicación parcial',
                                    objective: 'Reconoce formas imitativas o parcialmente reduplicadas sin tratarlas como procesos productivos abiertos.',
                                    grammar: 'Sayur-mayur y gerak-gerik ilustran reduplicación imitativa, con cambios no predecibles entre los componentes. Kaya-raya expresa intensidad. Lelaki, dedaunan y pepohonan son ejemplos de reduplicación parcial documentados. Sus significados son léxicos o restringidos: no se debe inventar una forma nueva aplicando el mismo patrón a cualquier palabra.',
                                    vocabIds: ['b2u11_sayur_mayur', 'b2u11_gerak_gerik', 'b2u11_kaya_raya', 'b2u11_lelaki', 'b2u11_dedaunan', 'b2u11_pepohonan'],
                                    reviewVocabIds: ['b2u11_pulau_pulau', 'b2u11_dua_dua', 'b2u11_memukul_memukul', 'b2u11_pukul_memukul', 'b2u11_dipukul_pukul', 'b2u11_melihat_lihat'],
                                    exercises: [
                                        { vocabId: 'b2u11_sayur_mayur', type: 'mc', prompt: '¿Qué tienen en común sayur-mayur y gerak-gerik en el análisis de la fuente?', options: ['Son ejemplos imitativos restringidos, con cambios no totalmente predecibles','Son plurales regulares que se pueden crear con cualquier sustantivo','Son formas pasivas de verbos transitivos'], answer: 0, explanation: 'La reduplicación imitativa no es productiva como la completa; los cambios entre componentes no se predicen mecánicamente.' },
                                        { vocabId: 'b2u11_dedaunan', type: 'mc', prompt: '¿Qué grupo contiene ejemplos documentados de reduplicación parcial?', options: ['lelaki, dedaunan y pepohonan','memukul-mukul, pukul-memukul y dipukul-pukul','pulau-pulau, buku-buku y dua-dua'], answer: 0, explanation: 'Lelaki, dedaunan y pepohonan aparecen como formas parcialmente reduplicadas; no deben convertirse en plantillas libres.' },
                                        { vocabId: 'b2u11_kaya_raya', type: 'fill', prompt: 'Completa la glosa en español: kaya-raya significa «____ rico».', answer: 'extraordinariamente', answerLanguage: 'es', direction: 'id→es', explanation: 'Kaya-raya es un ejemplo imitativo que expresa intensidad: extraordinariamente rico.' }
                                    ]
                                },
                                {
                                    title: '4. Contexto, foco y variación dialectal',
                                    objective: 'Interpreta lecturas de reduplicación en contexto y separa la evidencia del indonesio de Yakarta de las generalizaciones sobre el estándar.',
                                    grammar: 'Fettes (2024) analiza corpus de indonesio de Yakarta y encuentra funciones de reduplicación nominal completa que incluyen pluralidad, variación de tipos y foco contrastivo. Estos resultados describen una variedad concreta y no deben convertirse automáticamente en reglas del indonesio estándar. La frase kecil-kecil bisa punya pacar se usa como ejemplo de lectura contrastiva, no como modelo para crear adjetivos reduplicados libremente.',
                                    vocabIds: ['b2u11_kecil_kecil'],
                                    reviewVocabIds: ['b2u11_pulau_pulau', 'b2u11_dua_dua', 'b2u11_memukul_memukul', 'b2u11_pukul_memukul', 'b2u11_dipukul_pukul', 'b2u11_melihat_lihat', 'b2u11_sayur_mayur', 'b2u11_gerak_gerik', 'b2u11_kaya_raya', 'b2u11_lelaki', 'b2u11_dedaunan', 'b2u11_pepohonan'],
                                    exercises: [
                                        { vocabId: 'b2u11_pulau_pulau', type: 'mc', prompt: '¿Cómo deben usarse los hallazgos de Fettes (2024) sobre el indonesio de Yakarta?', options: ['Como evidencia de una variedad concreta, sin convertirlos automáticamente en norma del estándar','Como regla universal que describe todas las variedades','Como prueba de que la reduplicación nominal es obligatoria'], answer: 0, explanation: 'El estudio es corpus-based y específico del indonesio de Yakarta; la generalización al estándar requiere cautela.' },
                                        { vocabId: 'b2u11_kecil_kecil', type: 'fill', prompt: 'Traduce al español la oración documentada «Kecil-kecil bisa punya pacar».', answer: 'Aunque todavía es muy joven, puede tener pareja.', answerLanguage: 'es', direction: 'id→es', explanation: 'La reduplicación de kecil se interpreta de forma contrastiva en el ejemplo citado, no como plural obligatorio.' },
                                        { type: 'write', answerLanguage: 'es', direction: 'id→es', prompt: 'Explica en español por qué un resultado obtenido con datos del indonesio de Yakarta no debe convertirse sin más en una regla del indonesio estándar.', hint: 'Menciona variedad, contexto y límites de generalización. No inventes nuevas formas reduplicadas.', modelAnswer: 'Un corpus de indonesio de Yakarta describe usos de esa variedad y sus contextos. Sus resultados pueden aportar evidencia sobre la reduplicación, pero no prueban que todas las funciones se comporten igual en el estándar ni en otras variedades. La generalización exige comparar datos adicionales.', explanation: 'La respuesta distingue evidencia dialectal de una regla general y respeta los límites de la fuente.' }
                                    ]
                                },
                                {
                                    title: '5. Dossier integrado y recuperación acumulativa',
                                    objective: 'Integra las lecturas nominales, verbales, imitativas y parciales en oraciones documentadas, justificando cada interpretación.',
                                    grammar: 'La revisión final contrasta reduplicación nominal opcional, agrupación numeral, patrones verbales con afijos, formas imitativas y formas parciales. Los ejemplos completos se toman de fuentes identificables. No se añaden ejemplos inventados ni tareas de escucha que dependan de una grabación Piper ausente; el contenido de audio nuevo se incorporará solo cuando exista un archivo reproducible del motor elegido.',
                                    vocabIds: ['b2u11_keras_keras'],
                                    reviewVocabIds: ['b2u11_pulau_pulau', 'b2u11_dua_dua', 'b2u11_memukul_memukul', 'b2u11_pukul_memukul', 'b2u11_dipukul_pukul', 'b2u11_melihat_lihat', 'b2u11_sayur_mayur', 'b2u11_gerak_gerik', 'b2u11_kaya_raya', 'b2u11_lelaki', 'b2u11_dedaunan', 'b2u11_pepohonan', 'b2u11_kecil_kecil'],
                                    exercises: [
                                        { vocabId: 'b2u11_pulau_pulau', type: 'fill', prompt: 'Traduce al español: «Pulau-pulau Bali, Lombok dan Sumbawa terletak di sebelah timur pulau Jawa».', answer: 'Las islas de Bali, Lombok y Sumbawa están situadas al este de la isla de Java.', answerLanguage: 'es', direction: 'id→es', explanation: 'El ejemplo de Sneddon muestra reduplicación nominal en una oración completa.' },
                                        { type: 'fill', prompt: 'Traduce al español: «Buku-buku berjatuhan».', answer: 'Los libros están cayendo.', answerLanguage: 'es', direction: 'id→es', explanation: 'La oración documentada combina buku-buku con berjatuhan; la lectura plural se obtiene en contexto.' },
                                        { vocabId: 'b2u11_keras_keras', type: 'fill', prompt: 'Traduce al español: «Anak itu berteriak keras-keras».', answer: 'Ese niño gritó muy fuerte.', answerLanguage: 'es', direction: 'id→es', explanation: 'El ejemplo muestra reduplicación adjetival/adverbial de keras en una oración completa.' },
                                        { vocabId: 'b2u11_gerak_gerik', type: 'write', answerLanguage: 'es', direction: 'id→es', prompt: 'Escribe un resumen de tres o cuatro oraciones en español que contraste reduplicación nominal, verbal afijada, imitativa y parcial.', hint: 'Incluye un ejemplo documentado de cada grupo y aclara al menos una limitación de productividad.', modelAnswer: 'La reduplicación nominal puede marcar pluralidad, pero no es obligatoria en todos los nombres. En los verbos, memukul-mukul expresa iteración activa, pukul-memukul reciprocidad y dipukul-pukul iteración pasiva. Formas como sayur-mayur y gerak-gerik son imitativas y restringidas, mientras que lelaki, dedaunan y pepohonan muestran reduplicación parcial. Ninguno de estos patrones autoriza a inventar formas nuevas por analogía.', explanation: 'La producción integra las cuatro categorías y sus límites sin presentar una equivalencia fija para toda reduplicación.' }
                                    ]
                                }
                            ]
                        },
{
                            id: 'b2_u12',
                            title: 'Unidad 12: Compuestos, frases e idiomaticidad',
                            desc: 'Distingue compuestos, frases y expresiones idiomáticas mediante ejemplos documentados, atendiendo a la estructura, la transparencia y el contexto sin convertir diagnósticos orientativos en reglas absolutas.',
                            grammar: 'En indonesio, una combinación de palabras puede funcionar como unidad léxica aunque se escriba separada. Los compuestos pueden ser transparentes, parcialmente transparentes o idiomáticos; la frontera con las frases fijas no siempre es nítida. La inserción, la modificación de componentes y la permutación aportan indicios, pero no son pruebas mecánicas. También existen compuestos endocéntricos, exocéntricos y coordinativos. La escritura separada no basta para clasificar una secuencia.',
                            vocab: [],
                            exercises: [],
                            lessons: [
                                {
                                    title: '1. ¿Compuesto o frase?',
                                    objective: 'Usa indicios estructurales para analizar combinaciones documentadas sin tratar un diagnóstico aislado como prueba definitiva.',
                                    grammar: 'Darnis (2022) presenta la inserción, la expansión/modificación y la permutación como diagnósticos orientativos. Por ejemplo, angkat bicara resiste la inserción en el análisis citado, mientras que alat negara admite una expansión con dari. Estos contrastes ayudan a formular hipótesis, pero deben interpretarse con el contexto y el análisis de la fuente.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { type: 'mc', prompt: 'Según el análisis de Darnis (2022), ¿qué indica que una combinación resista la inserción de otro elemento entre sus componentes?', options: ['Puede ser un indicio de unidad léxica o compuesto','Demuestra por sí solo que todas las combinaciones de dos palabras son compuestos','Demuestra que la secuencia debe escribirse unida'], answer: 0, explanation: 'La resistencia a la inserción es un diagnóstico orientativo, no una prueba universal ni una regla ortográfica.' },
                                        { type: 'fill', prompt: 'Resume en una oración completa por qué los diagnósticos estructurales son orientativos.', answer: 'Los diagnósticos aportan indicios, pero no determinan por sí solos la categoría lingüística.', answerLanguage: 'es', direction: 'id→es', explanation: 'La clasificación requiere combinar estructura, significado, contexto y el análisis documentado.' },
                                        { type: 'order', prompt: 'Ordena un procedimiento prudente para analizar una combinación documentada.', words: ['Comparar los indicios de inserción, modificación y permutación.','Leer la combinación en su contexto y localizar la fuente.','Formular una conclusión provisional y explicar sus límites.'], correctOrder: ['Leer la combinación en su contexto y localizar la fuente.','Comparar los indicios de inserción, modificación y permutación.','Formular una conclusión provisional y explicar sus límites.'], explanation: 'Primero se establece el contexto y la fuente; después se comparan indicios y se formula una conclusión cautelosa.' }
                                    ]
                                },
                                {
                                    title: '2. Transparencia y significado global',
                                    objective: 'Compara compuestos transparentes, parcialmente transparentes e idiomáticos sin confundir literalidad con categoría.',
                                    grammar: 'Denistia y Baayen (2021) contrastan meja tulis (mesa de escribir; transparente), kepala sekolah (director de escuela; parcialmente transparente) y panjang tangan (persona a la que le gusta robar; idiomático). La transparencia es gradual: no todos los compuestos tienen un significado opaco y una combinación transparente también puede analizarse como compuesto según la fuente.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { type: 'mc', prompt: '¿Qué secuencia ofrece la fuente como ejemplo de significado idiomático, no deducible literalmente de sus componentes?', options: ['panjang tangan','meja tulis','baju baru'], answer: 0, explanation: 'Panjang tangan se usa idiomáticamente con el sentido de persona que roba; no equivale literalmente a «mano larga».' },
                                        { type: 'fill', prompt: 'Explica en una oración completa por qué kepala sekolah se describe como parcialmente transparente.', answer: 'Kepala sekolah es parcialmente transparente porque conserva una relación reconocible entre sus componentes y el cargo que designa.', answerLanguage: 'es', direction: 'id→es', explanation: 'La fuente lo presenta como semitransparente: la interpretación global está convencionalizada, pero conserva una relación reconocible con sus partes.' },
                                        { type: 'write', answerLanguage: 'es', direction: 'id→es', prompt: 'Escribe tres oraciones en español que comparen meja tulis, kepala sekolah y panjang tangan según su grado de transparencia.', hint: 'Explica cuál es transparente, cuál es parcialmente transparente y cuál es idiomático. No inventes ejemplos indonesios.', modelAnswer: 'Meja tulis es transparente porque su significado se relaciona claramente con sus componentes. Kepala sekolah es parcialmente transparente: conserva una relación reconocible con «cabeza» y «escuela», pero designa el cargo de director. Panjang tangan es idiomático porque su significado convencional se refiere a una persona que roba y no se obtiene de la lectura literal.', explanation: 'La comparación mantiene separadas la estructura de la combinación y la transparencia de su significado.' }
                                    ]
                                },
                                {
                                    title: '3. Cabeza y tipos de compuestos',
                                    objective: 'Reconoce compuestos endocéntricos, exocéntricos y coordinativos en ejemplos analizados por la bibliografía.',
                                    grammar: 'Darnis (2022) describe compuestos endocéntricos con cabeza a la izquierda en ejemplos indonesios como rumah makan y burung unta. También distingue compuestos exocéntricos, cuyo significado global no es una subclase de uno de sus componentes, y coordinativos, donde ambos elementos tienen un estatus semántico comparable. No se debe imponer una única posición de cabeza a todas las combinaciones.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { type: 'mc', prompt: 'En el análisis de Darnis (2022), ¿qué ejemplo ilustra un compuesto endocéntrico con cabeza a la izquierda?', options: ['rumah makan','panjang tangan','utara-selatan'], answer: 0, explanation: 'La fuente usa rumah makan como ejemplo de compuesto con cabeza a la izquierda; no se generaliza esa posición a todos los compuestos.' },
                                        { type: 'order', prompt: 'Ordena cómo justificarías la cabeza de un compuesto endocéntrico.', words: ['Explicar la relación semántica entre el conjunto y esa cabeza.','Identificar qué componente funciona como cabeza en el análisis citado.','Comprobar que el conjunto es una subclase semántica de la cabeza.'], correctOrder: ['Identificar qué componente funciona como cabeza en el análisis citado.','Comprobar que el conjunto es una subclase semántica de la cabeza.','Explicar la relación semántica entre el conjunto y esa cabeza.'], explanation: 'La clasificación parte de la cabeza propuesta por la fuente y comprueba la relación semántica del compuesto completo.' },
                                        { type: 'fill', prompt: 'Explica en una oración completa qué distingue un compuesto coordinativo.', answer: 'En un compuesto coordinativo, ambos componentes tienen un estatus semántico comparable y ninguno domina al otro.', answerLanguage: 'es', direction: 'id→es', explanation: 'La relación coordinativa no presenta uno de los elementos como modificador subordinado del otro.' }
                                    ]
                                },
                                {
                                    title: '4. Expresiones idiomáticas, semiidiomáticas y contexto',
                                    objective: 'Interpreta expresiones idiomáticas y de transparencia parcial como unidades convencionales que necesitan contexto.',
                                    grammar: 'Una expresión idiomática tiene un significado global que no se obtiene de forma plenamente predecible a partir de sus componentes. Darnis (2022) distingue también semiidioms, en los que uno de los componentes conserva un sentido especial dentro de la construcción, con ejemplos como mata kaki y harga diri. La etiqueta y los límites de estas categorías dependen del análisis lingüístico utilizado.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { type: 'mc', prompt: '¿Qué afirmación describe mejor una expresión idiomática?', options: ['Su significado global no se deduce plenamente de los significados literales de sus componentes','Siempre se puede traducir palabra por palabra sin perder el sentido','Debe escribirse como una sola palabra'], answer: 0, explanation: 'La expresión idiomática se aprende como una unidad convencional; su ortografía no define por sí sola la categoría.' },
                                        { type: 'fill', prompt: 'Explica en una oración completa el significado idiomático de panjang tangan.', answer: 'Panjang tangan es una expresión idiomática que se refiere a una persona a la que le gusta robar.', answerLanguage: 'es', direction: 'id→es', explanation: 'El significado idiomático no es «mano larga»; la expresión se refiere a alguien que roba.' },
                                        { type: 'write', answerLanguage: 'es', direction: 'id→es', prompt: 'Explica en tres o cuatro oraciones la diferencia entre una expresión idiomática y una semiidiomática usando los ejemplos de la fuente.', hint: 'Puedes mencionar panjang tangan, mata kaki o harga diri. Conserva la atribución a la fuente y no inventes traducciones.', modelAnswer: 'Una expresión idiomática tiene un significado global que no se obtiene de forma predecible al sumar sus componentes, como panjang tangan en el sentido de una persona que roba. Un semiidiom conserva un componente con un significado especial dentro de la expresión. Darnis (2022) cita mata kaki y harga diri para ilustrar esa transparencia parcial. La distinción describe un análisis lingüístico y no una regla ortográfica.', explanation: 'La respuesta compara las categorías y mantiene los ejemplos vinculados a la fuente.' }
                                    ]
                                },
                                {
                                    title: '5. Ortografía, ambigüedad y dossier integrado',
                                    objective: 'Separa la escritura de una combinación, su estructura y su significado, y justifica una interpretación prudente.',
                                    grammar: 'En indonesio muchos compuestos se escriben separados. Por eso, un espacio no demuestra que una secuencia sea una frase sintáctica. Denistia y Baayen (2021) señalan que baju baru puede analizarse como frase o como compuesto subordinativo; la frontera no siempre es clara. La clasificación debe indicar qué análisis sigue y qué evidencia lo respalda.',
                                    vocabIds: [],
                                    reviewVocabIds: [],
                                    exercises: [
                                        { type: 'mc', prompt: '¿Qué conclusión es correcta sobre la escritura separada de un compuesto indonesio?', options: ['La separación gráfica no basta para decidir si es compuesto o frase','Toda secuencia escrita con espacio es necesariamente una frase','Todo compuesto debe escribirse con guion'], answer: 0, explanation: 'La ortografía indonesia permite escribir muchos compuestos separados; la categoría requiere análisis adicional.' },
                                        { type: 'fill', prompt: 'Resume en una oración completa qué demuestra el caso de baju baru.', answer: 'La escritura separada no basta para decidir si una combinación funciona como compuesto o como frase.', answerLanguage: 'es', direction: 'id→es', explanation: 'La fuente advierte que algunas combinaciones admiten análisis alternativos; no se debe imponer una clasificación categórica sin evidencia.' },
                                        { type: 'order', prompt: 'Ordena las preguntas para revisar una expresión en un texto.', words: ['¿Qué significado tiene en ese contexto?','¿Cómo la clasifica la fuente y con qué grado de certeza?','¿Qué forma aparece y cómo está escrita?'], correctOrder: ['¿Qué forma aparece y cómo está escrita?','¿Qué significado tiene en ese contexto?','¿Cómo la clasifica la fuente y con qué grado de certeza?'], explanation: 'La forma y la escritura se observan primero, el contexto determina la lectura y la fuente permite justificar la clasificación.' },
                                        { type: 'write', answerLanguage: 'es', direction: 'id→es', prompt: 'Redacta un breve comentario de cuatro oraciones sobre por qué no debes clasificar baju baru únicamente por su escritura o por su traducción literal.', hint: 'Incluye la ambigüedad señalada por Denistia y Baayen (2021), el contexto y el límite de los diagnósticos.', modelAnswer: 'Baju baru se escribe separado, pero ese dato no demuestra que sea una frase y no un compuesto. Denistia y Baayen (2021) señalan que puede analizarse como una combinación sintáctica o como un compuesto subordinativo. La interpretación debe considerar el contexto y los criterios usados por cada análisis. Por eso, una clasificación responsable explica la evidencia y conserva la incertidumbre cuando la frontera no está clara.', explanation: 'La respuesta distingue ortografía, categoría y significado, y evita convertir una propuesta de análisis en una regla universal.' }
                                    ]
                                }
                            ]
                        }
];
units.forEach((unit,index)=>{ unit.unitNumber=10+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2=root.GUARDI_CURRICULUM_BLOCKS.id.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2['10-12']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
