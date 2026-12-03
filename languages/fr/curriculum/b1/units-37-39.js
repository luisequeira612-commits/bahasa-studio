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
const u37=[
v('fr_b1_u37_v01','un retour constructif','una retroalimentación constructiva','Un retour constructif aide chacun à comprendre ce qui peut être amélioré.','Una retroalimentación constructiva ayuda a cada persona a comprender qué puede mejorar.'),
v('fr_b1_u37_v02','une remarque précise','una observación específica','Une remarque précise permet de corriger un détail sans juger toute la personne.','Una observación específica permite corregir un detalle sin juzgar a toda la persona.'),
v('fr_b1_u37_v03','relever un point positif','señalar un aspecto positivo','La formatrice relève un point positif avant de proposer une amélioration.','La formadora señala un aspecto positivo antes de proponer una mejora.'),
v('fr_b1_u37_v04','formuler une critique','formular una crítica','Il faut formuler une critique de manière claire et respectueuse.','Hay que formular una crítica de manera clara y respetuosa.'),
v('fr_b1_u37_v05','accueillir une suggestion','recibir una sugerencia','L’équipe accueille une suggestion venue d’un autre service.','El equipo recibe una sugerencia procedente de otro departamento.'),
v('fr_b1_u37_v06','prendre en considération un avis','tomar en consideración una opinión','La responsable prend en considération chaque avis avant de répondre.','La responsable toma en consideración cada opinión antes de responder.'),
v('fr_b1_u37_v07','étayer une appréciation','respaldar una valoración','Le tuteur étaye son appréciation avec des exemples concrets.','El tutor justifica su valoración con ejemplos concretos.'),
v('fr_b1_u37_v08','une observation nuancée','una observación matizada','Une observation nuancée distingue les réussites des difficultés.','Una observación matizada distingue los logros de las dificultades.'),
v('fr_b1_u37_v09','répondre à une objection','responder a una objeción','Elle répond à une objection en expliquant son raisonnement.','Ella responde a una objeción explicando su razonamiento.'),
v('fr_b1_u37_v10','reconnaître une erreur','reconocer un error','Reconnaître une erreur permet de rétablir la confiance.','Reconocer un error permite restablecer la confianza.'),
v('fr_b1_u37_v11','faire évoluer sa pratique','hacer evolucionar su práctica','Les remarques reçues l’aident à faire évoluer sa pratique.','Los comentarios recibidos le ayudan a hacer evolucionar su práctica.'),
v('fr_b1_u37_v12','un échange de commentaires','un intercambio de comentarios','Un échange de retours donne à chacun la possibilité de s’exprimer.','Un intercambio de comentarios da a cada persona la posibilidad de expresarse.')
];
const unit37=makeUnit(37,'Comentarios constructivos y mejora de las prácticas','Da y recibe comentarios de manera respetuosa, explica una valoración y utiliza las observaciones para mejorar la forma de trabajar.','Les verbes formuler, accueillir, prendre en considération et reconnaître permettent de présenter une réaction à un commentaire. Pour nuancer une appréciation, on peut distinguer les faits observés, les réussites et les points à revoir.','Une critique porte sur un travail, une idée ou une action; elle ne doit pas devenir un jugement global sur la personne. Un retour constructif propose des éléments utiles et compréhensibles.',u37,[
{title:'Lección 1: Dar comentarios útiles',objective:'Distingue una retroalimentación constructiva de una opinión general.','grammar':'Un retour constructif décrit des éléments observables; une remarque précise porte sur un détail que l’on peut examiner.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Formular una crítica respetuosa',objective:'Expresa una crítica clara sin descalificar a la persona.','grammar':'Formuler une critique consiste à présenter un point à discuter; accueillir une suggestion signifie écouter une proposition sans la rejeter immédiatement.',fresh:[3,4],review:[0,1]},
{title:'Lección 3: Tener en cuenta distintas opiniones',objective:'Explica cómo se consideran varias opiniones antes de responder.','grammar':'Prendre en considération un avis signifie l’examiner avant de décider; relever un point positif permet de reconnaître un élément réussi.',fresh:[5,6],review:[2,3]},
{title:'Lección 4: Matizar y responder',objective:'Presenta una valoración equilibrada y responde a una objeción.','grammar':'Une observation nuancée tient compte de plusieurs aspects; répondre à une objection consiste à expliquer son point de vue avec des raisons.',fresh:[7,8],review:[4,5,6]},
{title:'Lección 5: Aprender de los comentarios',objective:'Reconoce un error y explica cómo una práctica puede evolucionar.','grammar':'Reconnaître une erreur permet de corriger une action; un échange de commentaires peut aider à faire évoluer sa pratique.',fresh:[9,10,11],review:[1,7,8]}
],[
[0,'Explica qué características tiene una retroalimentación que ayuda a progresar.','Incluye «un retour constructif» y «une remarque précise».','Un retour constructif présente une remarque précise et propose une manière de progresser.'],
[4,'Describe cómo un equipo puede recibir una sugerencia de otro departamento.','Usa «accueillir une suggestion» y «prendre en considération un avis».','L’équipe accueille une suggestion et prend en considération chaque avis avant de répondre.'],
[7,'Explica cómo presentar una valoración sin simplificar demasiado la situación.','Incluye «une observation nuancée» y «étayer une appréciation».','Une observation nuancée permet de étayer une appréciation avec des faits et des exemples.'],
[11,'Describe cómo un intercambio de comentarios puede ayudar a mejorar el trabajo.','Usa «un échange de commentaires» y «faire évoluer sa pratique».','Un échange de retours peut aider chacun à faire évoluer sa pratique au quotidien.']
]);
const u38=[
v('fr_b1_u38_v01','présenter des résultats','presentar resultados','La chercheuse présente des résultats obtenus après plusieurs mois de travail.','La investigadora presenta resultados obtenidos después de varios meses de trabajo.'),
v('fr_b1_u38_v02','un argument principal','un argumento principal','L’argument principal est annoncé au début de la présentation.','El argumento principal se anuncia al comienzo de la presentación.'),
v('fr_b1_u38_v03','un élément de preuve','un elemento de prueba','Chaque élément de preuve doit être lié à une source identifiable.','Cada elemento de prueba debe estar vinculado a una fuente identificable.'),
v('fr_b1_u38_v04','un graphique comparatif','un gráfico comparativo','Un graphique comparatif montre les différences entre les deux périodes.','Un gráfico comparativo muestra las diferencias entre los dos períodos.'),
v('fr_b1_u38_v05','faire ressortir','hacer resaltar','Le rapport fait ressortir une différence importante entre les groupes.','El informe pone de relieve una diferencia importante entre los grupos.'),
v('fr_b1_u38_v06','interpréter des chiffres','interpretar cifras','Il faut interpréter les chiffres en tenant compte du contexte.','Hay que interpretar las cifras teniendo en cuenta el contexto.'),
v('fr_b1_u38_v07','une tendance générale','una tendencia general','Les données indiquent une tendance générale, mais pas une règle absolue.','Los datos indican una tendencia general, pero no una regla absoluta.'),
v('fr_b1_u38_v08','une limite de l’analyse','un límite del análisis','La limite de l’analyse est expliquée dans la dernière partie du rapport.','El límite del análisis se explica en la última parte del informe.'),
v('fr_b1_u38_v09','une recommandation prioritaire','una recomendación prioritaria','Le comité présente une recommandation prioritaire pour la prochaine étape.','El comité presenta una recomendación prioritaria para la siguiente etapa.'),
v('fr_b1_u38_v10','justifier un choix','justificar una elección','La responsable justifie son choix à partir des données disponibles.','La responsable justifica su elección a partir de los datos disponibles.'),
v('fr_b1_u38_v11','anticiper une question','anticipar una pregunta','Préparer plusieurs exemples aide à anticiper une question du public.','Preparar varios ejemplos ayuda a anticipar una pregunta del público.'),
v('fr_b1_u38_v12','ouvrir des perspectives','abrir perspectivas','Le rapport ouvre des perspectives pour les mois à venir.','El informe concluye con una perspectiva para los próximos meses.')
];
const unit38=makeUnit(38,'Presentar resultados y defender una recomendación','Organiza una presentación de resultados, utiliza datos y pruebas para defender una interpretación y formula una recomendación teniendo en cuenta los límites del análisis.','Pour présenter des résultats, on peut annoncer un argument principal, faire ressortir une tendance et interpréter des chiffres. Pour rester prudent, il faut aussi expliquer une limite de l’analyse et relier chaque élément de preuve à sa source.','Une tendance générale n’est pas une règle absolue. Un élément de preuve appuie une affirmation, mais ne suffit pas toujours à démontrer toute une explication.',u38,[
{title:'Lección 1: Organizar la presentación',objective:'Presenta resultados y anuncia la idea principal de una exposición.','grammar':'Présenter des résultats consiste à expliquer ce qui a été observé; un argument principal donne le fil directeur de la présentation.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Utilizar recursos visuales',objective:'Describe cómo un gráfico permite comparar datos y destacar diferencias.','grammar':'Un graphique comparatif permet de visualiser des différences; faire ressortir signifie rendre un élément plus visible ou plus clair.',fresh:[3,4],review:[0,1]},
{title:'Lección 3: Interpretar los datos',objective:'Explica una tendencia sin presentar los datos como una regla absoluta.','grammar':'Interpréter des chiffres exige de tenir compte du contexte; une tendance générale décrit une orientation observée dans plusieurs données.',fresh:[5,6],review:[2,3]},
{title:'Lección 4: Reconocer los límites',objective:'Identifica qué puede y qué no puede demostrar un análisis.','grammar':'Une limite de l’analyse indique ce que les données ne permettent pas de conclure; un élément de preuve doit soutenir précisément l’affirmation présentée.',fresh:[7,8],review:[4,5,6]},
{title:'Lección 5: Defender una recomendación',objective:'Justifica una recomendación y prepara una conclusión para el público.','grammar':'Justifier un choix consiste à donner des raisons; anticiper une question aide à préparer une réponse avant de ouvrir des perspectives.',fresh:[9,10,11],review:[1,7,8]}
],[
[0,'Explica cómo presentar resultados de una investigación de manera ordenada.','Incluye «présenter des résultats» y «un argument principal».','Je vais présenter des résultats et expliquer l’argument principal de cette étude.'],
[4,'Describe cómo un gráfico puede ayudar a comprender una diferencia.','Usa «un graphique comparatif» y «faire ressortir».','Un graphique comparatif permet de faire ressortir les différences entre deux périodes.'],
[7,'Explica por qué hay que indicar los límites de un análisis.','Incluye «une limite de l’analyse» y «un élément de preuve».','Une limite de l’analyse doit être précisée pour interpréter chaque élément de preuve correctement.'],
[11,'Concluye una presentación y propone una dirección para el futuro.','Usa «une recommandation prioritaire» y «ouvrir des perspectives».','Nous présentons une recommandation prioritaire et ouvrons des perspectives pour la suite.']
]);
const u39=[
v('fr_b1_u39_v01','une période de transition','un período de transición','Une période de transition permet aux équipes de s’adapter progressivement.','Un período de transición permite que los equipos se adapten progresivamente.'),
v('fr_b1_u39_v02','annoncer un changement','anunciar un cambio','La direction annonce un changement lors d’une réunion avec le personnel.','La dirección anuncia un cambio durante una reunión con el personal.'),
v('fr_b1_u39_v03','expliquer les raisons d’une décision','explicar los motivos de una decisión','Le responsable explique les raisons d’une décision avant sa mise en œuvre.','La persona responsable explica los motivos de una decisión antes de su implementación.'),
v('fr_b1_u39_v04','anticiper les réactions','anticipar las reacciones','Il est utile d’anticiper les réactions des personnes concernées.','Es útil anticipar las reacciones de las personas afectadas.'),
v('fr_b1_u39_v05','accompagner les équipes','acompañar a los equipos','Des formations courtes peuvent accompagner les équipes pendant le changement.','Formaciones breves pueden acompañar a los equipos durante el cambio.'),
v('fr_b1_u39_v06','s’adapter à une nouvelle méthode','adaptarse a un nuevo método','Les employés doivent s’adapter à une nouvelle méthode de travail.','Los empleados deben adaptarse a un nuevo método de trabajo.'),
v('fr_b1_u39_v07','une résistance au changement','una resistencia al cambio','Une résistance au changement peut apparaître lorsque les raisons ne sont pas claires.','Una resistencia al cambio puede aparecer cuando los motivos no están claros.'),
v('fr_b1_u39_v08','faciliter la transition','facilitar la transición','Un calendrier progressif peut faciliter la transition.','Un calendario progresivo puede facilitar la transición.'),
v('fr_b1_u39_v09','maintenir le dialogue','mantener el diálogo','La direction doit maintenir le dialogue avec les personnes concernées.','La dirección debe mantener el diálogo con las personas afectadas.'),
v('fr_b1_u39_v10','une étape de mise en œuvre','una etapa de implementación','Chaque étape de mise en œuvre fait l’objet d’un suivi.','Cada etapa de implementación es objeto de seguimiento.'),
v('fr_b1_u39_v11','évaluer l’adhésion','evaluar la aceptación','Un questionnaire permet d’évaluer l’adhésion des équipes au projet.','Un cuestionario permite evaluar la aceptación del proyecto por parte de los equipos.'),
v('fr_b1_u39_v12','ajuster l’accompagnement','ajustar el acompañamiento','Les responsables ajustent l’accompagnement selon les besoins observés.','Las personas responsables ajustan el acompañamiento según las necesidades observadas.')
];
const unit39=makeUnit(39,'Acompañar el cambio en una organización','Explica cómo se comunica un cambio, cómo se anticipan las reacciones y qué medidas ayudan a los equipos a adaptarse durante su implementación.','Annoncer un changement et expliquer les raisons d’une décision permettent de rendre le projet compréhensible. Les expressions accompagner les équipes, faciliter la transition et ajuster l’accompagnement décrivent un soutien progressif.','Une résistance au changement ne signifie pas nécessairement un refus définitif; elle peut signaler une inquiétude, un manque d’information ou un besoin d’accompagnement.',u39,[
{title:'Lección 1: Comprender la transición',objective:'Describe un período de transición y explica cómo se anuncia un cambio.','grammar':'Une période de transition laisse du temps pour s’adapter; annoncer un changement permet d’informer les personnes concernées.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Anticipar las reacciones',objective:'Explica por qué conviene anticipar las reacciones antes de implementar una decisión.','grammar':'Anticiper les réactions consiste à prévoir différentes réponses possibles; expliquer les raisons d’une décision aide à clarifier son objectif.',fresh:[3,4],review:[0,1]},
{title:'Lección 3: Adaptarse a nuevas prácticas',objective:'Describe cómo los equipos aprenden a utilizar un método diferente.','grammar':'S’adapter à une nouvelle méthode demande parfois du temps; accompagner les équipes peut faciliter l’apprentissage.',fresh:[5,6],review:[2,3]},
{title:'Lección 4: Facilitar la implementación',objective:'Explica cómo se organiza una transición y cómo se mantiene la comunicación.','grammar':'Faciliter la transition peut passer par plusieurs étapes; maintenir le dialogue permet de partager les difficultés rencontrées.',fresh:[7,8],review:[4,5,6]},
{title:'Lección 5: Evaluar la aceptación y ajustar el apoyo',objective:'Explica cómo se comprueba la aceptación del cambio y se adapta el acompañamiento.','grammar':'Une étape de mise en œuvre correspond à une phase concrète du projet; évaluer l’adhésion aide à ajuster l’accompagnement.',fresh:[9,10,11],review:[1,7,8]}
],[
[0,'Explica por qué un cambio importante puede necesitar un período de adaptación.','Incluye «une période de transition» y «annoncer un changement».','Une période de transition permet aux équipes de s’adapter après l’annonce d’un changement.'],
[3,'Describe cómo una organización puede prepararse para las reacciones de sus empleados.','Usa «anticiper les réactions» y «accompagner les équipes».','La direction doit anticiper les réactions et accompagner les équipes pendant cette période.'],
[6,'Explica por qué puede aparecer resistencia cuando se introduce un método nuevo.','Incluye «une résistance au changement» y «s’adapter à une nouvelle méthode».','Une résistance au changement peut apparaître quand chacun doit s’adapter à une nouvelle méthode.'],
[11,'Describe cómo se puede ajustar el apoyo durante la implementación.','Usa «évaluer l’adhésion» y «ajuster l’accompagnement».','Il faut évaluer l’adhésion des équipes et ajuster l’accompagnement selon leurs besoins.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.fr=root.GUARDI_CURRICULUM_BLOCKS.fr||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1=root.GUARDI_CURRICULUM_BLOCKS.fr.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1['37-39']=Object.freeze({units:Object.freeze([unit37,unit38,unit39])});
})(typeof window!=='undefined'?window:globalThis);
