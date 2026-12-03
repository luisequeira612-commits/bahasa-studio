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
const u28=[
vocab(28,1,'notícia manipulada','noticia manipulada','Uma notícia manipulada pode apresentar dados fora de contexto para influenciar a opinião pública.','Una noticia manipulada puede presentar datos fuera de contexto para influir en la opinión pública.'),
vocab(28,2,'checagem de fatos','verificación de datos','A checagem de fatos compara uma afirmação com evidências e fontes confiáveis.','La verificación de datos compara una afirmación con pruebas y fuentes fiables.'),
vocab(28,3,'fonte independente','fuente independiente','Uma fonte independente pode oferecer uma análise que não depende dos interesses da organização citada.','Una fuente independiente puede ofrecer un análisis que no depende de los intereses de la organización citada.'),
vocab(28,4,'viés de confirmação','sesgo de confirmación','O viés de confirmação leva algumas pessoas a procurar apenas informações que reforçam suas opiniões.','El sesgo de confirmación lleva a algunas personas a buscar solo información que refuerza sus opiniones.'),
vocab(28,5,'manipulação de imagens','manipulación de imágenes','A manipulação de imagens pode alterar o sentido de uma fotografia.','La manipulación de imágenes puede alterar el sentido de una fotografía.'),
vocab(28,6,'contexto editorial','contexto editorial','O contexto editorial ajuda a compreender por que uma reportagem foi publicada.','El contexto editorial ayuda a comprender por qué se publicó un reportaje.'),
vocab(28,7,'conteúdo patrocinado','contenido patrocinado','O conteúdo patrocinado deve ser identificado para que o público reconheça a publicidade.','El contenido patrocinado debe identificarse para que el público reconozca la publicidad.'),
vocab(28,8,'discurso de ódio','discurso de odio','O discurso de ódio ataca pessoas por características ou pertencimentos atribuídos a elas.','El discurso de odio ataca a personas por características o pertenencias que se les atribuyen.'),
vocab(28,9,'moderação de conteúdo','moderación de contenido','A moderação de conteúdo aplica regras para lidar com publicações prejudiciais.','La moderación de contenido aplica reglas para tratar publicaciones perjudiciales.'),
vocab(28,10,'competência informacional','competencia informacional','A competência informacional ajuda a localizar, avaliar e usar informações de maneira responsável.','La competencia informacional ayuda a localizar, evaluar y utilizar información de manera responsable.')
];
const u29=[
vocab(29,1,'mediação de conflitos','mediación de conflictos','A mediação de conflitos cria um espaço para que as partes apresentem suas necessidades.','La mediación de conflictos crea un espacio para que las partes expongan sus necesidades.'),
vocab(29,2,'negociação coletiva','negociación colectiva','A negociação coletiva permite que representantes discutam condições de trabalho.','La negociación colectiva permite que representantes discutan las condiciones laborales.'),
vocab(29,3,'conciliação','conciliación','A conciliação busca aproximar as partes para que construam uma solução possível.','La conciliación busca acercar a las partes para que construyan una solución posible.'),
vocab(29,4,'arbitragem','arbitraje','A arbitragem transfere a decisão de uma disputa a uma pessoa ou instituição escolhida pelas partes.','El arbitraje transfiere la decisión de una disputa a una persona o institución elegida por las partes.'),
vocab(29,5,'escuta ativa','escucha activa','A escuta ativa exige atenção ao que a outra pessoa diz e ao que deixa de dizer.','La escucha activa exige prestar atención a lo que la otra persona dice y a lo que no expresa.'),
vocab(29,6,'interesses divergentes','intereses divergentes','Os interesses divergentes precisam ser identificados antes de se formular uma proposta.','Los intereses divergentes deben identificarse antes de formular una propuesta.'),
vocab(29,7,'acordo vinculante','acuerdo vinculante','O acordo vinculante estabelece obrigações que as partes devem cumprir.','El acuerdo vinculante establece obligaciones que las partes deben cumplir.'),
vocab(29,8,'proposta conciliatória','propuesta conciliadora','A proposta conciliatória procura aproximar posições sem ignorar as necessidades de cada parte.','La propuesta conciliadora busca acercar posiciones sin ignorar las necesidades de cada parte.'),
vocab(29,9,'concessão mútua','concesión mutua','A concessão mútua pode abrir caminho para um entendimento equilibrado.','La concesión mutua puede abrir el camino hacia un entendimiento equilibrado.'),
vocab(29,10,'resolução consensual','resolución consensuada','A resolução consensual depende da participação e do compromisso de todos os envolvidos.','La resolución consensuada depende de la participación y el compromiso de todas las personas implicadas.')
];
const u30=[
vocab(30,1,'migração transfronteiriça','migración transfronteriza','A migração transfronteiriça pode ocorrer por motivos familiares, econômicos ou ambientais.','La migración transfronteriza puede ocurrir por motivos familiares, económicos o ambientales.'),
vocab(30,2,'fluxo migratório','flujo migratorio','O fluxo migratório muda conforme as condições sociais e políticas de cada região.','El flujo migratorio cambia según las condiciones sociales y políticas de cada región.'),
vocab(30,3,'pessoa refugiada','persona refugiada','A pessoa refugiada precisa de proteção quando não pode voltar ao seu país em segurança.','La persona refugiada necesita protección cuando no puede regresar a su país de forma segura.'),
vocab(30,4,'solicitante de refúgio','solicitante de asilo','O solicitante de refúgio aguarda uma decisão sobre seu pedido de proteção.','La persona solicitante de asilo espera una decisión sobre su petición de protección.'),
vocab(30,5,'deslocamento forçado','desplazamiento forzado','O deslocamento forçado pode acontecer quando conflitos ou desastres tornam uma região insegura.','El desplazamiento forzado puede ocurrir cuando conflictos o desastres vuelven insegura una región.'),
vocab(30,6,'reunificação familiar','reunificación familiar','A reunificação familiar permite que parentes separados voltem a viver juntos, conforme as regras aplicáveis.','La reunificación familiar permite que parientes separados vuelvan a vivir juntos, de acuerdo con las normas aplicables.'),
vocab(30,7,'regularização documental','regularización documental','A regularização documental facilita o acesso a procedimentos e serviços previstos em lei.','La regularización documental facilita el acceso a procedimientos y servicios previstos por la ley.'),
vocab(30,8,'acolhimento humanitário','acogida humanitaria','O acolhimento humanitário oferece orientação e apoio inicial a quem chega a uma nova comunidade.','La acogida humanitaria ofrece orientación y apoyo inicial a quienes llegan a una nueva comunidad.'),
vocab(30,9,'barreira linguística','barrera lingüística','A barreira linguística pode dificultar o acesso a informações importantes.','La barrera lingüística puede dificultar el acceso a información importante.'),
vocab(30,10,'xenofobia institucional','xenofobia institucional','A xenofobia institucional aparece quando regras ou práticas discriminam pessoas por sua origem nacional.','La xenofobia institucional aparece cuando normas o prácticas discriminan a personas por su origen nacional.')
];
const unit28=makeUnit(28,'Medios de comunicación y desinformación','Analiza cómo se producen, difunden y verifican los mensajes públicos, y distingue información, publicidad y contenido perjudicial.','A leitura crítica exige distinguir afirmações, evidências e intenções. Orações concessivas e estruturas de discurso relatado permitem apresentar versões diferentes sem tratá-las como fatos comprovados.','Informação e interpretação','Desinformação envolve conteúdo enganoso; viés de confirmação influencia a seleção de informações. A checagem de fatos exige evidências, enquanto o contexto editorial ajuda a interpretar a publicação.',u28,[
['Lección 1: Identificar información engañosa','Explica la desinformación y el papel de la verificación.','Uma notícia manipulada pode parecer convincente; por isso, a checagem de fatos compara afirmações com evidências. Embora uma mensagem seja muito compartilhada, sua popularidade não comprova que seja verdadeira.',[0,1],['ptbr_a2_u28_v02','ptbr_a2_u28_v09']],
['Lección 2: Evaluar las fuentes','Distingue fuentes primarias y sesgos de confirmación.','A fonte independente pode apresentar uma análise externa; o viés de confirmação leva o leitor a favorecer dados que apoiam suas crenças. Para avaliar uma conclusão, é necessário comparar perspectivas e consultar documentos originais.',[2,3],['ptbr_a2_u28_v08','ptbr_a2_u28_v10']],
['Lección 3: Leer imágenes y reportajes','Analiza la manipulación de imágenes y el contexto editorial.','A manipulação de imagens pode modificar uma evidência visual; o contexto editorial esclarece a escolha do tema e do enquadramento. Mesmo quando uma fotografia parece autêntica, sua origem e sua data precisam ser verificadas.',[4,5],['ptbr_a2_u28_v03','ptbr_a2_u28_v01']],
['Lección 4: Reconocer publicidad y agresiones','Identifica contenido patrocinado y discurso de odio.','O conteúdo patrocinado precisa ser sinalizado; já o discurso de ódio atinge pessoas ou grupos. Quando uma publicação mistura publicidade e informação, o público deve conseguir reconhecer a finalidade de cada mensagem.',[6,7],['ptbr_a2_u28_v02','ptbr_a2_u28_v10']],
['Lección 5: Participar con responsabilidad','Describe la moderación de contenido y la alfabetización mediática.','A moderação de conteúdo aplica critérios públicos às publicações; a competência informacional desenvolve a capacidade de localizar e avaliar mensagens. Ainda que as plataformas adotem regras diferentes, transparência e possibilidade de contestação são importantes.',[8,9],['ptbr_a2_u28_v04','ptbr_a2_u28_v07']]
]);
const unit29=makeUnit(29,'Mediación y negociación','Describe procedimientos para tratar desacuerdos, escuchar intereses distintos y construir acuerdos en espacios comunitarios y profesionales.','A resolução de conflitos envolve hipóteses, condições e consequências. O subjuntivo aparece em propostas e exigências; conectores concessivos ajudam a reconhecer posições diferentes antes de defender uma solução.','Mediação e decisão','Mediação e conciliação procuram facilitar o diálogo; arbitragem atribui a decisão a um terceiro. Um acordo vinculante cria obrigações, enquanto uma resolução consensual depende da aceitação das partes.',u29,[
['Lección 1: Abrir el diálogo','Explica la mediación de conflictos y la escucha activa.','A mediação de conflitos organiza o diálogo; a escuta ativa permite compreender necessidades e preocupações. Para que as partes se expressem, é importante que cada uma tenha tempo para apresentar sua perspectiva.',[0,4],['ptbr_a2_u30_v05','ptbr_a2_u30_v07']],
['Lección 2: Negociar condiciones','Describe la negociación colectiva y los intereses divergentes.','A negociação coletiva reúne representantes para discutir condições; os interesses divergentes precisam ser reconhecidos. Embora as propostas sejam diferentes, os participantes podem procurar objetivos em comum.',[1,5],['ptbr_a2_u30_v01','ptbr_a2_u30_v05']],
['Lección 3: Comparar procedimientos','Distingue conciliación y arbitraje.','A conciliação incentiva uma solução construída pelas partes; a arbitragem atribui a decisão a um terceiro. Caso não haja consenso, as pessoas podem recorrer ao procedimento previsto no acordo.',[2,3],['ptbr_a2_u30_v02','ptbr_a2_u30_v03']],
['Lección 4: Superar un bloqueo','Explica el impasse y la concesión mutua.','Quando as propostas não avançam, uma proposta conciliatória pode permitir uma nova rodada de diálogo. A concessão mútua é o ajuste recíproco de exigências entre as partes para aproximar suas posições. Se cada parte ajustar uma exigência, o espaço para negociação pode aumentar.',[7,8],['ptbr_a2_u30_v04','ptbr_a2_u30_v06']],
['Lección 5: Formalizar una solución','Describe acuerdos vinculantes y resoluciones consensuadas.','O acordo vinculante estabelece deveres; a resolução consensual registra uma solução aceita pelas partes. Para que o compromisso seja claro, as responsabilidades e os prazos devem ser definidos.',[6,9],['ptbr_a2_u30_v08','ptbr_a2_u30_v09']]
]);
const unit30=makeUnit(30,'Migración, refugio e integración','Analiza motivos de movilidad humana, necesidades de protección y obstáculos que pueden afectar la integración de personas migrantes y refugiadas.','A mobilidade humana pode ser descrita por causas, consequências e condições. Construções passivas e orações relativas permitem explicar procedimentos, enquanto conectores de finalidade apresentam medidas de acolhimento e proteção.','Migração e refúgio','Migração pode ter diferentes causas; refúgio envolve a necessidade de proteção internacional. Pessoa refugiada e solicitante de refúgio não são categorias equivalentes, pois se referem a etapas jurídicas distintas.',u30,[
['Lección 1: Comprender los movimientos','Describe la migración transfronteriza y los flujos migratorios.','A migração transfronteiriça atravessa limites nacionais; o fluxo migratório descreve movimentos de pessoas ao longo do tempo. Como os motivos variam, os dados precisam ser interpretados dentro de cada contexto.',[0,1],['ptbr_a2_u28_v05','ptbr_a2_u28_v06']],
['Lección 2: Distinguir necesidades de protección','Diferencia a una persona refugiada de quien solicita refugio.','A pessoa refugiada recebeu reconhecimento de proteção conforme os critérios aplicáveis; o solicitante de refúgio aguarda uma decisão. Embora as situações possam estar relacionadas, os termos não devem ser usados como sinônimos.',[2,3],['ptbr_a2_u28_v04','ptbr_a2_u28_v08']],
['Lección 3: Reconocer causas y vínculos','Explica el desplazamiento forzado y la reunificación familiar.','O deslocamento forçado pode resultar de conflitos ou desastres; a reunificação familiar busca restabelecer a convivência entre parentes. Quando as famílias são separadas, procedimentos específicos podem facilitar o reencontro.',[4,5],['ptbr_a2_u28_v01','ptbr_a2_u28_v07']],
['Lección 4: Acceder a derechos y servicios','Describe la regularización documental y la acogida humanitaria.','A regularização documental organiza a situação administrativa; o acolhimento humanitário oferece apoio inicial. Para que os direitos sejam exercidos, as orientações precisam ser acessíveis e compreensíveis.',[6,7],['ptbr_a2_u28_v02','ptbr_a2_u28_v09']],
['Lección 5: Reducir barreras y discriminación','Analiza las barreras lingüísticas y la xenofobia institucional.','A barreira linguística pode limitar o acesso à informação; a xenofobia institucional surge quando práticas discriminam pessoas por sua origem. Ainda que existam diferenças culturais, os serviços devem garantir tratamento igualitário.',[8,9],['ptbr_a2_u28_v03','ptbr_a2_u28_v10']]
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
const PTBR_B1_BLOCK_UNITS=[unit28,unit29,unit30];
PTBR_B1_BLOCK_UNITS.forEach(unit => completePortugueseLessonExercises(unit, 'B1'));
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR']=root.GUARDI_CURRICULUM_BLOCKS['pt-BR']||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B1=root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B1||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B1['28-30']={units:[unit28,unit29,unit30]};
})(typeof window!=='undefined'?window:globalThis);
