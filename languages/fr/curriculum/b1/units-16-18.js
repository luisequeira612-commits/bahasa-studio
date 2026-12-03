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
const u16=[
v('fr_b1_u16_v01','un tribunal','un tribunal','Le tribunal examine les éléments du dossier.','El tribunal examina los elementos del expediente.'),
v('fr_b1_u16_v02','un juge','un juez','Le juge écoute les deux parties.','El juez escucha a las dos partes.'),
v('fr_b1_u16_v03','un avocat','un abogado','L’avocat présente les arguments de sa cliente.','El abogado presenta los argumentos de su clienta.'),
v('fr_b1_u16_v04','une audience','una audiencia judicial','L’audience commence à dix heures.','La audiencia comienza a las diez.'),
v('fr_b1_u16_v05','un procès','un juicio','Le procès a duré plusieurs semaines.','El juicio duró varias semanas.'),
v('fr_b1_u16_v06','un témoin','un testigo','Un témoin a décrit la scène.','Un testigo describió la escena.'),
v('fr_b1_u16_v07','une preuve','una prueba / evidencia','Cette preuve confirme une partie du récit.','Esta prueba confirma una parte del relato.'),
v('fr_b1_u16_v08','une plainte','una denuncia','La police a enregistré une plainte.','La policía registró una denuncia.'),
v('fr_b1_u16_v09','porter plainte','presentar una denuncia','Elle décide de porter plainte après les faits.','Ella decide presentar una denuncia después de los hechos.'),
v('fr_b1_u16_v10','être accusé de','ser acusado de','Il est accusé de fraude.','Él es acusado de fraude.'),
v('fr_b1_u16_v11','un verdict','un veredicto','Le verdict sera annoncé demain.','El veredicto se anunciará mañana.'),
v('fr_b1_u16_v12','faire appel','apelar / presentar un recurso','La défense peut faire appel de la décision.','La defensa puede apelar la decisión.')
];
const unit16=makeUnit(16,'Justicia y procedimientos legales','Comprende las etapas de un procedimiento judicial, identifica a las personas que intervienen y explica cómo se presentan pruebas y recursos.','La voz pasiva pone el foco en la acción o en quien la recibe: une plainte est déposée, le verdict sera annoncé. Être accusé de se construye con de; faire appel se usa para impugnar una decisión.','Un témoin relata hechos que conoce; une preuve es un elemento que permite respaldar una afirmación. Être accusé de no significa haber sido declarado culpable.',u16,[
{title:'Lección 1: Instituciones y personas',objective:'Identifica el tribunal y a las personas que participan en un procedimiento.',grammar:'Un tribunal es la institución; un juge dirige la audiencia y un avocat representa a una parte.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Audiencias y juicios',objective:'Describe cuándo y dónde se examina un caso.',grammar:'Une audience es una sesión judicial; un procès es el procedimiento en el que se examina el caso.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Testigos y pruebas',objective:'Explica cómo un testigo aporta información y qué puede demostrar una prueba.',grammar:'Un témoin describe hechos; une preuve permite respaldar o cuestionar una versión.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Denuncias y acusaciones',objective:'Explica cómo se presenta una denuncia y cómo se formula una acusación.',grammar:'Porter plainte significa presentar una denuncia; être accusé de introduce el hecho atribuido a una persona.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Veredictos y recursos',objective:'Habla de una decisión judicial y de la posibilidad de recurrirla.',grammar:'Un verdict comunica la decisión; faire appel permite solicitar que se revise una resolución.',fresh:[9,10,11],review:[5,8]}
],[
[0,'Describe qué institución examina un caso y quién dirige la audiencia.','Incluye «un tribunal» y «un juge».','Le tribunal examine le dossier et le juge dirige l’audience.'],
[6,'Explica por qué un testigo puede ser importante en un juicio.','Usa «un témoin» y «une preuve».','Le témoignage peut apporter une preuve importante pendant le procès.'],
[8,'Explica qué puede hacer una persona después de sufrir un delito.','Usa «porter plainte» y una referencia temporal.','La victime peut porter plainte après avoir signalé les faits à la police.'],
[11,'Describe qué opción existe si una parte no acepta una decisión judicial.','Incluye «faire appel» y «un verdict».','La défense peut faire appel si elle conteste le verdict rendu par le tribunal.']
]);
const u17=[
v('fr_b1_u17_v01','une chaîne d’approvisionnement','una cadena de suministro','La chaîne d’approvisionnement relie plusieurs entreprises.','La cadena de suministro conecta varias empresas.'),
v('fr_b1_u17_v02','une matière première','una materia prima','Le bois est une matière première utilisée dans cette usine.','La madera es una materia prima utilizada en esta fábrica.'),
v('fr_b1_u17_v03','un fournisseur','un proveedor','Le fournisseur livre les pièces chaque semaine.','El proveedor entrega las piezas cada semana.'),
v('fr_b1_u17_v04','un entrepôt','un almacén / depósito','Les produits sont conservés dans un entrepôt.','Los productos se almacenan en un depósito.'),
v('fr_b1_u17_v05','un stock','un inventario / existencias','Le stock doit être vérifié avant la commande.','Las existencias deben revisarse antes del pedido.'),
v('fr_b1_u17_v06','une pénurie','una escasez','Une pénurie de composants ralentit la production.','La escasez de componentes ralentiza la producción.'),
v('fr_b1_u17_v07','une commande','un pedido','La commande sera préparée cet après-midi.','El pedido se preparará esta tarde.'),
v('fr_b1_u17_v08','une livraison','una entrega','La livraison est prévue pour vendredi.','La entrega está prevista para el viernes.'),
v('fr_b1_u17_v09','un contrôle qualité','un control de calidad','Chaque produit passe par un contrôle qualité.','Cada producto pasa por un control de calidad.'),
v('fr_b1_u17_v10','une production en série','una producción en serie','La production en série réduit le temps de fabrication.','La producción en serie reduce el tiempo de fabricación.'),
v('fr_b1_u17_v11','un coût de fabrication','un costo de fabricación','Le coût de fabrication dépend des matériaux.','El costo de fabricación depende de los materiales.'),
v('fr_b1_u17_v12','une usine','una fábrica','Cette usine transforme les matières premières.','Esta fábrica transforma las materias primas.')
];
const unit17=makeUnit(17,'Industria y cadenas de suministro','Explica cómo circulan las materias primas y los productos, describe el almacenamiento y la fabricación, y analiza retrasos o escasez.','La voz pasiva describe procesos: les produits sont stockés, la commande sera préparée. Les connecteurs d’abord, ensuite, tandis que y finalement organizan las etapas de una cadena logística.','Une matière première se transforma durante la fabricación; un produit fini puede almacenarse antes de la livraison. Une pénurie describe una falta importante, no un simple retraso.',u17,[
{title:'Lección 1: Redes de suministro',objective:'Explica cómo se conectan empresas y proveedores.',grammar:'Une chaîne d’approvisionnement reúne las etapas y actores que permiten obtener y distribuir un producto.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Almacenamiento y existencias',objective:'Describe dónde se guardan los productos y cómo se controla el inventario.',grammar:'Un entrepôt es un lugar de almacenamiento; un stock representa las existencias disponibles.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Escasez y pedidos',objective:'Explica cómo una escasez afecta los pedidos.',grammar:'Une pénurie puede limitar la producción; une commande identifica los productos solicitados.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Entregas y calidad',objective:'Habla de los plazos de entrega y de la revisión de productos.',grammar:'Une livraison corresponde a la entrega; un contrôle qualité verifica que el producto cumpla los criterios.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Fabricación y costos',objective:'Describe la fabricación en serie y algunos factores que influyen en su costo.',grammar:'Une production en série repite un proceso de fabricación; un coût de fabrication depende de materiales y organización.',fresh:[9,10,11],review:[5,8]}
],[
[0,'Explica qué etapas conecta una cadena de suministro.','Usa «une chaîne d’approvisionnement» y menciona empresas.','Une chaîne d’approvisionnement relie les fournisseurs, les usines et les distributeurs.'],
[5,'Describe qué puede ocurrir cuando faltan componentes necesarios.','Incluye «une pénurie» y una consecuencia.','Une pénurie de composants peut ralentir la production et retarder les livraisons.'],
[8,'Explica cómo se comprueba la calidad de un producto.','Usa «un contrôle qualité» y un verbo de proceso.','Chaque produit passe par un contrôle qualité avant d’être envoyé au client.'],
[10,'Describe dos factores que pueden cambiar el costo de fabricación.','Incluye «un coût de fabrication» y una causa.','Le coût de fabrication dépend du prix des matières premières et de l’énergie.']
]);
const u18=[
v('fr_b1_u18_v01','une exploitation agricole','una explotación agrícola','Cette exploitation agricole produit des céréales.','Esta explotación agrícola produce cereales.'),
v('fr_b1_u18_v02','un agriculteur','un agricultor','L’agriculteur prépare les champs avant les semis.','El agricultor prepara los campos antes de la siembra.'),
v('fr_b1_u18_v03','une récolte','una cosecha','La récolte commence à la fin de l’été.','La cosecha comienza al final del verano.'),
v('fr_b1_u18_v04','une semence','una semilla para siembra','Les semences sont sélectionnées avant la plantation.','Las semillas se seleccionan antes de la siembra.'),
v('fr_b1_u18_v05','un engrais','un fertilizante / abono','Un engrais adapté peut améliorer la qualité du sol.','Un fertilizante adecuado puede mejorar la calidad del suelo.'),
v('fr_b1_u18_v06','l’irrigation','el riego','L’irrigation permet de fournir de l’eau aux cultures.','El riego permite suministrar agua a los cultivos.'),
v('fr_b1_u18_v07','un sol fertile','un suelo fértil','Un sol fertile favorise le développement des plantes.','Un suelo fértil favorece el desarrollo de las plantas.'),
v('fr_b1_u18_v08','une culture vivrière','un cultivo alimentario','Le maïs est une culture vivrière dans cette région.','El maíz es un cultivo alimentario en esta región.'),
v('fr_b1_u18_v09','l’agriculture biologique','la agricultura ecológica','L’agriculture biologique limite certains produits chimiques.','La agricultura ecológica limita ciertos productos químicos.'),
v('fr_b1_u18_v10','la sécurité alimentaire','la seguridad alimentaria','La sécurité alimentaire dépend de plusieurs facteurs.','La seguridad alimentaria depende de varios factores.'),
v('fr_b1_u18_v11','un circuit court','un circuito corto de distribución','Un circuit court rapproche les producteurs des consommateurs.','Un circuito corto acerca a los productores a los consumidores.'),
v('fr_b1_u18_v12','un produit local','un producto local','Le marché propose un produit local de saison.','El mercado ofrece un producto local de temporada.')
];
const unit18=makeUnit(18,'Agricultura y seguridad alimentaria','Describe las actividades agrícolas, explica cómo se producen los alimentos y analiza las condiciones necesarias para garantizar su disponibilidad.','Les expressions dépendre de y contribuer à permiten explicar factores y efectos. Le conditionnel puede formular recomendaciones: il faudrait préserver les sols. La voix passive describe operaciones agrícolas sin destacar al agente.','Une récolte es el resultado de recoger un cultivo; une semence se planta para producirlo. La sécurité alimentaire se refiere al acceso estable a alimentos suficientes y adecuados, no solo a su producción.',u18,[
{title:'Lección 1: Explotaciones y agricultores',objective:'Identifica los lugares y las personas que producen alimentos.',grammar:'Une exploitation agricole es una unidad de producción; un agriculteur organiza las actividades del campo.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Semillas y fertilidad',objective:'Describe los elementos que permiten iniciar un cultivo y cuidar el suelo.',grammar:'Une semence permite iniciar un cultivo; un engrais aporta nutrientes y un sol fertile favorece el crecimiento.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Agua y cultivos',objective:'Explica cómo se suministra agua a los cultivos y qué alimentos se producen.',grammar:'L’irrigation aporta agua cuando es necesario; une culture vivrière produce alimentos destinados al consumo.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Métodos de producción',objective:'Compara prácticas de agricultura ecológica y sus efectos posibles.',grammar:'L’agriculture biologique sigue normas específicas para la producción; los conectores de causa explican sus objetivos y límites.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Acceso y distribución de alimentos',objective:'Explica qué factores contribuyen a la seguridad alimentaria y cómo se distribuyen los productos.',grammar:'La sécurité alimentaire depende de la disponibilidad y el acceso; un circuit court reduce intermediarios y puede acercar un produit local al consumidor.',fresh:[9,10,11],review:[5,8]}
],[
[0,'Describe qué produce una explotación agrícola y quién organiza el trabajo.','Incluye «une exploitation agricole» y «un agriculteur».','Une exploitation agricole produit des aliments et un agriculteur organise les travaux des champs.'],
[5,'Explica por qué el riego puede ser importante para los cultivos.','Usa «l’irrigation» y una condición climática.','L’irrigation est importante lorsque les pluies sont insuffisantes pour les cultures.'],
[8,'Compara una práctica de agricultura ecológica con otra forma de producción.','Incluye «l’agriculture biologique» y un contraste.','L’agriculture biologique limite certains produits chimiques, tandis que d’autres méthodes peuvent les utiliser.'],
[10,'Explica cómo un circuito corto puede beneficiar a productores y consumidores.','Usa «un circuit court» y «un produit local».','Un circuit court permet aux consommateurs d’acheter un produit local directement auprès des producteurs.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.fr=root.GUARDI_CURRICULUM_BLOCKS.fr||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1=root.GUARDI_CURRICULUM_BLOCKS.fr.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1['16-18']={units:[unit16,unit17,unit18]};
})(typeof window!=='undefined'?window:globalThis);
