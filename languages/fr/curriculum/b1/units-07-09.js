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
  const pool=[...d.fresh,...d.review];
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
const u7=[
v('fr_b1_u7_v01','un plan d’urbanisme','un plan urbanístico','Ce plan d’urbanisme prévoit de nouveaux logements et des espaces publics.','Este plan urbanístico prevé nuevas viviendas y espacios públicos.'),
v('fr_b1_u7_v02','un aménagement urbain','un acondicionamiento urbano','Un aménagement urbain bien conçu facilite les déplacements quotidiens.','Un acondicionamiento urbano bien diseñado facilita los desplazamientos cotidianos.'),
v('fr_b1_u7_v03','un espace vert','una zona verde','La mairie veut créer un espace vert près de la gare.','El ayuntamiento quiere crear una zona verde cerca de la estación.'),
v('fr_b1_u7_v04','une zone piétonne','una zona peatonal','Cette zone piétonne réduit le bruit dans le centre-ville.','Esta zona peatonal reduce el ruido en el centro.'),
v('fr_b1_u7_v05','une infrastructure publique','una infraestructura pública','Une infrastructure publique doit répondre aux besoins des habitants.','Una infraestructura pública debe responder a las necesidades de los habitantes.'),
v('fr_b1_u7_v06','un chantier','una obra / un sitio de construcción','Le chantier devrait se terminer avant l’été.','La obra debería terminar antes del verano.'),
v('fr_b1_u7_v07','la densité urbaine','la densidad urbana','La densité urbaine augmente dans ce secteur.','La densidad urbana aumenta en este sector.'),
v('fr_b1_u7_v08','un réseau de pistes cyclables','una red de carriles bici','Un réseau de pistes cyclables relie les quartiers périphériques.','Una red de carriles bici conecta los barrios periféricos.'),
v('fr_b1_u7_v09','favoriser les déplacements doux','fomentar la movilidad sostenible','La ville souhaite favoriser les déplacements doux.','La ciudad desea fomentar la movilidad sostenible.'),
v('fr_b1_u7_v10','une circulation fluide','una circulación fluida','Une circulation fluide réduit le temps de trajet.','Una circulación fluida reduce el tiempo de viaje.'),
v('fr_b1_u7_v11','un accès aux services','un acceso a los servicios','Un accès aux services reste essentiel pour les personnes âgées.','El acceso a los servicios sigue siendo esencial para las personas mayores.'),
v('fr_b1_u7_v12','réaménager','remodelar / reorganizar','La municipalité prévoit de réaménager la place centrale.','El municipio prevé remodelar la plaza central.')
];
const unit7=makeUnit(7,'Urbanismo y movilidad sostenible','Describe cómo se organiza una ciudad, cómo se diseñan los espacios públicos y qué medidas mejoran los desplazamientos de sus habitantes.','Les pronoms relatifs qui, que y dont permiten precisar el papel de un espacio o una infraestructura. Afin de + infinitivo expresa el objetivo de un proyecto; les constructions avec permettre de y favoriser ayudan a explicar sus efectos.','Un aménagement urbain describe la organización o mejora de un espacio; réaménager implica modificar su distribución o su uso. Les déplacements doux priorizan caminar y medios de movilidad no motorizados.',u7,[
{title:'Lección 1: Planificación urbana',objective:'Explica qué prevé un plan para transformar una ciudad.',grammar:'Un plan d’urbanisme organiza el desarrollo urbano; un aménagement urbain describe cómo se adapta un espacio.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Espacios públicos',objective:'Describe zonas diseñadas para el bienestar de los habitantes.',grammar:'Un espace vert ofrece una zona natural; une zone piétonne reserva una vía para quienes caminan.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Infraestructuras y obras',objective:'Habla de infraestructuras públicas y proyectos de construcción.',grammar:'Une infrastructure publique responde a una necesidad colectiva; un chantier es el lugar donde se realizan las obras.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Movilidad ciclista',objective:'Explica cómo una red de carriles bici conecta diferentes zonas.',grammar:'Un réseau de pistes cyclables facilita los desplazamientos; favoriser les déplacements doux expresa una política de movilidad.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Circulación y servicios',objective:'Describe el efecto de un proyecto sobre el tráfico y el acceso a servicios.',grammar:'Une circulation fluide reduce los retrasos; réaménager cambia la organización de un espacio.',fresh:[9,10,11],review:[5,8]}
],[
[1,'Explica cómo un proyecto urbano puede facilitar la vida diaria.','Incluye «un aménagement urbain» y un beneficio concreto.','Un aménagement urbain bien conçu facilite les déplacements quotidiens et améliore la vie du quartier.'],
[4,'Describe una infraestructura que responda a una necesidad colectiva.','Usa «une infrastructure publique» y explica su función.','Une infrastructure publique doit répondre aux besoins des habitants de toute la ville.'],
[8,'Propón una medida para mejorar la movilidad en una ciudad.','Usa «favoriser les déplacements doux» y da un ejemplo.','La ville souhaite favoriser les déplacements doux en créant de nouvelles pistes cyclables.'],
[11,'Explica qué cambio se hará en un espacio público.','Usa «réaménager» y menciona el lugar.','La municipalité prévoit de réaménager la place centrale pour créer un espace plus accessible.']
]);
const u8=[
v('fr_b1_u8_v01','le pouvoir d’achat','el poder adquisitivo','Le pouvoir d’achat diminue lorsque les prix augmentent plus vite que les revenus.','El poder adquisitivo disminuye cuando los precios aumentan más rápido que los ingresos.'),
v('fr_b1_u8_v02','le coût de la vie','el costo de vida','Le coût de la vie varie selon les régions.','El costo de vida varía según las regiones.'),
v('fr_b1_u8_v03','une hausse des prix','un aumento de los precios','Une hausse des prix touche particulièrement les familles.','Un aumento de los precios afecta especialmente a las familias.'),
v('fr_b1_u8_v04','une baisse des revenus','una disminución de los ingresos','Une baisse des revenus oblige certains ménages à réduire leurs dépenses.','Una disminución de los ingresos obliga a algunos hogares a reducir sus gastos.'),
v('fr_b1_u8_v05','un budget prévisionnel','un presupuesto previsto','Un budget prévisionnel permet d’anticiper les dépenses.','Un presupuesto previsto permite anticipar los gastos.'),
v('fr_b1_u8_v06','un taux d’intérêt','una tasa de interés','Le taux d’intérêt influence le coût total d’un emprunt.','La tasa de interés influye en el costo total de un préstamo.'),
v('fr_b1_u8_v07','un prêt à taux fixe','un préstamo a tasa fija','Un prêt à taux fixe facilite la planification du remboursement.','Un préstamo a tasa fija facilita la planificación del reembolso.'),
v('fr_b1_u8_v08','une dépense imprévue','un gasto imprevisto','Une dépense imprévue peut déséquilibrer le budget.','Un gasto imprevisto puede desequilibrar el presupuesto.'),
v('fr_b1_u8_v09','épargner régulièrement','ahorrar con regularidad','Il est important d’épargner régulièrement, même de petites sommes.','Es importante ahorrar con regularidad, incluso pequeñas cantidades.'),
v('fr_b1_u8_v10','rembourser un prêt','devolver un préstamo','Elle doit rembourser un prêt sur plusieurs années.','Ella debe devolver un préstamo durante varios años.'),
v('fr_b1_u8_v11','une aide financière','una ayuda económica','Une aide financière peut soutenir les ménages modestes.','Una ayuda económica puede apoyar a los hogares modestos.'),
v('fr_b1_u8_v12','un revenu disponible','un ingreso disponible','Le revenu disponible dépend des revenus et des charges.','El ingreso disponible depende de los ingresos y las cargas.')
];
const unit8=makeUnit(8,'Economía cotidiana y poder adquisitivo','Analiza cómo cambian los presupuestos familiares, explica el efecto de los precios y describe decisiones de ahorro y crédito.','Si + présent puede presentar una condición real; si + imparfait seguido del conditionnel expresa una hipótesis. Les expressions de conséquence permiten explicar cómo un cambio de ingresos o de tasas afecta un presupuesto.','Le pouvoir d’achat no es el salario: representa lo que una persona puede comprar con sus ingresos. Un taux d’intérêt influye en el costo del crédito, mientras que le revenu disponible considera también las cargas.',u8,[
{title:'Lección 1: Poder adquisitivo y precios',objective:'Explica cómo los precios afectan la capacidad de compra.',grammar:'Le pouvoir d’achat describe la capacidad de compra; une hausse des prix reduce esa capacidad si los ingresos no aumentan al mismo ritmo.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Ingresos y presupuesto',objective:'Describe cómo una variación de ingresos modifica el presupuesto.',grammar:'Une baisse des revenus puede obligar a ajustar los gastos; un budget prévisionnel ayuda a anticiparlos.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Intereses y préstamos',objective:'Explica cómo una tasa de interés afecta el costo de un crédito.',grammar:'Un taux d’intérêt determina parte del costo del préstamo; un prêt à taux fixe mantiene estable la tasa acordada.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Gastos y ahorro',objective:'Habla de gastos inesperados y hábitos de ahorro.',grammar:'Une dépense imprévue puede desequilibrar un presupuesto; épargner régulièrement permite crear una reserva.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Reembolsos y ayudas',objective:'Describe cómo se devuelve un préstamo y cuándo puede ser útil una ayuda.',grammar:'Rembourser un prêt describe la devolución del crédito; une aide financière puede complementar el revenu disponible.',fresh:[9,10,11],review:[5,8]}
],[
[0,'Explica por qué puede disminuir el poder adquisitivo de una familia.','Compara el aumento de los precios con los ingresos.','Le pouvoir d’achat diminue lorsque les prix augmentent plus vite que les revenus.'],
[4,'Prepara una frase sobre cómo anticipar los gastos de un hogar.','Usa «un budget prévisionnel» y el verbo «permettre».','Un budget prévisionnel permet d’anticiper les dépenses et de mieux organiser les paiements.'],
[8,'Describe un hábito de ahorro realista.','Usa «épargner régulièrement» y menciona pequeñas cantidades.','Il est important d’épargner régulièrement, même de petites sommes chaque mois.'],
[11,'Explica qué determina el dinero disponible de una familia.','Incluye «un revenu disponible» y sus dos factores.','Le revenu disponible dépend des revenus et des charges du ménage.']
]);
const u9=[
v('fr_b1_u9_v01','un bâtiment historique','un edificio histórico','Ce bâtiment historique accueille aujourd’hui un musée.','Este edificio histórico alberga hoy un museo.'),
v('fr_b1_u9_v02','une façade','una fachada','La façade a été restaurée avec des matériaux traditionnels.','La fachada fue restaurada con materiales tradicionales.'),
v('fr_b1_u9_v03','un monument classé','un monument protegido','Un monument classé bénéficie d’une protection particulière.','Un monument protegido se beneficia de una protección especial.'),
v('fr_b1_u9_v04','une restauration','una restauración','La restauration de l’édifice durera plusieurs mois.','La restauración del edificio durará varios meses.'),
v('fr_b1_u9_v05','un architecte','un arquitecto','L’architecte présente un nouveau projet au conseil municipal.','El arquitecto presenta un nuevo proyecto al ayuntamiento.'),
v('fr_b1_u9_v06','un plan de construction','un plano de construcción','Le plan de construction respecte les normes de sécurité.','El plano de construcción respeta las normas de seguridad.'),
v('fr_b1_u9_v07','un matériau durable','un material duradero','Un matériau durable résiste mieux aux conditions climatiques.','Un material duradero resiste mejor las condiciones climáticas.'),
v('fr_b1_u9_v08','préserver le patrimoine','preservar el patrimonio','Il faut préserver le patrimoine pour les générations futures.','Hay que preservar el patrimonio para las generaciones futuras.'),
v('fr_b1_u9_v09','un permis de construire','un permiso de construcción','Le permis de construire a été délivré la semaine dernière.','El permiso de construcción fue concedido la semana pasada.'),
v('fr_b1_u9_v10','une structure porteuse','una estructura de soporte','La structure porteuse doit être renforcée avant les travaux.','La estructura de soporte debe reforzarse antes de las obras.'),
v('fr_b1_u9_v11','une rénovation énergétique','una renovación energética','Une rénovation énergétique réduit la consommation du bâtiment.','Una renovación energética reduce el consumo del edificio.'),
v('fr_b1_u9_v12','un site protégé','un sitio protegido','Le site protégé ne peut pas être modifié librement.','El sitio protegido no puede modificarse libremente.')
];
const unit9=makeUnit(9,'Arquitectura y conservación del patrimonio','Describe edificios históricos, explica proyectos de restauración y presenta las normas que protegen construcciones y lugares de valor cultural.','La voix passive permite destacar la obra o el edificio en lugar de quien realiza la acción. Les relatives avec dont y lequel precisan características; avant de + infinitivo organiza las acciones previas a una obra.','Un monument classé recibe protección oficial; un site protégé puede incluir un conjunto más amplio. Une restauration conserva o recupera un edificio, mientras que une rénovation puede modernizarlo.',u9,[
{title:'Lección 1: Edificios y fachadas',objective:'Describe un edificio histórico y sus elementos exteriores.',grammar:'Un bâtiment historique tiene valor cultural o arquitectónico; une façade es la parte exterior visible del edificio.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Restauración y arquitectura',objective:'Habla de la restauración de un edificio y del trabajo de un arquitecto.',grammar:'Une restauration recupera un edificio; un architecte prepara y coordina un proyecto arquitectónico.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Planes y materiales',objective:'Explica cómo se prepara una obra y se eligen sus materiales.',grammar:'Un plan de construction presenta el proyecto; un matériau durable busca resistir y reducir el impacto a largo plazo.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Patrimonio y permisos',objective:'Describe por qué se protege un edificio y qué autorización requiere una obra.',grammar:'Préserver le patrimoine protege bienes culturales; un permis de construire autoriza determinadas obras.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Estructuras y renovación',objective:'Explica qué partes deben reforzarse y cómo mejorar la eficiencia de un edificio.',grammar:'Une structure porteuse sostiene el edificio; une rénovation énergétique busca reducir su consumo.',fresh:[9,10,11],review:[5,8]}
],[
[1,'Describe una intervención en la fachada de un edificio histórico.','Usa «une façade» y una construcción pasiva.','La façade a été restaurée avec des matériaux traditionnels pour préserver son apparence.'],
[4,'Explica qué presenta un arquitecto antes de iniciar una obra.','Incluye «un architecte» y «un projet».','L’architecte présente un nouveau projet au conseil municipal avant le début des travaux.'],
[7,'Explica por qué es importante conservar un edificio antiguo.','Usa «préserver le patrimoine» y menciona a las generaciones futuras.','Il faut préserver le patrimoine pour transmettre ces bâtiments aux générations futures.'],
[10,'Propón una mejora para reducir el consumo de un edificio.','Usa «une rénovation énergétique» y explica su efecto.','Une rénovation énergétique réduit la consommation du bâtiment et améliore son efficacité.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.fr=root.GUARDI_CURRICULUM_BLOCKS.fr||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1=root.GUARDI_CURRICULUM_BLOCKS.fr.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1['07-09']={units:[unit7,unit8,unit9]};
})(typeof window!=='undefined'?window:globalThis);
