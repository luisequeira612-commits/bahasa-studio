(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const mc=(vocabId,prompt,options,answer)=>({vocabId,type:'mc',prompt,options,answer,explanation:'Práctica estructural; pendiente de cotejo lingüístico.'});
const tr=(vocabId,prompt,answer)=>({vocabId,type:'translate_es_target',prompt,answer,answerLanguage:'it',explanation:'Traduce al italiano.'});
const fill=(vocabId,prompt,answer)=>({vocabId,type:'fill',prompt,answer,acceptedAnswers:[answer],answerLanguage:'it',explanation:'Completa la frase con la forma italiana adecuada.'});
const order=(vocabId,prompt,words,correctOrder)=>({vocabId,type:'order',prompt,words,correctOrder,explanation:'Construye la frase con los tokens disponibles.'});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});

const u4=[
v('it_a2_u4_v01','la lista della spesa','la lista de compras','Scrivo il pane sulla lista della spesa.','Anoto el pan en la lista de compras.'),
v('it_a2_u4_v02','la quantità','la cantidad','Controllo la quantità dei prodotti.','Reviso la cantidad de los productos.'),
v('it_a2_u4_v03','pesare','pesar','Devo pesare le mele.','Tengo que pesar las manzanas.'),
v('it_a2_u4_v04','la bilancia','la balanza / báscula','La bilancia è accanto alla cassa.','La báscula está cerca de la caja.'),
v('it_a2_u4_v05','sfuso','a granel / suelto','Compro il riso sfuso.','Compro el arroz a granel.'),
v('it_a2_u4_v06','il sacchetto','la bolsa pequeña','Metto le mele nel sacchetto.','Pongo las manzanas en la bolsa.'),
v('it_a2_u4_v07','un pezzo di','un trozo de','Vorrei un pezzo di formaggio.','Quisiera un trozo de queso.'),
v('it_a2_u4_v08','una bottiglia di','una botella de','Prendo una bottiglia di latte.','Llevo una botella de leche.'),
v('it_a2_u4_v09','il totale','el total','Il totale è dodici euro.','El total es de doce euros.'),
v('it_a2_u4_v10','il resto','el cambio / la vuelta','Ecco il resto.','Aquí tiene el cambio.'),
v('it_a2_u4_v11','la moneta','la moneda','Ho una moneta da due euro.','Tengo una moneda de dos euros.'),
v('it_a2_u4_v12','il bancomat','la tarjeta de débito / el cajero automático','Pago con il bancomat.','Pago con tarjeta de débito.')
];
const u5=[
v('it_a2_u5_v01','il tessuto','la tela / el tejido','Questo tessuto è morbido.','Esta tela es suave.'),
v('it_a2_u5_v02','il cotone','el algodón','Preferisco le magliette di cotone.','Prefiero las camisetas de algodón.'),
v('it_a2_u5_v03','la lana','la lana','La sciarpa è di lana.','La bufanda es de lana.'),
v('it_a2_u5_v04','la misura','la medida','Questa misura è troppo grande.','Esta medida es demasiado grande.'),
v('it_a2_u5_v05','la manica','la manga','La manica è corta.','La manga es corta.'),
v('it_a2_u5_v06','il colletto','el cuello de una prenda','La camicia ha il colletto bianco.','La camisa tiene el cuello blanco.'),
v('it_a2_u5_v07','a righe','a rayas','Cerco una maglia a righe.','Busco una prenda a rayas.'),
v('it_a2_u5_v08','a tinta unita','de un solo color / liso','Preferisco una giacca a tinta unita.','Prefiero una chaqueta lisa.'),
v('it_a2_u5_v09','abbinare','combinar / hacer juego','È facile abbinare questi colori.','Es fácil combinar estos colores.'),
v('it_a2_u5_v10','preferire','preferir','Preferisco il cotone alla lana.','Prefiero el algodón a la lana.'),
v('it_a2_u5_v11','stare meglio','quedar mejor','Questa camicia ti sta meglio.','Esta camisa te queda mejor.'),
v('it_a2_u5_v12','il modello','el modelo / diseño','Mi piace questo modello.','Me gusta este diseño.')
];
const u6=[
v('it_a2_u6_v01','la prenotazione','la reserva / la cita reservada','La prenotazione è confermata.','La reserva está confirmada.'),
v('it_a2_u6_v02','la sala d’attesa','la sala de espera','Aspetto nella sala d’attesa.','Espero en la sala de espera.'),
v('it_a2_u6_v03','l’accettazione','la recepción / admisión','L’accettazione apre alle otto.','Admisión abre a las ocho.'),
v('it_a2_u6_v04','la tessera sanitaria','la tarjeta sanitaria','Porto sempre la tessera sanitaria.','Siempre llevo la tarjeta sanitaria.'),
v('it_a2_u6_v05','il controllo','la revisión / el control médico','Ho un controllo domani.','Tengo una revisión mañana.'),
v('it_a2_u6_v06','la visita di controllo','la consulta de seguimiento','La visita di controllo è alle nove.','La consulta de seguimiento es a las nueve.'),
v('it_a2_u6_v07','il certificato medico','el certificado médico','Mi serve un certificato medico.','Necesito un certificado médico.'),
v('it_a2_u6_v08','la guardia medica','el servicio médico de guardia','La guardia medica è aperta di notte.','El servicio médico de guardia está abierto por la noche.'),
v('it_a2_u6_v09','il pronto soccorso','urgencias / el servicio de urgencias','In caso di emergenza, vai al pronto soccorso.','En caso de emergencia, ve a urgencias.'),
v('it_a2_u6_v10','l’infermiera','la enfermera','L’infermiera chiama il paziente.','La enfermera llama al paciente.'),
v('it_a2_u6_v11','la richiesta','la solicitud','Compilo una richiesta per il certificato.','Relleno una solicitud para el certificado.'),
v('it_a2_u6_v12','disponibile','disponible','È disponibile un orario nel pomeriggio.','Hay un horario disponible por la tarde.')
];
const unit4={
unitNumber:4,id:'it_a2_u4',title:'Unidad 4: Compras y cantidades',
desc:'Organiza una compra, pide productos por unidades y comprende el importe y el cambio.',
grammar:'Las expresiones un pezzo di y una bottiglia di introducen cantidades concretas. Se practican los artículos partitivos y la concordancia entre cantidad y producto en contextos de compra.',
trap:{title:'Cantidades y envases',detail:'Un pezzo di indica una porción; una bottiglia di indica un recipiente. Sfuso describe un producto que se vende sin envase individual.'},
vocab:u4,
lessons:[
lesson('Lección 1: Preparar la compra','Organiza una lista y expresa la cantidad que necesitas.','La lista della spesa reúne los productos que se van a comprar; quantità indica cuánto se necesita y pesare expresa la acción de medir el peso.',u4.slice(0,3).map(x=>x.id),[],[
tr(u4[0].id,'Traduce «la lista de compras».','la lista della spesa'),mc(u4[1].id,'¿Qué significa la quantità?',['la cantidad','la báscula','el cambio'],0),tr(u4[2].id,'Traduce «pesar».','pesare')
]),
lesson('Lección 2: Pesar y comprar a granel','Pregunta por el peso y reconoce productos vendidos sueltos.','La bilancia es el instrumento para pesar. Sfuso concuerda con el producto: riso sfuso.',u4.slice(3,6).map(x=>x.id),[],[
tr(u4[3].id,'Traduce «la báscula».','la bilancia'),mc(u4[4].id,'¿Qué significa riso sfuso?',['arroz a granel','arroz cocido','arroz integral'],0),tr(u4[5].id,'Traduce «la bolsa».','il sacchetto')
]),
lesson('Lección 3: Porciones y botellas','Pide una porción o un recipiente de un producto.','Un pezzo di y una bottiglia di expresan cantidades mediante una porción y un recipiente.',u4.slice(6,8).map(x=>x.id),[],[
tr(u4[6].id,'Traduce «un trozo de».','un pezzo di'),tr(u4[7].id,'Traduce «una botella de».','una bottiglia di'),fill(u4[6].id,'Completa: Vorrei ___ pezzo di formaggio.','un')
]),
lesson('Lección 4: El total y el cambio','Comprende el importe final y el dinero que te devuelven.','Il totale expresa la suma final; il resto es el dinero que se devuelve después del pago. La moneta es una pieza de dinero.',u4.slice(8,11).map(x=>x.id),[],[
tr(u4[8].id,'Traduce «el total».','il totale'),tr(u4[9].id,'Traduce «el cambio».','il resto'),mc(u4[10].id,'¿Qué significa la moneta?',['la moneda','la lista','la cantidad'],0)
]),
lesson('Lección 5: Completar una compra','Integra productos, cantidades y formas de pago en una situación cotidiana.','Se recuperan expresiones de frecuencia y lugares del barrio para describir cuándo y dónde se hacen las compras.',[u4[11].id],['it_a2_u1_v04','it_a2_u3_v08'],[
tr(u4[11].id,'Traduce «la tarjeta de débito».','il bancomat'),mc(u4[0].id,'¿Qué significa la lista della spesa?',['la lista de compras','el recibo','la moneda'],0),mc('it_a2_u1_v04','¿Qué significa ogni giorno?',['todos los días','rara vez','después'],0),mc('it_a2_u3_v08','¿Qué significa la banca?',['el banco','la biblioteca','el barrio'],0)
])
],
exercises:[
tr(u4[0].id,'Traduce «la lista de compras».','la lista della spesa'),mc(u4[1].id,'¿Qué significa la quantità?',['la cantidad','la báscula','el cambio'],0),tr(u4[2].id,'Traduce «pesar».','pesare'),tr(u4[3].id,'Traduce «la báscula».','la bilancia'),mc(u4[4].id,'¿Qué significa sfuso?',['a granel','en oferta','urgente'],0),tr(u4[5].id,'Traduce «la bolsa».','il sacchetto'),tr(u4[6].id,'Traduce «un trozo de».','un pezzo di'),tr(u4[7].id,'Traduce «una botella de».','una bottiglia di'),tr(u4[8].id,'Traduce «el total».','il totale'),tr(u4[9].id,'Traduce «el cambio».','il resto'),tr(u4[10].id,'Traduce «la moneda».','la moneta'),tr(u4[11].id,'Traduce «la tarjeta de débito».','il bancomat'),fill(u4[6].id,'Completa: Vorrei ___ pezzo di formaggio.','un'),order(u4[0].id,'Ordena: «Escribo el pan en la lista de compras».',['della','Scrivo','lista','il','sulla','pane','spesa'],['Scrivo','il','pane','sulla','lista','della','spesa']),mc('it_a2_u1_v04','¿Qué significa ogni giorno?',['todos los días','rara vez','después'],0)
]
};
const unit5={
unitNumber:5,id:'it_a2_u5',title:'Unidad 5: Ropa y preferencias',
desc:'Compara tejidos, describe detalles de las prendas y expresa qué diseño prefieres.',
grammar:'Se practican comparaciones sencillas y preferenze con preferire. Stare meglio compara cómo queda una prenda; a righe y a tinta unita describen estampados.', 
trap:{title:'Preferire y las comparaciones',detail:'Preferisco il cotone alla lana expresa una preferencia entre dos opciones. Stare meglio significa «quedar mejor» en este contexto.'},
vocab:u5,
lessons:[
lesson('Lección 1: Tejidos y materiales','Identifica tejidos habituales y describe su tacto.','Tessuto es un término general para el material; cotone y lana nombran fibras textiles.',u5.slice(0,3).map(x=>x.id),[],[
tr(u5[0].id,'Traduce «el tejido».','il tessuto'),tr(u5[1].id,'Traduce «el algodón».','il cotone'),tr(u5[2].id,'Traduce «la lana».','la lana')
]),
lesson('Lección 2: Medidas y detalles','Describe medidas, mangas y cuellos de prendas.','La misura indica una medida o talla; manica y colletto nombran partes de una prenda.',u5.slice(3,6).map(x=>x.id),[],[
tr(u5[3].id,'Traduce «la medida».','la misura'),tr(u5[4].id,'Traduce «la manga».','la manica'),tr(u5[5].id,'Traduce «el cuello de una prenda».','il colletto')
]),
lesson('Lección 3: Estampados','Distingue entre prendas a rayas y de un solo color.','A righe describe un estampado de líneas; a tinta unita describe una superficie de un solo color.',u5.slice(6,8).map(x=>x.id),[],[
tr(u5[6].id,'Traduce «a rayas».','a righe'),tr(u5[7].id,'Traduce «de un solo color».','a tinta unita'),mc(u5[6].id,'¿Qué expresión describe una prenda con líneas?',['a righe','a tinta unita','il tessuto'],0)
]),
lesson('Lección 4: Combinar y preferir','Explica qué colores o materiales prefieres combinar.','Abbinare es un verbo regular en -are. Preferire presenta preferisco en primera persona singular.',u5.slice(8,11).map(x=>x.id),[],[
tr(u5[8].id,'Traduce «combinar».','abbinare'),fill(u5[9].id,'Completa: Io ___ il cotone alla lana.','preferisco'),tr(u5[10].id,'Traduce «quedar mejor».','stare meglio')
]),
lesson('Lección 5: Elegir un diseño','Expresa tu preferencia entre distintos diseños.','Il modello puede referirse al diseño o modelo de una prenda. Se recuperan cantidades y vocabulario de compras.',[u5[11].id],['it_a2_u4_v09','it_a2_u4_v10'],[
tr(u5[11].id,'Traduce «el diseño».','il modello'),mc(u5[10].id,'¿Qué significa ti sta meglio?',['te queda mejor','te cuesta menos','te queda lejos'],0),mc('it_a2_u4_v09','¿Qué significa il totale?',['el total','el cambio','la tela'],0),mc('it_a2_u4_v10','¿Qué significa il resto?',['el cambio','el algodón','la manga'],0)
])
],
exercises:[
tr(u5[0].id,'Traduce «el tejido».','il tessuto'),tr(u5[1].id,'Traduce «el algodón».','il cotone'),tr(u5[2].id,'Traduce «la lana».','la lana'),tr(u5[3].id,'Traduce «la medida».','la misura'),tr(u5[4].id,'Traduce «la manga».','la manica'),tr(u5[5].id,'Traduce «el cuello de una prenda».','il colletto'),tr(u5[6].id,'Traduce «a rayas».','a righe'),tr(u5[7].id,'Traduce «de un solo color».','a tinta unita'),tr(u5[8].id,'Traduce «combinar».','abbinare'),fill(u5[9].id,'Completa: Io ___ il cotone alla lana.','preferisco'),tr(u5[10].id,'Traduce «quedar mejor».','stare meglio'),tr(u5[11].id,'Traduce «el diseño».','il modello'),order(u5[9].id,'Ordena: «Prefiero el algodón a la lana».',['alla','Preferisco','cotone','il','lana'],['Preferisco','il','cotone','alla','lana']),mc('it_a2_u4_v09','¿Qué significa il totale?',['el total','el cambio','la tela'],0),mc('it_a2_u4_v10','¿Qué significa il resto?',['el cambio','el algodón','la manga'],0)
]
};
const unit6={
unitNumber:6,id:'it_a2_u6',title:'Unidad 6: Salud y citas',
desc:'Organiza una cita médica, comprende los servicios de un centro de salud y realiza gestiones sencillas.',
grammar:'Se amplía el vocabulario de servicios sanitarios y trámites: reservar una cita, presentar la tarjeta sanitaria y completar una solicitud. Disponible concuerda con el sustantivo al que acompaña.', 
trap:{title:'La visita di controllo',detail:'Una visita di controllo es una consulta de seguimiento o revisión. No es lo mismo que el pronto soccorso, que atiende urgencias.'},
vocab:u6,
lessons:[
lesson('Lección 1: Reservar y esperar','Comprende una reserva y los espacios de espera de un centro médico.','Prenotazione nombra una reserva; sala d’attesa es el espacio donde se espera antes de una consulta.',u6.slice(0,2).map(x=>x.id),[],[
tr(u6[0].id,'Traduce «la reserva».','la prenotazione'),tr(u6[1].id,'Traduce «la sala de espera».','la sala d’attesa'),mc(u6[0].id,'¿Qué significa la prenotazione è confermata?',['la reserva está confirmada','la consulta ha terminado','la sala está cerrada'],0)
]),
lesson('Lección 2: Admisión y documentación','Reconoce la recepción y el documento sanitario.','Accettazione es el área de admisión; tessera sanitaria es la tarjeta sanitaria que se presenta para los trámites correspondientes.',u6.slice(2,4).map(x=>x.id),[],[
tr(u6[2].id,'Traduce «la recepción / admisión».','l’accettazione'),tr(u6[3].id,'Traduce «la tarjeta sanitaria».','la tessera sanitaria'),mc(u6[3].id,'¿Qué documento es la tessera sanitaria?',['la tarjeta sanitaria','el certificado médico','la solicitud'],0)
]),
lesson('Lección 3: Revisiones y certificados','Habla de una revisión y de un certificado médico.','Il controllo y la visita di controllo se relacionan con una revisión; certificato medico nombra un documento médico.',u6.slice(4,7).map(x=>x.id),[],[
tr(u6[4].id,'Traduce «la revisión».','il controllo'),tr(u6[5].id,'Traduce «la consulta de seguimiento».','la visita di controllo'),tr(u6[6].id,'Traduce «el certificado médico».','il certificato medico')
]),
lesson('Lección 4: Servicios sanitarios','Distingue servicios de atención y al personal sanitario.','La guardia medica es un servicio de atención fuera del horario habitual; il pronto soccorso es el servicio de urgencias. L’infermiera es una profesional sanitaria.',u6.slice(7,10).map(x=>x.id),[],[
tr(u6[7].id,'Traduce «el servicio médico de guardia».','la guardia medica'),tr(u6[8].id,'Traduce «urgencias».','il pronto soccorso'),tr(u6[9].id,'Traduce «la enfermera».','l’infermiera')
]),
lesson('Lección 5: Solicitudes y horarios','Completa una gestión y pregunta por un horario disponible.','Richiesta es una solicitud; disponibile se usa para indicar que existe una opción u horario libre. Se repasa el vocabulario del barrio.',u6.slice(10,12).map(x=>x.id),['it_a2_u3_v02','it_a2_u1_v10'],[
tr(u6[10].id,'Traduce «la solicitud».','la richiesta'),tr(u6[11].id,'Traduce «disponible».','disponibile'),mc('it_a2_u3_v02','¿Qué significa la farmacia?',['la farmacia','el ayuntamiento','la biblioteca'],0),mc('it_a2_u1_v10','¿Qué significa tornare a casa?',['volver a casa','hacer una reserva','esperar'],0)
])
],
exercises:[
tr(u6[0].id,'Traduce «la reserva».','la prenotazione'),tr(u6[1].id,'Traduce «la sala de espera».','la sala d’attesa'),tr(u6[2].id,'Traduce «la recepción / admisión».','l’accettazione'),tr(u6[3].id,'Traduce «la tarjeta sanitaria».','la tessera sanitaria'),tr(u6[4].id,'Traduce «la revisión».','il controllo'),tr(u6[5].id,'Traduce «la consulta de seguimiento».','la visita di controllo'),tr(u6[6].id,'Traduce «el certificado médico».','il certificato medico'),tr(u6[7].id,'Traduce «el servicio médico de guardia».','la guardia medica'),tr(u6[8].id,'Traduce «urgencias».','il pronto soccorso'),tr(u6[9].id,'Traduce «la enfermera».','l’infermiera'),tr(u6[10].id,'Traduce «la solicitud».','la richiesta'),tr(u6[11].id,'Traduce «disponible».','disponibile'),fill(u6[11].id,'Completa: È ___ un orario nel pomeriggio.','disponibile'),order(u6[0].id,'Ordena: «La reserva está confirmada».',['confermata','è','La','prenotazione'],['La','prenotazione','è','confermata']),mc('it_a2_u3_v02','¿Qué significa la farmacia?',['la farmacia','el ayuntamiento','la biblioteca'],0)
]
};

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
const currentUnits = [unit4,unit5,unit6];
const previousUnits = Object.values(root.GUARDI_CURRICULUM_BLOCKS.it.A2).flatMap(block => block.units || []);
ensureItalianA2LessonPractice(currentUnits, previousUnits);
root.GUARDI_CURRICULUM_BLOCKS.it.A2['04-06']={units:currentUnits};
})(typeof window!=='undefined'?window:globalThis);
