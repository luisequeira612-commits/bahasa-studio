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
const u16=[
vocab(16,1,'atenção primária','atención primaria','A atenção primária acompanha as necessidades de saúde mais frequentes da comunidade.','La atención primaria acompaña las necesidades de salud más frecuentes de la comunidad.'),
vocab(16,2,'prevenção de doenças','prevención de enfermedades','A prevenção de doenças depende de informação, acompanhamento e hábitos saudáveis.','La prevención de enfermedades depende de información, seguimiento y hábitos saludables.'),
vocab(16,3,'campanha de vacinação','campaña de vacunación','A campanha de vacinação foi organizada para ampliar a proteção da população.','La campaña de vacunación se organizó para ampliar la protección de la población.'),
vocab(16,4,'vigilância sanitária','vigilancia sanitaria','A vigilância sanitária fiscaliza condições que podem afetar a saúde pública.','La vigilancia sanitaria supervisa condiciones que pueden afectar a la salud pública.'),
vocab(16,5,'saneamento básico','saneamiento básico','O saneamento básico reduz riscos associados à água contaminada e à falta de coleta de esgoto.','El saneamiento básico reduce los riesgos asociados al agua contaminada y a la falta de alcantarillado.'),
vocab(16,6,'saúde mental','salud mental','A saúde mental também precisa de atenção nos serviços comunitários.','La salud mental también necesita atención en los servicios comunitarios.'),
vocab(16,7,'atendimento humanizado','atención humanizada','O atendimento humanizado considera as necessidades e a experiência de cada pessoa.','La atención humanizada considera las necesidades y la experiencia de cada persona.'),
vocab(16,8,'diagnóstico precoce','diagnóstico temprano','O diagnóstico precoce pode facilitar o tratamento de algumas condições.','El diagnóstico temprano puede facilitar el tratamiento de algunas afecciones.'),
vocab(16,9,'rede de apoio','red de apoyo','Uma rede de apoio pode ajudar famílias durante períodos difíceis.','Una red de apoyo puede ayudar a las familias durante períodos difíciles.'),
vocab(16,10,'qualidade de vida','calidad de vida','O acesso a serviços e espaços seguros contribui para a qualidade de vida.','El acceso a servicios y espacios seguros contribuye a la calidad de vida.')
];
const u17=[
vocab(17,1,'economia circular','economía circular','A economia circular procura manter materiais em uso por mais tempo.','La economía circular procura mantener los materiales en uso durante más tiempo.'),
vocab(17,2,'triagem de recicláveis','clasificación de materiales reciclables','A triagem de recicláveis organiza os materiais antes do reaproveitamento.','La clasificación de materiales reciclables organiza los residuos antes de su reutilización.'),
vocab(17,3,'logística reversa','logística inversa','A logística reversa permite devolver produtos e embalagens aos fabricantes.','La logística inversa permite devolver productos y envases a los fabricantes.'),
vocab(17,4,'desperdício alimentar','desperdicio alimentario','O desperdício alimentar pode ser reduzido com planejamento das compras.','El desperdicio alimentario puede reducirse planificando las compras.'),
vocab(17,5,'consumo consciente','consumo responsable','O consumo consciente considera a origem e a durabilidade dos produtos.','El consumo responsable tiene en cuenta el origen y la durabilidad de los productos.'),
vocab(17,6,'eficiência energética','eficiencia energética','A eficiência energética reduz o consumo sem comprometer o serviço.','La eficiencia energética reduce el consumo sin comprometer el servicio.'),
vocab(17,7,'fontes de energia limpa','fuentes de energía limpia','As fontes de energia limpa podem diminuir a dependência de combustíveis fósseis.','Las fuentes de energía limpia pueden disminuir la dependencia de combustibles fósiles.'),
vocab(17,8,'pegada ecológica','huella ecológica','A pegada ecológica estima a pressão do consumo sobre os recursos naturais.','La huella ecológica estima la presión del consumo sobre los recursos naturales.'),
vocab(17,9,'biodiversidade urbana','biodiversidad urbana','A biodiversidade urbana inclui espécies que vivem em parques e jardins.','La biodiversidad urbana incluye especies que viven en parques y jardines.'),
vocab(17,10,'compensação ambiental','compensación ambiental','A compensação ambiental procura reparar impactos que não puderam ser evitados.','La compensación ambiental procura reparar impactos que no pudieron evitarse.')
];
const u18=[
vocab(18,1,'mobilidade urbana','movilidad urbana','A mobilidade urbana depende da integração entre diferentes meios de transporte.','La movilidad urbana depende de la integración entre distintos medios de transporte.'),
vocab(18,2,'planejamento urbano','planificación urbana','O planejamento urbano orienta o crescimento e a organização das cidades.','La planificación urbana orienta el crecimiento y la organización de las ciudades.'),
vocab(18,3,'habitação social','vivienda social','A habitação social busca ampliar o acesso a moradias adequadas.','La vivienda social busca ampliar el acceso a viviendas adecuadas.'),
vocab(18,4,'déficit habitacional','déficit habitacional','O déficit habitacional revela a diferença entre a necessidade e a oferta de moradias.','El déficit habitacional revela la diferencia entre la necesidad y la oferta de viviendas.'),
vocab(18,5,'regularização fundiária','regularización de la tenencia de tierras','A regularização fundiária pode garantir segurança jurídica aos moradores.','La regularización de la tenencia de tierras puede garantizar seguridad jurídica a los residentes.'),
vocab(18,6,'infraestrutura urbana','infraestructura urbana','A infraestrutura urbana inclui redes e equipamentos que atendem à população.','La infraestructura urbana incluye redes y equipamientos que atienden a la población.'),
vocab(18,7,'espaço público','espacio público','Um espaço público bem cuidado favorece encontros e atividades comunitárias.','Un espacio público bien cuidado favorece los encuentros y las actividades comunitarias.'),
vocab(18,8,'zoneamento urbano','zonificación urbana','O zoneamento urbano define usos permitidos para diferentes áreas da cidade.','La zonificación urbana define los usos permitidos para distintas zonas de la ciudad.'),
vocab(18,9,'adensamento populacional','densificación poblacional','O adensamento populacional exige serviços e transporte compatíveis com a demanda.','La densificación poblacional exige servicios y transporte adecuados a la demanda.'),
vocab(18,10,'acessibilidade urbana','accesibilidad urbana','A acessibilidade urbana permite que mais pessoas circulem com autonomia.','La accesibilidad urbana permite que más personas se desplacen con autonomía.')
];
const unit16=makeUnit(16,'Salud pública y prevención','Analiza los servicios de salud, la prevención de enfermedades y las condiciones que influyen en el bienestar colectivo.','A saúde pública combina prevenção, atendimento e políticas comunitárias. Orações condicionais e conectores de causa e consequência ajudam a explicar riscos, prioridades e medidas de proteção.','Prevenção e atendimento','Atenção primária é a porta de entrada de muitos serviços; vigilância sanitária fiscaliza riscos coletivos. Saúde mental integra a saúde, e atendimento humanizado considera a experiência da pessoa atendida.',u16,[
['Lección 1: Servicios cercanos','Describe el papel de la atención primaria y la prevención.','A atenção primária acompanha necessidades frequentes; a prevenção de doenças reduz riscos quando há informação e acompanhamento. Se a comunidade recebe orientação, pode adotar medidas antes que os problemas se agravem.',[0,1],['ptbr_a2_u16_v02']],
['Lección 2: Protección colectiva','Explica cómo las campañas y la vigilancia reducen riesgos.','A campanha de vacinação amplia a proteção; a vigilância sanitária fiscaliza condições que afetam a saúde. Embora as medidas tenham funções diferentes, ambas contribuem para a prevenção coletiva.',[2,3],['ptbr_a2_u14_v03']],
['Lección 3: Condiciones de salud','Relaciona el saneamiento con la prevención de problemas de salud.','O saneamento básico reduz riscos ligados à água e ao esgoto; a saúde mental também precisa de serviços acessíveis. Quando faltam condições adequadas, a comunidade pode enfrentar consequências duradouras.',[4,5],['ptbr_a2_u18_v04']],
['Lección 4: Atención a las personas','Describe formas de atención y la importancia de actuar a tiempo.','O atendimento humanizado considera cada pessoa; o diagnóstico precoce pode facilitar o tratamento. É importante que os serviços expliquem as opções com clareza e respeito.',[6,7],['ptbr_a2_u22_v03']],
['Lección 5: Bienestar y comunidad','Explica cómo las redes de apoyo influyen en la calidad de vida.','Uma rede de apoio reúne pessoas e serviços que oferecem ajuda; a qualidade de vida depende também de condições sociais e ambientais. Quanto maior a cooperação, mais recursos podem chegar a quem precisa.',[8,9],['ptbr_a2_u24_v06']]
]);
const unit17=makeUnit(17,'Consumo sostenible y economía circular','Examina hábitos de consumo, recuperación de materiales y medidas para reducir la presión sobre los recursos naturales.','A sustentabilidade envolve escolhas individuais e sistemas de produção. Conectores de finalidade, condição e concessão permitem apresentar propostas, avaliar impactos e comparar alternativas.', 'Reciclagem e redução','A triagem de recicláveis organiza materiais para reaproveitamento; a logística reversa organiza o retorno de produtos. Economia circular procura prolongar o uso dos recursos, enquanto compensação ambiental trata de impactos que não puderam ser evitados.',u17,[
['Lección 1: Recursos en circulación','Explica cómo la economía circular prolonga el uso de materiales.','A economia circular mantém materiais em uso por mais tempo; a triagem de recicláveis organiza os materiais antes do reaproveitamento. Para que os recursos sejam reaproveitados, a separação precisa ocorrer corretamente.',[0,1],['ptbr_a2_u28_v02']],
['Lección 2: Retorno y desperdicio','Describe la logística inversa y las medidas contra el desperdicio alimentario.','A logística reversa permite devolver produtos e embalagens; o desperdício alimentar diminui quando as compras são planejadas. Mesmo que a devolução exija organização, ela pode reduzir resíduos.',[2,3],['ptbr_a2_u29_v04']],
['Lección 3: Decisiones de consumo','Compara el consumo consciente con el uso eficiente de energía.','O consumo consciente considera origem e durabilidade; a eficiência energética reduz o gasto sem comprometer o serviço. Antes de comprar, vale comparar a necessidade e o impacto de cada opção.',[4,5],['ptbr_a2_u28_v06']],
['Lección 4: Fuentes y territorio','Analiza fuentes renovables y la huella ecológica.','As fontes de energia limpa podem reduzir o uso de combustíveis fósseis; a pegada ecológica estima a pressão sobre os recursos. Se a demanda crescer sem planejamento, os impactos também podem aumentar.',[6,7],['ptbr_a2_u30_v02']],
['Lección 5: Equilibrio ambiental','Explica la relación entre biodiversidad urbana y compensación ambiental.','A biodiversidade urbana reúne espécies presentes nas cidades; a compensação ambiental procura reparar impactos inevitáveis. Embora não substitua a prevenção, pode fazer parte de um plano de responsabilidade ambiental.',[8,9],['ptbr_a2_u24_v05']]
]);
const unit18=makeUnit(18,'Vivienda y desarrollo urbano','Analiza el crecimiento de las ciudades, el acceso a la vivienda y la planificación de espacios e infraestructuras.','O desenvolvimento urbano exige coordenação entre moradia, transporte e serviços. Orações relativas especificam áreas e necessidades; estruturas de obrigação e hipótese ajudam a discutir soluções e consequências.', 'Moradia e cidade','Habitação social procura ampliar o acesso à moradia; déficit habitacional mede uma necessidade não atendida. Planejamento urbano orienta o crescimento, enquanto zoneamento urbano define usos possíveis do território.',u18,[
['Lección 1: Ciudad y transporte','Relaciona la movilidad con la planificación de las ciudades.','A mobilidade urbana integra diferentes meios de transporte; o planejamento urbano orienta o crescimento da cidade. Uma cidade que oferece alternativas de deslocamento pode reduzir a dependência do automóvel.',[0,1],['ptbr_a2_u22_v01']],
['Lección 2: Acceso a la vivienda','Explica la función de la vivienda social y el déficit habitacional.','A habitação social amplia o acesso a moradias adequadas; o déficit habitacional mostra a diferença entre a oferta e a necessidade. Se houver investimento contínuo, parte dessa demanda poderá ser atendida.',[2,3],['ptbr_a2_u23_v03']],
['Lección 3: Derechos y seguridad','Describe cómo la regularización puede beneficiar a los residentes.','A regularização fundiária pode oferecer segurança jurídica aos moradores; a infraestrutura urbana reúne redes e equipamentos essenciais. É necessário que os projetos considerem quem já vive na região.',[4,5],['ptbr_a2_u22_v05']],
['Lección 4: Espacios y normas','Explica cómo se organizan los espacios públicos y los usos del suelo.','O espaço público favorece encontros comunitários; o zoneamento urbano define os usos permitidos em cada área. As regras devem ser aplicadas de modo transparente e compatível com as necessidades locais.',[6,7],['ptbr_a2_u23_v04']],
['Lección 5: Crecimiento accesible','Analiza las consecuencias de la densificación y la accesibilidad urbana.','O adensamento populacional aumenta a demanda por serviços; a acessibilidade urbana permite circular com autonomia. Para que o crescimento seja equilibrado, transporte e infraestrutura precisam acompanhar a população.',[8,9],['ptbr_a2_u24_v06']]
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
const PTBR_B1_BLOCK_UNITS=[unit16,unit17,unit18];
PTBR_B1_BLOCK_UNITS.forEach(unit => completePortugueseLessonExercises(unit, 'B1'));
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR']=root.GUARDI_CURRICULUM_BLOCKS['pt-BR']||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B1=root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B1||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B1['16-18']={units:[unit16,unit17,unit18]};
})(typeof window!=='undefined'?window:globalThis);
