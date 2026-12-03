(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const tr=(vocabId,prompt,answer)=>({vocabId,type:'translate_es_target',prompt,answer,answerLanguage:'it',explanation:'Traduce al italiano.'});
const mc=(vocabId,prompt,options,answer)=>({vocabId,type:'mc',prompt,options,answer,explanation:'Práctica estructural; pendiente de cotejo lingüístico.'});
const fill=(vocabId,prompt,answer)=>({vocabId,type:'fill',prompt,answer,acceptedAnswers:[answer],answerLanguage:'it',explanation:'Completa la frase.'});
const order=(vocabId,prompt,words,correctOrder)=>({vocabId,type:'order',prompt,words,correctOrder,explanation:'Ordena la frase.'});
const mask=(sentence,target)=>{const i=sentence.toLowerCase().indexOf(target.toLowerCase());return i<0?'___':sentence.slice(0,i)+'___'+sentence.slice(i+target.length);};
const reviewAnswers={
'it_a2_u3_v06':'la fermata dell’autobus','it_a2_u1_v04':'ogni giorno',
'it_a2_u6_v01':'la prenotazione','it_a2_u6_v04':'la tessera sanitaria',
'it_a2_u6_v10':'la richiesta','it_a2_u6_v11':'disponibile',
'it_a2_u3_v09':'vicino a','it_a2_u3_v10':'lontano da',
'it_a2_u4_v09':'il totale','it_a2_u7_v03':'il tabellone','it_a2_u7_v04':'il ritardo',
'it_a2_u8_v05':'la tassa di soggiorno','it_a2_u8_v06':'il documento d’identità'
};
function makeUnit(number,title,desc,grammar,trap,words,lessonSpecs){
 const vocab=words.map((w,i)=>v('it_a2_u'+number+'_v'+String(i+1).padStart(2,'0'),...w));
 const ids=vocab.map(x=>x.id);
 const lessons=lessonSpecs.map(s=>{
  const own=s[3].map(index=>ids[index]), reviews=s[4]||[];
  const exercises=[
   ...own.map(id=>tr(id,'Traduce «'+vocab[ids.indexOf(id)].esp+'».',vocab[ids.indexOf(id)].target)),
   ...reviews.map(id=>tr(id,'Recupera el vocabulario anterior: «'+reviewAnswers[id]+'».',reviewAnswers[id])),
   fill(own[0],'Completa: '+mask(vocab[ids.indexOf(own[0])].ex,vocab[ids.indexOf(own[0])].target),vocab[ids.indexOf(own[0])].target)
  ];
  return {title:s[0],objective:s[1],grammar:s[2],vocabIds:own,reviewVocabIds:reviews,exercises};
 });
 const first=vocab[0],second=vocab[1],third=vocab[2];
 return {unitNumber:number,id:'it_a2_u'+number,title,desc,grammar,trap,vocab,lessons,exercises:[
  ...vocab.map(x=>tr(x.id,'Traduce «'+x.esp+'».',x.target)),
  order(first.id,'Ordena: «'+first.exEsp+'».',first.ex.split(' '),first.ex.split(' ')),
  fill(second.id,'Completa: '+mask(second.ex,second.target),second.target),
  mc(third.id,'¿Qué significa «'+third.target+'»?',[third.esp,'una palabra distinta','ninguna de las anteriores'],0)
 ]};
}
const u7=makeUnit(7,'Unidad 7: Transporte público y conexiones','Comprende información de trenes y autobuses, valida un título de transporte y resuelve cambios de recorrido.','Se amplía el vocabulario de transporte. Se introducen los pronombres directos lo/la/li/le en contexto: Hai il biglietto? Sì, lo convalido. Se practican expresiones de tiempo y causa para explicar retrasos y conexiones.',{title:'Convalidare un biglietto',detail:'Convalidare significa validar un título de transporte. El pronombre lo puede sustituir a il biglietto: Lo convalido prima di salire.'},[
['l’abbonamento','el abono / pase','L’abbonamento mensile costa quaranta euro.','El abono mensual cuesta cuarenta euros.'],
['il binario','la vía / andén numerado','Il treno parte dal binario quattro.','El tren sale de la vía cuatro.'],
['il tabellone','el panel informativo','Controllo il tabellone delle partenze.','Consulto el panel de salidas.'],
['il ritardo','el retraso','Il treno ha venti minuti di ritardo.','El tren lleva veinte minutos de retraso.'],
['la coincidenza','el enlace / transbordo','Perdo la coincidenza per Roma.','Pierdo el enlace hacia Roma.'],
['convalidare','validar','Devo convalidare il biglietto.','Tengo que validar el billete.'],
['l’obliteratrice','la máquina para validar billetes','L’obliteratrice è vicino alla porta.','La máquina para validar está cerca de la puerta.'],
['la corsa','el servicio / trayecto programado','L’ultima corsa parte alle undici.','El último servicio sale a las once.'],
['il capolinea','la terminal / última parada','Scendo al capolinea.','Me bajo en la terminal.'],
['la navetta','el autobús lanzadera','La navetta collega l’aeroporto al centro.','El autobús lanzadera conecta el aeropuerto con el centro.'],
['lo sciopero','la huelga','Oggi c’è uno sciopero dei treni.','Hoy hay una huelga de trenes.'],
['il supplemento','el suplemento','Per questo treno serve un supplemento.','Para este tren hace falta un suplemento.']
],[
['Lección 1: Abonos y andenes','Identifica el tipo de título de transporte y la vía de salida.','Abbonamento nombra un pase válido durante un periodo; binario identifica la vía desde la que sale el tren.',[0,1],['it_a2_u3_v06']],
['Lección 2: Paneles y retrasos','Consulta salidas y comprende avisos de demora.','Tabellone suele aparecer en tabellone delle partenze; ritardo indica que algo llega o sale más tarde.',[2,3],['it_a2_u1_v04']],
['Lección 3: Enlaces y validación','Habla de una conexión y valida el billete.','Coincidenza puede ser un enlace entre servicios. Convalidare se usa con el título de transporte; lo puede sustituir a il biglietto.',[4,5],[]],
['Lección 4: Máquinas y servicios','Reconoce dónde validar y qué servicio tomar.','Obliteratrice es la máquina para validar el billete; corsa indica un servicio programado.',[6,7],['it_a2_u3_v06']],
['Lección 5: Terminales e incidencias','Comprende una lanzadera, una terminal y avisos de huelga o suplemento.','Capolinea es el final de una línea; navetta conecta dos puntos; sciopero y supplemento aparecen en avisos de transporte.',[8,9,10,11],['it_a2_u3_v09']]
]);
const u8=makeUnit(8,'Unidad 8: Servicios y condiciones de alojamiento','Pregunta por las condiciones de una estancia, deja el equipaje y comprende los cargos y trámites del alojamiento.','Se practican expresiones para pedir información y los pronombres directos lo/la en respuestas breves: La colazione è inclusa? Sì, è inclusa. Il modulo? Lo compilo subito. Se amplían cuantificadores y preposiciones articuladas en contexto.',{title:'Mezza pensione y pensione completa',detail:'Mezza pensione suele incluir desayuno y otra comida principal; pensione completa incluye las comidas principales. Las condiciones exactas dependen del alojamiento.'},[
['il pernottamento','la pernoctación / noche de alojamiento','Il pernottamento include la colazione.','La noche de alojamiento incluye el desayuno.'],
['la mezza pensione','la media pensión','Abbiamo scelto la mezza pensione.','Hemos elegido la media pensión.'],
['la pensione completa','la pensión completa','La pensione completa costa di più.','La pensión completa cuesta más.'],
['il deposito bagagli','la consigna de equipaje','Lascio la valigia al deposito bagagli.','Dejo la maleta en la consigna de equipaje.'],
['la tassa di soggiorno','la tasa turística','La tassa di soggiorno si paga in albergo.','La tasa turística se paga en el hotel.'],
['il documento d’identità','el documento de identidad','Mostro il documento d’identità alla reception.','Muestro el documento de identidad en recepción.'],
['il modulo','el formulario','Compilo il modulo per gli ospiti.','Relleno el formulario para los huéspedes.'],
['il check-in','el registro de entrada','Il check-in è disponibile dalle quattordici.','El registro de entrada está disponible desde las catorce.'],
['il check-out','el registro de salida','Il check-out è entro le undici.','El registro de salida es antes de las once.'],
['la tariffa','la tarifa','La tariffa cambia secondo la stagione.','La tarifa cambia según la temporada.'],
['la cancellazione','la cancelación','La cancellazione è gratuita fino a lunedì.','La cancelación es gratuita hasta el lunes.'],
['la caparra','el anticipo / depósito de reserva','Per confermare serve una caparra.','Para confirmar hace falta un anticipo.']
],[
['Lección 1: Noches y comidas','Pregunta qué comidas están incluidas en la estancia.','Pernottamento se refiere a la noche de alojamiento; mezza pensione y pensione completa describen modalidades de comidas.',[0,1,2],['it_a2_u6_v01']],
['Lección 2: Equipaje y documentos','Deja el equipaje y presenta un documento de identidad.','Deposito bagagli es una instalación para guardar equipaje; documento d’identità identifica el documento solicitado.',[3,4,5],['it_a2_u6_v04']],
['Lección 3: Formularios y entrada','Completa un formulario y pregunta por el registro de entrada.','Modulo es masculino. Check-in se usa para el registro de entrada; el pronombre lo puede sustituir a il modulo.',[6,7],['it_a2_u6_v10']],
['Lección 4: Salida y tarifas','Comprende el horario de salida y los cargos de la estancia.','Check-out indica el registro de salida; tariffa es el precio aplicado a un servicio.',[8,9],['it_a2_u4_v09']],
['Lección 5: Cancelar y dejar un anticipo','Pregunta por las condiciones de cancelación y el anticipo.','Cancellazione es un sustantivo femenino; caparra es una cantidad entregada para confirmar una reserva.',[10,11],['it_a2_u6_v11']]
]);
const u9=makeUnit(9,'Unidad 9: Problemas y solicitudes de ayuda','Explica un problema durante un viaje, presenta una reclamación y solicita una solución o un servicio de asistencia.','Se practican los pronombres indirectos mi/ti/gli/le en peticiones y respuestas: Mi può aiutare? Le mando il modulo. Se consolidan los pronombres directos lo/la/li/le para referirse a objetos y documentos.',{title:'Rimborso y reclamo',detail:'Rimborso es la devolución de dinero; reclamo es una reclamación formal. Para describir un objeto perdido se usa smarrito, que concuerda en género y número.'},[
['smarrire','perder / extraviar','Ho paura di smarrire il passaporto.','Tengo miedo de perder el pasaporte.'],
['smarrito','perdido / extraviado','Il bagaglio smarrito è stato ritrovato.','El equipaje perdido ha sido encontrado.'],
['il guasto','la avería','A causa di un guasto, il treno è fermo.','Debido a una avería, el tren está detenido.'],
['il rimborso','el reembolso','Chiedo il rimborso del biglietto.','Solicito el reembolso del billete.'],
['il reclamo','la reclamación','Presento un reclamo al servizio clienti.','Presento una reclamación al servicio de atención al cliente.'],
['l’assistenza','la asistencia','Ho bisogno di assistenza.','Necesito asistencia.'],
['lo sportello','la ventanilla','Lo sportello informazioni è al piano terra.','La ventanilla de información está en la planta baja.'],
['compilare','rellenar / completar un formulario','Devo compilare questo modulo.','Tengo que rellenar este formulario.'],
['sostitutivo','sustitutivo / de reemplazo','Aspettiamo un autobus sostitutivo.','Esperamos un autobús de reemplazo.'],
['annullato','cancelado','Il volo è stato annullato.','El vuelo ha sido cancelado.'],
['il disservizio','la interrupción / deficiencia del servicio','Mi scuso per il disservizio.','Me disculpo por la interrupción del servicio.'],
['la denuncia','la denuncia','Faccio una denuncia per il furto.','Presento una denuncia por el robo.']
],[
['Lección 1: Objetos perdidos','Explica que has perdido un objeto o que un equipaje no aparece.','Smarrire es un verbo en -ire; smarrito funciona como participio o adjetivo y concuerda con el sustantivo.',[0,1],['it_a2_u8_v05']],
['Lección 2: Averías y reembolsos','Describe una avería y pide que te devuelvan el importe.','Guasto nombra una avería; rimborso es el reembolso. El pronombre lo puede sustituir a il biglietto: Lo chiedo.',[2,3],['it_a2_u7_v04']],
['Lección 3: Reclamaciones y asistencia','Presenta una reclamación y solicita ayuda.','Reclamo se usa para una reclamación; assistenza aparece en chiedere assistenza. El pronombre indirecto mi indica a quién se ayuda.',[4,5],['it_a2_u6_v10']],
['Lección 4: Ventanillas y formularios','Pregunta dónde entregar un formulario y cómo completarlo.','Sportello puede designar una ventanilla de atención; compilare se usa con modulo. Gli/le/mi pueden indicar a quién se entrega o solicita algo.',[6,7],['it_a2_u8_v06']],
['Lección 5: Servicios interrumpidos y denuncias','Comprende un transporte de reemplazo, una cancelación y una denuncia.','Sostitutivo describe un servicio que reemplaza a otro; annullato concuerda con el sustantivo; disservizio y denuncia nombran gestiones distintas.',[8,9,10,11],['it_a2_u7_v03']]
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
root.GUARDI_CURRICULUM_BLOCKS['it']=root.GUARDI_CURRICULUM_BLOCKS['it']||{};
root.GUARDI_CURRICULUM_BLOCKS['it'].A2=root.GUARDI_CURRICULUM_BLOCKS['it'].A2||{};
const currentUnits = [u7,u8,u9];
const previousUnits = Object.values(root.GUARDI_CURRICULUM_BLOCKS.it.A2).flatMap(block => block.units || []);
ensureItalianA2LessonPractice(currentUnits, previousUnits);
root.GUARDI_CURRICULUM_BLOCKS.it.A2['07-09']={units:currentUnits};
})(typeof window!=='undefined'?window:globalThis);
