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
const unit31=make(31,'Tecnologia nella vita quotidiana','Descrivi come utilizzi i dispositivi e i servizi digitali, spiega una procedura semplice e racconta come affronti un problema tecnico senza perdere informazioni importanti.','Per spiegare procedure: prima di + infinito, dopo aver + participio e una volta + participio. Per indicare scopo: per + infinito e in modo da + infinito. Per descrivere funzioni e possibilità: permette di, consente di e serve a. Per dare istruzioni chiare, usa l’imperativo di cortesia e connettivi di sequenza.','Distingui un aggiornamento di sistema da una copia di sicurezza. Prima di modificare le impostazioni, verifica quali dati sono salvati e quali autorizzazioni richiede un’applicazione. Se un problema persiste, descrivi i passaggi già tentati invece di ripeterli senza controllo.',[
['configurare le impostazioni di un dispositivo','configurar los ajustes de un dispositivo','Per usare il telefono in modo più comodo, puoi configurare le impostazioni di un dispositivo.','Para utilizar el teléfono con más comodidad, puedes configurar los ajustes de un dispositivo.'],
['installare un aggiornamento di sistema','instalar una actualización del sistema','È consigliabile installare un aggiornamento di sistema quando il dispositivo è collegato alla corrente.','Es aconsejable instalar una actualización del sistema cuando el dispositivo está conectado a la corriente.'],
['eseguire una copia di sicurezza dei dati','hacer una copia de seguridad de los datos','Prima di cambiare telefono, è meglio eseguire una copia di sicurezza dei dati.','Antes de cambiar de teléfono, es mejor hacer una copia de seguridad de los datos.'],
['recuperare un file eliminato per errore','recuperar un archivo eliminado por error','Ho recuperato un file eliminato per errore dalla cartella degli elementi recenti.','He recuperado un archivo eliminado por error de la carpeta de elementos recientes.'],
['liberare spazio nella memoria interna','liberar espacio en la memoria interna','Per liberare spazio nella memoria interna, ho trasferito le fotografie sul computer.','Para liberar espacio en la memoria interna, he transferido las fotografías al ordenador.'],
['individuare la causa di un malfunzionamento','identificar la causa de un fallo de funcionamiento','Il tecnico cerca di individuare la causa di un malfunzionamento prima di sostituire il componente.','El técnico intenta identificar la causa de un fallo antes de sustituir el componente.'],
['collegarsi a una rete senza fili protetta','conectarse a una red inalámbrica protegida','Quando lavoro fuori casa, preferisco collegarmi a una rete senza fili protetta.','Cuando trabajo fuera de casa, prefiero conectarme a una red inalámbrica protegida.'],
['sincronizzare i dati tra due dispositivi','sincronizar los datos entre dos dispositivos','L’applicazione permette di sincronizzare i dati tra due dispositivi.','La aplicación permite sincronizar los datos entre dos dispositivos.'],
['gestire le autorizzazioni di un’applicazione','gestionar los permisos de una aplicación','È importante gestire le autorizzazioni di un’applicazione e limitarle quando non servono.','Es importante gestionar los permisos de una aplicación y limitarlos cuando no hacen falta.'],
['attivare gli aggiornamenti automatici','activar las actualizaciones automáticas','Ho deciso di attivare gli aggiornamenti automatici per mantenere il programma aggiornato.','He decidido activar las actualizaciones automáticas para mantener el programa actualizado.'],
['rendere un documento accessibile','hacer que un documento sea accesible','Per rendere un documento accessibile, bisogna usare titoli chiari e descrivere le immagini.','Para hacer que un documento sea accesible, hay que utilizar títulos claros y describir las imágenes.'],
['seguire una procedura passo dopo passo','seguir un procedimiento paso a paso','Per risolvere il problema, segui una procedura passo dopo passo.','Para resolver el problema, sigue un procedimiento paso a paso.']
],[ 
{t:'Lección 1: Configuración y mantenimiento',o:'Explicar ajustes básicos y cuándo conviene instalar una actualización.',g:'Configurare le impostazioni y installare un aggiornamento; quando introduce el momento adecuado para una acción.',f:[0,1],r:[]},
{t:'Lección 2: Copias y recuperación de datos',o:'Describir cómo proteger los datos y recuperar un archivo eliminado.',g:'Prima di + infinitivo presenta una acción previa; eseguire una copia di sicurezza y recuperare un file describen operaciones distintas.',f:[2,3],r:[0,1]},
{t:'Lección 3: Espacio y diagnóstico',o:'Explicar cómo liberar memoria e identificar el origen de un fallo.',g:'Per + infinitivo expresa finalidad; cercare di + infinitivo introduce el objetivo de una comprobación.',f:[4,5],r:[2,3]},
{t:'Lección 4: Conexión y sincronización',o:'Describir una conexión protegida y la sincronización entre dispositivos.',g:'Permettere di y preferire di + infinitivo expresan posibilidad y preferencia; tra indica relación entre dispositivos.',f:[6,7],r:[4,5]},
{t:'Lección 5: Permisos, accesibilidad y procedimientos',o:'Explicar permisos, actualizaciones, accesibilidad y una secuencia de pasos.',g:'È importante + infinitivo expresa recomendación; per rendere y passo dopo passo organizan finalidad y secuencia.',f:[8,9,10,11],r:[6,7]}
],[
[8,'Explica por qué conviene revisar los permisos de una aplicación.','Usa gestire le autorizzazioni di un’applicazione y una razón.','È importante gestire le autorizzazioni di un’applicazione, perché alcuni servizi non hanno bisogno di accedere a tutti i dati.'],
[9,'Describe cómo mantener actualizado un programa.','Usa attivare gli aggiornamenti automatici.','Ho deciso di attivare gli aggiornamenti automatici, in modo da ricevere le correzioni senza dover controllare ogni volta.'],
[10,'Propón dos cambios para que un documento sea más accesible.','Usa rendere un documento accessibile.','Per rendere un documento accessibile, conviene organizzare il testo con titoli chiari e aggiungere descrizioni alle immagini.'],
[11,'Explica cómo ayudarías a otra persona a resolver un problema técnico.','Usa seguire una procedura passo dopo passo.','Prima di tutto cercherei di individuare la causa del problema; poi seguirei una procedura passo dopo passo e verificherei il risultato.']
]);
const unit32=make(32,'Città, mobilità e servizi','Descrivi gli spostamenti in città, confronta le alternative di trasporto, segnala un disservizio e proponi cambiamenti per rendere la mobilità più efficiente e accessibile.','Per confrontare soluzioni: rispetto a, mentre, invece e a differenza di. Per formulare proposte: si potrebbe + infinito, sarebbe utile + infinito e bisognerebbe + infinito. Per descrivere conseguenze: di conseguenza, per questo motivo e così. Per indicare ostacoli e alternative: a causa di, nonostante e in alternativa.','Distingui un ritardo da una cancellazione e un collegamento diretto da uno con cambio. Quando segnali un disservizio, indica il luogo, l’orario e la conseguenza concreta; quando proponi una soluzione, spiega a chi sarebbe utile.',[
['consultare gli orari dei mezzi pubblici','consultar los horarios del transporte público','Prima di uscire, consulto gli orari dei mezzi pubblici per scegliere il collegamento più comodo.','Antes de salir, consulto los horarios del transporte público para elegir la conexión más cómoda.'],
['cambiare linea alla stazione','cambiar de línea en la estación','Per arrivare in centro devo cambiare linea alla stazione principale.','Para llegar al centro tengo que cambiar de línea en la estación principal.'],
['raggiungere il centro con i mezzi pubblici','llegar al centro en transporte público','Nei giorni feriali preferisco raggiungere il centro con i mezzi pubblici.','Los días laborables prefiero llegar al centro en transporte público.'],
['evitare le ore di punta','evitar las horas punta','Se possibile, cerco di evitare le ore di punta per ridurre il tempo del viaggio.','Si es posible, intento evitar las horas punta para reducir el tiempo del viaje.'],
['segnalare un disservizio alla società di trasporto','comunicar una incidencia a la empresa de transporte','I passeggeri possono segnalare un disservizio alla società di trasporto.','Los pasajeros pueden comunicar una incidencia a la empresa de transporte.'],
['deviare il traffico a causa dei lavori stradali','desviar el tráfico debido a las obras','Il comune ha deciso di deviare il traffico a causa dei lavori stradali.','El ayuntamiento ha decidido desviar el tráfico debido a las obras.'],
['una corsia riservata agli autobus','un carril reservado para los autobuses','Una corsia riservata agli autobus può rendere il servizio più regolare.','Un carril reservado para los autobuses puede hacer que el servicio sea más regular.'],
['una pista ciclabile protetta','un carril bici protegido','Una pista ciclabile protetta incoraggia più persone a usare la bicicletta.','Un carril bici protegido anima a más personas a utilizar la bicicleta.'],
['un collegamento poco frequente','una conexión poco frecuente','La sera c’è un collegamento poco frequente tra il quartiere e la stazione.','Por la noche hay una conexión poco frecuente entre el barrio y la estación.'],
['ridurre i tempi di percorrenza','reducir los tiempos de desplazamiento','Un servizio più frequente potrebbe ridurre i tempi di percorrenza.','Un servicio más frecuente podría reducir los tiempos de desplazamiento.'],
['migliorare l’accessibilità delle fermate','mejorar la accesibilidad de las paradas','Sarebbe utile migliorare l’accessibilità delle fermate per tutti i passeggeri.','Sería útil mejorar la accesibilidad de las paradas para todos los pasajeros.'],
['proporre un percorso alternativo','proponer una ruta alternativa','In caso di interruzione, l’azienda dovrebbe proporre un percorso alternativo.','En caso de interrupción, la empresa debería proponer una ruta alternativa.']
],[
{t:'Lección 1: Planificar los desplazamientos',o:'Consultar horarios, organizar transbordos y elegir cómo llegar al centro.',g:'Prima di + infinitivo expresa planificación previa; cambiare linea indica un transbordo.',f:[0,1],r:[]},
{t:'Lección 2: Comparar alternativas',o:'Comparar transporte público y horarios para evitar desplazamientos lentos.',g:'Preferire + infinitivo (sin preposición) y cercare di + infinitivo expresan preferencias y esfuerzos; per + infinitivo expresa finalidad.',f:[2,3],r:[0,1]},
{t:'Lección 3: Comunicar incidencias',o:'Describir un problema de transporte y explicar sus efectos.',g:'Potere + infinitivo expresa posibilidad; a causa di introduce la razón de una desviación.',f:[4,5],r:[2,3]},
{t:'Lección 4: Proponer mejoras urbanas',o:'Explicar cómo carriles reservados y vías ciclistas pueden mejorar la movilidad.',g:'Si potrebbe y potrebbe + infinitivo permiten formular propuestas y consecuencias posibles.',f:[6,7],r:[4,5]},
{t:'Lección 5: Accesibilidad y soluciones',o:'Valorar la frecuencia del servicio y proponer alternativas accesibles.',g:'Sarebbe utile y dovrebbe + infinitivo expresan propuestas; in caso di introduce una situación que requiere una alternativa.',f:[8,9,10,11],r:[6,7]}
],[
[8,'Explica por qué una conexión poco frecuente puede ser un problema.','Usa un collegamento poco frequente y una consecuencia.','Un collegamento poco frequente può creare difficoltà a chi lavora fino a tardi e non ha altre alternative.'],
[9,'Propón una medida para que los trayectos sean más rápidos.','Usa ridurre i tempi di percorrenza.','Si potrebbe aumentare la frequenza degli autobus per ridurre i tempi di percorrenza, soprattutto nelle ore di punta.'],
[10,'Explica cómo mejorar la accesibilidad del transporte público.','Usa migliorare l’accessibilità delle fermate.','Sarebbe utile migliorare l’accessibilità delle fermate con rampe, indicazioni chiare e spazi sufficienti per salire e scendere.'],
[11,'Propón una solución cuando una línea queda interrumpida.','Usa proporre un percorso alternativo.','In caso di interruzione, l’azienda dovrebbe proporre un percorso alternativo e informare i passeggeri in anticipo.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1=root.GUARDI_CURRICULUM_BLOCKS.it.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1['31-32']={units:[unit31,unit32]};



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

const currentB1Block=root.GUARDI_CURRICULUM_BLOCKS.it.B1['31-32'];
ensureItalianB1LessonPractice(currentB1Block.units);


})(typeof window!=='undefined'?window:globalThis);
