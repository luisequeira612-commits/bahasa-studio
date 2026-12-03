(function(root){
'use strict';
const vocab=(unit,index,target,esp,ex,exEsp)=>({id:'ptbr_b1_u'+unit+'_v'+String(index).padStart(2,'0'),target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const exercise=(words,index)=>{const word=words[index],choices=[word.esp,words[(index+3)%10].esp,words[(index+6)%10].esp],answer=index%3;return {vocabId:word.id,type:'mc',prompt:'¿Qué significa «'+word.target+'»?',options:choices.slice(3-answer).concat(choices.slice(0,3-answer)),answer,explanation:'Relaciona la expresión con su significado en español.'};};
const makeUnit=(number,title,desc,grammar,trapTitle,trapDetail,words,specs)=>({
 unitNumber:number,id:'ptbr_b1_u'+number,title:'Unidad '+number+': '+title,desc,grammar,
 trap:{title:trapTitle,detail:trapDetail},vocab:words,
 lessons:specs.map(spec=>({title:spec[0],objective:spec[1],grammar:spec[2],vocabIds:spec[3].map(i=>words[i].id),reviewVocabIds:spec[4],exercises:[exercise(words,spec[3][0]),exercise(words,spec[3][1])]})),
 exercises:words.map((_,i)=>exercise(words,i))
});
const u22=[
vocab(22,1,'alfabetização digital','alfabetización digital','Programas de alfabetização digital ajudam moradores a usar serviços online.','Los programas de alfabetización digital ayudan a los residentes a utilizar servicios en línea.'),
vocab(22,2,'exclusão digital','exclusión digital','A exclusão digital dificulta o acesso a informações e serviços essenciais.','La exclusión digital dificulta el acceso a información y servicios esenciales.'),
vocab(22,3,'portal de serviços','portal de servicios','O portal de serviços reúne informações e solicitações em um só lugar.','El portal de servicios reúne información y solicitudes en un solo lugar.'),
vocab(22,4,'identidade digital','identidad digital','A identidade digital permite confirmar quem utiliza uma plataforma.','La identidad digital permite confirmar quién utiliza una plataforma.'),
vocab(22,5,'assinatura eletrônica','firma electrónica','A assinatura eletrônica pode formalizar documentos enviados pela internet.','La firma electrónica puede formalizar documentos enviados por internet.'),
vocab(22,6,'interoperabilidade','interoperabilidad','A interoperabilidade permite que sistemas diferentes compartilhem informações.','La interoperabilidad permite que distintos sistemas compartan información.'),
vocab(22,7,'atendimento automatizado','atención automatizada','O atendimento automatizado responde a solicitações simples sem intervenção imediata de um funcionário.','La atención automatizada responde a solicitudes sencillas sin intervención inmediata de un empleado.'),
vocab(22,8,'acesso remoto','acceso remoto','O acesso remoto facilita o uso de determinados serviços fora de um escritório.','El acceso remoto facilita el uso de determinados servicios fuera de una oficina.'),
vocab(22,9,'conectividade comunitária','conectividad comunitaria','A conectividade comunitária amplia as oportunidades de comunicação em regiões afastadas.','La conectividad comunitaria amplía las oportunidades de comunicación en regiones alejadas.'),
vocab(22,10,'plataforma governamental','plataforma gubernamental','A plataforma governamental permite acompanhar pedidos e consultar documentos.','La plataforma gubernamental permite seguir solicitudes y consultar documentos.')
];
const u23=[
vocab(23,1,'defesa civil','protección civil','A defesa civil orienta a população antes e durante situações de emergência.','La protección civil orienta a la población antes y durante situaciones de emergencia.'),
vocab(23,2,'plano de contingência','plan de contingencia','O plano de contingência define responsabilidades e ações para uma emergência.','El plan de contingencia define responsabilidades y acciones para una emergencia.'),
vocab(23,3,'rota de evacuação','ruta de evacuación','A rota de evacuação deve permanecer sinalizada e desobstruída.','La ruta de evacuación debe permanecer señalizada y despejada.'),
vocab(23,4,'abrigo temporário','refugio temporal','O abrigo temporário recebe famílias que precisam deixar suas casas.','El refugio temporal recibe a familias que necesitan dejar sus hogares.'),
vocab(23,5,'mapeamento de risco','cartografía de riesgos','O mapeamento de risco identifica locais que exigem medidas preventivas.','La cartografía de riesgos identifica lugares que requieren medidas preventivas.'),
vocab(23,6,'área suscetível','zona propensa','Uma área suscetível pode sofrer danos quando ocorrem chuvas intensas.','Una zona propensa puede sufrir daños cuando se producen lluvias intensas.'),
vocab(23,7,'sistema de alerta','sistema de alerta','O sistema de alerta envia avisos quando há perigo iminente.','El sistema de alerta envía avisos cuando existe un peligro inminente.'),
vocab(23,8,'deslizamento de terra','deslizamiento de tierra','O deslizamento de terra bloqueou a estrada depois da chuva.','El deslizamiento de tierra bloqueó la carretera después de la lluvia.'),
vocab(23,9,'inundação repentina','inundación repentina','A inundação repentina surpreendeu moradores próximos ao rio.','La inundación repentina sorprendió a los residentes cerca del río.'),
vocab(23,10,'simulado de emergência','simulacro de emergencia','O simulado de emergência ajuda as equipes a praticar os procedimentos.','El simulacro de emergencia ayuda a los equipos a practicar los procedimientos.')
];
const u24=[
vocab(24,1,'segurança ocupacional','seguridad laboral','A segurança ocupacional depende de prevenção e condições adequadas no ambiente de trabalho.','La seguridad laboral depende de la prevención y de condiciones adecuadas en el entorno de trabajo.'),
vocab(24,2,'acidente de trabalho','accidente laboral','O acidente de trabalho foi comunicado à equipe responsável.','El accidente laboral fue comunicado al equipo responsable.'),
vocab(24,3,'equipamento de proteção','equipo de protección','O equipamento de proteção deve ser adequado à atividade realizada.','El equipo de protección debe ser adecuado a la actividad realizada.'),
vocab(24,4,'prevenção de acidentes','prevención de accidentes','A prevenção de acidentes começa com a identificação dos perigos.','La prevención de accidentes comienza con la identificación de los peligros.'),
vocab(24,5,'ergonomia laboral','ergonomía laboral','A ergonomia laboral considera a postura e as condições das tarefas.','La ergonomía laboral tiene en cuenta la postura y las condiciones de las tareas.'),
vocab(24,6,'risco ocupacional','riesgo laboral','Cada risco ocupacional precisa ser avaliado antes de definir medidas de controle.','Cada riesgo laboral debe evaluarse antes de definir medidas de control.'),
vocab(24,7,'inspeção de segurança','inspección de seguridad','A inspeção de segurança verifica equipamentos e procedimentos do local.','La inspección de seguridad verifica los equipos y procedimientos del lugar.'),
vocab(24,8,'comissão interna de prevenção de acidentes','comisión interna de prevención de accidentes','A comissão interna de prevenção de acidentes discute melhorias nas condições de trabalho.','La comisión interna de prevención de accidentes debate mejoras en las condiciones de trabajo.'),
vocab(24,9,'afastamento remunerado','licencia remunerada','O afastamento remunerado permite que o trabalhador se recupere sem perder a remuneração prevista.','La licencia remunerada permite que el trabajador se recupere sin perder la remuneración prevista.'),
vocab(24,10,'norma regulamentadora','norma reglamentaria','A norma regulamentadora estabelece requisitos de segurança e saúde no trabalho.','La norma reglamentaria establece requisitos de seguridad y salud en el trabajo.')
];
const unit22=makeUnit(22,'Inclusión digital y servicios públicos','Analiza cómo las herramientas digitales pueden facilitar los trámites y qué barreras dificultan el acceso de la población.','A transformação digital dos serviços exige inclusão, segurança e integração. Orações relativas e estruturas de finalidade ajudam a explicar para quem um serviço foi criado e como os sistemas se conectam.','Acesso e identidade','Alfabetização digital descreve habilidades para utilizar recursos digitais; exclusão digital trata das barreiras de acesso. Identidade digital e assinatura eletrônica cumprem funções diferentes. ',u22,[
['Lección 1: Habilidades y barreras','Explica la relación entre alfabetización digital y exclusión digital.','A alfabetização digital desenvolve habilidades para usar ferramentas; a exclusão digital descreve barreiras de acesso. Quando faltam conexão ou orientação, parte da população não consegue utilizar os serviços.',[0,1],['ptbr_a2_u22_v08']],
['Lección 2: Servicios en línea','Describe cómo funciona un portal de servicios.','O portal de serviços reúne solicitações; a plataforma governamental permite acompanhar cada pedido. Para que o cidadão encontre informações, os serviços precisam estar organizados e atualizados.',[2,9],['ptbr_a2_u22_v07']],
['Lección 3: Identificación y documentos','Distingue identidad digital de firma electrónica.','A identidade digital confirma quem utiliza um sistema; a assinatura eletrônica formaliza um documento. Embora possam ser usadas na mesma plataforma, elas não têm a mesma finalidade.',[3,4],['ptbr_a2_u24_v08']],
['Lección 4: Sistemas conectados','Explica por qué la interoperabilidad facilita el intercambio de información.','A interoperabilidade permite que sistemas compartilhem dados; o atendimento automatizado responde a solicitações simples. Quando os sistemas funcionam em conjunto, o usuário evita repetir informações.',[5,6],['ptbr_a2_u22_v10']],
['Lección 5: Acceso desde distintos lugares','Describe el acceso remoto y la conectividad comunitaria.','O acesso remoto permite utilizar serviços fora do escritório; a conectividade comunitária amplia as oportunidades de comunicação. Para que ninguém fique excluído, a infraestrutura precisa alcançar diferentes regiões.',[7,8],['ptbr_a2_u22_v03']]
]);
const unit23=makeUnit(23,'Preparación ante emergencias','Describe la organización comunitaria, los avisos preventivos y los procedimientos para reducir daños durante una emergencia.','A preparação para emergências combina planejamento e resposta. Condicionais e conectores temporais permitem indicar o que fazer antes, durante e depois de um evento.','Prevenção e resposta','Plano de contingência organiza ações previstas; rota de evacuação indica por onde sair. Mapeamento de risco identifica ameaças, mas não prevê com certeza quando ocorrerá um evento.',u23,[
['Lección 1: Organización de la respuesta','Explica la función de la defensa civil y del plan de contingencia.','A defesa civil coordena orientações para a população; o plano de contingência define responsabilidades. Se cada equipe conhece sua função, a resposta pode ser mais organizada.',[0,1],['ptbr_a2_u22_v04']],
['Lección 2: Salidas y refugios','Describe rutas de evacuación y refugios temporales.','A rota de evacuação indica um caminho seguro; o abrigo temporário recebe pessoas que precisam sair de casa. Antes de uma emergência, é importante verificar os acessos disponíveis.',[2,3],['ptbr_a2_u22_v05']],
['Lección 3: Identificar las zonas expuestas','Explica cómo se utiliza el mapeo de riesgos.','O mapeamento de risco identifica locais vulneráveis; uma área suscetível pode sofrer danos em determinadas condições. Embora o mapa ajude no planejamento, ele precisa ser atualizado.',[4,5],['ptbr_a2_u24_v08']],
['Lección 4: Avisos y fenómenos','Relaciona los sistemas de alerta con los peligros naturales.','O sistema de alerta envia avisos à população; o deslizamento de terra e a inundação repentina podem exigir uma resposta rápida. Quando o aviso chega a tempo, as pessoas podem procurar um local seguro.',[6,7],['ptbr_a2_u24_v09']],
['Lección 5: Practicar los procedimientos','Explica por qué se realizan simulacros de emergencia.','O simulado de emergência permite praticar procedimentos; a equipe identifica dificuldades antes de uma situação real. Depois do exercício, os participantes podem avaliar o que precisa melhorar, inclusive diante do risco de inundação repentina.',[8,9],['ptbr_a2_u24_v10']]
]);
const unit24=makeUnit(24,'Seguridad y prevención en el trabajo','Analiza los riesgos del entorno laboral, las medidas de protección y los mecanismos colectivos para mejorar las condiciones de trabajo.','A segurança ocupacional envolve prevenção, avaliação e responsabilidades compartilhadas. Construções com dever, finalidade e consequência ajudam a explicar procedimentos e direitos no ambiente profissional.','Perigo e risco','Perigo é uma fonte potencial de dano; risco considera a possibilidade e a gravidade desse dano. Equipamento de proteção reduz a exposição, mas não substitui a prevenção na origem.',u24,[
['Lección 1: Condiciones seguras','Explica qué abarca la seguridad ocupacional y cómo se registra un accidente de trabajo.','A segurança ocupacional procura reduzir danos; o acidente de trabalho deve ser comunicado e analisado. Para evitar novos casos, a equipe precisa identificar as causas.',[0,1],['ptbr_a2_u22_v09']],
['Lección 2: Protección y prevención','Describe el uso de equipos de protección y medidas preventivas.','O equipamento de proteção reduz a exposição a determinados perigos; a prevenção de acidentes começa antes da execução da tarefa. Embora o equipamento seja importante, ele não elimina todos os riscos.',[2,3],['ptbr_a2_u22_v07']],
['Lección 3: Tareas y riesgos','Relaciona ergonomía laboral con la evaluación de riesgos.','A ergonomia laboral considera as condições das tarefas; o risco ocupacional precisa ser avaliado. Quando a atividade exige movimentos repetitivos, ajustes podem reduzir o desconforto.',[4,5],['ptbr_a2_u23_v07']],
['Lección 4: Inspección y participación','Explica cómo las inspecciones y las comisiones internas contribuyen a la prevención.','A inspeção de segurança verifica o ambiente; a comissão interna de prevenção de acidentes discute melhorias. Para que as medidas funcionem, os trabalhadores também precisam participar.',[6,7],['ptbr_a2_u22_v08']],
['Lección 5: Derechos y normas','Describe el papel de las licencias remuneradas y las normas reglamentarias.','O afastamento remunerado protege a remuneração nas situações previstas; a norma regulamentadora estabelece requisitos de segurança e saúde. É importante que todos conheçam as regras aplicáveis.',[8,9],['ptbr_a2_u24_v10']]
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
 const buildOrder = (word, seed) => { const correctOrder = word.ex.replace(/[.,!?;:]/g, '').trim().split(/\s+/).filter(Boolean); if (correctOrder.length < 3) return null; const offset = (seed % (correctOrder.length - 1)) + 1; const shuffled = correctOrder.slice(offset).concat(correctOrder.slice(0, offset)); if (shuffled.join(' ') === correctOrder.join(' ')) return null; return { vocabId: word.id, type: 'order', prompt: 'Ordena la frase para reconstruir el ejemplo que contiene «' + word.target + '».', words: shuffled, correctOrder, explanation: 'Reconstruye la oración y comprueba cómo funciona la expresión en contexto.' }; };
 for (let lessonIndex = 0; lessonIndex < unit.lessons.length; lessonIndex++) {
  const lesson = unit.lessons[lessonIndex], lessonWords = (lesson.vocabIds || []).map(id => wordsById.get(id)).filter(Boolean);
  if (lessonWords.length < 2) throw new Error('La lección necesita al menos dos términos propios: ' + unit.id + ' / ' + lesson.title);
  const exercises = Array.isArray(lesson.exercises) ? lesson.exercises.slice() : [];
  if (exercises.length > 12) throw new Error('La lección ya supera 12 ejercicios: ' + unit.id + ' / ' + lesson.title);
  const prompts = new Set(exercises.map(exercise => exercise.prompt));
  if (prompts.size !== exercises.length) throw new Error('La lección ya contiene enunciados duplicados: ' + unit.id + ' / ' + lesson.title);
  const taskSets = lessonWords.map((word, wordIndex) => Array.from({length: 5}, (_, variant) => { const seed = unit.unitNumber * 19 + lessonIndex * 7 + wordIndex * 5 + variant; if (level !== 'B2' || unit.unitNumber < 28 || variant !== 4) return buildMc(word, variant, unit.vocab, seed); return buildOrder(word, seed) || buildMc(word, variant, unit.vocab, seed); }));
  let cursor = 0, attempts = 0;
  while (exercises.length < 12 && attempts < 100) { const wordIndex = cursor % taskSets.length, taskIndex = Math.floor(cursor / taskSets.length), exercise = taskSets[wordIndex][taskIndex]; cursor++; attempts++; if (!exercise) continue; if (!prompts.has(exercise.prompt)) { exercises.push(exercise); prompts.add(exercise.prompt); } }
  if (exercises.length !== 12) throw new Error('No se alcanzaron exactamente 12 ejercicios en ' + unit.id + ' / ' + lesson.title + ': ' + exercises.length);
  lesson.exercises = exercises;
 }
};
const PTBR_B1_BLOCK_UNITS=[unit22,unit23,unit24];
PTBR_B1_BLOCK_UNITS.forEach(unit => completePortugueseLessonExercises(unit, 'B1'));
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR']=root.GUARDI_CURRICULUM_BLOCKS['pt-BR']||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B1=root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B1||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B1['22-24']={units:[unit22,unit23,unit24]};
})(typeof window!=='undefined'?window:globalThis);
