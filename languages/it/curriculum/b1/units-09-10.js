(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});
const makeUnit=(number,title,desc,grammar,trap,items,lessonDefs,writes)=>{
 const vocab=items.map((x,i)=>v('it_b1_u'+number+'_v'+String(i+1).padStart(2,'0'),...x));
 const tr=(w,prompt)=>({vocabId:w.id,type:'translate_es_target',prompt,answer:w.target,answerLanguage:'it',explanation:'Traduce al italiano y conserva el sentido del contexto.'});
 const mc=(i,a,b)=>({vocabId:vocab[i].id,type:'mc',prompt:'¿Qué significa «'+vocab[i].target+'»?',options:[vocab[i].esp,a,b],answer:0,explanation:'Relaciona la expresión con su significado contextual.'});
 const order=i=>{const w=vocab[i],correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:w.id,type:'order',prompt:'Ordena las palabras para expresar «'+w.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye la frase con los tokens disponibles.'};};
 const write=(i,prompt,hint,modelAnswer)=>({vocabId:vocab[i].id,type:'write',prompt,hint,modelAnswer,explanation:'Producción guiada; el modelo es una respuesta posible, no la única.'});
 const lessons=lessonDefs.map(d=>lesson(d.title,d.objective,d.grammar,d.fresh.map(i=>vocab[i].id),d.review.map(i=>vocab[i].id),[
  ...d.fresh.map(i=>tr(vocab[i],'Practica «'+vocab[i].esp+'» en una frase.')),
  ...d.review.map(i=>tr(vocab[i],'Recupera «'+vocab[i].esp+'» sin mirar.')),
  {vocabId:vocab[d.fresh[0]].id,type:'mc',prompt:'Elige el sentido adecuado de «'+vocab[d.fresh[0]].target+'» en contexto.',options:[vocab[d.fresh[0]].esp,vocab[(d.fresh[0]+1)%12].esp,vocab[(d.fresh[0]+2)%12].esp],answer:0,explanation:'Comprueba el significado de la expresión en contexto.'}
 ]));
 const exercises=[
  ...[0,1,2,3].map(i=>tr(vocab[i],'Traduce «'+vocab[i].esp+'».')),
  mc(4,vocab[5].esp,vocab[6].esp),mc(5,vocab[6].esp,vocab[7].esp),mc(6,vocab[7].esp,vocab[8].esp),mc(7,vocab[8].esp,vocab[9].esp),
  ...[0,3,6,9].map(order),
  ...writes.map(([i,p,h,a])=>write(i,p,h,a))
 ];
 return {unitNumber:number,id:'it_b1_u'+number,title,desc,grammar,trap,vocab,lessons,exercises};
};
const unit9=makeUnit(9,'Personas, lugares y objetos relacionados','Relaciona personas, lugares, objetos y hechos mediante frases relativas claras, indicando la relación que existe entre ellos.','Che introduce una relativa sin preposición; cui aparece normalmente después de una preposición: in cui, con cui, di cui, a cui. El antecedente indica a quién o a qué se refiere la relativa.','No elimines la preposición que exige la relación: il collega con cui lavoro, il tema di cui parliamo. No uses cui directamente como sujeto sin preposición.',[
['la persona che','la persona que','La persona che lavora con me parla tre lingue.','La persona que trabaja conmigo habla tres idiomas.'],
['il luogo in cui','el lugar en el que','Il luogo in cui ci siamo incontrati è vicino alla stazione.','El lugar en el que nos conocimos está cerca de la estación.'],
['il motivo per cui','el motivo por el que','Non capisco il motivo per cui hai cambiato idea.','No entiendo el motivo por el que cambiaste de opinión.'],
['un collega con cui','un compañero con quien','Ho un collega con cui posso parlare apertamente.','Tengo un compañero con quien puedo hablar abiertamente.'],
['il libro di cui','el libro del que','Il libro di cui mi hai parlato è interessante.','El libro del que me hablaste es interesante.'],
['la città in cui','la ciudad en la que','Bologna è la città in cui ho studiato.','Bolonia es la ciudad en la que estudié.'],
['il progetto a cui','el proyecto al que','Il progetto a cui partecipiamo richiede tempo.','El proyecto en el que participamos requiere tiempo.'],
['la cosa che','la cosa que','La cosa che preferisco è lavorare in gruppo.','La cosa que prefiero es trabajar en grupo.'],
['il momento in cui','el momento en que','Ricordo il momento in cui abbiamo ricevuto la notizia.','Recuerdo el momento en que recibimos la noticia.'],
['il tema di cui','el tema del que','Il tema di cui discutiamo è importante per tutti.','El tema del que hablamos es importante para todos.'],
['la persona a cui','la persona a la que','La persona a cui ho scritto non ha ancora risposto.','La persona a la que escribí todavía no ha respondido.'],
['il quartiere in cui','el barrio en el que','Il quartiere in cui abito è tranquillo e ben collegato.','El barrio en el que vivo es tranquilo y está bien comunicado.']
],[
{title:'Lección 1: Identificar personas y cosas',objective:'Une una persona o una cosa con la información que la describe.',grammar:'Che introduce la relativa y puede funcionar como sujeto u objeto: la persona che lavora, la cosa che preferisco.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Relacionar lugares y motivos',objective:'Explica dónde ocurre algo y por qué sucede.',grammar:'In cui expresa lugar o tiempo; per cui introduce el motivo o la razón.',fresh:[3,4],review:[0]},
{title:'Lección 3: Hablar de ciudades y proyectos',objective:'Describe una ciudad o un proyecto mediante una relativa.',grammar:'La preposición depende de la relación: la città in cui, il progetto a cui; conserva la preposición necesaria.',fresh:[5,6],review:[1,2,3]},
{title:'Lección 4: Recordar hechos y temas',objective:'Identifica un momento y desarrolla el tema de una conversación.',grammar:'Il momento in cui sitúa un hecho; il tema di cui presenta aquello de lo que se habla.',fresh:[7,8],review:[3,4,5,6]},
{title:'Lección 5: Integrar personas y lugares',objective:'Combina información sobre personas, lugares y relaciones en una explicación breve.',grammar:'La persona a cui requiere la preposición a; il quartiere in cui conserva in para indicar el lugar.',fresh:[9,10,11],review:[6,7,8]}
],[
[1,'Describe un lugar importante y explica qué ocurre allí.','Usa il luogo in cui y añade dos detalles concretos.','Il luogo in cui sono cresciuto è piccolo, ma offre molte opportunità.'],
[4,'Habla de un libro del que alguien te habló.','Incluye il libro di cui y explica por qué te interesa.','Il libro di cui mi hai parlato sembra interessante e vorrei leggerlo presto.'],
[7,'Explica qué actividad prefieres hacer con otras personas.','Usa la cosa che y una razón.','La cosa che preferisco è organizzare il lavoro insieme agli altri.'],
[10,'Describe a una persona a la que escribiste recientemente.','Usa la persona a cui y cuenta qué ocurrió después.','La persona a cui ho scritto mi ha risposto questa mattina.']
]);
const unit10=makeUnit(10,'Cantidad, identidad y ausencia','Expresa cantidades imprecisas, personas no identificadas y ausencia de elementos con indefinidos frecuentes.','Ogni y qualche van seguidos de un sustantivo singular; ciascuno y ognuno concuerdan en singular. Alcuni introduce un plural; qualcuno, qualcosa y niente son formas pronominales. Qualsiasi y qualunque suelen preceder a un sustantivo singular; nessuno concuerda con el nombre al que acompaña.','No uses qualche con un sustantivo plural ni ognuno con un verbo plural. Distingue qualcuno (persona) de qualcosa (cosa).',[
['ogni partecipante','cada participante','Ogni partecipante deve leggere le istruzioni prima di iniziare.','Cada participante debe leer las instrucciones antes de empezar.'],
['ciascuno di noi','cada uno de nosotros','Ciascuno di noi ha un compito preciso nel progetto.','Cada uno de nosotros tiene una tarea precisa en el proyecto.'],
['qualche proposta','alguna propuesta / unas cuantas propuestas','Abbiamo ricevuto qualche proposta interessante durante la riunione.','Recibimos algunas propuestas interesantes durante la reunión.'],
['nessuno dei due','ninguno de los dos','Nessuno dei due conosceva la risposta corretta.','Ninguno de los dos conocía la respuesta correcta.'],
['alcuni colleghi','algunos compañeros','Alcuni colleghi preferiscono lavorare da casa.','Algunos compañeros prefieren trabajar desde casa.'],
['qualcuno di fiducia','alguien de confianza','Vorrei parlare con qualcuno di fiducia prima di decidere.','Quisiera hablar con alguien de confianza antes de decidir.'],
['qualcosa di utile','algo útil','Possiamo trovare qualcosa di utile nel rapporto.','Podemos encontrar algo útil en el informe.'],
['niente di urgente','nada urgente','Oggi non c’è niente di urgente da fare.','Hoy no hay nada urgente que hacer.'],
['qualunque scelta','cualquier elección','Qualunque scelta richiede attenzione e un po’ di tempo.','Cualquier elección requiere atención y algo de tiempo.'],
['qualsiasi problema','cualquier problema','Puoi chiamarmi per qualsiasi problema durante il viaggio.','Puedes llamarme por cualquier problema durante el viaje.'],
['ognuno ha','cada uno tiene','Ognuno ha il diritto di esprimere la propria opinione.','Cada uno tiene derecho a expresar su propia opinión.'],
['nessun motivo','ningún motivo','Non c’è nessun motivo per preoccuparsi adesso.','No hay ningún motivo para preocuparse ahora.']
],[
{title:'Lección 1: Hablar de cada persona',objective:'Describe reglas y responsabilidades que se aplican a cada integrante.',grammar:'Ogni + sustantivo singular: ogni partecipante. Ciascuno di noi funciona como pronombre y exige verbo en singular.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Personas y grupos no identificados',objective:'Habla de algunos integrantes y de una persona sin identificar.',grammar:'Alcuni acompaña un sustantivo plural; qualcuno se refiere a una persona y puede llevar un complemento con di.',fresh:[3,4,5],review:[0]},
{title:'Lección 3: Algo y nada',objective:'Expresa la existencia de algo útil o la ausencia de algo urgente.',grammar:'Qualcosa y niente son pronombres neutros; con un adjetivo se usa di: qualcosa di utile, niente di urgente.',fresh:[6,7],review:[1,2]},
{title:'Lección 4: Cualquier opción o problema',objective:'Habla de opciones abiertas y situaciones posibles.',grammar:'Qualunque y qualsiasi preceden normalmente a un sustantivo singular: qualunque scelta, qualsiasi problema.',fresh:[8,9],review:[3,4,5]},
{title:'Lección 5: Todos y ninguno',objective:'Resume responsabilidades individuales y expresa que no existe una razón.',grammar:'Ognuno se refiere a cada persona y concuerda en singular; nessun acompaña un nombre masculino singular.',fresh:[10,11],review:[6,7,8,9]}
],[
[0,'Explica qué debe hacer cada participante antes de comenzar.','Usa ogni partecipante y una instrucción concreta.','Ogni partecipante deve leggere le istruzioni prima di iniziare l’attività.'],
[4,'Describe cómo trabajan algunos compañeros.','Usa alcuni colleghi y explica una preferencia.','Alcuni colleghi preferiscono lavorare in gruppo perché possono condividere le idee.'],
[7,'Explica qué cosas no son urgentes hoy.','Usa niente di urgente y una consecuencia.','Oggi non c’è niente di urgente, quindi possiamo finire il lavoro con calma.'],
[10,'Explica qué derecho tiene cada persona en una reunión.','Usa ognuno ha y una opinión.','Ognuno ha il diritto di esprimere la propria opinione durante la riunione.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1=root.GUARDI_CURRICULUM_BLOCKS.it.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1['09-10']={units:[unit9,unit10]};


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

const currentB1Block=root.GUARDI_CURRICULUM_BLOCKS.it.B1['09-10'];
ensureItalianB1LessonPractice(currentB1Block.units);

})(typeof window!=='undefined'?window:globalThis);
