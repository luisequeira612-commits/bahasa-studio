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
const unit49=make(49,'Presentare e discutere una proposta','Presenta una proposta in modo comprensibile, sostiene un punto di vista con ragioni ed esempi, risponde a obiezioni e contribuisce a una conclusione condivisa.','Per presentare una tesi: secondo me, ritengo che + congiuntivo e il punto principale è che. Per argomentare: innanzitutto, inoltre, per esempio, tuttavia e di conseguenza. Per rispondere: capisco l’obiezione, tuttavia; da un lato... dall’altro; sono d’accordo in parte. Per concludere: in definitiva e alla luce di quanto detto.','Non limitarti a ripetere la proposta: presenta ragioni, esempi e possibili limiti. Una controargomentazione non è un attacco personale; rispondi al contenuto e distingui i punti condivisi da quelli su cui resta un disaccordo.',[
['presentare una proposta in modo convincente','presentar una propuesta de manera convincente','Durante l’incontro vorrei presentare una proposta in modo convincente.','Durante el encuentro quisiera presentar una propuesta de manera convincente.'],
['sostenere un punto di vista con argomenti','defender un punto de vista con argumentos','Per sostenere un punto di vista con argomenti, servono esempi pertinenti.','Para defender un punto de vista con argumentos, hacen falta ejemplos pertinentes.'],
['anticipare un’obiezione possibile','anticipar una posible objeción','Prima della riunione, è utile anticipare un’obiezione possibile.','Antes de la reunión, es útil anticipar una posible objeción.'],
['rispondere a una controargomentazione','responder a una contraargumentación','Bisogna rispondere a una controargomentazione senza interrompere l’interlocutore.','Hay que responder a una contraargumentación sin interrumpir al interlocutor.'],
['confrontare due soluzioni alternative','comparar dos soluciones alternativas','Possiamo confrontare due soluzioni alternative prima di scegliere.','Podemos comparar dos soluciones alternativas antes de elegir.'],
['portare un esempio a sostegno di un’idea','aportar un ejemplo en apoyo de una idea','Vorrei portare un esempio a sostegno di un’idea.','Quisiera aportar un ejemplo en apoyo de una idea.'],
['chiedere il parere degli interlocutori','pedir la opinión de los interlocutores','Alla fine della presentazione, chiederò il parere degli interlocutori.','Al final de la presentación, pediré la opinión de los interlocutores.'],
['intervenire al momento opportuno','intervenir en el momento oportuno','È importante intervenire al momento opportuno senza monopolizzare la discussione.','Es importante intervenir en el momento oportuno sin monopolizar la discusión.'],
['riprendere il filo del discorso','retomar el hilo del discurso','Dopo una domanda, il relatore è riuscito a riprendere il filo del discorso.','Después de una pregunta, el ponente consiguió retomar el hilo del discurso.'],
['chiarire un punto controverso','aclarar un punto controvertido','Prima di votare, è necessario chiarire un punto controverso.','Antes de votar, es necesario aclarar un punto controvertido.'],
['riassumere le posizioni emerse','resumir las posturas que han surgido','Il moderatore deve riassumere le posizioni emerse durante il dibattito.','El moderador debe resumir las posturas que han surgido durante el debate.'],
['formulare una conclusione condivisa','formular una conclusión compartida','Il gruppo ha provato a formulare una conclusione condivisa.','El grupo intentó formular una conclusión compartida.']
],[
{t:'Lección 1: Presentar una propuesta',o:'Introducir una propuesta y explicar qué se pretende conseguir.',g:'Vorrei + infinitivo atenúa una intención; in modo convincente describe la manera de presentar una idea.',f:[0,1],r:[]},
{t:'Lección 2: Preparar objeciones',o:'Anticipar dudas y responder a una crítica sobre la propuesta.',g:'Prima di + infinitivo organiza la preparación; senza + infinitivo indica una forma de responder que se evita.',f:[2,3],r:[0,1]},
{t:'Lección 3: Comparar y justificar alternativas',o:'Comparar opciones y apoyar una idea con un ejemplo.',g:'Possiamo + infinitivo propone una acción conjunta; a sostegno di introduce una razón o evidencia.',f:[4,5],r:[2,3]},
{t:'Lección 4: Participar en el debate',o:'Invitar a otras personas a opinar e intervenir sin interrumpir.',g:'Chiedere il parere di introduce una petición; senza + infinitivo expresa una condición que se evita.',f:[6,7],r:[4,5]},
{t:'Lección 5: Mantener el hilo y concluir',o:'Retomar el argumento, aclarar puntos difíciles y resumir las posturas.',g:'Riuscire a + infinitivo expresa capacidad; è necessario + infinitivo introduce una necesidad.',f:[8,9,10,11],r:[6,7]}
],[
[8,'Explica cómo retomarías una presentación después de una pregunta inesperada.','Usa riprendere il filo del discorso.','Dopo aver risposto alla domanda, cercherei di riprendere il filo del discorso e di tornare al punto principale.'],
[9,'Describe cómo aclararías un desacuerdo antes de tomar una decisión.','Usa chiarire un punto controverso.','Prima di prendere una decisione, è necessario chiarire un punto controverso e ascoltare le ragioni di tutte le persone coinvolte.'],
[10,'Resume dos posturas diferentes en un debate.','Usa riassumere le posizioni emerse.','Il moderatore dovrebbe riassumere le posizioni emerse, distinguendo i punti condivisi dalle differenze ancora aperte.'],
[11,'Propón una forma de cerrar un debate de manera constructiva.','Usa formulare una conclusione condivisa.','Dopo aver ascoltato tutte le opinioni, il gruppo potrebbe formulare una conclusione condivisa che tenga conto delle diverse esigenze.']
]);
const unit50=make(50,'Progetto integrato e ripasso B1','Integra strategie linguistiche e comunicative del livello B1 in compiti che richiedono comprendere informazioni, raccontare esperienze, motivare scelte, interagire e adattare il registro.','Integra i contenuti del livello: tempi passati per raccontare, connettori per organizzare, congiuntivo per opinioni e dubbi, condizionale per richieste e proposte, relative e temporali per collegare informazioni. Pianifica, produci, controlla e riformula il messaggio in base allo scopo e all’interlocutore.','Questa unità è un ripasso integrato, non una certificazione B1. Le attività combinano abilità e strutture già studiate; la valutazione MCER richiede prove rappresentative, criteri espliciti e revisione indipendente.',[
['pianificare un compito comunicativo','planificar una tarea comunicativa','Prima di iniziare, bisogna pianificare un compito comunicativo.','Antes de empezar, hay que planificar una tarea comunicativa.'],
['selezionare le informazioni pertinenti','seleccionar la información pertinente','Per rispondere alla richiesta, è necessario selezionare le informazioni pertinenti.','Para responder a la solicitud, es necesario seleccionar la información pertinente.'],
['combinare dati provenienti da fonti diverse','combinar datos procedentes de distintas fuentes','Il rapporto deve combinare dati provenienti da fonti diverse.','El informe debe combinar datos procedentes de distintas fuentes.'],
['sintetizzare un testo informativo','sintetizar un texto informativo','Dopo la lettura, bisogna sintetizzare un testo informativo.','Después de la lectura, hay que sintetizar un texto informativo.'],
['raccontare un’esperienza in modo coerente','contar una experiencia de manera coherente','Per il progetto finale, dovrai raccontare un’esperienza in modo coerente.','Para el proyecto final, tendrás que contar una experiencia de manera coherente.'],
['formulare una richiesta formale','formular una solicitud formal','Il compito richiede di formulare una richiesta formale.','La tarea requiere formular una solicitud formal.'],
['sostenere una scelta con motivazioni','justificar una decisión con razones','Durante il colloquio dovrai sostenere una scelta con motivazioni.','Durante la entrevista tendrás que justificar una decisión con razones.'],
['rispondere a una domanda imprevista','responder a una pregunta inesperada','Anche se è difficile, bisogna rispondere a una domanda imprevista.','Aunque sea difícil, hay que responder a una pregunta inesperada.'],
['riformulare un concetto con parole proprie','reformular un concepto con palabras propias','Per dimostrare di aver capito, prova a riformulare un concetto con parole proprie.','Para demostrar que has entendido, intenta reformular un concepto con palabras propias.'],
['adattare il registro all’interlocutore','adaptar el registro al interlocutor','È importante adattare il registro all’interlocutore e alla situazione.','Es importante adaptar el registro al interlocutor y a la situación.'],
['verificare la coerenza di un messaggio','comprobar la coherencia de un mensaje','Prima di inviare il testo, è utile verificare la coerenza di un messaggio.','Antes de enviar el texto, es útil comprobar la coherencia de un mensaje.'],
['completare un’attività integrata','completar una actividad integrada','Il progetto finale permette di completare un’attività integrata.','El proyecto final permite completar una actividad integrada.']
],[
{t:'Lección 1: Planificar y seleccionar información',o:'Organizar un encargo y elegir qué información es relevante.',g:'Prima di + infinitivo sitúa la planificación; è necessario + infinitivo expresa un requisito.',f:[0,1],r:[]},
{t:'Lección 2: Combinar y sintetizar fuentes',o:'Unir información procedente de más de una fuente y resumirla.',g:'Provenire da introduce el origen; dopo + nombre sitúa la síntesis tras la lectura.',f:[2,3],r:[0,1]},
{t:'Lección 3: Narrar y solicitar',o:'Relatar una experiencia y formular una petición con registro adecuado.',g:'Dovrai + infinitivo expresa una tarea futura; richiedere di + infinitivo presenta el requisito.',f:[4,5],r:[2,3]},
{t:'Lección 4: Argumentar e interactuar',o:'Justificar una elección y responder a preguntas no previstas.',g:'Bisogna + infinitivo expresa necesidad; anche se introduce concesión.',f:[6,7],r:[4,5]},
{t:'Lección 5: Reformular y revisar',o:'Explicar ideas con palabras propias, adaptar el registro y revisar el mensaje final.',g:'Provare a + infinitivo expresa una estrategia; prima di inviare organiza la revisión final.',f:[8,9,10,11],r:[6,7]}
],[
[8,'Explica cómo demostrarías que has comprendido una idea compleja.','Usa riformulare un concetto con parole proprie.','Per dimostrare di aver capito, cercherei di riformulare un concetto con parole proprie e di aggiungere un esempio.'],
[9,'Describe cómo adaptarías un mensaje para dos interlocutores diferentes.','Usa adattare il registro all’interlocutore.','Adatterei il registro all’interlocutore: userei un tono più formale in una richiesta di lavoro e uno più diretto con un amico.'],
[10,'Explica qué comprobarías antes de enviar un informe.','Usa verificare la coerenza di un messaggio.','Prima di inviare un rapporto, verificherei la coerenza di un messaggio, i collegamenti tra i paragrafi e la correttezza delle informazioni.'],
[11,'Describe qué demuestra un proyecto integrado de lengua.','Usa completare un’attività integrata.','Completare un’attività integrata permette di combinare comprensione, produzione e interazione in una situazione concreta.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1=root.GUARDI_CURRICULUM_BLOCKS.it.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1['49-50']={units:[unit49,unit50]};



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

const currentB1Block=root.GUARDI_CURRICULUM_BLOCKS.it.B1['49-50'];
ensureItalianB1LessonPractice(currentB1Block.units);


})(typeof window!=='undefined'?window:globalThis);
