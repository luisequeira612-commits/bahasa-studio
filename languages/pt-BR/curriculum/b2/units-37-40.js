(function(root){
'use strict';
const vocab=(unit,index,target,esp,ex,exEsp)=>({id:'ptbr_b2_u'+unit+'_v'+String(index).padStart(2,'0'),target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const exercise=(words,index)=>{const word=words[index],choices=[word.esp,words[(index+3)%10].esp,words[(index+6)%10].esp],answer=index%3;return {vocabId:word.id,type:'mc',prompt:'En «'+word.ex+'», ¿qué expresa «'+word.target+'»?',options:choices.slice(3-answer).concat(choices.slice(0,3-answer)),answer,explanation:'Interpreta el sentido de la expresión dentro de la situación y del registro.'};};
const orderExercise=(word,index)=>{const correctOrder=word.ex.replace(/[.,!?;:]/g,'').trim().split(/\s+/).filter(Boolean);const offset=(index%(correctOrder.length-1))+1;let words=correctOrder.slice(offset).concat(correctOrder.slice(0,offset));if(words.join(' ')===correctOrder.join(' '))words=correctOrder.slice().reverse();return {vocabId:word.id,type:'order',prompt:'Reconstrua o exemplo que ilustra «'+word.target+'».',words,correctOrder,explanation:'Ordena as palavras para reconstruir o exemplo em português brasileiro.'};};
const makeUnit=(number,title,desc,grammar,trapTitle,trapDetail,words,specs)=>({unitNumber:number,id:'ptbr_b2_u'+number,title:'Unidad '+number+': '+title,desc,grammar,trap:{title:trapTitle,detail:trapDetail},vocab:words,lessons:specs.map(spec=>({title:spec[0],objective:spec[1],grammar:spec[2],vocabIds:spec[3].map(i=>words[i].id),reviewVocabIds:spec[4],exercises:[exercise(words,spec[3][0]),exercise(words,spec[3][1])]})),exercises:words.map((word,i)=>orderExercise(word,i))});
const review=['ptbr_a2_u22_v09','ptbr_a2_u22_v10'];
const u37=[
vocab(37,1,'ironia','ironía','A ironia depende do contexto e pode inverter o sentido literal de uma frase.','La ironía depende del contexto y puede invertir el sentido literal de una frase.'),
vocab(37,2,'sarcasmo','sarcasmo','O sarcasmo costuma intensificar a crítica por meio de uma formulação mordaz.','El sarcasmo suele intensificar la crítica mediante una formulación mordaz.'),
vocab(37,3,'deboche','burla','O deboche transforma a fala em uma provocação que pode constranger o interlocutor.','La burla convierte el comentario en una provocación que puede incomodar al interlocutor.'),
vocab(37,4,'duplo sentido','doble sentido','A expressão de duplo sentido permite duas interpretações, uma delas sugerida pelo contexto.','La expresión de doble sentido permite dos interpretaciones, una de ellas sugerida por el contexto.'),
vocab(37,5,'tom jocoso','tono jocoso','O tom jocoso suaviza a crítica em uma conversa informal, mas nem sempre é bem recebido.','El tono jocoso suaviza la crítica en una conversación informal, pero no siempre se recibe bien.'),
vocab(37,6,'humor autodepreciativo','humor autodespreciativo','O humor autodepreciativo apresenta as próprias limitações de maneira cômica.','El humor autocrítico presenta las propias limitaciones de manera cómica.'),
vocab(37,7,'sátira','sátira','A sátira questiona comportamentos públicos por meio do exagero e da comicidade.','La sátira cuestiona comportamientos públicos mediante la exageración y la comicidad.'),
vocab(37,8,'piada interna','broma interna','A piada interna só funciona plenamente para quem compartilha a experiência mencionada.','La broma interna funciona plenamente solo para quienes comparten la experiencia mencionada.'),
vocab(37,9,'quebra de expectativa','ruptura de expectativa','A quebra de expectativa cria humor quando o desfecho contraria a previsão do público.','La ruptura de expectativa crea humor cuando el desenlace contradice lo que anticipaba el público.'),
vocab(37,10,'insinuação','insinuación','A insinuação comunica uma crítica sem formulá-la de maneira direta.','La insinuación comunica una crítica sin formularla de manera directa.')
];
const u38=[
vocab(38,1,'ambiguidade lexical','ambigüedad léxica','A ambiguidade lexical surge quando uma palavra admite sentidos diferentes.','La ambigüedad léxica surge cuando una palabra admite sentidos diferentes.'),
vocab(38,2,'ambiguidade sintática','ambigüedad sintáctica','A ambiguidade sintática aparece quando a estrutura permite mais de uma associação entre os termos.','La ambigüedad sintáctica aparece cuando la estructura permite más de una asociación entre los términos.'),
vocab(38,3,'pressuposição','presuposición','A pressuposição apresenta uma informação como já conhecida ou aceita pelos participantes.','La presuposición presenta una información como ya conocida o aceptada por los participantes.'),
vocab(38,4,'implicatura','implicatura','A implicatura permite inferir uma intenção que não foi expressa literalmente.','La implicatura permite inferir una intención que no fue expresada literalmente.'),
vocab(38,5,'inferência pragmática','inferencia pragmática','A inferência pragmática combina o enunciado com o contexto e o conhecimento compartilhado.','La inferencia pragmática combina el enunciado con el contexto y el conocimiento compartido.'),
vocab(38,6,'expressão dêitica','expresión deíctica','Uma expressão dêitica depende de quem fala, de quando fala ou de onde se encontra.','Una expresión deíctica depende de quién habla, de cuándo habla o de dónde se encuentra.'),
vocab(38,7,'referente discursivo','referente discursivo','O referente discursivo precisa permanecer identificável ao longo do texto.','El referente discursivo debe seguir siendo identificable a lo largo del texto.'),
vocab(38,8,'escopo da negação','alcance de la negación','O escopo da negação determina quais partes da frase são efetivamente negadas.','El alcance de la negación determina qué partes de la frase quedan realmente negadas.'),
vocab(38,9,'subentendido','sobreentendido','O subentendido pode ser recuperado pelo interlocutor sem aparecer de forma explícita.','El sobreentendido puede ser recuperado por el interlocutor sin aparecer de forma explícita.'),
vocab(38,10,'desambiguar','desambiguar','É necessário desambiguar a instrução antes de executar uma tarefa com consequências importantes.','Es necesario desambiguar la instrucción antes de ejecutar una tarea con consecuencias importantes.')
];
const u39=[
vocab(39,1,'tese central','tesis central','A tese central precisa responder ao problema delimitado pelo projeto.','La tesis central debe responder al problema delimitado por el proyecto.'),
vocab(39,2,'recorte temático','delimitación temática','O recorte temático torna a investigação viável e evita afirmações excessivamente abrangentes.','La delimitación temática hace viable la investigación y evita afirmaciones demasiado amplias.'),
vocab(39,3,'curadoria de fontes','selección crítica de fuentes','A curadoria de fontes considera autoria, método, data e pertinência de cada material.','La selección crítica de fuentes considera la autoría, el método, la fecha y la pertinencia de cada material.'),
vocab(39,4,'evidência verificável','evidencia verificable','Uma evidência verificável permite que o público confira a base de uma afirmação.','Una evidencia verificable permite que el público compruebe el fundamento de una afirmación.'),
vocab(39,5,'contraponto fundamentado','contraargumento fundamentado','O contraponto fundamentado apresenta uma objeção relevante e responde a ela com critérios explícitos.','El contraargumento fundamentado presenta una objeción relevante y responde con criterios explícitos.'),
vocab(39,6,'linha argumentativa','línea argumentativa','A linha argumentativa organiza as razões em uma sequência coerente com a tese.','La línea argumentativa organiza las razones en una secuencia coherente con la tesis.'),
vocab(39,7,'recurso visual','recurso visual','O recurso visual deve esclarecer uma relação, e não apenas decorar a apresentação.','El recurso visual debe aclarar una relación y no limitarse a decorar la presentación.'),
vocab(39,8,'legenda explicativa','leyenda explicativa','A legenda explicativa informa como interpretar uma imagem, um mapa ou um gráfico.','La leyenda explicativa indica cómo interpretar una imagen, un mapa o un gráfico.'),
vocab(39,9,'narrativa de dados','narrativa de datos','A narrativa de dados conecta indicadores a uma pergunta sem exagerar relações causais.','La narrativa de datos conecta indicadores con una pregunta sin exagerar las relaciones causales.'),
vocab(39,10,'chamada à ação','llamada a la acción','A chamada à ação propõe uma medida concreta compatível com as evidências apresentadas.','La llamada a la acción propone una medida concreta compatible con las evidencias presentadas.')
];
const u40=[
vocab(40,1,'adequação ao gênero','adecuación al género','A adequação ao gênero orienta a estrutura, o tom e o grau de formalidade do texto.','La adecuación al género orienta la estructura, el tono y el grado de formalidad del texto.'),
vocab(40,2,'perfil do interlocutor','perfil del interlocutor','O perfil do interlocutor influencia as escolhas de vocabulário e a quantidade de contexto necessária.','El perfil del interlocutor influye en el vocabulario y en la cantidad de contexto necesaria.'),
vocab(40,3,'registro linguístico','registro lingüístico','O registro linguístico deve ser coerente com a situação e com a relação entre os participantes.','El registro lingüístico debe ser coherente con la situación y con la relación entre los participantes.'),
vocab(40,4,'revisão substantiva','revisión de contenido','A revisão substantiva verifica a lógica, a suficiência das evidências e a organização das ideias.','La revisión de contenido comprueba la lógica, la suficiencia de las evidencias y la organización de las ideas.'),
vocab(40,5,'coesão referencial','cohesión referencial','A coesão referencial evita que pronomes e expressões retomem referentes pouco claros.','La cohesión referencial evita que los pronombres y expresiones retomen referentes poco claros.'),
vocab(40,6,'concisão','concisión','A concisão elimina repetições sem retirar informações necessárias ao argumento.','La concisión elimina repeticiones sin quitar información necesaria para el argumento.'),
vocab(40,7,'condição de validade','condición de validez','A condição de validade explicita em que circunstâncias uma conclusão pode ser mantida.','La condición de validez explicita en qué circunstancias puede mantenerse una conclusión.'),
vocab(40,8,'autoavaliação','autoevaluación','A autoavaliação identifica avanços, dificuldades recorrentes e prioridades de estudo.','La autoevaluación identifica avances, dificultades recurrentes y prioridades de estudio.'),
vocab(40,9,'reescrita orientada','reescritura guiada','A reescrita orientada transforma o diagnóstico da revisão em mudanças concretas no texto.','La reescritura guiada transforma el diagnóstico de la revisión en cambios concretos en el texto.'),
vocab(40,10,'versão final','versión final','A versão final incorpora as revisões e mantém consistência entre objetivo, conteúdo e formato.','La versión final incorpora las revisiones y mantiene coherencia entre objetivo, contenido y formato.')
];
const unit37=makeUnit(37,'Ironía, humor y subentendidos','Interpreta humor, crítica indirecta y distancia entre formulación literal e intención, considerando relación interpersonal, medio y contexto cultural.','A ironia puede invertir el sentido literal; o sarcasmo intensifica la crítica y o deboche puede atacar al interlocutor. O duplo sentido abre lecturas paralelas, mientras o tom jocoso y o humor autodepreciativo dependen de la relación. A sátira critica prácticas públicas; uma piada interna exige conocimiento compartido. A quebra de expectativa crea comicidad y a insinuação deja parte del mensaje implícita.','Tomar toda frase irónica como una agresión','Identifica señales contextuales, relación entre participantes y efecto buscado. No presupongas que sarcasmo, sátira y humor informal son intercambiables ni que toda audiencia comparte las mismas referencias.',u37,[
['Sentido literal e intención','Distinguir ironía y sarcasmo en situaciones reales.','A ironia contrasta la formulación literal con la intención; o sarcasmo suele añadir una crítica más mordaz y necesita señales contextuales para ser interpretado.',[0,1],review],
['Humor y relación interpersonal','Evaluar el efecto de la burla y del tono jocoso.','O deboche puede ridiculizar a alguien; o duplo sentido permite lecturas distintas y o tom jocoso puede suavizar una observación según la relación entre interlocutores.',[2,3],review],
['Autoimagen y comicidad','Explicar cómo funciona el humor autocrítico.','O tom jocoso puede suavizar una observación; o humor autodepreciativo convierte una limitación propia en motivo cómico y depende de quién habla, del público y de la situación.',[4,5],review],
['Crítica social y referencias compartidas','Comparar sátira y broma interna.','A sátira usa exageración para cuestionar prácticas colectivas; uma piada interna depende de experiencias y referencias compartidas por un grupo.',[6,7],review],
['Expectativa e indirectas','Interpretar desenlaces humorísticos e insinuaciones.','A quebra de expectativa cambia el rumbo previsto del relato; a insinuação comunica una postura sin formularla directamente.',[8,9],review]
]);
const unit38=makeUnit(38,'Ambigüedad, presuposición e implicatura','Analiza cómo la forma lingüística, el contexto y el conocimiento compartido producen más de una interpretación y cómo resolverlas con precisión.','A ambiguidade lexical nace de palabras con varios sentidos; a ambiguidade sintática, de distintas relaciones estructurales. A pressuposição presenta información como compartida y a implicatura permite inferir una intención. A inferência pragmática combina enunciado y contexto. Uma expressão dêitica depende de la situación; o referente discursivo debe ser recuperable. O escopo da negação delimita lo negado, o subentendido queda implícito y desambiguar exige reformular.','Confundir lo que se dice con lo que se da por supuesto','Separa contenido explícito, presuposiciones e inferencias. Comprueba el referente, el alcance de la negación y la situación de enunciación antes de concluir que existe una contradicción.',u38,[
['Ambigüedad en palabras y estructuras','Reconocer ambigüedad léxica y sintáctica.','A ambiguidade lexical permite sentidos distintos para una palabra; a ambiguidade sintática surge cuando la estructura admite más de una asociación entre sus elementos.',[0,1],review],
['Información presupuesta e inferida','Distinguir presuposición e implicatura.','A pressuposição presenta un contenido como ya aceptado; a implicatura comunica algo que el interlocutor infiere sin que aparezca literalmente en el enunciado.',[2,3],review],
['Contexto y referencia','Usar inferencia pragmática y expresiones deícticas.','A inferência pragmática considera la situación; uma expressão dêitica cambia de referente según quién habla, cuándo y dónde.',[4,5],review],
['Cohesión y alcance','Aclarar referentes y alcance de la negación.','O referente discursivo debe identificarse sin esfuerzo; o escopo da negação determina qué elemento o proposición queda bajo el efecto de «não».',[6,7],review],
['Lecturas implícitas y precisión','Identificar sobreentendidos y desambiguar instrucciones.','O subentendido depende del conocimiento contextual; desambiguar consiste en reformular para que una única interpretación relevante quede disponible.',[8,9],review]
]);
const unit39=makeUnit(39,'Proyecto argumentativo multimodal','Integra investigación, selección de evidencias, argumentación y recursos visuales para comunicar una postura a públicos diversos.','A tese central responde al recorte temático. A curadoria de fontes comprueba procedencia y método; a evidência verificável sustenta afirmaciones. O contraponto fundamentado responde a objeciones y la linha argumentativa ordena razones. O recurso visual y a legenda explicativa facilitan la lectura; a narrativa de dados relaciona indicadores con preguntas y a chamada à ação propone un paso viable.','Usar imágenes o cifras como sustitutos de una argumentación','Distingue dato, interpretación y conclusión. Cita fuentes, explica límites de los gráficos y verifica que la propuesta final se desprenda de la evidencia.',u39,[
['Pregunta y tesis','Delimitar un tema y formular una tesis central.','A tese central presenta la postura que se defenderá; o recorte temático restringe el problema para que pueda investigarse con profundidad.',[0,1],review],
['Fuentes y evidencia','Seleccionar fuentes y comprobar evidencias.','A curadoria de fontes evalúa autoría, fecha y método; a evidência verificável permite rastrear el origen de una afirmación.',[2,3],review],
['Objeciones y organización','Construir una línea argumentativa con contrapuntos.','O contraponto fundamentado presenta una objeción relevante; a linha argumentativa organiza razones y respuestas en una secuencia coherente.',[4,5],review],
['Diseño visual y datos','Integrar recursos visuales y narración de datos.','O recurso visual debe cumplir una función informativa; a legenda explicativa indica escalas, categorías y elementos necesarios para interpretar la imagen.',[6,7],review],
['Síntesis y propuesta','Cerrar el proyecto con una propuesta viable.','A narrativa de dados conecta indicadores con la pregunta investigada; a chamada à ação propone una medida proporcionada a la evidencia.',[8,9],review]
]);
const unit40=makeUnit(40,'Proyecto final de autonomía B2','Demuestra autonomía para planificar, producir, revisar y adaptar textos extensos de distintos géneros, registros y propósitos.','A adequação ao gênero y o perfil do interlocutor orientan el registro linguístico. A revisão substantiva comprueba el argumento; a coesão referencial mantiene identificables los referentes y la concisão evita repeticiones. A condição de validade delimita o alcance de uma conclusão. A autoavaliação orienta la reescrita orientada y permite preparar una versão final coherente con el propósito.','Confundir corrección gramatical con eficacia comunicativa','Revisa primero propósito, estructura, argumentos y adecuación al público; después corrige formulaciones. Explicita límites y conserva información esencial al condensar.',u40,[
['Género, público y registro','Adaptar un texto a su género y destinatario.','A adequação ao gênero determina organización y convenciones; o perfil do interlocutor orienta el nivel de detalle y las elecciones de tratamiento.',[0,1],review],
['Revisión del contenido','Revisar argumentos y cohesión.','A revisão substantiva comprueba la lógica y las pruebas; a coesão referencial mantiene claro a qué persona, idea o hecho remite cada expresión.',[3,4],review],
['Claridad y límites','Mejorar concisión y formular salvedades.','A concisão elimina redundancias sin perder matices; a condição de validade explicita condições e limites que impedem generalizar uma conclusão.',[5,6],review],
['Autonomía y reescritura','Convertir la autoevaluación en un plan de revisión.','A autoavaliação identifica necesidades prioritarias; a reescrita orientada aplica cambios concretos y permite comparar versiones con criterios definidos.',[7,8],review],
['Entrega y reflexión final','Preparar una versión final y justificar decisiones.','O registro linguístico mantiene la elección de vocabulario y tratamiento coherente con el público y el género; a versão final integra las revisiones y conserva coherencia entre propósito, contenido y formato, y la reflexión explica qué decisiones mejoraron la comunicación.',[2,9],review]
]);
const completePortugueseLessonExercises = (unit, level) => {
 if (!Array.isArray(unit.lessons) || unit.lessons.length < 5 || unit.lessons.length > 6) throw new Error('Cantidad de lecciones inválida en ' + unit.id);
 const wordsById = new Map(unit.vocab.map(word => [word.id, word]));
 const normalize = value => String(value ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('pt-BR').trim().replace(/\s+/g, ' ');
 const buildMc = (word, variant, unitWords, seed) => {
  const prompts = ['En «' + word.ex + '», ¿qué significa «' + word.target + '»?','¿Qué sentido aporta «' + word.target + '» a la oración «' + word.ex + '»?','En el contexto «' + word.ex + '», ¿cómo se interpreta «' + word.target + '»?','¿Qué significado en español corresponde a «' + word.target + '» en «' + word.ex + '»?','Al leer «' + word.ex + '», ¿qué expresa «' + word.target + '»?'];
  const unique = new Map(); unitWords.map(candidate => candidate.esp).filter(Boolean).forEach(value => { if (!unique.has(normalize(value))) unique.set(normalize(value), value); });
  const distractors = Array.from(unique.values()).filter(value => normalize(value) !== normalize(word.esp));
  if (distractors.length < 2) throw new Error('No hay distractores españoles suficientes en ' + unit.id + ' para ' + word.id);
  const options = [word.esp, distractors[seed % distractors.length], distractors[(seed + 1) % distractors.length]];
  if (new Set(options.map(normalize)).size !== 3) throw new Error('Opciones duplicadas en ' + unit.id + ' para ' + word.id);
  const shift = seed % 3, rotated = options.slice(shift).concat(options.slice(0, shift));
  return { vocabId: word.id, type: 'mc', prompt: prompts[variant], options: rotated, answer: rotated.indexOf(word.esp), explanation: 'Interpreta el término dentro de la oración completa y distingue su significado de las alternativas.' };
 };
 for (let lessonIndex = 0; lessonIndex < unit.lessons.length; lessonIndex++) {
  const lesson = unit.lessons[lessonIndex], lessonWords = (lesson.vocabIds || []).map(id => wordsById.get(id)).filter(Boolean);
  if (lessonWords.length < 2) throw new Error('La lección necesita al menos dos términos propios: ' + unit.id + ' / ' + lesson.title);
  const exercises = Array.isArray(lesson.exercises) ? lesson.exercises.slice() : [];
  if (exercises.length > 12) throw new Error('La lección ya supera 12 ejercicios: ' + unit.id + ' / ' + lesson.title);
  const prompts = new Set(exercises.map(exercise => exercise.prompt));
  if (prompts.size !== exercises.length) throw new Error('La lección ya contiene enunciados duplicados: ' + unit.id + ' / ' + lesson.title);
  const taskSets = lessonWords.map((word, wordIndex) => Array.from({length: 5}, (_, variant) => buildMc(word, variant, unit.vocab, unit.unitNumber * 19 + lessonIndex * 7 + wordIndex * 5 + variant)));
  let cursor = 0, attempts = 0;
  while (exercises.length < 12 && attempts < 100) { const wordIndex = cursor % taskSets.length, taskIndex = Math.floor(cursor / taskSets.length), exercise = taskSets[wordIndex][taskIndex]; cursor++; attempts++; if (!exercise) continue; if (!prompts.has(exercise.prompt)) { exercises.push(exercise); prompts.add(exercise.prompt); } }
  if (exercises.length !== 12) throw new Error('No se alcanzaron exactamente 12 ejercicios en ' + unit.id + ' / ' + lesson.title + ': ' + exercises.length);
  lesson.exercises = exercises;
 }
};
const PTBR_B2_BLOCK_UNITS=[unit37,unit38,unit39,unit40];
PTBR_B2_BLOCK_UNITS.forEach(unit => completePortugueseLessonExercises(unit, 'B2'));
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR']=root.GUARDI_CURRICULUM_BLOCKS['pt-BR']||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B2=root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B2||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B2['37-40']={units:[unit37,unit38,unit39,unit40]};
})(typeof window!=='undefined'?window:globalThis);
