(function(root){
'use strict';
const vocab=(unit,index,target,esp,ex,exEsp)=>({id:'ptbr_b1_u'+unit+'_v'+String(index).padStart(2,'0'),target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const exercise=(words,index)=>{const word=words[index],choices=[word.esp,words[(index+3)%10].esp,words[(index+6)%10].esp],answer=index%3;return {vocabId:word.id,type:'mc',prompt:'¿Qué significa «'+word.target+'»?',options:choices.slice(3-answer).concat(choices.slice(0,3-answer)),answer,explanation:'Relaciona la expresión con su significado en español.'};};
const makeUnit=(number,title,desc,grammar,trapTitle,trapDetail,words,specs)=>({unitNumber:number,id:'ptbr_b1_u'+number,title:'Unidad '+number+': '+title,desc,grammar,trap:{title:trapTitle,detail:trapDetail},vocab:words,lessons:specs.map(s=>({title:s[0],objective:s[1],grammar:s[2],vocabIds:s[3].map(i=>words[i].id),reviewVocabIds:s[4],exercises:[exercise(words,s[3][0]),exercise(words,s[3][1])]})),exercises:words.map((_,i)=>exercise(words,i))});
const u34=[
vocab(34,1,'adaptação climática','adaptación climática','A adaptação climática reúne medidas para reduzir os efeitos de mudanças no clima sobre comunidades e ecossistemas.','La adaptación climática reúne medidas para reducir los efectos del cambio climático sobre comunidades y ecosistemas.'),
vocab(34,2,'infraestrutura resiliente','infraestructura resiliente','A infraestrutura resiliente continua funcionando ou se recupera rapidamente depois de eventos extremos.','La infraestructura resiliente sigue funcionando o se recupera rápidamente después de fenómenos extremos.'),
vocab(34,3,'ilha de calor urbana','isla de calor urbana','A ilha de calor urbana ocorre quando áreas construídas registram temperaturas mais altas que regiões próximas.','La isla de calor urbana ocurre cuando zonas construidas registran temperaturas más altas que regiones cercanas.'),
vocab(34,4,'corredor ecológico','corredor ecológico','O corredor ecológico conecta áreas naturais e facilita a circulação de espécies.','El corredor ecológico conecta áreas naturales y facilita el desplazamiento de especies.'),
vocab(34,5,'restauração florestal','restauración forestal','A restauração florestal recupera áreas degradadas e favorece a regeneração da vegetação.','La restauración forestal recupera áreas degradadas y favorece la regeneración de la vegetación.'),
vocab(34,6,'serviço ecossistêmico','servicio ecosistémico','Um serviço ecossistêmico é um benefício que as pessoas obtêm dos processos naturais dos ecossistemas.','Un servicio ecosistémico es un beneficio que las personas obtienen de los procesos naturales de los ecosistemas.'),
vocab(34,7,'risco hidrológico','riesgo hidrológico','O risco hidrológico aumenta quando chuvas intensas ou cheias ameaçam pessoas e infraestrutura.','El riesgo hidrológico aumenta cuando lluvias intensas o crecidas amenazan a personas e infraestructuras.'),
vocab(34,8,'avaliação de vulnerabilidade','evaluación de vulnerabilidad','A avaliação de vulnerabilidade identifica quem ou o que pode sofrer mais impactos diante de uma ameaça.','La evaluación de vulnerabilidad identifica quién o qué puede sufrir mayores impactos ante una amenaza.'),
vocab(34,9,'reconstrução pós-desastre','reconstrucción posdesastre','A reconstrução pós-desastre procura recuperar serviços e condições de vida depois de um evento grave.','La reconstrucción posdesastre busca recuperar servicios y condiciones de vida después de un evento grave.'),
vocab(34,10,'deslocamento climático','desplazamiento climático','O deslocamento climático ocorre quando alterações ambientais relacionadas ao clima levam pessoas a deixar seu local de residência.','El desplazamiento climático ocurre cuando cambios ambientales relacionados con el clima llevan personas a abandonar su lugar de residencia.')
];
const u35=[
vocab(35,1,'negociação salarial','negociación salarial','A negociação salarial pode envolver critérios de remuneração, benefícios e responsabilidades profissionais.','La negociación salarial puede incluir criterios de remuneración, beneficios y responsabilidades profesionales.'),
vocab(35,2,'jornada flexível','jornada flexible','A jornada flexível permite ajustar o horário de trabalho dentro de regras previamente definidas.','La jornada flexible permite ajustar el horario de trabajo dentro de reglas previamente definidas.'),
vocab(35,3,'trabalho autônomo','trabajo autónomo','O trabalho autônomo é realizado por uma pessoa que organiza sua própria atividade profissional.','El trabajo autónomo lo realiza una persona que organiza su propia actividad profesional.'),
vocab(35,4,'contrato temporário','contrato temporal','O contrato temporário estabelece uma relação de trabalho por um período determinado.','El contrato temporal establece una relación laboral durante un período determinado.'),
vocab(35,5,'qualificação profissional','cualificación profesional','A qualificação profissional desenvolve conhecimentos e competências necessários para uma atividade.','La cualificación profesional desarrolla conocimientos y competencias necesarios para una actividad.'),
vocab(35,6,'recolocação profissional','recolocación laboral','A recolocação profissional reúne estratégias para encontrar uma nova oportunidade de trabalho.','La recolocación laboral reúne estrategias para encontrar una nueva oportunidad de trabajo.'),
vocab(35,7,'empreendedorismo social','emprendimiento social','O empreendedorismo social busca soluções sustentáveis para problemas coletivos por meio de iniciativas econômicas.','El emprendimiento social busca soluciones sostenibles para problemas colectivos mediante iniciativas económicas.'),
vocab(35,8,'modelo de negócio','modelo de negocio','O modelo de negócio descreve como uma organização cria, entrega e sustenta valor.','El modelo de negocio describe cómo una organización crea, entrega y sostiene valor.'),
vocab(35,9,'cadeia de valor','cadena de valor','A cadeia de valor reúne atividades que contribuem para criar e entregar um produto ou serviço.','La cadena de valor reúne actividades que contribuyen a crear y entregar un producto o servicio.'),
vocab(35,10,'responsabilidade corporativa','responsabilidad corporativa','A responsabilidade corporativa considera os impactos sociais, ambientais e econômicos das atividades de uma organização.','La responsabilidad corporativa considera los impactos sociales, ambientales y económicos de las actividades de una organización.')
];
const u36=[
vocab(36,1,'patrimônio imaterial','patrimonio inmaterial','O patrimônio imaterial inclui práticas, conhecimentos e expressões culturais transmitidos entre gerações.','El patrimonio inmaterial incluye prácticas, conocimientos y expresiones culturales transmitidos entre generaciones.'),
vocab(36,2,'curadoria digital','curaduría digital','A curadoria digital seleciona, organiza e contextualiza materiais para facilitar seu acesso e compreensão.','La curaduría digital selecciona, organiza y contextualiza materiales para facilitar su acceso y comprensión.'),
vocab(36,3,'acervo público','colección pública','O acervo público reúne materiais preservados por uma instituição e disponibilizados à sociedade.','La colección pública reúne materiales conservados por una institución y puestos a disposición de la sociedad.'),
vocab(36,4,'memória coletiva','memoria colectiva','A memória coletiva é formada por lembranças e referências compartilhadas por um grupo.','La memoria colectiva está formada por recuerdos y referencias compartidas por un grupo.'),
vocab(36,5,'produção audiovisual','producción audiovisual','A produção audiovisual combina imagem, som e edição para criar uma obra ou registro.','La producción audiovisual combina imagen, sonido y edición para crear una obra o registro.'),
vocab(36,6,'crítica cultural','crítica cultural','A crítica cultural analisa obras e fenômenos culturais considerando seus contextos e efeitos.','La crítica cultural analiza obras y fenómenos culturales considerando sus contextos y efectos.'),
vocab(36,7,'programação cultural','programación cultural','A programação cultural organiza atividades e eventos oferecidos a diferentes públicos.','La programación cultural organiza actividades y eventos ofrecidos a distintos públicos.'),
vocab(36,8,'residência artística','residencia artística','A residência artística oferece tempo e espaço para que um artista desenvolva um projeto.','La residencia artística ofrece tiempo y espacio para que un artista desarrolle un proyecto.'),
vocab(36,9,'preservação documental','preservación documental','A preservação documental aplica métodos para manter documentos acessíveis e utilizáveis ao longo do tempo.','La preservación documental aplica métodos para mantener documentos accesibles y utilizables a lo largo del tiempo.'),
vocab(36,10,'mediação cultural','mediación cultural','A mediação cultural aproxima públicos de obras e conhecimentos por meio de explicações e atividades.','La mediación cultural acerca al público a obras y conocimientos mediante explicaciones y actividades.')
];
const unit34=makeUnit(34,'Adaptación climática y resiliencia territorial','Analiza respuestas a riesgos climáticos, recuperación de ecosistemas y planificación de comunidades frente a eventos extremos.','A adaptação climática combina medidas preventivas e respostas posteriores. Orações condicionais apresentam cenários de risco; estruturas consecutivas explicam efeitos, enquanto conectores temporais organizam planos de resposta.','Risco e resposta','Adaptação climática reduz vulnerabilidades antes ou durante mudanças ambientais, enquanto reconstrução pós-desastre trata da recuperação posterior a um evento grave. Um plano de contingência, retomado da unidade sobre defesa civil, organiza procedimentos para situações previstas ou inesperadas. A avaliação de vulnerabilidade identifica pessoas, infraestruturas e serviços mais expostos, ajudando a definir prioridades.',u34,[
['Lección 1: Adaptarse al cambio climático','Explica la adaptación climática y la infraestructura resiliente.','A adaptação climática, retomada de B1 U12 em um contexto de planejamento territorial, reduz impactos previstos; a infraestrutura resiliente procura manter serviços quando ocorrem eventos extremos. Se os riscos forem considerados no planejamento, as comunidades podem responder com maior rapidez.',[0,1],['ptbr_a2_u29_v02','ptbr_a2_u29_v09','ptbr_b1_u12_v09']],
['Lección 2: Reducir el calor urbano','Describe la isla de calor urbana y los corredores ecológicos.','A ilha de calor urbana pode ser intensificada pela concentração de superfícies construídas; o corredor ecológico conecta áreas naturais. Quando o planejamento considera vegetação e conectividade, o território pode oferecer melhores condições ambientais.',[2,3],['ptbr_a2_u29_v08','ptbr_a2_u29_v10']],
['Lección 3: Recuperar ecosistemas','Explica la restauración forestal y los servicios ecosistémicos.','A restauração florestal recupera áreas degradadas; os serviços ecossistêmicos representam benefícios associados aos processos naturais. Embora a recuperação exija tempo, seus efeitos podem alcançar comunidades e espécies.',[4,5],['ptbr_a2_u29_v03','ptbr_a2_u29_v01']],
['Lección 4: Gestionar riesgos hídricos','Describe el riesgo hidrológico y cómo se evalúa la vulnerabilidad.','O risco hidrológico aumenta quando chuvas intensas ameaçam pessoas e infraestrutura; a avaliação de vulnerabilidade identifica os grupos e serviços mais expostos. O plano de contingência já estudado define os procedimentos de resposta. Caso um evento seja previsto, as equipes podem ativar medidas antes que os impactos se ampliem.',[6,7],['ptbr_a2_u29_v04','ptbr_a2_u29_v07','ptbr_b1_u23_v02']],
['Lección 5: Recuperarse y desplazarse','Explica la reconstrucción posdesastre y el desplazamiento climático.','A reconstrução pós-desastre recupera serviços depois de um evento grave; o deslocamento climático pode ocorrer quando alterações ambientais levam pessoas a deixar sua residência. Para reduzir perdas sociais, a recuperação precisa considerar as necessidades das populações afetadas.',[8,9],['ptbr_a2_u29_v05','ptbr_a2_u29_v06']]
]);
const unit35=makeUnit(35,'Trabajo, emprendimiento y responsabilidad empresarial','Analiza relaciones laborales, desarrollo profesional y modelos de organización económica desde la perspectiva de trabajadores y organizaciones.','Relações profissionais envolvem condições, objetivos e responsabilidades. Orações relativas especificam funções; estruturas comparativas contrastam alternativas, enquanto conectores de finalidade explicam decisões organizacionais.','Trabalho e organização','Trabalho autônomo e contrato temporário descrevem modalidades diferentes de relação profissional. Modelo de negócio explica como uma organização cria valor; responsabilidade corporativa amplia a análise para impactos sociais, ambientais e econômicos.',u35,[
['Lección 1: Negociar condiciones de trabajo','Explica la negociación salarial y la jornada flexible.','A negociação salarial pode envolver remuneração e benefícios; a jornada flexível permite ajustar horários dentro de regras definidas. Quando as condições são discutidas com clareza, as partes conseguem comparar alternativas.',[0,1],['ptbr_a2_u29_v02','ptbr_a2_u29_v08']],
['Lección 2: Comparar modalidades profesionales','Describe el trabajo autónomo y el contrato temporal.','O trabalho autônomo depende da organização da própria atividade; o contrato temporário estabelece uma relação por período determinado. Embora as modalidades tenham características distintas, ambas exigem que as condições sejam compreendidas.',[2,3],['ptbr_a2_u29_v04','ptbr_a2_u29_v10']],
['Lección 3: Desarrollar competencias','Explica la cualificación y la recolocación profesional.','A qualificação profissional desenvolve competências para uma atividade; a recolocação profissional reúne estratégias para buscar novas oportunidades. Para que a mudança seja sustentável, é útil identificar habilidades transferíveis.',[4,5],['ptbr_a2_u29_v01','ptbr_a2_u07_v06']],
['Lección 4: Crear iniciativas con impacto','Describe el emprendimiento social y el modelo de negocio.','O empreendedorismo social procura responder a problemas coletivos por meio de iniciativas econômicas; o modelo de negócio descreve como uma organização cria e entrega valor. Se os objetivos forem claros, a proposta pode ser avaliada com mais precisão.',[6,7],['ptbr_a2_u29_v03','ptbr_a2_u09_v05']],
['Lección 5: Evaluar una organización','Explica la cadena de valor y la responsabilidad corporativa.','A cadeia de valor reúne atividades que contribuem para entregar um produto ou serviço; a responsabilidade corporativa considera impactos mais amplos. Ainda que uma organização seja eficiente, seus efeitos sociais e ambientais também precisam ser considerados.',[8,9],['ptbr_a2_u29_v07','ptbr_a2_u06_v08']]
]);
const unit36=makeUnit(36,'Patrimonio, cultura y acceso al conocimiento','Explora cómo instituciones y comunidades preservan, organizan y acercan expresiones culturales, documentos y producciones contemporáneas a distintos públicos.','A circulação cultural depende de seleção, contexto e preservação. Orações relativas caracterizam acervos; construções passivas descrevem processos institucionais, enquanto conectores concessivos introduzem limites e perspectivas diferentes.','Preservação e acesso','Patrimônio imaterial envolve práticas e conhecimentos transmitidos entre gerações, enquanto acervo público reúne materiais preservados por uma instituição. Curadoria e mediação podem facilitar o acesso sem substituir a interpretação de cada público.',u36,[
['Lección 1: Preservar prácticas culturales','Explica el patrimonio inmaterial y la memoria colectiva.','O patrimônio imaterial inclui práticas e conhecimentos transmitidos entre gerações; a memória coletiva reúne referências compartilhadas por um grupo. Embora as lembranças sejam diversas, elas podem contribuir para compreender a história de uma comunidade.',[0,3],['ptbr_a2_u29_v05','ptbr_a2_u08_v03','ptbr_b1_u15_v06','ptbr_b1_u7_v05']],
['Lección 2: Organizar colecciones digitales','Describe la curaduría digital y los acervos públicos.','A curadoria digital seleciona e contextualiza materiais; o acervo público reúne documentos e objetos disponibilizados à sociedade. Quando os materiais são organizados com contexto, o acesso pode se tornar mais compreensível.',[1,2],['ptbr_a2_u29_v09','ptbr_a2_u10_v04']],
['Lección 3: Crear y analizar obras','Explica la producción audiovisual y la crítica cultural.','A produção audiovisual combina imagem, som e edição; a crítica cultural analisa obras considerando seus contextos. Para que uma obra seja interpretada, é útil observar tanto sua forma quanto as circunstâncias de sua produção.',[4,5],['ptbr_a2_u29_v01','ptbr_a2_u12_v07']],
['Lección 4: Ampliar la programación','Describe la programación cultural y las residencias artísticas.','A programação cultural organiza atividades para diferentes públicos; a residência artística oferece tempo e espaço para desenvolver um projeto. Ainda que os formatos sejam distintos, ambos podem favorecer a circulação de práticas e ideias.',[6,7],['ptbr_a2_u29_v02','ptbr_a2_u15_v05']],
['Lección 5: Conservar y mediar documentos','Explica la preservación documental y la mediación cultural.','A preservação documental mantém documentos acessíveis ao longo do tempo; a mediação cultural aproxima públicos de obras e conhecimentos. Caso uma instituição ofereça contexto e orientação, diferentes visitantes podem construir suas próprias interpretações.',[8,9],['ptbr_a2_u29_v06','ptbr_a2_u18_v09']]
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

completeLessonPractice([unit34,unit35,unit36]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR']=root.GUARDI_CURRICULUM_BLOCKS['pt-BR']||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B1=root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B1||{};
root.GUARDI_CURRICULUM_BLOCKS['pt-BR'].B1['34-36']={units:[unit34,unit35,unit36]};
})(typeof window!=='undefined'?window:globalThis);
