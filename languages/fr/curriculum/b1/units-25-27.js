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
const u25=[
v('fr_b1_u25_v01','un produit défectueux','un producto defectuoso','Ce produit défectueux ne fonctionne plus après deux jours.','Este producto defectuoso dejó de funcionar después de dos días.'),
v('fr_b1_u25_v02','la garantie légale de conformité','la garantía legal de conformidad','La garantie légale de conformité protège l’acheteur dans les situations prévues par la loi.','La garantía legal de conformidad protege al comprador en las situaciones previstas por la ley.'),
v('fr_b1_u25_v03','une garantie commerciale','una garantía comercial','Le vendeur propose une garantie commerciale supplémentaire.','El vendedor ofrece una garantía comercial adicional.'),
v('fr_b1_u25_v04','un défaut de conformité','un defecto de conformidad','Un défaut de conformité peut rendre le produit différent de ce qui était annoncé.','Un defecto de conformidad puede hacer que el producto sea distinto de lo anunciado.'),
v('fr_b1_u25_v05','un vice caché','un vicio oculto','L’acheteuse découvre un vice caché après plusieurs semaines.','La compradora descubre un vicio oculto después de varias semanas.'),
v('fr_b1_u25_v06','un justificatif d’achat','un comprobante de compra','Le client présente un justificatif d’achat au service après-vente.','El cliente presenta un comprobante de compra al servicio posventa.'),
v('fr_b1_u25_v07','une réparation à la charge du vendeur','una reparación a cargo del vendedor','La réparation est à la charge du vendeur lorsque la garantie applicable le prévoit.','La reparación corre a cargo del vendedor cuando así lo establece la garantía aplicable.'),
v('fr_b1_u25_v08','un échange standard','un cambio por otro producto equivalente','Le magasin propose un échange standard du produit défectueux.','La tienda propone cambiar el producto defectuoso por otro equivalente.'),
v('fr_b1_u25_v09','un remboursement','un reembolso','Le client demande un remboursement après l’échec de la réparation.','El cliente solicita un reembolso después de que la reparación no haya funcionado.'),
v('fr_b1_u25_v10','un service après-vente','un servicio posventa','Le service après-vente examine la demande du client.','El servicio posventa examina la solicitud del cliente.'),
v('fr_b1_u25_v11','une réclamation écrite','una reclamación por escrito','Elle envoie une réclamation écrite pour expliquer le problème.','Ella envía una reclamación por escrito para explicar el problema.'),
v('fr_b1_u25_v12','un médiateur de la consommation','un mediador de consumo','Le médiateur de la consommation peut aider les parties à trouver une solution.','El mediador de consumo puede ayudar a las partes a encontrar una solución.')
];
const unit25=makeUnit(25,'Derechos del consumidor y garantías','Describe un problema con un producto, explica qué documentos puede presentar un comprador y compara posibles soluciones ante una falta de conformidad.','La voz pasiva y las construcciones être couvert par, être pris en charge y être à la charge de permiten explicar responsabilidades. Les verbes demander, proposer y obtenir sirven para presentar soluciones y reclamaciones.','La garantie légale de conformité y la garantie commerciale no son lo mismo. Las garantías, los plazos y los procedimientos dependen de la jurisdicción; los ejemplos de esta unidad toman como referencia el vocabulario del sistema francés, no una regla universal.',u25,[
{title:'Lección 1: Productos y garantías',objective:'Identifica un producto defectuoso y distingue las garantías disponibles.',grammar:'Un produit défectueux presenta un problema; la garantie légale de conformité y une garantie commerciale son dos tipos distintos de garantía.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Defectos y conformidad',objective:'Describe un defecto de conformidad y comprende qué puede ser un vicio oculto.',grammar:'Un défaut de conformité describe una diferencia respecto a lo acordado; un vice caché puede descubrirse después de la compra.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Comprobantes y reparación',objective:'Explica cómo se documenta una compra y quién puede asumir el coste de una reparación.',grammar:'Un justificatif d’achat ayuda a identificar la operación; une réparation à la charge du vendeur indica quién asume el coste.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Cambio y reembolso',objective:'Compara un cambio del producto con la posibilidad de solicitar un reembolso.',grammar:'Un échange standard sustituye el producto por otro equivalente; un remboursement devuelve el importe pagado según las condiciones aplicables.',fresh:[7,8],review:[3,5]},
{title:'Lección 5: Servicio posventa y mediación',objective:'Formula una reclamación y describe cómo puede intervenir el servicio posventa o la mediación.',grammar:'Un service après-vente examine la demande; une réclamation écrite deja constancia y un médiateur de la consommation puede facilitar el diálogo.',fresh:[9,10,11],review:[6,8]}
],[
[0,'Describe un producto defectuoso y explica qué solución solicita el comprador.','Incluye «un produit défectueux» y «un remboursement».','Le client signale un produit défectueux et demande un remboursement après la réparation.'],
[4,'Explica qué puede ocurrir cuando se descubre un defecto oculto.','Usa «un vice caché» y «un justificatif d’achat».','Après avoir découvert un vice caché, l’acheteuse présente un justificatif d’achat.'],
[7,'Compara una reparación a cargo del vendedor con un cambio del producto.','Incluye «une réparation à la charge du vendeur» y «un échange standard».','Selon la garantie applicable, une réparation à la charge du vendeur ou un échange standard peut être proposé.'],
[10,'Explica cómo presentar una reclamación y quién puede ayudar a resolver el desacuerdo.','Usa «une réclamation écrite» y «un médiateur de la consommation».','Le client envoie une réclamation écrite avant de contacter un médiateur de la consommation.']
]);
const u26=[
v('fr_b1_u26_v01','un contrat d’assurance','un contrato de seguro','Le contrat d’assurance précise les garanties et les exclusions.','El contrato de seguro precisa las coberturas y las exclusiones.'),
v('fr_b1_u26_v02','une prime d’assurance','una prima de seguro','La prime d’assurance est payée chaque année.','La prima de seguro se paga cada año.'),
v('fr_b1_u26_v03','une franchise d’assurance','una franquicia del seguro','La franchise d’assurance reste à la charge de l’assuré selon le contrat.','La franquicia del seguro queda a cargo del asegurado según el contrato.'),
v('fr_b1_u26_v04','déclarer un sinistre','declarar un siniestro','L’assuré doit déclarer un sinistre à son assureur.','El asegurado debe declarar un siniestro a su aseguradora.'),
v('fr_b1_u26_v05','un constat amiable','una declaración amistosa de accidente','Les conducteurs remplissent un constat amiable après l’accident.','Los conductores rellenan una declaración amistosa después del accidente.'),
v('fr_b1_u26_v06','un expert en assurance','un perito de seguros','Un expert en assurance examine les dommages.','Un perito de seguros examina los daños.'),
v('fr_b1_u26_v07','un rapport d’expertise','un informe pericial','Le rapport d’expertise décrit les dégâts constatés.','El informe pericial describe los daños observados.'),
v('fr_b1_u26_v08','une indemnisation','una indemnización','L’indemnisation dépend des garanties prévues au contrat.','La indemnización depende de las coberturas previstas en el contrato.'),
v('fr_b1_u26_v09','une exclusion de garantie','una exclusión de cobertura','Une exclusion de garantie limite les situations couvertes.','Una exclusión de cobertura limita las situaciones cubiertas.'),
v('fr_b1_u26_v10','un dommage matériel','un daño material','La tempête a causé un dommage matériel au garage.','La tormenta causó un daño material en el garaje.'),
v('fr_b1_u26_v11','un dégât des eaux','un daño por agua','Un dégât des eaux a abîmé le plafond.','Un daño por agua deterioró el techo.'),
v('fr_b1_u26_v12','un délai de déclaration','un plazo de declaración','Le délai de déclaration est indiqué dans le contrat.','El plazo de declaración está indicado en el contrato.')
];
const unit26=makeUnit(26,'Seguros y declaración de siniestros','Explica los elementos básicos de un contrato de seguro, describe cómo comunicar un siniestro y presenta el papel de la peritación y de la indemnización.','Les expressions en cas de y selon le contrat introducen condiciones y límites. Le conditionnel permet de formular hipótesis: l’assureur pourrait demander un rapport d’expertise.','Une assurance ne couvre pas automatiquement tous les dommages. La franchise, les exclusions, les garanties et les délais dépendent du contrat et des règles applicables; no se presentan aquí como asesoramiento jurídico.',u26,[
{title:'Lección 1: Contrato y prima',objective:'Identifica el contrato de seguro, la prima y la franquicia.',grammar:'Un contrat d’assurance enumera las garantías; une prime d’assurance es el importe pagado y une franchise d’assurance puede quedar a cargo del asegurado.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Comunicar un siniestro',objective:'Describe cómo se declara un siniestro y cuándo se utiliza un documento amistoso.',grammar:'Déclarer un sinistre comunica el hecho a la aseguradora; un constat amiable recoge información sobre un accidente.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Peritaje y daños',objective:'Explica quién examina los daños y qué contiene un informe pericial.',grammar:'Un expert en assurance examina los daños y un rapport d’expertise presenta sus observaciones.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Cobertura e indemnización',objective:'Explica de qué puede depender una indemnización y qué limita una cobertura.',grammar:'Une indemnisation depende de las garantías; une exclusion de garantie señala una situación que el contrato deja fuera.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Daños y plazos',objective:'Describe daños materiales y por agua, y localiza el plazo para declarar el siniestro.',grammar:'Un dommage matériel afecta a un bien; un dégât des eaux se relaciona con agua y un délai de déclaration fija el plazo indicado.',fresh:[9,10,11],review:[5,7,8]}
],[
[0,'Explica qué información se encuentra en un contrato de seguro y qué importe se paga.','Incluye «un contrat d’assurance» y «une prime d’assurance».','Le contrat d’assurance précise les garanties et l’assuré paie une prime d’assurance.'],
[3,'Describe qué hace una persona después de un accidente para informar a la aseguradora.','Usa «déclarer un sinistre» y «un constat amiable».','Après l’accident, les conducteurs remplissent un constat amiable et déclarent le sinistre.'],
[6,'Explica cómo se evalúan los daños antes de estudiar una indemnización.','Incluye «un expert en assurance» y «un rapport d’expertise».','Un expert en assurance examine les dégâts et rédige un rapport d’expertise.'],
[10,'Describe un daño por agua y explica por qué hay que revisar el plazo de declaración.','Usa «un dégât des eaux» y «un délai de déclaration».','Après un dégât des eaux, l’assuré vérifie le délai de déclaration prévu au contrat.']
]);
const u27=[
v('fr_b1_u27_v01','un avis d’imposition','un aviso de liquidación de impuestos','L’avis d’imposition récapitule le montant de l’impôt calculé.','El aviso de liquidación resume el importe del impuesto calculado.'),
v('fr_b1_u27_v02','une déclaration de revenus','una declaración de ingresos','Chaque année, le contribuable vérifie sa déclaration de revenus.','Cada año, el contribuyente revisa su declaración de ingresos.'),
v('fr_b1_u27_v03','un foyer fiscal','una unidad familiar a efectos fiscales','Les membres d’un foyer fiscal peuvent être pris en compte ensemble selon les règles applicables.','Los miembros de una unidad fiscal pueden contabilizarse conjuntamente según las reglas aplicables.'),
v('fr_b1_u27_v04','le prélèvement à la source','la retención en origen','Le prélèvement à la source est retenu directement sur certains revenus.','La retención en origen se descuenta directamente de determinados ingresos.'),
v('fr_b1_u27_v05','un revenu imposable','un ingreso imponible','Le revenu imposable sert de base au calcul de l’impôt.','El ingreso imponible sirve de base para calcular el impuesto.'),
v('fr_b1_u27_v06','une tranche d’imposition','un tramo impositivo','Chaque tranche d’imposition correspond à une partie du revenu.','Cada tramo impositivo corresponde a una parte de los ingresos.'),
v('fr_b1_u27_v07','un taux marginal d’imposition','una tasa marginal de imposición','Le taux marginal d’imposition s’applique à la dernière tranche atteinte.','La tasa marginal de imposición se aplica al último tramo alcanzado.'),
v('fr_b1_u27_v08','un crédit d’impôt','un crédito fiscal','Un crédit d’impôt peut réduire l’impôt dû ou donner lieu à un remboursement selon les règles.','Un crédito fiscal puede reducir el impuesto adeudado o dar lugar a un reembolso según las reglas.'),
v('fr_b1_u27_v09','une déduction fiscale','una deducción fiscal','Une déduction fiscale diminue le revenu soumis à l’impôt.','Una deducción fiscal disminuye los ingresos sujetos a impuestos.'),
v('fr_b1_u27_v10','la taxe foncière','el impuesto sobre bienes inmuebles','La taxe foncière concerne les propriétaires de biens immobiliers en France.','El impuesto sobre bienes inmuebles concierne a los propietarios de inmuebles en Francia.'),
v('fr_b1_u27_v11','le budget de l’État','el presupuesto del Estado','Le budget de l’État prévoit les recettes et les dépenses publiques.','El presupuesto del Estado prevé los ingresos y los gastos públicos.'),
v('fr_b1_u27_v12','une dépense publique','un gasto público','Une dépense publique peut financer des services collectifs.','Un gasto público puede financiar servicios colectivos.')
];
const unit27=makeUnit(27,'Fiscalidad cotidiana y presupuesto público','Comprende vocabulario fiscal frecuente, explica de forma sencilla cómo se presenta una declaración y distingue algunos mecanismos de cálculo de impuestos y de gasto público.','Les expressions être soumis à, servir de base à y s’appliquer à permiten describir relaciones fiscales. Les connecteurs donc, ainsi que et en revanche ayudan a explicar causas, resultados y diferencias.','Les règles fiscales varient selon le pays et l’année. Le prélèvement à la source, la taxe foncière y otras expresiones se presentan en el contexto francés; el taux marginal d’imposition no significa que ese porcentaje se aplique a todos los ingresos.',u27,[
{title:'Lección 1: Declaraciones y documentos',objective:'Reconoce los documentos fiscales y explica para qué sirve una declaración de ingresos.',grammar:'Une déclaration de revenus reúne información declarada; un avis d’imposition presenta el resultado del cálculo fiscal.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Unidad fiscal y retenciones',objective:'Describe qué significa un hogar fiscal y cómo funciona una retención en origen.',grammar:'Un foyer fiscal agrupa a las personas consideradas conjuntamente según las reglas; le prélèvement à la source se descuenta directamente de ciertos ingresos.',fresh:[3],review:[0,1]},
{title:'Lección 3: Ingresos y tramos',objective:'Distingue ingresos imponibles, tramos y tasa marginal.',grammar:'Un revenu imposable sirve de base al cálculo; une tranche d’imposition corresponde a una parte y le taux marginal se aplica al último tramo alcanzado.',fresh:[4,5,6],review:[2,3]},
{title:'Lección 4: Créditos y deducciones',objective:'Compara un crédito fiscal con una deducción fiscal.',grammar:'Un crédit d’impôt puede reducir el impuesto debido o generar un reembolso; une déduction fiscale reduce la base de ingresos imponibles.',fresh:[7,8],review:[4,6]},
{title:'Lección 5: Impuestos y gasto público',objective:'Identifica un impuesto inmobiliario y explica la relación entre presupuesto e inversión pública.',grammar:'La taxe foncière es un impuesto francés relacionado con la propiedad inmobiliaria; le budget de l’État organiza recursos y une dépense publique financia servicios.',fresh:[9,10,11],review:[5,7,8]}
],[
[0,'Explica qué documento resume el resultado del cálculo de impuestos y qué información se declara.','Incluye «un avis d’imposition» y «une déclaration de revenus».','Le contribuable vérifie sa déclaration de revenus puis consulte son avis d’imposition.'],
[3,'Describe cómo se descuenta una parte del impuesto de ciertos ingresos.','Usa «le prélèvement à la source» y «un revenu imposable».','Le prélèvement à la source est calculé à partir des revenus concernés.'],
[6,'Explica la diferencia entre un tramo impositivo y una tasa marginal.','Incluye «une tranche d’imposition» y «un taux marginal d’imposition».','Une tranche d’imposition correspond à une partie du revenu, tandis que le taux marginal s’applique à la dernière tranche atteinte.'],
[10,'Describe cómo se relacionan el presupuesto del Estado y los servicios colectivos.','Usa «le budget de l’État» y «une dépense publique».','Le budget de l’État prévoit une dépense publique pour financer certains services collectifs.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.fr=root.GUARDI_CURRICULUM_BLOCKS.fr||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1=root.GUARDI_CURRICULUM_BLOCKS.fr.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1['25-27']={units:[unit25,unit26,unit27]};
})(typeof window!=='undefined'?window:globalThis);
