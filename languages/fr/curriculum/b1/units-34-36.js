(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const tr=(w)=>({vocabId:w.id,type:'translate_es_target',prompt:'Traduce «'+w.esp+'» al francés.',answer:w.target,answerLanguage:'fr',explanation:'Elige la expresión francesa que corresponde al contexto.'});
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
const u34=[
v('fr_b1_u34_v01','un ordre du jour','un orden del día','L’ordre du jour est envoyé aux participants avant la réunion.','El orden del día se envía a los participantes antes de la reunión.'),
v('fr_b1_u34_v02','une synthèse de réunion','una síntesis de la reunión','La synthèse de réunion résume les décisions prises pendant la séance.','El acta resume las decisiones tomadas durante la sesión.'),
v('fr_b1_u34_v03','intervenir à son tour','intervenir cuando le corresponde','Chacun peut intervenir à son tour après la présentation.','Cada persona puede tomar la palabra después de la presentación.'),
v('fr_b1_u34_v04','intervenir dans la discussion','intervenir en la discusión','Elle intervient dans la discussion pour apporter une précision.','Ella interviene en la discusión para aportar una aclaración.'),
v('fr_b1_u34_v05','un point à clarifier','un punto que aclarar','Il reste un point à clarifier avant de valider le document.','Queda un punto que aclarar antes de validar el documento.'),
v('fr_b1_u34_v06','une proposition concrète','una propuesta concreta','Le groupe formule une proposition concrète pour améliorer l’accueil.','El grupo formula una propuesta concreta para mejorar la atención.'),
v('fr_b1_u34_v07','exprimer une réserve','expresar una reserva','Je voudrais exprimer une réserve sur le calendrier proposé.','Quisiera expresar una reserva sobre el calendario propuesto.'),
v('fr_b1_u34_v08','résumer les échanges','resumir los intercambios','Le responsable résume les échanges avant de passer au vote.','La persona responsable resume los intercambios antes de pasar a la votación.'),
v('fr_b1_u34_v09','un tour de table','una ronda de intervenciones','Un tour de table permet à chaque personne de présenter son avis.','Una ronda de intervenciones permite que cada persona presente su opinión.'),
v('fr_b1_u34_v10','parvenir à un accord','llegar a un acuerdo','Les deux équipes parviennent à un accord sur la méthode.','Los dos equipos llegan a un acuerdo sobre el método.'),
v('fr_b1_u34_v11','reporter une décision','aplazar una decisión','La direction préfère reporter une décision jusqu’à la prochaine réunion.','La dirección prefiere aplazar una decisión hasta la próxima reunión.'),
v('fr_b1_u34_v12','donner suite à une demande','dar seguimiento a una solicitud','Nous donnerons suite à votre demande après avoir vérifié les informations.','Daremos seguimiento a su solicitud después de verificar la información.')
];
const unit34=makeUnit(34,'Reuniones e intercambios profesionales','Prepara una reunión, participa en una conversación organizada, aclara propuestas y comunica las decisiones y acciones posteriores.','Pour organiser une réunion, on peut employer des expressions nominales comme un ordre du jour et un compte rendu. Pour participer, on utilise prendre la parole ou intervenir dans la discussion. Les verbes résumer, reporter et donner suite décrivent les étapes qui suivent les échanges.','Un compte rendu résume ou rapporte le déroulement d’une séance; ce n’est pas nécessairement une transcription mot à mot. Reporter une décision signifie la remettre à plus tard, et non l’annuler.',u34,[
{title:'Lección 1: Preparar una reunión',objective:'Identifica los documentos y los momentos que estructuran una reunión.','grammar':'Un ordre du jour annonce les sujets à traiter; un compte rendu conserve une trace des échanges et des décisions.',fresh:[0,1,8],review:[]},
{title:'Lección 2: Participar en la conversación',objective:'Explica cómo tomar la palabra y aportar una intervención pertinente.','grammar':'Intervenir à son tour signifie prendre la parole au moment approprié; intervenir dans la discussion consiste à participer à un échange en cours.',fresh:[2,3],review:[0,1]},
{title:'Lección 3: Aclarar las propuestas',objective:'Pide aclaraciones y presenta una propuesta que pueda examinar el grupo.','grammar':'Un point à clarifier signale une information en attente; une proposition concrète présente une mesure que le groupe peut examiner.',fresh:[4,5],review:[2,3]},
{title:'Lección 4: Expresar reservas y resumir',objective:'Matiza tu postura y resume las ideas principales de una reunión.','grammar':'Exprimer une réserve permet de signaler un doute sans rejeter toute la proposition; résumer les échanges consiste à sélectionner les idées essentielles.',fresh:[6,7],review:[4,5,8]},
{title:'Lección 5: Comunicar las decisiones',objective:'Explica cómo se llega a un acuerdo, se aplaza una decisión y se da seguimiento a una solicitud.','grammar':'Parvenir à un accord describe un resultado compartido; reporter une décision la aplaza y donner suite à une demande indica la acción posterior.',fresh:[9,10,11],review:[1,6,7]}
],[
[0,'Describe cómo se organiza una reunión de equipo antes de comenzar.','Incluye «un ordre du jour», «un compte rendu» y «un tour de table».','Nous préparons un ordre du jour et un tour de table avant de rédiger le compte rendu.'],
[4,'Explica cómo se aclara una propuesta durante una reunión.','Usa «un point à clarifier» y «une proposition concrète».','Le groupe examine un point à clarifier avant de présenter une proposition concrète.'],
[7,'Explica cómo expresar una duda sin interrumpir el diálogo.','Incluye «exprimer une réserve» y «résumer les échanges».','Je souhaite exprimer une réserve, puis résumer les échanges pour vérifier notre compréhension.'],
[11,'Describe qué ocurre después de una reunión cuando queda una solicitud pendiente.','Usa «reporter une décision» y «donner suite à une demande».','Nous pouvons reporter une décision et donner suite à une demande après avoir vérifié les informations.']
]);
const u35=[
v('fr_b1_u35_v01','une responsabilité partagée','una responsabilidad compartida','La responsabilité partagée suppose que chacun connaisse sa mission.','La responsabilidad compartida supone que cada persona conozca su misión.'),
v('fr_b1_u35_v02','un rôle complémentaire','un papel complementario','Chaque membre assume un rôle complémentaire au sein du groupe.','Cada integrante asume un papel complementario dentro del grupo.'),
v('fr_b1_u35_v03','répartir les responsabilités','repartir las responsabilidades','La coordinatrice répartit les responsabilités selon les compétences.','La coordinadora reparte las responsabilidades según las competencias.'),
v('fr_b1_u35_v04','coordonner les efforts','coordinar los esfuerzos','Il faut coordonner les efforts pour éviter les tâches répétées.','Hay que coordinar los esfuerzos para evitar tareas repetidas.'),
v('fr_b1_u35_v05','contribuer au projet','contribuir al proyecto','Chacun peut contribuer au projet avec ses idées.','Cada persona puede contribuir al proyecto con sus ideas.'),
v('fr_b1_u35_v06','un travail d’équipe','un trabajo en equipo','Un travail d’équipe demande une communication régulière.','Un trabajo en equipo requiere una comunicación regular.'),
v('fr_b1_u35_v07','une tâche commune','una tarea común','Nous avons terminé une tâche commune avant la date prévue.','Terminamos una tarea común antes de la fecha prevista.'),
v('fr_b1_u35_v08','prendre le relais','tomar el relevo','Quand une collègue est absente, un autre membre peut prendre le relais.','Cuando una compañera está ausente, otro integrante puede tomar el relevo.'),
v('fr_b1_u35_v09','faire appel à une expertise','recurrir a conocimientos especializados','Le responsable fait appel à une expertise technique du service.','La persona responsable recurre a la experiencia especializada del servicio.'),
v('fr_b1_u35_v10','s’appuyer sur l’expérience de l’équipe','apoyarse en la experiencia del equipo','Nous nous appuyons sur l’expérience de l’équipe pour choisir la méthode.','Nos apoyamos en la experiencia del equipo para elegir el método.'),
v('fr_b1_u35_v11','tenir ses engagements','cumplir sus compromisos','Les partenaires doivent tenir leurs engagements.','Los colaboradores deben cumplir sus compromisos.'),
v('fr_b1_u35_v12','favoriser l’entraide','favorecer la ayuda mutua','Des échanges réguliers favorisent l’entraide entre collègues.','Los intercambios regulares favorecen la ayuda mutua entre colegas.')
];
const unit35=makeUnit(35,'Cooperación y responsabilidades compartidas','Describe cómo un equipo distribuye responsabilidades, coordina esfuerzos, combina competencias y mantiene compromisos comunes.','Les verbes répartir, coordonner, contribuer et s’appuyer sur permettent de décrire le fonctionnement d’un groupe. Les expressions prendre le relais et tenir ses engagements insistent sur la continuité et la fiabilité du travail collectif.','Une responsabilité partagée ne signifie pas que personne n’est responsable: les rôles doivent rester compréhensibles. Un rôle complémentaire apporte une contribution différente mais utile au même objectif.',u35,[
{title:'Lección 1: Trabajar con una meta común',objective:'Describe una tarea compartida y explica qué significa asumir una responsabilidad.','grammar':'Un travail d’équipe réunit plusieurs contributions; une tâche commune est réalisée par le groupe.',fresh:[5,6,0],review:[]},
{title:'Lección 2: Distribuir los papeles',objective:'Explica cómo se asignan responsabilidades y se combinan papeles diferentes.','grammar':'Répartir les responsabilités consiste à attribuer des missions; un rôle complémentaire apporte une contribution différente.',fresh:[1,2],review:[5,6]},
{title:'Lección 3: Coordinar las contribuciones',objective:'Explica cómo se coordinan los esfuerzos y cómo cada persona contribuye al proyecto.','grammar':'Coordonner les efforts permet d’organiser plusieurs actions; contribuer au projet décrit la participation de chacun.',fresh:[3,4],review:[0,1]},
{title:'Lección 4: Compartir experiencia y tomar el relevo',objective:'Describe cómo un equipo aprovecha conocimientos y asegura la continuidad del trabajo.','grammar':'Prendre le relais signifie poursuivre une tâche commencée par une autre personne; faire appel à une expertise permet de mobiliser un savoir spécialisé.',fresh:[7,8],review:[2,3,4]},
{title:'Lección 5: Mantener los compromisos y la ayuda mutua',objective:'Explica cómo la confianza y el apoyo mutuo sostienen el trabajo colectivo.','grammar':'S’appuyer sur l’expérience de l’équipe aide à choisir une méthode; tenir ses engagements et favoriser l’entraide renforcent la coopération.',fresh:[9,10,11],review:[6,7,8]}
],[
[0,'Explica cómo se organiza un equipo para realizar una tarea común.','Incluye «un travail d’équipe», «une tâche commune» y «une responsabilité partagée».','Un travail d’équipe exige une responsabilité partagée pour réaliser une tâche commune dans de bonnes conditions.'],
[3,'Describe cómo se coordinan las contribuciones de varios integrantes.','Usa «coordonner les efforts» y «contribuer au projet».','Chaque membre peut contribuer au projet si nous savons coordonner les efforts de toute l’équipe.'],
[8,'Explica por qué un equipo puede recurrir a conocimientos especializados.','Incluye «faire appel à une expertise» y «s’appuyer sur l’expérience de l’équipe».','Nous pouvons faire appel à une expertise et nous appuyer sur l’expérience de l’équipe pour avancer.'],
[11,'Describe cómo se mantiene la confianza entre colegas.','Usa «tenir ses engagements» y «favoriser l’entraide».','Tenir ses engagements et favoriser l’entraide permettent de construire une relation de confiance.']
]);
const u36=[
v('fr_b1_u36_v01','un bilan d’étape','un balance parcial','Le bilan d’étape présente les progrès réalisés depuis le lancement.','El balance parcial presenta los avances realizados desde el inicio.'),
v('fr_b1_u36_v02','un indicateur de résultat','un indicador de resultado','Un indicateur de résultat permet de suivre l’évolution du service.','Un indicador de resultado permite seguir la evolución del servicio.'),
v('fr_b1_u36_v03','mesurer l’efficacité','medir la eficacia','L’enquête aide à mesurer l’efficacité de la nouvelle méthode.','La encuesta ayuda a medir la eficacia del nuevo método.'),
v('fr_b1_u36_v04','un retour d’expérience','un análisis de la experiencia','Le retour d’expérience rassemble les observations de l’équipe.','La evaluación de la experiencia reúne las observaciones del equipo.'),
v('fr_b1_u36_v05','un point fort','un punto fuerte','La rapidité du service constitue un point fort.','La rapidez del servicio constituye un punto fuerte.'),
v('fr_b1_u36_v06','un axe d’amélioration','un aspecto que mejorar','La communication reste un axe d’amélioration pour le projet.','La comunicación sigue siendo un aspecto que mejorar para el proyecto.'),
v('fr_b1_u36_v07','tirer des enseignements','sacar enseñanzas','Nous devons tirer des enseignements de cette première expérience.','Debemos sacar enseñanzas de esta primera experiencia.'),
v('fr_b1_u36_v08','une marge de progression','un margen de mejora','Il existe encore une marge de progression dans l’organisation.','Todavía existe un margen de mejora en la organización.'),
v('fr_b1_u36_v09','une évolution imprévue','una evolución imprevista','Le projet connaît une évolution imprévue malgré les difficultés.','El proyecto produce un evolución imprevista a pesar de las dificultades.'),
v('fr_b1_u36_v10','un écart par rapport aux prévisions','una diferencia respecto a las previsiones','L’équipe analyse un écart par rapport aux prévisions initiales.','El equipo analiza una diferencia respecto a las previsiones iniciales.'),
v('fr_b1_u36_v11','ajuster les objectifs','ajustar los objetivos','Les responsables décident d’ajuster les objectifs pour la suite.','Las personas responsables deciden ajustar los objetivos para la siguiente etapa.'),
v('fr_b1_u36_v12','capitaliser sur une expérience','aprovechar una experiencia para el futuro','L’organisation souhaite capitaliser sur cette expérience afin d’améliorer ses pratiques.','La organización desea aprovechar esta experiencia para mejorar sus prácticas.')
];
const unit36=makeUnit(36,'Evaluar un proyecto y aprender de la experiencia','Presenta resultados parciales, compara los resultados con las previsiones, identifica fortalezas y mejoras y explica cómo se ajustan los objetivos futuros.','Un bilan d’étape permet de faire le point. Les expressions mesurer l’efficacité et tirer des enseignements servent à analyser les résultats; ajuster les objectifs décrit la décision prise pour la suite.','Un indicateur de résultat aide à observer un phénomène, mais il ne suffit pas toujours à expliquer pourquoi un résultat a été obtenu. Un point fort décrit un aspect positif; un axe d’amélioration désigne un aspect à développer.',u36,[
{title:'Lección 1: Hacer un balance parcial',objective:'Presenta avances y reconoce indicadores que permiten seguir un proyecto.','grammar':'Un bilan d’étape présente la situation à un moment donné; un indicateur de résultat permet de suivre une évolution.',fresh:[0,1,8],review:[]},
{title:'Lección 2: Medir la eficacia y recoger observaciones',objective:'Explica cómo se evalúa un método y cómo se recoge la experiencia del equipo.','grammar':'Mesurer l’efficacité consiste à observer les effets d’une action; un retour d’expérience réunit des observations pour apprendre de la pratique.',fresh:[2,3],review:[0,1]},
{title:'Lección 3: Identificar fortalezas y mejoras',objective:'Distingue los aspectos positivos de los aspectos que todavía pueden mejorar.','grammar':'Un point fort désigne un élément positif; un axe d’amélioration indique un aspect sur lequel on peut progresser.',fresh:[4,5],review:[2,3]},
{title:'Lección 4: Interpretar los resultados',objective:'Explica qué enseñanzas se pueden extraer y dónde queda margen de progreso.','grammar':'Tirer des enseignements consiste à apprendre d’une expérience; une marge de progression indique que des améliorations restent possibles.',fresh:[6,7],review:[4,5,8]},
{title:'Lección 5: Ajustar los objetivos futuros',objective:'Compara resultados y previsiones y explica cómo se aprovecha la experiencia para el futuro.','grammar':'Un écart par rapport aux prévisions signale une différence entre le résultat et ce qui était attendu; ajuster les objectifs permet d’adapter la suite.',fresh:[9,10,11],review:[1,6,7]}
],[
[0,'Presenta un balance parcial de un proyecto y explica cómo se observan los avances.','Incluye «un bilan d’étape» y «un indicateur de résultat».','Le bilan d’étape présente les progrès et un indicateur de résultat permet de suivre leur évolution.'],
[4,'Explica cómo una organización identifica lo que funciona bien y lo que debe mejorar.','Usa «un point fort» y «un axe d’amélioration».','La rapidité constitue un point fort, mais la communication reste un axe d’amélioration.'],
[8,'Describe cómo un equipo aprende de un resultado inesperado.','Incluye «une évolution imprévue» y «tirer des enseignements».','Après un résultat inattendu, nous devons tirer des enseignements pour améliorer la méthode.'],
[11,'Explica cómo se pueden aprovechar los resultados de un proyecto para el futuro.','Usa «ajuster les objectifs» y «capitaliser sur une expérience».','Nous allons ajuster les objectifs et capitaliser sur une expérience pour préparer la prochaine étape.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.fr=root.GUARDI_CURRICULUM_BLOCKS.fr||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1=root.GUARDI_CURRICULUM_BLOCKS.fr.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1['34-36']=Object.freeze({units:Object.freeze([unit34,unit35,unit36])});
})(typeof window!=='undefined'?window:globalThis);
