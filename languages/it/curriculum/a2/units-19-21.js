(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const tr=(vocabId,prompt,answer)=>({vocabId,type:'translate_es_target',prompt,answer,answerLanguage:'it',explanation:'Traduce al italiano.'});
const mc=(vocabId,prompt,options,answer)=>({vocabId,type:'mc',prompt,options,answer,explanation:'Práctica estructural; pendiente de cotejo lingüístico.'});
const fill=(vocabId,prompt,answer)=>({vocabId,type:'fill',prompt,answer,acceptedAnswers:[answer],answerLanguage:'it',explanation:'Completa la frase.'});
const order=(vocabId,prompt,words,correctOrder)=>({vocabId,type:'order',prompt,words,correctOrder,explanation:'Ordena la frase.'});
const mask=(sentence,target)=>{const forms=[target,target.replace(/^(?:l['’]|il |lo |la |i |gli |le |un |uno |una )/i,'')];for(const form of forms){if(!form)continue;const i=sentence.toLocaleLowerCase('it').indexOf(form.toLocaleLowerCase('it'));if(i>=0)return sentence.slice(0,i)+'___'+sentence.slice(i+form.length);}return '___';};
const reviewAnswers={
'it_a2_u7_v03':'il tabellone','it_a2_u8_v10':'la cancellazione',
'it_a2_u19_v01':'l’avviso','it_a2_u19_v02':'il cartello',
'it_a2_u16_v02':'la scadenza','it_a2_u16_v11':'la consegna',
'it_a2_u18_v06':'l’imprevisto','it_a2_u18_v08':'avvisare',
'it_a2_u9_v04':'il rimborso','it_a2_u18_v01':'purtroppo'
};
function makeUnit(number,title,desc,grammar,trap,words,lessonSpecs){
 const vocab=words.map((w,i)=>v('it_a2_u'+number+'_v'+String(i+1).padStart(2,'0'),...w));
 const ids=vocab.map(x=>x.id);
 const lessons=lessonSpecs.map(s=>{
  const own=s[3].map(index=>ids[index]),reviews=s[4]||[];
  const exercises=[
   ...own.map(id=>tr(id,'Traduce «'+vocab[ids.indexOf(id)].esp+'».',vocab[ids.indexOf(id)].target)),
   ...reviews.map(id=>tr(id,'Recupera el vocabulario anterior: «'+reviewAnswers[id]+'».',reviewAnswers[id])),
   fill(own[0],'Completa: '+mask(vocab[ids.indexOf(own[0])].ex,vocab[ids.indexOf(own[0])].target),vocab[ids.indexOf(own[0])].target)
  ];
  return {title:s[0],objective:s[1],grammar:s[2],vocabIds:own,reviewVocabIds:reviews,exercises};
 });
 const first=vocab[0],second=vocab[1],third=vocab[2],orderWords=first.ex.split(' ');
 return {unitNumber:number,id:'it_a2_u'+number,title,desc,grammar,trap,vocab,lessons,exercises:[
  ...vocab.map(x=>tr(x.id,'Traduce «'+x.esp+'».',x.target)),
  order(first.id,'Ordena: «'+first.exEsp+'».',orderWords.slice().reverse(),orderWords),
  fill(second.id,'Completa: '+mask(second.ex,second.target),second.target),
  mc(third.id,'¿Qué significa «'+third.target+'»?',[third.esp,'una palabra distinta','ninguna de las anteriores'],0)
 ]};
}
const u19=makeUnit(19,'Unidad 19: Avisos e instrucciones','Comprende carteles, avisos de seguridad y normas sencillas en espacios públicos.','Se reconocen avisos con si impersonale: qui non si fuma, si entra da questa porta. Se practican el imperativo y expresiones para indicar obligación, prohibición y permiso.',{title:'Si impersonale en los avisos',detail:'En los carteles, si + verbo puede expresar una norma general: qui non si fuma, si prega di attendere. No identifica a una persona concreta.'},[
['l’avviso','el aviso','L’avviso è vicino alla porta.','El aviso está cerca de la puerta.'],
['il cartello','el cartel / letrero','Il cartello indica l’uscita.','El cartel indica la salida.'],
['il divieto','la prohibición','Il divieto di accesso è segnalato.','La prohibición de acceso está señalizada.'],
['obbligatorio','obligatorio','Il casco è obbligatorio.','El casco es obligatorio.'],
['vietato','prohibido','È vietato fumare qui.','Está prohibido fumar aquí.'],
['consentito','permitido','È consentito entrare con il biglietto.','Está permitido entrar con el billete.'],
['fare attenzione','prestar atención / tener cuidado','Bisogna fare attenzione alle scale.','Hay que tener cuidado con las escaleras.'],
['seguire le istruzioni','seguir las instrucciones','Segui le istruzioni sul cartello.','Sigue las instrucciones del cartel.'],
['l’uscita di sicurezza','la salida de emergencia','L’uscita di sicurezza è a sinistra.','La salida de emergencia está a la izquierda.'],
['il piano terra','la planta baja','La reception è al piano terra.','La recepción está en la planta baja.'],
['la freccia','la flecha','Segui la freccia blu.','Sigue la flecha azul.'],
['in caso di','en caso de','In caso di incendio, usa le scale.','En caso de incendio, usa las escaleras.']
],[
['Lección 1: Avisos y carteles','Identifica un aviso y comprende la información de un letrero.','Avviso es masculino; cartello también. En los espacios públicos suelen aparecer avisos breves y directos.',[0,1],['it_a2_u7_v03']],
['Lección 2: Prohibiciones y obligaciones','Comprende si algo está prohibido o es obligatorio.','Divieto nombra una prohibición; obbligatorio concuerda con el sustantivo: casco obbligatorio.',[2,3],['it_a2_u16_v02']],
['Lección 3: Permisos y normas','Distingue entre una acción prohibida y una permitida.','Vietato y consentito aparecen a menudo con infinitivo: è vietato fumare, è consentito entrare.',[4,5],['it_a2_u8_v10']],
['Lección 4: Atención e instrucciones','Sigue instrucciones sencillas y presta atención a una indicación.','Fare attenzione a + sustantivo; seguire le istruzioni puede ir con el imperativo informal segui.',[6,7],['it_a2_u16_v11']],
['Lección 5: Salidas y seguridad','Localiza una salida de emergencia y sigue indicaciones de seguridad.','Uscita di sicurezza y piano terra aparecen en edificios; in caso di introduce una situación posible.',[8,9,10,11],['it_a2_u18_v06']]
]);
const u20=makeUnit(20,'Unidad 20: Normas y trámites','Comprende los pasos básicos de un trámite, reúne documentos y completa formularios sencillos.','Se practica prima di + infinitivo para ordenar pasos: prima di firmare, controlla il modulo. Se reconoce si impersonale en instrucciones administrativas y se ordenan acciones con poi e dopo.',{title:'Prima di + infinitivo',detail:'Prima di + infinitivo indica que una acción debe realizarse antes de otra: prima di firmare, leggi il documento; prima di uscire, ritira la ricevuta.'},[
['il regolamento','el reglamento','Il regolamento è disponibile online.','El reglamento está disponible en línea.'],
['il modulo online','el formulario en línea','Compilo il modulo online.','Relleno el formulario en línea.'],
['la firma','la firma','Manca la firma in fondo alla pagina.','Falta la firma al final de la página.'],
['firmare','firmar','Devo firmare il documento.','Tengo que firmar el documento.'],
['allegare','adjuntar','È necessario allegare una fotocopia.','Es necesario adjuntar una fotocopia.'],
['la fotocopia','la fotocopia','Serve una fotocopia del passaporto.','Hace falta una fotocopia del pasaporte.'],
['la pratica','el expediente / trámite','La pratica è ancora in corso.','El trámite todavía está en curso.'],
['il permesso','el permiso','Chiedo il permesso di soggiorno.','Solicito el permiso de residencia.'],
['il rinnovo','la renovación','Il rinnovo del documento richiede tempo.','La renovación del documento requiere tiempo.'],
['la ricevuta','el recibo / comprobante','Conservo la ricevuta del pagamento.','Guardo el comprobante del pago.'],
['l’ufficio competente','la oficina competente','L’ufficio competente esamina la domanda.','La oficina competente examina la solicitud.'],
['il documento richiesto','el documento solicitado / requerido','Porta il documento richiesto allo sportello.','Lleva el documento requerido a la ventanilla.']
],[
['Lección 1: Reglamentos y formularios','Consulta un reglamento y completa un formulario digital.','Regolamento es masculino; modulo online es una expresión nominal para un formulario en línea.',[0,1],['it_a2_u19_v01']],
['Lección 2: Firmas y documentos','Comprueba dónde firmar y qué documento debes presentar.','Firma es el sustantivo; firmare es el verbo. Prima di firmare introduce un paso previo.',[2,3],['it_a2_u16_v11']],
['Lección 3: Adjuntar copias','Adjunta una copia de un documento requerido.','Allegare significa adjuntar; fotocopia es femenino. Se usa allegare una fotocopia.',[4,5],['it_a2_u19_v02']],
['Lección 4: Expedientes y permisos','Pregunta por el estado de un trámite y un permiso.','Pratica puede designar un expediente o trámite; permesso aparece en permesso di soggiorno.',[6,7],['it_a2_u18_v06']],
['Lección 5: Renovaciones y comprobantes','Comprende una renovación y conserva el comprobante.','Rinnovo es masculino; ricevuta es femenino. Prima di uscire, ritira la ricevuta.',[8,9,10,11],['it_a2_u16_v02']]
]);
const u21=makeUnit(21,'Unidad 21: Mensajes y llamadas','Deja mensajes, devuelve llamadas y comprende información sencilla de una conversación telefónica o un correo.','Se practican pronombres de objeto directo e indirecto en mensajes: ti richiamo, Le lascio un messaggio, ti inoltro il file. Se reconoce el registro formal Lei en llamadas.',{title:'Ti richiamo y Le lascio un messaggio',detail:'Richiamare qualcuno lleva objeto directo: ti richiamo. Lasciare un messaggio a qualcuno lleva objeto indirecto: Le lascio un messaggio.'},[
['il messaggio vocale','el mensaje de voz','Ho ascoltato il messaggio vocale.','Escuché el mensaje de voz.'],
['la segreteria telefonica','el contestador automático','Lascia un messaggio sulla segreteria telefonica.','Deja un mensaje en el contestador automático.'],
['richiamare','devolver la llamada / volver a llamar','Richiamare il cliente dopo la riunione è una buona idea.','Te vuelvo a llamar después de la reunión.'],
['lasciare un messaggio','dejar un mensaje','Le lascio un messaggio in segreteria.','Le dejo un mensaje en el contestador.'],
['il numero interno','la extensión telefónica','Qual è il numero interno dell’ufficio?','¿Cuál es la extensión de la oficina?'],
['la linea occupata','la línea ocupada','La linea è occupata in questo momento.','La línea está ocupada en este momento.'],
['la chiamata persa','la llamada perdida','Ho una chiamata persa sul telefono.','Tengo una llamada perdida en el teléfono.'],
['il contatto','el contacto','Salvo il contatto nella rubrica.','Guardo el contacto en la agenda.'],
['il destinatario','el destinatario','Controlla il destinatario del messaggio.','Comprueba el destinatario del mensaje.'],
['inoltrare','reenviar','Ti inoltro il messaggio appena posso.','Te reenvío el mensaje en cuanto pueda.'],
['l’allegato','el archivo adjunto','L’allegato è nel messaggio.','El archivo adjunto está en el mensaje.'],
['ricevere una chiamata','recibir una llamada','Non posso ricevere una chiamata adesso.','No puedo recibir una llamada ahora.']
],[
['Lección 1: Mensajes de voz','Comprende un mensaje de voz y dónde escucharlo.','Messaggio vocale es masculino; segreteria telefonica es femenino y puede referirse al contestador automático.',[0,1],['it_a2_u18_v08']],
['Lección 2: Devolver llamadas','Explica cuándo volverás a llamar a alguien.','Richiamare qualcuno lleva un objeto directo: ti richiamo (te vuelvo a llamar).',[2,3],['it_a2_u18_v01']],
['Lección 3: Extensiones y líneas','Pregunta por una extensión y comprende si la línea está ocupada.','Numero interno identifica una extensión; la linea è occupata es una expresión habitual.',[4,5],['it_a2_u7_v04']],
['Lección 4: Llamadas y contactos','Identifica una llamada perdida y guarda un contacto.','Chiamata persa es una llamada no contestada; contatto puede guardarse nella rubrica.',[6,7],['it_a2_u9_v04']],
['Lección 5: Reenviar mensajes y adjuntos','Comprueba el destinatario y reenvía un mensaje con su archivo adjunto.','Destinatario es masculino; inoltrare significa reenviar; allegato nombra el archivo adjunto.',[8,9,10,11],['it_a2_u16_v11']]
]);

function ensureItalianA2LessonPractice(units, previousUnits) {
  const vocabById = new Map([...previousUnits, ...units].flatMap(unit => unit.vocab.map(word => [word.id, word])));
  for (const unit of units) {
    const introduced = new Set();
    for (const [lessonIndex, lesson] of unit.lessons.entries()) {
      const exercises = lesson.exercises || (lesson.exercises = []);
      if (exercises.length > 12) throw new Error(unit.id + ' / ' + lesson.title + ': more than 12 authored lesson exercises.');
      const existingPrompts = new Set(exercises.map(item => String(item.prompt || '').trim().toLocaleLowerCase('it')));
      const ids = [...new Set([...introduced, ...(lesson.reviewVocabIds || []), ...(lesson.vocabIds || [])])];
      const pool = ids.map(id => vocabById.get(id)).filter(word => word && word.target && word.esp && word.ex);
      const generated = [];
      const add = exercise => {
        const prompt = String(exercise.prompt || '').trim().toLocaleLowerCase('it');
        if (!prompt || existingPrompts.has(prompt)) return;
        existingPrompts.add(prompt);
        generated.push(exercise);
      };
      for (const [wordIndex, word] of pool.entries()) {
        const otherWords = pool.filter(item => item.id !== word.id);
        const meaningOptions = [...new Set([word.esp, ...otherWords.map(item => item.esp)])].slice(0, 3);
        if (meaningOptions.length >= 2) {
          const shift = (unit.unitNumber + lessonIndex + wordIndex) % meaningOptions.length;
          const options = meaningOptions.slice(shift).concat(meaningOptions.slice(0, shift));
          add({ vocabId: word.id, type: 'mc', prompt: '¿Qué significa «' + word.target + '» en italiano?', options, answer: options.indexOf(word.esp), explanation: 'Identifica el significado de una expresión ya presentada.' });
        }
        add({ vocabId: word.id, type: 'translate_es_target', prompt: 'Escribe en italiano: «' + word.esp + '».', answer: word.target, answerLanguage: 'it', explanation: 'Recuperación activa del vocabulario.' });
        const escaped = word.target.replace(/[.*+?^${}()|[\]\\]/g, '\\root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};');
        const forms = [word.target, word.target.replace(/^(?:l['’]|il |lo |la |i |gli |le |un |uno |una )/i, '')].filter(Boolean);
        let masked = word.ex;
        let answer = word.target;
        let found = false;
        for (const form of forms) {
          const index = masked.toLocaleLowerCase('it').indexOf(form.toLocaleLowerCase('it'));
          if (index >= 0) {
            masked = masked.slice(0, index) + '___' + masked.slice(index + form.length);
            found = true;
            break;
          }
        }
        if (found) add({ vocabId: word.id, type: 'fill', prompt: 'Completa la frase: ' + masked, answer, acceptedAnswers: [answer], answerLanguage: 'it', explanation: 'Recupera la expresión dentro de un contexto.' });
        const tokens = String(word.ex).trim().split(/\s+/);
        if (tokens.length >= 2 && tokens.length <= 12) {
          const scrambled = tokens.slice(1).concat(tokens[0]);
          add({ vocabId: word.id, type: 'order', prompt: 'Reconstruye la frase italiana: «' + word.exEsp + '».', words: scrambled, correctOrder: tokens, explanation: 'Ordena los elementos para reconstruir una frase completa.' });
        }
        if (word.exEsp && word.exEsp !== word.esp) {
          add({ vocabId: word.id, type: 'translate_es_target', prompt: 'Traduce al italiano la frase: «' + word.exEsp + '».', answer: word.ex, answerLanguage: 'it', explanation: 'Aplica el vocabulario en una situación contextualizada.' });
          const contextOptions = [...new Set([word.exEsp, ...otherWords.map(item => item.exEsp).filter(Boolean)])].slice(0, 3);
          if (contextOptions.length >= 2) {
            const shift = (unit.unitNumber + lessonIndex + wordIndex + 1) % contextOptions.length;
            const options = contextOptions.slice(shift).concat(contextOptions.slice(0, shift));
            add({ vocabId: word.id, type: 'mc', prompt: '¿Qué comunica esta frase: «' + word.ex + '»?', options, answer: options.indexOf(word.exEsp), explanation: 'Interpreta el sentido de una frase ya trabajada.' });
          }
        }
      }
      if (exercises.length + generated.length < 12) {
        throw new Error(unit.id + ' / ' + lesson.title + ': insufficient distinct contextual practice (' + exercises.length + ' existing, ' + generated.length + ' new).');
      }
      const selected = [];
      for (const type of ['mc', 'order', 'translate_es_target', 'fill']) {
        if (!exercises.some(item => item.type === type)) {
          const index = generated.findIndex(item => item.type === type);
          if (index >= 0) selected.push(generated.splice(index, 1)[0]);
        }
      }
      exercises.push(...selected, ...generated.slice(0, Math.max(0, 12 - exercises.length - selected.length)));
      if (exercises.length !== 12) throw new Error(unit.id + ' / ' + lesson.title + ': expected exactly 12 exercises, received ' + exercises.length + '.');
      for (const id of lesson.vocabIds || []) introduced.add(id);
    }
  }
}

root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.A2=root.GUARDI_CURRICULUM_BLOCKS.it.A2||{};
const currentUnits = [u19,u20,u21];
const previousUnits = Object.values(root.GUARDI_CURRICULUM_BLOCKS.it.A2).flatMap(block => block.units || []);
ensureItalianA2LessonPractice(currentUnits, previousUnits);
root.GUARDI_CURRICULUM_BLOCKS.it.A2['19-21']={units:currentUnits};
})(typeof window!=='undefined'?window:globalThis);
