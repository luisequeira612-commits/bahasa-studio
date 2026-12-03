(function(root){
'use strict';
const make=(n,title,desc,grammar,trap,rows,defs,writes)=>{
 const examples=rows.map(x=>({it:x[2],es:x[3]}));
 root.GUARDI_CURRICULUM_B1_EXAMPLES=root.GUARDI_CURRICULUM_B1_EXAMPLES||{};
 root.GUARDI_CURRICULUM_B1_EXAMPLES['it_b1_u'+n]=examples;
 const vocab=rows.map((x,i)=>({id:'it_b1_u'+n+'_v'+String(i+1).padStart(2,'0'),target:x[0],esp:x[1],verification:{status:'not_checked',sources:[]}}));
 const tr=i=>({vocabId:vocab[i].id,type:'translate_es_target',prompt:'Traduce al italiano: «'+examples[i].es+'».',answer:examples[i].it,answerLanguage:'it',explanation:'Conserva el sentido y el registro.'});
 const mc=i=>({vocabId:vocab[i].id,type:'mc',prompt:'¿Qué significa «'+vocab[i].target+'»?',options:[vocab[i].esp,vocab[(i+1)%12].esp,vocab[(i+2)%12].esp],answer:0,explanation:'Relaciona la expresión con su contexto.'});
 const ord=i=>{const correctOrder=examples[i].it.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:vocab[i].id,type:'order',prompt:'Ordena las palabras para expresar «'+vocab[i].esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye una frase italiana natural.'};};
 const wr=(i,p,h,a)=>({vocabId:vocab[i].id,type:'write',prompt:p,hint:h,modelAnswer:a,explanation:'El modelo es una respuesta posible, no la única.'});
 const lessons=defs.map(d=>({title:d.t,objective:d.o,grammar:d.g,vocabIds:d.f.map(i=>vocab[i].id),reviewVocabIds:[],exercises:[tr(d.f[0]),d.r.length?mc(d.r[0]):mc(d.f[1]??d.f[0])]}));
 const exercises=[...[0,1,2,3].map(tr),...[4,5,6].map(mc),...[7,8,9].map(ord),...writes.slice(2).map(x=>wr(...x))];
 return {unitNumber:n,id:'it_b1_u'+n,title,desc,grammar,trap,vocab,lessons,exercises};
};
const unit45=make(45,'Registro e cortesia','Scegli forme di cortesia adeguate a situazioni formali e informali, formula richieste con tatto e adatta il tono al rapporto con l’interlocutore.','Per rivolgersi formalmente: Lei, La, Le e le forme verbali alla terza persona singolare. Per attenuare richieste: vorrei, potrebbe, sarebbe possibile e Le sarei grato/a. Per situazioni informali: tu, ti, potresti e ti va di. Per chiudere: cordiali saluti, a presto e grazie in anticipo secondo il contesto.','Non confondere la cortesia con la distanza obbligatoria: scegli Lei o tu in base al rapporto, al contesto e alle convenzioni dell’ambiente. Mantieni coerenti pronomi e forme verbali; non passare da Lei a tu nella stessa comunicazione senza motivo.',[
['rivolgersi a qualcuno usando il Lei','dirigirse a alguien usando el tratamiento formal Lei','In un ufficio è spesso opportuno rivolgersi a qualcuno usando il Lei.','En una oficina suele ser adecuado dirigirse a alguien usando el tratamiento formal Lei.'],
['dare del tu a un collega','tutear a un compañero de trabajo','Nel nostro gruppo è normale dare del tu a un collega.','En nuestro grupo es normal tutear a un compañero de trabajo.'],
['formulare una richiesta in modo cortese','formular una solicitud de manera cortés','Vorrei formulare una richiesta in modo cortese.','Quisiera formular una solicitud de manera cortés.'],
['attenuare una richiesta con il condizionale','suavizar una solicitud con el condicional','Potrebbe aiutarmi? è un modo per attenuare una richiesta con il condizionale.','¿Podría ayudarme? es una forma de suavizar una solicitud con el condicional.'],
['aprire un messaggio con una formula di cortesia','abrir un mensaje con una fórmula de cortesía','È buona norma aprire un messaggio con una formula di cortesia.','Es buena práctica abrir un mensaje con una fórmula de cortesía.'],
['concludere una comunicazione formale','cerrar una comunicación formal','È importante concludere una comunicazione formale con una formula adatta.','La carta debe cerrar una comunicación formal con una fórmula adecuada.'],
['segnalare un errore con tatto','señalar un error con tacto','Vorrei segnalare un errore con tatto, senza mettere in difficoltà il collega.','Quisiera señalar un error con tacto, sin poner en una situación incómoda al compañero.'],
['chiedere conferma senza insistere','pedir confirmación sin insistir','Le scrivo per chiedere conferma senza insistere.','Le escribo para pedir confirmación sin insistir.'],
['declinare un invito con garbo','rechazar una invitación con amabilidad','Purtroppo devo declinare un invito con garbo perché ho già un impegno.','Lamentablemente tengo que rechazar una invitación con amabilidad porque ya tengo un compromiso.'],
['scusarsi per il disturbo','disculparse por la molestia','Mi scuso per il disturbo e La ringrazio per il tempo.','Me disculpo por la molestia y le agradezco su tiempo.'],
['ringraziare per la disponibilità','agradecer la disponibilidad','Desidero ringraziare per la disponibilità dimostrata.','Deseo agradecer la disponibilidad demostrada.'],
['adeguare il registro al contesto','adaptar el registro al contexto','È importante adeguare il registro al contesto e alla persona con cui si parla.','Es importante adaptar el registro al contexto y a la persona con la que se habla.']
],[
{t:'Lección 1: Elegir el tratamiento',o:'Distinguir cuándo utilizar Lei y cuándo utilizar tu.',g:'Lei requiere formas verbales de tercera persona; tu utiliza la segunda persona singular.',f:[0,1],r:[]},
{t:'Lección 2: Formular peticiones',o:'Expresar una solicitud con fórmulas corteses y el condicional.',g:'Vorrei y potrebbe attenúan la petición; il condizionale presenta una posibilidad de manera menos directa.',f:[2,3],r:[0,1]},
{t:'Lección 3: Abrir y cerrar mensajes',o:'Elegir fórmulas de inicio y cierre según el tipo de comunicación.',g:'È buona norma + infinitivo introduce una convención; la fórmula final depende del grado de formalidad.',f:[4,5],r:[2,3]},
{t:'Lección 4: Corregir y pedir confirmación',o:'Señalar un error y solicitar información sin presionar al interlocutor.',g:'Vorrei + infinitivo suaviza una observación; senza + infinitivo indica una forma de actuar que se evita.',f:[6,7],r:[4,5]},
{t:'Lección 5: Responder con cortesía',o:'Declinar una invitación, disculparse y mantener un tono profesional.',g:'Dovere + infinitivo expresa necesidad; desiderare di + infinitivo formula una intención formal.',f:[8,9,10,11],r:[6,7]}
],[
[8,'Rechaza una invitación de forma amable y explica brevemente el motivo.','Usa declinare un invito con garbo.','La ringrazio per l’invito, ma purtroppo devo declinare un invito con garbo perché ho già un impegno.'],
[9,'Escribe una frase para disculparte por interrumpir una reunión.','Usa scusarsi per il disturbo.','Mi scuso per il disturbo; vorrei soltanto chiedere un chiarimento prima di continuare.'],
[10,'Agradece a una persona por su ayuda y tiempo.','Usa ringraziare per la disponibilità.','Desidero ringraziare per la disponibilità e per il tempo che mi ha dedicato.'],
[11,'Explica cómo responderías a un mensaje tenso en el trabajo.','Usa mantenere un tono professionale.','Anche se non condivido la decisione, cercherei di mantenere un tono professionale e di spiegare il mio punto di vista.']
]);
const unit46=make(46,'Comprendere conversazioni e messaggi','Allena strategie per seguire dialoghi e messaggi orali: cogli l’idea generale, individua dettagli, riconosci cambi di argomento e verifica le informazioni comprese.','Per ascoltare in modo strategico: anticipare il tema, prestare attenzione alle parole chiave, distinguere idea generale e dettagli, riconoscere il tono e annotare nomi, date e motivi. Per chiedere chiarimenti: potrebbe ripetere, intende dire che, se ho capito bene. Le attività testuali di questa bozza preparano le strategie; gli audio reali saranno aggiunti nella fase di produzione audio.','Questa unità non contiene ancora file audio: gli esercizi testuali allenano le strategie e la comprensione di dialoghi trascritti, ma non sostituiscono l’ascolto reale. Non presentare la sezione come ascolto completato finché l’audio non sarà disponibile.',[
['cogliere il senso generale di un dialogo','captar el sentido general de un diálogo','Anche se non capisco ogni parola, cerco di cogliere il senso generale di un dialogo.','Aunque no entienda cada palabra, intento captar el sentido general de un diálogo.'],
['individuare le informazioni essenziali','identificar la información esencial','Durante una telefonata, è importante individuare le informazioni essenziali.','Durante una llamada, es importante identificar la información esencial.'],
['riconoscere un cambio di argomento','reconocer un cambio de tema','Un connettore può aiutare a riconoscere un cambio di argomento.','Un conector puede ayudar a reconocer un cambio de tema.'],
['distinguere un’opinione da un dato','distinguir una opinión de un dato','Bisogna distinguere un’opinione da un dato verificabile.','Hay que distinguir una opinión de un dato verificable.'],
['identificare il tono del parlante','identificar el tono del hablante','Il tono del parlante può indicare se sta scherzando o parlando seriamente.','El tono del hablante puede indicar si está bromeando o hablando en serio.'],
['seguire le istruzioni nell’ordine indicato','seguir las instrucciones en el orden indicado','Per completare la procedura, bisogna seguire le istruzioni nell’ordine indicato.','Para completar el procedimiento, hay que seguir las instrucciones en el orden indicado.'],
['capire il motivo di una telefonata','entender el motivo de una llamada','Dalle prime frasi è possibile capire il motivo di una telefonata.','A partir de las primeras frases es posible entender el motivo de una llamada.'],
['ricostruire i passaggi di una conversazione','reconstruir los pasos de una conversación','Gli appunti aiutano a ricostruire i passaggi di una conversazione.','Los apuntes ayudan a reconstruir los pasos de una conversación.'],
['prestare attenzione alle parole chiave','prestar atención a las palabras clave','Quando ascolto un’intervista, cerco di prestare attenzione alle parole chiave.','Cuando escucho una entrevista, intento prestar atención a las palabras clave.'],
['chiedere di ripetere un’informazione','pedir que repitan una información','Se non ho capito, posso chiedere di ripetere un’informazione.','Si no he entendido, puedo pedir que repitan una información.'],
['verificare di aver capito correttamente','comprobar que se ha entendido correctamente','Prima di agire, è meglio verificare di aver capito correttamente.','Antes de actuar, es mejor comprobar que se ha entendido correctamente.'],
['prendere appunti durante un’intervista','tomar apuntes durante una entrevista','Prendo appunti durante un’intervista per ricordare i dettagli principali.','Tomo apuntes durante una entrevista para recordar los detalles principales.']
],[
{t:'Lección 1: Captar la idea general',o:'Identificar el tema principal de un diálogo aunque no se comprendan todas las palabras.',g:'Anche se + indicativo introduce una concesión; cercare di + infinitivo expresa una estrategia.',f:[0,1],r:[]},
{t:'Lección 2: Seguir la estructura',o:'Reconocer cuándo cambia el tema y distinguir datos de opiniones.',g:'Può aiutare a + infinitivo presenta una estrategia; bisogna + infinitivo expresa necesidad.',f:[2,3],r:[0,1]},
{t:'Lección 3: Interpretar la intención',o:'Utilizar el tono y el contexto para interpretar el mensaje.',g:'Potere + infinitivo expresa posibilidad; se + presente introduce una condición real.',f:[4,5],r:[2,3]},
{t:'Lección 4: Reconstruir información',o:'Identificar el motivo de una llamada y ordenar los pasos de una conversación.',g:'Dalle prime frasi sitúa la información; aiutare a + infinitivo introduce el efecto de los apuntes.',f:[6,7],r:[4,5]},
{t:'Lección 5: Verificar y tomar notas',o:'Pedir que repitan un dato y comprobar que la información se ha entendido.',g:'Chiedere di + infinitivo expresa una petición; prima di + infinitivo organiza la comprobación.',f:[8,9,10,11],r:[6,7]}
],[
[8,'Explica cómo seguirías una entrevista si no entiendes todas las palabras.','Usa prestare attenzione alle parole chiave.','Durante un’intervista cercherei di prestare attenzione alle parole chiave e di annotare i nomi e i dati più importanti.'],
[9,'Pide a un interlocutor que repita un dato importante.','Usa chiedere di ripetere un’informazione.','Mi scusi, potrebbe ripetere un’informazione? Vorrei essere sicuro di aver capito correttamente.'],
[10,'Explica cómo comprobarías una instrucción antes de actuar.','Usa verificare di aver capito correttamente.','Prima di agire, verificherei di aver capito correttamente tutte le istruzioni.'],
[11,'Describe cómo tomarías notas durante una entrevista.','Usa prendere appunti durante un’intervista.','Prenderei appunti durante un’intervista, segnando le parole chiave e i passaggi principali della conversazione.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1=root.GUARDI_CURRICULUM_BLOCKS.it.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1['45-46']={units:[unit45,unit46]};



function ensureItalianB1LessonPractice(units){
 for(const unit of units){
  const byId=new Map(unit.vocab.map(word=>[word.id,word])),vocabIndex=new Map(unit.vocab.map((word,index)=>[word.id,index]));
  const examples=(root.GUARDI_CURRICULUM_B1_EXAMPLES||{})[unit.id]||[];
  const contextFor=word=>{const example=examples[vocabIndex.get(word.id)]||{};return {it:word.ex||example.it||word.target,es:word.exEsp||example.es||word.esp};};
  const introduced=new Set();
  for(const [lessonIndex,lesson] of unit.lessons.entries()){
   const exercises=lesson.exercises||(lesson.exercises=[]);if(exercises.length>12)throw new Error(unit.id+' / '+lesson.title+': more than 12 authored lesson exercises.');
   const seen=new Set(exercises.map(item=>String(item.prompt||'').trim().toLocaleLowerCase('it')));
   const ids=[...new Set([...introduced,...(lesson.reviewVocabIds||[]),...(lesson.vocabIds||[])])],pool=ids.map(id=>byId.get(id)).filter(word=>word&&word.target&&word.esp),generated=[];
   const add=item=>{const key=String(item.prompt||'').trim().toLocaleLowerCase('it');if(!key||seen.has(key))return;seen.add(key);generated.push(item);};
   for(const word of pool){
    const example=contextFor(word),distractors=unit.vocab.filter(other=>other.id!==word.id).map(other=>other.esp),options=[...new Set([word.esp,...distractors])].slice(0,3);while(options.length<3)options.push('otra expresión '+options.length);
    add({vocabId:word.id,type:'mc',prompt:'¿Qué significa «'+word.target+'» en este contexto?',options,answer:0,explanation:'Relaciona la expresión italiana con su significado.'});
    add({vocabId:word.id,type:'translate_es_target',prompt:'Traduce al italiano: «'+word.esp+'».',answer:word.target,answerLanguage:'it',explanation:'Recuperación activa del vocabulario de la lección.'});
    const correct=String(example.it).replace(/[.!?,;:]/g,'').split(/\s+/);if(correct.length>1){let scrambled=correct.slice().reverse();if(scrambled.join(' ')===correct.join(' '))scrambled=correct.slice(1).concat(correct[0]);add({vocabId:word.id,type:'order',prompt:'Ordena la frase italiana: «'+example.es+'».',words:scrambled,correctOrder:correct,explanation:'Reconstruye una frase completa con el vocabulario aprendido.'});}
    add({vocabId:word.id,type:'write',prompt:'Escribe una frase propia con «'+word.target+'».',hint:'Usa la expresión con este significado: '+word.esp+'.',modelAnswer:example.it,explanation:'Producción escrita guiada; el modelo es una respuesta posible.'});
    add({vocabId:word.id,type:'translate_es_target',prompt:'Traduce al italiano la frase: «'+example.es+'».',answer:example.it,answerLanguage:'it',explanation:'Aplica el vocabulario en un contexto completo.'});
    add({vocabId:word.id,type:'mc',prompt:'¿Qué comunica esta frase: «'+example.it+'»?',options:[example.es,...unit.vocab.filter(other=>other.id!==word.id).map(other=>contextFor(other).es)].slice(0,3),answer:0,explanation:'Interpreta el sentido de la frase en contexto.'});
   }
   if(exercises.length+generated.length<12)throw new Error(unit.id+' / '+lesson.title+': insufficient distinct practice ('+exercises.length+' existing, '+generated.length+' generated).');
   const selected=[];for(const type of ['mc','order','translate_es_target','write'])if(!exercises.some(item=>item.type===type)){const index=generated.findIndex(item=>item.type===type);if(index>=0)selected.push(generated.splice(index,1)[0]);}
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

const currentB1Block=root.GUARDI_CURRICULUM_BLOCKS.it.B1['45-46'];
ensureItalianB1LessonPractice(currentB1Block.units);


})(typeof window!=='undefined'?window:globalThis);
