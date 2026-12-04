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
const unit33=make(33,'Comunità e volontariato','Descrivi iniziative locali, spiega come collaborano cittadini e associazioni, presenta gli obiettivi di un progetto e valuta i risultati delle attività collettive.','Per descrivere scopi: affinché + congiuntivo e allo scopo di + infinito. Per proporre iniziative: sarebbe utile, si potrebbe e sarebbe opportuno + infinito. Per parlare di partecipazione: aderire a, contribuire a e mettere a disposizione. Per valutare risultati: grazie a, nonostante e di conseguenza.','Distingui l’obiettivo dichiarato di un progetto dai risultati effettivamente osservati. Quando descrivi il volontariato, indica attività, destinatari e responsabilità senza presumere che tutti abbiano lo stesso tempo o le stesse risorse.',[
['aderire a un’iniziativa locale','sumarse a una iniciativa local','Molti residenti hanno deciso di aderire a un’iniziativa locale.','Muchos residentes han decidido sumarse a una iniciativa local.'],
['mettere a disposizione le proprie competenze','poner a disposición las propias competencias','I volontari possono mettere a disposizione le proprie competenze per sostenere il progetto.','Los voluntarios pueden poner a disposición sus propias competencias para apoyar el proyecto.'],
['coordinare i turni dei volontari','coordinar los turnos de los voluntarios','Una responsabile si occupa di coordinare i turni dei volontari.','Una responsable se encarga de coordinar los turnos de los voluntarios.'],
['raccogliere fondi per un progetto','recaudar fondos para un proyecto','L’associazione organizza un evento per raccogliere fondi per un progetto.','La asociación organiza un evento para recaudar fondos para un proyecto.'],
['coinvolgere i residenti nelle decisioni','involucrar a los residentes en las decisiones','Il comune vuole coinvolgere i residenti nelle decisioni che riguardano il quartiere.','El ayuntamiento quiere involucrar a los residentes en las decisiones que afectan al barrio.'],
['offrire un servizio di supporto','ofrecer un servicio de apoyo','Il centro offre un servizio di supporto alle famiglie in difficoltà.','El centro ofrece un servicio de apoyo a las familias en dificultades.'],
['organizzare una giornata di volontariato','organizar una jornada de voluntariado','Il gruppo ha organizzato una giornata di volontariato per pulire il parco.','El grupo ha organizado una jornada de voluntariado para limpiar el parque.'],
['collaborare con un’associazione del quartiere','colaborar con una asociación del barrio','La scuola ha scelto di collaborare con un’associazione del quartiere.','La escuela ha elegido colaborar con una asociación del barrio.'],
['definire gli obiettivi di un progetto','definir los objetivos de un proyecto','Prima di iniziare, è necessario definire gli obiettivi di un progetto.','Antes de empezar, es necesario definir los objetivos de un proyecto.'],
['valutare i risultati dell’iniziativa','evaluar los resultados de la iniciativa','Dopo sei mesi, il gruppo si riunirà per valutare i risultati dell’iniziativa.','Después de seis meses, el grupo se reunirá para evaluar los resultados de la iniciativa.'],
['garantire la continuità delle attività','garantizar la continuidad de las actividades','Per garantire la continuità delle attività, servono risorse e una buona organizzazione.','Para garantizar la continuidad de las actividades, hacen falta recursos y una buena organización.'],
['partecipare a un’assemblea pubblica','participar en una asamblea pública','I cittadini possono partecipare a un’assemblea pubblica e presentare le proprie proposte.','Los ciudadanos pueden participar en una asamblea pública y presentar sus propuestas.']
],[
{t:'Lección 1: Participar en iniciativas locales',o:'Explicar cómo se incorpora una persona a una iniciativa comunitaria.',g:'Aderire a + nombre indica incorporación; mettere a disposizione expresa una contribución personal.',f:[0,1],r:[]},
{t:'Lección 2: Organizar la colaboración',o:'Describir la distribución de tareas y la financiación de un proyecto.',g:'Occuparsi di + infinitivo expresa responsabilidad; per + infinitivo introduce la finalidad.',f:[2,3],r:[0,1]},
{t:'Lección 3: Involucrar a la comunidad',o:'Explicar cómo se consulta a residentes y se ofrecen servicios de apoyo.',g:'Volere + infinitivo expresa intención; offrire un servizio indica una prestación dirigida a un grupo.',f:[4,5],r:[2,3]},
{t:'Lección 4: Coordinar actividades',o:'Describir una actividad compartida y la colaboración entre entidades.',g:'Organizzare una giornata y collaborare con describen acciones coordinadas; per + infinitivo indica propósito.',f:[6,7],r:[4,5]},
{t:'Lección 5: Definir y evaluar resultados',o:'Presentar objetivos, valorar resultados y explicar cómo sostener una iniciativa.',g:'È necessario + infinitivo expresa necesidad; per garantire y allo scopo di introducen finalidad.',f:[8,9,10,11],r:[6,7]}
],[
[8,'Explica por qué conviene definir los objetivos antes de iniciar un proyecto.','Usa definire gli obiettivi di un progetto y una razón.','È necessario definire gli obiettivi di un progetto prima di iniziare, affinché tutti conoscano le priorità e le responsabilità.'],
[9,'Describe cómo evaluarías una iniciativa comunitaria.','Usa valutare i risultati dell’iniziativa.','Dopo alcuni mesi, sarebbe utile valutare i risultati dell’iniziativa e confrontarli con gli obiettivi iniziali.'],
[10,'Propón una medida para mantener una actividad en el tiempo.','Usa garantire la continuità delle attività.','Per garantire la continuità delle attività, si potrebbe creare un calendario condiviso e cercare nuove risorse.'],
[11,'Explica cómo los ciudadanos pueden contribuir a las decisiones locales.','Usa partecipare a un’assemblea pubblica.','I cittadini possono partecipare a un’assemblea pubblica, presentare proposte e spiegare quali cambiamenti sarebbero più utili.']
]);
const unit34=make(34,'Consumo e pubblicità','Analizza messaggi pubblicitari, confronta il valore di prodotti e servizi, riconosce condizioni poco visibili e giustifica scelte di consumo consapevoli.','Per confrontare: tanto... quanto, più... di, meno... di e rispetto a. Per esprimere cautela: potrebbe sembrare, non è detto che + congiuntivo. Per indicare concessione: sebbene + congiuntivo e nonostante + nome. Per motivare una scelta: in base a, tenere conto di e a lungo termine.','Distingui le caratteristiche verificabili di un prodotto dalle promesse pubblicitarie. Controlla le condizioni, i costi aggiuntivi e la garanzia prima di confrontare i prezzi; uno slogan non sostituisce le informazioni contrattuali.',[
['distinguere un messaggio pubblicitario da un’informazione neutrale','distinguir un mensaje publicitario de una información neutral','È importante distinguere un messaggio pubblicitario da un’informazione neutrale.','Es importante distinguir un mensaje publicitario de una información neutral.'],
['mettere in evidenza i vantaggi di un prodotto','destacar las ventajas de un producto','La pubblicità tende a mettere in evidenza i vantaggi di un prodotto.','La publicidad tiende a destacar las ventajas de un producto.'],
['omettere alcune condizioni di vendita','omitir algunas condiciones de venta','Un annuncio può omettere alcune condizioni di vendita.','Un anuncio puede omitir algunas condiciones de venta.'],
['confrontare il rapporto qualità-prezzo','comparar la relación calidad-precio','Prima di scegliere, conviene confrontare il rapporto qualità-prezzo.','Antes de elegir, conviene comparar la relación calidad-precio.'],
['verificare le condizioni della garanzia','comprobar las condiciones de la garantía','È meglio verificare le condizioni della garanzia prima di acquistare un dispositivo.','Es mejor comprobar las condiciones de la garantía antes de comprar un dispositivo.'],
['chiedere il rimborso in caso di difetto','solicitar el reembolso en caso de defecto','Il cliente può chiedere il rimborso in caso di difetto secondo le condizioni previste.','El cliente puede solicitar el reembolso en caso de defecto según las condiciones previstas.'],
['restituire un articolo entro i termini previsti','devolver un artículo dentro del plazo establecido','Per restituire un articolo entro i termini previsti, bisogna conservare la ricevuta.','Para devolver un artículo dentro del plazo establecido, hay que conservar el recibo.'],
['valutare l’impatto ambientale di un acquisto','evaluar el impacto ambiental de una compra','Alcuni consumatori cercano di valutare l’impatto ambientale di un acquisto.','Algunos consumidores intentan evaluar el impacto ambiental de una compra.'],
['riconoscere una strategia di marketing','reconocer una estrategia de marketing','Con un po’ di esperienza si può riconoscere una strategia di marketing.','Con algo de experiencia se puede reconocer una estrategia de marketing.'],
['lasciarsi influenzare da uno slogan','dejarse influir por un eslogan','Non bisogna lasciarsi influenzare da uno slogan senza controllare i dettagli.','No hay que dejarse influir por un eslogan sin comprobar los detalles.'],
['leggere le condizioni scritte in piccolo','leer las condiciones escritas en letra pequeña','Prima di firmare, è opportuno leggere le condizioni scritte in piccolo.','Antes de firmar, es conveniente leer las condiciones escritas en letra pequeña.'],
['scegliere in base a esigenze concrete','elegir en función de necesidades concretas','È preferibile scegliere in base a esigenze concrete e non soltanto al prezzo.','Es preferible elegir en función de necesidades concretas y no solo del precio.']
],[
{t:'Lección 1: Comprender los mensajes publicitarios',o:'Distinguir publicidad de información neutral y reconocer cómo se presentan los productos.',g:'Distinguere A da B permite establecer una diferencia; tendere a + infinitivo describe una práctica habitual.',f:[0,1],r:[]},
{t:'Lección 2: Detectar información incompleta',o:'Identificar condiciones de venta que no aparecen de forma destacada.',g:'Potere + infinitivo expresa posibilidad; omettere alcune condizioni describe información que falta.',f:[2,3],r:[0,1]},
{t:'Lección 3: Comparar garantías y soluciones',o:'Comparar el valor de un producto y consultar las condiciones de garantía.',g:'Prima di + infinitivo expresa una comprobación previa; in caso di introduce una circunstancia.',f:[4,5],r:[2,3]},
{t:'Lección 4: Devoluciones y consumo responsable',o:'Describir cómo realizar una devolución y valorar el impacto de una compra.',g:'Entro i termini previsti expresa un límite temporal; cercare di + infinitivo introduce una evaluación.',f:[6,7],r:[4,5]},
{t:'Lección 5: Evaluar estrategias y decidir',o:'Reconocer técnicas de marketing y justificar una elección basada en necesidades.',g:'Non bisogna + infinitivo expresa una recomendación; prima di firmare y in base a organizan cautela y criterio.',f:[8,9,10,11],r:[6,7]}
],[
[8,'Explica cómo reconocer una estrategia publicitaria.','Usa riconoscere una strategia di marketing.','Per riconoscere una strategia di marketing, bisogna osservare quali informazioni vengono messe in evidenza e quali restano meno visibili.'],
[9,'Describe por qué no conviene decidir solo por un eslogan.','Usa lasciarsi influenzare da uno slogan.','Non bisogna lasciarsi influenzare da uno slogan, perché potrebbe mettere in evidenza un vantaggio senza spiegare tutte le condizioni.'],
[10,'Explica qué revisar antes de aceptar una oferta.','Usa leggere le condizioni scritte in piccolo.','Prima di accettare un’offerta, è opportuno leggere le condizioni scritte in piccolo e verificare eventuali costi aggiuntivi.'],
[11,'Justifica una compra responsable.','Usa scegliere in base a esigenze concrete.','Preferisco scegliere in base a esigenze concrete e valutare l’impatto ambientale di un acquisto, anche se il prezzo iniziale è leggermente più alto.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1=root.GUARDI_CURRICULUM_BLOCKS.it.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1['33-34']={units:[unit33,unit34]};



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

const currentB1Block=root.GUARDI_CURRICULUM_BLOCKS.it.B1['33-34'];
ensureItalianB1LessonPractice(currentB1Block.units);


})(typeof window!=='undefined'?window:globalThis);
