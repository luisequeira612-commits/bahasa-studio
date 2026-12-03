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
const unit27=make(27,'Stili di vita e abitudini','Confronta le abitudini quotidiane, racconta come cambia il proprio ritmo di vita e spiega vantaggi e difficoltà nel trovare un equilibrio tra impegni e tempo personale.','Per descrivere le abitudini: di solito, essere abituato a + nome/infinito, tendere a + infinito e cercare di + infinito. Per parlare di cambiamento: da quando, prima..., adesso..., poco alla volta e riuscire a + infinito. Per confrontare stili di vita: più/meno... di, tanto... quanto e mentre. Per valutare: da una parte..., dall’altra..., il vantaggio è che..., la difficoltà consiste nel...','Distingui essere abituato a (avere una consuetudine) da essere solito + infinito. Dopo abituato a, il verbo resta all’infinito: sono abituato a camminare. Usa prima/adesso per rendere chiaro il cambiamento e non presentare una preferenza personale come regola generale.',[
['avere uno stile di vita equilibrato','tener un estilo de vida equilibrado','Cerco di avere uno stile di vita equilibrato anche nei periodi più impegnativi.','Intento tener un estilo de vida equilibrado incluso en los periodos más exigentes.'],
['organizzare la giornata in anticipo','organizar el día con antelación','Organizzare la giornata in anticipo mi aiuta a gestire meglio gli impegni.','Organizar el día con antelación me ayuda a gestionar mejor los compromisos.'],
['essere abituato a fare una pausa','estar acostumbrado a hacer una pausa','Sono abituato a fare una pausa dopo alcune ore di lavoro.','Estoy acostumbrado a hacer una pausa después de algunas horas de trabajo.'],
['cambiare gradualmente le proprie abitudini','cambiar gradualmente los propios hábitos','Ho deciso di cambiare gradualmente le mie abitudini quotidiane.','He decidido cambiar gradualmente mis hábitos cotidianos.'],
['dedicare del tempo alle proprie passioni','dedicar tiempo a las propias aficiones','Nel fine settimana dedico del tempo alle mie passioni.','El fin de semana dedico tiempo a mis aficiones.'],
['riuscire a conciliare lavoro e vita personale','lograr conciliar el trabajo y la vida personal','Non è sempre facile riuscire a conciliare lavoro e vita personale.','No siempre es fácil lograr conciliar el trabajo y la vida personal.'],
['ridurre il tempo trascorso davanti allo schermo','reducir el tiempo pasado frente a la pantalla','Vorrei ridurre il tempo trascorso davanti allo schermo la sera.','Quisiera reducir el tiempo pasado frente a la pantalla por la noche.'],
['avere una routine meno frenetica','tener una rutina menos frenética','Da quando lavoro da casa, ho una routine meno frenetica.','Desde que trabajo desde casa, tengo una rutina menos frenética.'],
['trovare un equilibrio tra impegni e riposo','encontrar un equilibrio entre compromisos y descanso','È importante trovare un equilibrio tra impegni e riposo.','Es importante encontrar un equilibrio entre compromisos y descanso.'],
['rinunciare a un’abitudine poco utile','renunciar a un hábito poco útil','A volte bisogna rinunciare a un’abitudine poco utile per cambiare ritmo.','A veces hay que renunciar a un hábito poco útil para cambiar el ritmo.'],
['il vantaggio principale consiste nel risparmiare tempo','la principal ventaja consiste en ahorrar tiempo','Il vantaggio principale consiste nel risparmiare tempo senza rinunciare alle pause.','La principal ventaja consiste en ahorrar tiempo sin renunciar a las pausas.'],
['la difficoltà maggiore è mantenere la costanza','la mayor dificultad es mantener la constancia','La difficoltà maggiore è mantenere la costanza quando gli impegni aumentano.','La mayor dificultad es mantener la constancia cuando aumentan los compromisos.']
],[ 
{t:'Lección 1: Describir el propio estilo de vida',o:'Explicar cómo se organiza una jornada y valorar el equilibrio de las rutinas.',g:'Avere uno stile di vita introduce una descripción general; organizzare la giornata in anticipo expresa planificación.',f:[0,1],r:[]},
{t:'Lección 2: Hablar de hábitos y pausas',o:'Describir costumbres personales y cambios graduales.',g:'Essere abituato a + infinito expresa una costumbre adquirida; cambiare gradualmente indica un proceso.',f:[2,3],r:[0]},
{t:'Lección 3: Conciliar actividades y responsabilidades',o:'Explicar cómo se distribuye el tiempo entre trabajo, aficiones y responsabilidades.',g:'Dedicare tempo a + nombre y riuscire a + infinito; conciliare coordina dos ámbitos de la vida.',f:[4,5],r:[1,2]},
{t:'Lección 4: Evaluar el uso del tiempo',o:'Comparar hábitos y explicar una decisión para modificar una rutina.',g:'Ridurre il tempo trascorso y meno frenetica describen cambios; da quando introduce el punto de partida.',f:[6,7],r:[3,4]},
{t:'Lección 5: Explicar ventajas y dificultades',o:'Presentar un balance razonado de una rutina y de los cambios que requiere.',g:'Trovare un equilibrio, il vantaggio consiste nel y la difficoltà è permiten justificar una valoración.',f:[8,9,10,11],r:[5,6,7]}
],[
[7,'Compara tu rutina actual con una etapa anterior y explica qué ha cambiado.','Usa da quando..., prima..., adesso...','Da quando organizzo la giornata in anticipo, ho una routine meno frenetica e riesco a dedicare più tempo alle mie passioni.'],
[9,'Explica una costumbre que has decidido cambiar y por qué.','Usa rinunciare a un’abitudine y una razón.','Ho deciso di rinunciare a un’abitudine poco utile, perché voglio trovare un equilibrio migliore tra impegni e riposo.'],
[10,'Explica la principal ventaja y una dificultad de una rutina bien organizada.','Usa il vantaggio principale consiste nel... e la difficoltà maggiore è...','Il vantaggio principale consiste nel risparmiare tempo; la difficoltà maggiore è mantenere la costanza quando gli impegni aumentano.'],
[11,'Describe qué haces para mantener la constancia cuando tienes muchos compromisos.','Incluye una estrategia concreta y la expresión mantenere la costanza.','Quando ho molti impegni, organizzo la giornata in anticipo e cerco di fare pause regolari, perché la difficoltà maggiore è mantenere la costanza.']
]);
const unit28=make(28,'Ambiente e sostenibilità','Descrivi problemi ambientali vicini alla vita quotidiana, spiega cause e conseguenze e proponi azioni realistiche per usare le risorse in modo più responsabile.','Per parlare di ambiente: inquinamento, rifiuti, risorse naturali e aree verdi. Per spiegare cause e conseguenze: a causa di, perciò, di conseguenza e contribuire a + infinito. Per proporre soluzioni: sarebbe utile, si potrebbe, è necessario + infinito e per + infinito. Per parlare di comportamenti: ridurre, riutilizzare, separare e risparmiare.','Distingui riciclare (trasformare materiali) da riutilizzare (usare di nuovo un oggetto). A causa di introduce una causa, perciò una conseguenza. Evita promesse assolute: una singola azione può contribuire a ridurre un problema, ma non risolverlo da sola.',[
['ridurre gli sprechi di acqua e di energia','reducir el desperdicio de agua y energía','Possiamo ridurre gli sprechi di acqua e di energia con piccoli cambiamenti quotidiani.','Podemos reducir el desperdicio de agua y energía con pequeños cambios cotidianos.'],
['fare la raccolta differenziata','hacer la separación selectiva de residuos','Nel nostro edificio facciamo la raccolta differenziata ogni giorno.','En nuestro edificio hacemos la separación selectiva de residuos todos los días.'],
['risparmiare le risorse naturali','ahorrar los recursos naturales','Usare meno acqua aiuta a risparmiare le risorse naturali.','Usar menos agua ayuda a ahorrar los recursos naturales.'],
['limitare l’uso della plastica monouso','limitar el uso del plástico de un solo uso','Il comune invita i cittadini a limitare l’uso della plastica monouso.','El municipio invita a los ciudadanos a limitar el uso del plástico de un solo uso.'],
['utilizzare i mezzi pubblici per gli spostamenti','utilizar el transporte público para los desplazamientos','Molte persone utilizzano i mezzi pubblici per gli spostamenti quotidiani.','Muchas personas utilizan el transporte público para sus desplazamientos cotidianos.'],
['proteggere le aree verdi della città','proteger las zonas verdes de la ciudad','Proteggere le aree verdi della città migliora la qualità degli spazi comuni.','Proteger las zonas verdes de la ciudad mejora la calidad de los espacios comunes.'],
['l’inquinamento atmosferico aumenta nelle ore di punta','la contaminación atmosférica aumenta en las horas punta','L’inquinamento atmosferico aumenta nelle ore di punta a causa del traffico.','La contaminación atmosférica aumenta en las horas punta debido al tráfico.'],
['riutilizzare gli oggetti invece di buttarli','reutilizar los objetos en vez de tirarlos','Possiamo riutilizzare gli oggetti invece di buttarli subito.','Podemos reutilizar los objetos en vez de tirarlos inmediatamente.'],
['scegliere prodotti locali e di stagione','elegir productos locales y de temporada','Scegliere prodotti locali e di stagione può ridurre alcuni trasporti.','Elegir productos locales y de temporada puede reducir algunos transportes.'],
['promuovere iniziative per la tutela dell’ambiente','promover iniciativas para la protección del medioambiente','Le scuole possono promuovere iniziative per la tutela dell’ambiente.','Las escuelas pueden promover iniciativas para la protección del medioambiente.'],
['contribuire alla riduzione dei rifiuti','contribuir a la reducción de los residuos','Ogni famiglia può contribuire alla riduzione dei rifiuti.','Cada familia puede contribuir a la reducción de los residuos.'],
['proporre una soluzione concreta per il quartiere','proponer una solución concreta para el barrio','I residenti hanno proposto una soluzione concreta per il quartiere, così da migliorare la raccolta.','Los residentes han propuesto una solución concreta para mejorar la recogida del barrio.']
],[ 
{t:'Lección 1: Identificar acciones para cuidar los recursos',o:'Hablar del consumo de agua y energía y de cómo evitar desperdicios.',g:'Ridurre gli sprechi y risparmiare le risorse describen acciones; con possiamo + infinito se presentan posibilidades compartidas.',f:[0,1],r:[]},
{t:'Lección 2: Gestionar residuos y consumo',o:'Explicar la separación de residuos y la reducción de productos de un solo uso.',g:'Fare la raccolta differenziata y limitare l’uso di expresan medidas concretas; distingue reducir y reutilizar.',f:[2,3],r:[0]},
{t:'Lección 3: Movilidad y espacios urbanos',o:'Describir la relación entre transporte, contaminación y espacios verdes.',g:'Utilizzare i mezzi pubblici y proteggere le aree verdi; a causa di introduce la causa de un fenómeno.',f:[4,5],r:[1,2]},
{t:'Lección 4: Explicar causas y proponer alternativas',o:'Relacionar contaminación y hábitos cotidianos y proponer cambios realistas.',g:'Perciò y di conseguenza expresan resultado; riutilizzare y scegliere prodotti locales describen alternativas.',f:[6,7],r:[3,4]},
{t:'Lección 5: Participar en iniciativas ambientales',o:'Proponer una acción comunitaria y explicar cómo puede contribuir a mejorar el entorno.',g:'Promuovere iniziative y contribuire a + infinito; si potrebbe y sarebbe utile introducen propuestas prudentes.',f:[8,9,10,11],r:[5,6,7]}
],[
[10,'Explica cómo puede una familia contribuir a reducir los residuos.','Usa contribuire alla riduzione dei rifiuti y una acción concreta.','Ogni famiglia può contribuire alla riduzione dei rifiuti riutilizzando gli oggetti, separando i materiali e limitando gli imballaggi.'],
[7,'Propón una forma de reducir los residuos en casa.','Usa riutilizzare gli oggetti y una acción concreta.','A casa possiamo riutilizzare gli oggetti invece di buttarli subito e separare i materiali per fare la raccolta differenziata.'],
[9,'Propón una iniciativa ambiental para tu barrio y explica quién podría participar.','Usa promuovere iniziative per la tutela dell’ambiente.','Il quartiere potrebbe promuovere iniziative per la tutela dell’ambiente, coinvolgendo le scuole, le famiglie e i negozi della zona.'],
[11,'Describe una solución concreta para mejorar la gestión de residuos en tu barrio.','Usa proporre una soluzione concreta per il quartiere.','I residenti potrebbero proporre una soluzione concreta per il quartiere, organizzando punti di raccolta e incontri informativi per contribuire alla riduzione dei rifiuti.']
]);
// Explicit unit-level practice for the eleventh lexical item; keep the 16-exercise contract.
unit28.exercises[12]={vocabId:unit28.vocab[10].id,type:'write',prompt:'Spiega come una famiglia può contribuire a ridurre i rifiuti.',hint:'Usa contribuire alla riduzione dei rifiuti e cita un comportamento concreto.',modelAnswer:'Ogni famiglia può contribuire alla riduzione dei rifiuti riutilizzando gli oggetti, separando i materiali e limitando gli imballaggi.',explanation:'Il modello è una risposta possibile, non l’unica.'};
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1=root.GUARDI_CURRICULUM_BLOCKS.it.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1['27-28']={units:[unit27,unit28]};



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

const currentB1Block=root.GUARDI_CURRICULUM_BLOCKS.it.B1['27-28'];
ensureItalianB1LessonPractice(currentB1Block.units);


})(typeof window!=='undefined'?window:globalThis);
