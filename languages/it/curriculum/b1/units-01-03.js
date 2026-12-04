(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const tr=(w,prompt)=>({vocabId:w.id,type:'translate_es_target',prompt,answer:w.target,answerLanguage:'it',explanation:'Traduce al italiano.'});
const mc=(w,d1,d2)=>({vocabId:w.id,type:'mc',prompt:'¿Qué significa «'+w.target+'»?',options:[w.esp,d1,d2],answer:0,explanation:'Relaciona la expresión con su significado contextual.'});
const order=w=>{const correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:w.id,type:'order',prompt:'Ordena las palabras para expresar «'+w.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye la frase con los tokens disponibles.'};};
const write=(w,prompt,hint,modelAnswer)=>({vocabId:w.id,type:'write',prompt,hint,modelAnswer,explanation:'Producción guiada; el modelo es una respuesta posible, no la única.'});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});
const makeUnit=(number,title,desc,grammar,trap,vocab,defs,writing)=>{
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
  mc(vocab[7],vocab[8].esp,vocab[9].esp),
  ...[0,3,6,9].map(i=>order(vocab[i])),
  ...writing.map(([i,prompt,hint,answer])=>write(vocab[i],prompt,hint,answer))
 ];
 return {unitNumber:number,id:'it_b1_u'+number,title,desc,grammar,trap,vocab,lessons,exercises};
};
const u1=[
v('it_b1_u1_v01','un’esperienza significativa','una experiencia significativa','Quell’esperienza ha cambiato il mio modo di vedere le cose.','Esa experiencia cambió mi manera de ver las cosas.'),
v('it_b1_u1_v02','un cambiamento importante','un cambio importante','Il trasferimento ha portato un cambiamento importante nella mia vita.','La mudanza trajo un cambio importante a mi vida.'),
v('it_b1_u1_v03','un traguardo','un logro','Con impegno, ha raggiunto un traguardo che sembrava lontano.','Con esfuerzo, alcanzó un logro que parecía lejano.'),
v('it_b1_u1_v04','un ostacolo','un obstáculo','Abbiamo affrontato un ostacolo durante il progetto.','Afrontamos un obstáculo durante el proyecto.'),
v('it_b1_u1_v05','affrontare','afrontar','Ho affrontato la difficoltà con calma e pazienza.','Afronté la dificultad con calma y paciencia.'),
v('it_b1_u1_v06','superare','superar','Con il tempo, è riuscita a superare molti ostacoli.','Con el tiempo, logró superar muchos obstáculos.'),
v('it_b1_u1_v07','rendersi conto di','darse cuenta de','La squadra si è resa conto di quanto fosse importante ascoltare.','Me di cuenta de lo importante que era escuchar.'),
v('it_b1_u1_v08','prendere una decisione','tomar una decisión','Dopo il colloquio, ho preso una decisione difficile.','Después de la entrevista, tomé una decisión difícil.'),
v('it_b1_u1_v09','di punto in bianco','de repente','Di punto in bianco, è cambiato il programma della giornata.','De repente, cambió el programa del día.'),
v('it_b1_u1_v10','contemporaneamente','simultáneamente','Contemporaneamente, gli altri hanno preparato tutto.','Simultáneamente, los demás prepararon todo.'),
v('it_b1_u1_v11','in seguito','posteriormente','In seguito, abbiamo discusso le possibili alternative.','Posteriormente, hablamos de las posibles alternativas.'),
v('it_b1_u1_v12','al termine','al terminar','Al termine della riunione, il gruppo ha concluso il lavoro.','Al terminar la reunión, el grupo terminó el trabajo.')
];
const unit1=makeUnit(1,'Experiencias personales y cambios','Relata experiencias significativas, explica dificultades y organiza los cambios en una secuencia comprensible.','El passato prossimo presenta hechos terminados; el imperfetto describe el contexto, las circunstancias o una situación en desarrollo. En una narración se alternan según la función comunicativa.','No uses el passato prossimo para presentar automáticamente todo el contexto: el imperfetto mantiene el marco de la historia.',u1,[
{title:'Lección 1: Experiencias que dejan huella',objective:'Identifica experiencias y cambios que marcaron una etapa personal.',grammar:'Un’esperienza significativa y un cambiamento importante nombran hechos con consecuencias; un traguardo expresa un objetivo alcanzado.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Dificultades y obstáculos',objective:'Describe una dificultad que apareció durante una actividad.',grammar:'Affrontare introduce el problema que una persona encara; un ostacolo es aquello que dificulta avanzar.',fresh:[3,4],review:[0]},
{title:'Lección 3: Superar una dificultad',objective:'Explica cómo alguien consiguió resolver una situación difícil.',grammar:'Superare presenta el paso más allá de una dificultad; rendersi conto di introduce una toma de conciencia.',fresh:[5,6],review:[1,3]},
{title:'Lección 4: Decisiones y giros inesperados',objective:'Relata una decisión y un cambio inesperado en una historia.',grammar:'Prendere una decisione expresa elegir una opción; di punto in bianco introduce un hecho inesperado.',fresh:[7,8],review:[4,5]},
{title:'Lección 5: Ordenar el resultado',objective:'Organiza el desenlace y las acciones que ocurrieron después.',grammar:'Nel frattempo presenta acciones simultáneas; in seguito y al termine ordenan los hechos posteriores.',fresh:[9,10,11],review:[6,7]}
],[
[1,'Cuenta un cambio importante y explica cómo afectó tu vida.','Usa passato prossimo para el cambio y una explicación breve.','Quell’esperienza ha cambiato il mio modo di vedere le cose e mi ha aiutato a crescere.'],
[4,'Describe un obstáculo y explica cómo lo afrontaste.','Incluye una dificultad y la manera de responder.','Abbiamo affrontato un ostacolo difficile, ma alla fine siamo riusciti a trovare una soluzione.'],
[7,'Explica una decisión que tomaste después de reflexionar.','Usa prendere una decisione y una referencia temporal.','Dopo il colloquio ho preso una decisione importante e ne ho parlato con la mia famiglia.'],
[10,'Relata cómo terminó una experiencia.','Ordena los hechos con in seguito y al termine.','In seguito abbiamo discusso le alternative e al termine della riunione abbiamo concluso il progetto insieme.']
]);
const u2=[
v('it_b1_u2_v01','un’abitudine radicata','un hábito arraigado','Durante l’infanzia avevo un’abitudine radicata: leggere prima di dormire.','De niño tenía un hábito arraigado: leer antes de dormir.'),
v('it_b1_u2_v02','una fase della vita','una etapa de la vida','Quella fase della vita mi ha insegnato molto.','Esa etapa de la vida me enseñó mucho.'),
v('it_b1_u2_v03','un ricordo d’infanzia','un recuerdo de infancia','Conservo un ricordo d’infanzia molto vivido.','Conservo un recuerdo de infancia muy vívido.'),
v('it_b1_u2_v04','all’epoca','en aquella época','All’epoca abitavamo vicino alla scuola.','En aquella época vivíamos cerca de la escuela.'),
v('it_b1_u2_v05','trascorrere','pasar (tiempo)','Trascorrevo le estati dai nonni.','Pasaba los veranos en casa de mis abuelos.'),
v('it_b1_u2_v06','frequentare','asistir a / frecuentar','Frequentavo un corso di musica il sabato.','Asistía a un curso de música los sábados.'),
v('it_b1_u2_v07','capitare','suceder / ocurrir','Capitava di incontrare gli stessi amici dopo le lezioni.','Solía ocurrir que encontraba a los mismos amigos después de las clases.'),
v('it_b1_u2_v08','una giornata qualunque','un día cualquiera','Anche una giornata qualunque può diventare speciale.','Incluso un día cualquiera puede volverse especial.'),
v('it_b1_u2_v09','ripensare a','volver a pensar en','Quando ripenso a quel periodo, sorrido.','Cuando vuelvo a pensar en aquella época, sonrío.'),
v('it_b1_u2_v10','da allora','desde entonces','Da allora ho mantenuto questa abitudine.','Desde entonces he mantenido este hábito.'),
v('it_b1_u2_v11','col passare del tempo','con el paso del tiempo','Col passare del tempo, le mie priorità sono cambiate.','Con el paso del tiempo, mis prioridades cambiaron.'),
v('it_b1_u2_v12','conservare','conservar','Ho conservato le fotografie di quel viaggio.','He conservado las fotografías de aquel viaje.')
];
const unit2=makeUnit(2,'Ricordi, abitudini e fasi della vita','Descrive abitudini e ambienti del passato e distingue ciò che durava da ciò che è successo una volta.','L’imperfetto presenta abitudini, descrizioni e situazioni in corso nel passato; il passato prossimo presenta eventi conclusi che fanno avanzare il racconto.','Non confondere un’abitudine ripetuta nel passato con un singolo evento concluso.',u2,[
{title:'Lección 1: Abitudini e fasi della vita',objective:'Descrive abitudini che caratterizzavano una fase della vita.',grammar:'Un’abitudine radicata y una fase della vita permiten hablar de comportamientos y etapas duraderas; el imperfetto presenta el marco habitual.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Ambientare un ricordo',objective:'Sitúa un recuerdo en un periodo y un lugar del pasado.',grammar:'All’epoca introduce el marco temporal; trascorrere y frequentare describen actividades habituales.',fresh:[3,4,5],review:[0]},
{title:'Lección 3: Episodios de la vida cotidiana',objective:'Relata situaciones que ocurrían durante una etapa anterior.',grammar:'Capitare puede presentar un hecho que sucedía ocasionalmente; una giornata qualunque describe una situación cotidiana.',fresh:[6,7],review:[1,2]},
{title:'Lección 4: Volver a un recuerdo',objective:'Expresa cómo recuerda hoy una etapa pasada.',grammar:'Ripensare a introduce una evocación; da allora conecta el pasado con una situación que continúa hasta el presente.',fresh:[8,9],review:[4,5]},
{title:'Lección 5: Cambios con el tiempo',objective:'Explica qué ha cambiado y qué se ha conservado.',grammar:'Col passare del tempo señala una transformación gradual; conservare expresa mantener algo a lo largo de los años.',fresh:[10,11],review:[6,8]}
],[
[2,'Describe una costumbre que tenías en otra etapa de tu vida.','Usa imperfetto para la costumbre y un marco temporal.','Durante l’infanzia avevo l’abitudine di leggere ogni sera prima di andare a dormire.'],
[5,'Cuenta cómo era un día habitual en el pasado.','Combina all’epoca, frequentare y trascorrere.','All’epoca frequentavo la scuola vicino a casa e trascorrevo il pomeriggio con gli amici.'],
[8,'Explica cómo ha cambiado un recuerdo con el tiempo.','Incluye ripensare a y col passare del tempo.','Col passare del tempo ho conservato alcuni ricordi e ho cambiato il modo di interpretarli.'],
[11,'Describe una costumbre que mantienes desde entonces.','Usa da allora y conservare.','Da allora ho conservato questa abitudine perché mi aiuta a organizzare meglio la giornata.']
]);
const u3=[
v('it_b1_u3_v01','un contrattempo','un contratiempo','Abbiamo avuto un contrattempo prima della partenza.','Tuvimos un contratiempo antes de salir.'),
v('it_b1_u3_v02','un disguido','un inconveniente','Un disguido tecnico ha bloccato la prenotazione.','Un inconveniente técnico bloqueó la reserva.'),
v('it_b1_u3_v03','una circostanza imprevista','una circunstancia imprevista','In una circostanza imprevista, è utile mantenere la calma.','En una circunstancia imprevista, es útil mantener la calma.'),
v('it_b1_u3_v04','verificarsi','producirse / ocurrir','Il problema si è verificato durante la riunione.','El problema se produjo durante la reunión.'),
v('it_b1_u3_v05','rimediare a','remediar / solucionar','Abbiamo trovato un modo per rimediare al disguido.','Encontramos una manera de solucionar el inconveniente.'),
v('it_b1_u3_v06','notare','notar','Ho notato l’errore appena ho controllato i dati.','Noté el error en cuanto revisé los datos.'),
v('it_b1_u3_v07','appena','en cuanto / apenas','Appena è arrivato, abbiamo iniziato la riunione.','En cuanto llegó, empezamos la reunión.'),
v('it_b1_u3_v08','finché','hasta que','Abbiamo aspettato finché il servizio non è ripreso.','Esperamos hasta que se reanudó el servicio.'),
v('it_b1_u3_v09','non appena','tan pronto como','Non appena ricevo la conferma, ti avviso.','Tan pronto como reciba la confirmación, te aviso.'),
v('it_b1_u3_v10','fortunatamente','afortunadamente','Fortunatamente, nessuno si è fatto male.','Afortunadamente, nadie se hizo daño.'),
v('it_b1_u3_v11','sfortunatamente','desafortunadamente','Sfortunatamente, il treno è partito senza di noi.','Desafortunadamente, el tren salió sin nosotros.'),
v('it_b1_u3_v12','di conseguenza','por consiguiente','Il servizio era sospeso; di conseguenza, abbiamo cambiato percorso.','El servicio estaba suspendido; por consiguiente, cambiamos de ruta.')
];
const unit3=makeUnit(3,'Imprevisti e sequenza degli eventi','Explica problemas inesperados, ordena los acontecimientos y describe cómo se resolvieron.','Appena y non appena introducen el momento en que sucede algo; finché marca el límite temporal de una situación. Di conseguenza introduce un resultado.','Distingue la secuencia temporal de la relación causa–resultado: non appena responde a «¿cuándo?»; di conseguenza responde a «¿con qué resultado?».',u3,[
{title:'Lección 1: Un problema inesperado',objective:'Identifica contratiempos e inconvenientes durante una actividad.',grammar:'Un contrattempo y un disguido nombran problemas no previstos; una circostanza imprevista presenta el contexto.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Qué ocurrió y cómo resolverlo',objective:'Explica cómo surgió un problema y qué se hizo para solucionarlo.',grammar:'Verificarsi presenta el acontecimiento; rimediare a expresa la acción para corregirlo.',fresh:[3,4],review:[0]},
{title:'Lección 3: Darse cuenta a tiempo',objective:'Relata el momento en que alguien detectó un error.',grammar:'Notare expresa la percepción de un hecho; appena enlaza dos hechos cercanos en el tiempo.',fresh:[5,6],review:[1,3]},
{title:'Lección 4: Esperar hasta que algo cambie',objective:'Explica cuánto duró una espera y cuándo terminó.',grammar:'Finché presenta el límite de una situación; non appena introduce el hecho que ocurre justo después.',fresh:[7,8],review:[2,4]},
{title:'Lección 5: Reacción y consecuencia',objective:'Expresa una reacción y el resultado de un imprevisto.',grammar:'Fortunatamente y sfortunatamente expresan valoración; di conseguenza introduce una consecuencia.',fresh:[9,10,11],review:[5,6]}
],[
[1,'Describe un imprevisto durante un viaje o una actividad.','Explica qué ocurrió y cómo reaccionaste.','Durante il viaggio si è verificato un contrattempo, ma fortunatamente abbiamo trovato una soluzione.'],
[4,'Explica cómo resolviste un problema.','Usa notare y rimediare a.','Abbiamo notato il disguido e abbiamo cercato subito un modo per rimediare.'],
[7,'Cuenta qué hiciste mientras esperabas una respuesta.','Usa finché para marcar el final de la espera.','Abbiamo aspettato finché il servizio non è ripreso e, mentre aspettavamo, abbiamo avvisato gli altri.'],
[11,'Explica una consecuencia de un problema.','Usa sfortunatamente y di conseguenza.','Sfortunatamente la prenotazione era stata cancellata; di conseguenza abbiamo cambiato programma.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1=root.GUARDI_CURRICULUM_BLOCKS.it.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1['01-03']=Object.freeze({units:Object.freeze([unit1,unit2,unit3])});


function ensureItalianB1LessonPractice(units){
 for(const unit of units){
  const byId=new Map(unit.vocab.map(word=>[word.id,word]));
  const vocabIndex=new Map(unit.vocab.map((word,index)=>[word.id,index]));
  const examples=(root.GUARDI_CURRICULUM_B1_EXAMPLES||{})[unit.id]||[];
  const contextFor=word=>{const example=examples[vocabIndex.get(word.id)]||{};return {it:word.ex||example.it||word.target,es:word.exEsp||example.es||word.esp};};
  const introduced=new Set();
  for(const [lessonIndex,lesson] of unit.lessons.entries()){
   const exercises=lesson.exercises||(lesson.exercises=[]);
   if(exercises.length>12)throw new Error(unit.id+' / '+lesson.title+': more than 12 authored lesson exercises.');
   const seen=new Set(exercises.map(item=>String(item.prompt||'').trim().toLocaleLowerCase('it')));
   const ids=[...new Set([...introduced,...(lesson.reviewVocabIds||[]),...(lesson.vocabIds||[])])];
   const pool=ids.map(id=>byId.get(id)).filter(word=>word&&word.target&&word.esp);
   const generated=[];
   const add=item=>{const key=String(item.prompt||'').trim().toLocaleLowerCase('it');if(!key||seen.has(key))return;seen.add(key);generated.push(item);};
   for(const [wordIndex,word] of pool.entries()){
    const example=contextFor(word);
    const distractors=unit.vocab.filter(other=>other.id!==word.id).map(other=>other.esp);
    const options=[...new Set([word.esp,...distractors])].slice(0,3);
    while(options.length<3)options.push('otra expresión '+options.length);
    add({vocabId:word.id,type:'mc',prompt:'¿Qué significa «'+word.target+'» en este contexto?',options,answer:0,explanation:'Relaciona la expresión italiana con su significado.'});
    add({vocabId:word.id,type:'translate_es_target',prompt:'Traduce al italiano: «'+word.esp+'».',answer:word.target,answerLanguage:'it',explanation:'Recuperación activa del vocabulario de la lección.'});
    const correct=String(example.it).replace(/[.!?,;:]/g,'').split(/\s+/);
    if(correct.length>1){let scrambled=correct.slice().reverse();if(scrambled.join(' ')===correct.join(' '))scrambled=correct.slice(1).concat(correct[0]);add({vocabId:word.id,type:'order',prompt:'Ordena la frase italiana: «'+example.es+'».',words:scrambled,correctOrder:correct,explanation:'Reconstruye una frase completa con el vocabulario aprendido.'});}
    add({vocabId:word.id,type:'write',prompt:'Escribe una frase propia con «'+word.target+'».',hint:'Usa la expresión con este significado: '+word.esp+'.',modelAnswer:example.it,explanation:'Producción escrita guiada; el modelo es una respuesta posible.'});
    add({vocabId:word.id,type:'translate_es_target',prompt:'Traduce al italiano la frase: «'+example.es+'».',answer:example.it,answerLanguage:'it',explanation:'Aplica el vocabulario en un contexto completo.'});
    const contextOptions=[example.es,...unit.vocab.filter(other=>other.id!==word.id).map(other=>contextFor(other).es)].slice(0,3);
    add({vocabId:word.id,type:'mc',prompt:'¿Qué comunica esta frase: «'+example.it+'»?',options:contextOptions,answer:0,explanation:'Interpreta el sentido de la frase en contexto.'});
   }
   if(exercises.length+generated.length<12)throw new Error(unit.id+' / '+lesson.title+': insufficient distinct practice ('+exercises.length+' existing, '+generated.length+' generated).');
   const selected=[];
   for(const type of ['mc','order','translate_es_target','write'])if(!exercises.some(item=>item.type===type)){const index=generated.findIndex(item=>item.type===type);if(index>=0)selected.push(generated.splice(index,1)[0]);}
   exercises.push(...selected,...generated.slice(0,Math.max(0,12-exercises.length-selected.length)));
   if(exercises.length!==12)throw new Error(unit.id+' / '+lesson.title+': expected 12 exercises, received '+exercises.length+'.');
   for(const id of lesson.vocabIds||[])introduced.add(id);
  }
  const unitExercisePrompts=new Set((unit.exercises||[]).map(item=>String(item.prompt||'').trim().toLocaleLowerCase('it')));
  for(const [lessonIndex,lesson] of unit.lessons.entries())for(const exercise of lesson.exercises||[]){
   const prompt=String(exercise.prompt||'').trim().toLocaleLowerCase('it');
   if(prompt&&unitExercisePrompts.has(prompt))exercise.prompt='Lección '+(lessonIndex+1)+' · '+exercise.prompt;
  }
 }
}

const currentB1Block=root.GUARDI_CURRICULUM_BLOCKS.it.B1['01-03'];
ensureItalianB1LessonPractice(currentB1Block.units);

})(typeof window!=='undefined'?window:globalThis);
