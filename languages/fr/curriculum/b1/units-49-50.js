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
const u49=[
v('fr_b1_u49_v01','une campagne de recrutement bénévole','una campaña de reclutamiento de voluntarios','L’association lance une campagne de recrutement bénévole pour préparer son activité annuelle.','La asociación lanza una campaña de reclutamiento de voluntarios para preparar su actividad anual.'),
v('fr_b1_u49_v02','une réunion de lancement','una reunión de inicio','La réunion de lancement permet de répartir les premières responsabilités.','La reunión de inicio permite repartir las primeras responsabilidades.'),
v('fr_b1_u49_v03','un calendrier partagé','un calendario compartido','Le calendrier partagé indique les dates importantes pour toute l’équipe.','El calendario compartido indica las fechas importantes para todo el equipo.'),
v('fr_b1_u49_v04','une répartition des tâches','un reparto de tareas','Une répartition des tâches claire évite les oublis pendant la préparation.','Un reparto claro de tareas evita los olvidos durante la preparación.'),
v('fr_b1_u49_v05','un point de contact','un punto de contacto','Chaque équipe dispose d’un point de contact pour poser ses questions.','Cada equipo dispone de un punto de contacto para hacer sus preguntas.'),
v('fr_b1_u49_v06','une autorisation préalable','una autorización previa','Il faut obtenir une autorisation préalable pour utiliser la salle municipale.','Hay que obtener una autorización previa para utilizar la sala municipal.'),
v('fr_b1_u49_v07','un lieu d’accueil','un lugar de recepción','Le lieu d’accueil doit être facile à trouver pour les visiteurs.','El lugar de recepción debe ser fácil de encontrar para los visitantes.'),
v('fr_b1_u49_v08','un imprévu logistique','un imprevisto logístico','Un imprévu logistique oblige l’équipe à modifier le programme.','Un imprevisto logístico obliga al equipo a modificar el programa.'),
v('fr_b1_u49_v09','une solution de remplacement','una solución alternativa','Les organisateurs prévoient une solution de remplacement en cas de pluie.','Los organizadores prevén una solución alternativa en caso de lluvia.'),
v('fr_b1_u49_v10','un budget participatif','un presupuesto participativo','Le budget participatif permet aux habitants de soutenir une initiative locale.','El presupuesto participativo permite a los habitantes apoyar una iniciativa local.'),
v('fr_b1_u49_v11','un retour des participants','una opinión de los participantes','Le retour des participants permet d’améliorer la prochaine édition.','La opinión de los participantes permite mejorar la próxima edición.'),
v('fr_b1_u49_v12','un compte rendu final','un informe final','Le compte rendu final résume les résultats et les points à améliorer.','El informe final resume los resultados y los aspectos que se deben mejorar.')
];
const unit49=makeUnit(49,'Coordinar una iniciativa comunitaria','Organiza una actividad colectiva desde la convocatoria inicial hasta la evaluación final, distribuye responsabilidades y responde a dificultades prácticas.','Une réunion de lancement sert à préciser les objectifs et la répartition des tâches. Un calendrier partagé rend les échéances visibles; un compte rendu final permet de tirer des enseignements de l’expérience.','Un appel à bénévoles invite des personnes à participer sans rémunération; un budget participatif concerne le financement et ne remplace pas les autorisations nécessaires.',u49,[
{title:'Lección 1: Convocar y poner en marcha una iniciativa',objective:'Explica cómo una asociación invita a participar y presenta el inicio de una actividad.','grammar':'Un appel à bénévoles invite des personnes à participer; une réunion de lancement précise les objectifs et les premières étapes.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Distribuir responsabilidades',objective:'Describe cómo se organizan las tareas y los canales de comunicación.','grammar':'Une répartition des tâches attribue les responsabilités; un point de contact facilite les échanges au sein de chaque équipe.',fresh:[3,4],review:[0,1]},
{title:'Lección 3: Preparar el espacio y las condiciones',objective:'Identifica los permisos y las características de un lugar de recepción.','grammar':'Une autorisation préalable doit être obtenue avant certaines activités; un lieu d’accueil doit être accessible et clairement indiqué.',fresh:[5,6],review:[2,3]},
{title:'Lección 4: Resolver dificultades y financiar la actividad',objective:'Propone alternativas ante un imprevisto y explica cómo se financia una iniciativa.','grammar':'Un imprévu logistique peut conduire à choisir une solution de remplacement; un budget participatif contribue au budget du projet.',fresh:[7,8,9],review:[3,4,5]},
{title:'Lección 5: Recoger opiniones y evaluar resultados',objective:'Resume la experiencia a partir de las opiniones y redacta un balance final.','grammar':'Un retour des participants apporte des pistes d’amélioration; un compte rendu final présente les résultats et les suites possibles.',fresh:[10,11],review:[1,6,8,9]}
],[
[0,'Explica cómo una asociación puede reunir personas para una actividad.','Incluye «une campagne de recrutement bénévole» y «une réunion de lancement».','L’association lance une campagne de recrutement bénévole et organise une réunion de lancement pour présenter le projet.'],
[4,'Describe cómo se reparten las responsabilidades en un equipo.','Usa «une répartition des tâches» y «un point de contact».','Une répartition des tâches précise les rôles et chaque équipe choisit un point de contact.'],
[8,'Explica qué puede hacer un equipo si surge un problema práctico.','Incluye «un imprévu logistique» y «une solution de remplacement».','En cas d’imprévu logistique, l’équipe cherche rapidement une solution de remplacement adaptée.'],
[11,'Describe cómo se evalúa una actividad después de su realización.','Usa «un retour des participants» y «un compte rendu final».','Le retour des participants complète le compte rendu final et aide à préparer une prochaine activité.']
]);
const u50=[
v('fr_b1_u50_v01','un acquis transférable','un aprendizaje transferible','La communication est un acquis transférable dans plusieurs domaines professionnels.','La comunicación es un aprendizaje transferible a varios ámbitos profesionales.'),
v('fr_b1_u50_v02','une compétence transversale','una competencia transversal','La coopération constitue une compétence transversale utile dans une équipe.','La cooperación constituye una competencia transversal útil en un equipo.'),
v('fr_b1_u50_v03','un objectif à moyen terme','un objetivo a medio plazo','Mon objectif à moyen terme est de coordonner une petite équipe.','Mi objetivo a medio plazo es coordinar un equipo pequeño.'),
v('fr_b1_u50_v04','une étape prioritaire','una etapa prioritaria','La première étape prioritaire consiste à actualiser mon dossier.','La primera etapa prioritaria consiste en actualizar mi expediente.'),
v('fr_b1_u50_v05','un bilan de compétences','un balance de competencias','Un bilan de compétences aide à repérer ses points forts et ses besoins.','Un balance de competencias ayuda a identificar los puntos fuertes y las necesidades.'),
v('fr_b1_u50_v06','un dossier de réalisations','un expediente de logros','Elle prépare un dossier de réalisations pour présenter ses expériences.','Ella prepara un expediente de logros para presentar sus experiencias.'),
v('fr_b1_u50_v07','une mise en situation','una simulación práctica','La mise en situation permet d’observer comment une personne réagit.','La simulación práctica permite observar cómo reacciona una persona.'),
v('fr_b1_u50_v08','un accompagnement individualisé','un acompañamiento individualizado','Un accompagnement individualisé peut aider à préciser un projet.','Un acompañamiento individualizado puede ayudar a concretar un proyecto.'),
v('fr_b1_u50_v09','un domaine à approfondir','un ámbito que profundizar','La prise de parole reste un domaine à approfondir pour lui.','La expresión oral sigue siendo un ámbito que profundizar para él.'),
v('fr_b1_u50_v10','un engagement réaliste','un compromiso realista','Je préfère prendre un engagement réaliste et respecter les délais.','Prefiero asumir un compromiso realista y respetar los plazos.'),
v('fr_b1_u50_v11','un échéancier','un calendario de plazos','L’échéancier répartit les actions sur les prochains mois.','El calendario de plazos distribuye las acciones durante los próximos meses.'),
v('fr_b1_u50_v12','une autoévaluation','una autoevaluación','Une autoévaluation régulière permet de mesurer les progrès accomplis.','Una autoevaluación regular permite medir los progresos realizados.')
];
const unit50=makeUnit(50,'Hacer balance y definir un proyecto de evolución','Presenta experiencias y competencias adquiridas, identifica aspectos que se pueden mejorar y formula objetivos realistas para la siguiente etapa de su recorrido.','Un bilan de compétences aide à distinguer les acquis, les compétences transversales et les besoins. Un objectif à moyen terme peut être découpé en étapes prioritaires et inscrit dans un échéancier.','Un acquis transférable peut être réutilisé dans un autre contexte; une autoévaluation reste plus utile lorsqu’elle s’appuie sur des exemples concrets et des critères réalistes.',u50,[
{title:'Lección 1: Reconocer lo aprendido',objective:'Identifica aprendizajes y competencias que pueden utilizarse en distintos contextos.','grammar':'Un acquis transférable peut être mobilisé ailleurs; une compétence transversale s’applique à plusieurs situations.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Convertir una meta en etapas',objective:'Formula un objetivo a medio plazo y determina qué acción debe realizarse primero.','grammar':'Un objectif à moyen terme se construit progressivement; une étape prioritaire indique ce qu’il faut commencer par faire.',fresh:[3,4],review:[0,1]},
{title:'Lección 3: Presentar pruebas de experiencia',objective:'Describe cómo se documentan los logros y se observan las capacidades en la práctica.','grammar':'Un dossier de réalisations rassemble des exemples; une mise en situation permet d’observer des compétences en action.',fresh:[5,6],review:[2,3]},
{title:'Lección 4: Buscar apoyo e identificar mejoras',objective:'Explica qué tipo de apoyo puede ayudar y reconoce un aspecto que aún puede mejorar.','grammar':'Un accompagnement individualisé tient compte des besoins; un domaine à approfondir désigne un aspect que l’on peut encore développer.',fresh:[7,8],review:[4,5,6]},
{title:'Lección 5: Comprometerse y medir los avances',objective:'Formula un compromiso alcanzable, organiza los plazos y evalúa los progresos.','grammar':'Un engagement réaliste tient compte des ressources disponibles; un échéancier organise les étapes et une autoévaluation mesure les progrès.',fresh:[9,10,11],review:[1,3,7,8]}
],[
[0,'Explica qué competencias pueden servir en distintos contextos.','Incluye «un acquis transférable» y «une compétence transversale».','La communication est un acquis transférable et une compétence transversale dans plusieurs activités.'],
[4,'Describe cómo se puede preparar un proyecto de evolución.','Usa «un objectif à moyen terme» y «une étape prioritaire».','Mon objectif à moyen terme est clair et la première étape prioritaire consiste à préparer mon dossier.'],
[7,'Explica qué tipo de apoyo puede ayudar a progresar.','Incluye «un accompagnement individualisé» y «un domaine à approfondir».','Un accompagnement individualisé peut aider à travailler un domaine à approfondir précise.'],
[11,'Describe cómo se pueden organizar y evaluar los próximos pasos.','Usa «un engagement réaliste» y «un échéancier».','Je prends un engagement réaliste et je note chaque étape dans un échéancier.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.fr=root.GUARDI_CURRICULUM_BLOCKS.fr||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1=root.GUARDI_CURRICULUM_BLOCKS.fr.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1['49-50']=Object.freeze({units:Object.freeze([unit49,unit50])});
})(typeof window!=='undefined'?window:globalThis);
