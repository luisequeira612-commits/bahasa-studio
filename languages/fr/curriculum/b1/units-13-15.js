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
const u13=[
v('fr_b1_u13_v01','une formation continue','una formación continua','La formation continue permet d’actualiser ses compétences.','La formación continua permite actualizar las competencias.'),
v('fr_b1_u13_v02','un parcours de formation','un itinerario formativo','Son parcours de formation comprend plusieurs modules.','Su itinerario formativo comprende varios módulos.'),
v('fr_b1_u13_v03','un apprentissage autonome','un aprendizaje autónomo','L’apprentissage autonome demande de l’organisation.','El aprendizaje autónomo requiere organización.'),
v('fr_b1_u13_v04','une compétence transférable','una competencia transferible','La communication est une compétence transférable.','La comunicación es una competencia transferible.'),
v('fr_b1_u13_v05','un prérequis','un requisito previo','Ce cours exige un prérequis en mathématiques.','Este curso exige un requisito previo en matemáticas.'),
v('fr_b1_u13_v06','une évaluation formative','una evaluación formativa','Une évaluation formative aide à progresser.','Una evaluación formativa ayuda a progresar.'),
v('fr_b1_u13_v07','un programme d’études','un programa de estudios','Le programme d’études sera révisé cette année.','El programa de estudios será revisado este año.'),
v('fr_b1_u13_v08','valider des acquis','validar conocimientos adquiridos','Cette procédure permet de valider des acquis.','Este procedimiento permite validar conocimientos adquiridos.'),
v('fr_b1_u13_v09','un diplôme reconnu','un título reconocido','Elle souhaite obtenir un diplôme reconnu.','Ella desea obtener un título reconocido.'),
v('fr_b1_u13_v10','un stage d’observation','una práctica de observación','Le stage d’observation dure deux semaines.','La práctica de observación dura dos semanas.'),
v('fr_b1_u13_v11','un enseignement à distance','una enseñanza a distancia','L’enseignement à distance offre plus de flexibilité.','La enseñanza a distancia ofrece más flexibilidad.'),
v('fr_b1_u13_v12','un objectif pédagogique','un objetivo pedagógico','Chaque activité répond à un objectif pédagogique.','Cada actividad responde a un objetivo pedagógico.')
];
const unit13=makeUnit(13,'Formación continua y aprendizaje autónomo','Habla de formación a lo largo de la vida, describe itinerarios educativos y explica cómo se reconocen competencias adquiridas.','Les expressions permettre de y afin de presentan la finalidad de una formación. Un prérequis indica lo que se necesita antes de empezar; valider des acquis permite reconocer conocimientos ya demostrados.','Une évaluation formative ayuda a mejorar durante el aprendizaje; no es lo mismo que una evaluación final. Un diplôme reconnu acredita una formación según criterios oficiales.',u13,[
{title:'Lección 1: Formación y trayectorias',objective:'Describe una formación y las etapas de un itinerario educativo.',grammar:'Une formation continue permite actualizar conocimientos; un parcours de formation organiza módulos y etapas.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Aprendizaje y competencias',objective:'Explica cómo se aprende de forma autónoma y qué habilidades pueden aplicarse en distintos contextos.',grammar:'Un apprentissage autonome exige organización; une compétence transférable puede utilizarse en diferentes actividades.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Evaluación y progreso',objective:'Describe una evaluación que acompaña el proceso de aprendizaje.',grammar:'Une évaluation formative identifica avances y aspectos por mejorar; un programme d’études organiza contenidos.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Reconocer conocimientos',objective:'Explica cómo se reconocen competencias y conocimientos previos.',grammar:'Valider des acquis consiste en reconocer conocimientos demostrados; un diplôme reconnu acredita una formación.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Prácticas y objetivos',objective:'Habla de prácticas de observación y de formación a distancia.',grammar:'Un stage d’observation permite conocer una actividad; un enseignement à distance utiliza medios digitales; un objectif pédagogique define el resultado esperado.',fresh:[9,10,11],review:[5,8]}
],[
[0,'Explica por qué una persona puede seguir formándose durante su vida laboral.','Usa «une formation continue» y menciona una competencia.','La formation continue permet d’actualiser ses compétences et de s’adapter aux changements.'],
[3,'Describe una habilidad que puede utilizarse en distintos trabajos.','Incluye «une compétence transférable» y un ejemplo.','La communication est une compétence transférable dans de nombreux secteurs professionnels.'],
[7,'Explica cómo se pueden reconocer conocimientos adquiridos fuera de un curso.','Usa «valider des acquis» y una frase completa.','Cette procédure permet de valider des acquis grâce à une évaluation adaptée.'],
[10,'Describe una modalidad de enseñanza que no exige estar en un aula.','Usa «un enseignement à distance» y una ventaja.','L’enseignement à distance offre plus de flexibilité aux personnes qui travaillent.']
]);
const u14=[
v('fr_b1_u14_v01','la santé publique','la salud pública','La santé publique vise à protéger la population.','La salud pública busca proteger a la población.'),
v('fr_b1_u14_v02','une campagne de prévention','una campaña de prevención','Une campagne de prévention informe les habitants.','Una campaña de prevención informa a los habitantes.'),
v('fr_b1_u14_v03','un dépistage précoce','una detección temprana','Le dépistage précoce améliore les chances de traitement.','La detección temprana mejora las posibilidades de tratamiento.'),
v('fr_b1_u14_v04','une vaccination obligatoire','una vacunación obligatoria','La vaccination obligatoire fait l’objet d’un débat.','La vacunación obligatoria es objeto de debate.'),
v('fr_b1_u14_v05','un facteur de risque','un factor de riesgo','Le tabac constitue un facteur de risque pour plusieurs maladies.','El tabaco constituye un factor de riesgo para varias enfermedades.'),
v('fr_b1_u14_v06','une maladie chronique','una enfermedad crónica','Une maladie chronique nécessite parfois un suivi régulier.','Una enfermedad crónica a veces requiere seguimiento regular.'),
v('fr_b1_u14_v07','un système de soins','un sistema de atención sanitaria','Le système de soins doit répondre aux besoins.','El sistema de atención sanitaria debe responder a las necesidades.'),
v('fr_b1_u14_v08','un accès aux soins','un acceso a la atención médica','L’accès aux soins varie selon les régions.','El acceso a la atención médica varía según las regiones.'),
v('fr_b1_u14_v09','un professionnel de santé','un profesional sanitario','Un professionnel de santé explique les options.','Un profesional sanitario explica las opciones.'),
v('fr_b1_u14_v10','une mesure sanitaire','una medida sanitaria','La mesure sanitaire sera réévaluée.','La medida sanitaria será reevaluada.'),
v('fr_b1_u14_v11','une prise en charge','una atención / tratamiento integral','La prise en charge commence après le diagnostic.','La atención comienza después del diagnóstico.'),
v('fr_b1_u14_v12','une épidémie saisonnière','una epidemia estacional','Une épidémie saisonnière met les services sous pression.','Una epidemia estacional pone los servicios bajo presión.')
];
const unit14=makeUnit(14,'Salud pública y prevención','Describe medidas colectivas de prevención, explica cómo se organizan los servicios sanitarios y habla de la detección y el seguimiento de enfermedades.','Les expressions viser à y permettre de presentan los objetivos de una medida. Une prise en charge describe el acompañamiento sanitario; un facteur de risque indica una circunstancia que aumenta la probabilidad de un problema.','La santé publique se ocupa de la protección de la población; un professionnel de santé atiende a personas. Una medida sanitaria puede debatirse y revisarse según sus efectos.',u14,[
{title:'Lección 1: Salud de la población',objective:'Explica qué busca proteger la salud pública.',grammar:'La santé publique se centra en la población; une campagne de prévention comunica medidas para reducir riesgos.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Detección y vacunación',objective:'Habla de la detección temprana y de una medida de prevención.',grammar:'Un dépistage précoce busca identificar un problema cuanto antes; une vaccination obligatoire puede formar parte de un debate público.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Riesgos y enfermedades',objective:'Describe factores de riesgo y enfermedades que requieren seguimiento.',grammar:'Un facteur de risque aumenta la probabilidad de un problema; une maladie chronique puede necesitar un seguimiento prolongado.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Servicios y acceso',objective:'Explica cómo se organizan los servicios de atención médica.',grammar:'Un système de soins reúne servicios sanitarios; un accès aux soins describe la posibilidad de recibir atención.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Medidas y seguimiento',objective:'Describe una medida sanitaria y el acompañamiento de los pacientes.',grammar:'Une mesure sanitaire organiza una acción de protección; une prise en charge describe la atención posterior al diagnóstico.',fresh:[9,10,11],review:[5,8]}
],[
[0,'Explica cuál es el objetivo de la salud pública.','Usa «la santé publique» y menciona a quién protege.','La santé publique vise à protéger la population et à prévenir les risques collectifs.'],
[2,'Describe por qué es útil detectar una enfermedad temprano.','Incluye «un dépistage précoce» y su efecto.','Le dépistage précoce améliore les chances de traitement et permet d’agir plus rapidement.'],
[8,'Explica qué puede hacer un profesional sanitario antes de un tratamiento.','Usa «un professionnel de santé» y un verbo de comunicación.','Un professionnel de santé explique les options et répond aux questions du patient.'],
[10,'Describe cuándo comienza la atención de una persona enferma.','Usa «une prise en charge» y una referencia temporal.','La prise en charge commence après le diagnostic et se poursuit selon les besoins.']
]);
const u15=[
v('fr_b1_u15_v01','une charge mentale','una carga mental','La charge mentale peut augmenter pendant les périodes de stress.','La carga mental puede aumentar durante los períodos de estrés.'),
v('fr_b1_u15_v02','un état émotionnel','un estado emocional','Son état émotionnel influence ses décisions.','Su estado emocional influye en sus decisiones.'),
v('fr_b1_u15_v03','une réaction impulsive','una reacción impulsiva','Une réaction impulsive peut aggraver le conflit.','Una reacción impulsiva puede empeorar el conflicto.'),
v('fr_b1_u15_v04','un schéma de pensée','un patrón de pensamiento','Un schéma de pensée peut influencer notre interprétation.','Un patrón de pensamiento puede influir en nuestra interpretación.'),
v('fr_b1_u15_v05','un sentiment de culpabilité','un sentimiento de culpa','Un sentiment de culpabilité peut peser longtemps.','Un sentimiento de culpa puede pesar durante mucho tiempo.'),
v('fr_b1_u15_v06','une bonne estime de soi','una autoestima','Une bonne estime de soi aide à poser des limites.','Una autoestima estable ayuda a establecer límites.'),
v('fr_b1_u15_v07','un signal d’alerte','una señal de alerta','La fatigue persistante peut être un signal d’alerte.','La fatiga persistente puede ser una señal de alerta.'),
v('fr_b1_u15_v08','une stratégie d’adaptation','una estrategia de adaptación','Chacun développe une stratégie d’adaptation différente.','Cada persona desarrolla una estrategia de adaptación diferente.'),
v('fr_b1_u15_v09','gérer la frustration','gestionar la frustración','Il apprend à gérer la frustration au travail.','Él aprende a gestionar la frustración en el trabajo.'),
v('fr_b1_u15_v10','exprimer ses limites','expresar sus límites','Il est important d’exprimer ses limites clairement.','Es importante expresar los propios límites con claridad.'),
v('fr_b1_u15_v11','prendre du recul','tomar distancia / perspectiva','Prendre du recul permet d’analyser la situation.','Tomar distancia permite analizar la situación.'),
v('fr_b1_u15_v12','une relation équilibrée','una relación equilibrada','Une relation équilibrée repose sur le respect mutuel.','Una relación equilibrada se basa en el respeto mutuo.')
];
const unit15=makeUnit(15,'Estrés, emociones y relaciones equilibradas','Explica cómo influyen las emociones y los patrones de pensamiento, describe estrategias de adaptación y expresa límites personales con respeto.','Les expressions permettre de y aider à introducen efectos o recursos. Prendre du recul permite observar una situación con más distancia; exprimer ses limites comunica necesidades y condiciones personales.','Une réaction impulsive es una respuesta inmediata; prendre du recul supone analizar antes de actuar. Une bonne estime de soi no equivale a sentirse superior a otras personas.',u15,[
{title:'Lección 1: Carga mental y emociones',objective:'Describe cómo el estrés puede afectar el estado emocional.',grammar:'Une charge mentale reúne preocupaciones y responsabilidades; un état émotionnel influye en la manera de reaccionar.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Pensamientos y culpa',objective:'Explica cómo un patrón de pensamiento puede influir en una reacción.',grammar:'Un schéma de pensée orienta la interpretación; un sentiment de culpabilité puede persistir después de un acontecimiento.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Autoestima y señales',objective:'Habla de la autoestima y reconoce una señal de alerta.',grammar:'Une bonne estime de soi estable ayuda a expresar necesidades; un signal d’alerte indica que conviene prestar atención.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Adaptación y frustración',objective:'Describe una estrategia para afrontar una situación difícil.',grammar:'Une stratégie d’adaptation ayuda a responder a una dificultad; gérer la frustration describe el control de una reacción.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Límites y relaciones',objective:'Expresa límites personales y explica cómo tomar distancia antes de decidir.',grammar:'Exprimer ses limites comunica necesidades; prendre du recul permite analizar una situación; une relation équilibrée se basa en el respeto mutuo.',fresh:[9,10,11],review:[5,8]}
],[
[0,'Describe cómo puede aumentar la carga mental durante una etapa difícil.','Usa «une charge mentale» y menciona una causa.','La charge mentale peut augmenter pendant les périodes de stress et de changement.'],
[5,'Explica cómo una autoestima estable puede ayudar en una relación.','Incluye «une bonne estime de soi» y una consecuencia.','Une bonne estime de soi aide à poser des limites et à communiquer ses besoins.'],
[8,'Describe una estrategia para gestionar la frustración.','Usa «gérer la frustration» en presente.','Il apprend à gérer la frustration au travail en prenant quelques minutes de recul.'],
[10,'Explica por qué conviene tomar distancia antes de reaccionar.','Usa «prendre du recul» y una consecuencia.','Prendre du recul permet d’analyser la situation avant de prendre une décision.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.fr=root.GUARDI_CURRICULUM_BLOCKS.fr||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1=root.GUARDI_CURRICULUM_BLOCKS.fr.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1['13-15']={units:[unit13,unit14,unit15]};
})(typeof window!=='undefined'?window:globalThis);
