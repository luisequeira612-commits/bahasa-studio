(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});
const makeUnit=(number,title,desc,grammar,trap,items,lessonDefs,writes)=>{
 const vocab=items.map((x,i)=>v('it_b1_u'+number+'_v'+String(i+1).padStart(2,'0'),...x));
 const tr=(w,prompt)=>({vocabId:w.id,type:'translate_es_target',prompt,answer:w.target,answerLanguage:'it',explanation:'Traduce al italiano y conserva el registro y la relación gramatical de la expresión.'});
 const mc=(i,a,b)=>({vocabId:vocab[i].id,type:'mc',prompt:'¿Qué comunica «'+vocab[i].target+'» en esta situación?',options:[vocab[i].esp,a,b],answer:0,explanation:'Relaciona la expresión con su función en el contexto profesional.'});
 const order=i=>{const w=vocab[i],correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:w.id,type:'order',prompt:'Ordena las palabras para expresar «'+w.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye una frase italiana natural y respeta el orden de sus complementos.'};};
 const write=(i,prompt,hint,modelAnswer)=>({vocabId:vocab[i].id,type:'write',prompt,hint,modelAnswer,explanation:'Producción guiada; el modelo es una respuesta posible, no la única.'});
 const lessons=lessonDefs.map(d=>lesson(d.title,d.objective,d.grammar,d.fresh.map(i=>vocab[i].id),d.review.map(i=>vocab[i].id),[
  ...d.fresh.map(i=>tr(vocab[i],'Practica «'+vocab[i].esp+'» en una situación laboral.')),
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
const unit17=makeUnit(17,'Esperienze e responsabilità professionali','Descrive mansioni, responsabilità e collaborazioni; racconta esperienze lavorative passate e risultati raggiunti.','Per descrivere responsabilità abituali si usa spesso il presente: mi occupo di, sono responsabile di, collaboro con. Per raccontare esperienze concluse si usa il passato prossimo: mi è stato affidato un incarico, ho coordinato un’attività, ho contribuito al risultato. I verbi pronominali come occuparsi mantengono il pronome e reggono di: mi occupo di un progetto / mi occupo di organizzare il lavoro.','Non confondere mi occupo di con *occupo di: il verbo è pronominale e richiede il pronome. Distingui inoltre responsabilità attuale (mi occupo di) da esperienza conclusa (mi sono occupato di).',[
['mi occupo della gestione dei clienti','mi encargo de la gestión de los clientes','Nel mio lavoro mi occupo della gestione dei clienti e rispondo alle loro richieste.','En mi trabajo me encargo de la gestión de los clientes y respondo a sus solicitudes.'],
['sono responsabile del progetto','soy responsable del proyecto','Da gennaio sono responsabile del progetto di formazione del personale.','Desde enero soy responsable del proyecto de formación del personal.'],
['svolgo diverse mansioni','realizo diversas tareas','Durante la giornata svolgo diverse mansioni amministrative e organizzative.','Durante el día realizo diversas tareas administrativas y organizativas.'],
['collaboro con un piccolo gruppo','colaboro con un pequeño equipo','Collaboro con un piccolo gruppo per preparare le attività settimanali.','Colaboro con un pequeño equipo para preparar las actividades semanales.'],
['mi è stato affidato un incarico','me asignaron una tarea','Lo scorso mese mi è stato affidato un incarico importante per il nuovo progetto.','El mes pasado me asignaron una tarea importante para el nuevo proyecto.'],
['gestire le richieste dei clienti','gestionar las solicitudes de los clientes','Una parte del mio lavoro consiste nel gestire le richieste dei clienti.','Una parte de mi trabajo consiste en gestionar las solicitudes de los clientes.'],
['rispettare una scadenza','cumplir un plazo','Per completare il progetto dobbiamo rispettare una scadenza precisa.','Para completar el proyecto tenemos que cumplir un plazo preciso.'],
['lavorare a stretto contatto con il responsabile','trabajar en estrecha colaboración con el responsable','Lavoro a stretto contatto con il responsabile del reparto.','Trabajo en estrecha colaboración con el responsable del departamento.'],
['fare esperienza nel settore','adquirir experiencia en el sector','Vorrei fare esperienza nel settore della comunicazione digitale.','Quisiera adquirir experiencia en el sector de la comunicación digital.'],
['ho avuto modo di coordinare un’attività','tuve la oportunidad de coordinar una actividad','Nel mio precedente impiego ho avuto modo di coordinare un’attività di gruppo.','En mi empleo anterior tuve la oportunidad de coordinar una actividad grupal.'],
['in passato mi sono occupato di formazione','en el pasado me encargué de la formación','In passato mi sono occupato di formazione e aggiornamento del personale.','En el pasado me encargué de la formación y actualización del personal.'],
['ho contribuito al risultato finale','contribuí al resultado final','Ho contribuito al risultato finale condividendo idee e organizzando il lavoro.','Contribuí al resultado final compartiendo ideas y organizando el trabajo.']
],[
{title:'Lección 1: Describir el propio trabajo',objective:'Explica responsabilidades actuales y tareas habituales con el presente.',grammar:'Mi occuparsi di se conjuga como verbo pronominal: mi occupo di, ti occupi di, si occupa di. Sono responsabile di indica responsabilidad y puede llevar un nombre o un infinitivo.',fresh:[0,1],review:[]},
{title:'Lección 2: Hablar de tareas y colaboración',objective:'Describe funciones cotidianas y colaboración con compañeros.',grammar:'Svolgere una mansione describe una tarea profesional; collaborare con introduce a las personas o equipos con quienes se trabaja.',fresh:[2,3],review:[0]},
{title:'Lección 3: Explicar encargos y obligaciones',objective:'Describe encargos recibidos, tareas y plazos de trabajo.',grammar:'Mi è stato affidato es un passato prossimo en forma pasiva con essere; rispettare una scadenza expresa cumplir un plazo.',fresh:[4,5],review:[1,2]},
{title:'Lección 4: Expresar coordinación y experiencia',objective:'Habla de colaboración estrecha y experiencia adquirida en un sector.',grammar:'Lavorare a stretto contatto con presenta una relación profesional cercana; fare esperienza nel settore expresa adquirir práctica en un ámbito.',fresh:[6,7],review:[2,3]},
{title:'Lección 5: Narrar experiencias y resultados',objective:'Resume responsabilidades anteriores, coordinación y contribuciones a un resultado.',grammar:'Mi sono occupato di mantiene el pronombre reflexivo y concuerda con el sujeto; ho avuto modo di + infinitivo introduce una oportunidad vivida; ho contribuito a expresa aportación.',fresh:[8,9,10,11],review:[4,5,6,7]}
],[
[8,'Explica en qué sector te gustaría adquirir experiencia y por qué.','Usa vorrei fare esperienza nel settore y añade una razón.','Vorrei fare esperienza nel settore della comunicazione digitale perché mi interessa lavorare con contenuti e strumenti online.'],
[9,'Cuenta una actividad que coordinaste en un empleo anterior.','Usa ho avuto modo di coordinare y describe el objetivo.','Nel mio precedente impiego ho avuto modo di coordinare un’attività di gruppo per migliorare l’organizzazione del lavoro.'],
[10,'Describe una responsabilidad que tuviste anteriormente.','Usa in passato mi sono occupato di y añade una tarea concreta.','In passato mi sono occupato di formazione e aggiornamento del personale, preparando materiali e incontri pratici.'],
[11,'Explica cómo contribuiste al resultado de un proyecto.','Usa ho contribuito al risultato finale y menciona dos acciones.','Ho contribuito al risultato finale condividendo idee con il gruppo e organizzando le attività secondo le scadenze.']
]);
const unit18=makeUnit(18,'Curriculum e ricerca di lavoro','Prepara una candidatura, resume la formación y las competencias relevantes y se expresa con cortesía en el proceso de selección.','En un CV y una candidatura se selecciona la información según la posición y se describen experiencias y competencias con frases claras y concisas. Candidarsi per una posizione, inviare il curriculum y allegare un documento son expresiones frecuentes. Para presentar objetivos se pueden usar vorrei, mi interessa y ritengo di avere; en el correo formal son habituales fórmulas como resto a disposizione.','No traduzcas literalmente «aplicar para»: en italiano se dice candidarsi per una posizione. Distingue curriculum vitae (documento) de candidatura (solicitud) y adapta el contenido a los requisitos de la oferta.',[
['candidarsi per una posizione','postularse a un puesto','Vorrei candidarmi per una posizione nel settore amministrativo.','Quisiera postularme a un puesto en el sector administrativo.'],
['inviare il curriculum vitae','enviar el currículum','È possibile inviare il curriculum vitae tramite il sito dell’azienda.','Es posible enviar el currículum a través del sitio web de la empresa.'],
['una lettera di presentazione','una carta de presentación','La lettera di presentazione spiega perché sei interessato alla posizione.','La carta de presentación explica por qué te interesa el puesto.'],
['avere esperienza nel settore','tener experiencia en el sector','Ho esperienza nel settore commerciale e conosco il lavoro con il pubblico.','Tengo experiencia en el sector comercial y conozco el trabajo de atención al público.'],
['competenze informatiche','competencias informáticas','Nel curriculum ho indicato le mie competenze informatiche.','En el currículum indiqué mis competencias informáticas.'],
['conoscenza delle lingue straniere','conocimiento de idiomas extranjeros','La conoscenza delle lingue straniere è utile per questa posizione.','El conocimiento de idiomas extranjeros es útil para este puesto.'],
['un titolo di studio','un título académico','Nella candidatura è necessario indicare il titolo di studio conseguito.','En la candidatura es necesario indicar el título académico obtenido.'],
['mettere in evidenza le proprie capacità','destacar las propias capacidades','Nel colloquio cercherò di mettere in evidenza le mie capacità organizzative.','En la entrevista intentaré destacar mis capacidades organizativas.'],
['allegare il curriculum alla candidatura','adjuntar el currículum a la solicitud','Ricordati di allegare il curriculum alla candidatura online.','Recuerda adjuntar el currículum a la solicitud en línea.'],
['seguire le indicazioni dell’annuncio','seguir las indicaciones del anuncio','Prima di inviare la domanda, leggi e segui le indicazioni dell’annuncio.','Antes de enviar la solicitud, lee y sigue las indicaciones del anuncio.'],
['resto a disposizione per un colloquio','quedo a disposición para una entrevista','La ringrazio per l’attenzione e resto a disposizione per un colloquio.','Le agradezco su atención y quedo a disposición para una entrevista.'],
['prepararsi a un colloquio di lavoro','prepararse para una entrevista de trabajo','È importante prepararsi a un colloquio di lavoro informandosi sull’azienda.','Es importante prepararse para una entrevista de trabajo informándose sobre la empresa.']
],[
{title:'Lección 1: Presentar una candidatura',objective:'Explica a qué puesto te postulas y cómo envías la solicitud.',grammar:'Candidarsi per + posición indica el puesto solicitado; inviare il curriculum vitae describe el envío del documento.',fresh:[0,1],review:[]},
{title:'Lección 2: Escribir documentos profesionales',objective:'Distingue el CV de la carta de presentación y explica su función.',grammar:'Una lettera di presentazione acompaña y personaliza la candidatura; el contenido debe relacionarse con el puesto solicitado.',fresh:[2,3],review:[0]},
{title:'Lección 3: Describir formación y competencias',objective:'Presenta formación, conocimientos y competencias relevantes.',grammar:'Avere esperienza nel settore expresa experiencia profesional; competenze informatiche y conoscenza delle lingue son sintagmas nominales habituales en el CV.',fresh:[4,5],review:[1,2]},
{title:'Lección 4: Adaptar la candidatura',objective:'Destaca capacidades y sigue los requisitos de una oferta concreta.',grammar:'Mettere in evidenza + nombre destaca información; allegare qualcosa a y seguire le indicazioni describen acciones de preparación de la candidatura.',fresh:[6,7],review:[2,3]},
{title:'Lección 5: Cerrar una comunicación formal',objective:'Adjunta documentos, ofrece disponibilidad y se prepara para una entrevista.',grammar:'Resto a disposizione es una fórmula formal de cierre; prepararsi a un colloquio es un verbo pronominal con a.',fresh:[8,9,10,11],review:[4,5,6,7]}
],[
[8,'Escribe qué documento adjuntarás al enviar una candidatura en línea.','Usa allegare il curriculum alla candidatura y añade una comprobación.','Prima di inviare la candidatura online, controllerò i dati e allegherò il curriculum vitae aggiornato.'],
[9,'Explica qué haces antes de enviar una solicitud de empleo.','Usa seguire le indicazioni dell’annuncio y menciona los requisitos.','Prima di inviare la domanda leggo con attenzione l’annuncio e seguo tutte le indicazioni richieste.'],
[10,'Redacta una frase formal para cerrar un correo de candidatura.','Usa La ringrazio per l’attenzione e resto a disposizione per un colloquio.','La ringrazio per l’attenzione e resto a disposizione per un colloquio o per fornire ulteriori informazioni.'],
[11,'Explica cómo te prepararás para una entrevista de trabajo.','Usa prepararsi a un colloquio di lavoro y añade dos acciones.','Per prepararmi a un colloquio di lavoro, mi informerò sull’azienda e rileggerò l’annuncio per presentare le mie competenze.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1=root.GUARDI_CURRICULUM_BLOCKS.it.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1['17-18']={units:[unit17,unit18]};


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

const currentB1Block=root.GUARDI_CURRICULUM_BLOCKS.it.B1['17-18'];
ensureItalianB1LessonPractice(currentB1Block.units);

})(typeof window!=='undefined'?window:globalThis);
