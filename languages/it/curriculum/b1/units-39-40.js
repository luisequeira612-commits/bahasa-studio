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
const unit39=make(39,'Viaggi, migrazione e interculturalità','Racconta l’esperienza di trasferirsi o viaggiare in un contesto culturale diverso, descrivi le difficoltà di adattamento e spiega come mantenere uno scambio rispettoso senza ricorrere a stereotipi.','Per raccontare esperienze: quando, dopo che, prima che + indicativo/congiuntivo secondo il rapporto temporale. Per spiegare adattamento: abituarsi a, riuscire a, avere difficoltà a + infinito. Per evitare generalizzazioni: in alcuni contesti, può capitare che + congiuntivo, non necessariamente. Per confrontare culture: rispetto a, a differenza di, mentre.','Non descrivere una cultura come uniforme: distingui esperienze personali, pratiche locali e differenze individuali. Evita di presentare una singola abitudine come regola valida per tutte le persone di un paese o di una comunità.',[
['adattarsi a un nuovo contesto culturale','adaptarse a un nuevo contexto cultural','Trasferirsi in un altro paese richiede tempo per adattarsi a un nuovo contesto culturale.','Mudarse a otro país requiere tiempo para adaptarse a un nuevo contexto cultural.'],
['affrontare le difficoltà linguistiche','afrontar las dificultades lingüísticas','All’inizio bisogna affrontare le difficoltà linguistiche senza avere paura di chiedere aiuto.','Al principio hay que afrontar las dificultades lingüísticas sin tener miedo de pedir ayuda.'],
['ottenere informazioni sui servizi locali','obtener información sobre los servicios locales','Prima di partire, è utile ottenere informazioni sui servizi locali.','Antes de salir, es útil obtener información sobre los servicios locales.'],
['confrontare le abitudini quotidiane','comparar los hábitos cotidianos','Durante il soggiorno ho potuto confrontare le abitudini quotidiane di due città.','Durante la estancia pude comparar los hábitos cotidianos de dos ciudades.'],
['evitare gli stereotipi culturali','evitar los estereotipos culturales','Per dialogare con rispetto, è importante evitare gli stereotipi culturali.','Para dialogar con respeto, es importante evitar los estereotipos culturales.'],
['interpretare un comportamento nel suo contesto','interpretar un comportamiento en su contexto','Prima di giudicare, conviene interpretare un comportamento nel suo contesto.','Antes de juzgar, conviene interpretar un comportamiento en su contexto.'],
['sentirsi parte di una comunità','sentirse parte de una comunidad','Partecipare alle attività locali può aiutare a sentirsi parte di una comunità.','Participar en las actividades locales puede ayudar a sentirse parte de una comunidad.'],
['mantenere le proprie tradizioni in un paese diverso','mantener las propias tradiciones en un país diferente','Molte famiglie cercano di mantenere le proprie tradizioni in un paese diverso.','Muchas familias intentan mantener sus propias tradiciones en un país diferente.'],
['negoziare le differenze culturali con rispetto','negociar las diferencias culturales con respeto','In un gruppo internazionale è importante negoziare le differenze culturali con rispetto.','En un grupo internacional es importante negociar las diferencias culturales con respeto.'],
['raccontare un’esperienza di trasferimento','contar una experiencia de traslado','Nel mio blog vorrei raccontare un’esperienza di trasferimento e le difficoltà iniziali.','En mi blog quisiera contar una experiencia de traslado y las dificultades iniciales.'],
['costruire una rete di conoscenze nel luogo di arrivo','crear una red de contactos en el lugar de llegada','Frequentare corsi e associazioni aiuta a costruire una rete di conoscenze nel luogo di arrivo.','Asistir a cursos y asociaciones ayuda a crear una red de contactos en el lugar de llegada.'],
['chiedere chiarimenti su un’abitudine locale','pedir aclaraciones sobre una costumbre local','Se non capisco una regola sociale, preferisco chiedere chiarimenti su un’abitudine locale.','Si no entiendo una regla social, prefiero pedir aclaraciones sobre una costumbre local.']
],[
{t:'Lección 1: Adaptarse a un contexto nuevo',o:'Explicar qué significa adaptarse a un entorno cultural diferente.',g:'Adattarsi a + nombre expresa adaptación; richiedere tempo per + infinitivo presenta un proceso gradual.',f:[0,1],r:[]},
{t:'Lección 2: Buscar información práctica',o:'Describir cómo obtener información y comparar hábitos cotidianos.',g:'Prima di + infinitivo indica una acción previa; potere + infinitivo expresa posibilidad o experiencia.',f:[2,3],r:[0,1]},
{t:'Lección 3: Evitar generalizaciones',o:'Explicar por qué conviene interpretar los comportamientos en su contexto.',g:'Per + infinitivo expresa finalidad; conviene + infinitivo introduce una recomendación.',f:[4,5],r:[2,3]},
{t:'Lección 4: Crear vínculos y mantener tradiciones',o:'Hablar de pertenencia a una comunidad y de continuidad cultural.',g:'Aiutare a + infinitivo expresa efecto; cercare di + infinitivo describe un esfuerzo.',f:[6,7],r:[4,5]},
{t:'Lección 5: Negociar diferencias y compartir experiencias',o:'Relatar una experiencia de traslado y explicar cómo construir una red de apoyo.',g:'Vorrei + infinitivo atenúa una intención; se non capisco introduce una condición real.',f:[8,9,10,11],r:[6,7]}
],[
[8,'Explica cómo resolverías una diferencia cultural en un grupo internacional.','Usa negoziare le differenze culturali con rispetto.','In un gruppo internazionale cercherei di negoziare le differenze culturali con rispetto, ascoltando le esperienze di tutti.'],
[9,'Describe una experiencia de traslado y sus primeros retos.','Usa raccontare un’esperienza di trasferimento.','Vorrei raccontare un’esperienza di trasferimento, spiegando le difficoltà linguistiche e le nuove abitudini che ho incontrato.'],
[10,'Propón dos maneras de conocer gente en un lugar nuevo.','Usa costruire una rete di conoscenze nel luogo di arrivo.','Per costruire una rete di conoscenze nel luogo di arrivo, si può frequentare un corso e partecipare alle attività di un’associazione locale.'],
[11,'Explica cómo pedirías información sobre una costumbre que no entiendes.','Usa chiedere chiarimenti su un’abitudine locale.','Se non capissi un’abitudine locale, chiederei chiarimenti con rispetto, senza dare per scontato che tutti seguano la stessa regola.']
]);
const unit40=make(40,'Partecipazione cittadina','Comprendi comunicazioni pubbliche, descrivi procedure di partecipazione, formula proposte motivate e spiega come i cittadini possono contribuire alle decisioni della comunità.','Per esporre un’opinione motivata: ritengo che + congiuntivo, a mio parere, dal momento che. Per descrivere procedure: occorre + infinito, è previsto che + congiuntivo, entro il termine stabilito. Per proporre: si potrebbe, sarebbe opportuno, sarebbe necessario + infinito. Per spiegare conseguenze: di conseguenza, in questo modo e a condizione che + congiuntivo.','Distingui una proposta da una decisione già approvata e una consultazione da una votazione. Quando descrivi una procedura pubblica, evita di inventare scadenze o requisiti: rimanda sempre al regolamento e all’ente competente.',[
['prendere parte a un’assemblea pubblica','participar en una asamblea pública','I residenti possono prendere parte a un’assemblea pubblica per discutere il progetto.','Los residentes pueden participar en una asamblea pública para debatir el proyecto.'],
['consultare un regolamento comunale','consultar un reglamento municipal','Prima di presentare una richiesta, conviene consultare un regolamento comunale.','Antes de presentar una solicitud, conviene consultar un reglamento municipal.'],
['presentare un’osservazione a un ufficio pubblico','presentar una observación ante una oficina pública','I cittadini possono presentare un’osservazione a un ufficio pubblico seguendo la procedura indicata.','Los ciudadanos pueden presentar una observación ante una oficina pública siguiendo el procedimiento indicado.'],
['firmare una petizione per una questione locale','firmar una petición sobre un asunto local','Un gruppo di residenti ha deciso di firmare una petizione per una questione locale.','Un grupo de residentes decidió firmar una petición sobre un asunto local.'],
['partecipare a una consultazione pubblica','participar en una consulta pública','La consultazione pubblica permette ai cittadini di esprimere il proprio parere.','La consulta pública permite a los ciudadanos expresar su opinión.'],
['seguire l’iter di una proposta','seguir el trámite de una propuesta','È possibile seguire l’iter di una proposta attraverso il sito dell’amministrazione.','Es posible seguir el trámite de una propuesta a través del sitio de la administración.'],
['esprimere un parere motivato','expresar una opinión fundamentada','Durante l’incontro ogni partecipante ha potuto esprimere un parere motivato.','Durante el encuentro cada participante pudo expresar una opinión fundamentada.'],
['segnalare una criticità del quartiere','señalar un problema del barrio','I residenti possono segnalare una criticità del quartiere all’ufficio competente.','Los residentes pueden señalar un problema del barrio a la oficina competente.'],
['richiedere l’accesso a un servizio pubblico','solicitar el acceso a un servicio público','Per richiedere l’accesso a un servizio pubblico, occorre presentare la documentazione prevista.','Para solicitar el acceso a un servicio público, hay que presentar la documentación prevista.'],
['rispettare le procedure amministrative','respetar los procedimientos administrativos','Per evitare ritardi, è importante rispettare le procedure amministrative.','Para evitar retrasos, es importante respetar los procedimientos administrativos.'],
['valutare l’impatto di una decisione sulla comunità','evaluar el impacto de una decisión en la comunidad','Prima di approvare il progetto, il consiglio dovrebbe valutare l’impatto di una decisione sulla comunità.','Antes de aprobar el proyecto, el consejo debería evaluar el impacto de una decisión en la comunidad.'],
['promuovere un’iniziativa civica nel proprio quartiere','promover una iniciativa cívica en el propio barrio','Un gruppo di giovani vuole promuovere un’iniziativa civica nel proprio quartiere.','Un grupo de jóvenes quiere promover una iniciativa cívica en su propio barrio.']
],[
{t:'Lección 1: Participar en reuniones públicas',o:'Describir cómo los residentes participan en una reunión de la comunidad.',g:'Potere + infinitivo expresa posibilidad; per + infinitivo indica el propósito de la reunión.',f:[0,1],r:[]},
{t:'Lección 2: Presentar observaciones',o:'Explicar cómo consultar normas y presentar una observación siguiendo un procedimiento.',g:'Prima di + infinitivo expresa una comprobación previa; seguendo + gerundio describe el modo de actuar.',f:[2,3],r:[0,1]},
{t:'Lección 3: Consultar y seguir propuestas',o:'Distinguir una consulta pública de otras formas de participación.',g:'Permettere di + infinitivo expresa una función; attraverso + nombre indica el medio.',f:[4,5],r:[2,3]},
{t:'Lección 4: Argumentar una opinión',o:'Expresar un punto de vista con razones y señalar problemas del entorno.',g:'Ogni partecipante ha potuto + infinitivo expresa una posibilidad realizada; parere motivato exige una razón.',f:[6,7],r:[4,5]},
{t:'Lección 5: Servicios y evaluación de decisiones',o:'Describir procedimientos de acceso a servicios y evaluar decisiones comunitarias.',g:'Occorre + infinitivo expresa necesidad; dovrebbe + infinitivo formula una recomendación; prima di + infinitivo sitúa una acción previa.',f:[8,9,10,11],r:[6,7]}
],[
[8,'Explica qué revisarías antes de solicitar un servicio público.','Usa richiedere l’accesso a un servizio pubblico.','Prima di richiedere l’accesso a un servizio pubblico, consultarei il regolamento e verificherei quali documenti sono previsti.'],
[9,'Describe por qué es importante seguir las reglas de un procedimiento.','Usa rispettare le procedure amministrative.','È importante rispettare le procedure amministrative, perché in questo modo si evitano errori e ritardi.'],
[10,'Explica qué debería valorar una administración antes de aprobar un proyecto.','Usa valutare l’impatto di una decisione sulla comunità.','Prima di approvare un progetto, l’amministrazione dovrebbe valutare l’impatto di una decisione sulla comunità e ascoltare i residenti.'],
[11,'Propón una iniciativa para mejorar la vida del barrio.','Usa promuovere un’iniziativa civica nel proprio quartiere.','Si potrebbe promuovere un’iniziativa civica nel proprio quartiere, a condizione che i residenti possano partecipare alla sua organizzazione.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1=root.GUARDI_CURRICULUM_BLOCKS.it.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1['39-40']={units:[unit39,unit40]};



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

const currentB1Block=root.GUARDI_CURRICULUM_BLOCKS.it.B1['39-40'];
ensureItalianB1LessonPractice(currentB1Block.units);


})(typeof window!=='undefined'?window:globalThis);
