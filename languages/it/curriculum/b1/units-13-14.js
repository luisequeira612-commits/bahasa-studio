(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});
const makeUnit=(number,title,desc,grammar,trap,items,lessonDefs,writes)=>{
 const vocab=items.map((x,i)=>v('it_b1_u'+number+'_v'+String(i+1).padStart(2,'0'),...x));
 const tr=(w,prompt)=>({vocabId:w.id,type:'translate_es_target',prompt,answer:w.target,answerLanguage:'it',explanation:'Traduce al italiano y conserva el grado de cortesía y la intención comunicativa.'});
 const mc=(i,a,b)=>({vocabId:vocab[i].id,type:'mc',prompt:'¿Qué intención expresa «'+vocab[i].target+'»?',options:[vocab[i].esp,a,b],answer:0,explanation:'Relaciona la forma verbal con la intención comunicativa del contexto.'});
 const order=i=>{const w=vocab[i],correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:w.id,type:'order',prompt:'Ordena las palabras para expresar «'+w.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye la frase y conserva la estructura del condicional.'};};
 const write=(i,prompt,hint,modelAnswer)=>({vocabId:vocab[i].id,type:'write',prompt,hint,modelAnswer,explanation:'Producción guiada; el modelo es una respuesta posible, no la única.'});
 const lessons=lessonDefs.map(d=>lesson(d.title,d.objective,d.grammar,d.fresh.map(i=>vocab[i].id),d.review.map(i=>vocab[i].id),[
  ...d.fresh.map(i=>tr(vocab[i],'Practica «'+vocab[i].esp+'» en una situación realista.')),
  ...d.review.map(i=>tr(vocab[i],'Recupera «'+vocab[i].esp+'» sin mirar.')),
  {vocabId:vocab[d.fresh[0]].id,type:'mc',prompt:'Elige la intención adecuada de «'+vocab[d.fresh[0]].target+'».',options:[vocab[d.fresh[0]].esp,vocab[(d.fresh[0]+1)%12].esp,vocab[(d.fresh[0]+2)%12].esp],answer:0,explanation:'Comprueba si la frase formula una petición o propone una opción.'}
 ]));
 const exercises=[
  ...[0,1,2,3].map(i=>tr(vocab[i],'Traduce «'+vocab[i].esp+'».')),
  mc(4,vocab[5].esp,vocab[6].esp),mc(5,vocab[6].esp,vocab[7].esp),mc(6,vocab[7].esp,vocab[8].esp),mc(7,vocab[8].esp,vocab[9].esp),
  ...[0,3,8,9].map(order),
  ...writes.map(([i,p,h,a])=>write(i,p,h,a))
 ];
 return {unitNumber:number,id:'it_b1_u'+number,title,desc,grammar,trap,vocab,lessons,exercises};
};
const unit13=makeUnit(13,'Pedir ayuda con cortesía','Formula peticiones, preguntas y solicitudes de información con un tono adecuado a la situación y a la relación con el interlocutor.','El condizionale presente atenúa una petición: vorrei, potrebbe, potresti, mi direbbe. En verbos regulares se forma con la raíz del futuro y las terminaciones -ei, -esti, -ebbe, -emmo, -este, -ebbero. Son frecuentes las formas irregulares vorrei, potrei, dovrei, sarei y avrei.','No confundas una petición cortés con una orden ni uses automáticamente la forma tu con cualquier interlocutor. Potresti es informal; potrebbe y vorrebbe pueden dirigirse a Lei. La cortesía también depende del contexto y del tono.',[
['vorrei un’informazione','quisiera una información','Buongiorno, vorrei un’informazione sugli orari del museo.','Buenos días, quisiera información sobre los horarios del museo.'],
['potrebbe aiutarmi','¿podría ayudarme?','Scusi, potrebbe aiutarmi a compilare questo modulo?','Disculpe, ¿podría ayudarme a completar este formulario?'],
['potresti spiegarmelo','¿podrías explicármelo?','Non ho capito il passaggio: potresti spiegarmelo ancora?','No entendí el paso: ¿podrías explicármelo otra vez?'],
['vorrei sapere a che ora parte','quisiera saber a qué hora sale','Vorrei sapere a che ora parte l’ultimo autobus.','Quisiera saber a qué hora sale el último autobús.'],
['mi darebbe una mano','¿me echaría una mano?','Mi darebbe una mano con queste valigie, per favore?','¿Me echaría una mano con estas maletas, por favor?'],
['avrei bisogno di un chiarimento','necesitaría una aclaración','Avrei bisogno di un chiarimento sulla seconda parte del contratto.','Necesitaría una aclaración sobre la segunda parte del contrato.'],
['sarebbe possibile spostare l’appuntamento','¿sería posible cambiar la cita?','Sarebbe possibile spostare l’appuntamento a venerdì mattina?','¿Sería posible cambiar la cita al viernes por la mañana?'],
['potrebbe ripetere più lentamente','¿podría repetir más despacio?','Mi scusi, potrebbe ripetere più lentamente l’indirizzo?','Disculpe, ¿podría repetir la dirección más despacio?'],
['vorrei prenotare un tavolo','quisiera reservar una mesa','Buonasera, vorrei prenotare un tavolo per tre persone.','Buenas noches, quisiera reservar una mesa para tres personas.'],
['potresti mandarmi il documento','¿podrías enviarme el documento?','Quando hai un momento, potresti mandarmi il documento aggiornato?','Cuando tengas un momento, ¿podrías enviarme el documento actualizado?'],
['le dispiacerebbe aspettare un momento','¿le importaría esperar un momento?','Le dispiacerebbe aspettare un momento mentre controllo?','¿Le importaría esperar un momento mientras lo compruebo?'],
['vorrei fissare un colloquio','quisiera concertar una entrevista','Vorrei fissare un colloquio per parlare della proposta.','Quisiera concertar una entrevista para hablar de la propuesta.']
],[
{title:'Lección 1: Expresar lo que quisiera',objective:'Usa vorrei y avrei bisogno di para presentar una necesidad sin sonar demasiado directo.',grammar:'Vorrei es el condizionale presente de volere y avrei es el de avere. Se usan para formular deseos y solicitudes atenuadas.',fresh:[0,1],review:[]},
{title:'Lección 2: Pedir ayuda',objective:'Formula peticiones con potere y distingue el trato informal del formal.',grammar:'Potresti se usa con tu; potrebbe con Lei. El condicional hace la petición menos directa que un imperativo.',fresh:[2,3],review:[0]},
{title:'Lección 3: Solicitar información',objective:'Pregunta por horarios, direcciones y detalles con fórmulas corteses.',grammar:'Vorrei sapere introduce una pregunta indirecta. Puede seguirle una interrogativa con a che ora, dove o quando.',fresh:[4,5],review:[1,2]},
{title:'Lección 4: Negociar una gestión',objective:'Propón cambios y pide una pequeña ayuda con expresiones atenuadas.',grammar:'Sarebbe possibile + infinitivo pregunta por la posibilidad; mi darebbe una mano y le dispiacerebbe + infinitivo son fórmulas corteses.',fresh:[6,7],review:[0,3]},
{title:'Lección 5: Concertar y continuar',objective:'Integra las peticiones en reservas, mensajes y situaciones profesionales.',grammar:'Vorrei prenotare y vorrei fissare son solicitudes frecuentes. Con potresti + infinitivo se mantiene el trato informal.',fresh:[8,9,10,11],review:[4,5,6,7]}
],[
[10,'Pide ayuda formal para completar un formulario.','Usa potrebbe aiutarmi y añade por qué necesitas ayuda.','Scusi, potrebbe aiutarmi a compilare questo modulo? Non conosco bene questa procedura.'],
[6,'Pregunta formalmente si puedes cambiar una cita.','Usa sarebbe possibile spostare l’appuntamento y propone un día.','Sarebbe possibile spostare l’appuntamento a venerdì mattina? Quel giorno sarei libero.'],
[9,'Escribe a un compañero para pedirle un documento actualizado.','Usa potresti mandarmi y añade cuándo lo necesitas.','Quando hai un momento, potresti mandarmi il documento aggiornato? Mi servirebbe entro domani.'],
[11,'Solicita una entrevista para explicar una propuesta.','Usa vorrei fissare un colloquio y mantén un tono profesional.','Buongiorno, vorrei fissare un colloquio per parlare della proposta e rispondere alle vostre domande.']
]);
const unit14=makeUnit(14,'Consigli e suggerimenti','Da consejos, recomienda alternativas y expresa preferencias sin imponer una decisión a la otra persona.','El condizionale presente permite suavizar consejos y sugerencias: dovresti, potresti, ti consiglierei, sarebbe meglio. Al tuo posto introduce una recomendación desde otra perspectiva. Para propuestas compartidas se usa potremmo + infinitivo.','Un consejo no es una orden: evita traducir literalmente «debes» con devi cuando quieres sugerir. Dovresti es más atenuado; potresti presenta una posibilidad; sarebbe meglio valora una opción.',[
['dovresti parlarne con calma','deberías hablarlo con calma','Secondo me, dovresti parlarne con calma prima di decidere.','En mi opinión, deberías hablarlo con calma antes de decidir.'],
['potresti chiedere un parere','podrías pedir una opinión','Potresti chiedere un parere a una persona esperta.','Podrías pedir la opinión de una persona experta.'],
['ti consiglierei di aspettare','te aconsejaría esperar','Ti consiglierei di aspettare fino a domani.','Te aconsejaría esperar hasta mañana.'],
['sarebbe meglio prenotare in anticipo','sería mejor reservar con antelación','Per evitare problemi, sarebbe meglio prenotare in anticipo.','Para evitar problemas, sería mejor reservar con antelación.'],
['al tuo posto sceglierei l’altra opzione','en tu lugar elegiría la otra opción','Al tuo posto sceglierei l’altra opzione, che costa meno.','En tu lugar elegiría la otra opción, que cuesta menos.'],
['potremmo confrontare le alternative','podríamos comparar las alternativas','Prima di scegliere, potremmo confrontare le alternative.','Antes de elegir, podríamos comparar las alternativas.'],
['dovresti prenderti una pausa','deberías tomarte un descanso','Hai lavorato tutto il giorno: dovresti prenderti una pausa.','Has trabajado todo el día: deberías tomarte un descanso.'],
['ti suggerirei un corso breve','te sugeriría un curso breve','Per iniziare, ti suggerirei un corso breve e pratico.','Para empezar, te sugeriría un curso breve y práctico.'],
['sarebbe utile informarsi meglio','sería útil informarse mejor','Prima di firmare, sarebbe utile informarsi meglio.','Antes de firmar, sería útil informarse mejor.'],
['potresti provare un percorso diverso','podrías probar un camino diferente','Se questo metodo non funziona, potresti provare un percorso diverso.','Si este método no funciona, podrías probar un camino diferente.'],
['io al tuo posto ne parlerei','yo en tu lugar lo hablaría','Io al tuo posto ne parlerei direttamente con la responsabile.','Yo en tu lugar lo hablaría directamente con la responsable.'],
['ti converrebbe controllare i dettagli','te convendría revisar los detalles','Ti converrebbe controllare i dettagli prima di confermare.','Te convendría revisar los detalles antes de confirmar.']
],[
{title:'Lección 1: Recomendar con dovresti',objective:'Da consejos suaves con dovere en condicional y explica el motivo.',grammar:'Dovresti + infinitivo expresa una recomendación. Es menos directo que devi + infinitivo.',fresh:[0,1],review:[]},
{title:'Lección 2: Proponer posibilidades',objective:'Usa potresti para ofrecer una alternativa sin presentarla como obligación.',grammar:'Potresti + infinitivo plantea una posibilidad; el interlocutor conserva la elección.',fresh:[2,3],review:[0]},
{title:'Lección 3: Dar una recomendación personal',objective:'Recomienda una acción y distingue consejo de mandato.',grammar:'Ti consiglierei di + infinitivo y ti suggerirei + nombre/infinitivo expresan una recomendación atenuada.',fresh:[4,5],review:[1,2]},
{title:'Lección 4: Valorar la mejor opción',objective:'Usa sarebbe meglio y sarebbe utile para valorar alternativas.',grammar:'Sarebbe + adjetivo + infinitivo permite presentar una valoración: sarebbe meglio prenotare, sarebbe utile informarsi.',fresh:[6,7],review:[0,3]},
{title:'Lección 5: Comparar y aconsejar',objective:'Integra al tuo posto, potremmo y el condicional para comparar opciones.',grammar:'Al tuo posto + condizionale presenta una recomendación hipotética; potremmo + infinitivo propone una acción conjunta.',fresh:[8,9,10,11],review:[4,5,6,7]}
],[
[0,'Aconseja a una persona hablar con calma antes de tomar una decisión.','Usa dovresti parlarne con calma y explica el motivo.','Secondo me, dovresti parlarne con calma prima di decidere, così puoi valutare tutte le possibilità.'],
[4,'Recomienda una de dos opciones y justifica tu elección.','Empieza con al tuo posto sceglierei y añade una razón.','Al tuo posto sceglierei l’altra opzione, perché costa meno e risponde meglio alle tue esigenze.'],
[10,'Aconseja a alguien que tiene un desacuerdo con su responsable.','Usa io al tuo posto ne parlerei y explica cómo iniciarías la conversación.','Io al tuo posto ne parlerei direttamente con la responsabile, con calma e spiegando il problema.'],
[11,'Da un consejo para evitar un error antes de confirmar una reserva.','Usa ti converrebbe controllare i dettagli.','Ti converrebbe controllare i dettagli prima di confermare la prenotazione, così eviteresti possibili problemi.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1=root.GUARDI_CURRICULUM_BLOCKS.it.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1['13-14']={units:[unit13,unit14]};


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

const currentB1Block=root.GUARDI_CURRICULUM_BLOCKS.it.B1['13-14'];
ensureItalianB1LessonPractice(currentB1Block.units);

})(typeof window!=='undefined'?window:globalThis);
