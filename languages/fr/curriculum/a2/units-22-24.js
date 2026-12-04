(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const tr=(w,prompt)=>({vocabId:w.id,type:'translate_es_target',prompt,answer:w.target,answerLanguage:'fr',explanation:'Traduce al francés.'});
const mc=(w,d1,d2)=>({vocabId:w.id,type:'mc',prompt:'¿Qué significa «'+w.target+'»?',options:[w.esp,d1,d2],answer:0,explanation:'Práctica de vocabulario pendiente de revisión.'});
const fill=(w)=>({vocabId:w.id,type:'fill',prompt:'Completa con la expresión francesa para «'+w.esp+'»: ___',answer:w.target,acceptedAnswers:[w.target],answerLanguage:'fr',explanation:'Completa con la expresión francesa adecuada.'});
const order=(w)=>{const correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:w.id,type:'order',prompt:'Ordena las palabras para expresar «'+w.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye la frase con los tokens disponibles.'};};
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});
const makeUnit=(number,title,desc,grammar,trap,vocab,defs)=>{
 const lessons=defs.map(d=>{
  const vocabIds=d.fresh.map(i=>vocab[i].id),reviewVocabIds=d.review.map(i=>vocab[i].id);
  return lesson(d.title,d.objective,d.grammar,vocabIds,reviewVocabIds,[
   ...d.fresh.map(i=>tr(vocab[i],'Practica «'+vocab[i].esp+'».')),
   ...d.review.map(i=>tr(vocab[i],'Recupera «'+vocab[i].esp+'» sin mirar.'))
  ]);
 });
 const exercises=[
  ...[0,1,2,3].map(i=>tr(vocab[i],'Traduce «'+vocab[i].esp+'».')),
  mc(vocab[4],vocab[5].esp,vocab[6].esp),
  mc(vocab[5],vocab[6].esp,vocab[7].esp),
  mc(vocab[6],vocab[7].esp,vocab[8].esp),
  ...[4,7,8,11].map(i=>fill(vocab[i])),
  ...[0,3,6,9].map(i=>order(vocab[i]))
 ];
 return {unitNumber:number,id:'fr_a2_u'+number,title,desc,grammar,trap,vocab,lessons,exercises};
};
const u22=[
v('fr_a2_u22_v01','à mon avis','en mi opinión','À mon avis, ce film est intéressant.','En mi opinión, esta película es interesante.'),
v('fr_a2_u22_v02','selon moi','según mi opinión','Selon moi, cette idée est utile.','Según mi opinión, esta idea es útil.'),
v('fr_a2_u22_v03','une opinion','una opinión','Chacun peut donner son opinion.','Cada uno puede dar su opinión.'),
v('fr_a2_u22_v04','un point de vue','un punto de vista','Je comprends ton point de vue.','Comprendo tu punto de vista.'),
v('fr_a2_u22_v05','être d’accord','estar de acuerdo','Nous sommes d’accord sur ce sujet.','Estamos de acuerdo sobre este tema.'),
v('fr_a2_u22_v06','ne pas être d’accord','no estar de acuerdo','Je ne suis pas d’accord avec cette décision.','No estoy de acuerdo con esta decisión.'),
v('fr_a2_u22_v07','avoir raison','tener razón','Tu as raison sur ce point.','Tienes razón en este punto.'),
v('fr_a2_u22_v08','avoir tort','estar equivocado','Il a tort cette fois.','Él está equivocado esta vez.'),
v('fr_a2_u22_v09','penser que','pensar que','Je pense que cette solution est simple.','Pienso que esta solución es sencilla.'),
v('fr_a2_u22_v10','trouver que','considerar que','Je trouve que ce quartier est agréable.','Considero que este barrio es agradable.'),
v('fr_a2_u22_v11','pourtant','sin embargo','Il est cher, pourtant il est populaire.','Es caro, sin embargo es popular.'),
v('fr_a2_u22_v12','être pour','estar a favor de','Je suis pour cette proposition.','Estoy a favor de esta propuesta.')
];
const unit22=makeUnit(22,'Opiniones, acuerdos y puntos de vista','Expresa una opinión sencilla, explica preferencias y muestra acuerdo o desacuerdo de forma respetuosa.','À mon avis y selon moi introducen una opinión. Penser que y trouver que van seguidos normalmente del indicativo. Être d’accord se construye con avec o sur; avoir raison y avoir tort expresan si alguien está acertado o equivocado. Pourtant introduce un contraste.','No confundas être d’accord (estar de acuerdo) con avoir raison (tener razón); pourtant introduce contraste y no significa porque.',u22,[
{title:'Lección 1: Dar una opinión',objective:'Introduce una opinión personal sobre un tema cotidiano.',grammar:'À mon avis y selon moi se colocan al comienzo o dentro de la frase para indicar el punto de vista.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Comprender otros puntos de vista',objective:'Explica que comprendes la opinión de otra persona.',grammar:'Un point de vue nombra la perspectiva de alguien; donner son opinion expresa compartir lo que se piensa.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Estar de acuerdo o no',objective:'Expresa acuerdo y desacuerdo con una idea.',grammar:'Être d’accord se construye con avec o sur; la negación se coloca alrededor del verbo conjugado.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Tener razón o equivocarse',objective:'Indica si una persona está acertada o equivocada.',grammar:'Avoir raison y avoir tort se forman con avoir y un sustantivo fijo.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Explicar y contrastar preferencias',objective:'Explica lo que piensas y compara dos ideas.',grammar:'Penser que y trouver que introducen una opinión; pourtant presenta un contraste; être pour expresa apoyo a una propuesta.',fresh:[9,10,11],review:[5,8]}
]);
const u23=[
v('fr_a2_u23_v01','un conseil','un consejo','Merci pour ton conseil.','Gracias por tu consejo.'),
v('fr_a2_u23_v02','conseiller','aconsejar','Je te conseille de te reposer.','Te aconsejo descansar.'),
v('fr_a2_u23_v03','prudent','prudente','Il est prudent de garder une copie.','Es prudente guardar una copia.'),
v('fr_a2_u23_v04','suggérer','sugerir','Je peux suggérer une autre méthode.','Puedo sugerir otro método.'),
v('fr_a2_u23_v05','proposer','proponer','Elle propose de commencer plus tôt.','Ella propone empezar más temprano.'),
v('fr_a2_u23_v06','il vaut mieux','es mejor','Il vaut mieux vérifier les horaires.','Es mejor comprobar los horarios.'),
v('fr_a2_u23_v07','à ta place','en tu lugar','À ta place, je choisirais cette option.','En tu lugar, elegiría esta opción.'),
v('fr_a2_u23_v08','essayer de','intentar','Nous allons essayer de trouver une solution.','Vamos a intentar encontrar una solución.'),
v('fr_a2_u23_v09','éviter de','evitar','Il faut éviter de conduire trop vite.','Hay que evitar conducir demasiado rápido.'),
v('fr_a2_u23_v10','une solution','una solución','Nous cherchons une solution simple.','Buscamos una solución sencilla.'),
v('fr_a2_u23_v11','un avantage','una ventaja','Le principal avantage est le prix.','La principal ventaja es el precio.'),
v('fr_a2_u23_v12','un inconvénient','una desventaja','Le bruit est un inconvénient.','El ruido es una desventaja.')
];
const unit23=makeUnit(23,'Consejos, sugerencias y soluciones','Da consejos sencillos, propone alternativas y explica ventajas e inconvenientes de una opción.','Conseiller, suggérer y proposer pueden construirse con un sustantivo o con de + infinitivo. Il est prudent de + infinitivo expresa una recomendación cuidadosa. Il vaut mieux + infinitivo ofrece una recomendación general. Essayer de y éviter de también van seguidos de infinitivo.','No confundas conseiller (aconsejar) con un conseil (un consejo); después de essayer y éviter se usa de + infinitivo.',u23,[
{title:'Lección 1: Pedir y recibir consejos',objective:'Pide o agradece un consejo para una situación cotidiana.',grammar:'Un conseil es el sustantivo; conseiller es el verbo y prudent describe una opción cuidadosa.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Sugerir alternativas',objective:'Propone otra idea o una manera distinta de hacer algo.',grammar:'Suggérer y proposer pueden ir seguidos de un sustantivo o de de + infinitivo.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Recomendar una opción',objective:'Explica qué opción sería mejor en una situación sencilla.',grammar:'Il vaut mieux + infinitivo expresa una recomendación general; à ta place introduce un consejo personal.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Intentar y evitar',objective:'Habla de acciones que conviene intentar o evitar.',grammar:'Essayer de y éviter de se construyen con infinitivo.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Comparar soluciones',objective:'Compara las ventajas y desventajas de una solución.',grammar:'Une solution responde a un problema; un avantage y un inconvénient presentan aspectos positivos y negativos.',fresh:[9,10,11],review:[5,8]}
]);
const u24=[
v('fr_a2_u24_v01','une possibilité','una posibilidad','Il existe une possibilité de changer la date.','Existe la posibilidad de cambiar la fecha.'),
v('fr_a2_u24_v02','une condition','una condición','Cette condition est importante pour nous.','Esta condición es importante para nosotros.'),
v('fr_a2_u24_v03','un risque','un riesgo','Il y a un risque de retard.','Hay riesgo de retraso.'),
v('fr_a2_u24_v04','une conséquence','una consecuencia','Chaque choix a une conséquence.','Cada elección tiene una consecuencia.'),
v('fr_a2_u24_v05','au cas où','por si acaso','Prends mon numéro au cas où.','Toma mi número por si acaso.'),
v('fr_a2_u24_v06','en cas de','en caso de','En cas de pluie, restez ici.','En caso de lluvia, quédense aquí.'),
v('fr_a2_u24_v07','sinon','si no / de lo contrario','Dépêche-toi, sinon tu vas rater le bus.','Date prisa, si no vas a perder el autobús.'),
v('fr_a2_u24_v08','dans ce cas','en ese caso','Dans ce cas, nous prendrons un taxi.','En ese caso, tomaremos un taxi.'),
v('fr_a2_u24_v09','cela dépend','depende','Cela dépend de la météo.','Depende del clima.'),
v('fr_a2_u24_v10','prévoir','prever / planificar','Nous devons prévoir assez de temps.','Debemos prever suficiente tiempo.'),
v('fr_a2_u24_v11','s’adapter à','adaptarse a','Nous devons nous adapter à la situation.','Debemos adaptarnos a la situación.'),
v('fr_a2_u24_v12','faire un choix','hacer una elección','Tu dois faire un choix avant demain.','Tienes que hacer una elección antes de mañana.')
];
const unit24=makeUnit(24,'Posibilidades, condiciones y consecuencias','Habla de posibilidades, anticipa consecuencias y explica qué harías ante distintas condiciones cotidianas.','Si + présent puede introducir una condición real: si tu as le temps, tu peux venir. En cas de + sustantivo indica una circunstancia; sinon y dans ce cas conectan una condición con su consecuencia. Prévoir y s’adapter à ayudan a hablar de planificación.','En cas de va seguido de un sustantivo; si introduce una frase con verbo. Sinon expresa lo que ocurre si no se cumple la condición.',u24,[
{title:'Lección 1: Posibilidades y condiciones',objective:'Explica si una opción es posible y qué condición debe cumplirse.',grammar:'Une possibilité nombra una opción; une condition indica lo que debe cumplirse.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Riesgos y consecuencias',objective:'Describe un riesgo y lo que puede ocurrir después.',grammar:'Un risque anuncia algo posible y no deseado; une conséquence es el resultado de una acción.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Prepararse para una circunstancia',objective:'Indica qué hacer en caso de que ocurra algo.',grammar:'Au cas où significa por si acaso; en cas de va seguido de un sustantivo.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Explicar qué depende de la situación',objective:'Relaciona una condición con una posible respuesta.',grammar:'Sinon y dans ce cas conectan una condición con su resultado; cela dépend introduce una respuesta variable.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Prever y elegir',objective:'Habla de planificación y de cómo adaptarse a una situación.',grammar:'Prévoir significa anticipar o planificar; s’adapter à indica ajustar el comportamiento a una situación; faire un choix expresa elegir.',fresh:[9,10,11],review:[5,8]}
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.fr=root.GUARDI_CURRICULUM_BLOCKS.fr||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.A2=root.GUARDI_CURRICULUM_BLOCKS.fr.A2||{};

function completeFrenchA2LessonExercises(units) {
  const types = ['mc', 'translate_es_target', 'fill', 'order'];
  for (const unit of units) {
    const byId = new Map(unit.vocab.map(word => [word.id, word]));
    for (const lesson of unit.lessons || []) {
      const exercises = Array.isArray(lesson.exercises) ? lesson.exercises : [];
      const prompts = new Set(exercises.map(exercise => exercise.prompt));
      const ids = [...new Set([...(lesson.vocabIds || []), ...(lesson.reviewVocabIds || [])])];
      const words = ids.map(id => byId.get(id)).filter(Boolean);
      for (const word of unit.vocab) {
        if (words.length >= 4) break;
        if (!words.some(item => item.id === word.id)) words.push(word);
      }
      if (!words.length) throw new Error(unit.id + ' ' + lesson.title + ': no vocabulary for lesson exercises');
      const counts = Object.fromEntries(types.map(type => [type, exercises.filter(item => item.type === type).length]));
      let added = 0;
      while (exercises.length < 12 && added < 12) {
        const type = types.slice().sort((a, b) => counts[a] - counts[b] || types.indexOf(a) - types.indexOf(b))[0];
        const candidates = words.filter(word => !exercises.some(item => item.type === type && item.vocabId === word.id));
        if (!candidates.length) {
          counts[type] = 999;
          if (types.every(item => counts[item] === 999)) break;
          continue;
        }
        const word = candidates[0];
        const distractors = unit.vocab.filter(item => item.id !== word.id && item.esp !== word.esp);
        const options = [word.esp, distractors[0]?.esp || 'otra expresión', distractors[1]?.esp || 'otra palabra'];
        const sentence = word.ex || word.target;
        const tokens = sentence.replace(/[.!?¿¡]/g, '').trim().split(/\s+/).filter(Boolean);
        const promptsByType = {
          mc: 'Práctica A2: ¿qué significa «' + word.target + '»?',
          translate_es_target: 'Traduce al francés la expresión «' + word.esp + '» en contexto.',
          fill: 'Completa la expresión francesa correspondiente a «' + word.esp + '»: ___',
          order: 'Reconstruye el ejemplo francés que expresa «' + word.esp + '».'
        };
        let prompt = promptsByType[type];
        if (prompts.has(prompt)) prompt += ' (repaso de esta lección)';
        if (prompts.has(prompt)) prompt += ' ' + word.id;
        let exercise;
        if (type === 'mc') {
          exercise = {vocabId:word.id,type,prompt,options,answer:0,explanation:'Comprueba el significado del vocabulario trabajado en esta lección.'};
        } else if (type === 'translate_es_target') {
          exercise = {vocabId:word.id,type,prompt,answer:word.target,answerLanguage:'fr',explanation:'Recupera la expresión francesa a partir de su significado en español.'};
        } else if (type === 'fill') {
          exercise = {vocabId:word.id,type,prompt,answer:word.target,acceptedAnswers:[word.target],answerLanguage:'fr',explanation:'Completa con la forma francesa estudiada.'};
        } else {
          exercise = {vocabId:word.id,type,prompt,words:tokens.slice().reverse(),correctOrder:tokens,explanation:'Reconstruye el ejemplo francés de esta lección.'};
        }
        exercises.push(exercise);
        prompts.add(prompt);
        counts[type]++;
        added++;
      }
      if (exercises.length !== 12) {
        throw new Error(unit.id + ' ' + lesson.title + ': expected 12 lesson exercises, got ' + exercises.length);
      }
      lesson.exercises = exercises;
    }
  }
}

completeFrenchA2LessonExercises([unit22,unit23,unit24]);
root.GUARDI_CURRICULUM_BLOCKS.fr.A2['22-24']={units:[unit22,unit23,unit24]};
})(typeof window!=='undefined'?window:globalThis);
