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
const u1=[
v('fr_b1_u1_v01','une étape marquante','una etapa significativa','Cette année a représenté une étape marquante dans ma vie.','Este año representó una etapa significativa en mi vida.'),
v('fr_b1_u1_v02','un tournant','un punto de inflexión','Cette rencontre a été un tournant dans son parcours.','Este encuentro fue un punto de inflexión en su trayectoria.'),
v('fr_b1_u1_v03','un parcours','una trayectoria / recorrido','Son parcours professionnel a changé après cette expérience.','Su trayectoria profesional cambió después de esta experiencia.'),
v('fr_b1_u1_v04','un événement déclencheur','un acontecimiento desencadenante','Un événement déclencheur l’a poussé à changer de métier.','Un acontecimiento desencadenante lo impulsó a cambiar de profesión.'),
v('fr_b1_u1_v05','prendre conscience de','tomar conciencia de','Avec le temps, elle a pris conscience de ses priorités.','Con el tiempo, ella tomó conciencia de sus prioridades.'),
v('fr_b1_u1_v06','surmonter','superar','Elle a surmonté plusieurs obstacles avant de réussir.','Ella superó varios obstáculos antes de lograrlo.'),
v('fr_b1_u1_v07','faire face à','hacer frente a','Nous avons dû faire face à une situation inattendue.','Tuvimos que hacer frente a una situación inesperada.'),
v('fr_b1_u1_v08','à la suite de','a raíz de / como consecuencia de','À la suite de cette expérience, j’ai repris mes études.','A raíz de esta experiencia, retomé mis estudios.'),
v('fr_b1_u1_v09','jusqu’alors','hasta entonces','Jusqu’alors, elle travaillait dans une petite entreprise.','Hasta entonces, ella trabajaba en una pequeña empresa.'),
v('fr_b1_u1_v10','par la suite','posteriormente / después','Par la suite, il a créé sa propre association.','Posteriormente, creó su propia asociación.'),
v('fr_b1_u1_v11','un changement profond','un cambio profundo','Ce déménagement a provoqué un changement profond.','Esta mudanza provocó un cambio profundo.'),
v('fr_b1_u1_v12','se remettre en question','cuestionarse / replantearse las cosas','Cette expérience m’a amené à me remettre en question.','Esta experiencia me llevó a cuestionarme.')
];
const unit1=makeUnit(1,'Experiencias personales y cambios de vida','Relata experiencias significativas, explica cómo cambiaron tus prioridades y organiza los acontecimientos en el tiempo.','Para narrar, combina el passé composé para los hechos terminados, el imparfait para el contexto y el plus-que-parfait para una acción anterior a otra en el pasado. Jusqu’alors sitúa una situación anterior; par la suite introduce lo que ocurrió después.','No confundas à la suite de (a raíz de) con par la suite (posteriormente). El plus-que-parfait presenta una acción anterior a otro momento pasado.',u1,[
{title:'Lección 1: Etapas y puntos de inflexión',objective:'Identifica momentos que marcaron un cambio personal.',grammar:'Une étape marquante nombra un momento significativo; un tournant señala un cambio decisivo en una trayectoria.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Causas de un cambio',objective:'Explica qué acontecimiento inició una transformación.',grammar:'Un événement déclencheur provoca una reacción o un cambio; prendre conscience de introduce algo que una persona llega a comprender.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Dificultades y respuestas',objective:'Describe cómo alguien afrontó y superó una dificultad.',grammar:'Faire face à presenta el problema afrontado; surmonter expresa que se consigue superar una dificultad.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Ordenar los acontecimientos',objective:'Explica qué ocurrió antes y qué sucedió como consecuencia.',grammar:'À la suite de introduce la causa o el hecho anterior; jusqu’alors sitúa el límite de una situación pasada.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Consecuencias a largo plazo',objective:'Cuenta qué pasó después y cómo cambió una persona.',grammar:'Par la suite organiza hechos posteriores; se remettre en question describe una revisión de las propias decisiones.',fresh:[9,10,11],review:[5,8]}
],[
[2,'Escribe dos frases sobre cómo cambió la trayectoria de una persona.','Incluye «un parcours» y un marcador temporal.','Son parcours professionnel a changé après cette expérience. Par la suite, elle a repris ses études.'],
[5,'Explica cómo una persona superó una dificultad.','Usa «surmonter» y menciona un obstáculo concreto.','Elle a surmonté plusieurs obstacles avant de trouver une solution.'],
[9,'Cuenta qué hizo alguien posteriormente.','Comienza la segunda frase con «par la suite».','Par la suite, il a créé sa propre association.'],
[11,'Describe cómo una experiencia llevó a alguien a replantearse sus decisiones.','Usa «se remettre en question» en una frase completa.','Cette expérience m’a amené à me remettre en question.']
]);
const u2=[
v('fr_b1_u2_v01','un argument','un argumento','Son argument repose sur des données vérifiables.','Su argumento se basa en datos verificables.'),
v('fr_b1_u2_v02','un contre-argument','un contraargumento','Elle présente un contre-argument avant de conclure.','Ella presenta un contraargumento antes de concluir.'),
v('fr_b1_u2_v03','une objection','una objeción','Le participant formule une objection précise.','El participante formula una objeción precisa.'),
v('fr_b1_u2_v04','une nuance','un matiz','Cette nuance change le sens de la proposition.','Este matiz cambia el sentido de la propuesta.'),
v('fr_b1_u2_v05','étayer','respaldar / fundamentar','Il faut étayer cette affirmation avec des exemples.','Hay que fundamentar esta afirmación con ejemplos.'),
v('fr_b1_u2_v06','remettre en cause','cuestionar / poner en duda','Ces résultats remettent en cause notre hypothèse.','Estos resultados ponen en duda nuestra hipótesis.'),
v('fr_b1_u2_v07','admettre','admitir / reconocer','Je dois admettre que cette solution est plus simple.','Debo admitir que esta solución es más sencilla.'),
v('fr_b1_u2_v08','concéder','conceder / reconocer parcialmente','Elle concède que le délai était trop court.','Ella reconoce que el plazo era demasiado corto.'),
v('fr_b1_u2_v09','toutefois','sin embargo / no obstante','Le projet est coûteux ; toutefois, il reste réalisable.','El proyecto es costoso; sin embargo, sigue siendo viable.'),
v('fr_b1_u2_v10','en revanche','en cambio / por el contrario','Cette méthode est rapide ; en revanche, elle demande de la précision.','Este método es rápido; en cambio, requiere precisión.'),
v('fr_b1_u2_v11','dans la mesure où','en la medida en que','La proposition est acceptable dans la mesure où chacun peut participer.','La propuesta es aceptable en la medida en que todos puedan participar.'),
v('fr_b1_u2_v12','il n’en demeure pas moins que','no deja de ser cierto que','Il n’en demeure pas moins que la décision aura des conséquences.','No deja de ser cierto que la decisión tendrá consecuencias.')
];
const unit2=makeUnit(2,'Argumentar y matizar una opinión','Defiende una postura con razones, responde a objeciones y reconoce límites sin reducir el debate a un simple acuerdo o desacuerdo.','Un argumento puede apoyarse con ejemplos y datos mediante étayer. Toutefois y en revanche introducen contrastes; dans la mesure où precisa una condición o justificación. Il n’en demeure pas moins que permite mantener una conclusión pese a una objeción.','No uses toutefois y en revanche como equivalentes absolutos: toutefois introduce una reserva; en revanche contrapone dos aspectos.',u2,[
{title:'Lección 1: Argumentos y contraargumentos',objective:'Presenta una razón y anticipa una postura contraria.',grammar:'Un argument apoya una postura; un contre-argument responde a esa razón desde otra perspectiva.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Objeciones y matices',objective:'Formula una objeción y explica un matiz importante.',grammar:'Une objection cuestiona una afirmación; une nuance limita o precisa su alcance.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Fundamentar y cuestionar',objective:'Apoya una afirmación y evalúa una hipótesis.',grammar:'Étayer una afirmación consiste en aportar razones o pruebas; remettre en cause expresa cuestionar su validez.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Reconocer parcialmente',objective:'Admite un punto válido sin abandonar toda tu postura.',grammar:'Admettre reconoce un hecho o una razón; concéder reconoce una parte del argumento contrario.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Contrastar y concluir',objective:'Organiza contrastes y formula una conclusión matizada.',grammar:'Toutefois introduce una reserva; en revanche contrapone dos aspectos; dans la mesure où expresa una condición o justificación.',fresh:[9,10,11],review:[5,8]}
],[
[4,'Escribe una afirmación y respáldala con un ejemplo.','Usa «étayer» para explicar cómo se apoya una idea.','Il faut étayer cette affirmation avec des exemples concrets.'],
[7,'Reconoce una parte de la postura contraria.','Incluye «concéder que» y una idea completa.','Je concède que cette solution est utile, mais elle reste coûteuse.'],
[9,'Compara dos aspectos opuestos de una misma opción.','Conecta las ideas con «en revanche».','Cette méthode est rapide ; en revanche, elle demande de la précision.'],
[11,'Escribe una conclusión que admita una objeción sin perder la idea principal.','Empieza con «il n’en demeure pas moins que».','Il n’en demeure pas moins que la décision aura des conséquences importantes.']
]);
const u3=[
v('fr_b1_u3_v01','un dispositif','un dispositivo / sistema','Ce dispositif contrôle la température de la pièce.','Este dispositivo controla la temperatura de la habitación.'),
v('fr_b1_u3_v02','un mécanisme','un mecanismo','Le mécanisme bloque la porte automatiquement.','El mecanismo bloquea la puerta automáticamente.'),
v('fr_b1_u3_v03','un fonctionnement','un funcionamiento','Le manuel explique le fonctionnement de l’appareil.','El manual explica el funcionamiento del aparato.'),
v('fr_b1_u3_v04','un composant','un componente','Chaque composant joue un rôle précis.','Cada componente desempeña una función específica.'),
v('fr_b1_u3_v05','une procédure','un procedimiento','La procédure comprend plusieurs étapes de contrôle.','El procedimiento incluye varias etapas de control.'),
v('fr_b1_u3_v06','déclencher','activar / desencadenar','Une alarme se déclenche quand la porte reste ouverte.','Una alarma se activa cuando la puerta permanece abierta.'),
v('fr_b1_u3_v07','entraîner','provocar / ocasionar','Une erreur peut entraîner un arrêt du système.','Un error puede provocar una parada del sistema.'),
v('fr_b1_u3_v08','aboutir à','desembocar en / conducir a','Les vérifications aboutissent à une décision commune.','Las verificaciones conducen a una decisión común.'),
v('fr_b1_u3_v09','être composé de','estar compuesto de','Le filtre est composé de plusieurs couches.','El filtro está compuesto de varias capas.'),
v('fr_b1_u3_v10','permettre de','permitir','Cette fonction permet de régler la vitesse.','Esta función permite regular la velocidad.'),
v('fr_b1_u3_v11','empêcher de','impedir','Un verrou empêche la porte de s’ouvrir.','Un cerrojo impide que la puerta se abra.'),
v('fr_b1_u3_v12','progressivement','progresivamente','La pression augmente progressivement.','La presión aumenta progresivamente.')
];
const unit3=makeUnit(3,'Explicar procesos y funcionamiento','Describe cómo funciona un sistema, presenta sus componentes y explica las consecuencias de una acción o un fallo.','Un dispositif puede estar composé de varios composants. Permettre de expresa una función posible; empêcher de expresa un bloqueo. En una explicación de proceso, los conectores temporales y las construcciones pasivas ayudan a ordenar las etapas.','Distingue déclencher (iniciar un proceso) de entraîner (provocar una consecuencia) y aboutir à (llegar a un resultado).',u3,[
{title:'Lección 1: Sistemas y mecanismos',objective:'Identifica un dispositivo y explica el papel de un mecanismo.',grammar:'Un dispositif designa un sistema diseñado para una función; un mécanisme describe cómo se produce una acción.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Componentes y estructura',objective:'Describe las partes que forman un sistema.',grammar:'Un composant es una de las partes de un conjunto; être composé de presenta los elementos que forman un sistema.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Activar un proceso',objective:'Explica qué inicia un proceso y qué puede provocar.',grammar:'Déclencher expresa iniciar una reacción; entraîner introduce una consecuencia posible.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Resultados y procedimientos',objective:'Describe las etapas de un procedimiento y su resultado.',grammar:'Une procédure organiza acciones; aboutir à presenta el resultado al que conduce una serie de pasos.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Funciones y cambios graduales',objective:'Explica qué permite o impide una función y cómo cambia un proceso.',grammar:'Permettre de expresa una posibilidad; empêcher de expresa un impedimento; progressivement indica un cambio gradual.',fresh:[9,10,11],review:[5,8]}
],[
[3,'Describe el papel de una pieza dentro de un sistema.','Usa «un composant» y explica su función.','Chaque composant joue un rôle précis dans le fonctionnement du dispositif.'],
[5,'Explica qué provoca la activación de una alarma.','Usa «déclencher» en una frase completa.','Une alarme se déclenche quand la porte reste ouverte.'],
[7,'Describe el resultado de una serie de verificaciones.','Incluye «aboutir à» y un resultado concreto.','Les vérifications aboutissent à une décision commune.'],
[10,'Explica qué impide un mecanismo de seguridad.','Usa «empêcher de» con un infinitivo.','Un verrou empêche la porte de s’ouvrir pendant le nettoyage.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.fr=root.GUARDI_CURRICULUM_BLOCKS.fr||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1=root.GUARDI_CURRICULUM_BLOCKS.fr.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1['01-03']={units:[unit1,unit2,unit3]};
})(typeof window!=='undefined'?window:globalThis);
