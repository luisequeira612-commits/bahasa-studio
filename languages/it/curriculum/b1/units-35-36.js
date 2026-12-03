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
const unit35=make(35,'Budget e servizi','Descrivi come pianificare le spese, confrontare previsioni e costi reali, gestire pagamenti ricorrenti e valutare le condizioni di un servizio prima di prendere una decisione.','Per formulare ipotesi: se + imperfetto congiuntivo e condizionale composto nelle situazioni irreali del passato; per proposte più semplici: si potrebbe + infinito. Per indicare scadenze: entro, alla scadenza, in anticipo e in ritardo. Per confrontare previsioni e risultati: rispetto a, risultare superiore/inferiore a, tenere conto di.','Distingui entrate previste da entrate certe, spese fisse da spese variabili e prezzo iniziale da costo complessivo. Prima di rinnovare o disdire un servizio, verifica la durata, il preavviso e le eventuali penali indicate nel contratto.',[
['predisporre un budget mensile','preparar un presupuesto mensual','Per controllare le spese, è utile predisporre un budget mensile.','Para controlar los gastos, es útil preparar un presupuesto mensual.'],
['distinguere le spese fisse da quelle variabili','distinguir los gastos fijos de los variables','Un bilancio realistico deve distinguere le spese fisse da quelle variabili.','Un presupuesto realista debe distinguir los gastos fijos de los variables.'],
['tenere traccia delle entrate e delle uscite','llevar un registro de los ingresos y los gastos','Tengo un quaderno per tenere traccia delle entrate e delle uscite.','Tengo un cuaderno para llevar un registro de los ingresos y los gastos.'],
['mettere da parte una somma per gli imprevisti','reservar una cantidad para los imprevistos','Ogni mese cerco di mettere da parte una somma per gli imprevisti.','Cada mes intento reservar una cantidad para los imprevistos.'],
['confrontare le spese previste con quelle effettive','comparar los gastos previstos con los reales','A fine mese conviene confrontare le spese previste con quelle effettive.','Al final del mes conviene comparar los gastos previstos con los reales.'],
['controllare l’estratto conto bancario','revisar el extracto bancario','È importante controllare l’estratto conto bancario per individuare eventuali errori.','Es importante revisar el extracto bancario para detectar posibles errores.'],
['un pagamento ricorrente','un pago periódico','L’affitto è un pagamento ricorrente che va pianificato in anticipo.','El alquiler es un pago periódico que hay que planificar con antelación.'],
['una commissione per il ritardo','una comisión por demora','Il contratto prevede una commissione per il ritardo nel pagamento.','El contrato establece una comisión por demora en el pago.'],
['rinnovare un contratto alla scadenza','renovar un contrato al vencimiento','Prima di rinnovare un contratto alla scadenza, leggo tutte le condizioni.','Antes de renovar un contrato al vencimiento, leo todas las condiciones.'],
['disdire un abbonamento rispettando il preavviso','cancelar una suscripción respetando el preaviso','Per disdire un abbonamento rispettando il preavviso, ho inviato la richiesta in anticipo.','Para cancelar una suscripción respetando el preaviso, envié la solicitud con antelación.'],
['verificare il costo complessivo di un servizio','comprobar el coste total de un servicio','Bisogna verificare il costo complessivo di un servizio, comprese le spese aggiuntive.','Hay que comprobar el coste total de un servicio, incluidos los gastos adicionales.'],
['concordare un piano di pagamento','acordar un plan de pago','In caso di difficoltà, si può provare a concordare un piano di pagamento.','En caso de dificultad, se puede intentar acordar un plan de pago.']
],[
{t:'Lección 1: Planificar el presupuesto',o:'Preparar un presupuesto mensual y clasificar los distintos tipos de gastos.',g:'È utile + infinitivo expresa recomendación; distinguere A da B permite clasificar dos categorías.',f:[0,1],r:[]},
{t:'Lección 2: Registrar movimientos',o:'Llevar un registro de ingresos, gastos y reservas para imprevistos.',g:'Per + infinitivo expresa finalidad; cercare di + infinitivo presenta un esfuerzo o hábito.',f:[2,3],r:[0,1]},
{t:'Lección 3: Revisar los resultados',o:'Comparar las previsiones con los movimientos reales y revisar el extracto.',g:'A fine mese sitúa la revisión; individuare eventuali errori expresa el objetivo del control.',f:[4,5],r:[2,3]},
{t:'Lección 4: Gestionar pagos y contratos',o:'Explicar pagos periódicos y condiciones por demora.',g:'Va + participio puede expresar obligación; prevedere una commissione indica una condición contractual.',f:[6,7],r:[4,5]},
{t:'Lección 5: Renovar, cancelar y negociar',o:'Valorar las condiciones de un servicio y negociar una alternativa de pago.',g:'Prima di + infinitivo indica una acción previa; in caso di introduce una circunstancia; si può + infinitivo formula una posibilidad.',f:[8,9,10,11],r:[6,7]}
],[
[8,'Explica qué conviene revisar antes de renovar un contrato.','Usa rinnovare un contratto alla scadenza y dos aspectos.','Prima di rinnovare un contratto alla scadenza, conviene controllare la durata, il preavviso e gli eventuali costi aggiuntivi.'],
[9,'Describe cómo cancelarías un servicio sin pagar cargos evitables.','Usa disdire un abbonamento rispettando il preavviso.','Per disdire un abbonamento rispettando il preavviso, invierei la richiesta in anticipo e conserverei la conferma.'],
[10,'Explica por qué es importante conocer el coste total.','Usa verificare il costo complessivo di un servizio.','È importante verificare il costo complessivo di un servizio, perché il prezzo iniziale potrebbe non includere tutte le spese.'],
[11,'Propón una solución para una persona que no puede pagar todo de inmediato.','Usa concordare un piano di pagamento.','In caso di difficoltà, si potrebbe contattare il fornitore e provare a concordare un piano di pagamento sostenibile.']
]);
const unit36=make(36,'Relazioni personali e convivenza','Descrivi situazioni di incomprensione, esprimi bisogni e disaccordi senza accusare, negozia soluzioni e spiega come mantenere rapporti rispettosi nella vita quotidiana.','Per riferire parole e intenzioni: spiegare che, chiarire che, far presente che. Per attenuare un disaccordo: capisco il tuo punto di vista, tuttavia..., da parte mia... Per proporre un compromesso: potremmo, sarebbe meglio e a condizione che + congiuntivo. Per esprimere concessione: benché + congiuntivo e nonostante + nome.','Distingui un’intenzione da un effetto: una frase può essere interpretata diversamente da come era stata pensata. Descrivi il comportamento concreto e il suo effetto, evitando generalizzazioni come sempre e mai; un compromesso non deve cancellare i limiti personali.',[
['chiarire un malinteso prima che si aggravi','aclarar un malentendido antes de que empeore','Preferisco chiarire un malinteso prima che si aggravi.','Prefiero aclarar un malentendido antes de que empeore.'],
['spiegare le proprie intenzioni senza accusare','explicar las propias intenciones sin acusar','È possibile spiegare le proprie intenzioni senza accusare l’altra persona.','Es posible explicar las propias intenciones sin acusar a la otra persona.'],
['esprimere un bisogno in modo diretto','expresar una necesidad de manera directa','In una conversazione difficile, cerco di esprimere un bisogno in modo diretto.','En una conversación difícil, intento expresar una necesidad de manera directa.'],
['fare presente una difficoltà concreta','hacer notar una dificultad concreta','Vorrei fare presente una difficoltà concreta prima di decidere.','Quisiera hacer notar una dificultad concreta antes de decidir.'],
['trovare un punto d’incontro','encontrar un punto de acuerdo','Dopo aver ascoltato entrambe le parti, possiamo trovare un punto d’incontro.','Después de escuchar a ambas partes, podemos encontrar un punto de acuerdo.'],
['raggiungere un compromesso accettabile per tutti','llegar a un compromiso aceptable para todos','Il gruppo ha cercato di raggiungere un compromesso accettabile per tutti.','El grupo intentó llegar a un compromiso aceptable para todos.'],
['rispettare i limiti personali','respetar los límites personales','Una relazione equilibrata richiede di rispettare i limiti personali.','Una relación equilibrada requiere respetar los límites personales.'],
['chiedere scusa per una frase poco opportuna','disculparse por una frase poco apropiada','Ha deciso di chiedere scusa per una frase poco opportuna.','Decidió disculparse por una frase poco apropiada.'],
['accogliere una critica senza reagire d’impulso','aceptar una crítica sin reaccionar impulsivamente','È utile accogliere una critica senza reagire d’impulso.','Es útil aceptar una crítica sin reaccionar impulsivamente.'],
['affrontare un disaccordo con calma','afrontar un desacuerdo con calma','Le due persone hanno scelto di affrontare un disaccordo con calma.','Las dos personas eligieron afrontar un desacuerdo con calma.'],
['ricostruire la fiducia dopo un conflitto','reconstruir la confianza después de un conflicto','Per ricostruire la fiducia dopo un conflitto, servono coerenza e tempo.','Para reconstruir la confianza después de un conflicto, hacen falta coherencia y tiempo.'],
['mantenere un rapporto nonostante la distanza','mantener una relación a pesar de la distancia','È possibile mantenere un rapporto nonostante la distanza.','Es posible mantener una relación a pesar de la distancia.']
],[
{t:'Lección 1: Aclarar malentendidos',o:'Explicar qué ocurrió y aclarar una intención antes de que el conflicto crezca.',g:'Prima che + congiuntivo expresa anterioridad respecto a un hecho posible; spiegare le proprie intenzioni ayuda a precisar el mensaje.',f:[0,1],r:[]},
{t:'Lección 2: Expresar necesidades',o:'Comunicar una necesidad y describir una dificultad concreta sin acusaciones.',g:'Cercare di + infinitivo presenta una estrategia; fare presente una difficoltà introduce un asunto concreto.',f:[2,3],r:[0,1]},
{t:'Lección 3: Negociar soluciones',o:'Buscar un punto de acuerdo y formular un compromiso aceptable.',g:'Possiamo + infinitivo propone una acción compartida; cercare di + infinitivo expresa el esfuerzo para llegar a un acuerdo.',f:[4,5],r:[2,3]},
{t:'Lección 4: Respetar límites y reparar',o:'Hablar de límites personales y disculparse por una expresión inadecuada.',g:'Richiedere di + infinitivo expresa una condición; chiedere scusa per + nombre introduce el motivo.',f:[6,7],r:[4,5]},
{t:'Lección 5: Gestionar críticas y recuperar confianza',o:'Responder a una crítica con calma y explicar cómo se reconstruye la confianza.',g:'Senza + infinitivo indica una reacción que se evita; dopo + nombre sitúa el proceso posterior a un conflicto.',f:[8,9,10,11],r:[6,7]}
],[
[8,'Explica cómo responder a una crítica sin empeorar la conversación.','Usa accogliere una critica senza reagire d’impulso.','Per accogliere una critica senza reagire d’impulso, ascolterei fino alla fine e chiederei un esempio concreto.'],
[9,'Describe cómo abordarías un desacuerdo entre dos personas.','Usa affrontare un disaccordo con calma.','Affronterei un disaccordo con calma, lasciando parlare entrambe le persone e cercando di capire le rispettive esigenze.'],
[10,'Explica qué puede ayudar a recuperar la confianza.','Usa ricostruire la fiducia dopo un conflitto.','Per ricostruire la fiducia dopo un conflitto, è importante mantenere le promesse e dimostrare coerenza nel tempo.'],
[11,'Explica cómo mantener una relación cuando las personas viven lejos.','Usa mantenere un rapporto nonostante la distanza.','Si può mantenere un rapporto nonostante la distanza, purché entrambe le persone trovino tempo per comunicare con regolarità.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1=root.GUARDI_CURRICULUM_BLOCKS.it.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1['35-36']={units:[unit35,unit36]};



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

const currentB1Block=root.GUARDI_CURRICULUM_BLOCKS.it.B1['35-36'];
ensureItalianB1LessonPractice(currentB1Block.units);


})(typeof window!=='undefined'?window:globalThis);
