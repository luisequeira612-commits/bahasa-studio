(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const tr=w=>({vocabId:w.id,type:'translate_es_target',prompt:'Traduce «'+w.esp+'» al francés.',answer:w.target,answerLanguage:'fr',explanation:'Elige la expresión francesa que corresponde al contexto.'});
const mc=(w,d1,d2)=>({vocabId:w.id,type:'mc',prompt:'¿Qué significa «'+w.target+'»?',options:[w.esp,d1,d2],answer:0,explanation:'Relaciona la expresión con su significado contextual.'});
const order=w=>{const correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:w.id,type:'order',prompt:'Ordena las palabras para expresar «'+w.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye la frase con los tokens disponibles.'};};
const write=(w,prompt,hint,modelAnswer)=>({vocabId:w.id,type:'write',prompt,hint,modelAnswer,explanation:'Producción guiada; el modelo es una respuesta posible, no la única.'});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,vocab)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises:[...vocabIds,...reviewVocabIds].map(id=>tr(vocab.find(w=>w.id===id)))});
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
 const exercises=[
  ...[0,1,2,3].map(i=>tr(vocab[i])),
  mc(vocab[4],vocab[5].esp,vocab[6].esp),mc(vocab[5],vocab[6].esp,vocab[7].esp),
  mc(vocab[6],vocab[7].esp,vocab[8].esp),mc(vocab[7],vocab[8].esp,vocab[9].esp),
  ...[0,3,6,9].map(i=>order(vocab[i])),
  ...writing.map(([i,prompt,hint,answer])=>write(vocab[i],prompt,hint,answer))
 ];
 return {unitNumber:number,id:'fr_b1_u'+number,title,desc,grammar,trap,vocab,lessons,exercises};
};
const u40=[
v('fr_b1_u40_v01','mener une négociation','llevar una negociación','La médiatrice mène une négociation entre deux partenaires.','La mediadora lleva una negociación entre dos socios.'),
v('fr_b1_u40_v02','une condition préalable','una condición previa','Une condition préalable doit être acceptée avant de poursuivre.','Una condición previa debe aceptarse antes de continuar.'),
v('fr_b1_u40_v03','faire une concession','hacer una concesión','Pour trouver un compromis, chaque partie doit faire une concession.','Para encontrar un compromiso, cada parte debe hacer una concesión.'),
v('fr_b1_u40_v04','trouver un terrain d’entente','encontrar un punto de acuerdo','Les partenaires trouvent un terrain d’entente après plusieurs échanges.','Los socios encuentran un punto de acuerdo después de varios intercambios.'),
v('fr_b1_u40_v05','défendre ses intérêts','defender sus intereses','Il est important de défendre ses intérêts sans ignorer ceux des autres.','Es importante defender los propios intereses sin ignorar los de los demás.'),
v('fr_b1_u40_v06','aboutir à un compromis','llegar a un compromiso','La discussion aboutit à un compromis acceptable pour les deux parties.','La discusión llega a un compromiso aceptable para ambas partes.'),
v('fr_b1_u40_v07','une marge de négociation','un margen de negociación','Il reste une marge de négociation sur le prix.','Todavía queda un margen de negociación sobre el precio.'),
v('fr_b1_u40_v08','poser ses conditions','establecer sus condiciones','Le fournisseur pose ses conditions avant de confirmer la livraison.','El proveedor establece sus condiciones antes de confirmar la entrega.'),
v('fr_b1_u40_v09','revoir une proposition','revisar una propuesta','Nous devons revoir une proposition qui ne répond pas aux besoins.','Debemos revisar una propuesta que no responde a las necesidades.'),
v('fr_b1_u40_v10','un engagement réciproque','un compromiso mutuo','Un engagement réciproque suppose des efforts des deux côtés.','Un compromiso mutuo supone esfuerzos de ambas partes.'),
v('fr_b1_u40_v11','négocier un délai','negociar un plazo','Les équipes négocient un délai supplémentaire pour terminer le projet.','Los equipos negocian un plazo adicional para terminar el proyecto.'),
v('fr_b1_u40_v12','maintenir sa position','mantener su postura','La responsable maintient sa position malgré les demandes de modification.','La responsable mantiene su postura a pesar de las solicitudes de modificación.')
];
const unit40=makeUnit(40,'Negociar condiciones y buscar compromisos','Explica cómo se prepara una negociación, se defienden intereses, se hacen concesiones y se llega a compromisos que ambas partes pueden aceptar.','Mener une négociation suppose de présenter ses intérêts et d’écouter ceux de l’autre partie. Faire une concession peut aider à trouver un terrain d’entente; aboutir à un compromis ne signifie pas que chaque partie obtient tout ce qu’elle souhaite.','Une condition préalable doit être remplie avant une autre étape. Une concession est un élément que l’on accepte de modifier; elle n’équivaut pas nécessairement à abandonner son objectif principal.',u40,[
{title:'Lección 1: Preparar la negociación',objective:'Identifica las condiciones previas y explica cómo se inicia una negociación.','grammar':'Mener une négociation consiste à organiser un échange entre des parties; une condition préalable doit être satisfaite avant de poursuivre.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Defender los intereses y buscar acuerdos',objective:'Explica cómo defender los propios intereses sin cerrar el diálogo.','grammar':'Défendre ses intérêts permet de présenter ses besoins; trouver un terrain d’entente suppose de reconnaître les priorités de l’autre partie.',fresh:[3,4],review:[0,1]},
{title:'Lección 3: Llegar a un compromiso',objective:'Describe cómo una concesión puede facilitar un compromiso aceptable.','grammar':'Faire une concession consiste à accepter une modification; aboutir à un compromis signifie trouver une solution que les parties peuvent accepter.',fresh:[5,6],review:[2,3]},
{title:'Lección 4: Revisar las condiciones',objective:'Explica cómo se presentan condiciones y cómo se modifica una propuesta.','grammar':'Poser ses conditions permet de préciser ce que l’on accepte; revoir une proposition consiste à la modifier après discussion.',fresh:[7,8],review:[4,5,6]},
{title:'Lección 5: Formalizar los compromisos',objective:'Describe los compromisos mutuos y la negociación de plazos.','grammar':'Un engagement réciproque implique les deux parties; négocier un délai permet d’adapter le calendrier tout en maintenant sa position.',fresh:[9,10,11],review:[1,7,8]}
],[
[0,'Explica cómo comienza una negociación entre dos organizaciones.','Incluye «mener une négociation» y «une condition préalable».','La médiatrice mène une négociation après avoir vérifié chaque condition préalable.'],
[4,'Describe cómo defender intereses sin impedir un acuerdo.','Usa «défendre ses intérêts» y «trouver un terrain d’entente».','Il faut défendre ses intérêts tout en cherchant un terrain d’entente avec l’autre partie.'],
[6,'Explica qué margen queda para modificar una propuesta.','Incluye «une marge de négociation» y «revoir une proposition».','Il reste une marge de négociation pour revoir une proposition avant la décision finale.'],
[11,'Describe cómo se negocia un plazo sin abandonar la postura principal.','Usa «négocier un délai» y «maintenir sa position».','Nous pouvons négocier un délai supplémentaire tout en maintenant notre position sur les priorités.']
]);
const u41=[
v('fr_b1_u41_v01','un conflit d’intérêts','un conflicto de intereses','Un conflit d’intérêts peut influencer une décision professionnelle.','Un conflicto de intereses puede influir en una decisión profesional.'),
v('fr_b1_u41_v02','un code de conduite','un código de conducta','Le code de conduite précise les règles à respecter.','El código de conducta precisa las reglas que deben respetarse.'),
v('fr_b1_u41_v03','agir en toute transparence','actuar con total transparencia','Agir en toute transparence renforce la confiance.','Actuar con total transparencia refuerza la confianza.'),
v('fr_b1_u41_v04','signaler un manquement','informar de un incumplimiento','Il faut signaler un manquement aux règles internes.','Hay que informar de un incumplimiento de las reglas internas.'),
v('fr_b1_u41_v05','préserver la confidentialité','preservar la confidencialidad','Les employés doivent préserver la confidentialité des informations sensibles.','Los empleados deben preservar la confidencialidad de la información sensible.'),
v('fr_b1_u41_v06','rendre compte de ses actions','dar cuenta de sus acciones','Le responsable doit rendre compte de ses actions.','La persona responsable debe dar cuenta de sus acciones.'),
v('fr_b1_u41_v07','une décision impartiale','una decisión imparcial','Une décision impartiale repose sur des critères identiques pour tous.','Una decisión imparcial se basa en criterios iguales para todos.'),
v('fr_b1_u41_v08','traiter les personnes équitablement','tratar a las personas con equidad','L’organisation s’engage à traiter les personnes équitablement.','La organización se compromete a tratar a las personas con equidad.'),
v('fr_b1_u41_v09','assumer les conséquences','asumir las consecuencias','Il faut assumer les conséquences de ses choix.','Hay que asumir las consecuencias de las propias decisiones.'),
v('fr_b1_u41_v10','prévenir les abus','prevenir los abusos','Des contrôles réguliers peuvent prévenir les abus.','Los controles regulares pueden prevenir los abusos.'),
v('fr_b1_u41_v11','un dilemme éthique','un dilema ético','Cette situation crée un dilemme éthique pour l’équipe.','Esta situación crea un dilema ético para el equipo.'),
v('fr_b1_u41_v12','faire preuve d’intégrité','actuar con integridad','Faire preuve d’intégrité signifie agir conformément à ses principes.','Actuar con integridad significa actuar de acuerdo con los propios principios.')
];
const unit41=makeUnit(41,'Ética y responsabilidad en las organizaciones','Describe situaciones que requieren transparencia, imparcialidad y responsabilidad y explica cómo se pueden prevenir los abusos y resolver dilemas éticos.','Un conflit d’intérêts peut influencer un jugement; un code de conduite précise les règles communes. Les expressions agir en toute transparence, rendre compte de ses actions et faire preuve d’intégrité décrivent des comportements responsables.','Un conflit d’intérêts n’est pas automatiquement une faute, mais il doit être identifié et géré. Préserver la confidentialité ne signifie pas cacher un manquement aux règles.',u41,[
{title:'Lección 1: Reconocer las situaciones delicadas',objective:'Identifica un conflicto de intereses y explica para qué sirve un código de conducta.','grammar':'Un conflit d’intérêts peut créer un risque de partialité; un code de conduite précise les règles qui encadrent les comportements.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Actuar con transparencia',objective:'Explica cómo se informa de un incumplimiento y cómo se protege la información sensible.','grammar':'Signaler un manquement consiste à informer les personnes compétentes; préserver la confidentialité protège les informations qui ne doivent pas être diffusées.',fresh:[3,4],review:[0,1]},
{title:'Lección 3: Dar cuenta de las decisiones',objective:'Describe cómo se explican las acciones y se toman decisiones imparciales.','grammar':'Rendre compte de ses actions signifie expliquer ce qui a été fait; une décision impartiale repose sur des critères qui ne favorisent personne.',fresh:[5,6],review:[2,3]},
{title:'Lección 4: Asumir las consecuencias y prevenir abusos',objective:'Explica cómo una organización puede asumir las consecuencias y prevenir conductas abusivas.','grammar':'Traiter les personnes équitablement consiste à appliquer des critères justes; prévenir les abus demande des règles et des contrôles adaptés.',fresh:[7,8,9],review:[4,5,6]},
{title:'Lección 5: Resolver un dilema ético',objective:'Presenta una situación difícil y explica cómo actuar con integridad.','grammar':'Un dilemme éthique oppose plusieurs valeurs ou obligations; faire preuve d’intégrité consiste à agir conformément à des principes responsables.',fresh:[10,11],review:[1,7,8,9]}
],[
[0,'Explica por qué una situación puede crear un conflicto de intereses.','Incluye «un conflit d’intérêts» y «un code de conduite».','Un conflit d’intérêts doit être examiné selon les règles du code de conduite.'],
[4,'Describe cómo proteger información sensible en una organización.','Usa «préserver la confidentialité» y «signaler un manquement».','Il faut préserver la confidentialité et signaler un manquement aux règles si nécessaire.'],
[7,'Explica por qué una decisión debe ser imparcial y equitativa.','Incluye «une décision impartiale» y «traiter les personnes équitablement».','Une décision impartiale permet de traiter les personnes équitablement selon les mêmes critères.'],
[11,'Describe cómo actuar cuando una situación plantea un dilema ético.','Usa «un dilemme éthique» y «faire preuve d’intégrité».','Face à un dilemme éthique, il faut faire preuve d’intégrité et expliquer son choix.']
]);
const u42=[
v('fr_b1_u42_v01','identifier un risque','identificar un riesgo','Il faut identifier un risque avant de commencer une activité.','Hay que identificar un riesgo antes de comenzar una actividad.'),
v('fr_b1_u42_v02','évaluer la probabilité','evaluar la probabilidad','L’équipe évalue la probabilité d’une panne.','El equipo evalúa la probabilidad de una avería.'),
v('fr_b1_u42_v03','mesurer les conséquences','medir las consecuencias','Nous devons mesurer les conséquences possibles d’un retard.','Debemos medir las posibles consecuencias de un retraso.'),
v('fr_b1_u42_v04','une mesure préventive','una medida preventiva','Une mesure préventive réduit les risques d’accident.','Una medida preventiva reduce los riesgos de accidente.'),
v('fr_b1_u42_v05','réduire l’exposition','reducir la exposición','La formation aide à réduire l’exposition aux dangers.','La formación ayuda a reducir la exposición a los peligros.'),
v('fr_b1_u42_v06','un plan de secours','un plan de emergencia','Le service prépare un plan de secours en cas de panne.','El servicio prepara un plan de emergencia en caso de avería.'),
v('fr_b1_u42_v07','prévoir une solution de rechange','prever una solución alternativa','Il est utile de prévoir une solution de rechange.','Es útil prever una solución alternativa.'),
v('fr_b1_u42_v08','surveiller un signal d’alerte','vigilar una señal de alerta','Les responsables surveillent un signal d’alerte sur le tableau de bord.','Los responsables vigilan una señal de alerta en el panel de control.'),
v('fr_b1_u42_v09','déclencher une procédure','activar un procedimiento','Le responsable déclenche une procédure lorsque le seuil est dépassé.','La persona responsable activa un procedimiento cuando se supera el umbral.'),
v('fr_b1_u42_v10','limiter les dégâts','limitar los daños','Une intervention rapide peut limiter les dégâts.','Una intervención rápida puede limitar los daños.'),
v('fr_b1_u42_v11','assurer la continuité','garantizar la continuidad','Un système de sauvegarde permet d’assurer la continuité du service.','Un sistema de respaldo permite garantizar la continuidad del servicio.'),
v('fr_b1_u42_v12','réviser le dispositif','revisar el sistema de medidas','L’équipe révise le dispositif après chaque exercice.','El equipo revisa el sistema de medidas después de cada simulacro.')
];
const unit42=makeUnit(42,'Prevención de riesgos y planes de respuesta','Explica cómo se identifican y evalúan riesgos, qué medidas preventivas se pueden adoptar y cómo se prepara una respuesta para limitar las consecuencias.','Identifier un risque permet de l’examiner avant qu’il ne se produise. On peut évaluer sa probabilité, mesurer ses conséquences et prévoir un plan de secours pour assurer la continuité d’une activité.','Une mesure préventive vise à réduire la probabilité ou les effets d’un problème. Un plan de secours décrit une réponse organisée; il ne garantit pas que tout incident sera évité.',u42,[
{title:'Lección 1: Identificar y evaluar riesgos',objective:'Describe cómo se identifica un riesgo y se evalúan su probabilidad y sus consecuencias.','grammar':'Identifier un risque consiste à repérer une situation dangereuse; évaluer la probabilité et mesurer les conséquences aident à apprécier son importance.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Adoptar medidas preventivas',objective:'Explica cómo una medida preventiva puede reducir la exposición a un peligro.','grammar':'Une mesure préventive cherche à éviter un problème ou à réduire ses effets; réduire l’exposition signifie limiter le contact avec un danger.',fresh:[3,4],review:[0,1]},
{title:'Lección 3: Preparar soluciones alternativas',objective:'Describe cómo se organiza una respuesta de emergencia y se prevé una alternativa.','grammar':'Un plan de secours prévoit une réponse en cas d’incident; une solution de rechange permet de poursuivre l’activité si la première option échoue.',fresh:[5,6],review:[2,3]},
{title:'Lección 4: Detectar señales y activar procedimientos',objective:'Explica cómo se reconoce una señal de alerta y cuándo se activa un procedimiento.','grammar':'Surveiller un signal d’alerte consiste à observer un indicateur; déclencher une procédure signifie commencer une série d’actions prévues.',fresh:[7,8],review:[4,5,6]},
{title:'Lección 5: Limitar los efectos y revisar el sistema',objective:'Describe cómo se limitan los daños, se mantiene la continuidad y se revisan las medidas.','grammar':'Limiter les dégâts réduit les conséquences d’un incident; assurer la continuité permet de maintenir une activité et réviser le dispositif aide à l’améliorer.',fresh:[9,10,11],review:[1,7,8]}
],[
[0,'Explica por qué conviene identificar un riesgo antes de iniciar una actividad.','Incluye «identifier un risque» y «évaluer la probabilité».','Il faut identifier un risque et évaluer la probabilité avant de commencer une activité.'],
[4,'Describe cómo una formación puede reducir la exposición a un peligro.','Usa «une mesure préventive» y «réduire l’exposition».','Une mesure préventive peut réduire l’exposition aux dangers grâce à une formation adaptée.'],
[7,'Explica cómo se detecta una señal de alerta y se activa una respuesta.','Incluye «surveiller un signal d’alerte» y «déclencher une procédure».','Les responsables doivent surveiller un signal d’alerte et déclencher une procédure si nécessaire.'],
[11,'Describe cómo una organización revisa sus medidas después de un incidente.','Usa «assurer la continuité» y «réviser le dispositif».','Après un incident, il faut assurer la continuité du service et réviser le dispositif.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.fr=root.GUARDI_CURRICULUM_BLOCKS.fr||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1=root.GUARDI_CURRICULUM_BLOCKS.fr.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1['40-42']=Object.freeze({units:Object.freeze([unit40,unit41,unit42])});
})(typeof window!=='undefined'?window:globalThis);
