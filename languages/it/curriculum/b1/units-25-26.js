(function(root){
'use strict';
const make=(n,title,desc,grammar,trap,rows,defs,writes)=>{
 const vocab=rows.map((x,i)=>({id:'it_b1_u'+n+'_v'+String(i+1).padStart(2,'0'),target:x[0],esp:x[1],ex:x[2],exEsp:x[3],verification:{status:'not_checked',sources:[]}}));
 const tr=i=>({vocabId:vocab[i].id,type:'translate_es_target',prompt:'Traduce al italiano: «'+vocab[i].esp+'».',answer:vocab[i].target,answerLanguage:'it',explanation:'Conserva el sentido y el registro.'});
 const mc=i=>({vocabId:vocab[i].id,type:'mc',prompt:'¿Qué significa «'+vocab[i].target+'»?',options:[vocab[i].esp,vocab[(i+1)%12].esp,vocab[(i+2)%12].esp],answer:0,explanation:'Relaciona la expresión con su contexto.'});
 const ord=i=>{const correctOrder=vocab[i].ex.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:vocab[i].id,type:'order',prompt:'Ordena las palabras para expresar «'+vocab[i].esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye una frase italiana natural.'};};
 const wr=(i,p,h,a)=>({vocabId:vocab[i].id,type:'write',prompt:p,hint:h,modelAnswer:a,explanation:'El modelo es una respuesta posible, no la única.'});
 const lessons=defs.map(d=>({title:d.t,objective:d.o,grammar:d.g,vocabIds:d.f.map(i=>vocab[i].id),reviewVocabIds:d.r.map(i=>vocab[i].id),exercises:[...d.f.map(tr),...d.r.map(tr),mc(d.f[0])]}));
 const exercises=[...[0,1,2,3].map(tr),...[4,5,6,7].map(mc),...[0,3,8,9].map(ord),...writes.map(x=>wr(...x))];
 return {unitNumber:n,id:'it_b1_u'+n,title,desc,grammar,trap,vocab,lessons,exercises};
};
const unit25=make(25,'Tradizioni e vita comunitaria','Descrivi tradizioni locali, racconta come cambiano nel tempo e spiega il ruolo delle associazioni e delle iniziative di quartiere.','La tradizione si trasmette di generazione in generazione; per descrivere usi si usano essere solito + infinito, si usa + infinito e secondo la tradizione. Per parlare di cambiamento: un tempo, mentre oggi, nel corso degli anni, continuare a, mantenere e tramandare. Per spiegare lo scopo: affinché + congiuntivo in registro curato; per + infinito in formulazioni più dirette.','Distingui una tradizione (trasmissione tra generazioni) da un’abitudine individuale. Un tempo e oggi richiedono un confronto chiaro; non presentare una consuetudine locale come universale. Essere solito non richiede la preposizione a davanti all’infinito: sono solito partecipare.',[
['una tradizione tramandata di generazione in generazione','una tradición transmitida de generación en generación','Questa ricetta è una tradizione tramandata di generazione in generazione.','Esta receta es una tradición transmitida de generación en generación.'],
['secondo la tradizione locale','según la tradición local','Secondo la tradizione locale, la festa comincia con una sfilata.','Según la tradición local, la fiesta comienza con un desfile.'],
['organizzare una festa di quartiere','organizar una fiesta de barrio','I residenti organizzano una festa di quartiere ogni primavera.','Los residentes organizan una fiesta de barrio cada primavera.'],
['partecipare a una raccolta di beneficenza','participar en una colecta benéfica','Molti volontari partecipano a una raccolta di beneficenza.','Muchos voluntarios participan en una colecta benéfica.'],
['un’associazione culturale senza scopo di lucro','una asociación cultural sin ánimo de lucro','L’associazione culturale senza scopo di lucro propone corsi e incontri.','La asociación cultural sin ánimo de lucro ofrece cursos y encuentros.'],
['tramandare usi e costumi','transmitir usos y costumbres','Le famiglie cercano di tramandare usi e costumi ai più giovani.','Las familias intentan transmitir usos y costumbres a los más jóvenes.'],
['un’occasione per incontrarsi e socializzare','una ocasión para reunirse y socializar','La festa è un’occasione per incontrarsi e socializzare.','La fiesta es una ocasión para reunirse y socializar.'],
['un tempo si celebrava in modo diverso','antes se celebraba de otra manera','Un tempo si celebrava in modo diverso, mentre oggi partecipano anche i nuovi residenti.','Antes se celebraba de otra manera, mientras que hoy también participan los nuevos residentes.'],
['la partecipazione della comunità è fondamentale','la participación de la comunidad es fundamental','La partecipazione della comunità è fondamentale per mantenere viva l’iniziativa.','La participación de la comunidad es fundamental para mantener viva la iniciativa.'],
['mantenere viva una tradizione','mantener viva una tradición','La scuola collabora con le famiglie per mantenere viva una tradizione locale.','La escuela colabora con las familias para mantener viva una tradición local.'],
['essere solito partecipare alle attività del quartiere','soler participar en las actividades del barrio','Sono solito partecipare alle attività del quartiere durante il fine settimana.','Suelo participar en las actividades del barrio durante el fin de semana.'],
['la tradizione si è adattata ai tempi moderni','la tradición se ha adaptado a los tiempos modernos','La tradizione si è adattata ai tempi moderni senza perdere il suo significato.','La tradición se ha adaptado a los tiempos modernos sin perder su significado.']
],[
{t:'Lección 1: Describir una tradición',o:'Explicar el origen comunitario y la transmisión de una costumbre.',g:'Tramandare y di generazione in generazione expresan continuidad entre generaciones; secondo la tradizione introduce una referencia cultural.',f:[0,1],r:[]},
{t:'Lección 2: Organizar actividades comunitarias',o:'Hablar de fiestas, voluntariado y asociaciones locales.',g:'Organizzare una festa y partecipare a una raccolta describen acciones colectivas; senza scopo di lucro caracteriza una asociación.',f:[2,3],r:[0]},
{t:'Lección 3: Explicar el papel de las asociaciones',o:'Describir iniciativas culturales y su función social.',g:'Associazione culturale identifica una organización; occasione per + infinito explica la oportunidad que ofrece una actividad.',f:[4,5],r:[2,3]},
{t:'Lección 4: Comparar pasado y presente',o:'Relatar cómo ha cambiado una celebración o costumbre.',g:'Un tempo... mentre oggi... contrasta épocas; la participación comunitaria puede ser sujeto de una valoración.',f:[6,7],r:[1,4]},
{t:'Lección 5: Mantener y adaptar las tradiciones',o:'Explicar cómo una comunidad conserva una costumbre y la adapta.',g:'Mantenere viva una tradizione expresa continuidad; essere solito + infinito describe una costumbre habitual; adattarsi ai tempi indica cambio.',f:[8,9,10,11],r:[5,6,7]}
],[
[7,'Compara cómo se celebraba antes una fiesta local y cómo se celebra hoy.','Usa un tempo..., mentre oggi...','Un tempo la festa si celebrava solo nel centro storico, mentre oggi coinvolge anche i quartieri vicini e le associazioni locali.'],
[9,'Explica qué puede hacer una escuela para mantener viva una tradición local.','Usa mantenere viva una tradizione y una acción concreta.','La scuola può collaborare con le famiglie e organizzare incontri per mantenere viva una tradizione locale e trasmetterla ai più giovani.'],
[11,'Describe una tradición que se ha adaptado a los tiempos modernos sin perder su significado.','Usa si è adattata ai tempi moderni.','La festa si è adattata ai tempi moderni: oggi si usano strumenti digitali per organizzare gli incontri, ma restano la musica e i piatti tradizionali.'],
[10,'Describe una actividad del barrio en la que sueles participar.','Usa sono solito partecipare y añade cuándo.','Sono solito partecipare alle attività del quartiere durante il fine settimana, perché sono un’occasione per incontrarsi e socializzare.']
]);
const unit26=make(26,'Salute quotidiana e benessere','Comunica necesidades cotidianas relacionadas con el bienestar, describe hábitos, solicita una cita y explica de forma clara una dificultad sin dar ni recibir diagnósticos.','Per parlare di abitudini si usano prendersi cura di, dedicare tempo a, cercare di + infinito e fare attività fisica. Per descrivere uno stato: sentirsi + aggettivo, avere mal di + nome, avere difficoltà a + infinito. Per chiedere un appuntamento: vorrei fissare/prenotare una visita; per spiegare una necessità: avrei bisogno di. Per riferire indicazioni ricevute: mi hanno consigliato di + infinito.','Avere mal di testa/stomaco usa mal di + nombre; sentirsi stanco/a concuerda con quien habla. Distingue una descripción subjetiva de un diagnóstico: el vocabulario de esta unidad sirve para comunicar y pedir información, no para recomendar tratamientos ni interpretar síntomas.',[
['prendersi cura del proprio benessere','cuidar del propio bienestar','Cerco di prendermi cura del mio benessere con abitudini regolari.','Intento cuidar de mi bienestar con hábitos regulares.'],
['seguire un’alimentazione equilibrata','seguir una alimentación equilibrada','È utile seguire un’alimentazione equilibrata e varia.','Es útil seguir una alimentación equilibrada y variada.'],
['dedicare del tempo all’attività fisica','dedicar tiempo a la actividad física','Durante la settimana dedico del tempo all’attività fisica.','Durante la semana dedico tiempo a la actividad física.'],
['avere difficoltà a dormire','tener dificultades para dormir','Negli ultimi giorni ho avuto difficoltà a dormire bene.','En los últimos días he tenido dificultades para dormir bien.'],
['sentirsi stanco dopo una giornata intensa','sentirse cansado después de un día intenso','Dopo una giornata intensa mi sento stanco e ho bisogno di riposare.','Después de un día intenso me siento cansado y necesito descansar.'],
['avere mal di testa da questa mattina','tener dolor de cabeza desde esta mañana','Ho mal di testa da questa mattina e vorrei chiedere un appuntamento.','Tengo dolor de cabeza desde esta mañana y quisiera pedir una cita.'],
['fissare un appuntamento dal medico','concertar una cita con el médico','Vorrei fissare un appuntamento dal medico per un controllo.','Quisiera concertar una cita con el médico para una revisión.'],
['descrivere i sintomi in modo preciso','describir los síntomas de manera precisa','Durante la visita è importante descrivere i sintomi in modo preciso.','Durante la consulta es importante describir los síntomas de manera precisa.'],
['avere bisogno di maggiori informazioni','necesitar más información','Avrei bisogno di maggiori informazioni sugli orari del servizio.','Necesitaría más información sobre los horarios del servicio.'],
['mi hanno consigliato di riposare','me han aconsejado descansar','Mi hanno consigliato di riposare e di chiedere chiarimenti se il problema continua.','Me han aconsejado descansar y pedir aclaraciones si el problema continúa.'],
['rispettare gli orari di riposo','respetar los horarios de descanso','Cerco di rispettare gli orari di riposo anche durante il fine settimana.','Intento respetar los horarios de descanso incluso durante el fin de semana.'],
['chiedere chiarimenti sulle indicazioni ricevute','pedir aclaraciones sobre las indicaciones recibidas','Se qualcosa non è chiaro, preferisco chiedere chiarimenti sulle indicazioni ricevute.','Si algo no está claro, prefiero pedir aclaraciones sobre las indicaciones recibidas.']
],[
{t:'Lección 1: Hablar de hábitos de bienestar',o:'Describir hábitos cotidianos y acciones generales de autocuidado.',g:'Prendersi cura di y seguire un’alimentazione equilibrata expresan hábitos; dedicare tempo a + nombre indica distribución del tiempo.',f:[0,1],r:[]},
{t:'Lección 2: Describir descanso y actividad',o:'Explicar rutinas de actividad física y dificultades de descanso.',g:'Avere difficoltà a + infinito expresa dificultad; dopo una giornata intensa sitúa el estado en el tiempo.',f:[2,3],r:[0]},
{t:'Lección 3: Expresar cómo se siente una persona',o:'Describir sensaciones y molestias comunes sin formular diagnósticos.',g:'Sentirsi + adjetivo concuerda con la persona; avere mal di + nombre describe una molestia de forma cotidiana.',f:[4,5],r:[1,2]},
{t:'Lección 4: Solicitar una cita y explicar una necesidad',o:'Pedir una cita y comunicar qué información necesita.',g:'Vorrei fissare un appuntamento atenúa la petición; avrei bisogno di expresa una necesidad con cortesía.',f:[6,7],r:[3,4]},
{t:'Lección 5: Comprender y aclarar indicaciones',o:'Referir recomendaciones recibidas y pedir aclaraciones cuando algo no se entiende.',g:'Mi hanno consigliato di + infinito refiere un consejo recibido; chiedere chiarimenti permite confirmar información sin interpretarla.',f:[8,9,10,11],r:[5,6,7]}
],[
[5,'Explica que tienes una molestia desde esta mañana y quieres pedir una cita.','Usa ho mal di testa da questa mattina y vorrei fissare un appuntamento.','Ho mal di testa da questa mattina e vorrei fissare un appuntamento per descrivere meglio la situazione.'],
[6,'Solicita una cita de manera cortés para un control.','Empieza con vorrei fissare un appuntamento.','Buongiorno, vorrei fissare un appuntamento dal medico per un controllo. Sarebbe possibile conoscere gli orari disponibili?'],
[11,'Explica qué haces cuando no entiendes unas indicaciones.','Usa chiedere chiarimenti sulle indicazioni ricevute.','Quando non capisco bene le indicazioni ricevute, preferisco chiedere chiarimenti per essere sicuro di aver compreso correttamente.'],
[10,'Explica qué haces para respetar tus horarios de descanso.','Usa cerco di rispettare gli orari di riposo.','Cerco di rispettare gli orari di riposo anche durante il fine settimana, perché il riposo fa parte della mia routine quotidiana.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1=root.GUARDI_CURRICULUM_BLOCKS.it.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1['25-26']={units:[unit25,unit26]};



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

const currentB1Block=root.GUARDI_CURRICULUM_BLOCKS.it.B1['25-26'];
ensureItalianB1LessonPractice(currentB1Block.units);


})(typeof window!=='undefined'?window:globalThis);
