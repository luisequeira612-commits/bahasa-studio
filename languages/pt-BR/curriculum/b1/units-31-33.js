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
const u31=[
vocab(31,1,'periódico científico','revista científica','O periódico científico publica artigos avaliados por especialistas de uma área.','La revista científica publica artículos evaluados por especialistas de un área.'),
vocab(31,2,'repositório institucional','repositorio institucional','O repositório institucional reúne e preserva a produção acadêmica de uma instituição.','El repositorio institucional reúne y conserva la producción académica de una institución.'),
vocab(31,3,'plano de análise','plan de análisis','O plano de análise define como os dados serão organizados e examinados para responder à pergunta de pesquisa.','El plan de análisis define cómo se organizarán y examinarán los datos para responder a la pregunta de investigación.'),
vocab(31,4,'amostra representativa','muestra representativa','Uma amostra representativa procura refletir as características do grupo investigado.','Una muestra representativa busca reflejar las características del grupo investigado.'),
vocab(31,5,'evidência empírica','evidencia empírica','A evidência empírica é obtida por observação, medição ou experimentação.','La evidencia empírica se obtiene mediante observación, medición o experimentación.'),
vocab(31,6,'financiamento público','financiación pública','O financiamento público pode apoiar pesquisas de interesse coletivo.','La financiación pública puede apoyar investigaciones de interés colectivo.'),
vocab(31,7,'transferência tecnológica','transferencia tecnológica','A transferência tecnológica aproxima resultados científicos de aplicações práticas.','La transferencia tecnológica acerca resultados científicos a aplicaciones prácticas.'),
vocab(31,8,'propriedade intelectual','propiedad intelectual','A propriedade intelectual estabelece direitos sobre criações e resultados de pesquisa.','La propiedad intelectual establece derechos sobre creaciones y resultados de investigación.'),
vocab(31,9,'divulgação científica','divulgación científica','A divulgação científica apresenta conhecimentos especializados em linguagem acessível.','La divulgación científica presenta conocimientos especializados en un lenguaje accesible.'),
vocab(31,10,'dados abertos','datos abiertos','Os dados abertos podem ser consultados e reutilizados conforme as condições de acesso e licença.','Los datos abiertos pueden consultarse y reutilizarse según las condiciones de acceso y licencia.')
];
const u32=[
vocab(32,1,'cultivo consorciado','cultivo asociado','O cultivo consorciado reúne espécies diferentes na mesma área de produção.','El cultivo asociado reúne distintas especies en la misma área de producción.'),
vocab(32,2,'rotação de culturas','rotación de cultivos','A rotação de culturas alterna espécies para conservar a qualidade do solo.','La rotación de cultivos alterna especies para conservar la calidad del suelo.'),
vocab(32,3,'perda pós-colheita','pérdida poscosecha','A perda pós-colheita pode ocorrer durante o armazenamento e o transporte dos alimentos.','La pérdida poscosecha puede ocurrir durante el almacenamiento y el transporte de alimentos.'),
vocab(32,4,'banco de sementes','banco de semillas','O banco de sementes conserva variedades vegetais para uso futuro.','El banco de semillas conserva variedades vegetales para su uso futuro.'),
vocab(32,5,'manejo agroecológico','manejo agroecológico','O manejo agroecológico combina práticas produtivas com a conservação dos ecossistemas.','El manejo agroecológico combina prácticas productivas con la conservación de los ecosistemas.'),
vocab(32,6,'circuito curto de comercialização','circuito corto de comercialización','O circuito curto de comercialização aproxima produtores e consumidores.','El circuito corto de comercialización acerca a productores y consumidores.'),
vocab(32,7,'agricultura de precisão','agricultura de precisión','A agricultura de precisão utiliza dados para ajustar o uso de recursos na produção.','La agricultura de precisión utiliza datos para ajustar el uso de recursos en la producción.'),
vocab(32,8,'compostagem comunitária','compostaje comunitario','A compostagem comunitária transforma resíduos orgânicos em material útil para o solo.','El compostaje comunitario transforma residuos orgánicos en material útil para el suelo.'),
vocab(32,9,'rastreabilidade de origem','trazabilidad de origen','A rastreabilidade de origem permite acompanhar a procedência de um produto.','La trazabilidad de origen permite seguir la procedencia de un producto.'),
vocab(32,10,'polinização assistida','polinización asistida','A polinização assistida pode apoiar a reprodução de determinadas culturas agrícolas.','La polinización asistida puede apoyar la reproducción de determinados cultivos agrícolas.')
];
const u33=[
vocab(33,1,'minimização de dados','minimización de datos','A minimização de dados limita a coleta ao que é necessário para uma finalidade definida.','La minimización de datos limita la recopilación a lo necesario para una finalidad definida.'),
vocab(33,2,'consentimento informado','consentimiento informado','O consentimento informado, já estudado em B1 U14, exige que a pessoa compreenda o uso previsto de seus dados.','El consentimiento informado exige que la persona comprenda el uso previsto de sus datos.'),
vocab(33,3,'criptografia ponta a ponta','cifrado de extremo a extremo','A criptografia ponta a ponta protege a comunicação durante o envio entre participantes.','El cifrado de extremo a extremo protege la comunicación durante el envío entre participantes.'),
vocab(33,4,'autenticação multifator','autenticación multifactor','A autenticação multifator combina diferentes provas para confirmar uma identidade.','La autenticación multifactor combina distintas pruebas para confirmar una identidad.'),
vocab(33,5,'vazamento de dados','filtración de datos','O vazamento de dados, expressão já apresentada em A2 U16, pode expor informações pessoais sem autorização.','La filtración de datos puede exponer información personal sin autorización.'),
vocab(33,6,'pseudonimização','seudonimización','A pseudonimização substitui identificadores diretos por códigos que reduzem a exposição da identidade.','La seudonimización sustituye identificadores directos por códigos que reducen la exposición de la identidad.'),
vocab(33,7,'rastreamento comportamental','seguimiento del comportamiento','O rastreamento comportamental registra padrões de atividade para criar perfis de usuários.','El seguimiento del comportamiento registra patrones de actividad para crear perfiles de usuarios.'),
vocab(33,8,'retenção de dados','retención de datos','A retenção de dados define por quanto tempo as informações são armazenadas.','La retención de datos define durante cuánto tiempo se almacenan las informaciones.'),
vocab(33,9,'governança algorítmica','gobernanza algorítmica','A governança algorítmica estabelece responsabilidades e critérios para sistemas automatizados.','La gobernanza algorítmica establece responsabilidades y criterios para sistemas automatizados.'),
vocab(33,10,'auditoria de algoritmos','auditoría de algoritmos','A auditoria de algoritmos examina resultados, critérios e possíveis impactos de um sistema.','La auditoría de algoritmos examina resultados, criterios y posibles impactos de un sistema.')
];
const unit31=makeUnit(31,'Investigación e innovación pública','Describe cómo se producen, evalúan y comparten conocimientos científicos, desde el diseño de estudios hasta su aplicación social.','A pesquisa aplicada, retomada de uma unidade anterior, exige métodos transparentes e resultados verificáveis. Um periódico científico divulga artigos especializados; um repositório institucional conserva trabalhos e documentos acadêmicos. Orações relativas delimitam conceitos; construções condicionais apresentam limites e hipóteses, enquanto conectores causais explicam decisões metodológicas.','Pesquisa e validação','A revisão por pares, já estudada anteriormente, é uma avaliação especializada, não uma garantia absoluta de verdade. Um repositório institucional organiza o acesso à produção acadêmica. Evidência empírica, protocolo experimental e reprodutibilidade ajudam a examinar a consistência de um estudo.',u31,[
['Lección 1: Publicar y organizar la investigación','Distingue una revista científica de un repositorio institucional.','O periódico científico publica artigos avaliados por especialistas; o repositório institucional preserva trabalhos produzidos pela instituição. Pesquisa aplicada e protocolo experimental são conteúdos retomados de B1 U8. A pesquisa aplicada parte de uma necessidade concreta; o plano de análise define como os dados serão examinados. O protocolo experimental, estudado em unidade anterior, descreve as etapas e condições do experimento. Quando o método é descrito com clareza, outros grupos conseguem avaliar como o estudo foi conduzido.',[0,2],['ptbr_a2_u28_v02','ptbr_a2_u28_v09','ptbr_b1_u8_v01','ptbr_b1_u8_v03']],
['Lección 2: Evaluar participantes y resultados','Describe la muestra representativa y la evidencia empírica.','Uma amostra representativa procura reduzir distorções na seleção; a evidência empírica deve corresponder aos dados observados. Embora uma hipótese pareça plausível, ela precisa ser confrontada com resultados verificáveis.',[3,4],['ptbr_a2_u28_v08','ptbr_a2_u28_v10']],
['Lección 3: Revisar la calidad científica','Explica la evaluación especializada y la reproducibilidad.','A revisão por pares, retomada como conhecimento prévio de B1 U8, examina argumentos e métodos; a reprodutibilidade, também já estudada, permite repetir procedimentos. Dados abertos podem ser consultados e reutilizados conforme a licença. Caso os dados e as etapas sejam publicados, outros pesquisadores podem verificar os resultados.',[1,9],['ptbr_a2_u28_v03','ptbr_a2_u28_v01','ptbr_b1_u8_v06','ptbr_b1_u8_v07']],
['Lección 4: Financiar y aplicar conocimientos','Describe la financiación pública y la transferencia tecnológica.','O financiamento público pode sustentar projetos de interesse coletivo; a transferência tecnológica aproxima descobertas de aplicações. Para que o investimento produza benefícios, é importante definir objetivos e acompanhar resultados.',[5,6],['ptbr_a2_u28_v02','ptbr_a2_u28_v10']],
['Lección 5: Compartir y proteger resultados','Distingue la propiedad intelectual de la divulgación científica.','A propriedade intelectual estabelece direitos sobre criações; a divulgação científica torna os resultados acessíveis. Ainda que uma pesquisa tenha linguagem especializada, suas conclusões podem ser apresentadas de modo compreensível.',[7,8],['ptbr_a2_u28_v04','ptbr_a2_u28_v07']]
]);
const unit32=makeUnit(32,'Producción alimentaria y agroecología','Analiza prácticas agrícolas, conservación de recursos y circuitos de distribución que influyen en la sostenibilidad de los sistemas alimentarios.','A produção agrícola pode ser descrita por processos, consequências e condições. Conectores temporais organizam etapas; estruturas comparativas permitem avaliar práticas, enquanto orações finais apresentam objetivos de conservação.', 'Produção e conservação','Rotação de culturas e cultivo consorciado são estratégias distintas de organização do plantio. Rastreabilidade de origem acompanha a procedência; circuito curto de comercialização reduz etapas entre produção e consumo.',u32,[
['Lección 1: Organizar los cultivos','Compara el cultivo asociado y la rotación de cultivos.','O cultivo consorciado combina espécies na mesma área; a rotação de culturas alterna plantios ao longo do tempo. Embora as estratégias sejam diferentes, ambas podem contribuir para diversificar o sistema produtivo.',[0,1],['ptbr_a2_u28_v05','ptbr_a2_u28_v06']],
['Lección 2: Proteger semillas y cosechas','Explica la pérdida poscosecha y el banco de semillas.','A perda pós-colheita reduz a quantidade de alimentos aproveitáveis; o banco de sementes conserva variedades para o futuro. Quando o armazenamento é adequado, parte das perdas pode ser evitada.',[2,3],['ptbr_a2_u28_v04','ptbr_a2_u28_v08']],
['Lección 3: Aplicar prácticas agroecológicas','Describe el manejo agroecológico y la agricultura de precisión.','O manejo agroecológico considera as relações entre produção e ecossistema; a agricultura de precisão utiliza dados para orientar decisões. Para que os recursos sejam utilizados com eficiência, é necessário observar as condições locais.',[4,6],['ptbr_a2_u28_v01','ptbr_a2_u28_v07']],
['Lección 4: Acercar producción y consumo','Explica el circuito corto de comercialización y la trazabilidad de origen.','O circuito curto de comercialização aproxima quem produz de quem consome; a rastreabilidade de origem registra a procedência. Assim, os compradores podem conhecer melhor o percurso dos alimentos.',[5,8],['ptbr_a2_u28_v02','ptbr_a2_u28_v09']],
['Lección 5: Aprovechar recursos naturales','Describe el compostaje comunitario y la polinización asistida.','A compostagem comunitária transforma resíduos orgânicos; a polinização assistida pode apoiar determinadas culturas. Quando a comunidade participa dessas práticas, os recursos locais podem ser aproveitados de maneira mais cuidadosa.',[7,9],['ptbr_a2_u28_v03','ptbr_a2_u28_v10']]
]);
const unit33=makeUnit(33,'Privacidad y gobernanza digital','Explica mecanismos de protección de datos personales, seguridad de comunicaciones y supervisión responsable de sistemas automatizados.','A proteção de dados envolve obrigações, permissões e limites. Orações condicionais descrevem riscos; estruturas passivas apresentam procedimentos, e conectores de finalidade explicam por que uma medida é adotada.', 'Dados e responsabilidade','Consentimento informado e minimização de dados tratam de aspectos diferentes: autorização compreendida e coleta limitada. Criptografia protege comunicações, enquanto auditoria examina decisões e impactos de sistemas.',u33,[
['Lección 1: Limitar la recopilación','Explica la minimización de datos y recupera el consentimiento informado.','A minimização de dados limita a coleta ao necessário; o consentimento informado, já estudado em B1 U14, depende de uma explicação compreensível. Para que a autorização seja válida, a finalidade do tratamento precisa ser apresentada com clareza.',[0,1],['ptbr_a2_u28_v05','ptbr_a2_u28_v06','ptbr_b1_u14_v04']],
['Lección 2: Proteger las comunicaciones','Recupera dos mecanismos de seguridad y explica cómo se complementan.','A criptografia ponta a ponta, já estudada em B1 U14, protege mensagens durante a transmissão; a autenticação multifator, também já apresentada, combina provas de identidade. Embora essas medidas reduzam riscos, nenhuma delas elimina todas as possibilidades de ataque.',[2,3],['ptbr_a2_u28_v04','ptbr_a2_u28_v08','ptbr_b1_u14_v07','ptbr_b1_u14_v06']],
['Lección 3: Reducir la exposición de información','Distingue la filtración de datos de la seudonimización.','O vazamento de dados, já apresentado em A2 U16, expõe informações sem autorização; a pseudonimização substitui identificadores diretos por códigos. Caso os dados sejam tratados com cuidado, a exposição da identidade pode ser reduzida.',[4,5],['ptbr_a2_u28_v01','ptbr_a2_u28_v07','ptbr_a2_u16_v03']],
['Lección 4: Definir límites de almacenamiento y seguimiento','Explica la retención de datos y el seguimiento del comportamiento.','A retenção de dados estabelece um prazo de armazenamento; o rastreamento comportamental registra padrões de atividade. Para evitar usos excessivos, as organizações precisam justificar a finalidade e o período de conservação.',[7,6],['ptbr_a2_u28_v02','ptbr_a2_u28_v09']],
['Lección 5: Supervisar sistemas automatizados','Describe la gobernanza algorítmica y la auditoría de algoritmos.','A governança algorítmica define responsabilidades; a auditoria de algoritmos examina critérios e consequências. Ainda que um sistema automatizado seja eficiente, seus resultados precisam ser avaliados e contestáveis.',[8,9],['ptbr_a2_u28_v03','ptbr_a2_u28_v10']]
]);

const completeLessonPractice = units => {
 for (const unit of units) {
  const byId=new Map(unit.vocab.map(word=>[word.id,word]));
  for (const lesson of unit.lessons||[]) {
   const ids=(lesson.vocabIds||[]).filter(id=>byId.has(id));
   if (!ids.length) throw new Error('Lección sin vocabulario válido: '+unit.id+' / '+lesson.title);
   const exercises=Array.isArray(lesson.exercises)?lesson.exercises.slice():[];
   const prompts=new Set(exercises.map(item=>item.prompt));
   let cursor=0;
   while(exercises.length<12 && cursor<ids.length*10) {
    const word=byId.get(ids[cursor%ids.length]);
    const targetAt=word.ex.toLocaleLowerCase('pt-BR').indexOf(word.target.toLocaleLowerCase('pt-BR'));
    const cloze=targetAt<0?null:word.ex.slice(0,targetAt)+'____'+word.ex.slice(targetAt+word.target.length);
    const tasks=[
     ['¿Qué significa «'+word.target+'»?','esp'],
     ['¿Cómo se dice «'+word.esp+'» en portugués brasileño?','target'],
     ['¿Qué comunica el ejemplo «'+word.ex+'»?','exEsp'],
     ['¿Qué frase ilustra el uso de «'+word.target+'»?','ex'],
     ['¿Cuál es la traducción al español de «'+word.ex+'»?','exEsp'],
     ['¿Qué término aparece en «'+word.ex+'»?','target'],
     [cloze?'Completa la frase: «'+cloze+'»':'¿Qué expresión se relaciona con «'+word.esp+'»?','target'],
     ['¿Qué equivalencia en español corresponde a «'+word.target+'» en este contexto?','esp'],
     ['Selecciona el ejemplo correcto para «'+word.target+'».','ex'],
     ['¿Qué expresión portuguesa corresponde a «'+word.esp+'»?','target']
    ];
    const [prompt,key]=tasks[Math.floor(cursor/ids.length)];
    const correct=word[key];
    const options=[correct,...unit.vocab.map(item=>item[key]).filter(value=>value&&value!==correct)].filter((value,index,array)=>array.indexOf(value)===index).slice(0,3);
    if(options.length<3) throw new Error('Opciones insuficientes: '+unit.id+' / '+word.id);
    if(!prompts.has(prompt)) {
     exercises.push({vocabId:word.id,type:'mc',prompt,options,answer:0,explanation:'Aplica el vocabulario y el contexto de esta lección.'});
     prompts.add(prompt);
    }
    cursor++;
   }
   if(exercises.length<12) throw new Error('No se alcanzaron 12 ejercicios: '+unit.id+' / '+lesson.title);
   lesson.exercises=exercises;
  }
 }
};

completeLessonPractice([unit31,unit32,unit33]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR']=root.GUARDI_CURRICULUM_BLOCKS['pt-BR']||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B1=root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B1||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B1['31-33']={units:[unit31,unit32,unit33]};
})(typeof window!=='undefined'?window:globalThis);
