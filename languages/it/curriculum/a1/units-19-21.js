(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const tr=(vocabId,prompt,answer)=>({vocabId,type:'translate_es_target',prompt,answer,answerLanguage:'it',explanation:'Traduce al italiano.'});
const mc=(vocabId,prompt,options,answer)=>({vocabId,type:'mc',prompt,options,answer,explanation:'Práctica estructural; pendiente de cotejo lingüístico.'});
const fill=(vocabId,prompt,answer)=>({vocabId,type:'fill',prompt,answer,acceptedAnswers:[answer],answerLanguage:'it',explanation:'Completa la frase.'});
const order=(vocabId,prompt,words,correctOrder)=>({vocabId,type:'order',prompt,words,correctOrder,explanation:'Ordena la frase.'});
const reviewAnswers={'it_a1_u7_v12':'data','it_a1_u15_v01':'tempo libero','it_a1_u19_v01':'viaggio','it_a1_u19_v03':'albergo','it_a1_u19_v06':'passaporto','it_a1_u20_v02':'percorso','it_a1_u20_v03':'incrocio','it_a1_u20_v05':'dritto','it_a1_u21_v02':'invito','it_a1_u21_v05':'appuntamento','it_a1_u21_v06':'libero','it_a1_u21_v07':'occupato'};
function makeUnit(number,title,desc,grammar,trap,words,lessonSpecs){
 const vocab=words.map((w,i)=>v('it_a1_u'+number+'_v'+String(i+1).padStart(2,'0'),...w));
 const ids=vocab.map(x=>x.id);
 const lessons=lessonSpecs.map((s,i)=>{
  const own=s[3].map(index=>ids[index]);
  const reviews=s[4]||[];
  const exercises=[...own.map(id=>tr(id,'Traduce «'+vocab[ids.indexOf(id)].esp+'».',vocab[ids.indexOf(id)].target)),...reviews.map(id=>tr(id,'Traduce «'+(reviewAnswers[id]||'vocabulario anterior')+'».',reviewAnswers[id]||'revisar'))];
  const first=vocab[ids.indexOf(own[0])];
  const gap=first.ex.replace(new RegExp(first.target,'i'),'___');
  exercises.push(fill(own[0],'Completa: '+gap,first.target));
  return {title:s[0],objective:s[1],grammar:s[2],vocabIds:own,reviewVocabIds:reviews,exercises};
 });
 return {unitNumber:number,id:'it_a1_u'+number,title,desc,grammar,trap,vocab,lessons,exercises:[
  ...vocab.map(x=>tr(x.id,'Traduce «'+x.esp+'».',x.target)),
  order(ids[0],'Ordena la frase: «'+vocab[0].exEsp+'».',vocab[0].ex.split(' '),vocab[0].ex.split(' ')),
  fill(ids[1],'Completa: '+vocab[1].ex.replace(new RegExp(vocab[1].target,'i'),'___'),vocab[1].target),
  mc(ids[2],'¿Qué significa '+vocab[2].target+'?',[vocab[2].esp,'otra palabra','ninguna'],0)
 ]};
}
const u19=makeUnit(19,'Unidad 19: Viajes y alojamiento','Prepara un viaje, habla de reservas y reconoce información básica de salida y llegada.','Usa andare in vacanza, avere una prenotazione y expresiones nominales como la partenza / l’arrivo. Recupera horas y fechas para organizar el viaje.',{title:'Camera no significa cámara fotográfica',detail:'En este contexto, camera significa habitación. Para una cámara fotográfica se usa macchina fotografica.'},[
['viaggio','viaje','Il viaggio è lungo.','El viaje es largo.'],['vacanza','vacaciones','Vado in vacanza ad agosto.','Me voy de vacaciones en agosto.'],['albergo','hotel','L’albergo è vicino alla stazione.','El hotel está cerca de la estación.'],['prenotazione','reserva','Ho una prenotazione.','Tengo una reserva.'],['camera','habitación','La camera è pulita.','La habitación está limpia.'],['passaporto','pasaporte','Il passaporto è nella borsa.','El pasaporte está en el bolso.'],['valigia','maleta','La valigia è pesante.','La maleta pesa mucho.'],['bagaglio','equipaje','Il bagaglio è pronto.','El equipaje está listo.'],['partenza','salida','La partenza è alle otto.','La salida es a las ocho.'],['arrivo','llegada','L’arrivo è previsto alle dieci.','La llegada está prevista a las diez.'],['biglietto','billete','Compro un biglietto.','Compro un billete.'],['turista','turista','Il turista visita la città.','El turista visita la ciudad.']
],[
['Lección 1: Viajes y vacaciones','Habla de un viaje y de tus vacaciones.','Viaggio es masculino; vacanza es femenino. Se dice andare in vacanza.',[0,1],[]],
['Lección 2: Hotel y reserva','Di dónde te alojas y si tienes una reserva.','Albergo es masculino; prenotazione es femenino.',[2,3],[ 'it_a1_u19_v01']],
['Lección 3: Habitación y documentos','Nombra la habitación y el pasaporte.','Camera significa habitación; passaporto es masculino.',[4,5],['it_a1_u19_v03']],
['Lección 4: Maletas y equipaje','Describe el equipaje que llevas.','Valigia es femenino y bagaglio masculino.',[6,7],['it_a1_u19_v06']],
['Lección 5: Salidas, llegadas y billetes','Comprende información sencilla de un viaje.','Partenza y arrivo indican salida y llegada; biglietto es masculino.',[8,9,10,11],['it_a1_u7_v12']]
]);
const u20=makeUnit(20,'Unidad 20: Indicaciones e instrucciones','Comprende recorridos sencillos y da instrucciones informales para llegar a un lugar.','El imperativo informal de tu usa formas como gira, attraversa, segui, aspetta, entra y esci. Dritto indica dirección.',{title:'Svolta y segui son instrucciones',detail:'Para dar indicaciones a una persona con tu se usa el imperativo: svolta a destra, segui la strada, attraversa.'},[
['indicazione','indicación','Segui l’indicazione.','Sigue la indicación.'],['percorso','recorrido','Il percorso è semplice.','El recorrido es sencillo.'],['incrocio','cruce','Gira al prossimo incrocio.','Gira en el próximo cruce.'],['semaforo','semáforo','Attraversa al semaforo.','Cruza en el semáforo.'],['dritto','recto','Vai sempre dritto.','Sigue siempre recto.'],['svoltare','girar','Devi svoltare a destra.','Debes girar a la derecha.'],['attraversare','cruzar','Attraversa la strada.','Cruza la calle.'],['seguire','seguir','Segui questa strada.','Sigue esta calle.'],['aspettare','esperar','Aspetta qui, per favore.','Espera aquí, por favor.'],['entrare','entrar','Entra nell’edificio.','Entra en el edificio.'],['uscire','salir','Esci dalla stazione.','Sal de la estación.'],['lontano','lejos','Il museo non è lontano.','El museo no está lejos.']
],[
['Lección 1: Indicaciones y recorridos','Comprende una indicación y describe una ruta.','Indicazione es femenino y percorso masculino.',[0,1],['it_a1_u19_v01']],
['Lección 2: Cruces y semáforos','Identifica cruces y semáforos.','Se dice al prossimo incrocio y al semaforo.',[2,3],['it_a1_u20_v02']],
['Lección 3: Seguir recto y girar','Da instrucciones sencillas de dirección.','Svoltare es el infinitivo; el imperativo informal es svolta.',[4,5,6],['it_a1_u20_v03']],
['Lección 4: Seguir y esperar','Pide a alguien que siga o espere.','Con tu, los imperativos son segui y aspetta.',[7,8],['it_a1_u20_v05']],
['Lección 5: Entrar, salir y localizar','Da instrucciones para entrar o salir y describe distancia.','En imperativo informal: entra y esci. Lontano indica distancia.',[9,10,11],['it_a1_u19_v03']]
]);
const u21=makeUnit(21,'Unidad 21: Invitaciones y citas','Invita a alguien, acepta o rechaza con cortesía y organiza una cita.','Usa invitare qualcuno, accettare/rifiutare un invito y avere un appuntamento. Para proponer quedar: possiamo incontrarci?',{title:'Mi dispiace es una expresión fija',detail:'Mi dispiace significa «lo siento». Para decir que estás disponible puedes usar essere libero/libera.'},[
['invitare','invitar','Voglio invitare Marco.','Quiero invitar a Marco.'],['invito','invitación','Grazie per l’invito.','Gracias por la invitación.'],['accettare','aceptar','Accetto volentieri.','Acepto con gusto.'],['rifiutare','rechazar','Non voglio rifiutare l’invito.','No quiero rechazar la invitación.'],['appuntamento','cita','Ho un appuntamento alle tre.','Tengo una cita a las tres.'],['libero','libre / disponible','Sei libero domani?','¿Estás libre mañana?'],['occupato','ocupado','Sono occupato oggi.','Estoy ocupado hoy.'],['insieme','juntos','Andiamo insieme al cinema.','Vamos juntos al cine.'],['incontrarsi','quedar / encontrarse','Possiamo incontrarci domani.','Podemos quedar mañana.'],['confermare','confirmar','Devo confermare l’appuntamento.','Tengo que confirmar la cita.'],['spostare','cambiar / aplazar','Possiamo spostare la riunione?','¿Podemos cambiar la reunión?'],['dispiacere','sentir (pesar)','Mi dispiace, oggi non posso.','Lo siento, hoy no puedo.']
],[
['Lección 1: Invitar a alguien','Expresa que quieres invitar a una persona.','Invitare es un verbo en -are; invito es el sustantivo masculino.',[0,1],['it_a1_u15_v01']],
['Lección 2: Aceptar o rechazar','Responde a una invitación de forma sencilla.','Accettare y rifiutare son infinitivos; volentieri expresa agrado.',[2,3],['it_a1_u21_v02']],
['Lección 3: Citas y disponibilidad','Pregunta si alguien está libre y fija una cita.','Appuntamento es masculino; libero y occupato concuerdan con la persona.',[4,5,6],['it_a1_u7_v12']],
['Lección 4: Quedar juntos','Propón encontrarte con alguien.','Incontrarsi es pronominal: possiamo incontrarci.',[7,8],['it_a1_u21_v06']],
['Lección 5: Confirmar o cambiar una cita','Confirma una cita o pide cambiarla con cortesía.','Confermare significa confirmar; spostare puede significar cambiar de hora o aplazar.',[9,10,11],['it_a1_u21_v05','it_a1_u21_v07']]
]);


function ensureItalianA1LessonPractice(units) {
  const vocabById = new Map(units.flatMap(item => item.vocab.map(word => [word.id, word])));
  const previouslyIntroduced = new Set();
  for (const unit of units) {
    for (const [lessonIndex, lesson] of unit.lessons.entries()) {
      const exercises = lesson.exercises || (lesson.exercises = []);
      if (exercises.length >= 12) continue;
      const existingPrompts = new Set(exercises.map(item => String(item.prompt || '').trim().toLocaleLowerCase('it')));
      const ids = [...new Set([...(lesson.vocabIds || []), ...(lesson.reviewVocabIds || []), ...previouslyIntroduced])];
      const pool = ids.map(id => vocabById.get(id)).filter(Boolean);
      const generated = [];
      const add = exercise => {
        const prompt = String(exercise.prompt || '').trim().toLocaleLowerCase('it');
        if (!prompt || existingPrompts.has(prompt)) return;
        existingPrompts.add(prompt);
        generated.push(exercise);
      };
      for (const [wordIndex, word] of pool.entries()) {
        const distractors = unit.vocab
          .filter(item => item.id !== word.id && item.esp && item.esp !== word.esp)
          .map(item => item.esp);
        const uniqueDistractors = [...new Set(distractors)].slice(0, 2);
        if (uniqueDistractors.length >= 2) {
          const options = [word.esp, ...uniqueDistractors];
          const shift = (unit.unitNumber + lessonIndex + wordIndex) % options.length;
          const rotated = options.slice(shift).concat(options.slice(0, shift));
          add({ vocabId: word.id, type: 'mc', prompt: '¿Qué significa «' + word.target + '»?', options: rotated, answer: rotated.indexOf(word.esp), explanation: 'Recupera el significado de la palabra en italiano.' });
        }
        add({ vocabId: word.id, type: 'translate_es_target', prompt: 'Traduce al italiano: «' + word.esp + '».', answer: word.target, answerLanguage: 'it', explanation: 'Recuperación activa de vocabulario.' });
        const escaped = word.target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const expression = new RegExp(escaped, 'i');
        if (word.ex && expression.test(word.ex)) {
          const sentence = word.ex.replace(expression, '___');
          add({ vocabId: word.id, type: 'fill', prompt: 'Completa la frase: ' + sentence, answer: word.target, acceptedAnswers: [word.target], answerLanguage: 'it', explanation: 'Recupera la forma italiana dentro de una frase.' });
        }
        const tokens = String(word.ex || '').trim().split(/\s+/);
        if (tokens.length >= 2 && tokens.length <= 12) {
          const scrambled = tokens.slice(1).concat(tokens[0]);
          add({ vocabId: word.id, type: 'order', prompt: 'Ordena las palabras para reconstruir: «' + word.exEsp + '».', words: scrambled, correctOrder: tokens, explanation: 'Reconstruye una frase completa en italiano.' });
        }
        if (word.exEsp && word.ex && word.exEsp !== word.esp) {
          add({ vocabId: word.id, type: 'translate_es_target', prompt: 'Traduce al italiano la frase: «' + word.exEsp + '».', answer: word.ex, answerLanguage: 'it', explanation: 'Aplica el vocabulario en un contexto completo.' });
          const phraseOptions = [word.exEsp, ...unit.vocab.filter(item => item.id !== word.id && item.exEsp && item.exEsp !== word.exEsp).map(item => item.exEsp)];
          const uniquePhraseOptions = [...new Set(phraseOptions)].slice(0, 3);
          if (uniquePhraseOptions.length === 3) {
            add({ vocabId: word.id, type: 'mc', prompt: '¿Qué comunica la frase «' + word.ex + '»?', options: uniquePhraseOptions, answer: 0, explanation: 'Interpreta el significado de una frase contextualizada.' });
          }
        }
      }
      if (exercises.length + generated.length < 12) {
        throw new Error(unit.id + ' / ' + lesson.title + ': vocabulario disponible insuficiente para llegar a 12 ejercicios sin reutilización artificial.');
      }
      const selected = [];
      for (const type of ['mc', 'order', 'translate_es_target', 'fill']) {
        if (!exercises.some(item => item.type === type)) {
          const index = generated.findIndex(item => item.type === type);
          if (index >= 0) selected.push(generated.splice(index, 1)[0]);
        }
      }
      exercises.push(...selected, ...generated.slice(0, Math.max(0, 12 - exercises.length - selected.length)));
      if (exercises.length < 12) throw new Error(unit.id + ' / ' + lesson.title + ': could not reach 12 distinct exercises.');
      for (const id of lesson.vocabIds || []) previouslyIntroduced.add(id);
    }
  }
}

ensureItalianA1LessonPractice([u19, u20, u21]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.A1=root.GUARDI_CURRICULUM_BLOCKS.it.A1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.A1['19-21']={units:[u19,u20,u21]};
})(typeof window!=='undefined'?window:globalThis);
