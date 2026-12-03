(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});
const makeUnit=(number,title,desc,grammar,trap,items,lessonDefs,writes)=>{
 const vocab=items.map((x,i)=>v('it_b1_u'+number+'_v'+String(i+1).padStart(2,'0'),...x));
 const tr=(w,prompt)=>({vocabId:w.id,type:'translate_es_target',prompt,answer:w.target,answerLanguage:'it',explanation:'Traduce al italiano y conserva el registro y la intención comunicativa de la expresión.'});
 const mc=(i,a,b)=>({vocabId:vocab[i].id,type:'mc',prompt:'¿Qué función cumple «'+vocab[i].target+'» en esta situación?',options:[vocab[i].esp,a,b],answer:0,explanation:'Relaciona la expresión con el propósito de la interacción profesional.'});
 const order=i=>{const w=vocab[i],correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:w.id,type:'order',prompt:'Ordena las palabras para expresar «'+w.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye una frase italiana clara y respeta el orden de sus complementos.'};};
 const write=(i,prompt,hint,modelAnswer)=>({vocabId:vocab[i].id,type:'write',prompt,hint,modelAnswer,explanation:'Producción guiada; el modelo es una respuesta posible, no la única.'});
 const lessons=lessonDefs.map(d=>lesson(d.title,d.objective,d.grammar,d.fresh.map(i=>vocab[i].id),d.review.map(i=>vocab[i].id),[
  ...d.fresh.map(i=>tr(vocab[i],'Practica «'+vocab[i].esp+'» en una situación profesional.')),
  ...d.review.map(i=>tr(vocab[i],'Recupera «'+vocab[i].esp+'» sin mirar.')),
  {vocabId:vocab[d.fresh[0]].id,type:'mc',prompt:'Elige la interpretación adecuada de «'+vocab[d.fresh[0]].target+'».',options:[vocab[d.fresh[0]].esp,vocab[(d.fresh[0]+1)%12].esp,vocab[(d.fresh[0]+2)%12].esp],answer:0,explanation:'Comprueba la función de la expresión en el contexto.'}
 ]));
 const exercises=[
  ...[0,1,2,3].map(i=>tr(vocab[i],'Traduce «'+vocab[i].esp+'».')),
  mc(4,vocab[5].esp,vocab[6].esp),mc(5,vocab[6].esp,vocab[7].esp),mc(6,vocab[7].esp,vocab[8].esp),mc(7,vocab[8].esp,vocab[9].esp),
  ...[0,3,8,9].map(order),
  ...writes.map(([i,p,h,a])=>write(i,p,h,a))
 ];
 return {unitNumber:number,id:'it_b1_u'+number,title,desc,grammar,trap,vocab,lessons,exercises};
};
const unit19=makeUnit(19,'Colloqui e conversazioni di lavoro','Partecipare a un colloquio, descrivere esperienze concrete, rispondere a domande e chiedere chiarimenti sul ruolo.','In un colloquio formale si usa il Lei per rivolgersi al selezionatore e si mantiene coerente la scelta tra tu e Lei. Le domande indirette introducono una richiesta con formule come potrebbe spiegarmi, vorrei sapere se e mi può dire quali. Per raccontare un episodio si organizza la risposta in contesto, compito, azione e risultato; il passato prossimo presenta azioni concluse, mentre l’imperfetto descrive la situazione.','Non passare dal Lei al tu nella stessa conversazione. Nelle domande indirette si mantiene l’ordine della frase dichiarativa: Vorrei sapere quando inizierà il lavoro, non *quando inizierà il lavoro? con struttura diretta. Le risposte devono essere sostenute da un esempio concreto, non da qualità astratte.',[
['affrontare un colloquio','afrontar una entrevista','Domani affronterò un colloquio per una posizione nel settore turistico.','Mañana afrontaré una entrevista para un puesto en el sector turístico.'],
['presentarsi in modo conciso','presentarse de manera concisa','All’inizio del colloquio è utile presentarsi in modo conciso.','Al comienzo de la entrevista es útil presentarse de manera concisa.'],
['raccontare un episodio professionale','contar un episodio profesional','Durante il colloquio mi hanno chiesto di raccontare un episodio professionale significativo.','Durante la entrevista me pidieron contar un episodio profesional significativo.'],
['mettere in risalto un risultato','destacar un resultado','Nella risposta vorrei mettere in risalto un risultato concreto del mio lavoro.','En la respuesta quisiera destacar un resultado concreto de mi trabajo.'],
['rispondere con un esempio concreto','responder con un ejemplo concreto','Per spiegare una competenza è meglio rispondere con un esempio concreto.','Para explicar una competencia es mejor responder con un ejemplo concreto.'],
['descrivere una difficoltà superata','describir una dificultad superada','Posso descrivere una difficoltà superata grazie alla collaborazione del gruppo.','Puedo describir una dificultad superada gracias a la colaboración del equipo.'],
['spiegare il proprio contributo','explicar la propia contribución','Durante il colloquio devo spiegare il mio contributo al progetto.','Durante la entrevista debo explicar mi contribución al proyecto.'],
['illustrare una decisione presa','explicar una decisión tomada','Mi hanno chiesto di illustrare una decisione presa sotto pressione.','Me pidieron explicar una decisión tomada bajo presión.'],
['chiedere chiarimenti sulle mansioni','pedir aclaraciones sobre las funciones','Prima di accettare il ruolo vorrei chiedere chiarimenti sulle mansioni.','Antes de aceptar el puesto quisiera pedir aclaraciones sobre las funciones.'],
['informarsi sulle responsabilità del ruolo','informarse sobre las responsabilidades del puesto','Al termine del colloquio posso informarmi sulle responsabilità del ruolo.','Al final de la entrevista puedo informarme sobre las responsabilidades del puesto.'],
['concordare i prossimi passi','acordar los próximos pasos','Alla fine dell’incontro possiamo concordare i prossimi passi della selezione.','Al final de la reunión podemos acordar los próximos pasos del proceso de selección.'],
['ringraziare per il tempo dedicato','agradecer el tiempo dedicado','Desidero ringraziare per il tempo dedicato al colloquio.','Deseo agradecer el tiempo dedicado a la entrevista.']
],[
{title:'Lección 1: Abrir y conducir una entrevista',objective:'Presentarte con claridad y explicar el propósito de una entrevista profesional.',grammar:'Affrontare un colloquio y presentarsi describen la participación en una selección. El infinitivo presentarsi conserva el pronombre reflexivo unido al verbo.',fresh:[0,1],review:[]},
{title:'Lección 2: Narrar una experiencia',objective:'Relatar un episodio profesional con contexto y resultado.',grammar:'Raccontare un episodio introduce una narración concreta; mettere in risalto + nombre destaca el aspecto más relevante. El passato prossimo presenta hechos terminados.',fresh:[2,3],review:[0]},
{title:'Lección 3: Responder con ejemplos',objective:'Explicar competencias y decisiones mediante experiencias específicas.',grammar:'Rispondere con un esempio y descrivere una difficoltà permiten justificar una capacidad; el passato prossimo narra acciones y el imperfetto sitúa el contexto.',fresh:[4,5],review:[1,2]},
{title:'Lección 4: Explicar acciones y decisiones',objective:'Describir tu papel en un proyecto y justificar una decisión profesional.',grammar:'Spiegare il proprio contributo e illustrare una decisione introducen el papel personal. Los posesivos concuerdan con el nombre: il proprio contributo, una decisione presa.',fresh:[6,7],review:[2,3]},
{title:'Lección 5: Hacer preguntas y cerrar la entrevista',objective:'Pedir información sobre las funciones, acordar los siguientes pasos y agradecer.',grammar:'Vorrei sapere se y potrebbe spiegarmi introducen preguntas indirectas; conservan el orden declarativo. Concordare i prossimi passi y ringraziare per chiudono l’interazione.',fresh:[8,9,10,11],review:[4,5,6,7]}
],[
[8,'Formula una pregunta cortés para comprender mejor tus funciones.','Usa vorrei chiedere chiarimenti sulle mansioni y menciona un aspecto concreto.','Prima di accettare la proposta vorrei chiedere chiarimenti sulle mansioni e sulle attività quotidiane del ruolo.'],
[9,'Escribe una pregunta sobre las responsabilidades del puesto.','Usa potrebbe spiegarmi quali sono le responsabilità del ruolo.','Potrebbe spiegarmi quali sono le principali responsabilità del ruolo e con quale gruppo lavorerei?'],
[10,'Explica cómo cerrarías una entrevista y acordarías el seguimiento.','Usa concordare i prossimi passi y menciona una fecha.','Prima di concludere, vorrei concordare i prossimi passi della selezione e sapere quando riceverò una risposta.'],
[11,'Agradece formalmente la entrevista y el tiempo de la persona.','Usa desidero ringraziare per il tempo dedicato.','Desidero ringraziarLa per il tempo dedicato al colloquio e per le informazioni che mi ha fornito.']
]);
const unit20=makeUnit(20,'Email e comunicazioni professionali','Scrive messaggi professionali chiari, organizza richieste e risposte e mantiene un registro formale coerente.','Una comunicazione formale contiene un oggetto breve, un’apertura adatta al destinatario, il motivo del messaggio, i dettagli e la richiesta, una chiusura e la firma. Con il Lei si usano forme coerenti: Le scrivo, La ringrazio, potrebbe indicarmi. Le domande indirette come vorrei sapere se e potrebbe confermarmi quando mantengono l’ordine dichiarativo. Per riferirsi a un allegato si usa in allegato oppure allego a questa email.','Non mescolare tu e Lei nello stesso messaggio. Distingui Le scrivo (complemento indiretto) da La ringrazio (complemento diretto). L’oggetto è breve e nominale; il corpo deve indicare subito il motivo e la richiesta. Non usare formule colloquiali in una comunicazione formale.',[
['scrivere un oggetto chiaro','escribir un asunto claro','Per la richiesta di informazioni è importante scrivere un oggetto chiaro.','Para la solicitud de información es importante escribir un asunto claro.'],
['rivolgersi al destinatario con Gentile','dirigirse al destinatario con Gentile','In una email formale ci si può rivolgere al destinatario con Gentile.','En un correo formal se puede dirigir al destinatario con Gentile.'],
['indicare il motivo del messaggio','indicar el motivo del mensaje','All’inizio del testo bisogna indicare il motivo del messaggio.','Al comienzo del texto hay que indicar el motivo del mensaje.'],
['fare seguito a una conversazione','dar seguimiento a una conversación','Le scrivo per fare seguito alla nostra conversazione di ieri.','Le escribo para dar seguimiento a nuestra conversación de ayer.'],
['chiedere un riscontro entro una data','pedir una respuesta antes de una fecha','Vorrei chiedere un riscontro entro venerdì, se possibile.','Quisiera pedir una respuesta antes del viernes, si es posible.'],
['confermare la ricezione di un documento','confirmar la recepción de un documento','Le confermo la ricezione del documento allegato.','Le confirmo la recepción del documento adjunto.'],
['segnalare un allegato mancante','señalar un archivo adjunto que falta','Le scrivo per segnalare un allegato mancante nella comunicazione ricevuta.','Le escribo para señalar que falta un archivo adjunto en la comunicación recibida.'],
['proporre un orario alternativo','proponer un horario alternativo','Se l’orario non fosse disponibile, posso proporre un orario alternativo.','Si el horario no estuviera disponible, puedo proponer un horario alternativo.'],
['rinviare un appuntamento','aplazar una cita','Per un imprevisto dovrei rinviare l’appuntamento previsto per domani.','Por un imprevisto tendría que aplazar la cita prevista para mañana.'],
['sollecitare una risposta con cortesia','solicitar una respuesta con cortesía','Le scrivo nuovamente per sollecitare una risposta con cortesia.','Le escribo nuevamente para solicitar una respuesta con cortesía.'],
['concludere con cordiali saluti','terminar con saludos cordiales','È opportuno concludere il messaggio con cordiali saluti.','Es conveniente terminar el mensaje con saludos cordiales.'],
['mantenere un tono professionale','mantener un tono profesional','Anche quando si segnala un problema bisogna mantenere un tono professionale.','Incluso cuando se señala un problema hay que mantener un tono profesional.']
],[
{title:'Lección 1: Estructurar un correo profesional',objective:'Escribir un asunto informativo y abrir el mensaje de forma adecuada.',grammar:'L’oggetto è una frase nominale breve. Gentile + título o apellido funciona como fórmula de apertura; después de la coma se inicia el cuerpo del messaggio.',fresh:[0,1],review:[]},
{title:'Lección 2: Explicar el motivo del mensaje',objective:'Presentar el motivo y relacionar el mensaje con un intercambio anterior.',grammar:'Indicare il motivo del messaggio introduce la finalidad. Fare seguito a una conversazione conecta el correo con un contacto previo; Le scrivo per + infinitivo expresa el propósito.',fresh:[2,3],review:[0]},
{title:'Lección 3: Solicitar y confirmar información',objective:'Pedir respuesta y confirmar que se ha recibido un documento.',grammar:'Vorrei chiedere y potrebbe confermarmi introducen solicitudes corteses. Con Lei, Le es pronombre indirecto: Le confermo la ricezione.',fresh:[4,5],review:[1,2]},
{title:'Lección 4: Resolver cambios y problemas',objective:'Comunicar un archivo ausente y proponer cambios de horario o cita.',grammar:'Segnalare un allegato mancante identifica un problema; proporre un orario alternativo y rinviare un appuntamento ofrecen soluciones. Se usa il condizionale per attenuare la richiesta.',fresh:[6,7],review:[2,3]},
{title:'Lección 5: Dar seguimiento y cerrar',objective:'Solicitar una respuesta con cortesía y terminar con un registro profesional.',grammar:'Sollecitare una risposta con cortesia evita un tono brusco. Concludere con cordiali saluti y mantenere un tono professionale cierran el intercambio formal.',fresh:[8,9,10,11],review:[4,5,6,7]}
],[
[8,'Explica que debes aplazar una cita por un imprevisto.','Usa dovrei rinviare l’appuntamento y menciona una fecha alternativa.','A causa di un imprevisto dovrei rinviare l’appuntamento di martedì; sarebbe possibile incontrarci giovedì?'],
[9,'Escribe una frase cortés para pedir respuesta a un correo anterior.','Usa Le scrivo nuovamente per sollecitare una risposta con cortesia.','Le scrivo nuovamente per sollecitare una risposta con cortesia in merito alla richiesta inviata la settimana scorsa.'],
[10,'Cierra un correo formal después de confirmar la recepción de un documento.','Usa La ringrazio e concludi con cordiali saluti.','La ringrazio per l’invio del documento. Resto a disposizione per ulteriori informazioni e Le porgo cordiali saluti.'],
[11,'Explica cómo mantendrías un tono profesional al comunicar un problema.','Usa mantenere un tono professionale y menciona una solución.','Anche quando segnalo un problema cerco di mantenere un tono professionale e di proporre una soluzione concreta.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1=root.GUARDI_CURRICULUM_BLOCKS.it.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1['19-20']={units:[unit19,unit20]};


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

const currentB1Block=root.GUARDI_CURRICULUM_BLOCKS.it.B1['19-20'];
ensureItalianB1LessonPractice(currentB1Block.units);

})(typeof window!=='undefined'?window:globalThis);
