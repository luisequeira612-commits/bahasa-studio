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
const unit43=make(43,'Relazioni temporali tra fatti','Collega eventi in una narrazione più articolata, chiarisce quando un’azione precede o segue un’altra e descrive cambiamenti che si sviluppano nel tempo.','Per ordinare eventi: prima che + congiuntivo, dopo che + indicativo, non appena + indicativo, finché + indicativo e una volta che + indicativo. Per collocare un periodo: nel corso di, a distanza di, durante. Per riferire un fatto: il momento in cui, il periodo in cui e la fase che precede.','Distingui la successione temporale dalla causa: «dopo che» indica quando, non perché. Usa il congiuntivo dopo «prima che» quando l’evento è ancora da realizzare; usa l’indicativo per fatti presentati come avvenuti.',[
['stabilire un legame temporale tra due eventi','establecer una relación temporal entre dos acontecimientos','Il racconto stabilisce un legame temporale tra due eventi.','El relato establece una relación temporal entre dos acontecimientos.'],
['verificarsi nello stesso periodo','ocurrir en el mismo periodo','I due cambiamenti si sono verificati nello stesso periodo.','Los dos cambios ocurrieron en el mismo periodo.'],
['precedere un cambiamento significativo','preceder a un cambio significativo','Una fase di incertezza può precedere un cambiamento significativo.','Una fase de incertidumbre puede preceder a un cambio significativo.'],
['seguire una fase di transizione','seguir a una fase de transición','Il nuovo progetto seguirà una fase di transizione.','El nuevo proyecto seguirá a una fase de transición.'],
['nel frattempo portare avanti un progetto','mientras tanto avanzar con un proyecto','Nel frattempo abbiamo continuato a portare avanti un progetto.','Mientras tanto seguimos avanzando con un proyecto.'],
['non appena riceveremo una conferma','tan pronto como recibamos una confirmación','Non appena riceveremo una conferma, informeremo tutti i partecipanti.','Tan pronto como recibamos una confirmación, informaremos a todos los participantes.'],
['restare disponibili finché sarà necessario','seguir disponibles mientras sea necesario','Resteremo disponibili finché sarà necessario.','Seguiremos estando disponibles hasta que sea necesario.'],
['una volta completata la procedura','una vez completado el procedimiento','Una volta completata la procedura, riceverai una comunicazione.','Una vez completado el procedimiento, recibirás una comunicación.'],
['a distanza di qualche mese','unos meses después','A distanza di qualche mese, abbiamo valutato i risultati.','Unos meses después, evaluamos los resultados.'],
['durante il periodo di prova','durante el periodo de prueba','Durante il periodo di prova, il servizio è stato controllato ogni settimana.','Durante el periodo de prueba, el servicio se revisó cada semana.'],
['nel corso degli ultimi anni','a lo largo de los últimos años','Nel corso degli ultimi anni, il quartiere è cambiato molto.','A lo largo de los últimos años, el barrio ha cambiado mucho.'],
['prima che la situazione peggiori','antes de que la situación empeore','È meglio intervenire prima che la situazione peggiori.','Es mejor intervenir antes de que la situación empeore.']
],[
{t:'Lección 1: Relacionar acontecimientos',o:'Describir si dos hechos ocurrieron al mismo tiempo o en momentos distintos.',g:'Verificarsi nello stesso periodo presenta simultaneidad; precedere introduce anterioridad.',f:[0,1],r:[]},
{t:'Lección 2: Ordenar etapas',o:'Explicar qué ocurre antes y después de una transición.',g:'Precedere y seguire organizan la secuencia; dopo che suele ir seguido del indicativo para hechos pasados.',f:[2,3],r:[0,1]},
{t:'Lección 3: Describir acciones simultáneas',o:'Explicar qué actividad continúa mientras se espera un resultado.',g:'Nel frattempo introduce simultaneidad; non appena introduce el momento inmediatamente posterior.',f:[4,5],r:[2,3]},
{t:'Lección 4: Expresar duración y límite',o:'Describir cuánto dura una situación y cuándo termina.',g:'Finché indica continuidad hasta un límite; una volta completata es una construcción temporal con participio.',f:[6,7],r:[4,5]},
{t:'Lección 5: Situar cambios en el tiempo',o:'Relatar resultados meses después y explicar por qué conviene actuar antes.',g:'A distanza di y nel corso di sitúan periodos; prima che + congiuntivo expresa anterioridad respecto a un hecho futuro.',f:[8,9,10,11],r:[6,7]}
],[
[8,'Explica qué cambió unos meses después de una decisión.','Usa a distanza di qualche mese.','A distanza di qualche mese, abbiamo potuto valutare i risultati e capire quali aspetti dovevano essere migliorati.'],
[9,'Describe qué se revisa durante una fase de prueba.','Usa durante il periodo di prova.','Durante il periodo di prova, il servizio viene controllato regolarmente per individuare eventuali problemi.'],
[10,'Relata cómo ha cambiado una situación con el paso del tiempo.','Usa nel corso degli ultimi anni.','Nel corso degli ultimi anni, il quartiere è cambiato grazie a nuovi servizi e a una maggiore partecipazione dei residenti.'],
[11,'Explica por qué es mejor actuar antes de que un problema aumente.','Usa prima che la situazione peggiori.','È importante intervenire prima che la situazione peggiori, così si possono evitare conseguenze più difficili da gestire.']
]);
const unit44=make(44,'Organizzare una spiegazione','Organizza un’esposizione chiara, collega i paragrafi, introduce esempi e obiezioni e conclude riassumendo i punti essenziali.','Per ordinare: in primo luogo, successivamente, infine. Per aggiungere: inoltre, in aggiunta, vale anche la pena di. Per esemplificare: per esempio, in particolare, a titolo di esempio. Per contrastare: tuttavia, d’altra parte, al contrario. Per concludere: in sintesi, in conclusione, tutto sommato.','Non usare connettori solo per rendere il testo più lungo: ogni espressione deve chiarire il rapporto tra le idee. «Tuttavia» introduce un contrasto; «inoltre» aggiunge un punto; «in sintesi» riassume quanto già detto.',[
['introdurre un argomento in modo chiaro','introducir un tema de manera clara','All’inizio del testo bisogna introdurre un argomento in modo chiaro.','Al comienzo del texto hay que introducir un tema de manera clara.'],
['passare da un punto all’altro','pasar de un punto a otro','I connettori aiutano a passare da un punto all’altro.','Los conectores ayudan a pasar de un punto a otro.'],
['fornire un esempio concreto','proporcionar un ejemplo concreto','Per spiegare l’idea, vorrei fornire un esempio concreto.','Para explicar la idea, quisiera proporcionar un ejemplo concreto.'],
['distinguere due aspetti della questione','distinguir dos aspectos del asunto','È utile distinguere due aspetti della questione prima di concludere.','Es útil distinguir dos aspectos del asunto antes de concluir.'],
['aggiungere un’informazione rilevante','añadir una información relevante','Inoltre, vorrei aggiungere un’informazione rilevante.','Además, quisiera añadir una información relevante.'],
['presentare un’obiezione possibile','presentar una posible objeción','D’altra parte, è necessario presentare un’obiezione possibile.','Por otra parte, es necesario presentar una posible objeción.'],
['riassumere i punti principali','resumir los puntos principales','In sintesi, possiamo riassumere i punti principali.','En síntesis, podemos resumir los puntos principales.'],
['arrivare a una conclusione provvisoria','llegar a una conclusión provisional','Dopo aver ascoltato tutti, possiamo arrivare a una conclusione provvisoria.','Después de escuchar a todos, podemos llegar a una conclusión provisional.'],
['richiamare un dato presentato in precedenza','recordar un dato presentado anteriormente','Per sostenere l’argomento, conviene richiamare un dato presentato in precedenza.','Para respaldar el argumento, conviene recordar un dato presentado anteriormente.'],
['mettere in evidenza una differenza importante','destacar una diferencia importante','Il confronto permette di mettere in evidenza una differenza importante.','La comparación permite destacar una diferencia importante.'],
['organizzare le idee in paragrafi coerenti','organizar las ideas en párrafos coherentes','Prima di scrivere, è utile organizzare le idee in paragrafi coerenti.','Antes de escribir, es útil organizar las ideas en párrafos coherentes.'],
['concludere un’esposizione in modo coerente','concluir una exposición de manera coherente','Il relatore deve concludere un’esposizione in modo coerente.','Una buena exposición debe concluir una exposición de manera coherente.']
],[
{t:'Lección 1: Presentar el tema',o:'Introducir una idea principal y organizar el comienzo de una explicación.',g:'Bisogna + infinitivo expresa necesidad; in modo chiaro indica la manera de presentar el tema.',f:[0,1],r:[]},
{t:'Lección 2: Aportar ejemplos y distinciones',o:'Ilustrar una idea y separar aspectos diferentes de una cuestión.',g:'Vorrei + infinitivo atenúa una intención; prima di + infinitivo organiza el orden de la explicación.',f:[2,3],r:[0,1]},
{t:'Lección 3: Añadir información y objeciones',o:'Ampliar una explicación y reconocer un punto de vista contrario.',g:'Inoltre añade información; d’altra parte introduce contraste u otra perspectiva.',f:[4,5],r:[2,3]},
{t:'Lección 4: Resumir y concluir provisionalmente',o:'Recoger los argumentos y presentar una conclusión abierta.',g:'In sintesi introduce un resumen; dopo aver + participio expresa una acción anterior.',f:[6,7],r:[4,5]},
{t:'Lección 5: Revisar la coherencia del texto',o:'Conectar evidencias, comparar aspectos y organizar párrafos.',g:'Per + infinitivo expresa finalidad; prima di scrivere organiza la planificación; deve + infinitivo expresa una exigencia.',f:[8,9,10,11],r:[6,7]}
],[
[8,'Explica cómo utilizarías un dato para apoyar una idea.','Usa richiamare un dato presentato in precedenza.','Per sostenere l’argomento, richiamerei un dato presentato in precedenza e spiegherei perché è rilevante.'],
[9,'Compara dos opciones destacando una diferencia.','Usa mettere in evidenza una differenza importante.','Il confronto permette di mettere in evidenza una differenza importante tra le due opzioni.'],
[10,'Describe cómo organizarías un texto antes de escribirlo.','Usa organizzare le idee in paragrafi coerenti.','Prima di scrivere, organizzerei le idee in paragrafi coerenti, ciascuno dedicato a un aspetto preciso.'],
[11,'Explica cómo cerrarías una presentación.','Usa concludere un’esposizione in modo coerente.','Per concludere un’esposizione in modo coerente, riassumerei i punti principali e riprenderei l’obiettivo iniziale.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1=root.GUARDI_CURRICULUM_BLOCKS.it.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1['43-44']={units:[unit43,unit44]};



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

const currentB1Block=root.GUARDI_CURRICULUM_BLOCKS.it.B1['43-44'];
ensureItalianB1LessonPractice(currentB1Block.units);


})(typeof window!=='undefined'?window:globalThis);
