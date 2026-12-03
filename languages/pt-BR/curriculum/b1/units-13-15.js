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
const u13=[
vocab(13,1,'aprendizagem ao longo da vida','aprendizaje a lo largo de la vida','A aprendizagem ao longo da vida permite atualizar conhecimentos em diferentes etapas.','El aprendizaje a lo largo de la vida permite actualizar conocimientos en distintas etapas.'),
vocab(13,2,'formação continuada','formación continua','A formação continuada ajuda profissionais a acompanhar mudanças na área.','La formación continua ayuda a los profesionales a seguir los cambios del sector.'),
vocab(13,3,'ensino técnico','educación técnica','O ensino técnico combina fundamentos teóricos e prática profissional.','La educación técnica combina fundamentos teóricos y práctica profesional.'),
vocab(13,4,'evasão escolar','abandono escolar','A evasão escolar pode estar ligada a dificuldades econômicas e falta de apoio.','El abandono escolar puede estar relacionado con dificultades económicas y falta de apoyo.'),
vocab(13,5,'alfabetização midiática','alfabetización mediática','A alfabetização midiática ajuda estudantes a avaliar fontes e conteúdos.','La alfabetización mediática ayuda al alumnado a evaluar fuentes y contenidos.'),
vocab(13,6,'currículo integrado','currículo integrado','Um currículo integrado aproxima conhecimentos de diferentes disciplinas.','Un currículo integrado acerca conocimientos de distintas disciplinas.'),
vocab(13,7,'educação inclusiva','educación inclusiva','A educação inclusiva busca remover barreiras à participação de todos.','La educación inclusiva busca eliminar barreras a la participación de todos.'),
vocab(13,8,'auxílio estudantil','ayuda estudiantil','O auxílio estudantil pode ampliar o acesso à formação.','La ayuda estudiantil puede ampliar el acceso a la formación.'),
vocab(13,9,'avaliação formativa','evaluación formativa','A avaliação formativa acompanha o processo e orienta os próximos passos.','La evaluación formativa acompaña el proceso y orienta los siguientes pasos.'),
vocab(13,10,'competências socioemocionais','competencias socioemocionales','As competências socioemocionais incluem colaboração, empatia e autorregulação.','Las competencias socioemocionales incluyen colaboración, empatía y autorregulación.')
];
const u14=[
vocab(14,1,'proteção de dados','protección de datos','A proteção de dados exige cuidado no uso de informações pessoais.','La protección de datos exige cuidado al utilizar información personal.'),
vocab(14,2,'privacidade digital','privacidad digital','A privacidade digital depende de escolhas informadas e medidas de segurança.','La privacidad digital depende de decisiones informadas y medidas de seguridad.'),
vocab(14,3,'exposição de informações pessoais','exposición de información personal','A exposição de informações pessoais pode prejudicar clientes e usuários.','La exposición de información personal puede perjudicar a clientes y usuarios.'),
vocab(14,4,'consentimento informado','consentimiento informado','O consentimento informado requer uma explicação clara sobre a finalidade dos dados.','El consentimiento informado requiere una explicación clara sobre la finalidad de los datos.'),
vocab(14,5,'rastreamento online','seguimiento en línea','O rastreamento online registra atividades em diferentes páginas e serviços.','El seguimiento en línea registra actividades en distintas páginas y servicios.'),
vocab(14,6,'autenticação multifator','autenticación multifactor','A autenticação multifator combina duas ou mais formas de confirmar a identidade.','La autenticación multifactor combina dos o más formas de confirmar la identidad.'),
vocab(14,7,'criptografia ponta a ponta','cifrado de extremo a extremo','A criptografia ponta a ponta protege o conteúdo durante a comunicação.','El cifrado de extremo a extremo protege el contenido durante la comunicación.'),
vocab(14,8,'pegada digital','huella digital','A pegada digital reúne rastros deixados ao usar serviços conectados.','La huella digital reúne rastros que se dejan al utilizar servicios conectados.'),
vocab(14,9,'perfil automatizado','perfil automatizado','Um perfil automatizado pode ser criado a partir de padrões de comportamento.','Un perfil automatizado puede crearse a partir de patrones de comportamiento.'),
vocab(14,10,'direito ao esquecimento','derecho al olvido','O direito ao esquecimento envolve pedidos de remoção de certas informações pessoais.','El derecho al olvido implica solicitudes de eliminación de cierta información personal.')
];
const u15=[
vocab(15,1,'economia criativa','economía creativa','A economia criativa reúne atividades baseadas na criação e no conhecimento.','La economía creativa reúne actividades basadas en la creación y el conocimiento.'),
vocab(15,2,'produção cultural','producción cultural','A produção cultural envolve planejamento, criação e apresentação de projetos.','La producción cultural implica planificación, creación y presentación de proyectos.'),
vocab(15,3,'edital público','convocatoria pública','O edital público apresenta regras e prazos para selecionar projetos.','La convocatoria pública presenta reglas y plazos para seleccionar proyectos.'),
vocab(15,4,'financiamento coletivo','financiación colectiva','O financiamento coletivo reúne contribuições de várias pessoas para apoiar uma iniciativa.','La financiación colectiva reúne aportaciones de varias personas para apoyar una iniciativa.'),
vocab(15,5,'direitos autorais','derechos de autor','Os direitos autorais protegem criações intelectuais conforme a legislação.','Los derechos de autor protegen las creaciones intelectuales conforme a la legislación.'),
vocab(15,6,'patrimônio imaterial','patrimonio inmaterial','O patrimônio imaterial inclui saberes, celebrações e práticas transmitidas entre gerações.','El patrimonio inmaterial incluye conocimientos, celebraciones y prácticas transmitidas entre generaciones.'),
vocab(15,7,'curadoria artística','curaduría artística','A curadoria artística seleciona e organiza obras em uma exposição.','La curaduría artística selecciona y organiza obras en una exposición.'),
vocab(15,8,'circulação cultural','circulación cultural','A circulação cultural facilita o encontro entre obras e diferentes públicos.','La circulación cultural facilita el encuentro entre obras y distintos públicos.'),
vocab(15,9,'acesso à cultura','acceso a la cultura','O acesso à cultura depende também de espaços, recursos e políticas inclusivas.','El acceso a la cultura también depende de espacios, recursos y políticas inclusivas.'),
vocab(15,10,'diversidade estética','diversidad estética','A diversidade estética amplia as formas de expressão reconhecidas em uma sociedade.','La diversidad estética amplía las formas de expresión reconocidas en una sociedad.')
];
const unit13=makeUnit(13,'Educación y aprendizaje permanente','Analiza oportunidades educativas, inclusión, evaluación y desafíos que afectan la continuidad de los estudios.','A educação se transforma ao longo da vida. Orações relativas delimitam grupos e explicam características; conectores de finalidade e concessão ajudam a comparar políticas e trajetórias educacionais.','Inclusión y permanencia','Ensino técnico é uma modalidade de formação; formação continuada ocorre ao longo da vida profissional. Avaliação formativa acompanha a aprendizagem durante o processo, enquanto uma avaliação final verifica resultados em determinado momento.',u13,[
['Lección 1: Aprender en distintas etapas','Relaciona el aprendizaje permanente con la actualización de conocimientos.','A aprendizagem ao longo da vida inclui diferentes etapas; a formação continuada permite atualizar conhecimentos profissionais. Usa para que para indicar a finalidade de uma ação educativa.',[0,1],['ptbr_a2_u16_v02']],
['Lección 2: Rutas de formación','Compara la educación técnica con otras trayectorias educativas.','O ensino técnico combina teoria e prática; a evasão escolar descreve a interrupção dos estudos antes da conclusão. Embora existam diferentes trajetórias, políticas de apoio podem favorecer a permanência.',[2,3],['ptbr_a2_u14_v03']],
['Lección 3: Lectura crítica y currículo','Explica cómo se integran disciplinas y evaluación de fuentes.','A alfabetização midiática ensina a avaliar fontes; um currículo integrado relaciona conhecimentos de várias disciplinas. Orações relativas podem especificar os conteúdos que cada programa aborda.',[4,5],['ptbr_a2_u18_v04']],
['Lección 4: Acceso e inclusión','Describe medidas que amplían la participación en la educación.','A educação inclusiva procura remover barreiras; o auxílio estudantil pode apoiar quem precisa de recursos para estudar. Usa embora para reconhecer obstáculos sem abandonar o objetivo de inclusão.',[6,7],['ptbr_a2_u22_v03']],
['Lección 5: Seguimiento del aprendizaje','Distingue la evaluación formativa de otras formas de acompañamiento.','A avaliação formativa acompanha o progresso; as competências socioemocionais incluem empatia e colaboração. É importante que a avaliação considere o processo, e não apenas o resultado final.',[8,9],['ptbr_a2_u24_v06']]
]);
const unit14=makeUnit(14,'Privacidad y ciudadanía digital','Examina el uso de información personal, medidas de seguridad y responsabilidades en servicios digitales.','A proteção de dados envolve direitos e práticas de segurança. Estruturas condicionais apresentam riscos e consequências; construções passivas e verbos de obrigação descrevem procedimentos e responsabilidades.', 'Seguridad y consentimiento','Privacidade digital trata do controle sobre informações pessoais; proteção de dados inclui medidas técnicas e organizacionais. Consentimento informado exige clareza sobre a finalidade, e não apenas aceitar uma opção sem explicação.',u14,[
['Lección 1: Datos y privacidad','Explica la relación entre la protección de datos y la privacidad.','A proteção de dados estabelece cuidados com informações pessoais; a privacidade digital diz respeito ao controle sobre o uso dessas informações. Os dados devem ser tratados de forma responsável.',[0,1],['ptbr_a2_u28_v02']],
['Lección 2: Incidentes y autorización','Describe las consecuencias de una filtración y el valor del consentimiento.','A exposição de informações pessoais pode revelar dados sensíveis; o consentimento informado exige que a finalidade do uso seja explicada antes da autorização. Caso ocorra um incidente, os responsáveis devem agir rapidamente.',[2,3],['ptbr_a2_u29_v04']],
['Lección 3: Rastros en internet','Analiza cómo se registran actividades y se construyen rastros digitales.','O rastreamento online registra atividades em serviços conectados; a pegada digital reúne os rastros deixados por essas atividades. Mesmo quando um serviço parece gratuito, dados podem ser coletados.',[4,7],['ptbr_a2_u28_v06']],
['Lección 4: Autenticación y cifrado','Compara herramientas que protegen el acceso y la comunicación.','A autenticação multifator confirma a identidade por mais de um método; a criptografia ponta a ponta protege o conteúdo da comunicação. Para que a conta fique mais segura, recomenda-se combinar medidas.',[5,6],['ptbr_a2_u30_v02']],
['Lección 5: Perfiles y derechos','Explica cómo se crean perfiles automatizados y qué derechos pueden aplicarse.','Um perfil automatizado identifica padrões de comportamento; o direito ao esquecimento pode envolver pedidos de remoção de informações em determinadas condições. Se os dados forem usados para decisões, a pessoa deve conhecer os critérios aplicados.',[8,9],['ptbr_a2_u24_v05']]
]);
const unit15=makeUnit(15,'Cultura, creación y políticas culturales','Analiza la producción cultural, las formas de financiación y la circulación de obras y expresiones artísticas.','Projetos culturais dependem de planejamento, recursos e públicos. A voz passiva destaca processos e resultados; conectores argumentativos permitem discutir financiamento, direitos e acesso à cultura.', 'Criação e acesso','Economia criativa envolve atividades econômicas baseadas na criação; produção cultural inclui organizar projetos. Patrimônio imaterial abrange práticas e saberes transmitidos, enquanto direitos autorais tratam da proteção legal das criações.',u15,[
['Lección 1: Creación y proyectos','Relaciona la economía creativa con la producción de proyectos culturales.','A economia criativa reúne atividades baseadas na criação; a produção cultural organiza etapas de um projeto. Um projeto pode ser desenvolvido por equipes de diferentes áreas.',[0,1],['ptbr_a2_u22_v01']],
['Lección 2: Apoyo y financiación','Describe convocatorias y mecanismos de financiación de iniciativas.','O edital público apresenta critérios para selecionar propostas; o financiamento coletivo reúne contribuições de várias pessoas. Os recursos podem ser obtidos por diferentes meios, desde que as regras sejam transparentes.',[2,3],['ptbr_a2_u23_v03']],
['Lección 3: Protección y memoria','Distingue la protección de obras del reconocimiento de prácticas culturales.','Os direitos autorais protegem criações intelectuais; o patrimônio imaterial reúne saberes e celebrações transmitidos entre gerações. Embora sejam conceitos diferentes, ambos ajudam a reconhecer a produção cultural.',[4,5],['ptbr_a2_u22_v05']],
['Lección 4: Selección y circulación','Explica cómo se organizan exposiciones y se acercan obras al público.','A curadoria artística seleciona e organiza obras; a circulação cultural permite que diferentes públicos encontrem essas produções. As obras são apresentadas em contextos que orientam sua interpretação.',[6,7],['ptbr_a2_u23_v04']],
['Lección 5: Acceso y diversidad','Debate las condiciones para ampliar el acceso y reconocer distintas expresiones.','O acesso à cultura depende de espaços e políticas inclusivas; a diversidade estética reconhece diferentes formas de expressão. Para que mais pessoas participem, é necessário reduzir barreiras econômicas e geográficas.',[8,9],['ptbr_a2_u24_v06']]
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
const PTBR_B1_BLOCK_UNITS=[unit13,unit14,unit15];
PTBR_B1_BLOCK_UNITS.forEach(unit => completePortugueseLessonExercises(unit, 'B1'));
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR']=root.GUARDI_CURRICULUM_BLOCKS['pt-BR']||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B1=root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B1||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B1['13-15']={units:[unit13,unit14,unit15]};
})(typeof window!=='undefined'?window:globalThis);
