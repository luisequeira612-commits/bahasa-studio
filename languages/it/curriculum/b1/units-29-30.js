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
const unit29=make(29,'Notizie e informazione','Comprendi e racconta notizie, distingui fatti e opinioni, valuta l’affidabilità delle fonti e riferisci informazioni senza presentare voci o supposizioni come fatti.','Per introdurre una fonte: secondo..., stando a..., da quanto riferito da... Per distinguere certezza e cautela: è stato confermato che, sembra che, non è ancora chiaro se. Per riportare informazioni: riferire che, sostenere che, precisare che + indicativo; per esprimere dubbio o possibilità: potrebbe trattarsi di + nome; sembra che + congiuntivo (Sembra che la notizia sia attendibile); non si può escludere che + congiuntivo (Non si può escludere che i dati siano incompleti). Dopo sembra che e non si può escludere che, usa il congiuntivo quando la frase esprime incertezza.  Usa connettivi di causa, contrasto e conseguenza per ricostruire il contesto.','Distingui una notizia verificata da una voce non confermata. Un titolo può essere fuorviante anche quando contiene un elemento vero. Attribuisci le dichiarazioni alla fonte e non trasformare una possibilità in una certezza.',[
['consultare una fonte attendibile','consultar una fuente fiable','Prima di condividere la notizia, è importante consultare una fonte attendibile.','Antes de compartir la noticia, es importante consultar una fuente fiable.'],
['verificare una notizia prima di diffonderla','verificar una noticia antes de difundirla','La redazione verifica una notizia prima di diffonderla.','La redacción verifica una noticia antes de difundirla.'],
['distinguere i fatti dalle opinioni','distinguir los hechos de las opiniones','Per capire il dibattito bisogna distinguere i fatti dalle opinioni.','Para entender el debate hay que distinguir los hechos de las opiniones.'],
['un titolo può risultare fuorviante','un titular puede resultar engañoso','Un titolo può risultare fuorviante se omette una parte importante del contesto.','Un titular puede resultar engañoso si omite una parte importante del contexto.'],
['riportare una dichiarazione senza modificarne il senso','reproducir una declaración sin cambiar su sentido','Il giornale deve riportare una dichiarazione senza modificarne il senso.','El periódico debe reproducir una declaración sin cambiar su sentido.'],
['smentire una voce non confermata','desmentir un rumor no confirmado','L’organizzazione ha deciso di smentire una voce non confermata.','La organización decidió desmentir un rumor no confirmado.'],
['aggiornare le informazioni quando emergono nuovi dati','actualizar la información cuando aparecen nuevos datos','Il sito aggiorna le informazioni quando emergono nuovi dati.','El sitio actualiza la información cuando aparecen nuevos datos.'],
['confrontare più resoconti dello stesso evento','comparar varios relatos del mismo acontecimiento','È utile confrontare più resoconti dello stesso evento.','Es útil comparar varios relatos del mismo acontecimiento.'],
['ricostruire il contesto di una notizia','reconstruir el contexto de una noticia','I giornalisti cercano di ricostruire il contesto di una notizia.','Los periodistas intentan reconstruir el contexto de una noticia.'],
['attribuire un’informazione alla fonte originale','atribuir una información a la fuente original','Nel testo bisogna attribuire un’informazione alla fonte originale.','En el texto hay que atribuir una información a la fuente original.'],
['una notizia è stata confermata da più fonti indipendenti','una noticia ha sido confirmada por varias fuentes independientes','La notizia è stata confermata da più fonti indipendenti.','La noticia ha sido confirmada por varias fuentes independientes.'],
['spiegare perché un dato non è ancora conclusivo','explicar por qué un dato todavía no es concluyente','Il portavoce ha spiegato perché un dato non è ancora conclusivo.','El portavoz explicó por qué un dato todavía no es concluyente.']
],[
{t:'Lección 1: Localizar la fuente y el origen',o:'Identificar quién comunica una información y valorar la fiabilidad de la fuente.',g:'Secondo, stando a y da quanto riferito da atribuyen la información; consultare una fonte attendibile describe una comprobación previa.',f:[0,1],r:[]},
{t:'Lección 2: Separar hechos y opiniones',o:'Distinguir datos, comentarios y titulares que pueden omitir contexto.',g:'Distinguere i fatti dalle opinioni; può risultare + adjetivo expresa una valoración prudente.',f:[2,3],r:[0,1]},
{t:'Lección 3: Citar y corregir información',o:'Reproducir declaraciones con fidelidad y aclarar rumores no confirmados.',g:'Riportare una dichiarazione y smentire una voce; conserva el sentido y atribuye cada afirmación.',f:[4,5],r:[2,3]},
{t:'Lección 4: Actualizar y contrastar',o:'Comparar versiones y actualizar una noticia cuando aparece información nueva.',g:'Quando introduce el momento de la actualización; confrontare più resoconti permite contrastar versiones.',f:[6,7],r:[4,5]},
{t:'Lección 5: Reconstruir y explicar el contexto',o:'Atribuir datos a su fuente y explicar límites de la información disponible.',g:'È stata confermata expresa una confirmación; sembra che + congiuntivo (Sembra che la fonte sia attendibile) y non si può escludere che + congiuntivo (Non si può escludere che i dati siano incompleti) presentan hipótesis o incertidumbre.',f:[8,9,10,11],r:[6,7]}
],[
[8,'Explica por qué es necesario reconstruir el contexto de una noticia.','Usa ricostruire il contesto di una notizia y una razón.','È importante ricostruire il contesto di una notizia per capire le cause e non fermarsi al solo titolo.'],
[9,'Describe cómo atribuir correctamente una información.','Usa attribuire un’informazione alla fonte originale.','In un articolo bisogna attribuire un’informazione alla fonte originale e indicare chiaramente da dove proviene.'],
[10,'Explica cómo presentar una noticia confirmada.','Usa confermata da più fonti indipendenti.','La notizia è stata confermata da più fonti indipendenti, quindi può essere riportata indicando le fonti consultate.'],
[11,'Explica por qué algunos datos no permiten ancora una conclusión.','Usa spiegare perché un dato non è ancora conclusivo.','È necessario spiegare perché un dato non è ancora conclusivo e attendere ulteriori informazioni prima di formulare una valutazione.']
]);
const unit30=make(30,'Comunicazione digitale responsabile','Partecipa a scambi online con rispetto, protegge i dati personali, riconosce messaggi sospetti e valuta come condividere contenuti e immagini in modo responsabile.','Per dare consigli: sarebbe meglio, conviene, è opportuno + infinito. Per indicare condizioni: prima di + infinito; nel caso in cui + congiuntivo (Nel caso in cui riceviate un messaggio sospetto, non aprite il collegamento); a patto che + congiuntivo (Puoi condividere l’immagine a patto che tu abbia il consenso). Con se, scegli il modo secondo il grado di realtà e il significato della condizione. Per descrivere regole generali: si dovrebbe, bisogna e non è consentito. Per esprimere una reazione: nonostante il disaccordo, da un lato..., dall’altro... e a patto che.','Distingui dati personali da credenziali di accesso. Un messaggio urgente non è automaticamente autentico: controlla mittente e contesto prima di aprire collegamenti. Il dissenso non giustifica insulti o la diffusione di dati altrui.',[
['proteggere i propri dati personali','proteger los propios datos personales','È importante proteggere i propri dati personali anche quando si usano servizi gratuiti.','Es importante proteger los propios datos personales incluso cuando se utilizan servicios gratuitos.'],
['controllare il mittente di un messaggio sospetto','comprobar el remitente de un mensaje sospechoso','Prima di rispondere, conviene controllare il mittente di un messaggio sospetto.','Antes de responder, conviene comprobar el remitente de un mensaje sospechoso.'],
['non condividere le credenziali di accesso','no compartir las credenciales de acceso','Non bisogna condividere le credenziali di accesso con altre persone.','No se deben compartir las credenciales de acceso con otras personas.'],
['regolare le impostazioni della privacy','configurar los ajustes de privacidad','Ogni utente può regolare le impostazioni della privacy del proprio profilo.','Cada usuario puede configurar los ajustes de privacidad de su perfil.'],
['citare la fonte originale di un contenuto','citar la fuente original de un contenido','Quando si ripubblica un testo, è corretto citare la fonte originale di un contenuto.','Cuando se vuelve a publicar un texto, es correcto citar la fuente original de un contenido.'],
['segnalare un contenuto offensivo','denunciar un contenido ofensivo','Gli utenti possono segnalare un contenuto offensivo senza iniziare una discussione aggressiva.','Los usuarios pueden denunciar un contenido ofensivo sin iniciar una discusión agresiva.'],
['partecipare a una discussione con rispetto','participar en una conversación con respeto','Si può partecipare a una discussione con rispetto anche quando le opinioni sono diverse.','Se puede participar en una conversación con respeto incluso cuando las opiniones son diferentes.'],
['verificare il contesto prima di condividere un’immagine','comprobar el contexto antes de compartir una imagen','È meglio verificare il contesto prima di condividere un’immagine.','Es mejor comprobar el contexto antes de compartir una imagen.'],
['limitare la diffusione di informazioni private','limitar la difusión de información privada','Bisogna limitare la diffusione di informazioni private, soprattutto se riguardano altre persone.','Hay que limitar la difusión de información privada, sobre todo si afecta a otras personas.'],
['usare un linguaggio rispettoso nei commenti','utilizar un lenguaje respetuoso en los comentarios','Un linguaggio rispettoso nei commenti rende lo scambio più costruttivo.','Un lenguaje respetuoso en los comentarios hace que el intercambio sea más constructivo.'],
['riconoscere i tentativi di frode online','reconocer los intentos de fraude en línea','È utile riconoscere i tentativi di frode online prima di fornire qualsiasi dato.','Es útil reconocer los intentos de fraude en línea antes de proporcionar cualquier dato.'],
['gestire un disaccordo senza attaccare gli altri','gestionar un desacuerdo sin atacar a los demás','Si può gestire un disaccordo senza attaccare gli altri e spiegando il proprio punto di vista.','Se puede gestionar un desacuerdo sin atacar a los demás y explicando el propio punto de vista.']
],[
{t:'Lección 1: Cuidar los datos personales',o:'Describir prácticas básicas para proteger la información personal.',g:'Proteggere i propri dati y non condividere + nombre expresan medidas; bisogna + infinitivo presenta una regla general.',f:[0,1],r:[]},
{t:'Lección 2: Reconocer mensajes y riesgos',o:'Comprobar remitentes y evitar compartir credenciales ante mensajes sospechosos.',g:'Prima di + infinitivo indica una acción previa; conviene y è meglio introducen recomendaciones.',f:[2,3],r:[0,1]},
{t:'Lección 3: Compartir contenidos con atribución',o:'Citar fuentes y denunciar contenidos que vulneran las normas.',g:'Quando si ripubblica introduce una situación; segnalare un contenuto describe una acción de moderación.',f:[4,5],r:[2,3]},
{t:'Lección 4: Dialogar y compartir imágenes',o:'Participar con respeto y comprobar el contexto antes de difundir imágenes.',g:'Anche quando expresa concesión; prima di condividere señala una comprobación previa. Nel caso in cui + congiuntivo (Nel caso in cui riceviate un messaggio sospetto...) y a patto che + congiuntivo (a patto che tu abbia il consenso) introducen condiciones.',f:[6,7],r:[4,5]},
{t:'Lección 5: Proteger la privacidad y resolver desacuerdos',o:'Limitar la difusión de datos, reconocer fraudes y gestionar desacuerdos sin ataques.',g:'Bisogna y è utile + infinitivo expresan necesidad o utilidad; senza + infinitivo indica cómo evitar una conducta.',f:[8,9,10,11],r:[6,7]}
],[
[8,'Explica por qué conviene limitar la difusión de información privada.','Usa limitare la diffusione di informazioni private.','È importante limitare la diffusione di informazioni private, perché possono riguardare anche persone che non hanno dato il consenso.'],
[9,'Describe cómo mantener un tono adecuado en una conversación online.','Usa un linguaggio rispettoso nei commenti.','È meglio usare un linguaggio rispettoso nei commenti e spiegare le proprie ragioni senza offendere gli altri.'],
[10,'Explica cómo reconocer un posible fraude en línea.','Usa riconoscere i tentativi di frode online.','Bisogna riconoscere i tentativi di frode online controllando il mittente e non fornendo dati personali in risposta a richieste inattese.'],
[11,'Propón una forma de resolver un desacuerdo online.','Usa gestire un disaccordo senza attaccare gli altri.','Si può gestire un disaccordo senza attaccare gli altri, ascoltando le ragioni altrui e spiegando il proprio punto di vista.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1=root.GUARDI_CURRICULUM_BLOCKS.it.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1['29-30']={units:[unit29,unit30]};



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

const currentB1Block=root.GUARDI_CURRICULUM_BLOCKS.it.B1['29-30'];
ensureItalianB1LessonPractice(currentB1Block.units);


})(typeof window!=='undefined'?window:globalThis);
