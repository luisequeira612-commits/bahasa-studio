(function(root){
'use strict';
const make=(n,title,desc,grammar,trap,rows,defs,writes)=>{
 const vocab=rows.map((x,i)=>({id:'it_b1_u'+n+'_v'+String(i+1).padStart(2,'0'),target:x[0],esp:x[1],ex:x[2],exEsp:x[3],verification:{status:'not_checked',sources:[]}}));
 const tr=(i,p)=>({vocabId:vocab[i].id,type:'translate_es_target',prompt:p,answer:vocab[i].target,answerLanguage:'it',explanation:'Traduce conservando el sentido y el registro.'});
 const mc=(i,a,b)=>({vocabId:vocab[i].id,type:'mc',prompt:'¿Qué comunica «'+vocab[i].target+'» en este contexto?',options:[vocab[i].esp,a,b],answer:0,explanation:'Relaciona la expresión con la situación.'});
 const ord=i=>{const correctOrder=vocab[i].ex.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:vocab[i].id,type:'order',prompt:'Ordena las palabras para expresar «'+vocab[i].esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye una frase italiana natural.'};};
 const wr=(i,p,h,a)=>({vocabId:vocab[i].id,type:'write',prompt:p,hint:h,modelAnswer:a,explanation:'El modelo es una respuesta posible, no la única.'});
 const lessons=defs.map(d=>({title:d.t,objective:d.o,grammar:d.g,vocabIds:d.f.map(i=>vocab[i].id),reviewVocabIds:d.r.map(i=>vocab[i].id),exercises:[...d.f.map(i=>tr(i,'Practica «'+vocab[i].esp+'» en contexto.')),...d.r.map(i=>tr(i,'Recupera «'+vocab[i].esp+'» sin mirar.')),{vocabId:vocab[d.f[0]].id,type:'mc',prompt:'Elige la interpretación adecuada de «'+vocab[d.f[0]].target+'».',options:[vocab[d.f[0]].esp,vocab[(d.f[0]+1)%12].esp,vocab[(d.f[0]+2)%12].esp],answer:0,explanation:'Comprueba la función en contexto.'}]}));
 const exercises=[...[0,1,2,3].map(i=>tr(i,'Traduce «'+vocab[i].esp+'».')),...[4,5,6,7].map(i=>mc(i,vocab[(i+1)%12].esp,vocab[(i+2)%12].esp)),...[0,3,8,9].map(ord),...writes.map(x=>wr(...x))];
 return {unitNumber:n,id:'it_b1_u'+n,title,desc,grammar,trap,vocab,lessons,exercises};
};
const unit23=make(23,'Eventi culturali e attività pubbliche','Informa sobre actividades culturales, explica qué ofrece un evento, relata la experiencia y recomienda propuestas según los intereses del interlocutor.','Per indicare data e luogo si usano espressioni come si svolge, ha luogo y presso. Per riferire contenuti e programma si combinano presente e futuro; partecipare a, assistere a y prendere parte a reggono a. Per consigliare si usano ti consiglio di, vale la pena di y secondo me; perché introduce una motivazione.','Distingue partecipare a un evento (formar parte) de assistere a uno spettacolo (ser espectador). Usa presso en registros informativos, no como sustituto automático de a. Una recomendación debe indicar para quién resulta adecuada y por qué.',[
['partecipare a una manifestazione culturale','participar en una manifestación cultural','Nel fine settimana vorrei partecipare a una manifestazione culturale nel centro storico.','El fin de semana quisiera participar en una manifestación cultural en el centro histórico.'],
['consultare il programma degli eventi','consultar el programa de eventos','Prima di uscire consulto il programma degli eventi pubblicato dal comune.','Antes de salir consulto el programa de eventos publicado por el ayuntamiento.'],
['assistere a uno spettacolo all’aperto','asistir a un espectáculo al aire libre','Ieri sera abbiamo assistito a uno spettacolo all’aperto in piazza.','Ayer por la noche asistimos a un espectáculo al aire libre en la plaza.'],
['prendere parte a una visita guidata','participar en una visita guiada','Domenica prenderemo parte a una visita guidata del museo.','El domingo participaremos en una visita guiada del museo.'],
['l’evento si svolge presso il teatro comunale','el evento se celebra en el teatro municipal','La conferenza si svolge presso il teatro comunale alle diciotto.','La conferencia se celebra en el teatro municipal a las seis.'],
['l’ingresso è gratuito fino a esaurimento posti','la entrada es gratuita hasta completar aforo','L’ingresso è gratuito fino a esaurimento posti, ma è consigliata la prenotazione.','La entrada es gratuita hasta completar aforo, pero se recomienda reservar.'],
['prenotare un posto in anticipo','reservar una plaza con antelación','Per il laboratorio è meglio prenotare un posto in anticipo.','Para el taller es mejor reservar una plaza con antelación.'],
['scoprire artisti emergenti','descubrir artistas emergentes','La rassegna permette di scoprire artisti emergenti della regione.','La muestra permite descubrir artistas emergentes de la región.'],
['l’iniziativa è rivolta a tutte le età','la iniciativa está dirigida a todas las edades','L’iniziativa è rivolta a tutte le età e propone attività diverse.','La iniciativa está dirigida a todas las edades y propone actividades variadas.'],
['consigliare un’attività adatta ai bambini','recomendar una actividad adecuada para niños','Ti consiglio un’attività adatta ai bambini perché è breve e interattiva.','Te recomiendo una actividad adecuada para niños porque es breve e interactiva.'],
['raccontare un’esperienza coinvolgente','contar una experiencia interesante','Dopo la visita posso raccontare un’esperienza davvero coinvolgente.','Después de la visita puedo contar una experiencia realmente interesante.'],
['vale la pena visitare la mostra','vale la pena visitar la exposición','Secondo me vale la pena visitare la mostra per conoscere meglio la città.','En mi opinión vale la pena visitar la exposición para conocer mejor la ciudad.']
],[ 
{t:'Lección 1: Buscar actividades culturales',o:'Consultar un programa y seleccionar una actividad de interés.',g:'Consultare il programma degli eventi y partecipare a una manifestazione cultural permiten localizar propuestas y expresar participación.',f:[0,1],r:[]},
{t:'Lección 2: Describir espectáculos y visitas',o:'Explicar a qué actividad asististe o en cuál participarás.',g:'Assistere a uno spettacolo presenta la experiencia como espectador; prendere parte a una visita guiada expresa participación activa.',f:[2,3],r:[0]},
{t:'Lección 3: Informar sobre lugar y condiciones',o:'Comunicar dónde y cuándo ocurre un evento y qué condiciones tiene la entrada.',g:'Si svolge presso + lugar informa del emplazamiento. Gratuito fino a esaurimento posti expresa una condición de acceso; se recomienda comprobar si hace falta reservar.',f:[4,5],r:[1,2]},
{t:'Lección 4: Reservar y descubrir propuestas',o:'Explicar cómo reservar y qué ofrece una actividad cultural.',g:'Prenotare un posto in anticipo indica una acción preventiva; scoprire artisti emergenti explica el interés cultural de una muestra.',f:[6,7],r:[2,3]},
{t:'Lección 5: Recomendar y contar la experiencia',o:'Recomendar un evento para un público concreto y justificar la recomendación.',g:'Essere rivolto a indica el público destinatario. Ti consiglio di y vale la pena di introducen recomendaciones justificadas.',f:[8,9,10,11],r:[4,5,6,7]}
],[
[9,'Recomienda una actividad cultural para una familia con niños y explica por qué.','Usa ti consiglio un’attività adatta ai bambini.','Ti consiglio un’attività adatta ai bambini perché è breve, interattiva e si svolge nel pomeriggio.'],
[11,'Explica por qué merece la pena visitar una exposición de tu ciudad.','Usa vale la pena visitare la mostra y añade una razón.','Secondo me vale la pena visitare la mostra perché permette di conoscere la storia della città attraverso fotografie e testimonianze.'],
[10,'Cuenta brevemente cómo fue una actividad cultural a la que asististe.','Usa raccontare un’esperienza coinvolgente.','La settimana scorsa ho partecipato a una visita guidata; è stata un’esperienza coinvolgente perché la guida ha raccontato storie poco conosciute del quartiere.'],
[5,'Explica qué debe hacer una persona si la entrada es gratuita pero hay aforo limitado.','Usa ingresso gratuito fino a esaurimento posti y prenotare.','L’ingresso è gratuito fino a esaurimento posti, quindi consiglio di prenotare un posto in anticipo per essere sicuri di entrare.']
]);
const unit24=make(24,'Libri, film e spettacoli','Escribe reseñas breves, compara obras y espectáculos, expresa una opinión matizada y justifica una recomendación con ejemplos.','Per recensire si presenta l’opera, se ne riassume il contenuto senza raccontare il finale e si valuta un aspetto preciso. Si usano mi è sembrato/a per una valutazione soggettiva, trovo che + congiuntivo per esprimere una valutazione e secondo me per introdurre un’opinione. Per confrontare: rispetto a, mentre, più... di, meno... di. Piacere si costruisce con il pronome indiretto: il film mi è piaciuto; la storia mi è piaciuta.', 'Non confondere la valutazione personale con un fatto verificabile. Piacere concorda con ciò che piace: il libro mi è piaciuto, le scene mi sono piaciute. Una recensione breve deve includere titolo o tipo di opera, un elemento concreto e una valutazione motivata; evita spoiler sul finale.',[
['recensire un romanzo senza rivelare il finale','reseñar una novela sin revelar el final','Vorrei recensire il romanzo senza rivelare il finale della storia.','Quisiera reseñar la novela sin revelar el final de la historia.'],
['la trama è ambientata in una città di provincia','la trama está ambientada en una ciudad de provincia','La trama è ambientata in una città di provincia durante gli anni Novanta.','La trama está ambientada en una ciudad de provincia durante los años noventa.'],
['il personaggio principale è ben sviluppato','el personaje principal está bien desarrollado','Il personaggio principale è ben sviluppato e cambia nel corso della storia.','El personaje principal está bien desarrollado y cambia a lo largo de la historia.'],
['il ritmo della narrazione è piuttosto lento','el ritmo de la narración es bastante lento','Il ritmo della narrazione è piuttosto lento nella prima parte del romanzo.','El ritmo de la narración es bastante lento en la primera parte de la novela.'],
['la fotografia contribuisce all’atmosfera del film','la fotografía contribuye a la atmósfera de la película','La fotografia contribuisce all’atmosfera del film e valorizza i paesaggi.','La fotografía contribuye a la atmósfera de la película y realza los paisajes.'],
['la colonna sonora accompagna bene le scene','la banda sonora acompaña bien las escenas','La colonna sonora accompagna bene le scene senza coprire i dialoghi.','La banda sonora acompaña bien las escenas sin tapar los diálogos.'],
['la recitazione risulta convincente','la actuación resulta convincente','La recitazione risulta convincente soprattutto nei momenti più intensi.','La actuación resulta convincente sobre todo en los momentos más intensos.'],
['rispetto al libro il film è più sintetico','en comparación con el libro, la película es más concisa','Rispetto al libro il film è più sintetico e modifica alcuni episodi.','En comparación con el libro, la película es más concisa y modifica algunos episodios.'],
['lo spettacolo alterna momenti comici e riflessivi','el espectáculo alterna momentos cómicos y reflexivos','Lo spettacolo alterna momenti comici e riflessivi con buon equilibrio.','El espectáculo alterna momentos cómicos y reflexivos con buen equilibrio.'],
['la storia mi è piaciuta per la sua originalità','la historia me gustó por su originalidad','La storia mi è piaciuta per la sua originalità e per i dialoghi naturali.','La historia me gustó por su originalidad y por los diálogos naturales.'],
['consiglierei questo libro a chi ama i racconti storici','recomendaría este libro a quien le gustan los relatos históricos','Consiglierei questo libro a chi ama i racconti storici ben documentati.','Recomendaría este libro a quien le gustan los relatos históricos bien documentados.'],
['nel complesso è un’opera interessante ma non perfetta','en conjunto es una obra interesante, pero no perfecta','Nel complesso è un’opera interessante ma non perfetta, con qualche parte prevedibile.','En conjunto es una obra interesante, pero no perfecta, con alguna parte previsible.']
],[ 
{t:'Lección 1: Presentar una obra y su argumento',o:'Presentar un libro o película y describir el contexto sin revelar el desenlace.',g:'Recensire un romanzo presenta el propósito de la reseña; la trama è ambientata in + lugar/época sitúa la historia.',f:[0,1],r:[]},
{t:'Lección 2: Valorar personajes y ritmo',o:'Explicar qué funciona en una narración y cómo se desarrolla.',g:'Il personaggio è ben sviluppato evalúa la construcción del personaje; il ritmo è lento describe el ritmo. Usa piuttosto para matizar.',f:[2,3],r:[0]},
{t:'Lección 3: Comentar los elementos de una película',o:'Valorar fotografía, música y actuación con ejemplos concretos.',g:'Contribuire a + nombre explica la función de un elemento; risultare + adjetivo presenta una valoración basada en la experiencia.',f:[4,5],r:[1,2]},
{t:'Lección 4: Comparar libro, película y espectáculo',o:'Comparar adaptaciones y describir el tono de una obra escénica.',g:'Rispetto a introduce el punto de comparación; più/meno... di expresa diferencias. Alternare momenti comici e riflessivi describe cambios de tono.',f:[6,7],r:[2,3]},
{t:'Lección 5: Escribir una reseña y recomendar',o:'Redactar una opinión breve, matizada y adecuada al público.',g:'Piacere usa pronombres indirectos y concuerda con el sujeto: la storia mi è piaciuta, i dialoghi mi sono piaciuti. Consiglierei atenúa la recomendación.',f:[8,9,10,11],r:[4,5,6,7]}
],[
[9,'Explica qué te gustó de una película y justifica tu opinión.','Recuerda: la storia mi è piaciuta; el sujeto determina la concordancia.','La storia mi è piaciuta per la sua originalità e per i dialoghi naturali, che rendono credibili i personaggi.'],
[10,'Recomienda un libro a una persona interesada en relatos históricos.','Usa consiglierei questo libro a chi ama...','Consiglierei questo libro a chi ama i racconti storici perché presenta personaggi interessanti e un contesto ben descritto.'],
[11,'Escribe una valoración equilibrada de una obra con un aspecto positivo y uno menos logrado.','Usa nel complesso è un’opera interessante ma non perfetta.','Nel complesso è un’opera interessante ma non perfetta: la fotografia è molto curata, mentre alcune parti della trama sono prevedibili.'],
[7,'Compara una película con el libro en el que se basa.','Usa rispetto al libro y señala una diferencia concreta.','Rispetto al libro il film è più sintetico e modifica alcuni episodi, ma conserva il tema principale della storia.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1=root.GUARDI_CURRICULUM_BLOCKS.it.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1['23-24']={units:[unit23,unit24]};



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

const currentB1Block=root.GUARDI_CURRICULUM_BLOCKS.it.B1['23-24'];
ensureItalianB1LessonPractice(currentB1Block.units);


})(typeof window!=='undefined'?window:globalThis);
