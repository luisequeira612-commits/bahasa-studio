(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});
const makeUnit=(number,title,desc,grammar,trap,items,lessonDefs,writes)=>{
 const vocab=items.map((x,i)=>v('it_b1_u'+number+'_v'+String(i+1).padStart(2,'0'),...x));
 const tr=(w,prompt)=>({vocabId:w.id,type:'translate_es_target',prompt,answer:w.target,answerLanguage:'it',explanation:'Traduce al italiano y conserva la relación temporal o verbal de la expresión.'});
 const mc=(i,a,b)=>({vocabId:vocab[i].id,type:'mc',prompt:'¿Qué expresa «'+vocab[i].target+'» en este contexto?',options:[vocab[i].esp,a,b],answer:0,explanation:'Relaciona la forma verbal con la intención y el contexto de la frase.'});
 const order=i=>{const w=vocab[i],correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:w.id,type:'order',prompt:'Ordena las palabras para expresar «'+w.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye la frase y conserva la estructura verbal italiana.'};};
 const write=(i,prompt,hint,modelAnswer)=>({vocabId:vocab[i].id,type:'write',prompt,hint,modelAnswer,explanation:'Producción guiada; el modelo es una respuesta posible, no la única.'});
 const lessons=lessonDefs.map(d=>lesson(d.title,d.objective,d.grammar,d.fresh.map(i=>vocab[i].id),d.review.map(i=>vocab[i].id),[
  ...d.fresh.map(i=>tr(vocab[i],'Practica «'+vocab[i].esp+'» en una situación realista.')),
  ...d.review.map(i=>tr(vocab[i],'Recupera «'+vocab[i].esp+'» sin mirar.')),
  {vocabId:vocab[d.fresh[0]].id,type:'mc',prompt:'Elige la interpretación adecuada de «'+vocab[d.fresh[0]].target+'».',options:[vocab[d.fresh[0]].esp,vocab[(d.fresh[0]+1)%12].esp,vocab[(d.fresh[0]+2)%12].esp],answer:0,explanation:'Comprueba cómo funciona la expresión en la situación descrita.'}
 ]));
 const exercises=[
  ...[0,1,2,3].map(i=>tr(vocab[i],'Traduce «'+vocab[i].esp+'».')),
  mc(4,vocab[5].esp,vocab[6].esp),mc(5,vocab[6].esp,vocab[7].esp),mc(6,vocab[7].esp,vocab[8].esp),mc(7,vocab[8].esp,vocab[9].esp),
  ...[0,3,8,9].map(order),
  ...writes.map(([i,p,h,a])=>write(i,p,h,a))
 ];
 return {unitNumber:number,id:'it_b1_u'+number,title,desc,grammar,trap,vocab,lessons,exercises};
};
const unit15=makeUnit(15,'Piani, previsioni e possibilità','Habla de planes y previsiones, expresa probabilidades y sitúa acontecimientos en el futuro con distintos grados de certeza.','El futuro semplice se forma con la raíz del infinitivo y las terminaciones -ò, -ai, -à, -emo, -ete, -anno. En los verbos en -are, la a de la terminación cambia a e: parlerò. Hay raíces irregulares frecuentes: sar-, avr-, andr-, far-, verr-, potr-, dovr- y vorr-. Con forse y probabilmente, el futuro también puede expresar una suposición sobre el presente: sarà a casa.','No uses el futuro solo como traducción mecánica de «mañana»: en italiano también es frecuente el presente con valor futuro cuando el plan está fijado. Distingue la previsión futura (domani pioverà) de la conjetura sobre el presente (sarà in ufficio).',[
['domani partirò presto','mañana saldré temprano','Domani partirò presto per arrivare in stazione prima delle otto.','Mañana saldré temprano para llegar a la estación antes de las ocho.'],
['il corso inizierà a settembre','el curso empezará en septiembre','Il nuovo corso inizierà a settembre e durerà tre mesi.','El nuevo curso empezará en septiembre y durará tres meses.'],
['probabilmente arriveremo in serata','probablemente llegaremos por la tarde-noche','Il treno è in orario, quindi probabilmente arriveremo in serata.','El tren está a tiempo, así que probablemente llegaremos por la tarde-noche.'],
['forse pioverà nel pomeriggio','quizá lloverá por la tarde','Porta un ombrello: forse pioverà nel pomeriggio.','Lleva un paraguas: quizá lloverá por la tarde.'],
['non so se riuscirò a partecipare','no sé si lograré participar','Vorrei venire alla riunione, ma non so se riuscirò a partecipare.','Quisiera ir a la reunión, pero no sé si lograré participar.'],
['il viaggio durerà tre giorni','el viaje durará tres días','Secondo il programma, il viaggio durerà tre giorni.','Según el programa, el viaje durará tres días.'],
['ci vorrà un po’ di tempo','hará falta algo de tiempo','La pratica è complessa e ci vorrà un po’ di tempo.','El trámite es complejo y hará falta algo de tiempo.'],
['sarà disponibile online','estará disponible en línea','La registrazione sarà disponibile online da lunedì.','La inscripción estará disponible en línea desde el lunes.'],
['secondo le previsioni farà caldo','según las previsiones hará calor','Secondo le previsioni farà caldo per tutto il fine settimana.','Según las previsiones hará calor durante todo el fin de semana.'],
['entro venerdì avremo una risposta','para el viernes tendremos una respuesta','L’ufficio sta valutando la richiesta e entro venerdì avremo una risposta.','La oficina está evaluando la solicitud y para el viernes tendremos una respuesta.'],
['appena arriverò ti chiamerò','en cuanto llegue te llamaré','Appena arriverò in albergo ti chiamerò per confermare la prenotazione.','En cuanto llegue al hotel te llamaré para confirmar la reserva.'],
['probabilmente sarà già a casa','probablemente ya estará en casa','Non risponde al telefono: probabilmente sarà già a casa.','No responde al teléfono: probablemente ya estará en casa.']
],[
{title:'Lección 1: Hablar de planes',objective:'Expresa planes próximos y fechas futuras con formas regulares del futuro semplice.',grammar:'El futuro de los verbos regulares usa -er- en verbos -are y conserva la vocal temática de -ere/-ire antes de las terminaciones: parlerò, prenderò, dormirò.',fresh:[0,1],review:[]},
{title:'Lección 2: Prever y hacer predicciones',objective:'Formula previsiones con forse y probabilmente y reconoce las formas de verbos frecuentes.',grammar:'Forse y probabilmente pueden acompañar el futuro para presentar una predicción: forse pioverà, probabilmente arriveremo.',fresh:[2,3],review:[0]},
{title:'Lección 3: Expresar posibilidades personales',objective:'Habla de lo que podrás hacer y de la duración prevista de un acontecimiento.',grammar:'Las raíces irregulares potr- y vorr- forman potrò y vorrò; riuscire a + infinitivo expresa conseguir realizar una acción.',fresh:[4,5],review:[1,2]},
{title:'Lección 4: Estimar y confirmar plazos',objective:'Comunica estimaciones, disponibilidad y fechas límite con futuro semplice.',grammar:'Ci vorrà indica el tiempo necesario; sarà es el futuro irregular de essere y avremo el de avere.',fresh:[6,7],review:[2,3]},
{title:'Lección 5: Ordenar acontecimientos futuros',objective:'Combina previsiones y acciones futuras con appena y referencias temporales.',grammar:'En una subordinada temporal introducida por appena, el futuro puede marcar el evento futuro: appena arriverò, ti chiamerò. El futuro también puede expresar conjetura: sarà già a casa.',fresh:[8,9,10,11],review:[4,5,6,7]}
],[
[4,'Explica que te gustaría asistir a una reunión, pero no sabes si podrás.','Usa non so se riuscirò a partecipare y añade el motivo.','Vorrei partecipare alla riunione, ma non so se riuscirò a partecipare perché quel giorno sarò al lavoro.'],
[8,'Resume una previsión meteorológica para el fin de semana.','Usa secondo le previsioni farà caldo y añade una recomendación.','Secondo le previsioni farà caldo per tutto il fine settimana, quindi porterò abiti leggeri.'],
[10,'Explica qué harás cuando llegues al hotel.','Usa appena arriverò ti chiamerò y añade qué confirmarás.','Appena arriverò in albergo ti chiamerò per confermare la prenotazione e dirti a che ora uscirò.'],
[11,'Haz una conjetura sobre dónde puede estar una persona que no responde.','Usa probabilmente sarà già a casa y aclara por qué lo supones.','Non risponde al telefono da un’ora: probabilmente sarà già a casa e starà riposando.']
]);
const unit16=makeUnit(16,'Formazione e apprendimento continuo','Explica cómo aprendes, qué dificultades encuentras y qué estrategias utilizas para seguir formándote a lo largo del tiempo.','Muchos verbos se construyen con un infinitivo introducido por una preposición: imparare a, riuscire a, continuare a, fare fatica a; decidere di, cercare di, smettere di y avere intenzione di. Los verbos modales potere, dovere y volere se unen directamente al infinitivo: posso seguire, devo esercitarmi. La preposición depende del verbo regente y conviene aprenderla junto con él.','No añadas una preposición por traducción literal del español. Se dice imparare a usare, riuscire a capire y decidere di cambiare; los verbos modales, en cambio, van directamente con el infinitivo: posso studiare, no *posso a studiare.',[
['imparare a usare un programma','aprender a usar un programa','Sto imparando a usare un programma per organizzare i miei appunti.','Estoy aprendiendo a usar un programa para organizar mis apuntes.'],
['riuscire a seguire una lezione','lograr seguir una clase','Con un po’ di pratica riesco a seguire la lezione senza tradurre ogni parola.','Con un poco de práctica logro seguir la clase sin traducir cada palabra.'],
['continuare a esercitarsi','seguir practicando','Per migliorare la pronuncia bisogna continuare a esercitarsi ogni giorno.','Para mejorar la pronunciación hay que seguir practicando cada día.'],
['fare fatica a concentrarsi','tener dificultad para concentrarse','Dopo il lavoro faccio fatica a concentrarmi per molto tempo.','Después del trabajo tengo dificultad para concentrarme durante mucho tiempo.'],
['decidere di iscriversi a un corso','decidir inscribirse en un curso','Ho deciso di iscrivermi a un corso serale di informatica.','He decidido inscribirme en un curso nocturno de informática.'],
['smettere di rimandare','dejar de posponer','Per raggiungere il mio obiettivo devo smettere di rimandare gli esercizi.','Para alcanzar mi objetivo debo dejar de posponer los ejercicios.'],
['avere intenzione di sostenere un esame','tener intención de presentar un examen','Quest’anno ho intenzione di sostenere un esame di lingua.','Este año tengo intención de presentar un examen de idioma.'],
['avere bisogno di approfondire un argomento','necesitar profundizar en un tema','Per il progetto ho bisogno di approfondire questo argomento.','Para el proyecto necesito profundizar en este tema.'],
['mettersi a prendere appunti','ponerse a tomar apuntes','Quando inizia la spiegazione mi metto a prendere appunti.','Cuando empieza la explicación me pongo a tomar apuntes.'],
['finire di preparare una presentazione','terminar de preparar una presentación','Stasera finirò di preparare la presentazione per il gruppo.','Esta noche terminaré de preparar la presentación para el grupo.'],
['provare a risolvere un esercizio','intentar resolver un ejercicio','Prima di chiedere aiuto provo a risolvere l’esercizio da solo.','Antes de pedir ayuda intento resolver el ejercicio por mi cuenta.'],
['essere abituato a studiare in autonomia','estar acostumbrado a estudiar de forma autónoma','Sono abituato a studiare in autonomia, ma confronto spesso i miei appunti con quelli dei compagni.','Estoy acostumbrado a estudiar de forma autónoma, pero a menudo comparo mis apuntes con los de mis compañeros.']
],[
{title:'Lección 1: Aprender y conseguir hacer algo',objective:'Describe habilidades que estás desarrollando con imparare a y riuscire a.',grammar:'Imparare a + infinitivo y riuscire a + infinitivo introducen una acción que se aprende o se consigue realizar.',fresh:[0,1],review:[]},
{title:'Lección 2: Mantener la práctica',objective:'Explica hábitos de estudio y dificultades con continuare a y fare fatica a.',grammar:'Continuare a + infinitivo expresa continuidad; fare fatica a + infinitivo describe una dificultad para realizar la acción.',fresh:[2,3],review:[0]},
{title:'Lección 3: Tomar decisiones de aprendizaje',objective:'Expresa decisiones y cambios de hábito con di + infinitivo.',grammar:'Decidere di y smettere di rigen el infinitivo con di. La preposición forma parte del patrón del verbo.',fresh:[4,5],review:[1,2]},
{title:'Lección 4: Expresar objetivos y necesidades',objective:'Comunica planes de formación y necesidades de estudio.',grammar:'Avere intenzione di y avere bisogno di introducen un infinitivo con di; el complemento nominal puede aparecer sin infinitivo.',fresh:[6,7],review:[2,3]},
{title:'Lección 5: Organizar el trabajo autónomo',objective:'Integra expresiones de inicio, finalización, intento y hábitos de estudio.',grammar:'Mettersi a + infinitivo marca el inicio; finire di + infinitivo señala la terminación; provare a + infinitivo expresa un intento; essere abituato a introduce un hábito.',fresh:[8,9,10,11],review:[4,5,6,7]}
],[
[8,'Describe cómo empiezas a tomar apuntes durante una clase.','Usa mi metto a prendere appunti y añade qué información registras.','Quando inizia la spiegazione mi metto a prendere appunti e segno le informazioni più importanti.'],
[9,'Describe qué tienes que terminar esta noche.','Usa finirò di preparare y añade para quién es la presentación.','Stasera finirò di preparare la presentazione per il gruppo, così domani potremo discuterla insieme.'],
[10,'Explica qué haces antes de pedir ayuda con un ejercicio difícil.','Usa provo a risolvere y añade qué haces si non riesci.','Prima di chiedere aiuto provo a risolvere l’esercizio da solo e controllo i passaggi che non capisco.'],
[11,'Describe cómo estudias normalmente y qué haces para comprobar tu comprensión.','Usa sono abituato a studiare in autonomia y añade una estrategia.','Sono abituato a studiare in autonomia, ma confronto spesso i miei appunti con quelli dei compagni per verificare di aver capito bene.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1=root.GUARDI_CURRICULUM_BLOCKS.it.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1['15-16']={units:[unit15,unit16]};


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

const currentB1Block=root.GUARDI_CURRICULUM_BLOCKS.it.B1['15-16'];
ensureItalianB1LessonPractice(currentB1Block.units);

})(typeof window!=='undefined'?window:globalThis);
