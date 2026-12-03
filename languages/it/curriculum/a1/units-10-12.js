(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const mc=(vocabId,prompt,options,answer)=>({vocabId,type:'mc',prompt,options,answer,explanation:'Práctica estructural; pendiente de cotejo lingüístico.'});
const order=(vocabId,prompt,words,correctOrder)=>({vocabId,type:'order',prompt,words,correctOrder,explanation:'Construye la frase con los tokens disponibles.'});
const tr=(vocabId,prompt,answer)=>({vocabId,type:'translate_es_target',prompt,answer,answerLanguage:'it',explanation:'Traduce al italiano.'});
const fill=(vocabId,prompt,answer)=>({vocabId,type:'fill',prompt,answer,acceptedAnswers:[answer],answerLanguage:'it',explanation:'Completa la frase con la forma italiana adecuada.'});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});

const u10=[
v('it_a1_u10_v01','negozio','tienda','Il negozio è aperto.','La tienda está abierta.'),
v('it_a1_u10_v02','comprare','comprar','Voglio comprare il pane.','Quiero comprar pan.'),
v('it_a1_u10_v03','prezzo','precio','Qual è il prezzo?','¿Cuál es el precio?'),
v('it_a1_u10_v04','soldi','dinero','Non ho molti soldi.','No tengo mucho dinero.'),
v('it_a1_u10_v05','pagare','pagar','Devo pagare alla cassa.','Tengo que pagar en caja.'),
v('it_a1_u10_v06','carta','tarjeta','Pago con la carta.','Pago con tarjeta.'),
v('it_a1_u10_v07','contanti','efectivo','Preferisco pagare in contanti.','Prefiero pagar en efectivo.'),
v('it_a1_u10_v08','scontrino','recibo / ticket','Vorrei lo scontrino.','Quisiera el recibo.'),
v('it_a1_u10_v09','taglia','talla','Che taglia porti?','¿Qué talla usas?'),
v('it_a1_u10_v10','colore','color','Mi piace questo colore.','Me gusta este color.'),
v('it_a1_u10_v11','costare','costar','Quanto costa questa maglietta?','¿Cuánto cuesta esta camiseta?'),
v('it_a1_u10_v12','economico','económico / barato','Cerco un prodotto economico.','Busco un producto económico.')
];
const u10Lessons=[
lesson('Lección 1: En las tiendas','Identifica una tienda y expresa qué quieres comprar.','Negozio significa tienda; comprare es el infinitivo «comprar». Usa voglio + infinitivo para expresar «quiero».',u10.slice(0,3).map(x=>x.id),[],[
mc(u10[0].id,'¿Qué significa negozio?',['tienda','estación','escuela'],0),tr(u10[1].id,'Traduce «comprar».','comprare'),fill(u10[2].id,'Completa: Qual è il ___?','prezzo'),order(u10[1].id,'Ordena: «Quiero comprar pan».',['comprare','Voglio','il','pane'],['Voglio','comprare','il','pane'])
]),
lesson('Lección 2: Pagar una compra','Habla del dinero y de las formas de pago.','Soldi es una forma plural usada para «dinero». Pagare significa pagar; carta puede referirse a una tarjeta según el contexto.',u10.slice(3,6).map(x=>x.id),['it_a1_u9_v07'],[
tr(u10[3].id,'Traduce «dinero».','soldi'),mc(u10[4].id,'¿Qué significa pagare?',['pagar','comprar','buscar'],0),fill(u10[5].id,'Completa: Pago con la ___.','carta'),tr('it_a1_u9_v07','Traduce «euro».','euro')
]),
lesson('Lección 3: Efectivo y recibo','Distingue efectivo y recibo.','Contanti significa efectivo; in contanti expresa «en efectivo». Scontrino es el recibo de una compra.',u10.slice(6,8).map(x=>x.id),[],[
mc(u10[6].id,'¿Qué significa contanti?',['efectivo','tarjeta','precio'],0),tr(u10[7].id,'Traduce «recibo».','scontrino'),fill(u10[7].id,'Completa: Vorrei lo ___.','scontrino'),tr(u10[5].id,'Traduce «tarjeta».','carta')
]),
lesson('Lección 4: Tallas y colores','Pregunta por una talla y describe un color.','Taglia significa talla y colore significa color. Che taglia...? es una pregunta habitual en una tienda de ropa.',u10.slice(8,10).map(x=>x.id),['it_a1_u10_v01'],[
tr(u10[8].id,'Traduce «talla».','taglia'),mc(u10[9].id,'¿Qué significa colore?',['color','precio','dinero'],0),fill(u10[8].id,'Completa: Che ___ porti?','taglia'),tr(u10[0].id,'Traduce «tienda».','negozio')
]),
lesson('Lección 5: Elegir y pagar','Pregunta cuánto cuesta algo y busca una opción económica.','Costare expresa el precio; economico concuerda con un sustantivo masculino singular. Recupera las expresiones de compra y pago.',u10.slice(10,12).map(x=>x.id),[u10[0].id,u10[2].id,u10[4].id,u10[6].id,'it_a1_u9_v06'],[
mc(u10[10].id,'¿Qué significa costare?',['costar','pagar','vender'],0),tr(u10[11].id,'Traduce «económico».','economico'),fill(u10[10].id,'Completa: Quanto ___ questa maglietta?','costa'),tr(u10[2].id,'Traduce «precio».','prezzo'),mc(u10[6].id,'¿Qué significa in contanti?',['en efectivo','con tarjeta','sin dinero'],0),tr(u10[0].id,'Traduce «tienda».','negozio'),tr(u10[4].id,'Traduce «pagar».','pagare'),tr('it_a1_u9_v06','Traduce «¿cuánto cuesta?».','quanto costa')
])
];
const unit10={unitNumber:10,id:'it_a1_u10',title:'Unidad 10: Compras y pagos',desc:'Pregunta precios, tallas y formas de pago en una tienda.',grammar:'Usa comprare y pagare para hablar de compras; quanto costa? para preguntar el precio.',trap:{title:'Soldi se usa en plural',detail:'En italiano se dice i soldi para hablar de dinero; no se usa normalmente como un singular equivalente a «dinero».'},vocab:u10,lessons:u10Lessons,exercises:[
mc(u10[0].id,'¿Qué significa negozio?',['tienda','estación','escuela'],0),tr(u10[1].id,'Traduce «comprar».','comprare'),tr(u10[2].id,'Traduce «precio».','prezzo'),tr(u10[3].id,'Traduce «dinero».','soldi'),tr(u10[4].id,'Traduce «pagar».','pagare'),tr(u10[5].id,'Traduce «tarjeta».','carta'),tr(u10[6].id,'Traduce «efectivo».','contanti'),tr(u10[7].id,'Traduce «recibo».','scontrino'),tr(u10[8].id,'Traduce «talla».','taglia'),tr(u10[9].id,'Traduce «color».','colore'),tr(u10[10].id,'Traduce «costar».','costare'),tr(u10[11].id,'Traduce «económico».','economico'),order(u10[1].id,'Ordena: «Quiero comprar pan».',['comprare','Voglio','il','pane'],['Voglio','comprare','il','pane']),fill(u10[10].id,'Completa: Quanto ___?','costa'),mc(u10[6].id,'¿Qué significa contanti?',['efectivo','tarjeta','precio'],0)
]};

const u11=[
v('it_a1_u11_v01','città','ciudad','La città è grande.','La ciudad es grande.'),
v('it_a1_u11_v02','strada','calle','La strada è lunga.','La calle es larga.'),
v('it_a1_u11_v03','piazza','plaza','La piazza è centrale.','La plaza es céntrica.'),
v('it_a1_u11_v04','stazione','estación','La stazione è vicina.','La estación está cerca.'),
v('it_a1_u11_v05','fermata','parada','La fermata è qui.','La parada está aquí.'),
v('it_a1_u11_v06','ospedale','hospital','L’ospedale è grande.','El hospital es grande.'),
v('it_a1_u11_v07','farmacia','farmacia','La farmacia è aperta.','La farmacia está abierta.'),
v('it_a1_u11_v08','supermercato','supermercado','Il supermercato è vicino.','El supermercado está cerca.'),
v('it_a1_u11_v09','banca','banco','La banca è in centro.','El banco está en el centro.'),
v('it_a1_u11_v10','parco','parque','Il parco è bello.','El parque es bonito.'),
v('it_a1_u11_v11','museo','museo','Il museo è interessante.','El museo es interesante.'),
v('it_a1_u11_v12','centro','centro','Il centro è affollato.','El centro está concurrido.')
];
const u11Lessons=[
lesson('Lección 1: La ciudad','Nombra la ciudad, una calle y una plaza.','Città significa ciudad y lleva acento; strada es calle y piazza es plaza. Son sustantivos femeninos.',u11.slice(0,3).map(x=>x.id),[],[
mc(u11[0].id,'¿Qué significa città?',['ciudad','calle','plaza'],0),tr(u11[1].id,'Traduce «calle».','strada'),fill(u11[2].id,'Completa: La ___ è centrale.','piazza'),order(u11[0].id,'Ordena: «La ciudad es grande».',['grande','La','città','è'],['La','città','è','grande'])
]),
lesson('Lección 2: Estación y parada','Identifica lugares para tomar transporte.','Stazione es estación; fermata es parada, por ejemplo de autobús. Vicino significa cercano.',u11.slice(3,6).map(x=>x.id),['it_a1_u7_v09'],[
tr(u11[3].id,'Traduce «estación».','stazione'),mc(u11[4].id,'¿Qué significa fermata?',['parada','calle','hospital'],0),fill(u11[5].id,'Completa: L’___ è grande.','ospedale'),tr('it_a1_u7_v09','Traduce «día».','giorno')
]),
lesson('Lección 3: Servicios de la ciudad','Localiza una farmacia y un supermercado.','Farmacia y banca son sustantivos femeninos; supermercato es masculino. L’apostrofo aparece en l’ospedale por elisión del artículo.',u11.slice(6,8).map(x=>x.id),[],[
mc(u11[6].id,'¿Qué significa farmacia?',['farmacia','estación','parque'],0),tr(u11[7].id,'Traduce «supermercado».','supermercato'),fill(u11[6].id,'Completa: La ___ è aperta.','farmacia'),mc(u11[7].id,'¿Qué palabra corresponde a «supermercado»?',['supermercato','farmacia','stazione'],0)
]),
lesson('Lección 4: Lugares para visitar','Nombra un banco y espacios de ocio.','Banca significa banco; parco es parque y museo es museo. Il centro indica la zona central de una ciudad.',u11.slice(8,10).map(x=>x.id),['it_a1_u11_v01'],[
tr(u11[8].id,'Traduce «banco».','banca'),mc(u11[9].id,'¿Qué significa parco?',['parque','museo','centro'],0),fill(u11[9].id,'Completa: Il ___ è bello.','parco'),tr(u11[0].id,'Traduce «ciudad».','città')
]),
lesson('Lección 5: En el centro','Describe dónde están los lugares de la ciudad.','Combina centro con nombres de servicios y lugares. Recupera vicino y preguntas de ubicación aprendidas en unidades anteriores.',u11.slice(10,12).map(x=>x.id),[u11[0].id,u11[3].id,u11[6].id,u11[9].id,'it_a1_u6_v01'],[
mc(u11[10].id,'¿Qué significa museo?',['museo','hospital','banco'],0),tr(u11[11].id,'Traduce «centro».','centro'),fill(u11[10].id,'Completa: Il ___ è interessante.','museo'),tr(u11[6].id,'Traduce «farmacia».','farmacia'),mc(u11[3].id,'¿Qué significa stazione?',['estación','parada','plaza'],0),tr('it_a1_u6_v01','Traduce «casa».','casa'),tr(u11[0].id,'Traduce «ciudad».','città'),tr(u11[9].id,'Traduce «parque».','parco')
])
];
const unit11={unitNumber:11,id:'it_a1_u11',title:'Unidad 11: Lugares de la ciudad',desc:'Reconoce calles, plazas, estaciones y servicios urbanos.',grammar:'Usa artículos definidos con nombres de lugares y expresiones sencillas para indicar dónde están.',trap:{title:'Città lleva acento',detail:'La palabra città conserva el acento gráfico final; no debe escribirse citta.'},vocab:u11,lessons:u11Lessons,exercises:[
tr(u11[0].id,'Traduce «ciudad».','città'),tr(u11[1].id,'Traduce «calle».','strada'),tr(u11[2].id,'Traduce «plaza».','piazza'),tr(u11[3].id,'Traduce «estación».','stazione'),tr(u11[4].id,'Traduce «parada».','fermata'),tr(u11[5].id,'Traduce «hospital».','ospedale'),tr(u11[6].id,'Traduce «farmacia».','farmacia'),tr(u11[7].id,'Traduce «supermercado».','supermercato'),tr(u11[8].id,'Traduce «banco».','banca'),tr(u11[9].id,'Traduce «parque».','parco'),tr(u11[10].id,'Traduce «museo».','museo'),tr(u11[11].id,'Traduce «centro».','centro'),order(u11[0].id,'Ordena: «La ciudad es grande».',['grande','La','città','è'],['La','città','è','grande']),fill(u11[6].id,'Completa: La ___ è aperta.','farmacia'),mc(u11[4].id,'¿Qué significa fermata?',['parada','calle','hospital'],0)
]};

const u12=[
v('it_a1_u12_v01','andare','ir','Vado alla stazione.','Voy a la estación.'),
v('it_a1_u12_v02','andare a piedi','ir a pie','Vado a piedi al parco.','Voy a pie al parque.'),
v('it_a1_u12_v03','autobus','autobús','Prendo l’autobus.','Tomo el autobús.'),
v('it_a1_u12_v04','treno','tren','Il treno arriva alle otto.','El tren llega a las ocho.'),
v('it_a1_u12_v05','biglietto','billete / boleto','Un biglietto per Roma, per favore.','Un billete a Roma, por favor.'),
v('it_a1_u12_v06','partire','salir / partir','Il treno parte alle nove.','El tren sale a las nueve.'),
v('it_a1_u12_v07','arrivare','llegar','L’autobus arriva presto.','El autobús llega pronto.'),
v('it_a1_u12_v08','destra','derecha','La farmacia è a destra.','La farmacia está a la derecha.'),
v('it_a1_u12_v09','sinistra','izquierda','La banca è a sinistra.','El banco está a la izquierda.'),
v('it_a1_u12_v10','dritto','recto / todo recto','Vai sempre dritto.','Sigue siempre recto.'),
v('it_a1_u12_v11','vicino','cerca','Il museo è vicino al centro.','El museo está cerca del centro.'),
v('it_a1_u12_v12','lontano','lejos','Il museo è lontano.','El museo está lejos.')
];
const u12Lessons=[
lesson('Lección 1: Cómo ir','Expresa que vas a un lugar y que puedes ir a pie.','Andare es irregular: vado significa «voy». Andare a piedi expresa desplazamiento caminando.',u12.slice(0,3).map(x=>x.id),[],[
mc(u12[0].id,'¿Qué significa andare?',['ir','llegar','salir'],0),tr(u12[1].id,'Traduce «ir a pie».','andare a piedi'),fill(u12[2].id,'Completa: Prendo l’___.','autobus'),order(u12[1].id,'Ordena: «Voy a pie al parque».',['a','Vado','piedi','al','parco'],['Vado','a','piedi','al','parco'])
]),
lesson('Lección 2: Tren y billetes','Reconoce el tren y pide un billete.','Treno significa tren y biglietto significa billete. Un biglietto per... sirve para pedir un billete con destino.',u12.slice(3,6).map(x=>x.id),['it_a1_u7_v12'],[
tr(u12[3].id,'Traduce «tren».','treno'),mc(u12[4].id,'¿Qué significa biglietto?',['billete','estación','calle'],0),fill(u12[5].id,'Completa: Il treno ___ alle nove.','parte'),tr('it_a1_u7_v12','Traduce «fecha».','data')
]),
lesson('Lección 3: Salidas y llegadas','Distingue salir y llegar en un viaje.','Partire significa partir o salir; arrivare significa llegar. Ambos son infinitivos regulares en -are.',u12.slice(6,8).map(x=>x.id),[],[
tr(u12[6].id,'Traduce «llegar».','arrivare'),mc(u12[7].id,'¿Qué significa destra?',['derecha','izquierda','recto'],0),fill(u12[6].id,'Completa: L’autobus ___ presto.','arriva'),tr(u12[3].id,'Traduce «tren».','treno')
]),
lesson('Lección 4: Direcciones','Comprende indicaciones para girar o seguir recto.','A destra significa a la derecha; a sinistra, a la izquierda; dritto indica seguir recto.',u12.slice(8,10).map(x=>x.id),[],[
tr(u12[8].id,'Traduce «izquierda».','sinistra'),mc(u12[9].id,'¿Qué significa dritto?',['recto','lejos','cerca'],0),fill(u12[8].id,'Completa: La banca è a ___.','sinistra'),tr(u12[7].id,'Traduce «derecha».','destra')
]),
lesson('Lección 5: Cerca o lejos','Describe la distancia entre un lugar y otro.','Vicino significa cerca y lontano lejos. Se combinan con lugares de la ciudad; recupera direcciones y transporte.',u12.slice(10,12).map(x=>x.id),[u12[0].id,u12[2].id,u12[7].id,u12[9].id,'it_a1_u11_v04'],[
mc(u12[10].id,'¿Qué significa vicino?',['cerca','lejos','recto'],0),tr(u12[11].id,'Traduce «lejos».','lontano'),fill(u12[10].id,'Completa: Il museo è ___ al centro.','vicino'),tr(u12[9].id,'Traduce «recto».','dritto'),mc(u12[7].id,'¿Qué significa a destra?',['a la derecha','a la izquierda','todo recto'],0),tr('it_a1_u11_v04','Traduce «estación».','stazione'),tr(u12[0].id,'Traduce «ir».','andare'),tr(u12[2].id,'Traduce «autobús».','autobus')
])
];
const unit12={unitNumber:12,id:'it_a1_u12',title:'Unidad 12: Transporte y direcciones',desc:'Habla de transporte, billetes y cómo llegar a un lugar.',grammar:'Usa andare, prendere, partire y arrivare; comprende indicaciones a destra, a sinistra y dritto.',trap:{title:'Vado es una forma irregular',detail:'El presente de andare cambia la raíz: io vado. No se forma como *ando.'},vocab:u12,lessons:u12Lessons,exercises:[
tr(u12[0].id,'Traduce «ir».','andare'),tr(u12[1].id,'Traduce «ir a pie».','andare a piedi'),tr(u12[2].id,'Traduce «autobús».','autobus'),tr(u12[3].id,'Traduce «tren».','treno'),tr(u12[4].id,'Traduce «billete».','biglietto'),tr(u12[5].id,'Traduce «salir / partir».','partire'),tr(u12[6].id,'Traduce «llegar».','arrivare'),tr(u12[7].id,'Traduce «derecha».','destra'),tr(u12[8].id,'Traduce «izquierda».','sinistra'),tr(u12[9].id,'Traduce «recto».','dritto'),tr(u12[10].id,'Traduce «cerca».','vicino'),tr(u12[11].id,'Traduce «lejos».','lontano'),order(u12[1].id,'Ordena: «Voy a pie al parque».',['a','Vado','piedi','al','parco'],['Vado','a','piedi','al','parco']),fill(u12[5].id,'Completa: Il treno ___ alle nove.','parte'),mc(u12[8].id,'¿Qué significa sinistra?',['izquierda','derecha','recto'],0)
]};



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

ensureItalianA1LessonPractice([unit10, unit11, unit12]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS['it']=root.GUARDI_CURRICULUM_BLOCKS['it']||{};
root.GUARDI_CURRICULUM_BLOCKS['it'].A1=root.GUARDI_CURRICULUM_BLOCKS['it'].A1||{};
root.GUARDI_CURRICULUM_BLOCKS['it'].A1['10-12']={units:[unit10,unit11,unit12]};
})(typeof window!=='undefined'?window:globalThis);
