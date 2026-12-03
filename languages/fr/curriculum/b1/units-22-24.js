(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const tr=(w,prompt)=>({vocabId:w.id,type:'translate_es_target',prompt,answer:w.target,answerLanguage:'fr',explanation:'Traduce al francés.'});
const mc=(w,d1,d2)=>({vocabId:w.id,type:'mc',prompt:'¿Qué significa «'+w.target+'»?',options:[w.esp,d1,d2],answer:0,explanation:'Relaciona la expresión con su significado en español.'});
const order=(w)=>{const correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:w.id,type:'order',prompt:'Ordena las palabras para expresar «'+w.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye la frase con los tokens disponibles.'};};
const write=(w,prompt,hint,modelAnswer)=>({vocabId:w.id,type:'write',prompt,hint,modelAnswer,explanation:'Producción guiada; el modelo es una respuesta posible, no la única.'});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});
const makeUnit=(number,title,desc,grammar,trap,vocab,defs,writing)=>{
 const lessons=defs.map((d,lessonIndex)=>{
  const vocabIds=d.fresh.map(i=>vocab[i].id),reviewVocabIds=d.review.map(i=>vocab[i].id);
  const pool=[...d.fresh,...d.review],exercises=[];
  const translatePrompts=['Traduce al francés «','Recupera la expresión francesa para «','¿Cómo expresarías en francés «'];
  const mcPrompts=['¿Qué significa «','En el contexto de esta lección, ¿qué expresa «','Selecciona la glosa correcta de «'];
  const orderPrompts=['Ordena las palabras para expresar «','Reconstruye una frase francesa con «','Reorganiza los elementos para expresar «'];
  const writePrompts=['Redacta una frase francesa con «','Formula una frase contextualizada con «','Emplea «'];
  for(let i=0;i<12;i++){
   const mode=i%4,variation=Math.floor(i/4),vocabIndex=pool[variation%pool.length],w=vocab[vocabIndex];
   if(mode===0) exercises.push({vocabId:w.id,type:'translate_es_target',prompt:translatePrompts[variation]+'«'+w.esp+'».',answer:w.target,answerLanguage:'fr',explanation:'Traduce la expresión atendiendo al contexto de la lección.'});
   else if(mode===1){
    const distractors=[...new Set(vocab.filter((candidate,index)=>index!==vocabIndex&&candidate.esp!==w.esp).map(candidate=>candidate.esp))].slice(0,2);
    exercises.push({vocabId:w.id,type:'mc',prompt:mcPrompts[variation]+'«'+w.target+'»?',options:[w.esp,...distractors],answer:0,explanation:'Relaciona la expresión con su significado en español.'});
   }else if(mode===2){
    const correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\s+/);
    exercises.push({vocabId:w.id,type:'order',prompt:orderPrompts[variation]+'«'+w.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Reconstruye la frase francesa con los tokens disponibles.'});
   }else{
    const prompt=variation===2?writePrompts[variation]+'«'+w.target+'» dans une phrase complète.':writePrompts[variation]+'«'+w.target+'».';
    exercises.push({vocabId:w.id,type:'write',prompt,hint:w.exEsp,modelAnswer:w.ex,explanation:'Producción guiada; el modelo es una respuesta posible, no la única.'});
   }
  }
  return {title:d.title,objective:d.objective,grammar:d.grammar,vocabIds,reviewVocabIds,exercises};
 });
 const exercises=[];
  const translatePrompts=['Traduce al francés «','Recupera la expresión francesa para «','¿Cómo expresarías en francés «'];
  const mcPrompts=['¿Qué significa «','En el contexto de esta lección, ¿qué expresa «','Selecciona la glosa correcta de «'];
  const orderPrompts=['Ordena las palabras para expresar «','Reconstruye una frase francesa con «','Reorganiza los elementos para expresar «'];
  const writePrompts=['Redacta una frase francesa con «','Formula una frase contextualizada con «','Emplea «'];
  for(let i=0;i<12;i++){
   const mode=i%4,variation=Math.floor(i/4),vocabIndex=pool[variation%pool.length],w=vocab[vocabIndex];
   if(mode===0){
    exercises.push({vocabId:w.id,type:'translate_es_target',prompt:translatePrompts[variation]+'«'+w.esp+'».',answer:w.target,answerLanguage:'fr',explanation:'Traduce la expresión atendiendo al contexto de la lección.'});
   }else if(mode===1){
    const distractors=[...new Set(vocab.filter((candidate,index)=>index!==vocabIndex&&candidate.esp!==w.esp).map(candidate=>candidate.esp))].slice(0,2);
    exercises.push({vocabId:w.id,type:'mc',prompt:mcPrompts[variation]+'«'+w.target+'»?',options:[w.esp,...distractors],answer:0,explanation:'Relaciona la expresión con su significado en español.'});
   }else if(mode===2){
    const correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\\s+/);
    exercises.push({vocabId:w.id,type:'order',prompt:orderPrompts[variation]+'«'+w.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Reconstruye la frase francesa con los tokens disponibles.'});
   }else{
    const prompt=variation===2?writePrompts[variation]+'«'+w.target+'» dans une phrase complète.':writePrompts[variation]+'«'+w.target+'».';
    exercises.push({vocabId:w.id,type:'write',prompt,hint:w.exEsp,modelAnswer:w.ex,explanation:'Producción guiada; el modelo es una respuesta posible, no la única.'});
   }
  }
  return {title:d.title,objective:d.objective,grammar:d.grammar,vocabIds,reviewVocabIds,exercises};
 });
 const exercises=[
  ...[0,1,2,3].map(i=>tr(vocab[i],'Traduce «'+vocab[i].esp+'».')),
  mc(vocab[4],vocab[5].esp,vocab[6].esp),
  mc(vocab[5],vocab[6].esp,vocab[7].esp),
  mc(vocab[6],vocab[7].esp,vocab[8].esp),
  mc(vocab[7],vocab[8].esp,vocab[9].esp),
  ...[0,3,6,9].map(i=>order(vocab[i])),
  ...writing.map(([i,prompt,hint,answer])=>write(vocab[i],prompt,hint,answer))
 ];
 return {unitNumber:number,id:'fr_b1_u'+number,title,desc,grammar,trap,vocab,lessons,exercises};
};
const u22=[
v('fr_b1_u22_v01','un marché de producteurs','un mercado de productores','Le marché de producteurs réunit les producteurs et les consommateurs.','El mercado de productores reúne a los productores y los consumidores.'),
v('fr_b1_u22_v02','un producteur local','un productor local','Un producteur local vend ses légumes au marché.','Un productor local vende sus verduras en el mercado.'),
v('fr_b1_u22_v03','une agriculture biologique','una agricultura ecológica','L’agriculture biologique limite certains produits de synthèse.','La agricultura ecológica limita algunos productos sintéticos.'),
v('fr_b1_u22_v04','un label de qualité','una etiqueta de calidad','Ce label de qualité atteste le respect de critères précis.','Esta etiqueta de calidad acredita el cumplimiento de criterios precisos.'),
v('fr_b1_u22_v05','la traçabilité','la trazabilidad','La traçabilité permet de suivre l’origine d’un produit.','La trazabilidad permite seguir el origen de un producto.'),
v('fr_b1_u22_v06','une date limite de consommation','una fecha límite de consumo','Il faut respecter la date limite de consommation.','Hay que respetar la fecha límite de consumo.'),
v('fr_b1_u22_v07','le gaspillage alimentaire','el desperdicio alimentario','Le gaspillage alimentaire peut être réduit à la maison.','El desperdicio alimentario puede reducirse en casa.'),
v('fr_b1_u22_v08','valoriser les invendus','aprovechar los productos no vendidos','L’association valorise les invendus du marché.','La asociación aprovecha los productos no vendidos del mercado.'),
v('fr_b1_u22_v09','un emballage réutilisable','un envase reutilizable','Le magasin propose un emballage réutilisable.','La tienda ofrece un envase reutilizable.'),
v('fr_b1_u22_v10','un système de consigne','un sistema de depósito retornable','Le système de consigne encourage le retour des bouteilles.','El sistema de depósito retornable fomenta la devolución de las botellas.'),
v('fr_b1_u22_v11','une épicerie en vrac','una tienda de productos a granel','Une épicerie en vrac vend des produits sans emballage individuel.','Una tienda a granel vende productos sin envase individual.'),
v('fr_b1_u22_v12','un panier de saison','una cesta de productos de temporada','Le panier de saison contient des fruits récoltés récemment.','La cesta de temporada contiene frutas recolectadas recientemente.')
];
const unit22=makeUnit(22,'Alimentación responsable y consumo local','Compara formas de abastecimiento, explica cómo se identifica el origen de los productos y propone medidas para reducir residuos alimentarios y envases.','Permettre de + infinitif expresa una posibilidad o función. Réduire, éviter y valoriser describen acciones; la expresión date limite de consommation se refiere a la seguridad del producto, no a una fecha de compra preferente.','Un circuit court reduce intermediarios, pero no significa necesariamente que el producto sea ecológico. Un label identifica criterios concretos y no garantiza por sí solo todos los aspectos de producción.',u22,[
{title:'Lección 1: Producción y proximidad',objective:'Describe de dónde vienen los alimentos y quién los produce.',grammar:'Un marché de producteurs reúne a agricultores y consumidores; un producteur local vende cerca del lugar de producción.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Calidad y origen',objective:'Explica cómo se identifican criterios y se sigue el origen de un producto.',grammar:'Un label de qualité indica criterios definidos; la traçabilité permite seguir el recorrido de un producto.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Fechas y desperdicio',objective:'Distingue una fecha de consumo y propone evitar el desperdicio.',grammar:'Une date limite de consommation señala un límite relacionado con la seguridad; le gaspillage alimentaire designa alimentos que se desechan.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Reutilización y devolución',objective:'Describe envases que se reutilizan y sistemas de depósito.',grammar:'Valoriser les invendus consiste en dar un uso útil a productos no vendidos; un système de consigne facilita la devolución de los envases reutilizables.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Compra a granel y temporada',objective:'Compara tiendas a granel y cestas de temporada.',grammar:'Une épicerie en vrac reduce envases individuales; un panier de saison reúne productos disponibles en una época determinada.',fresh:[9,10,11],review:[5,8]}
],[
[0,'Describe una ventaja de comprar directamente en un mercado de productores.','Incluye «un marché de producteurs» y «un producteur local».','Un marché de producteurs permet d’acheter des produits auprès d’un producteur local.'],
[4,'Describe cómo se puede conocer el origen de un alimento.','Usa «la traçabilité» y «un label de qualité».','La traçabilité permet de suivre l’origine du produit et un label de qualité indique certains critères.'],
[6,'Propón una medida para reducir el desperdicio alimentario.','Incluye «le gaspillage alimentaire» y una acción concreta.','Pour réduire le gaspillage alimentaire, un magasin peut valoriser les invendus du marché.'],
[10,'Describe una compra con menos envases y productos de temporada.','Usa «une épicerie en vrac» y «un panier de saison».','Une épicerie en vrac permet de limiter les emballages et de choisir un panier de saison.']
]);
const u23=[
v('fr_b1_u23_v01','une source renouvelable','una fuente renovable','Le soleil constitue une source renouvelable d’énergie.','El sol constituye una fuente renovable de energía.'),
v('fr_b1_u23_v02','l’énergie solaire','la energía solar','L’énergie solaire alimente les panneaux du bâtiment.','La energía solar alimenta los paneles del edificio.'),
v('fr_b1_u23_v03','une éolienne','un aerogenerador','Une éolienne transforme le vent en électricité.','Un aerogenerador transforma el viento en electricidad.'),
v('fr_b1_u23_v04','un réseau électrique','una red eléctrica','Le réseau électrique distribue l’énergie aux logements.','La red eléctrica distribuye energía a las viviendas.'),
v('fr_b1_u23_v05','le stockage de l’énergie','el almacenamiento de energía','Le stockage de l’énergie aide à équilibrer la production.','El almacenamiento de energía ayuda a equilibrar la producción.'),
v('fr_b1_u23_v06','une panne de courant','un corte de electricidad','Une panne de courant a touché plusieurs quartiers.','Un corte de electricidad afectó a varios barrios.'),
v('fr_b1_u23_v07','la sobriété énergétique','la moderación del consumo energético','La sobriété énergétique repose aussi sur les habitudes quotidiennes.','La moderación energética también se basa en los hábitos cotidianos.'),
v('fr_b1_u23_v08','un bâtiment basse consommation','un edificio de bajo consumo','Un bâtiment basse consommation utilise moins d’énergie.','Un edificio de bajo consumo utiliza menos energía.'),
v('fr_b1_u23_v09','isoler un logement','aislar una vivienda','Il faut isoler un logement pour limiter les pertes de chaleur.','Hay que aislar una vivienda para limitar las pérdidas de calor.'),
v('fr_b1_u23_v10','une facture énergétique','una factura energética','La facture énergétique augmente pendant l’hiver.','La factura energética aumenta durante el invierno.'),
v('fr_b1_u23_v11','un compteur communicant','un contador inteligente','Le compteur communicant transmet les données de consommation en temps réel.','El contador inteligente transmite los datos de consumo en tiempo real.'),
v('fr_b1_u23_v12','la rénovation énergétique','la rehabilitación energética','La rénovation énergétique améliore l’isolation des bâtiments.','La rehabilitación energética mejora el aislamiento de los edificios.')
];
const unit23=makeUnit(23,'Energía y eficiencia de los edificios','Explica cómo se produce y distribuye la electricidad, describe interrupciones del suministro y compara medidas para reducir el consumo energético de una vivienda.','Transformer quelque chose en quelque chose describe un cambio de forma o uso. Pour + infinitif expresa finalidad. Le conditionnel puede formular una recomendación: il faudrait mieux isoler le logement.','Une source renouvelable se repone de manera natural a escala humana; el almacenamiento ayuda a equilibrar producción y demanda, pero no crea energía.',u23,[
{title:'Lección 1: Fuentes de energía',objective:'Identifica fuentes renovables y describe cómo producen electricidad.',grammar:'Une source renouvelable puede producir energía; l’énergie solaire y une éolienne son ejemplos distintos.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Distribución y almacenamiento',objective:'Explica cómo llega la electricidad y por qué puede almacenarse.',grammar:'Un réseau électrique distribuye la electricidad; le stockage de l’énergie ayuda a ajustar producción y consumo.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Interrupciones del suministro',objective:'Describe un corte eléctrico y sus efectos.',grammar:'Une panne de courant indica una interrupción del suministro eléctrico; toucher puede significar afectar a un lugar o grupo.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Consumo de una vivienda',objective:'Propón medidas para consumir menos energía en casa.',grammar:'La sobriété énergétique se relaciona con hábitos; un bâtiment basse consommation limita la energía utilizada.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Gastos y renovación',objective:'Interpreta el consumo y describe mejoras térmicas en una vivienda.',grammar:'Une facture énergétique refleja gastos; un compteur communicant mide el consumo y la rénovation énergétique mejora el aislamiento.',fresh:[9,10,11],review:[5,8]}
],[
[0,'Compara dos fuentes renovables de electricidad.','Incluye «l’énergie solaire» y «une éolienne».','L’énergie solaire utilise le rayonnement du soleil, tandis qu’une éolienne transforme la force du vent en électricité.'],
[4,'Explica por qué puede ser útil almacenar energía.','Usa «le stockage de l’énergie» y «un réseau électrique».','Le stockage de l’énergie aide le réseau électrique à équilibrer la production et la demande.'],
[7,'Propón una mejora para reducir el consumo de una vivienda.','Incluye «un bâtiment basse consommation» y «isoler un logement».','Pour obtenir un bâtiment basse consommation, il est utile d’isoler un logement correctement.'],
[11,'Describe cómo una renovación térmica puede reducir los gastos.','Usa «la rénovation énergétique» y «une facture énergétique».','La rénovation énergétique réduit les pertes de chaleur et peut diminuer la facture énergétique.']
]);
const u24=[
v('fr_b1_u24_v01','une association caritative','una asociación benéfica','Une association caritative aide les personnes en difficulté.','Una asociación benéfica ayuda a las personas en dificultad.'),
v('fr_b1_u24_v02','un donateur','un donante','Un donateur soutient le projet par un don financier.','Un donante apoya el proyecto con una donación económica.'),
v('fr_b1_u24_v03','une collecte de fonds','una recaudación de fondos','La collecte de fonds finance le projet local.','La recaudación de fondos financia el proyecto local.'),
v('fr_b1_u24_v04','un don en nature','una donación de bienes','Le don en nature comprend des vêtements et des couvertures.','La donación en especie incluye ropa y mantas.'),
v('fr_b1_u24_v05','une mission humanitaire','una misión humanitaria','La mission humanitaire apporte un soutien aux habitants.','La misión humanitaria brinda apoyo a los habitantes.'),
v('fr_b1_u24_v06','une aide d’urgence','una ayuda de emergencia','Une aide d’urgence est nécessaire après la catastrophe.','Una ayuda de emergencia es necesaria después de la catástrofe.'),
v('fr_b1_u24_v07','un centre d’accueil','un centro de acogida','Le centre d’accueil reçoit les familles déplacées.','El centro de acogida recibe a las familias desplazadas.'),
v('fr_b1_u24_v08','distribuer des vivres','distribuir alimentos','Les équipes distribuent des vivres aux habitants.','Los equipos distribuyen alimentos a los habitantes.'),
v('fr_b1_u24_v09','un accès à l’eau potable','un acceso al agua potable','L’accès à l’eau potable reste une priorité.','El acceso al agua potable sigue siendo una prioridad.'),
v('fr_b1_u24_v10','un programme de reconstruction','un programa de reconstrucción','Le programme de reconstruction prévoit de réparer les écoles.','El programa de reconstrucción prevé reparar las escuelas.'),
v('fr_b1_u24_v11','une organisation non gouvernementale','una organización no gubernamental','Une organisation non gouvernementale coordonne plusieurs actions.','Una organización no gubernamental coordina varias acciones.'),
v('fr_b1_u24_v12','venir en aide à','ayudar a / prestar ayuda a','Les habitants viennent en aide aux familles touchées.','Los habitantes ayudan a las familias afectadas.')
];
const unit24=makeUnit(24,'Solidaridad y acción humanitaria','Describe cómo se organizan iniciativas solidarias, qué recursos se movilizan tras una crisis y cómo se coordinan la ayuda inmediata y la reconstrucción.','Venir en aide à exige la preposición à antes de la persona o grupo ayudado. Après + nom sitúa una acción en el tiempo; coordonner y distribuer describen la organización de recursos.', 'Une association caritative puede actuar localmente; une organisation non gouvernementale puede trabajar en distintos ámbitos y escalas. La ayuda de emergencia responde a necesidades inmediatas, mientras que la reconstrucción se desarrolla a más largo plazo.',u24,[
{title:'Lección 1: Asociaciones y donaciones',objective:'Identifica organizaciones solidarias y describe cómo reciben apoyo económico.',grammar:'Une association caritative organiza acciones de ayuda; un donateur puede apoyarla mediante una donación económica.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Recursos y donaciones',objective:'Explica cómo se reúnen fondos y bienes para apoyar una iniciativa.',grammar:'Une collecte de fonds reúne dinero; un don en nature aporta objetos o suministros.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Ayuda inmediata',objective:'Describe qué ocurre durante una misión humanitaria y una emergencia.',grammar:'Une mission humanitaire organiza apoyo; une aide d’urgence responde a necesidades inmediatas.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Necesidades esenciales',objective:'Explica cómo se distribuyen alimentos y se facilita el acceso al agua.',grammar:'Distribuer des vivres significa repartir alimentos; un accès à l’eau potable es una necesidad esencial.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Coordinación y reconstrucción',objective:'Distingue la ayuda inmediata de las acciones de reconstrucción a largo plazo.',grammar:'Un programme de reconstruction organiza reparaciones; une organisation non gouvernementale puede coordinar acciones y venir en aide à un grupo.',fresh:[9,10,11],review:[5,8]}
],[
[0,'Describe cómo una asociación puede organizar una acción solidaria.','Incluye «une association caritative» y «un donateur».','Une association caritative peut organiser une collecte de fonds avec le soutien de donateurs.'],
[5,'Explica qué tipo de ayuda se necesita después de una catástrofe.','Usa «une aide d’urgence» y «un centre d’accueil».','Après une catastrophe, une aide d’urgence et un centre d’accueil peuvent protéger les familles.'],
[8,'Describe dos necesidades esenciales de una población afectada.','Incluye «des vivres» y «un accès à l’eau potable».','Les équipes doivent distribuer des vivres et garantir un accès à l’eau potable.'],
[11,'Propón cómo continuar ayudando a una comunidad después de la emergencia.','Usa «un programme de reconstruction» y «venir en aide à».','Un programme de reconstruction peut venir en aide aux habitants en réparant les logements et les écoles.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.fr=root.GUARDI_CURRICULUM_BLOCKS.fr||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1=root.GUARDI_CURRICULUM_BLOCKS.fr.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1['22-24']={units:[unit22,unit23,unit24]};
})(typeof window!=='undefined'?window:globalThis);
