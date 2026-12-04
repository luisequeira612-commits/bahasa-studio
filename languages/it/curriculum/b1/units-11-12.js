(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});
const makeUnit=(number,title,desc,grammar,trap,items,lessonDefs,writes)=>{
 const vocab=items.map((x,i)=>v('it_b1_u'+number+'_v'+String(i+1).padStart(2,'0'),...x));
 const tr=(w,prompt)=>({vocabId:w.id,type:'translate_es_target',prompt,answer:w.target,answerLanguage:'it',explanation:'Traduce al italiano y conserva la función del pronombre en el contexto.'});
 const mc=(i,a,b)=>({vocabId:vocab[i].id,type:'mc',prompt:'¿Qué significa «'+vocab[i].target+'»?',options:[vocab[i].esp,a,b],answer:0,explanation:'Identifica la persona o cosa sustituida por el pronombre.'});
 const order=i=>{const w=vocab[i],correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:w.id,type:'order',prompt:'Ordena las palabras para expresar «'+w.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye la frase respetando la posición del pronombre.'};};
 const write=(i,prompt,hint,modelAnswer)=>({vocabId:vocab[i].id,type:'write',prompt,hint,modelAnswer,explanation:'Producción guiada; el modelo es una respuesta posible, no la única.'});
 const lessons=lessonDefs.map(d=>lesson(d.title,d.objective,d.grammar,d.fresh.map(i=>vocab[i].id),d.review.map(i=>vocab[i].id),[
  ...d.fresh.map(i=>tr(vocab[i],'Practica «'+vocab[i].esp+'» en una frase.')),
  ...d.review.map(i=>tr(vocab[i],'Recupera «'+vocab[i].esp+'» sin mirar.')),
  {vocabId:vocab[d.fresh[0]].id,type:'mc',prompt:'Elige el sentido adecuado de «'+vocab[d.fresh[0]].target+'» en contexto.',options:[vocab[d.fresh[0]].esp,vocab[(d.fresh[0]+1)%12].esp,vocab[(d.fresh[0]+2)%12].esp],answer:0,explanation:'Comprueba la función del pronombre en la frase.'}
 ]));
 const exercises=[
  ...[0,1,2,3].map(i=>tr(vocab[i],'Traduce «'+vocab[i].esp+'».')),
  mc(4,vocab[5].esp,vocab[6].esp),mc(5,vocab[6].esp,vocab[7].esp),mc(6,vocab[7].esp,vocab[8].esp),mc(7,vocab[8].esp,vocab[9].esp),
  ...[0,3,8,9].map(order),
  ...writes.map(([i,p,h,a])=>write(i,p,h,a))
 ];
 return {unitNumber:number,id:'it_b1_u'+number,title,desc,grammar,trap,vocab,lessons,exercises};
};
const unit11=makeUnit(11,'Contar una experiencia a otra persona','Sustituye nombres de personas y cosas por pronombres de objeto directo para contar experiencias sin repetir continuamente los mismos referentes.','Los pronombres directos átonos son mi, ti, lo, la, ci, vi, li y le. Normalmente van antes del verbo conjugado: la vedo. Con un infinitivo pueden unirse al final: voglio ringraziarla. Con lo, la, li y le antepuestos al passato prossimo, el participio concuerda en género y número: l’ho letta, li ho incontrati.','Distingue el objeto directo, que responde a chi? o che cosa?, del indirecto, que aparece con verbos como telefonare a. No olvides la concordancia del participio cuando el pronombre directo precede al passato prossimo.',[
['mi riconosce subito','me reconoce enseguida','Il nuovo collega mi riconosce subito anche fuori dall’ufficio.','El nuevo compañero me reconoce enseguida incluso fuera de la oficina.'],
['ti accompagno alla fermata','te acompaño a la parada','Se vuoi, ti accompagno alla fermata dell’autobus.','Si quieres, te acompaño a la parada del autobús.'],
['ci invitano spesso','nos invitan a menudo','I vicini ci invitano spesso alle loro feste.','Los vecinos nos invitan a menudo a sus fiestas.'],
['vi ascolto con attenzione','los escucho con atención','Durante la riunione vi ascolto con attenzione.','Durante la reunión los escucho con atención.'],
['lo conosco da tempo','lo conozco desde hace tiempo','È un buon collega: lo conosco da tempo.','Es un buen compañero: lo conozco desde hace tiempo.'],
['la vedo ogni settimana','la veo cada semana','Mia cugina abita vicino e la vedo ogni settimana.','Mi prima vive cerca y la veo cada semana.'],
['li ho incontrati ieri','los encontré ayer','Paolo e Marco erano in centro: li ho incontrati ieri davanti alla stazione.','Paolo y Marco estaban en el centro: los encontré ayer frente a la estación.'],
['le ho chiamate stamattina','las llamé esta mañana','Le mie amiche erano in viaggio e le ho chiamate stamattina.','Mis amigas estaban de viaje y las llamé esta mañana.'],
['non lo ricordo bene','no lo recuerdo bien','Il nome del ristorante? Non lo ricordo bene.','¿El nombre del restaurante? No lo recuerdo bien.'],
['l’ho già letto','ya lo he leído','Il messaggio è arrivato ieri e l’ho già letto.','El mensaje llegó ayer y ya lo he leído.'],
['voglio incontrarla domani','quiero encontrarme con ella mañana','La nuova responsabile arriva oggi e voglio incontrarla domani.','La nueva responsable llega hoy y quiero encontrarme con ella mañana.'],
['preferisco invitarli a cena','prefiero invitarlos a cenar','I miei nuovi colleghi sono simpatici e preferisco invitarli a cena.','Mis nuevos compañeros son agradables y prefiero invitarlos a cenar.']
],[
{title:'Lección 1: Hablar de mí, ti y nosotros',objective:'Usa mi, ti y ci para evitar repetir a las personas que participan en una conversación.',grammar:'Mi, ti y ci pueden funcionar como objeto directo: mi riconosce, ti accompagno, ci invitano. Se colocan antes del verbo conjugado.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Escuchar y reconocer a alguien',objective:'Usa vi, lo y la para referirte a interlocutores y personas ya mencionadas.',grammar:'Vi corresponde a voi como objeto directo; lo y la sustituyen un referente masculino o femenino singular: lo conosco, la vedo.',fresh:[3,4],review:[0]},
{title:'Lección 3: Referirse a varias personas',objective:'Distingue li y le cuando el referente es un grupo masculino o femenino.',grammar:'Li sustituye un grupo masculino o mixto; le sustituye un grupo femenino. En passato prossimo el participio concuerda: li ho incontrati, le ho chiamate.',fresh:[5,6],review:[1,2,3]},
{title:'Lección 4: Pronombres y passato prossimo',objective:'Coloca el pronombre antes del auxiliar y ajusta el participio al referente.',grammar:'Con lo, la, li y le antepuestos al passato prossimo, el participio concuerda en género y número: l’ho letto, le ho chiamate.',fresh:[7,8],review:[4,5,6]},
{title:'Lección 5: Pronombres junto al infinitivo',objective:'Integra pronombres directos en narraciones y planes con infinitivo.',grammar:'Con un infinitivo, el pronombre puede unirse al final y se elimina la -e final: ringraziare + la → ringraziarla; invitare + li → invitarli.',fresh:[9,10,11],review:[6,7,8]}
],[
[1,'Cuenta cómo ayudaste a una persona a llegar a un lugar.','Incluye ti accompagno y explica el motivo.','Se vuoi, ti accompagno alla fermata perché conosco bene questa zona.'],
[6,'Cuenta a quién encontraste ayer y dónde.','Usa li ho incontrati y añade un detalle del encuentro.','Paolo e Marco erano in centro: li ho incontrati ieri davanti alla stazione.'],
[10,'Explica por qué quieres conocer a una persona mañana.','Usa voglio incontrarla domani y añade un motivo.','La nuova responsabile arriva oggi e voglio incontrarla domani per conoscere il progetto.'],
[11,'Explica a quién prefieres invitar a cenar.','Usa preferisco invitarli a cena y añade una razón.','I miei nuovi colleghi sono simpatici e preferisco invitarli a cena per conoscerli meglio.']
]);
const unit12=makeUnit(12,'Dar y recibir información','Comunica mensajes, preguntas, explicaciones y consejos usando pronombres de objeto indirecto para identificar a quién se dirige la acción.','Los pronombres indirectos responden a «¿a quién?» con verbos que rigen a: mi, ti, gli, le, ci y vi. Se colocan antes del verbo conjugado: gli telefono, le mando una copia. Con infinitivo pueden unirse al final: dirgli, scriverle. A diferencia del objeto directo, el pronombre indirecto no provoca concordancia del participio: le ho scritto.','No confundas chiamare qualcuno (objeto directo: lo/la chiamo) con telefonare a qualcuno (indirecto: gli/le telefono). El participio no concuerda con el pronombre indirecto.',[
['mi risponde subito','me responde enseguida','Quando gli scrivo, mi risponde subito.','Cuando le escribo, me responde enseguida.'],
['ti scrivo domani','te escribo mañana','Non posso chiamarti adesso, ma ti scrivo domani.','No puedo llamarte ahora, pero te escribo mañana.'],
['gli telefono dopo il lavoro','lo llamo después del trabajo','Marco è occupato: gli telefono dopo il lavoro.','Marco está ocupado: lo llamo después del trabajo.'],
['le mando una copia','le envío una copia','La responsabile non ha il documento, quindi le mando una copia.','La responsable no tiene el documento, así que le envío una copia.'],
['ci spiegano il procedimento','nos explican el procedimiento','I tecnici ci spiegano il procedimento con calma.','Los técnicos nos explican el procedimiento con calma.'],
['vi racconto tutto','les cuento todo','Quando arrivate, vi racconto tutto dall’inizio.','Cuando lleguen, les cuento todo desde el principio.'],
['gli ho chiesto un consiglio','le pedí un consejo','Prima di partire, gli ho chiesto un consiglio.','Antes de salir, le pedí un consejo.'],
['le ho proposto un incontro','le propuse una reunión','Le ho proposto un incontro per venerdì.','Le propuse una reunión para el viernes.'],
['devo dirgli la verità','debo decirle la verdad','È importante e devo dirgli la verità.','Es importante y debo decirle la verdad.'],
['vorrei scriverle una lettera','quisiera escribirle una carta','Non la vedo da mesi e vorrei scriverle una lettera.','No la veo desde hace meses y quisiera escribirle una carta.'],
['gli preparo un riepilogo','le preparo un resumen','Il responsabile è in riunione: gli preparo un riepilogo.','El responsable está en una reunión: le preparo un resumen.'],
['le consiglio un libro','le recomiendo un libro','Se le interessa la storia, le consiglio un libro breve.','Si le interesa la historia, le recomiendo un libro breve.']
],[
{title:'Lección 1: Responder y escribir a alguien',objective:'Usa mi y ti para identificar quién recibe una respuesta o un mensaje.',grammar:'Mi y ti sustituyen a a me y a te con verbos como rispondere a y scrivere a: mi risponde, ti scrivo.',fresh:[0,1],review:[]},
{title:'Lección 2: Comunicarse con él y con ella',objective:'Distingue gli y le al comunicarte con una persona.',grammar:'Gli significa a lui y le significa a lei en el uso estándar cuidado. Con telefonare a se usa gli/le, no lo/la.',fresh:[2,3],review:[0,1]},
{title:'Lección 3: Informar a un grupo',objective:'Usa ci y vi para explicar o contar algo a varias personas.',grammar:'Ci equivale a a noi y vi a a voi en estos usos indirectos: ci spiegano, vi racconto.',fresh:[4,5],review:[1,2,3]},
{title:'Lección 4: Pedir y proponer en pasado',objective:'Cuenta qué información o propuesta dirigiste a otra persona.',grammar:'Gli ho chiesto y le ho proposto llevan pronombre indirecto antes del auxiliar. El participio permanece invariable respecto al pronombre: chiesto, proposto.',fresh:[6,7],review:[2,3,4,5]},
{title:'Lección 5: Pronombres con infinitivo',objective:'Integra pronombres indirectos al expresar lo que necesitas o deseas comunicar.',grammar:'Con infinitivo, el pronombre puede unirse al final: dire + gli → dirgli; scrivere + le → scriverle.',fresh:[8,9,10,11],review:[4,5,6,7]}
],[
[1,'Explica cuándo escribirás a una persona y por qué.','Usa ti scrivo domani y añade el motivo.','Oggi sono molto impegnato, ma ti scrivo domani per spiegarti tutto con calma.'],
[6,'Cuenta qué consejo pediste antes de tomar una decisión.','Usa gli ho chiesto un consiglio y explica el resultado.','Prima di cambiare lavoro, gli ho chiesto un consiglio e ho riflettuto sulla sua risposta.'],
[10,'Explica qué resumen preparas para una persona y por qué.','Usa gli preparo un riepilogo y añade un detalle.','Il responsabile è in riunione: gli preparo un riepilogo dei punti principali.'],
[11,'Recomienda un libro a una persona interesada en historia.','Usa le consiglio un libro y explica por qué.','Se le interessa la storia, le consiglio un libro breve e interessante.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1=root.GUARDI_CURRICULUM_BLOCKS.it.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1['11-12']={units:[unit11,unit12]};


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

const currentB1Block=root.GUARDI_CURRICULUM_BLOCKS.it.B1['11-12'];
ensureItalianB1LessonPractice(currentB1Block.units);

})(typeof window!=='undefined'?window:globalThis);
