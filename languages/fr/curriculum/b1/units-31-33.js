(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const tr=(w,prompt)=>({vocabId:w.id,type:'translate_es_target',prompt,answer:w.target,answerLanguage:'fr',explanation:'Traduce al francés.'});
const mc=(w,d1,d2)=>({vocabId:w.id,type:'mc',prompt:'¿Qué significa «'+w.target+'»?',options:[w.esp,d1,d2],answer:0,explanation:'Relaciona la expresión con su significado en español.'});
const order=w=>{const correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:w.id,type:'order',prompt:'Ordena las palabras para expresar «'+w.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye la frase con los tokens disponibles.'};};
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
 const exercises=[
  ...[0,1,2,3].map(i=>tr(vocab[i],'Traduce «'+vocab[i].esp+'».')),
  mc(vocab[4],vocab[5].esp,vocab[6].esp),mc(vocab[5],vocab[6].esp,vocab[7].esp),
  mc(vocab[6],vocab[7].esp,vocab[8].esp),mc(vocab[7],vocab[8].esp,vocab[9].esp),
  ...[0,3,6,9].map(i=>order(vocab[i])),
  ...writing.map(([i,prompt,hint,answer])=>write(vocab[i],prompt,hint,answer))
 ];
 return {unitNumber:number,id:'fr_b1_u'+number,title,desc,grammar,trap,vocab,lessons,exercises};
};
const u31=[
v('fr_b1_u31_v01','un objectif mesurable','un objetivo medible','Nous avons défini un objectif mesurable pour la fin du trimestre.','Hemos definido un objetivo medible para el final del trimestre.'),
v('fr_b1_u31_v02','un plan d’action','un plan de acción','Le comité prépare un plan d’action pour améliorer le service.','El comité prepara un plan de acción para mejorar el servicio.'),
v('fr_b1_u31_v03','une échéance réaliste','un plazo realista','Il faut choisir une échéance réaliste compte tenu des moyens disponibles.','Hay que elegir un plazo realista teniendo en cuenta los medios disponibles.'),
v('fr_b1_u31_v04','une étape intermédiaire','una etapa intermedia','Chaque étape intermédiaire permet de vérifier les progrès.','Cada etapa intermedia permite comprobar los avances.'),
v('fr_b1_u31_v05','un résultat attendu','un resultado esperado','Le résultat attendu doit être décrit dès le départ.','El resultado esperado debe describirse desde el principio.'),
v('fr_b1_u31_v06','un moyen concret','un medio concreto','La formation constitue un moyen concret d’atteindre cet objectif.','La formación constituye un medio concreto para alcanzar ese objetivo.'),
v('fr_b1_u31_v07','un calendrier prévisionnel','un calendario provisional','Le calendrier prévisionnel sera ajusté après la première réunion.','El calendario provisional se ajustará después de la primera reunión.'),
v('fr_b1_u31_v08','une ressource disponible','un recurso disponible','Nous devons tenir compte de chaque ressource disponible.','Debemos tener en cuenta cada recurso disponible.'),
v('fr_b1_u31_v09','un engagement personnel','un compromiso personal','Un engagement personnel régulier aide à maintenir les efforts.','Un compromiso personal regular ayuda a mantener el esfuerzo.'),
v('fr_b1_u31_v10','réviser une stratégie','revisar una estrategia','L’équipe décide de réviser sa stratégie après le bilan.','El equipo decide revisar su estrategia después del balance.'),
v('fr_b1_u31_v11','suivre les progrès','seguir los avances','Un tableau simple permet de suivre les progrès chaque semaine.','Una tabla sencilla permite seguir los avances cada semana.'),
v('fr_b1_u31_v12','atteindre un objectif à long terme','alcanzar un objetivo a largo plazo','Elle souhaite atteindre un objectif à long terme sans négliger les étapes.','Ella desea alcanzar un objetivo a largo plazo sin descuidar las etapas.')
];
const unit31=makeUnit(31,'Objetivos y planificación','Formula objetivos claros, organiza un plan de acción y explica cómo se revisan los avances para alcanzar resultados a medio y largo plazo.','Les verbes définir, prévoir, suivre et réviser permettent de présenter un projet. Pour exprimer le but, on peut employer afin de + infinitif ou pour + infinitif.','Un objectif décrit le résultat visé; un moyen désigne ce qui permet de progresser. Une échéance est une date limite, pas nécessairement la durée totale du projet.',u31,[
{title:'Lección 1: Definir el objetivo',objective:'Distingue un objetivo medible, un resultado esperado y un plan de acción.',grammar:'Un objectif mesurable précise ce que l’on veut obtenir; un plan d’action organise les moyens et les étapes.',fresh:[0,1,4],review:[]},
{title:'Lección 2: Dividir el proyecto',objective:'Organiza un proyecto mediante plazos y etapas intermedias.',grammar:'Une échéance fixe une limite dans le temps; une étape intermédiaire permet de contrôler le déroulement avant la fin.',fresh:[2,3],review:[0,1]},
{title:'Lección 3: Movilizar recursos',objective:'Explica qué recursos y compromisos hacen posible un proyecto.',grammar:'Un moyen concret sert à agir; une ressource disponible doit être prise en compte dans la planification.',fresh:[5,7],review:[2,4]},
{title:'Lección 4: Organizar el seguimiento',objective:'Presenta un calendario y describe cómo se observan los avances.',grammar:'Un calendrier prévisionnel propose des dates; suivre les progrès permet de comparer la situation avec le résultat attendu.',fresh:[6,10],review:[3,5]},
{title:'Lección 5: Ajustar la estrategia',objective:'Explica cómo mantener el compromiso y revisar un plan a largo plazo.',grammar:'Réviser une stratégie consiste à l’adapter aux résultats; un engagement personnel régulier soutient un objectif à long terme.',fresh:[8,9,11],review:[4,6,10]}
],[
[0,'Presenta un objetivo de equipo y explica cómo se organizará el trabajo.','Incluye «un objectif mesurable», «un plan d’action» y «une échéance réaliste».','Nous définissons un objectif mesurable et un plan d’action avec une échéance réaliste.'],
[4,'Explica cómo comprobar si un proyecto está dando los resultados esperados.','Usa «un résultat attendu» y «suivre les progrès».','Un résultat attendu doit être précisé afin de suivre les progrès tout au long du projet.'],
[7,'Describe cómo un equipo aprovecha sus recursos y revisa su estrategia.','Incluye «une ressource disponible» y «réviser une stratégie».','L’équipe examine chaque ressource disponible et décide de réviser sa stratégie si nécessaire.'],
[11,'Explica cómo se puede alcanzar un objetivo a largo plazo.','Usa «un engagement personnel» y «une étape intermédiaire».','Un engagement personnel et chaque étape intermédiaire aident à atteindre un objectif à long terme.']
]);
const u32=[
v('fr_b1_u32_v01','une tâche prioritaire','una tarea prioritaria','Cette tâche prioritaire doit être terminée avant vendredi.','Esta tarea prioritaria debe terminarse antes del viernes.'),
v('fr_b1_u32_v02','une contrainte horaire','una limitación horaria','Une contrainte horaire empêche certains membres de participer.','Una limitación horaria impide que algunos miembros participen.'),
v('fr_b1_u32_v03','répartir la charge de travail','repartir la carga de trabajo','La responsable répartit la charge de travail entre les collègues.','La responsable reparte la carga de trabajo entre los compañeros.'),
v('fr_b1_u32_v04','un délai supplémentaire','un plazo adicional','Nous demandons un délai supplémentaire pour terminer le rapport.','Pedimos un plazo adicional para terminar el informe.'),
v('fr_b1_u32_v05','une activité reportée','una actividad aplazada','L’activité reportée aura lieu la semaine prochaine.','La actividad aplazada tendrá lugar la próxima semana.'),
v('fr_b1_u32_v06','un ordre de priorité','un orden de prioridad','L’équipe établit un ordre de priorité avant de commencer.','El equipo establece un orden de prioridad antes de empezar.'),
v('fr_b1_u32_v07','dégager du temps','sacar tiempo','Je dois dégager du temps pour préparer cette présentation.','Tengo que sacar tiempo para preparar esta presentación.'),
v('fr_b1_u32_v08','une charge excessive','una carga excesiva','Une charge excessive augmente le risque d’erreur.','Una carga excesiva aumenta el riesgo de error.'),
v('fr_b1_u32_v09','un imprévu de dernière minute','un imprevisto de última hora','Un imprévu de dernière minute modifie notre organisation.','Un imprevisto de última hora modifica nuestra organización.'),
v('fr_b1_u32_v10','respecter un délai','cumplir un plazo','Il faut respecter un délai annoncé aux partenaires.','Hay que cumplir un plazo anunciado a los colaboradores.'),
v('fr_b1_u32_v11','une plage de disponibilité','una franja de disponibilidad','Chacun indique une plage de disponibilité dans le calendrier partagé.','Cada persona indica una franja de disponibilidad en el calendario compartido.'),
v('fr_b1_u32_v12','réorganiser son emploi du temps','reorganizar su horario','Elle doit réorganiser son emploi du temps après ce changement.','Ella tiene que reorganizar su horario después de este cambio.')
];
const unit32=makeUnit(32,'Prioridades y organización del tiempo','Explica cómo se ordenan las tareas, se distribuye el trabajo y se adapta un horario cuando aparecen limitaciones o imprevistos.','Les expressions avant de, après avoir y en fonction de permettent de présenter l’ordre des tâches et les critères de planification. Les verbes répartir, dégager et réorganiser décrivent des ajustements concrets.','Prioritaire indique l’importance relative d’une tâche; urgent insiste sur le temps disponible. Une tâche peut être prioritaire sans être urgente.',u32,[
{title:'Lección 1: Ordenar las tareas',objective:'Identifica tareas prioritarias y establece un orden de ejecución.',grammar:'Une tâche prioritaire doit être traitée selon son importance; un ordre de priorité aide à organiser les actions.',fresh:[0,5,9],review:[]},
{title:'Lección 2: Tener en cuenta los horarios',objective:'Describe limitaciones y franjas horarias disponibles.',grammar:'Une contrainte horaire limite les moments possibles; une plage de disponibilité indique quand une personne peut participer.',fresh:[1,10],review:[0,5]},
{title:'Lección 3: Distribuir el trabajo',objective:'Explica cómo se reparte una carga de trabajo de forma razonable.',grammar:'Répartir la charge de travail consiste à distribuer les tâches; une charge excessive peut entraîner des difficultés.',fresh:[2,7],review:[1,9]},
{title:'Lección 4: Gestionar cambios',objective:'Pide un plazo adicional y explica por qué se aplaza una actividad.',grammar:'Un délai supplémentaire donne plus de temps; une activité reportée est déplacée à une date ultérieure.',fresh:[3,4],review:[2,7]},
{title:'Lección 5: Reorganizar el horario',objective:'Explica cómo reservar tiempo y reaccionar ante imprevistos.',grammar:'Dégager du temps consiste à libérer un créneau; réorganiser son emploi du temps permet de tenir compte d’un imprévu.',fresh:[6,8,11],review:[3,4,10]}
],[
[0,'Explica cómo decide un equipo qué tareas debe realizar primero.','Incluye «une tâche prioritaire» y «un ordre de priorité».','L’équipe établit un ordre de priorité afin de terminer chaque tâche prioritaire dans les délais.'],
[3,'Describe qué puede hacer un equipo cuando necesita más tiempo.','Usa «un délai supplémentaire» y «une activité reportée».','Nous demandons un délai supplémentaire et expliquons pourquoi une activité reportée est nécessaire.'],
[7,'Explica por qué es importante repartir el trabajo de manera equilibrada.','Incluye «répartir la charge de travail» y «une charge excessive».','Il faut répartir la charge de travail pour éviter une charge excessive dans l’équipe.'],
[11,'Describe cómo reorganizas tu horario después de un imprevisto.','Usa «un imprévu de dernière minute» y «dégager du temps».','Après un imprévu de dernière minute, je dois réorganiser mon emploi du temps et dégager du temps.']
]);
const u33=[
v('fr_b1_u33_v01','un point de blocage','un punto de bloqueo','Le manque d’informations constitue un point de blocage pour le projet.','La falta de información constituye un punto de bloqueo para el proyecto.'),
v('fr_b1_u33_v02','une difficulté persistante','una dificultad persistente','Une difficulté persistante demande une analyse plus précise.','Una dificultad persistente requiere un análisis más preciso.'),
v('fr_b1_u33_v03','identifier la cause principale','identificar la causa principal','Il faut identifier la cause principale avant de modifier le système.','Hay que identificar la causa principal antes de modificar el sistema.'),
v('fr_b1_u33_v04','envisager une solution de remplacement','considerar una solución alternativa','Nous devons envisager une solution de remplacement en cas de retard.','Debemos considerar una solución alternativa en caso de retraso.'),
v('fr_b1_u33_v05','mettre en place une mesure corrective','poner en marcha una medida correctiva','La direction met en place une mesure corrective après le contrôle.','La dirección pone en marcha una medida correctiva después de la inspección.'),
v('fr_b1_u33_v06','contourner un obstacle','sortear un obstáculo','L’équipe cherche à contourner un obstacle technique.','El equipo busca sortear un obstáculo técnico.'),
v('fr_b1_u33_v07','solliciter un appui extérieur','solicitar apoyo externo','L’association décide de solliciter un appui extérieur.','La asociación decide solicitar apoyo externo.'),
v('fr_b1_u33_v08','un dysfonctionnement récurrent','un fallo recurrente','Un dysfonctionnement récurrent ralentit le travail du service.','Un fallo recurrente ralentiza el trabajo del servicio.'),
v('fr_b1_u33_v09','corriger une anomalie','corregir una anomalía','Le technicien corrige une anomalie dans le programme.','El técnico corrige una anomalía en el programa.'),
v('fr_b1_u33_v10','évaluer l’efficacité d’une mesure','evaluar la eficacia de una medida','Le groupe doit évaluer l’efficacité d’une mesure après sa mise en œuvre.','El grupo debe evaluar la eficacia de una medida después de su aplicación.'),
v('fr_b1_u33_v11','tirer les enseignements d’un échec','sacar enseñanzas de un fracaso','Nous pouvons tirer les enseignements d’un échec sans chercher un responsable.','Podemos sacar enseñanzas de un fracaso sin buscar a un responsable.'),
v('fr_b1_u33_v12','une amélioration durable','una mejora duradera','Une amélioration durable exige un suivi régulier.','Una mejora duradera exige un seguimiento regular.')
];
const unit33=makeUnit(33,'Problemas, obstáculos y soluciones','Describe un problema, identifica sus causas y presenta medidas correctivas cuya eficacia puede evaluarse en el tiempo.','Les connecteurs parce que, puisque et en raison de introduisent une cause; donc, ainsi et de manière à expriment une conséquence ou un objectif.','Identifier une cause ne suffit pas à prouver une responsabilité. Une mesure corrective répond à un problème observé; son efficacité doit être évaluée après sa mise en place.',u33,[
{title:'Lección 1: Describir el problema',objective:'Explica qué impide avanzar y distingue un bloqueo de una dificultad persistente.',grammar:'Un point de blocage empêche une étape d’avancer; une difficulté persistante se répète ou dure dans le temps.',fresh:[0,1,7],review:[]},
{title:'Lección 2: Buscar la causa',objective:'Explica por qué es necesario identificar la causa principal.',grammar:'Identifier la cause principale permet de choisir une réponse adaptée plutôt que de traiter seulement les symptômes.',fresh:[2,8],review:[0,1]},
{title:'Lección 3: Proponer alternativas',objective:'Presenta una solución de reemplazo y explica cómo superar un obstáculo.',grammar:'Envisager une solution de remplacement permet de comparer plusieurs options; contourner un obstacle consiste à trouver une autre voie.',fresh:[3,5],review:[2,7]},
{title:'Lección 4: Aplicar una medida',objective:'Describe cómo se solicita apoyo y se pone en marcha una medida correctiva.',grammar:'Solliciter un appui extérieur permet de mobiliser une compétence; mettre en place une mesure corrective répond à une cause identifiée.',fresh:[4,6],review:[3,5]},
{title:'Lección 5: Evaluar y mejorar',objective:'Explica cómo se mide la eficacia y se extraen enseñanzas para mejorar.',grammar:'Évaluer l’efficacité d’une mesure permet de vérifier ses effets; tirer les enseignements d’un échec peut contribuer à une amélioration durable.',fresh:[9,10,11],review:[4,6,8]}
],[
[0,'Describe un problema que impide avanzar en un proyecto.','Incluye «un point de blocage» y «une difficulté persistante».','Le manque de coordination constitue un point de blocage et crée une difficulté persistante.'],
[3,'Propón una alternativa cuando la primera solución no funciona.','Usa «une solution de remplacement» y «contourner un obstacle».','Nous devons envisager une solution de remplacement pour contourner un obstacle technique.'],
[7,'Explica cómo se puede responder a un fallo que se repite.','Incluye «un dysfonctionnement récurrent» y «une mesure corrective».','Une mesure corrective doit être mise en place pour réduire un dysfonctionnement récurrent.'],
[11,'Explica cómo aprender de un problema y conseguir una mejora duradera.','Usa «évaluer l’efficacité d’une mesure» y «une amélioration durable».','Il faut évaluer l’efficacité d’une mesure afin de construire une amélioration durable.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.fr=root.GUARDI_CURRICULUM_BLOCKS.fr||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1=root.GUARDI_CURRICULUM_BLOCKS.fr.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1['31-33']={units:[unit31,unit32,unit33]};
})(typeof window!=='undefined'?window:globalThis);
