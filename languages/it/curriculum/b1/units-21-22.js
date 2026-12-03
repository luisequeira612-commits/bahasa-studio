(function(root){
'use strict';
const v=(n,i,x)=>({id:'it_b1_u'+n+'_v'+String(i+1).padStart(2,'0'),target:x[0],esp:x[1],ex:x[2],exEsp:x[3],verification:{status:'not_checked',sources:[]}});
const make=(n,title,desc,grammar,trap,rows,defs,writes)=>{
 const vocab=rows.map((x,i)=>v(n,i,x));
 const tr=(i,p)=>({vocabId:vocab[i].id,type:'translate_es_target',prompt:p,answer:vocab[i].target,answerLanguage:'it',explanation:'Traduce conservando el sentido y el registro.'});
 const mc=(i,a,b)=>({vocabId:vocab[i].id,type:'mc',prompt:'¿Qué comunica «'+vocab[i].target+'» en este contexto?',options:[vocab[i].esp,a,b],answer:0,explanation:'Relaciona la expresión con la situación.'});
 const ord=i=>{const correctOrder=vocab[i].ex.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:vocab[i].id,type:'order',prompt:'Ordena las palabras para expresar «'+vocab[i].esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye una frase italiana natural.'};};
 const wr=(i,p,h,a)=>({vocabId:vocab[i].id,type:'write',prompt:p,hint:h,modelAnswer:a,explanation:'El modelo es una respuesta posible, no la única.'});
 const lessons=defs.map(d=>({title:d.t,objective:d.o,grammar:d.g,vocabIds:d.f.map(i=>vocab[i].id),reviewVocabIds:d.r.map(i=>vocab[i].id),exercises:[...d.f.map(i=>tr(i,'Practica «'+vocab[i].esp+'» en contexto.')),...d.r.map(i=>tr(i,'Recupera «'+vocab[i].esp+'» sin mirar.')),{vocabId:vocab[d.f[0]].id,type:'mc',prompt:'Elige la interpretación adecuada de «'+vocab[d.f[0]].target+'».',options:[vocab[d.f[0]].esp,vocab[(d.f[0]+1)%12].esp,vocab[(d.f[0]+2)%12].esp],answer:0,explanation:'Comprueba la función en contexto.'}]}));
 const exercises=[...[0,1,2,3].map(i=>tr(i,'Traduce «'+vocab[i].esp+'».')),...[4,5,6,7].map(i=>mc(i,vocab[(i+1)%12].esp,vocab[(i+2)%12].esp)),...[0,3,8,9].map(ord),...writes.map(x=>wr(...x))];
 return {unitNumber:n,id:'it_b1_u'+n,title,desc,grammar,trap,vocab,lessons,exercises};
};
const unit21=make(21,'Organizzare un viaggio complesso','Organiza un itinerario con varias etapas, coordina transportes y alojamiento y explica el orden de las actividades y las alternativas.','Prima di + infinitivo expresa anterioridad; dopo aver + participio pasado presenta una acción ya terminada por el mismo sujeto. Mientras se coordinan etapas se usan con naturalidad prima, poi, mentre, appena y non appena. Presente y futuro semplice pueden describir planes según su grado de certeza.','Dopo aver + participio pasado requiere el mismo sujeto en ambas acciones; si cambia, usa una subordinada explícita. No confundas una coincidenza ferroviaria con una coincidencia casual.',[
['organizzare un itinerario a tappe','organizar un itinerario por etapas','Abbiamo deciso di organizzare un itinerario a tappe tra diverse città.','Hemos decidido organizar un itinerario por etapas entre varias ciudades.'],
['prenotare una sistemazione lungo il percorso','reservar alojamiento a lo largo del recorrido','È meglio prenotare una sistemazione lungo il percorso prima della partenza.','Es mejor reservar alojamiento a lo largo del recorrido antes de salir.'],
['prevedere una tappa intermedia','prever una parada intermedia','Per rendere il viaggio meno faticoso prevediamo una tappa intermedia.','Para que el viaje sea menos agotador, prevemos una parada intermedia.'],
['calcolare i tempi di percorrenza','calcular los tiempos de trayecto','Dobbiamo calcolare i tempi di percorrenza tra una stazione e l’altra.','Tenemos que calcular los tiempos de trayecto entre una estación y otra.'],
['cambiare treno alla stazione centrale','cambiar de tren en la estación central','A Bologna dovremo cambiare treno alla stazione centrale.','En Bolonia tendremos que cambiar de tren en la estación central.'],
['avere una coincidenza di quaranta minuti','tener una conexión de cuarenta minutos','A Firenze abbiamo una coincidenza di quaranta minuti.','En Florencia tenemos una conexión de cuarenta minutos.'],
['raggiungere la destinazione in serata','llegar al destino por la tarde-noche','Se non ci saranno ritardi, raggiungeremo la destinazione in serata.','Si no hay retrasos, llegaremos al destino por la tarde-noche.'],
['scegliere un percorso alternativo','elegir una ruta alternativa','In caso di lavori sulla linea possiamo scegliere un percorso alternativo.','En caso de obras en la línea podemos elegir una ruta alternativa.'],
['viaggiare con un biglietto flessibile','viajar con un billete flexible','Preferisco viaggiare con un biglietto flessibile per modificare l’orario.','Prefiero viajar con un billete flexible para cambiar el horario.'],
['ritirare i bagagli prima del trasferimento','recoger el equipaje antes del traslado','Dopo aver ritirato i bagagli prenderemo un taxi per l’albergo.','Después de recoger el equipaje tomaremos un taxi al hotel.'],
['confermare l’orario di partenza','confirmar la hora de salida','Prima di partire dobbiamo confermare l’orario di partenza.','Antes de salir tenemos que confirmar la hora de salida.'],
['proseguire il viaggio il giorno seguente','continuar el viaje al día siguiente','Dopo una notte in albergo proseguiremo il viaggio il giorno seguente.','Después de una noche en el hotel continuaremos el viaje al día siguiente.']
],[
{t:'Lección 1: Diseñar un itinerario por etapas',o:'Organiza varias etapas y decide dónde hacer una parada intermedia.',g:'Organizzare un itinerario a tappe y prevedere una tappa intermedia presentan la estructura general. Prima, poi e infine ordenan las etapas.',f:[0,1],r:[]},
{t:'Lección 2: Calcular trayectos y conexiones',o:'Calcula tiempos, cambios de tren y margen para una conexión.',g:'Calcolare i tempi di percorrenza indica la duración; avere una coincidenza di + duración expresa el margen entre servicios.',f:[2,3],r:[0]},
{t:'Lección 3: Elegir alternativas y horarios',o:'Explica cómo llegar al destino y qué alternativa usar si cambia el plan.',g:'In caso di + nombre introduce una eventualidad; scegliere un percorso alternativo presenta otra opción.',f:[4,5],r:[1,2]},
{t:'Lección 4: Coordinar llegada y equipaje',o:'Ordena las acciones después de llegar a una estación o aeropuerto.',g:'Dopo aver + participio pasado indica anterioridad con el mismo sujeto; prima di + infinitivo presenta una acción previa.',f:[6,7],r:[2,3]},
{t:'Lección 5: Confirmar y continuar el viaje',o:'Confirma horarios y resume cómo continuará el itinerario.',g:'Appena/non appena sitúan una acción inmediatamente después de otra; il giorno seguente señala continuidad temporal.',f:[8,9,10,11],r:[4,5,6,7]}
],[
[10,'Explica cuánto tiempo tienes para cambiar de tren y cómo aprovecharás ese margen.','Usa abbiamo una coincidenza di quaranta minuti.','A Firenze abbiamo una coincidenza di quaranta minuti; nel frattempo controlleremo il binario del treno successivo.'],
[7,'Propón una ruta alternativa si hay obras en la línea.','Usa in caso di lavori sulla linea.','In caso di lavori sulla linea possiamo scegliere un percorso alternativo passando per una stazione vicina.'],
[9,'Cuenta qué harás después de recoger el equipaje.','Usa dopo aver ritirato i bagagli.','Dopo aver ritirato i bagagli prenderemo un taxi per raggiungere l’albergo prima di cena.'],
[11,'Resume cómo continuará el viaje después de una noche en el hotel.','Usa dopo una notte in albergo.','Dopo una notte in albergo proseguiremo il viaggio il giorno seguente e partiremo verso le nove.']
]);
const unit22=make(22,'Risolvere problemi durante un viaggio','Explica retrasos y cambios de servicio, comunica problemas con el equipaje y solicita una solución o presenta una reclamación con cortesía.','Perché, siccome y poiché introducen causas; quindi y perciò presentan consecuencias. A causa di + nombre expresa causa y per questo retoma el resultado. En una reclamación se describe el hecho, se aportan datos concretos y se formula una petición. El condizionale presente atenúa solicitudes: vorrei sapere, potrebbe indicarmi, sarebbe possibile.','No confundas a causa di + nombre con perché + oración. Usa quindi/perciò para la consecuencia. Una reclamación eficaz describe el servicio y el problema con precisión, sin afirmar derechos que dependan de condiciones no comprobadas.',[
['subire un ritardo significativo','sufrir un retraso considerable','A causa di un guasto abbiamo subito un ritardo significativo.','A causa de una avería sufrimos un retraso considerable.'],
['perdere una coincidenza','perder una conexión','Il treno è arrivato tardi e abbiamo perso la coincidenza.','El tren llegó tarde y perdimos la conexión.'],
['subire la cancellazione del servizio','sufrir la cancelación del servicio','Siccome il collegamento è stato cancellato, dobbiamo trovare un’altra soluzione.','Como se canceló la conexión, tenemos que encontrar otra solución.'],
['segnalare lo smarrimento del bagaglio','informar de la pérdida del equipaje','All’ufficio assistenza devo segnalare lo smarrimento del bagaglio.','En la oficina de asistencia tengo que informar de la pérdida del equipaje.'],
['chiedere informazioni sul servizio sostitutivo','pedir información sobre el servicio sustitutorio','Potrebbe darmi informazioni sul servizio sostitutivo?','¿Podría darme información sobre el servicio sustitutorio?'],
['conservare la ricevuta delle spese','guardar el recibo de los gastos','È importante conservare la ricevuta delle spese sostenute durante l’attesa.','Es importante guardar el recibo de los gastos realizados durante la espera.'],
['documentare il disservizio','documentar la deficiencia del servicio','Per presentare la richiesta dobbiamo documentare il disservizio.','Para presentar la solicitud tenemos que documentar la deficiencia del servicio.'],
['presentare un reclamo scritto','presentar una reclamación por escrito','Dopo il viaggio presenterò un reclamo scritto alla compagnia.','Después del viaje presentaré una reclamación por escrito a la compañía.'],
['chiedere il rimborso del biglietto','solicitar el reembolso del billete','Vorrei sapere se posso chiedere il rimborso del biglietto.','Quisiera saber si puedo solicitar el reembolso del billete.'],
['proporre una soluzione alternativa','proponer una solución alternativa','L’addetto ha proposto una soluzione alternativa per proseguire il viaggio.','El empleado propuso una solución alternativa para continuar el viaje.'],
['a causa di un problema tecnico','a causa de un problema técnico','Il servizio è stato interrotto a causa di un problema tecnico.','El servicio se interrumpió a causa de un problema técnico.'],
['per questo motivo siamo arrivati in ritardo','por este motivo llegamos tarde','La coincidenza è stata cancellata e per questo motivo siamo arrivati in ritardo.','La conexión fue cancelada y por este motivo llegamos tarde.']
],[
{t:'Lección 1: Explicar retrasos y conexiones perdidas',o:'Describe un retraso y explica cómo afectó al resto del viaje.',g:'A causa di + nombre introduce la causa; perché/siccome + oración explican el motivo. Quindi y perciò introducen consecuencias.',f:[0,1],r:[]},
{t:'Lección 2: Comunicar cancelaciones y equipaje extraviado',o:'Explica una cancelación o informa de un problema con el equipaje.',g:'Subire la cancellazione presenta un servicio cancelado; segnalare lo smarrimento comunica que un objeto no aparece.',f:[2,3],r:[0]},
{t:'Lección 3: Pedir información y conservar pruebas',o:'Solicita información sobre alternativas y conserva documentos útiles.',g:'Potrebbe darmi informazioni su...? es una petición cortés. Conservare la ricevuta y documentare il disservizio permiten registrar hechos y gastos.',f:[4,5],r:[1,2]},
{t:'Lección 4: Presentar una reclamación',o:'Redacta una reclamación breve con datos y descripción objetiva del problema.',g:'Presentare un reclamo scritto introduce una comunicación formal. Indica servicio, trayecto, fecha y problema; adjunta la documentación disponible.',f:[6,7],r:[2,3]},
{t:'Lección 5: Solicitar una solución',o:'Pide información sobre un posible reembolso y valora una alternativa.',g:'Vorrei sapere se... introduce una pregunta indirecta con orden declarativo. Chiedere il rimborso formula una solicitud; proporre una soluzione alternativa presenta otra salida.',f:[8,9,10,11],r:[4,5,6,7]}
],[
[10,'Pide información sobre el transporte alternativo después de una cancelación.','Usa potrebbe darmi informazioni sul servizio sostitutivo.','Il collegamento è stato cancellato. Potrebbe darmi informazioni sul servizio sostitutivo per raggiungere la mia destinazione?'],
[7,'Explica qué datos incluirías en una reclamación escrita.','Usa presentare un reclamo scritto.','Vorrei presentare un reclamo scritto indicando la data del viaggio, il percorso previsto e il problema che si è verificato.'],
[8,'Pregunta cortésmente si puedes solicitar el reembolso del billete.','Usa vorrei sapere se posso chiedere il rimborso.','Vorrei sapere se posso chiedere il rimborso del biglietto, dato che il servizio è stato cancellato.'],
[11,'Explica por qué llegaste tarde y relaciona la causa con el resultado.','Usa per questo motivo siamo arrivati in ritardo.','La coincidenza è stata cancellata a causa di un problema tecnico e per questo motivo siamo arrivati in ritardo.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1=root.GUARDI_CURRICULUM_BLOCKS.it.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1['21-22']={units:[unit21,unit22]};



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

const currentB1Block=root.GUARDI_CURRICULUM_BLOCKS.it.B1['21-22'];
ensureItalianB1LessonPractice(currentB1Block.units);


})(typeof window!=='undefined'?window:globalThis);
