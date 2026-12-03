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
const unit37=make(37,'Emozioni e gestione delle situazioni difficili','Descrivi reazioni emotive in situazioni quotidiane, distingui fatti e interpretazioni e spiega quali strategie possono aiutare a rispondere con maggiore calma e consapevolezza.','Per descrivere azioni simultanee: mentre + indicativo e gerundio. Per indicare un’azione evitata: senza + infinito. Per formulare ipotesi e consigli: se + imperfetto congiuntivo e condizionale presente. Per esprimere concessione: sebbene + congiuntivo e anche se + indicativo/congiuntivo secondo il significato.','Distingui ciò che è accaduto dall’interpretazione personale e dall’emozione provata. Le strategie descritte sono esempi di comunicazione quotidiana, non indicazioni cliniche; evita di presentare una reazione come universale.',[
['riconoscere un’emozione prima di reagire','reconocer una emoción antes de reaccionar','A volte è utile riconoscere un’emozione prima di reagire.','A veces es útil reconocer una emoción antes de reaccionar.'],
['reagire in modo impulsivo','reaccionar de manera impulsiva','Quando siamo stanchi, possiamo reagire in modo impulsivo.','Cuando estamos cansados, podemos reaccionar de manera impulsiva.'],
['prendersi del tempo per riflettere','tomarse un tiempo para reflexionar','Prima di rispondere, preferisco prendermi del tempo per riflettere.','Antes de responder, prefiero tomarme un tiempo para reflexionar.'],
['esprimere la frustrazione senza alzare la voce','expresar la frustración sin levantar la voz','Si può esprimere la frustrazione senza alzare la voce.','Se puede expresar la frustración sin levantar la voz.'],
['gestire la pressione quotidiana','gestionar la presión cotidiana','Organizzare le priorità può aiutare a gestire la pressione quotidiana.','Organizar las prioridades puede ayudar a gestionar la presión cotidiana.'],
['sentirsi sopraffatti da troppi impegni','sentirse abrumado por demasiados compromisos','In certi periodi ci si può sentire sopraffatti da troppi impegni.','En ciertos periodos uno puede sentirse abrumado por demasiados compromisos.'],
['trovare un’attività che aiuti a rilassarsi','encontrar una actividad que ayude a relajarse','Camminare è un’attività che mi aiuta a rilassarmi.','Caminar es una actividad que me ayuda a relajarme.'],
['affrontare una situazione stressante','afrontar una situación estresante','È più facile affrontare una situazione stressante quando si hanno informazioni chiare.','Es más fácil afrontar una situación estresante cuando se tiene información clara.'],
['mantenere la calma in un momento difficile','mantener la calma en un momento difícil','Durante la riunione ha cercato di mantenere la calma in un momento difficile.','Durante la reunión intentó mantener la calma en un momento difícil.'],
['distinguere un fatto da un’interpretazione','distinguir un hecho de una interpretación','Prima di discutere, conviene distinguere un fatto da un’interpretazione.','Antes de discutir, conviene distinguir un hecho de una interpretación.'],
['cambiare prospettiva per comprendere l’altra persona','cambiar de perspectiva para comprender a la otra persona','A volte cambiare prospettiva aiuta a comprendere l’altra persona.','A veces cambiar de perspectiva ayuda a comprender a la otra persona.'],
['chiedere un momento di pausa prima di continuare','pedir un momento de pausa antes de continuar','Se la conversazione diventa troppo tesa, possiamo chiedere un momento di pausa prima di continuare.','Si la conversación se vuelve demasiado tensa, podemos pedir un momento de pausa antes de continuar.']
],[
{t:'Lección 1: Reconocer las reacciones',o:'Identificar una emoción y describir cómo puede influir en una respuesta.',g:'Prima di + infinitivo sitúa una acción previa; potere + infinitivo presenta una posibilidad, no una regla universal.',f:[0,1],r:[]},
{t:'Lección 2: Tomarse tiempo para responder',o:'Explicar cómo una pausa puede ayudar a pensar antes de contestar.',g:'Preferire di + infinitivo expresa preferencia; prendersi del tempo indica una decisión consciente.',f:[2,3],r:[0,1]},
{t:'Lección 3: Gestionar la presión cotidiana',o:'Describir compromisos, prioridades y momentos de sobrecarga.',g:'Può aiutare a + infinitivo expresa utilidad; ci si può sentire es una construcción impersonal con si.',f:[4,5],r:[2,3]},
{t:'Lección 4: Elegir estrategias personales',o:'Hablar de actividades y recursos cotidianos para afrontar una situación difícil.',g:'Che + congiuntivo aparece en una relativa con antecedente no específico; quando + indicativo sitúa una circunstancia habitual.',f:[6,7],r:[4,5]},
{t:'Lección 5: Mantener el diálogo y cambiar de perspectiva',o:'Distinguir hechos de interpretaciones y proponer pausas o cambios de perspectiva.',g:'Cercare di + infinitivo expresa esfuerzo; se la conversazione diventa... introduce una condición posible.',f:[8,9,10,11],r:[6,7]}
],[
[8,'Explica qué harías para mantener una conversación difícil en un tono respetuoso.','Usa mantenere la calma in un momento difficile.','Cercherei di mantenere la calma in un momento difficile, ascoltando l’altra persona e chiedendo chiarimenti.'],
[9,'Describe por qué es útil distinguir hechos e interpretaciones.','Usa distinguere un fatto da un’interpretazione.','È utile distinguere un fatto da un’interpretazione, perché la stessa situazione può essere percepita in modi diversi.'],
[10,'Explica cómo cambiar de perspectiva puede ayudar en un desacuerdo.','Usa cambiare prospettiva per comprendere l’altra persona.','Cambiare prospettiva può aiutare a comprendere l’altra persona e a trovare una soluzione più equilibrata.'],
[11,'Propón una forma de continuar una conversación demasiado tensa.','Usa chiedere un momento di pausa prima di continuare.','Se la conversazione diventa troppo tesa, potremmo chiedere un momento di pausa prima di continuare con maggiore tranquillità.']
]);
const unit38=make(38,'Famiglia e generazioni','Confronta abitudini ed esperienze di generazioni diverse, descrivi responsabilità familiari, racconta cambiamenti nella vita domestica e presenta opinioni rispettose delle scelte individuali.','Per confrontare esperienze: mentre, invece, rispetto a e a differenza di. Per riferire cambiamenti nel tempo: un tempo, oggi, nel corso degli anni e ormai. Per esprimere necessità e possibilità: occuparsi di, essere in grado di e avere la possibilità di. Per introdurre una concessione: benché + congiuntivo e nonostante + nome.','Evita generalizzazioni sulle generazioni: le abitudini variano anche in base alle esperienze individuali e al contesto. Distingui l’aiuto offerto da una persona dall’obbligo di assumersi da sola tutte le responsabilità familiari.',[
['condividere le responsabilità tra generazioni','compartir las responsabilidades entre generaciones','In una famiglia è importante condividere le responsabilità tra generazioni.','En una familia es importante compartir las responsabilidades entre generaciones.'],
['occuparsi di un familiare anziano','cuidar de un familiar mayor','Alcuni parenti si alternano per occuparsi di un familiare anziano.','Algunos familiares se turnan para cuidar de un familiar mayor.'],
['trasmettere una tradizione di famiglia','transmitir una tradición familiar','I nonni amano trasmettere una tradizione di famiglia ai più giovani.','A los abuelos les gusta transmitir una tradición familiar a los más jóvenes.'],
['confrontare le abitudini di generazioni diverse','comparar los hábitos de distintas generaciones','È interessante confrontare le abitudini di generazioni diverse.','Es interesante comparar los hábitos de distintas generaciones.'],
['mantenere i contatti con i parenti che vivono lontano','mantener el contacto con los familiares que viven lejos','Le videochiamate aiutano a mantenere i contatti con i parenti che vivono lontano.','Las videollamadas ayudan a mantener el contacto con los familiares que viven lejos.'],
['prendere decisioni insieme ai familiari','tomar decisiones junto con los familiares','Per una scelta importante, preferiamo prendere decisioni insieme ai familiari.','Para una decisión importante, preferimos tomar decisiones junto con los familiares.'],
['conciliare gli impegni di lavoro con quelli familiari','conciliar los compromisos laborales con los familiares','Non sempre è facile conciliare gli impegni di lavoro con quelli familiari.','No siempre es fácil conciliar los compromisos laborales con los familiares.'],
['sostenere l’autonomia dei figli adulti','apoyar la autonomía de los hijos adultos','I genitori possono sostenere l’autonomia dei figli adulti senza decidere al loro posto.','Los padres pueden apoyar la autonomía de los hijos adultos sin decidir en su lugar.'],
['raccontare come è cambiata la vita familiare','contar cómo ha cambiado la vida familiar','Mia zia racconta spesso come è cambiata la vita familiare negli ultimi decenni.','Mi tía cuenta a menudo cómo ha cambiado la vida familiar en las últimas décadas.'],
['rispettare scelte diverse all’interno della famiglia','respetar decisiones distintas dentro de la familia','Anche quando non siamo d’accordo, dobbiamo rispettare scelte diverse all’interno della famiglia.','Incluso cuando no estamos de acuerdo, debemos respetar decisiones distintas dentro de la familia.'],
['organizzare un incontro tra parenti che abitano in città diverse','organizar un encuentro entre familiares que viven en distintas ciudades','Ogni estate cerchiamo di organizzare un incontro tra parenti che abitano in città diverse.','Cada verano intentamos organizar un encuentro entre familiares que viven en distintas ciudades.'],
['affrontare un cambiamento nel nucleo familiare','afrontar un cambio en la estructura familiar','Un trasferimento può richiedere tempo per affrontare un cambiamento nel nucleo familiare.','Una mudanza puede requerir tiempo para afrontar un cambio en la estructura familiar.']
],[
{t:'Lección 1: Compartir responsabilidades',o:'Describir cómo se distribuyen las responsabilidades familiares entre generaciones.',g:'È importante + infinitivo expresa valoración; occuparsi di + nombre indica una responsabilidad concreta.',f:[0,1],r:[]},
{t:'Lección 2: Transmitir costumbres',o:'Hablar de tradiciones y comparar hábitos familiares de distintas generaciones.',g:'Amare + infinitivo expresa una preferencia; confrontare A con B permite comparar experiencias.',f:[2,3],r:[0,1]},
{t:'Lección 3: Mantener vínculos a distancia',o:'Explicar cómo mantener el contacto y tomar decisiones compartidas.',g:'Aiutare a + infinitivo expresa una función; preferire di + infinitivo indica una elección.',f:[4,5],r:[2,3]},
{t:'Lección 4: Conciliar trabajo y familia',o:'Describir dificultades de organización y apoyar la autonomía personal.',g:'Non sempre è facile + infinitivo introduce una dificultad; senza + infinitivo expresa una condición que se evita.',f:[6,7],r:[4,5]},
{t:'Lección 5: Cambios y diversidad familiar',o:'Relatar cambios en la vida familiar y respetar decisiones diferentes.',g:'Raccontare come + indicativo introduce una explicación; anche quando y benché permiten expresar concesión.',f:[8,9,10,11],r:[6,7]}
],[
[8,'Describe un cambio que haya transformado la vida familiar.','Usa raccontare come è cambiata la vita familiare.','Si può raccontare come è cambiata la vita familiare negli ultimi anni, per esempio grazie alla tecnologia e a nuovi orari di lavoro.'],
[9,'Explica cómo respetarías una decisión familiar con la que no estás de acuerdo.','Usa rispettare scelte diverse all’interno della famiglia.','Anche quando non condivido una decisione, cerco di rispettare scelte diverse all’interno della famiglia e di ascoltare le ragioni degli altri.'],
[10,'Propón una manera de reunir a familiares que viven lejos.','Usa organizzare un incontro tra parenti che abitano in città diverse.','Si potrebbe organizzare un incontro tra parenti che abitano in città diverse, scegliendo una data adatta a tutti.'],
[11,'Explica cómo acompañar a una familia durante un cambio importante.','Usa affrontare un cambiamento nel nucleo familiare.','Per affrontare un cambiamento nel nucleo familiare, è utile parlare apertamente delle difficoltà e condividere le responsabilità.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1=root.GUARDI_CURRICULUM_BLOCKS.it.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1['37-38']={units:[unit37,unit38]};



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

const currentB1Block=root.GUARDI_CURRICULUM_BLOCKS.it.B1['37-38'];
ensureItalianB1LessonPractice(currentB1Block.units);


})(typeof window!=='undefined'?window:globalThis);
