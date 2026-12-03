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
const unit41=make(41,'Spiegare motivi e cause','Spiega perché accadono fatti quotidiani, distingue cause e conseguenze e presenta le ragioni di una decisione con connettori adeguati.','Per introdurre una causa: poiché, siccome, dato che, dal momento che, a causa di, per via di e grazie a. Per introdurre una conseguenza: quindi, perciò, di conseguenza e tanto che. Per precisare il rapporto: dipendere da, essere dovuto a, essere collegato a.','Non confondere la causa con il risultato: «a causa di» e «per via di» introducono la ragione; «di conseguenza» e «perciò» introducono l’effetto. «Grazie a» presenta normalmente una causa favorevole.',[
['dipendere in gran parte da un fattore','depender en gran medida de un factor','Il risultato può dipendere in gran parte da un fattore esterno.','El resultado puede depender en gran medida de un factor externo.'],
['essere direttamente collegato a un evento','estar directamente relacionado con un acontecimiento','Il ritardo è direttamente collegato a un evento imprevisto.','El retraso está directamente relacionado con un acontecimiento imprevisto.'],
['essere dovuto soprattutto a una scelta','deberse sobre todo a una decisión','Il cambiamento è dovuto soprattutto a una scelta organizzativa.','El cambio se debe sobre todo a una decisión organizativa.'],
['la causa principale di un cambiamento','la causa principal de un cambio','La causa principale di un cambiamento non è sempre evidente.','La causa principal de un cambio no siempre es evidente.'],
['a causa di un imprevisto','a causa de un imprevisto','La riunione è stata rimandata a causa di un imprevisto.','La reunión se aplazó a causa de un imprevisto.'],
['per via di una modifica improvvisa','debido a un cambio repentino','Il servizio ha subito un’interruzione per via di una modifica improvvisa.','El servicio sufrió una interrupción debido a un cambio repentino.'],
['grazie a un intervento tempestivo','gracias a una intervención oportuna','Il problema è stato risolto grazie a un intervento tempestivo.','El problema se resolvió gracias a una intervención oportuna.'],
['tenere conto delle circostanze','tener en cuenta las circunstancias','Prima di giudicare, bisogna tenere conto delle circostanze.','Antes de juzgar, hay que tener en cuenta las circunstancias.'],
['individuare un fattore determinante','identificar un factor determinante','L’indagine cerca di individuare un fattore determinante.','La investigación intenta identificar un factor determinante.'],
['spiegare le ragioni di una decisione','explicar las razones de una decisión','Il responsabile ha deciso di spiegare le ragioni di una decisione.','El responsable decidió explicar las razones de una decisión.'],
['avere conseguenze inattese','tener consecuencias inesperadas','Una modifica piccola può avere conseguenze inattese.','Un cambio pequeño puede tener consecuencias inesperadas.'],
['produrre un effetto positivo','producir un efecto positivo','Una comunicazione chiara può produrre un effetto positivo.','Una comunicación clara puede producir un efecto positivo.']
],[
{t:'Lección 1: Identificar relaciones causales',o:'Describir de qué factores depende un resultado y cómo se relacionan los hechos.',g:'Dipendere da y essere collegato a introducen relaciones; essere dovuto a presenta una causa.',f:[0,1],r:[]},
{t:'Lección 2: Nombrar causas',o:'Explicar la causa principal de un cambio y presentar un imprevisto.',g:'A causa di + nombre introduce una causa; la causa principale di permite identificarla.',f:[2,3],r:[0,1]},
{t:'Lección 3: Diferenciar causas favorables y desfavorables',o:'Contrastar un obstáculo con una intervención que resuelve un problema.',g:'Per via di introduce una causa; grazie a presenta una causa favorable.',f:[4,5],r:[2,3]},
{t:'Lección 4: Analizar factores y circunstancias',o:'Explicar qué información debe considerarse antes de valorar una situación.',g:'Tenere conto di y individuare permiten introducir factores relevantes.',f:[6,7],r:[4,5]},
{t:'Lección 5: Justificar decisiones y consecuencias',o:'Presentar las razones de una decisión y explicar sus posibles efectos.',g:'Spiegare le ragioni di; può + infinitivo expresa posibilidad; di conseguenza introduce un resultado.',f:[8,9,10,11],r:[6,7]}
],[
[8,'Explica qué factor consideras más importante en una decisión.','Usa individuare un fattore determinante y una razón.','Per prendere una decisione, è importante individuare un fattore determinante e tenere conto delle circostanze.'],
[9,'Justifica una decisión que no todos comparten.','Usa spiegare le ragioni di una decisione.','Il responsabile dovrebbe spiegare le ragioni di una decisione, poiché tutti devono comprenderne gli obiettivi.'],
[10,'Describe una consecuencia inesperada de un cambio pequeño.','Usa avere conseguenze inattese.','Anche una modifica apparentemente semplice può avere conseguenze inattese, soprattutto se non viene comunicata in anticipo.'],
[11,'Explica cómo una acción puede mejorar una situación.','Usa produrre un effetto positivo.','Una comunicazione tempestiva può produrre un effetto positivo, perché permette alle persone di organizzarsi meglio.']
]);
const unit42=make(42,'Esprimere idee, desideri e opinioni','Esprimi convinzioni, dubbi, preferenze e desideri, distinguendo le strutture con congiuntivo da quelle che richiedono l’infinito.','Usa normalmente il congiuntivo dopo espressioni di opinione non assertiva, dubbio, desiderio, preferenza e possibilità: ritengo che, dubito che, desidero che, preferisco che, è possibile che. Quando il soggetto della reggente e quello dell’infinito coincidono, usa spesso di + infinito: spero di riuscire, ho intenzione di.','Distingui «ritengo che la proposta sia valida» da «sono convinto che la proposta è valida» in una dichiarazione presentata come certezza; l’uso del modo dipende dalla costruzione e dal significato, non da una lista meccanica di parole.',[
['ritenere che una proposta sia realizzabile','considerar que una propuesta es viable','Ritengo che una proposta sia realizzabile se ci sono risorse sufficienti.','Considero que una propuesta es viable si hay recursos suficientes.'],
['dubitare che il piano funzioni','dudar que el plan funcione','Dubito che il piano funzioni senza ulteriori modifiche.','Dudo que el plan funcione sin más cambios.'],
['sperare di riuscire a completare un compito','esperar conseguir completar una tarea','Spero di riuscire a completare il compito entro domani.','Espero conseguir completar la tarea antes de mañana.'],
['desiderare che il progetto venga approvato','desear que el proyecto sea aprobado','I partecipanti desiderano che il progetto venga approvato.','Los participantes desean que el proyecto sea aprobado.'],
['preferire che la riunione inizi in orario','preferir que la reunión empiece a tiempo','Preferisco che la riunione inizi in orario.','Prefiero que la reunión empiece a tiempo.'],
['avere intenzione di presentare una richiesta','tener intención de presentar una solicitud','Ho intenzione di presentare una richiesta formale.','Tengo intención de presentar una solicitud formal.'],
['essere convinto che la scelta sia corretta','estar convencido de que la decisión es correcta','Sono convinto che la scelta sia corretta per il gruppo.','Estoy convencido de que la decisión es correcta para el grupo.'],
['non essere sicuro che i dati siano completi','no estar seguro de que los datos estén completos','Non sono sicuro che i dati siano completi.','No estoy seguro de que los datos estén completos.'],
['è possibile che la situazione cambi','es posible que la situación cambie','È possibile che la situazione cambi nei prossimi giorni.','Es posible que la situación cambie en los próximos días.'],
['valere la pena di approfondire la questione','valer la pena profundizar en el asunto','Credo che valga la pena di approfondire la questione.','Creo que vale la pena profundizar en el asunto.'],
['essere favorevole a una soluzione condivisa','estar a favor de una solución compartida','Sono favorevole a una soluzione condivisa.','Estoy a favor de una solución compartida.'],
['non condividere l’idea che il problema sia risolto','no compartir la idea de que el problema esté resuelto','Non condivido l’idea che il problema sia risolto.','No comparto la idea de que el problema esté resuelto.']
],[
{t:'Lección 1: Opinar y evaluar propuestas',o:'Expresar una valoración sin presentarla como un hecho indiscutible.',g:'Ritenere che normalmente introduce el congiuntivo cuando expresa una valoración: sia realizzabile.',f:[0,1],r:[]},
{t:'Lección 2: Expresar deseos y preferencias',o:'Comunicar deseos sobre acciones que deben realizar otras personas.',g:'Desiderare che y preferire che introducen el congiuntivo cuando hay sujetos distintos.',f:[2,3],r:[0,1]},
{t:'Lección 3: Hablar de intenciones personales',o:'Distinguir entre esperar realizar algo y desear que otra persona actúe.',g:'Sperare di + infinitivo y avere intenzione di + infinitivo suelen compartir sujeto.',f:[4,5],r:[2,3]},
{t:'Lección 4: Expresar certeza y duda',o:'Contrastar convicciones con dudas sobre la información disponible.',g:'Essere convinto che y non essere sicuro che requieren atención al grado de certeza; en estos ejemplos se usa el congiuntivo.',f:[6,7],r:[4,5]},
{t:'Lección 5: Posibilidad y posición personal',o:'Expresar posibilidades, valorar si conviene profundizar y presentar una postura.',g:'È possibile che + congiuntivo; valere la pena di + infinitivo; essere favorevole a + nombre.',f:[8,9,10,11],r:[6,7]}
],[
[8,'Explica qué podría cambiar en una situación incierta.','Usa è possibile che la situazione cambi.','È possibile che la situazione cambi, quindi preferisco aspettare prima di prendere una decisione definitiva.'],
[9,'Explica por qué merece la pena analizar mejor un asunto.','Usa valere la pena di approfondire la questione.','Ritengo che valga la pena di approfondire la questione, perché mancano ancora alcune informazioni.'],
[10,'Expresa tu postura sobre una solución común.','Usa essere favorevole a una soluzione condivisa.','Sono favorevole a una soluzione condivisa, purché tutte le persone coinvolte possano esprimere la propria opinione.'],
[11,'Explica por qué no estás de acuerdo con una conclusión.','Usa non condividere l’idea che il problema sia risolto.','Non condivido l’idea che il problema sia risolto, perché alcuni aspetti devono ancora essere verificati.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1=root.GUARDI_CURRICULUM_BLOCKS.it.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1['41-42']={units:[unit41,unit42]};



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

const currentB1Block=root.GUARDI_CURRICULUM_BLOCKS.it.B1['41-42'];
ensureItalianB1LessonPractice(currentB1Block.units);


})(typeof window!=='undefined'?window:globalThis);
