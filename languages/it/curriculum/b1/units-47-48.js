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
const unit47=make(47,'Leggere testi quotidiani e divulgativi','Comprendi testi informativi e narrativi, individua informazioni specifiche, riconosci il punto di vista e ricostruisci il significato di parole e riferimenti dal contesto.','Per leggere in modo strategico: individuare l’idea centrale, cercare dettagli, riconoscere parole chiave e dedurre dal contesto. Per analizzare un testo: distinguere fatti e commenti, riconoscere il destinatario, seguire i paragrafi e interpretare i riferimenti. Per sintetizzare: selezionare le informazioni principali e riformularle con parole proprie.','Non confondere un’opinione dell’autore con un fatto verificabile. Per capire a chi si riferisce un pronome, controlla il contesto e l’accordo; per riassumere, seleziona le idee essenziali senza copiare intere frasi.',[
['individuare l’idea centrale di un articolo','identificar la idea central de un artículo','Il titolo e il primo paragrafo aiutano a individuare l’idea centrale di un articolo.','El título y el primer párrafo ayudan a identificar la idea central de un artículo.'],
['cercare un’informazione specifica nel testo','buscar una información específica en el texto','Per rispondere alla domanda, bisogna cercare un’informazione specifica nel testo.','Para responder a la pregunta, hay que buscar una información específica en el texto.'],
['dedurre il significato di una parola dal contesto','deducir el significado de una palabra por el contexto','Se non conosco un termine, provo a dedurre il significato di una parola dal contesto.','Si no conozco un término, intento deducir el significado de una palabra por el contexto.'],
['riconoscere il punto di vista dell’autore','reconocer el punto de vista del autor','Le espressioni valutative possono aiutare a riconoscere il punto di vista dell’autore.','Las expresiones valorativas pueden ayudar a reconocer el punto de vista del autor.'],
['distinguere i fatti dai commenti','distinguir los hechos de los comentarios','Un lettore attento sa distinguere i fatti dai commenti.','Un lector atento sabe distinguir los hechos de los comentarios.'],
['seguire la struttura di un testo','seguir la estructura de un texto','I titoli e i connettori aiutano a seguire la struttura di un testo.','Los títulos y los conectores ayudan a seguir la estructura de un texto.'],
['interpretare un riferimento pronominale','interpretar una referencia pronominal','Per interpretare un riferimento pronominale, bisogna individuare il nome a cui si riferisce.','Para interpretar una referencia pronominal, hay que identificar el nombre al que se refiere.'],
['confrontare due fonti informative','comparar dos fuentes informativas','Prima di condividere una notizia, è utile confrontare due fonti informative.','Antes de compartir una noticia, es útil comparar dos fuentes informativas.'],
['leggere tra le righe','leer entre líneas','In alcuni articoli è necessario leggere tra le righe per capire il tono.','En algunos artículos es necesario leer entre líneas para entender el tono.'],
['individuare il destinatario di un avviso','identificar al destinatario de un aviso','Il linguaggio e le istruzioni aiutano a individuare il destinatario di un avviso.','El lenguaje y las instrucciones ayudan a identificar al destinatario de un aviso.'],
['riconoscere le istruzioni principali','reconocer las instrucciones principales','Prima di iniziare, bisogna riconoscere le istruzioni principali.','Antes de empezar, hay que reconocer las instrucciones principales.'],
['riassumere un testo senza copiare le frasi','resumir un texto sin copiar las frases','Per dimostrare di aver capito, bisogna riassumere un testo senza copiare le frasi.','Para demostrar que se ha entendido, hay que resumir un texto sin copiar las frases.']
],[
{t:'Lección 1: Encontrar la idea central',o:'Identificar el tema principal de un artículo informativo.',g:'Aiutare a + infinitivo expresa función; el título y el primer párrafo suelen ofrecer pistas.',f:[0,1],r:[]},
{t:'Lección 2: Inferir significado',o:'Deducir el significado de palabras desconocidas utilizando el contexto.',g:'Provare a + infinitivo expresa un intento; dal contesto indica la fuente de la inferencia.',f:[2,3],r:[0,1]},
{t:'Lección 3: Evaluar la información',o:'Distinguir información verificable y comentarios del autor.',g:'Sapere + infinitivo expresa una capacidad; distinguere A da B marca una diferencia.',f:[4,5],r:[2,3]},
{t:'Lección 4: Interpretar referencias y fuentes',o:'Seguir referencias pronominales y comparar dos fuentes.',g:'Per + infinitivo expresa finalidad; prima di + infinitivo introduce una comprobación previa.',f:[6,7],r:[4,5]},
{t:'Lección 5: Leer entre líneas y resumir',o:'Identificar destinatarios, instrucciones y resumir con palabras propias.',g:'È necessario + infinitivo expresa necesidad; senza + infinitivo indica una forma de evitar la copia.',f:[8,9,10,11],r:[6,7]}
],[
[8,'Explica cómo identificarías el tono de un artículo.','Usa leggere tra le righe.','Per capire il tono di un articolo, cercherei di leggere tra le righe e di osservare le espressioni valutative.'],
[9,'Describe cómo determinarías a quién va dirigido un aviso.','Usa individuare il destinatario di un avviso.','Per individuare il destinatario di un avviso, controllerei il linguaggio utilizzato e le azioni richieste.'],
[10,'Explica qué harías antes de seguir una instrucción escrita.','Usa riconoscere le istruzioni principali.','Prima di seguire una procedura, è importante riconoscere le istruzioni principali e verificare l’ordine dei passaggi.'],
[11,'Describe cómo resumirías un texto informativo.','Usa riassumere un testo senza copiare le frasi.','Per riassumere un testo senza copiare le frasi, selezionerei le idee centrali e le riscriverei con parole mie.']
]);
const unit48=make(48,'Scrivere narrazioni e lettere','Scrivi testi collegati su esperienze e viaggi, organizza una narrazione in ordine cronologico e componi una lettera informale con apertura, sviluppo e conclusione adeguati.','Per narrare: passato prossimo e imperfetto secondo la funzione, connettori temporali e descrizioni dello sfondo. Per collegare idee: poi, in seguito, mentre, perciò e tuttavia. Per una lettera informale: saluto iniziale, motivo del messaggio, paragrafi ordinati, formula conclusiva e firma. Per rivedere: controllare accordi, tempi verbali, ripetizioni e coesione.','Non usare il passato prossimo e l’imperfetto in modo intercambiabile: il primo presenta eventi conclusi; il secondo descrive sfondo, abitudini o situazioni in corso. In una lettera informale mantieni coerenti saluto, pronomi e tono.',[
['raccontare un evento in ordine cronologico','contar un acontecimiento en orden cronológico','Per rendere il racconto chiaro, conviene raccontare un evento in ordine cronologico.','Para que el relato sea claro, conviene contar un acontecimiento en orden cronológico.'],
['descrivere l’ambiente in cui si svolge una storia','describir el entorno en el que ocurre una historia','All’inizio del racconto, vorrei descrivere l’ambiente in cui si svolge una storia.','Al comienzo del relato, quisiera describir el entorno en el que ocurre una historia.'],
['collegare le frasi con connettori adeguati','conectar las frases con conectores adecuados','È importante collegare le frasi con connettori adeguati.','Los conectores ayudan a conectar las frases con conectores adecuados.'],
['introdurre un ricordo personale','introducir un recuerdo personal','Vorrei introdurre un ricordo personale per spiegare perché il luogo è importante.','Quisiera introducir un recuerdo personal para explicar por qué el lugar es importante.'],
['spiegare come si è svolta un’esperienza','explicar cómo se desarrolló una experiencia','Nel messaggio posso spiegare come si è svolta un’esperienza.','En el mensaje puedo explicar cómo se desarrolló una experiencia.'],
['scrivere una lettera informale','escribir una carta informal','Mi piace scrivere una lettera informale quando voglio raccontare qualcosa con calma.','Me gusta escribir una carta informal cuando quiero contar algo con calma.'],
['rivolgersi al destinatario in modo naturale','dirigirse al destinatario de manera natural','In una lettera personale è importante rivolgersi al destinatario in modo naturale.','En una carta personal es importante dirigirse al destinatario de manera natural.'],
['aprire una lettera con una formula adatta','abrir una carta con una fórmula adecuada','Puoi aprire una lettera con una formula adatta al rapporto che hai con il destinatario.','Puedes abrir una carta con una fórmula adecuada a la relación que tienes con el destinatario.'],
['concludere una lettera con un saluto coerente','cerrar una carta con un saludo coherente','È meglio concludere una lettera con un saluto coerente con il tono del messaggio.','Es mejor cerrar una carta con un saludo coherente con el tono del mensaje.'],
['rileggere il testo per correggere gli errori','releer el texto para corregir los errores','Prima di inviare il messaggio, bisogna rileggere il testo per correggere gli errori.','Antes de enviar el mensaje, hay que releer el texto para corregir los errores.'],
['evitare ripetizioni usando sinonimi','evitar repeticiones utilizando sinónimos','Per rendere il testo più scorrevole, si possono evitare ripetizioni usando sinonimi.','Para que el texto sea más fluido, se pueden evitar repeticiones utilizando sinónimos.'],
['sviluppare un paragrafo con dettagli pertinenti','desarrollar un párrafo con detalles pertinentes','Ogni paragrafo dovrebbe sviluppare un’idea con dettagli pertinenti.','Cada párrafo debería desarrollar una idea con detalles pertinentes.']
],[
{t:'Lección 1: Organizar una narración',o:'Relatar acontecimientos siguiendo un orden cronológico.',g:'Conviene + infinitivo introduce una recomendación; prima y poi organizan la secuencia.',f:[0,1],r:[]},
{t:'Lección 2: Describir el contexto',o:'Combinar descripción del entorno y acontecimientos principales.',g:'Vorrei + infinitivo expresa intención; imperfetto describe el contexto de fondo.',f:[2,3],r:[0,1]},
{t:'Lección 3: Conectar la experiencia',o:'Explicar cómo se desarrolló una experiencia utilizando conectores.',g:'Potere + infinitivo expresa posibilidad; passato prossimo presenta hechos completados.',f:[4,5],r:[2,3]},
{t:'Lección 4: Escribir una carta informal',o:'Elegir un saludo, dirigirse al destinatario y desarrollar el mensaje.',g:'È importante + infinitivo expresa una recomendación; la fórmula de apertura depende del vínculo.',f:[6,7],r:[4,5]},
{t:'Lección 5: Revisar y cerrar el texto',o:'Cerrar la carta y revisar coherencia, repeticiones y detalles.',g:'Prima di + infinitivo introduce revisión previa; si possono + infinitivo expresa una posibilidad.',f:[8,9,10,11],r:[6,7]}
],[
[8,'Explica cómo cerrarías una carta informal a un amigo.','Usa concludere una lettera con un saluto coerente.','Concluderei la lettera con un saluto coerente con il tono del messaggio, per esempio «A presto» o «Un abbraccio».'],
[9,'Describe qué revisarías antes de enviar una carta.','Usa rileggere il testo per correggere gli errori.','Prima di inviare la lettera, rileggerei il testo per correggere gli errori e controllare che le idee siano collegate.'],
[10,'Explica cómo harías un texto más fluido.','Usa evitare ripetizioni usando sinonimi.','Per rendere il testo più fluido, cercherei di evitare ripetizioni usando sinonimi e connettori adeguati.'],
[11,'Describe cómo desarrollarías un párrafo sobre una experiencia.','Usa sviluppare un paragrafo con dettagli pertinenti.','Per sviluppare un paragrafo con dettagli pertinenti, presenterei l’idea principale e aggiungerei un esempio concreto.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1=root.GUARDI_CURRICULUM_BLOCKS.it.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1['47-48']={units:[unit47,unit48]};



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

const currentB1Block=root.GUARDI_CURRICULUM_BLOCKS.it.B1['47-48'];
ensureItalianB1LessonPractice(currentB1Block.units);


})(typeof window!=='undefined'?window:globalThis);
