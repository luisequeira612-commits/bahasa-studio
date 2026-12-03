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
const u25=[
vocab(25,1,'descarbonização','descarbonización','A descarbonização exige planejamento e investimento em fontes mais limpas.','La descarbonización exige planificación e inversión en fuentes más limpias.'),
vocab(25,2,'matriz de geração','matriz de generación','A matriz de geração brasileira reúne diferentes fontes de energia.','La matriz de geração brasileña reúne distintas fuentes de energía.'),
vocab(25,3,'geração distribuída','generación distribuida','A geração distribuída pode ser produzida pelo sol, pelo vento e pela água.','La generación distribuida puede producirse mediante el sol, el viento y el agua.'),
vocab(25,4,'intensidade energética','intensidad energética','A intensidade energética reduz o consumo sem comprometer o funcionamento dos equipamentos.','La intensidad energética reduce el consumo sin comprometer el funcionamiento de los equipos.'),
vocab(25,5,'emissão de carbono','emisión de carbono','A emissão de carbono pode diminuir com mudanças no transporte e na produção.','La emisión de carbono puede disminuir con cambios en el transporte y la producción.'),
vocab(25,6,'pegada de carbono','huella de carbono','A pegada de carbono estima os gases associados a uma atividade ou produto.','La huella de carbono estima los gases asociados a una actividad o producto.'),
vocab(25,7,'mitigação climática','mitigación climática','A mitigação climática reúne medidas para limitar as causas do aquecimento global.','La mitigación climática reúne medidas para limitar las causas del calentamiento global.'),
vocab(25,8,'resiliência climática','resiliencia climática','A resiliência climática prepara comunidades para os impactos que já ocorrem.','La resiliencia climática prepara a las comunidades para los impactos que ya ocurren.'),
vocab(25,9,'reflorestamento','reforestación','O reflorestamento recupera áreas degradadas e favorece a biodiversidade.','La reforestación recupera áreas degradadas y favorece la biodiversidad.'),
vocab(25,10,'reaproveitamento pós-consumo','logística inversa','A logística reversa incentiva o reaproveitamento de materiais e a redução de resíduos.','La logística inversa fomenta la reutilización de materiales y la reducción de residuos.')
];
const u26=[
vocab(26,1,'atenção ambulatorial','atención ambulatoria','A atenção ambulatorial acompanha a saúde das pessoas perto de onde vivem.','La atención ambulatoria acompaña la salud de las personas cerca de donde viven.'),
vocab(26,2,'vacinação em massa','vacunación masiva','A vacinação em massa pode reduzir a circulação de uma doença.','La vacunación masiva puede reducir la circulación de una enfermedad.'),
vocab(26,3,'vigilância epidemiológica','vigilancia epidemiológica','A vigilância epidemiológica acompanha a ocorrência de doenças na população.','La vigilancia epidemiológica sigue la aparición de enfermedades en la población.'),
vocab(26,4,'tratamento de efluentes','tratamiento de efluentes','O tratamento de efluentes inclui abastecimento de água e coleta de esgoto.','El tratamiento de efluentes incluye el suministro de agua y la recogida de aguas residuales.'),
vocab(26,5,'saúde preventiva','salud preventiva','A saúde preventiva valoriza hábitos e medidas que evitam doenças.','La salud preventiva valora hábitos y medidas que evitan enfermedades.'),
vocab(26,6,'campanha de conscientização','campaña de concienciación','A campanha de conscientização divulga informações sobre prevenção.','La campaña de concienciación difunde información sobre prevención.'),
vocab(26,7,'agente comunitário de saúde','agente comunitario de salud','O agente comunitário de saúde orienta famílias e aproxima a comunidade dos serviços.','El agente comunitario de salud orienta a las familias y acerca la comunidad a los servicios.'),
vocab(26,8,'unidade básica de saúde','centro básico de salud','A unidade básica de saúde oferece atendimento inicial e acompanhamento.','El centro básico de salud ofrece atención inicial y seguimiento.'),
vocab(26,9,'surto localizado','brote localizado','Um surto localizado exige investigação e medidas adequadas à região.','Un brote localizado exige investigación y medidas adecuadas a la región.'),
vocab(26,10,'cobertura vacinal','cobertura de vacunación','A cobertura vacinal indica a proporção da população que recebeu uma vacina.','La cobertura de vacunación indica la proporción de la población que recibió una vacuna.')
];
const u27=[
vocab(27,1,'transporte intermodal','transporte intermodal','A transporte intermodal depende de opções seguras e acessíveis de deslocamento.','La transporte intermodal depende de opciones seguras y accesibles de desplazamiento.'),
vocab(27,2,'transporte coletivo','transporte público colectivo','O transporte coletivo atende muitas pessoas em uma mesma viagem.','El transporte público colectivo atiende a muchas personas en un mismo viaje.'),
vocab(27,3,'faixa exclusiva','carril exclusivo','A faixa exclusiva permite que ônibus circulem com menos interferência.','El carril exclusivo permite que los autobuses circulen con menos interferencias.'),
vocab(27,4,'ciclovia','ciclovía','A ciclovia oferece um espaço destinado à circulação de bicicletas.','La ciclovía ofrece un espacio destinado a la circulación de bicicletas.'),
vocab(27,5,'integração tarifária','integración tarifaria','A integração tarifária permite combinar linhas sem pagar uma nova tarifa completa.','La integración tarifaria permite combinar líneas sin pagar una nueva tarifa completa.'),
vocab(27,6,'desenho universal','diseño universal','A desenho universal considera as necessidades de pessoas com mobilidade reduzida.','La diseño universal tiene en cuenta las necesidades de personas con movilidad reducida.'),
vocab(27,7,'congestionamento','congestión','O congestionamento aumenta o tempo de viagem nos horários de pico.','La congestión aumenta el tiempo de viaje en las horas punta.'),
vocab(27,8,'deslocamento diário','desplazamiento diario','O deslocamento diário pode ser mais longo para quem mora longe do trabalho.','El desplazamiento diario puede ser más largo para quien vive lejos del trabajo.'),
vocab(27,9,'ordenamento territorial municipal','zonificación urbana','O zoneamento urbano organiza o crescimento e os serviços da cidade.','La zonificación urbana organiza el crecimiento y los servicios de la ciudad.'),
vocab(27,10,'habitação popular','vivienda social','A habitação popular busca ampliar o acesso a moradias adequadas.','La vivienda social busca ampliar el acceso a hogares adecuados.')
];
const unit25=makeUnit(25,'Transición energética y sostenibilidad','Analiza cambios en la producción y el consumo de energía, así como medidas para reducir impactos ambientales y prepararse para el cambio climático.','A sustentabilidade envolve causas, consequências e respostas. Construções causais e finais ajudam a explicar por que uma medida é adotada e com que objetivo.','Mitigação e adaptação','Mitigação climática procura limitar as causas do aquecimento; resiliência climática reduz a vulnerabilidade aos impactos. A pegada de carbono estima emissões, enquanto a matriz de geração descreve as fontes utilizadas.',u25,[
['Lección 1: Cambios en el sistema energético','Explica la descarbonización y la composición de la matriz de geração.','A descarbonização modifica a forma de produzir e consumir energia. A matriz de geração mostra quais fontes participam desse processo; por isso, ela ajuda a comparar cenários e orientar investimentos.',[0,1],['ptbr_a2_u22_v08']],
['Lección 2: Fuentes y consumo','Describe el papel de la generación distribuida y la intensidad energética.','A geração distribuída pode vir do sol e do vento. A intensidade energética reduz desperdícios; para que o consumo diminua, equipamentos e edifícios precisam funcionar melhor.',[2,3],['ptbr_a2_u22_v07']],
['Lección 3: Medir impactos','Relaciona las emisiones de carbono con la huella de carbono.','A emissão de carbono representa gases liberados em atividades; a pegada de carbono estima esse impacto ao longo de um processo. Embora os indicadores sejam relacionados, eles não descrevem exatamente a mesma coisa.',[4,5],['ptbr_a2_u24_v08']],
['Lección 4: Responder al cambio climático','Distingue mitigación climática de resiliencia climática.','A mitigação climática atua sobre as causas; a resiliência climática prepara pessoas e serviços para os impactos. Como os efeitos já são sentidos, as duas estratégias precisam avançar juntas.',[6,7],['ptbr_a2_u23_v07']],
['Lección 5: Recuperar recursos naturales','Explica cómo el reforestamiento y la logística inversa reducen impactos.','O reflorestamento recupera áreas degradadas; o reaproveitamento pós-consumo prolonga o uso dos materiais e reduz o descarte. Empresas e comunidades precisam separar e encaminhar corretamente os resíduos.',[8,9],['ptbr_a2_u22_v03']]
]);
const unit26=makeUnit(26,'Salud pública y prevención comunitaria','Describe la organización de los servicios de salud, la prevención de enfermedades y la vigilancia de riesgos sanitarios en la comunidad.','A saúde pública depende de ações coletivas e acompanhamento contínuo. Orações relativas e conectores de finalidade ajudam a explicar serviços, campanhas e indicadores.', 'Prevenção e vigilância','Atenção primária é a porta de entrada do cuidado; vigilância epidemiológica acompanha padrões de doenças. Cobertura vacinal mede a proporção imunizada, não a eficácia individual de uma vacina.',u26,[
['Lección 1: Atención cercana','Explica la función de la atención ambulatoria y de los centros básicos de salud.','A atenção ambulatorial acompanha a população no território. A unidade básica de saúde oferece atendimento inicial, onde as equipes orientam as pessoas e acompanham suas necessidades.',[0,7],['ptbr_a2_u22_v09']],
['Lección 2: Proteger a la población','Describe la vacunación masiva y la cobertura de vacunación.','A vacinação em massa amplia a proteção coletiva; a cobertura vacinal mostra quantas pessoas receberam a vacina. Quando a cobertura aumenta, a circulação de algumas doenças pode diminuir.',[1,9],['ptbr_a2_u24_v10']],
['Lección 3: Observar los riesgos','Explica cómo funciona la vigilancia epidemiológica.','A vigilância epidemiológica acompanha casos e identifica mudanças no padrão de doenças. Um surto localizado é um aumento de casos restrito a uma área; para que a resposta seja adequada, os dados precisam ser registrados e analisados continuamente.',[2,8],['ptbr_a2_u23_v07']],
['Lección 4: Condiciones de salud','Relaciona el tratamiento de efluentes con la salud preventiva.','O tratamento de efluentes reduz a exposição a riscos ambientais; a saúde preventiva incentiva medidas antes do adoecimento. Embora dependam de setores diferentes, as duas ações melhoram as condições de vida.',[3,4],['ptbr_a2_u22_v05']],
['Lección 5: Información y trabajo comunitario','Describe campañas de concienciación y el trabajo de los agentes comunitarios.','A campanha de conscientização compartilha orientações; o agente comunitário de saúde conversa com as famílias e aproxima os serviços da população. Assim, a informação pode chegar a quem mais precisa.',[5,6],['ptbr_a2_u22_v08']]
]);
const unit27=makeUnit(27,'Movilidad urbana y vivienda','Analiza los desplazamientos cotidianos, la planificación de las ciudades y las políticas de transporte y vivienda desde una perspectiva de accesibilidad.','A organização das cidades envolve comparação, condição e consequência. Conectores argumentativos permitem avaliar alternativas e defender propostas de mobilidade e moradia.', 'Mobilidade e acessibilidade','Mobilidade urbana abrange diferentes formas de deslocamento; transporte coletivo é uma dessas opções. Acessibilidade urbana considera se os espaços e serviços podem ser utilizados por pessoas com necessidades distintas.',u27,[
['Lección 1: Desplazarse por la ciudad','Explica la transporte intermodal y el papel del transporte colectivo.','A transporte intermodal depende de várias opções de deslocamento. O transporte coletivo pode atender muitas pessoas ao mesmo tempo, desde que a rede seja confiável e conecte os bairros.',[0,1],['ptbr_a2_u22_v03']],
['Lección 2: Espacio para distintos medios','Describe carriles exclusivos y ciclovías.','A faixa exclusiva organiza a circulação dos ônibus; a ciclovia oferece espaço para bicicletas. Quando cada modo tem infraestrutura adequada, os conflitos no trânsito podem diminuir.',[2,3],['ptbr_a2_u22_v05']],
['Lección 3: Costos y acceso','Explica la integración tarifaria y la diseño universal.','A integração tarifária facilita a conexão entre linhas; a desenho universal considera as necessidades dos passageiros. Para que o transporte seja inclusivo, preço e infraestrutura precisam ser avaliados.',[4,5],['ptbr_a2_u22_v07']],
['Lección 4: Tiempo y distancias','Relaciona la congestión con los desplazamientos diarios.','O congestionamento aumenta o tempo de viagem; o deslocamento diário pode ser cansativo quando as distâncias são longas. Embora novas vias possam aliviar alguns trechos, outras medidas também são necessárias.',[6,7],['ptbr_a2_u24_v08']],
['Lección 5: Planificar barrios y vivienda','Explica la relación entre zonificación urbana y vivienda social.','O ordenamento territorial municipal organiza serviços e infraestrutura; a habitação popular amplia as possibilidades de moradia adequada. Quando moradia e transporte são planejados em conjunto, a cidade pode reduzir desigualdades.',[8,9],['ptbr_a2_u22_v09']]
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
const PTBR_B1_BLOCK_UNITS=[unit25,unit26,unit27];
PTBR_B1_BLOCK_UNITS.forEach(unit => completePortugueseLessonExercises(unit, 'B1'));
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR']=root.GUARDI_CURRICULUM_BLOCKS['pt-BR']||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B1=root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B1||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B1['25-27']={units:[unit25,unit26,unit27]};
})(typeof window!=='undefined'?window:globalThis);
