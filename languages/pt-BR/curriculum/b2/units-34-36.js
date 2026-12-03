(function(root){
'use strict';
const vocab=(unit,index,target,esp,ex,exEsp)=>({id:'ptbr_b2_u'+unit+'_v'+String(index).padStart(2,'0'),target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const exercise=(words,index)=>{
 const word=words[index],choices=[word.esp,words[(index+3)%10].esp,words[(index+6)%10].esp],answer=index%3;
 return {vocabId:word.id,type:'mc',prompt:'En «'+word.ex+'», ¿qué expresa «'+word.target+'»?',options:choices.slice(3-answer).concat(choices.slice(0,3-answer)),answer,explanation:'Interpreta el sentido de la expresión dentro de la situación y del registro.'};
};
const orderExercise=(word,index)=>{
 const correctOrder=word.ex.replace(/[.,!?;:]/g,'').trim().split(/\s+/).filter(Boolean);
 const offset=(index%(correctOrder.length-1))+1;
 let words=correctOrder.slice(offset).concat(correctOrder.slice(0,offset));
 if(words.join(' ')===correctOrder.join(' '))words=correctOrder.slice().reverse();
 return {vocabId:word.id,type:'order',prompt:'Reconstrua o exemplo que ilustra «'+word.target+'».',words,correctOrder,explanation:'Ordena as palavras para reconstruir o exemplo em português brasileiro.'};
};
const makeUnit=(number,title,desc,grammar,trapTitle,trapDetail,words,specs)=>({
 unitNumber:number,id:'ptbr_b2_u'+number,title:'Unidad '+number+': '+title,desc,grammar,
 trap:{title:trapTitle,detail:trapDetail},vocab:words,
 lessons:specs.map(spec=>({title:spec[0],objective:spec[1],grammar:spec[2],vocabIds:spec[3].map(i=>words[i].id),reviewVocabIds:spec[4],exercises:[exercise(words,spec[3][0]),exercise(words,spec[3][1])]})),
 exercises:words.map((word,i)=>orderExercise(word,i))
});
const review=['ptbr_a2_u22_v09','ptbr_a2_u22_v10'];
const u34=[
vocab(34,1,'atenção primária à saúde','atención primaria de salud','A atenção primária à saúde acompanha as necessidades da comunidade e coordena o acesso a outros serviços.','La atención primaria de salud acompaña las necesidades de la comunidad y coordina el acceso a otros servicios.'),
vocab(34,2,'rastreamento populacional','tamizaje poblacional','O rastreamento populacional identifica possíveis sinais de uma doença antes do aparecimento de sintomas.','El cribado poblacional identifica posibles señales de una enfermedad antes de que aparezcan síntomas.'),
vocab(34,3,'monitoramento de surtos','seguimiento de brotes','O monitoramento de surtos permite reconhecer mudanças na transmissão e orientar respostas rápidas.','El seguimiento de brotes permite reconocer cambios en la transmisión y orientar respuestas rápidas.'),
vocab(34,4,'imunização de rotina','inmunización sistemática','A imunização de rotina reduz o risco de circulação de doenças preveníveis.','La inmunización sistemática reduce el riesgo de circulación de enfermedades prevenibles.'),
vocab(34,5,'fila de espera','lista de espera','A fila de espera precisa considerar critérios transparentes e a gravidade de cada caso.','La lista de espera debe considerar criterios transparentes y la gravedad de cada caso.'),
vocab(34,6,'determinante social da saúde','determinante social de la salud','A renda é um determinante social da saúde que influencia as condições de vida.','Los ingresos son un determinante social de la salud que influye en las condiciones de vida.'),
vocab(34,7,'decisão compartilhada','decisión compartida','A decisão compartilhada considera evidências clínicas e preferências da pessoa atendida.','La decisión compartida considera evidencias clínicas y preferencias de la persona atendida.'),
vocab(34,8,'balanço entre riscos e benefícios','balance entre riesgos y beneficios','O balanço entre riscos e benefícios deve ser explicado antes de iniciar o tratamento.','El balance entre riesgos y beneficios debe explicarse antes de iniciar el tratamiento.'),
vocab(34,9,'linha de cuidado','ruta integral de atención','A linha de cuidado organiza etapas de prevenção, diagnóstico e acompanhamento.','La ruta integral de atención organiza etapas de prevención, diagnóstico y seguimiento.'),
vocab(34,10,'alocação de recursos','asignación de recursos','A alocação de recursos exige critérios públicos e avaliação das necessidades coletivas.','La asignación de recursos exige criterios públicos y una evaluación de las necesidades colectivas.')
];
const u35=[
vocab(35,1,'formação modular','formación modular','A formação modular permite organizar conteúdos em etapas compatíveis com a disponibilidade de cada estudante.','La formación modular permite organizar contenidos en etapas compatibles con la disponibilidad de cada estudiante.'),
vocab(35,2,'letramento informacional','alfabetización informacional','O letramento informacional ajuda a avaliar a origem e a confiabilidade de uma fonte.','La alfabetización informacional ayuda a evaluar el origen y la fiabilidad de una fuente.'),
vocab(35,3,'avaliação por competências','evaluación por competencias','A avaliação por competências considera a aplicação do conhecimento em situações concretas.','La evaluación por competencias considera la aplicación del conocimiento en situaciones concretas.'),
vocab(35,4,'desenho universal para a aprendizagem','diseño universal para el aprendizaje','O desenho universal para a aprendizagem prevê diferentes formas de acesso e participação.','El diseño universal para el aprendizaje prevé distintas formas de acceso y participación.'),
vocab(35,5,'defasagem de aprendizagem','brecha de aprendizaje','A defasagem de aprendizagem pode aumentar quando faltam apoio e acompanhamento.','La brecha de aprendizaje puede aumentar cuando faltan apoyo y seguimiento.'),
vocab(35,6,'reconhecimento de saberes prévios','reconocimiento de conocimientos previos','O reconhecimento de saberes prévios valoriza experiências adquiridas fora da sala de aula.','El reconocimiento de conocimientos previos valora experiencias adquiridas fuera del aula.'),
vocab(35,7,'trilha formativa','itinerario formativo','A trilha formativa reúne etapas coerentes com os objetivos de cada estudante.','El itinerario formativo reúne etapas coherentes con los objetivos de cada estudiante.'),
vocab(35,8,'abandono escolar','abandono escolar','O abandono escolar tem causas diversas e exige respostas articuladas.','El abandono escolar tiene causas diversas y exige respuestas coordinadas.'),
vocab(35,9,'tutoria entre pares','tutoría entre pares','A tutoria entre pares cria oportunidades de explicar conceitos e trocar estratégias.','La tutoría entre pares crea oportunidades para explicar conceptos e intercambiar estrategias.'),
vocab(35,10,'transferência de aprendizagem','transferencia del aprendizaje','A transferência de aprendizagem ocorre quando uma estratégia é aplicada em outro contexto.','La transferencia del aprendizaje ocurre cuando una estrategia se aplica en otro contexto.')
];
const u36=[
vocab(36,1,'endividamento das famílias','endeudamiento de los hogares','O endividamento das famílias aumenta quando as despesas superam a renda disponível por muito tempo.','El endeudamiento de los hogares aumenta cuando los gastos superan los ingresos disponibles durante mucho tiempo.'),
vocab(36,2,'custo efetivo total','costo efectivo total','O custo efetivo total reúne juros, tarifas e outros encargos de uma operação de crédito.','El costo total efectivo reúne intereses, tarifas y otros cargos de una operación de crédito.'),
vocab(36,3,'orçamento doméstico','presupuesto del hogar','O orçamento doméstico ajuda a comparar despesas fixas, gastos variáveis e metas de poupança.','El presupuesto del hogar ayuda a comparar gastos fijos, gastos variables y metas de ahorro.'),
vocab(36,4,'reserva de emergência','fondo de emergencia','Uma reserva de emergência reduz a necessidade de recorrer a crédito em situações inesperadas.','Un fondo de emergencia reduce la necesidad de recurrir al crédito ante situaciones imprevistas.'),
vocab(36,5,'diversificação de carteira','diversificación de cartera','A diversificação de carteira distribui investimentos entre ativos com riscos distintos.','La diversificación de cartera distribuye inversiones entre activos con riesgos distintos.'),
vocab(36,6,'liquidez financeira','liquidez financiera','A liquidez financeira indica a facilidade de transformar um ativo em dinheiro disponível.','La liquidez financiera indica la facilidad con que un activo puede convertirse en dinero disponible.'),
vocab(36,7,'poder de compra','poder adquisitivo','A inflação persistente reduz o poder de compra quando a renda não acompanha os preços.','La inflación persistente reduce el poder adquisitivo cuando los ingresos no acompañan los precios.'),
vocab(36,8,'crédito rotativo','crédito rotativo','O crédito rotativo pode gerar encargos elevados quando o saldo não é quitado integralmente.','El crédito revolvente puede generar cargos elevados cuando el saldo no se paga por completo.'),
vocab(36,9,'taxa de comprometimento da renda','porcentaje de ingresos comprometidos','A taxa de comprometimento da renda mostra quanto do orçamento já está destinado a dívidas.','El porcentaje de ingresos comprometidos muestra qué parte del presupuesto ya está destinada a deudas.'),
vocab(36,10,'risco de inadimplência','riesgo de impago','A instituição estima o risco de inadimplência antes de conceder o financiamento.','La institución estima el riesgo de impago antes de conceder la financiación.')
];
const unit34=makeUnit(34,'Salud y políticas públicas','Analiza decisiones colectivas de salud, prevención, acceso a servicios y distribución de recursos sin confundir indicadores con diagnósticos individuales.','A atenção primária à saúde coordena o acesso; o rastreamento populacional y el monitoramento de surtos apoyan la prevención, mientras la imunização de rotina reduce riesgos. La fila de espera puede reflejar barreras vinculadas a un determinante social da saúde. La decisão compartilhada considera el balanço entre riscos e benefícios; una linha de cuidado organiza la atención y la alocação de recursos requiere criterios transparentes.','Confundir una medida poblacional con una recomendación individual','Distingue prevención, diagnóstico y tratamiento. Explica límites de los datos, incertidumbres y criterios de priorización sin presentar una correlación como causa demostrada.',u34,[
['Prevención y atención primaria','Explicar cómo se organiza la atención preventiva.','A atenção primária à saúde coordena el primer contacto y el seguimiento; o rastreamento populacional busca señales en grupos definidos y no sustituye una evaluación clínica individual.',[0,1],review],
['Vigilancia y prevención','Relacionar el seguimiento de brotes con la inmunización.','O monitoramento de surtos observa cambios en la transmisión; a imunização de rotina reduce la circulación de enfermedades prevenibles y requiere cobertura sostenida.',[2,3],review],
['Acceso y desigualdad','Analizar listas de espera y determinantes sociales.','A fila de espera debe considerar urgencia y criterios transparentes; um determinante social da saúde influye en la exposición a riesgos y en la posibilidad de acceder a servicios.',[4,5],review],
['Decisiones informadas','Explicar decisiones clínicas compartidas y sus límites.','A decisão compartilhada combina evidencias clínicas y preferencias; o balanço entre riscos e benefícios debe comunicarse con claridad y sin prometer resultados.',[6,7],review],
['Coordinación y recursos','Evaluar rutas de atención y asignación presupuestaria.','A linha de cuidado conecta prevención, diagnóstico y seguimiento; a alocação de recursos exige justificar prioridades y considerar necesidades colectivas.',[8,9],review]
]);
const unit35=makeUnit(35,'Educación y aprendizaje permanente','Evalúa oportunidades de aprendizaje, inclusión, reconocimiento de experiencias y calidad de la formación a lo largo de la vida.','A formação modular organiza contenidos en etapas y el letramento informacional permite valorar fuentes. La avaliação por competências observa desempeños; el desenho universal para a aprendizagem amplía formas de participación. La defasagem de aprendizagem puede abordarse mediante reconhecimento de saberes prévios y uma trilha formativa adecuada. La prevención del abandono escolar, la tutoria entre pares y la transferência de aprendizagem requieren seguimiento y contextos de aplicación.','Confundir acceso a contenidos con aprendizaje efectivo','Distingue exposición, práctica, evaluación y transferencia. Evita atribuir el abandono a una sola causa y considera las condiciones institucionales y personales.',u35,[
['Aprendizaje a lo largo de la vida','Describir la actualización profesional y la evaluación de fuentes.','A formação modular permite organizar el estudio en etapas compatibles con la disponibilidad de cada estudiante; o letramento informacional ayuda a comprobar autoría, contexto y fiabilidad de las fuentes.',[0,1],review],
['Competencias e inclusión','Comparar evaluación por competencias y diseño accesible.','A avaliação por competências observa cómo se aplica el conocimiento; o desenho universal para a aprendizagem ofrece distintas vías de acceso, participación y expresión.',[2,3],review],
['Brechas y experiencias previas','Explicar cómo se reconocen brechas y conocimientos previos.','A defasagem de aprendizagem describe diferencias respecto de objetivos esperados; o reconhecimento de saberes prévios incorpora experiencias adquiridas en otros contextos.',[4,5],review],
['Trayectorias y permanencia','Analizar itinerarios formativos y causas del abandono.','A trilha formativa organiza etapas y objetivos; o abandono escolar puede relacionarse con factores económicos, institucionales, familiares y de accesibilidad.',[6,7],review],
['Colaboración y transferencia','Explicar el aprendizaje entre pares y su aplicación.','A tutoria entre pares permite verbalizar estrategias; a transferência de aprendizagem ocurre cuando lo aprendido se adapta a una situación nueva.',[8,9],review]
]);
const unit36=makeUnit(36,'Consumo, finanzas y decisiones','Compara decisiones económicas del hogar y productos financieros mediante costos, liquidez, capacidad de pago y evaluación de riesgos.','O orçamento doméstico ayuda a observar el endividamento das famílias. El custo efetivo total permite comparar créditos; a reserva de emergência y la liquidez financeira afectan la capacidad de responder a imprevistos. La diversificação de carteira distribuye riesgos, mientras el poder de compra depende de la evolución de precios e ingresos. El crédito rotativo puede elevar la taxa de comprometimento da renda y el risco de inadimplência.','Comparar productos solo por la cuota o la tasa anunciada','Considera el costo total, el plazo, las comisiones y la capacidad de pago. Diferencia liquidez de rentabilidad y evita tratar el riesgo como una certeza.',u36,[
['Presupuesto y endeudamiento','Explicar cómo un presupuesto permite evaluar el endeudamiento.','O orçamento doméstico permite comparar ingresos y gastos; o endividamento das famílias debe analizarse en relación con la renta disponible y las obligaciones acumuladas.',[2,0],review],
['Costo y crédito','Comparar el costo total de una operación de crédito.','O custo efetivo total incluye intereses, tarifas y cargos; o crédito rotativo puede resultar caro si el saldo no se paga íntegramente.',[1,7],review],
['Emergencias y liquidez','Evaluar la utilidad de un fondo de emergencia.','A reserva de emergência reduce la dependencia del crédito ante imprevistos; a liquidez financeira indica la rapidez con que un activo puede convertirse en dinero.',[3,5],review],
['Inversiones y riesgo','Explicar la diversificación y el riesgo de impago.','A diversificação de carteira distribuye recursos entre activos distintos; o risco de inadimplência estima la posibilidad de que una obligación no sea pagada.',[4,9],review],
['Ingresos y capacidad de pago','Relacionar poder adquisitivo y compromisos financieros.','O poder de compra cambia cuando los precios crecen más que los ingresos; a taxa de comprometimento da renda muestra qué parte del presupuesto ya está comprometida.',[6,8],review]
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
const PTBR_B2_BLOCK_UNITS=[unit34,unit35,unit36];
PTBR_B2_BLOCK_UNITS.forEach(unit => completePortugueseLessonExercises(unit, 'B2'));
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR']=root.GUARDI_CURRICULUM_BLOCKS['pt-BR']||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B2=root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B2||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B2['34-36']={units:[unit34,unit35,unit36]};
})(typeof window!=='undefined'?window:globalThis);
