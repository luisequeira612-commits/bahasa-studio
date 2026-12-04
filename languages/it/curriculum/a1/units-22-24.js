(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const tr=(vocabId,prompt,answer)=>({vocabId,type:'translate_es_target',prompt,answer,answerLanguage:'it',explanation:'Traduce al italiano.'});
const mc=(vocabId,prompt,options,answer)=>({vocabId,type:'mc',prompt,options,answer,explanation:'Práctica estructural; pendiente de cotejo lingüístico.'});
const fill=(vocabId,prompt,answer)=>({vocabId,type:'fill',prompt,answer,acceptedAnswers:[answer],answerLanguage:'it',explanation:'Completa la frase.'});
const order=(vocabId,prompt,words,correctOrder)=>({vocabId,type:'order',prompt,words,correctOrder,explanation:'Ordena la frase.'});
const reviewAnswers={'it_a1_u19_v06':'passaporto','it_a1_u20_v02':'percorso','it_a1_u20_v03':'incrocio','it_a1_u20_v05':'dritto','it_a1_u21_v06':'libero','it_a1_u21_v07':'occupato','it_a1_u21_v02':'invito','it_a1_u21_v05':'appuntamento','it_a1_u14_v11':'dovere','it_a1_u21_v03':'accettare','it_a1_u22_v01':'ufficio postale','it_a1_u22_v03':'farmacia','it_a1_u22_v06':'documento','it_a1_u23_v01':'messaggio','it_a1_u23_v04':'telefono','it_a1_u23_v08':'rispondere','it_a1_u24_v01':'quotidiano','it_a1_u24_v04':'bisogno','it_a1_u24_v07':'possibile'};
function makeUnit(number,title,desc,grammar,trap,words,lessonSpecs){
 const vocab=words.map((w,i)=>v('it_a1_u'+number+'_v'+String(i+1).padStart(2,'0'),...w));
 const ids=vocab.map(x=>x.id);
 const lessons=lessonSpecs.map(s=>{
  const own=s[3].map(index=>ids[index]);
  const reviews=s[4]||[];
  const exercises=[...own.map(id=>tr(id,'Traduce «'+vocab[ids.indexOf(id)].esp+'».',vocab[ids.indexOf(id)].target)),...reviews.map(id=>{if(!reviewAnswers[id])throw new Error('Missing exact review answer: '+id);return tr(id,'Traduce «'+reviewAnswers[id]+'».',reviewAnswers[id]);})];
  const first=vocab[ids.indexOf(own[0])];
  exercises.push(fill(own[0],'Completa: '+first.ex.replace(new RegExp(first.target,'i'),'___'),first.target));
  return {title:s[0],objective:s[1],grammar:s[2],vocabIds:own,reviewVocabIds:reviews,exercises};
 });
 return {unitNumber:number,id:'it_a1_u'+number,title,desc,grammar,trap,vocab,lessons,exercises:[
  ...vocab.map(x=>tr(x.id,'Traduce «'+x.esp+'».',x.target)),
  order(ids[0],'Ordena la frase: «'+vocab[0].exEsp+'».',vocab[0].ex.split(' '),vocab[0].ex.split(' ')),
  fill(ids[1],'Completa: '+vocab[1].ex.replace(new RegExp(vocab[1].target,'i'),'___'),vocab[1].target),
  mc(ids[2],'¿Qué significa '+vocab[2].target+'?',[vocab[2].esp,'otra palabra','ninguna'],0)
 ]};
}
const u22=makeUnit(22,'Unidad 22: Servicios y gestiones','Realiza gestiones sencillas en el correo, la farmacia y otros servicios cotidianos.','Usa vorrei para formular peticiones corteses y expresiones sencillas con avere bisogno di. Repasa artículos y preposiciones frecuentes en lugares públicos.',{title:'Ufficio postale no es una oficina cualquiera',detail:'Ufficio postale significa oficina de correos; farmacia es el establecimiento donde se compran medicamentos.'},[
['ufficio postale','oficina de correos','L’ufficio postale è aperto.','La oficina de correos está abierta.'],['banca','banco','La banca è in centro.','El banco está en el centro.'],['farmacia','farmacia','La farmacia è vicino a casa.','La farmacia está cerca de casa.'],['posta','correo','Devo andare alla posta.','Tengo que ir al correo.'],['modulo','formulario','Compilo il modulo.','Relleno el formulario.'],['documento','documento','Ho un documento d’identità.','Tengo un documento de identidad.'],['firma','firma','Qui serve una firma.','Aquí hace falta una firma.'],['sportello','ventanilla','Aspetto allo sportello.','Espero en la ventanilla.'],['pagamento','pago','Il pagamento è in contanti.','El pago es en efectivo.'],['contanti','efectivo','Pago in contanti.','Pago en efectivo.'],['ricevuta','recibo','Conservo la ricevuta.','Guardo el recibo.'],['servire','necesitar / servir','Mi serve un documento.','Necesito un documento.']
],[
['Lección 1: Lugares y servicios','Identifica lugares donde se realizan gestiones.','Ufficio postale es masculino; banca y farmacia son femeninos.',[0,1],['it_a1_u21_v05']],
['Lección 2: Correo y formularios','Explica que necesitas hacer una gestión postal.','Posta se usa en expresiones como andare alla posta; modulo es masculino.',[2,3],['it_a1_u21_v02']],
['Lección 3: Documentos y firmas','Comprende qué documento o firma hace falta.','Documento es masculino y firma femenino; d’identità precisa el tipo de documento.',[4,5],['it_a1_u19_v06']],
['Lección 4: Ventanilla y pagos','Habla de una gestión y de cómo pagar.','Allo sportello combina a + lo; pagamento es masculino.',[6,7],['it_a1_u20_v05']],
['Lección 5: Efectivo y recibos','Comprende un pago y conserva el comprobante.','Contanti se usa normalmente en plural; ricevuta es femenino.',[8,9,10,11],['it_a1_u21_v06']]
]);
const u23=makeUnit(23,'Unidad 23: Mensajes y comunicación','Escribe y comprende mensajes breves, y habla de llamadas y respuestas.','Repasa el presente de verbos frecuentes como scrivere, chiamare, leggere y rispondere. Usa mi puoi…? para peticiones sencillas.',{title:'Messaggio y posta elettronica',detail:'Messaggio puede ser un mensaje de texto; posta elettronica es correo electrónico. Email también se usa en italiano.'},[
['messaggio','mensaje','Ti mando un messaggio.','Te mando un mensaje.'],['email','correo electrónico','Leggo la tua email.','Leo tu correo electrónico.'],['chiamata','llamada','Ho una chiamata.','Tengo una llamada.'],['telefono','teléfono','Il telefono è sul tavolo.','El teléfono está sobre la mesa.'],['scrivere','escribir','Devo scrivere a Luca.','Tengo que escribir a Luca.'],['leggere','leer','Leggo il messaggio.','Leo el mensaje.'],['inviare','enviar','Invio una email.','Envío un correo electrónico.'],['rispondere','responder','Puoi rispondere oggi?','¿Puedes responder hoy?'],['richiamare','devolver la llamada','Ti richiamo più tardi.','Te devuelvo la llamada más tarde.'],['voce','voz','Sento la tua voce.','Oigo tu voz.'],['numero','número','Qual è il tuo numero?','¿Cuál es tu número?'],['subito','enseguida','Ti rispondo subito.','Te respondo enseguida.']
],[
['Lección 1: Mensajes y correos','Nombra mensajes y correos electrónicos.','Messaggio es masculino; email puede usarse en femenino o masculino según el uso.',[0,1],['it_a1_u21_v02']],
['Lección 2: Llamadas y teléfono','Habla de una llamada y del teléfono.','Chiamata es femenino; telefono es masculino.',[2,3],['it_a1_u21_v05']],
['Lección 3: Escribir y leer','Expresa acciones sencillas de lectura y escritura.','Scrivere y leggere son infinitivos irregulares en presente.',[4,5],['it_a1_u21_v07']],
['Lección 4: Enviar y responder','Envía un mensaje y pide una respuesta.','Inviare sigue el patrón regular; rispondere usa rispondo/rispondi.',[6,7],['it_a1_u21_v06']],
['Lección 5: Devolver llamadas','Explica cuándo llamarás y cómo contactar.','Richiamare significa volver a llamar; subito indica inmediatez.',[8,9,10,11],['it_a1_u21_v05']]
]);
const u24=makeUnit(24,'Unidad 24: Comunicación cotidiana integrada','Integra recursos A1 para hablar de necesidades, planes, experiencias sencillas y resolver situaciones cotidianas.','Consolida presente, artículos, preposiciones, modales, imperativo informal y expresiones de cortesía. Usa potere, volere y dovere en intercambios breves.',{title:'Necesidad, posibilidad y cortesía',detail:'Avere bisogno di expresa necesidad; è possibile? pregunta por posibilidad. Vorrei es una forma cortés de volere.'},[
['quotidiano','cotidiano','È una situazione quotidiana.','Es una situación cotidiana.'],['situazione','situación','La situazione è semplice.','La situación es sencilla.'],['problema','problema','Ho un piccolo problema.','Tengo un pequeño problema.'],['bisogno','necesidad','Ho bisogno di aiuto.','Necesito ayuda.'],['possibile','posible','È possibile entrare?','¿Es posible entrar?'],['aiuto','ayuda','Ho bisogno di aiuto.','Necesito ayuda.'],['soluzione','solución','Cerchiamo una soluzione.','Buscamos una solución.'],['certo','claro / por supuesto','Certo, posso aiutarti.','Claro, puedo ayudarte.'],['magari','quizá / ojalá','Magari domani.','Quizá mañana.'],['presto','temprano / pronto','Devo partire presto.','Tengo que salir temprano.'],['importante','importante','È importante arrivare in orario.','Es importante llegar a tiempo.'],['finalmente','por fin','Finalmente siamo qui.','Por fin estamos aquí.']
],[
['Lección 1: Situaciones cotidianas','Describe una situación sencilla del día a día.','Quotidiano es adjetivo; situazione es femenino.',[0,1],['it_a1_u21_v07']],
['Lección 2: Problemas y necesidades','Explica un problema y lo que necesitas.','Problema es masculino; avere bisogno di introduce una necesidad.',[2,3],['it_a1_u21_v06']],
['Lección 3: Posibilidad y ayuda','Pregunta si algo es posible y pide ayuda.','È possibile? es una pregunta impersonal; aiuto es masculino.',[4,5],['it_a1_u14_v11']],
['Lección 4: Buscar soluciones','Responde con cortesía y propone una solución.','Certo confirma; magari expresa posibilidad o deseo según el contexto.',[6,7],['it_a1_u21_v02']],
['Lección 5: Integración y cierre A1','Combina recursos conocidos en intercambios cotidianos.','Repasa presto, importante y finalmente; elige el tiempo verbal según el contexto.',[8,9,10,11],['it_a1_u23_v08','it_a1_u22_v01','it_a1_u21_v05','it_a1_u20_v03']]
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

ensureItalianA1LessonPractice([u22, u23, u24]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.A1=root.GUARDI_CURRICULUM_BLOCKS.it.A1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.A1['22-24']={units:[u22,u23,u24]};
})(typeof window!=='undefined'?window:globalThis);
