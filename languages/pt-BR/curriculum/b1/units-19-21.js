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
const u19=[
vocab(19,1,'envelhecimento populacional','envejecimiento poblacional','O envelhecimento populacional exige políticas que considerem as diferentes etapas da vida.','El envejecimiento poblacional exige políticas que tengan en cuenta las distintas etapas de la vida.'),
vocab(19,2,'expectativa de vida','esperanza de vida','A expectativa de vida aumentou com melhorias nas condições de saúde e de moradia.','La esperanza de vida aumentó gracias a mejoras en las condiciones de salud y vivienda.'),
vocab(19,3,'transição demográfica','transición demográfica','A transição demográfica altera a proporção entre crianças, adultos e pessoas idosas.','La transición demográfica modifica la proporción entre niños, adultos y personas mayores.'),
vocab(19,4,'taxa de natalidade','tasa de natalidad','A taxa de natalidade pode variar conforme as condições econômicas e sociais.','La tasa de natalidad puede variar según las condiciones económicas y sociales.'),
vocab(19,5,'taxa de mortalidade','tasa de mortalidad','A taxa de mortalidade ajuda a acompanhar mudanças nas condições de vida.','La tasa de mortalidad ayuda a seguir los cambios en las condiciones de vida.'),
vocab(19,6,'longevidade','longevidad','A longevidade depende de fatores sociais, ambientais e de saúde.','La longevidad depende de factores sociales, ambientales y de salud.'),
vocab(19,7,'população idosa','población mayor','A população idosa precisa de serviços acessíveis e oportunidades de participação.','La población mayor necesita servicios accesibles y oportunidades de participación.'),
vocab(19,8,'cuidado intergeracional','cuidado intergeneracional','O cuidado intergeracional aproxima pessoas de diferentes idades e experiências.','El cuidado intergeneracional acerca a personas de distintas edades y experiencias.'),
vocab(19,9,'autonomia funcional','autonomía funcional','A autonomia funcional permite realizar atividades cotidianas com independência.','La autonomía funcional permite realizar actividades cotidianas con independencia.'),
vocab(19,10,'envelhecer com dignidade','envejecer con dignidad','Envelhecer com dignidade requer respeito, proteção e acesso a serviços.','Envejecer con dignidad requiere respeto, protección y acceso a servicios.')
];
const u20=[
vocab(20,1,'agricultura familiar','agricultura familiar','A agricultura familiar abastece mercados locais e mantém atividades no campo.','La agricultura familiar abastece los mercados locales y mantiene actividades en el campo.'),
vocab(20,2,'segurança alimentar','seguridad alimentaria','A segurança alimentar depende do acesso regular a alimentos adequados.','La seguridad alimentaria depende del acceso regular a alimentos adecuados.'),
vocab(20,3,'soberania alimentar','soberanía alimentaria','A soberania alimentar valoriza as decisões das comunidades sobre seus sistemas de produção.','La soberanía alimentaria valora las decisiones de las comunidades sobre sus sistemas de producción.'),
vocab(20,4,'produção agrícola','producción agrícola','A produção agrícola varia de acordo com o clima e as condições do solo.','La producción agrícola varía según el clima y las condiciones del suelo.'),
vocab(20,5,'agricultura orgânica','agricultura orgánica','A agricultura orgânica utiliza práticas que evitam determinados insumos sintéticos.','La agricultura orgánica utiliza prácticas que evitan determinados insumos sintéticos.'),
vocab(20,6,'cooperativa rural','cooperativa rural','Uma cooperativa rural permite que produtores compartilhem recursos e decisões.','Una cooperativa rural permite que los productores compartan recursos y decisiones.'),
vocab(20,7,'orientação agronômica','orientación agronómica','A orientação agronômica ajuda produtores a avaliar métodos de cultivo e planejamento.','La orientación agronómica ayuda a los productores a evaluar métodos de cultivo y planificación.'),
vocab(20,8,'cadeia produtiva','cadena productiva','A cadeia produtiva reúne etapas que vão do cultivo à distribuição.','La cadena productiva reúne etapas que van del cultivo a la distribución.'),
vocab(20,9,'sazonalidade','estacionalidad','A sazonalidade influencia a oferta e o preço de determinados alimentos.','La estacionalidad influye en la oferta y el precio de determinados alimentos.'),
vocab(20,10,'abastecimento local','abastecimiento local','O abastecimento local pode reduzir distâncias entre produtores e consumidores.','El abastecimiento local puede reducir las distancias entre productores y consumidores.')
];
const u21=[
vocab(21,1,'turismo responsável','turismo responsable','O turismo responsável respeita as comunidades e os ambientes visitados.','El turismo responsable respeta a las comunidades y los entornos visitados.'),
vocab(21,2,'turismo comunitário','turismo comunitario','O turismo comunitário envolve moradores na organização das experiências oferecidas.','El turismo comunitario involucra a los residentes en la organización de las experiencias ofrecidas.'),
vocab(21,3,'capacidade de carga','capacidad de carga','A capacidade de carga indica quantas pessoas um local pode receber sem danos excessivos.','La capacidad de carga indica cuántas personas puede recibir un lugar sin daños excesivos.'),
vocab(21,4,'roteiro turístico','itinerario turístico','Um roteiro turístico organiza visitas, deslocamentos e atividades.','Un itinerario turístico organiza visitas, desplazamientos y actividades.'),
vocab(21,5,'hospedagem familiar','alojamiento familiar','A hospedagem familiar pode aproximar visitantes dos costumes locais.','El alojamiento familiar puede acercar a los visitantes a las costumbres locales.'),
vocab(21,6,'guia credenciado','guía acreditado','O guia credenciado oferece informações e acompanha grupos com preparo profissional.','El guía acreditado ofrece información y acompaña a grupos con preparación profesional.'),
vocab(21,7,'impacto turístico','impacto turístico','O impacto turístico deve ser avaliado antes da expansão de uma atividade.','El impacto turístico debe evaluarse antes de ampliar una actividad.'),
vocab(21,8,'baixa temporada','temporada baja','Na baixa temporada, alguns destinos recebem menos visitantes.','En temporada baja, algunos destinos reciben menos visitantes.'),
vocab(21,9,'economia local','economía local','A economia local pode se beneficiar quando os visitantes contratam serviços da região.','La economía local puede beneficiarse cuando los visitantes contratan servicios de la región.'),
vocab(21,10,'visitação sustentável','visita sostenible','A visitação sustentável combina conservação, orientação e respeito às regras do local.','La visita sostenible combina conservación, orientación y respeto por las normas del lugar.')
];
const unit19=makeUnit(19,'Envejecimiento y cambios demográficos','Analiza los cambios en la estructura de la población y sus consecuencias para los servicios, las familias y la participación social.','A demografia descreve transformações ao longo do tempo. Comparações, proporções e estruturas causais permitem interpretar indicadores e discutir respostas sociais sem generalizações sobre grupos etários.','Indicadores e pessoas','Taxa de natalidade e taxa de mortalidade são indicadores distintos; expectativa de vida é uma estimativa populacional, não uma previsão individual. População idosa não é um grupo homogêneo. ',u19,[
['Lección 1: Una población que cambia','Describe el envejecimiento poblacional y la expectativa de vida.','O envelhecimento populacional altera a composição da sociedade; a expectativa de vida resume tendências de uma população. Como as condições de vida mudam, esses indicadores também podem variar.',[0,1],['ptbr_a2_u16_v02']],
['Lección 2: Leer las tendencias','Explica la transición demográfica y dos indicadores básicos.','A transição demográfica descreve mudanças na estrutura etária; a taxa de natalidade e a taxa de mortalidade ajudam a acompanhar essas mudanças. Embora estejam relacionadas, cada taxa mede um fenômeno diferente.',[2,3],['ptbr_a2_u17_v03']],
['Lección 3: Indicadores y longevidad','Relaciona la mortalidad y la longevidad con las condiciones de vida.','A taxa de mortalidade acompanha mudanças nas condições de vida; a longevidade depende de fatores sociais, ambientais e de saúde. Por isso, a análise demográfica considera vários indicadores em conjunto.',[4,5],['ptbr_a2_u18_v04']],
['Lección 4: Apoyo entre generaciones','Describe formas de cuidado intergeneracional.','A população idosa reúne pessoas com trajetórias diversas; o cuidado intergeracional promove a troca entre diferentes idades. Quando há apoio adequado, as pessoas podem participar de acordo com suas próprias escolhas.',[6,7],['ptbr_a2_u22_v03']],
['Lección 5: Derechos y dignidad','Explica qué significa envejecer con dignidad.','A autonomia funcional contribui para decisões e atividades cotidianas; envelhecer com dignidade exige respeito e acesso a serviços. Uma sociedade inclusiva reconhece direitos em todas as etapas da vida.',[8,9],['ptbr_a2_u24_v06']]
]);
const unit20=makeUnit(20,'Agricultura familiar y seguridad alimentaria','Examina la producción de alimentos, las organizaciones rurales y las condiciones que influyen en el abastecimiento de las comunidades.','A produção de alimentos envolve agentes e etapas diferentes. Conectores de causa, finalidade e condição ajudam a explicar como clima, organização e acesso a recursos afetam os resultados.', 'Produção e acesso','Produção agrícola não significa, por si só, segurança alimentar. Soberania alimentar trata das decisões sobre os sistemas alimentares; abastecimento local descreve a disponibilidade de produtos na região.',u20,[
['Lección 1: Producción cercana','Describe la función de la agricultura familiar.','A agricultura familiar participa do abastecimento de muitos mercados; a produção agrícola depende do clima, do solo e do planejamento. Quando os produtores têm condições adequadas, podem organizar melhor o trabalho.',[0,3],['ptbr_a2_u19_v02']],
['Lección 2: Acceso y decisiones','Distingue seguridad alimentaria de soberanía alimentaria.','A segurança alimentar depende do acesso regular a alimentos adequados; a soberania alimentar valoriza as decisões das comunidades. Embora os conceitos se relacionem, eles destacam dimensões diferentes do sistema alimentar.',[1,2],['ptbr_a2_u20_v03']],
['Lección 3: Prácticas de cultivo','Explica algunas características de la agricultura orgánica.','A agricultura orgânica combina agricultura, já estudada em A2 U23, com o adjetivo orgânico, também apresentado nessa unidade. Aqui a expressão é retomada em um contexto de práticas de cultivo; a orientação agronômica pode apoiar escolhas e melhorar o planejamento. Para que a produção seja adequada, é necessário considerar as condições de cada região.',[4,6],['ptbr_a2_u21_v04','ptbr_a2_u23_v01','ptbr_a2_u23_v09']],
['Lección 4: Cooperación rural','Describe cómo funciona una cooperativa rural.','Uma cooperativa rural permite compartilhar recursos e decisões; a cadeia produtiva conecta etapas do cultivo à distribuição. Quando os participantes cooperam, podem negociar e planejar em conjunto.',[5,7],['ptbr_a2_u22_v05']],
['Lección 5: Productos disponibles','Relaciona estacionalidad con abastecimiento local.','A sazonalidade influencia a oferta de alimentos; o abastecimento local pode aproximar produtores e consumidores. Como a disponibilidade muda durante o ano, o planejamento precisa considerar cada período.',[8,9],['ptbr_a2_u24_v06']]
]);
const unit21=makeUnit(21,'Turismo responsable y economías locales','Analiza las experiencias turísticas, la participación comunitaria y las medidas para equilibrar actividad económica y conservación.','O turismo envolve visitantes, prestadores de serviços e comunidades anfitriãs. Estruturas de finalidade, condição e consequência permitem avaliar propostas e seus efeitos sobre os lugares.', 'Visitar com responsabilidade','Turismo comunitário envolve a participação dos moradores; capacidade de carga considera limites do local. Um roteiro turístico bem organizado não substitui o respeito às regras ambientais e comunitárias.',u21,[
['Lección 1: Viajar con cuidado','Explica los principios del turismo responsable.','O turismo responsável respeita os ambientes visitados; o turismo comunitário inclui moradores na organização das atividades. Para que a experiência seja positiva, visitantes e anfitriões precisam conhecer os acordos locais.',[0,1],['ptbr_a2_u25_v02']],
['Lección 2: Límites del destino','Describe cómo se utiliza la capacidad de carga.','A capacidade de carga ajuda a avaliar quantas pessoas um local pode receber; o impacto turístico deve ser acompanhado antes de ampliar as visitas. Se os limites forem ignorados, o ambiente e a comunidade podem sofrer consequências.',[2,6],['ptbr_a2_u26_v03']],
['Lección 3: Organizar la visita','Explica la función de un itinerario turístico.','Um roteiro turístico organiza deslocamentos e atividades; o guia credenciado oferece informações e acompanha os grupos. Embora o roteiro ajude no planejamento, ele deve permitir ajustes conforme as condições do lugar.',[3,5],['ptbr_a2_u27_v04']],
['Lección 4: Hospedaje y comunidad','Relaciona el alojamiento familiar con las costumbres locales.','A hospedagem familiar pode aproximar visitantes dos costumes locais; a economia local se fortalece quando os serviços da região são valorizados. Dessa forma, parte dos benefícios pode permanecer na comunidade.',[4,8],['ptbr_a2_u28_v05']],
['Lección 5: Temporadas y conservación','Analiza la temporada baja y la visita sostenible.','A baixa temporada pode distribuir as visitas ao longo do ano; a visitação sustentável combina conservação e orientação. Quando há planejamento, os destinos podem receber pessoas sem ultrapassar os limites estabelecidos.',[7,9],['ptbr_a2_u30_v06']]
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
const PTBR_B1_BLOCK_UNITS=[unit19,unit20,unit21];
PTBR_B1_BLOCK_UNITS.forEach(unit => completePortugueseLessonExercises(unit, 'B1'));
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR']=root.GUARDI_CURRICULUM_BLOCKS['pt-BR']||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B1=root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B1||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B1['19-21']={units:[unit19,unit20,unit21]};
})(typeof window!=='undefined'?window:globalThis);
