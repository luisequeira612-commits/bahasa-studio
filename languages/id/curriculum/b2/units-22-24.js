(function(root){
'use strict';
const units = [
{
                                id: 'b2_u22',
                                title: 'Unidad 22: adición escalar — bukan hanya ... melainkan/tetapi juga',
                                subtitle: 'no solo X, sino también Y; paralelismo y alcance',
                                description: 'Añade un segundo elemento o acción a uno ya afirmado, sin corregir ni reemplazar el primero.',
                                goal: 'Distinguir la adición escalar bukan hanya ... melainkan/tetapi juga de la corrección bukan ... melainkan de U21, y mantener paralelos los elementos coordinados.',
                                vocab: [],
                                lessons: [
                                    {
                                        title: '1. No reemplaza: X sigue siendo cierto',
                                        objective: 'Distingue la adición de bukan hanya ... tetapi juga de la corrección de bukan ... melainkan de U21.',
                                        grammar: 'Bukan hanya X, tetapi juga Y significa «no solo X, sino también Y»: X no se rechaza y Y se añade. Sneddon et al. (2010), §4.86, documenta «Candi Borobudur bukan hanya sebuah monumen bersejarah saja, tetapi juga ramai didatangi orang».',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u22_l1_e1', type: 'mc', prompt: '¿Qué expresa bukan hanya X, tetapi juga Y?', options: ['X es cierto y Y se añade', 'X es falso y Y lo reemplaza', 'Solo Y es cierto'], answer: 0, explanation: 'La estructura es aditiva: mantiene X y añade Y.' },
                                            { id: 'b2u22_l1_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «El templo de Borobudur no solo es un monumento histórico, sino que también recibe muchas visitas».', answer: 'Candi Borobudur bukan hanya sebuah monumen bersejarah saja, tetapi juga ramai didatangi orang.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.86.' },
                                            { id: 'b2u22_l1_e3', type: 'write', prompt: 'Explica en español la diferencia entre bukan ... melainkan de U21 y bukan hanya ... tetapi juga de esta unidad.', answerLanguage: 'es', hint: 'Decide si el primer elemento se rechaza o se conserva.', modelAnswer: 'Bukan ... melainkan corrige la primera alternativa; bukan hanya ... tetapi juga conserva la primera y añade otra.' }
                                        ]
                                    },
                                    {
                                        title: '2. Dos grupos nominales en paralelo',
                                        objective: 'Reconoce dos grupos nominales con el mismo estatus sintáctico dentro de la correlación.',
                                        grammar: 'Bukan hanya puede introducir el primer grupo nominal y melainkan juga el segundo. La Tata Bahasa Baku Bahasa Indonesia presenta «Bukan hanya masalah itu, melainkan juga masalah pendidikan». Los dos grupos se suman; el segundo no corrige al primero.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u22_l2_e1', type: 'mc', prompt: 'En «Bukan hanya masalah itu, melainkan juga masalah pendidikan», ¿qué relación tienen los dos grupos?', options: ['Son dos grupos nominales coordinados', 'El segundo reemplaza al primero', 'El segundo expresa una causa'], answer: 0, explanation: 'Masalah itu y masalah pendidikan son dos miembros coordinados.' },
                                            { id: 'b2u22_l2_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «No solo ese problema, sino también el problema de la educación».', answer: 'Bukan hanya masalah itu, melainkan juga masalah pendidikan.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo de Tata Bahasa Baku Bahasa Indonesia, §8.2.2.2.' },
                                            { id: 'b2u22_l2_e3', type: 'order', prompt: 'Ordena la oración documentada.', words: ['Bukan', 'hanya', 'masalah', 'itu,', 'melainkan', 'juga', 'masalah', 'pendidikan.'], correctOrder: ['Bukan', 'hanya', 'masalah', 'itu,', 'melainkan', 'juga', 'masalah', 'pendidikan.'], explanation: 'Bukan hanya introduce el primer grupo; melainkan juga introduce el segundo.' }
                                        ]
                                    },
                                    {
                                        title: '3. Dos obligaciones con tidak hanya ... tetapi juga',
                                        objective: 'Reconoce la variante tidak hanya ... tetapi juga cuando se añaden dos predicados paralelos.',
                                        grammar: 'La Tata Bahasa Baku Bahasa Indonesia también documenta «Kita tidak hanya harus setuju, tetapi juga harus patuh terhadap putusan itu». La estructura añade una segunda obligación paralela; no convierte tidak hanya en una negación simple de U21.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u22_l3_e1', type: 'mc', prompt: '¿Qué aporta tetapi juga en «Kita tidak hanya harus setuju, tetapi juga harus patuh terhadap putusan itu»?', options: ['Añade una segunda obligación paralela', 'Niega la obligación de estar de acuerdo', 'Cambia el sujeto'], answer: 0, explanation: 'La oración presenta dos obligaciones: harus setuju y harus patuh.' },
                                            { id: 'b2u22_l3_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «No solo debemos estar de acuerdo, sino que también debemos obedecer la decisión».', answer: 'Kita tidak hanya harus setuju, tetapi juga harus patuh terhadap putusan itu.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo de Tata Bahasa Baku Bahasa Indonesia, §8.2.2.2.' },
                                            { id: 'b2u22_l3_e3', type: 'order', prompt: 'Ordena la oración documentada.', words: ['Kita', 'tidak', 'hanya', 'harus', 'setuju,', 'tetapi', 'juga', 'harus', 'patuh', 'terhadap', 'putusan', 'itu.'], correctOrder: ['Kita', 'tidak', 'hanya', 'harus', 'setuju,', 'tetapi', 'juga', 'harus', 'patuh', 'terhadap', 'putusan', 'itu.'], explanation: 'Tidak hanya introduce el primer grupo verbal y tetapi juga el segundo.' }
                                        ]
                                    },
                                    {
                                        title: '4. Dos funciones del mismo referente',
                                        objective: 'Comprende que la correlación puede añadir una segunda función o descripción del mismo referente.',
                                        grammar: 'La construcción puede unir dos elementos paralelos que describen o identifican un mismo referente. El análisis debe fijarse en qué ocupa la posición de X y qué ocupa la de Y, no en una traducción palabra por palabra.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u22_l4_e1', type: 'mc', prompt: '¿Qué debe mantenerse entre X e Y en una correlación bukan hanya ... melainkan juga?', options: ['Un paralelismo sintáctico adecuado', 'Una relación de causa', 'Que el segundo elemento niegue al primero'], answer: 0, explanation: 'La correlación une elementos que cumplen funciones sintácticas comparables.' },
                                            { id: 'b2u22_l4_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «No solo ese problema, sino también el problema de la educación».', answer: 'Bukan hanya masalah itu, melainkan juga masalah pendidikan.', answerLanguage: 'id', direction: 'es→id', explanation: 'Se reutiliza deliberadamente el ejemplo documentado para practicar recuperación activa.' },
                                            { id: 'b2u22_l4_e3', type: 'mc', prompt: 'En «Bukan hanya masalah itu, melainkan juga masalah pendidikan», ¿qué NO ocurre?', options: ['El segundo grupo reemplaza al primero', 'Se añaden dos grupos nominales', 'Ambos grupos quedan coordinados'], answer: 0, explanation: 'La estructura es aditiva; masalah itu no queda descartado.' }
                                        ]
                                    },
                                    {
                                        title: '5. Alcance y contraste final con U21',
                                        objective: 'Selecciona la correlación adecuada según si se añade información o se corrige una alternativa.',
                                        grammar: 'U21 usa bukan ... melainkan/tetapi para corregir una alternativa rechazada. U22 usa bukan hanya ... melainkan/tetapi juga para conservar la primera información y añadir otra. La elección depende del alcance de la negación y de la relación entre los dos miembros.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u22_l5_e1', type: 'mc', prompt: 'Si X se mantiene verdadero y quieres añadir Y, ¿qué patrón corresponde?', options: ['bukan hanya X, melainkan/tetapi juga Y', 'bukan X, melainkan Y', 'tidak X, tetapi Y'], answer: 0, explanation: 'Bukan hanya ... melainkan/tetapi juga expresa adición, no corrección.' },
                                            { id: 'b2u22_l5_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «No solo ese problema, sino también el problema de la educación».', answer: 'Bukan hanya masalah itu, melainkan juga masalah pendidikan.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado de Tata Bahasa Baku Bahasa Indonesia, §8.2.2.2.' },
                                            { id: 'b2u22_l5_e3', type: 'translate_es_id', prompt: 'Traduce al indonesio: «El templo de Borobudur no solo es un monumento histórico, sino que también recibe muchas visitas».', answer: 'Candi Borobudur bukan hanya sebuah monumen bersejarah saja, tetapi juga ramai didatangi orang.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.86.' },
                                            { id: 'b2u22_l5_e4', type: 'write', prompt: 'Escribe una producción guiada usando el patrón bukan hanya ... melainkan/tetapi juga. Usa como modelo uno de los ejemplos documentados de esta unidad y cambia solo el contexto en español.', answerLanguage: 'id', hint: 'No inventes una frase indonesia: reconstruye una de las estructuras documentadas trabajadas en la unidad.', modelAnswer: 'Bukan hanya masalah itu, melainkan juga masalah pendidikan.' }
                                        ]
                                    }
                                ]
                            },
{
                                id: 'b2_u23',
                                title: 'Unidad 23: otras correlativas con bukan — condición con asal(kan)',
                                subtitle: 'no es que X no..., siempre que Y',
                                description: 'Interpreta una correlación en la que bukan niega una formulación interna y asal(kan) introduce la condición que permite mantener la acción.',
                                goal: 'Distinguir la corrección bukan ... melainkan de la estructura bukan ... asal(kan), e interpretar asal(kan) como condición para la acción de la primera parte.',
                                vocab: [],
                                lessons: [
                                    {
                                        title: '1. Bukan tidak ... asal(kan): negación interna y condición',
                                        objective: 'Reconoce que bukan puede preceder una cláusula que ya contiene tidak y que asal(kan) introduce una condición.',
                                        grammar: 'Sneddon et al. (2010), §4.87, presenta la estructura «Saya bukan tidak rela kau membantu familimu, asal kau pertimbangkan juga kebutuhan kita sendiri». Aquí bukan no introduce una simple corrección de X por Y; niega la formulación interna tidak rela y asal(kan) establece la condición.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u23_l1_e1', type: 'mc', prompt: 'En la oración documentada, ¿qué función cumple asal?', options: ['Introduce una condición', 'Corrige una alternativa con melainkan', 'Introduce una causa'], answer: 0, explanation: 'La fuente traduce asal como «provided that»: establece la condición bajo la cual se mantiene la acción.' },
                                            { id: 'b2u23_l1_e2', type: 'translate_es_id', prompt: 'Traduce al indonesio: «No estoy en contra de que ayudes a tu familia, siempre que también consideres nuestras propias necesidades».', answer: 'Saya bukan tidak rela kau membantu familimu, asal kau pertimbangkan juga kebutuhan kita sendiri.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.87.' },
                                            { id: 'b2u23_l1_e3', type: 'order', prompt: 'Ordena la oración documentada.', words: ['Saya', 'bukan', 'tidak', 'rela', 'kau', 'membantu', 'familimu,', 'asal', 'kau', 'pertimbangkan', 'juga', 'kebutuhan', 'kita', 'sendiri.'], correctOrder: ['Saya', 'bukan', 'tidak', 'rela', 'kau', 'membantu', 'familimu,', 'asal', 'kau', 'pertimbangkan', 'juga', 'kebutuhan', 'kita', 'sendiri.'], explanation: 'La primera parte contiene bukan tidak rela; asal introduce la condición posterior.' }
                                        ]
                                    },
                                    {
                                        title: '2. No confundirla con bukan ... melainkan',
                                        objective: 'Diferencia una corrección contrastiva de una negación interna seguida de una condición.',
                                        grammar: 'En U21, bukan ... melainkan/tetapi presenta una primera alternativa como incorrecta y una segunda como verdadera. En U23, asal(kan) no presenta una alternativa verdadera que reemplace la primera: establece una condición para que la acción de la primera cláusula sea aceptable.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u23_l2_e1', type: 'mc', prompt: '¿Qué relación expresa la oración de U23?', options: ['Una condición para que la acción indicada sea aceptable', 'Una corrección entre dos alternativas', 'Una adición escalar'], answer: 0, explanation: 'Asal(kan) introduce la condición; no funciona como melainkan/tetapi juga.' },
                                            { id: 'b2u23_l2_e2', type: 'mc', prompt: '¿Qué palabra introduce la condición en «Saya bukan tidak rela kau membantu familimu, asal kau pertimbangkan juga kebutuhan kita sendiri»?', options: ['asal', 'bukan', 'tidak'], answer: 0, explanation: 'Asal introduce la cláusula condicional.' },
                                            { id: 'b2u23_l2_e3', type: 'translate_es_id', prompt: 'Traduce al indonesio: «No estoy en contra de que ayudes a tu familia, siempre que también consideres nuestras propias necesidades».', answer: 'Saya bukan tidak rela kau membantu familimu, asal kau pertimbangkan juga kebutuhan kita sendiri.', answerLanguage: 'id', direction: 'es→id', explanation: 'La traducción recupera el único ejemplo completo documentado de §4.87.' }
                                        ]
                                    },
                                    {
                                        title: '3. Alcance de bukan y tidak',
                                        objective: 'Identifica que bukan puede tomar alcance sobre una cláusula cuyo predicado ya contiene tidak.',
                                        grammar: 'La secuencia bukan tidak rela no debe analizarse como si bukan y tidak fueran dos negaciones simples independientes. La descripción de Sneddon trata bukan aquí como parte de una construcción correlativa; la cláusula siguiente, introducida por asal, fija la condición.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u23_l3_e1', type: 'mc', prompt: '¿Qué bloque contiene la negación interna del ejemplo?', options: ['tidak rela', 'asal kau', 'kebutuhan kita'], answer: 0, explanation: 'Tidak modifica rela dentro de la primera parte.' },
                                            { id: 'b2u23_l3_e2', type: 'order', prompt: 'Ordena solo la primera parte documentada hasta la coma.', words: ['Saya', 'bukan', 'tidak', 'rela', 'kau', 'membantu', 'familimu,'], correctOrder: ['Saya', 'bukan', 'tidak', 'rela', 'kau', 'membantu', 'familimu,'], explanation: 'La secuencia completa antes de la coma conserva el patrón bukan tidak + predicado + cláusula subordinada.' },
                                            { id: 'b2u23_l3_e3', type: 'mc', prompt: '¿Qué introduce asal en la estructura?', options: ['La condición que limita la aceptación de la primera acción', 'La segunda alternativa que sustituye a la primera', 'El resultado de la primera acción'], answer: 0, explanation: 'La fuente describe asal(kan) como una palabra que establece una condición para que ocurra la acción de la primera cláusula.' }
                                        ]
                                    },
                                    {
                                        title: '4. La condición afecta a la acción de la primera parte',
                                        objective: 'Relaciona la cláusula con asal(kan) con la acción expresada antes de ella.',
                                        grammar: 'La fuente explica que asal(kan) establece una condición sobre la ocurrencia de la acción de la primera cláusula. Por eso no conviene traducirlo mecánicamente como una conjunción de contraste: su función es condicional.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u23_l4_e1', type: 'mc', prompt: 'Según la fuente, ¿qué queda condicionado por asal(kan)?', options: ['La ocurrencia de la acción de la primera cláusula', 'La existencia de la palabra bukan', 'La traducción al español'], answer: 0, explanation: '§4.87 dice explícitamente que asal(kan) establece una condición sobre la ocurrencia de la acción de la primera cláusula.' },
                                            { id: 'b2u23_l4_e2', type: 'translate_es_id', prompt: 'Reconstruye el ejemplo documentado: «No estoy en contra de que ayudes a tu familia, siempre que también consideres nuestras propias necesidades».', answer: 'Saya bukan tidak rela kau membantu familimu, asal kau pertimbangkan juga kebutuhan kita sendiri.', answerLanguage: 'id', direction: 'es→id', explanation: 'Producción controlada basada en el ejemplo fuente de §4.87.' },
                                            { id: 'b2u23_l4_e3', type: 'order', prompt: 'Ordena la cláusula condicional documentada.', words: ['asal', 'kau', 'pertimbangkan', 'juga', 'kebutuhan', 'kita', 'sendiri.'], correctOrder: ['asal', 'kau', 'pertimbangkan', 'juga', 'kebutuhan', 'kita', 'sendiri.'], explanation: 'Asal encabeza la condición; el resto expresa lo que debe considerarse.' }
                                        ]
                                    },
                                    {
                                        title: '5. Integración: U21, U22 y U23',
                                        objective: 'Selecciona la estructura según la relación entre las dos partes: corrección, adición o condición.',
                                        grammar: 'U21: bukan ... melainkan/tetapi corrige una primera alternativa. U22: bukan hanya ... melainkan/tetapi juga añade una segunda información. U23: bukan ... asal(kan) combina una negación interna con una condición que limita la aceptación de la acción inicial.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u23_l5_e1', type: 'mc', prompt: '¿Qué patrón corresponde a «no solo X, sino también Y»?', options: ['bukan hanya X, melainkan/tetapi juga Y', 'bukan X, melainkan Y', 'bukan X, asal Y'], answer: 0, explanation: 'La adición escalar corresponde a U22.' },
                                            { id: 'b2u23_l5_e2', type: 'mc', prompt: '¿Qué patrón corresponde a una condición introducida por «siempre que / provided that»?', options: ['bukan ... asal(kan)', 'bukan ... melainkan', 'bukan hanya ... juga'], answer: 0, explanation: 'U23 trabaja asal(kan) como introducción de una condición.' },
                                            { id: 'b2u23_l5_e3', type: 'translate_es_id', prompt: 'Traduce al indonesio el ejemplo fuente de U23: «No estoy en contra de que ayudes a tu familia, siempre que también consideres nuestras propias necesidades».', answer: 'Saya bukan tidak rela kau membantu familimu, asal kau pertimbangkan juga kebutuhan kita sendiri.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.87.' },
                                            { id: 'b2u23_l5_e4', type: 'write', prompt: 'Escribe de memoria la oración documentada de U23 a partir de la traducción española y usa asal para introducir la condición.', answerLanguage: 'id', hint: 'Reproduce el ejemplo fuente sin cambiar sus elementos.', modelAnswer: 'Saya bukan tidak rela kau membantu familimu, asal kau pertimbangkan juga kebutuhan kita sendiri.' }
                                        ]
                                    }
                                ]
                            },
{
                                id: 'b2_u24',
                                title: 'Unidad 24: grado y consecuencia — begitu / (se)demikian ... sehingga / sampai',
                                subtitle: 'tan... que; grado que produce un resultado',
                                description: 'Relaciona un grado o intensidad con una consecuencia usando begitu, demikian o sedemikian en la primera parte y sehingga/sampai en la segunda.',
                                goal: 'Distinguir la correlación de grado–resultado de otras estructuras con begitu y controlar la posición de -nya, sehingga y sampai.',
                                vocab: [],
                                lessons: [
                                    {
                                        title: '1. Begitu + adjetivo ... sehingga',
                                        objective: 'Reconoce begitu como modificador de grado que conduce a una consecuencia.',
                                        grammar: 'En §4.88, Sneddon et al. documenta «Dia begitu gembira, sehingga dia menangis». Begitu modifica el grado de gembira; sehingga introduce el resultado.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u24_l1_e1', type: 'mc', prompt: '¿Qué relación expresa begitu gembira ... sehingga dia menangis?', options: ['Un grado que produce una consecuencia', 'Una condición', 'Una corrección entre alternativas'], answer: 0, explanation: 'La primera parte expresa el grado de alegría y la segunda su consecuencia.' },
                                            { id: 'b2u24_l1_e2', type: 'translate_es_id', prompt: 'Traduce: «Estaba tan feliz que lloró».', answer: 'Dia begitu gembira, sehingga dia menangis.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.88.' },
                                            { id: 'b2u24_l1_e3', type: 'order', prompt: 'Ordena la oración documentada.', words: ['Dia', 'begitu', 'gembira,', 'sehingga', 'dia', 'menangis.'], correctOrder: ['Dia', 'begitu', 'gembira,', 'sehingga', 'dia', 'menangis.'], explanation: 'Begitu precede al adjetivo de grado; sehingga introduce la consecuencia.' }
                                        ]
                                    },
                                    {
                                        title: '2. Sedemikian ... sehingga',
                                        objective: 'Reconoce sedemikian como marcador de grado y diferencia la consecuencia de la descripción inicial.',
                                        grammar: 'La fuente documenta «Harganya sedemikian mahal, sehingga tidak ada yang mau beli». Sedemikian marca un grado elevado de mahal y sehingga introduce el resultado.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u24_l2_e1', type: 'mc', prompt: 'En «Harganya sedemikian mahal, sehingga tidak ada yang mau beli», ¿qué introduce sehingga?', options: ['La consecuencia del precio', 'El sujeto del primer segmento', 'Una comparación'], answer: 0, explanation: 'La segunda cláusula expresa el resultado del precio elevado.' },
                                            { id: 'b2u24_l2_e2', type: 'translate_es_id', prompt: 'Traduce: «El precio era tan caro que nadie quería comprarlo».', answer: 'Harganya sedemikian mahal, sehingga tidak ada yang mau beli.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.88.' },
                                            { id: 'b2u24_l2_e3', type: 'order', prompt: 'Ordena la cláusula documentada.', words: ['Harganya', 'sedemikian', 'mahal,', 'sehingga', 'tidak', 'ada', 'yang', 'mau', 'beli.'], correctOrder: ['Harganya', 'sedemikian', 'mahal,', 'sehingga', 'tidak', 'ada', 'yang', 'mau', 'beli.'], explanation: 'Sedemikian modifica mahal y sehingga abre la consecuencia.' }
                                        ]
                                    },
                                    {
                                        title: '3. Demikian ... sampai y el resultado',
                                        objective: 'Interpreta demikian ... sampai como otra realización de la misma relación de grado y consecuencia.',
                                        grammar: 'Sneddon et al. documenta «Dia demikian lelah, sampai tidak dapat berjalan lagi». En esta variante, sampai introduce la consecuencia; el grado se expresa con demikian.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u24_l3_e1', type: 'mc', prompt: '¿Qué diferencia funcional hay entre sehingga y sampai en los ejemplos de esta unidad?', options: ['Ambos pueden introducir la consecuencia; cambia el conector', 'Uno siempre introduce una condición', 'Uno convierte la oración en una pregunta'], answer: 0, explanation: 'La fuente presenta sehingga y sampai como introductores de la cláusula resultativa.' },
                                            { id: 'b2u24_l3_e2', type: 'translate_es_id', prompt: 'Traduce: «Estaba tan cansada que ya no podía caminar».', answer: 'Dia demikian lelah, sampai tidak dapat berjalan lagi.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.88.' },
                                            { id: 'b2u24_l3_e3', type: 'order', prompt: 'Ordena la oración documentada.', words: ['Dia', 'demikian', 'lelah,', 'sampai', 'tidak', 'dapat', 'berjalan', 'lagi.'], correctOrder: ['Dia', 'demikian', 'lelah,', 'sampai', 'tidak', 'dapat', 'berjalan', 'lagi.'], explanation: 'Demikian expresa el grado; sampai introduce la consecuencia.' }
                                        ]
                                    },
                                    {
                                        title: '4. -nya y adverbios de manera',
                                        objective: 'Reconoce el uso de -nya con sedemikian y la posibilidad de que el primer segmento sea un adverbio de manera.',
                                        grammar: 'La fuente señala que con demikian o sedemikian el adjetivo puede llevar -nya, y documenta «Udara sedemikian panasnya, sampai banyak orang pingsan». También permite un adverbio de manera: «Dia lari begitu cepat sehingga sangat sukar untuk memotretnya».',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u24_l4_e1', type: 'mc', prompt: '¿Qué aparece en «Udara sedemikian panasnya»?', options: ['El adjetivo panas con -nya', 'Una forma comparativa con lebih', 'Una cláusula condicional con kalau'], answer: 0, explanation: 'La fuente documenta explícitamente el uso de -nya en esta configuración.' },
                                            { id: 'b2u24_l4_e2', type: 'translate_es_id', prompt: 'Traduce: «El aire estaba tan caliente que muchas personas se desmayaron».', answer: 'Udara sedemikian panasnya, sampai banyak orang pingsan.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.88.' },
                                            { id: 'b2u24_l4_e3', type: 'translate_es_id', prompt: 'Traduce: «Corría tan rápido que era muy difícil fotografiarlo».', answer: 'Dia lari begitu cepat sehingga sangat sukar untuk memotretnya.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.88.' }
                                        ]
                                    },
                                    {
                                        title: '5. Integración de las variantes de grado–resultado',
                                        objective: 'Selecciona la correlación adecuada y reconstruye ejemplos documentados de grado, consecuencia y manera.',
                                        grammar: 'Begitu, demikian y sedemikian expresan el grado en la primera parte; sehingga y sampai introducen la consecuencia. La estructura puede partir de un adjetivo predicativo o de un adverbio de manera.',
                                        vocabIds: [],
                                        reviewVocabIds: [],
                                        exercises: [
                                            { id: 'b2u24_l5_e1', type: 'mc', prompt: '¿Qué patrón expresa «tan X que Y» en esta unidad?', options: ['begitu/demikian/sedemikian + grado ... sehingga/sampai + resultado', 'bukan ... melainkan ...', 'asal ...'], answer: 0, explanation: 'La unidad reúne las variantes documentadas de la correlación de grado y resultado.' },
                                            { id: 'b2u24_l5_e2', type: 'mc', prompt: '¿Cuál de estas palabras introduce el resultado en los ejemplos de U24?', options: ['sehingga', 'begitu', 'sedemikian'], answer: 0, explanation: 'Begitu y sedemikian expresan el grado; sehingga introduce la consecuencia.' },
                                            { id: 'b2u24_l5_e3', type: 'translate_es_id', prompt: 'Traduce: «El aire estaba tan caliente que muchas personas se desmayaron».', answer: 'Udara sedemikian panasnya, sampai banyak orang pingsan.', answerLanguage: 'id', direction: 'es→id', explanation: 'Ejemplo documentado por Sneddon et al. (2010), §4.88.' },
                                            { id: 'b2u24_l5_e4', type: 'write', prompt: 'Escribe de memoria un ejemplo documentado de U24 usando begitu y sehingga.', answerLanguage: 'id', hint: 'Reproduce el ejemplo fuente trabajado en la lección 1.', modelAnswer: 'Dia begitu gembira, sehingga dia menangis.' }
                                        ]
                                    }
                                ]
                            }
];
units.forEach((unit,index)=>{ unit.unitNumber=22+index; });
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.id=root.GUARDI_CURRICULUM_BLOCKS.id||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2=root.GUARDI_CURRICULUM_BLOCKS.id.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.id.B2['22-24']=Object.freeze({units:Object.freeze(units)});
})(typeof window!=='undefined'?window:globalThis);
