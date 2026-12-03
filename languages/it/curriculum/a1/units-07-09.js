(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const mc=(vocabId,prompt,options,answer)=>({vocabId,type:'mc',prompt,options,answer,explanation:'Práctica estructural; pendiente de cotejo lingüístico.'});
const order=(vocabId,prompt,words,correctOrder)=>({vocabId,type:'order',prompt,words,correctOrder,explanation:'Construye la frase con los tokens disponibles.'});
const tr=(vocabId,prompt,answer)=>({vocabId,type:'translate_es_target',prompt,answer,answerLanguage:'it',explanation:'Traduce al italiano.'});
const fill=(vocabId,prompt,answer)=>({vocabId,type:'fill',prompt,answer,acceptedAnswers:[answer],answerLanguage:'it',explanation:'Completa la frase con la forma italiana adecuada.'});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});

const u7=[
v('it_a1_u7_v01','ora','hora','Che ora è?','¿Qué hora es?'),
v('it_a1_u7_v02','orologio','reloj','L’orologio è nuovo.','El reloj es nuevo.'),
v('it_a1_u7_v03','che ora è','qué hora es','Che ora è adesso?','¿Qué hora es ahora?'),
v('it_a1_u7_v04','mezzogiorno','mediodía','È mezzogiorno.','Es mediodía.'),
v('it_a1_u7_v05','mezzanotte','medianoche','È mezzanotte.','Es medianoche.'),
v('it_a1_u7_v06','oggi','hoy','Oggi è lunedì.','Hoy es lunes.'),
v('it_a1_u7_v07','domani','mañana','Domani è martedì.','Mañana es martes.'),
v('it_a1_u7_v08','ieri','ayer','Ieri era domenica.','Ayer era domingo.'),
v('it_a1_u7_v09','giorno','día','Oggi è un bel giorno.','Hoy es un buen día.'),
v('it_a1_u7_v10','settimana','semana','La settimana ha sette giorni.','La semana tiene siete días.'),
v('it_a1_u7_v11','lunedì','lunes','Lunedì lavoro.','El lunes trabajo.'),
v('it_a1_u7_v12','data','fecha','Qual è la data di oggi?','¿Cuál es la fecha de hoy?')
];
const u7Lessons=[
lesson('Lección 1: La hora','Pregunta la hora e identifica el reloj.','Ora significa hora; orologio es el objeto. La pregunta habitual es Che ora è?',u7.slice(0,3).map(x=>x.id),[],[
mc(u7[0].id,'¿Qué significa ora?',['hora','día','semana'],0),
tr(u7[1].id,'Traduce «reloj».','orologio'),
fill(u7[2].id,'Completa: Che ___ è?','ora'),
order(u7[2].id,'Ordena: «¿Qué hora es?».',['è','ora','Che'],['Che','ora','è'])
]),
lesson('Lección 2: Mediodía y medianoche','Nombra dos momentos exactos del día.','È mezzogiorno y È mezzanotte son expresiones para mediodía y medianoche.',u7.slice(3,6).map(x=>x.id),[],[
mc(u7[3].id,'¿Qué significa mezzogiorno?',['mediodía','medianoche','mañana'],0),
mc(u7[4].id,'¿Qué significa mezzanotte?',['mediodía','medianoche','tarde'],1),
fill(u7[3].id,'Completa: È ___. (Es mediodía)','mezzogiorno'),
tr(u7[5].id,'Traduce «hoy».','oggi')
]),
lesson('Lección 3: Ayer, hoy y mañana','Ubica acciones en el tiempo usando tres adverbios.','Oggi significa hoy, ieri ayer y domani mañana. Son adverbios y no cambian de forma.',u7.slice(6,9).map(x=>x.id),[],[
mc(u7[6].id,'¿Qué significa domani?',['ayer','hoy','mañana'],2),
mc(u7[7].id,'¿Qué significa ieri?',['ayer','mañana','día'],0),
fill(u7[8].id,'Completa: Oggi è un bel ___.','giorno'),
tr(u7[6].id,'Traduce «mañana».','domani'),
tr(u7[7].id,'Traduce «ayer».','ieri')
]),
lesson('Lección 4: Días y fechas','Habla de la semana y pregunta la fecha.','I giorni della settimana se escriben normalmente con minúscula. Lunedì lleva acento final; Qual è la data...? pregunta la fecha.',u7.slice(9,12).map(x=>x.id),[],[
mc(u7[9].id,'¿Qué significa settimana?',['semana','fecha','hora'],0),
tr(u7[10].id,'Traduce «lunes».','lunedì'),
fill(u7[11].id,'Completa: Qual è la ___ di oggi?','data'),
mc(u7[10].id,'¿Qué día nombra lunedì?',['lunes','martes','domingo'],0)
]),
lesson('Lección 5: Mi calendario','Integra la hora, el día y la fecha con expresiones previas.','Combina Che ora è?, oggi/domani y los días de la semana. Recupera saludos y preguntas personales.',[],[u7[0].id,u7[5].id,u7[6].id,u7[10].id,'it_a1_u1_v02','it_a1_u2_v03'],[
tr(u7[0].id,'Traduce «hora».','ora'),
mc(u7[5].id,'¿Qué significa oggi?',['hoy','ayer','mañana'],0),
mc(u7[6].id,'¿Qué significa domani?',['ayer','hoy','mañana'],2),
fill(u7[10].id,'Completa: Oggi è ___. (lunes)','lunedì'),
tr('it_a1_u1_v02','Traduce «buenos días».','buongiorno'),
order('it_a1_u2_v03','Ordena: «¿Cómo te llamas?».',['chiami','Come','ti'],['Come','ti','chiami'])
])
];
const u8=[
v('it_a1_u8_v01','cibo','comida / alimento','Il cibo è pronto.','La comida está lista.'),
v('it_a1_u8_v02','pane','pan','Vorrei del pane.','Quisiera pan.'),
v('it_a1_u8_v03','acqua','agua','Bevo acqua.','Bebo agua.'),
v('it_a1_u8_v04','latte','leche','Il latte è freddo.','La leche está fría.'),
v('it_a1_u8_v05','caffè','café','Prendo un caffè.','Tomo un café.'),
v('it_a1_u8_v06','tè','té','Bevo il tè.','Bebo té.'),
v('it_a1_u8_v07','pasta','pasta','Mangio la pasta.','Como pasta.'),
v('it_a1_u8_v08','riso','arroz','Il riso è caldo.','El arroz está caliente.'),
v('it_a1_u8_v09','frutta','fruta','Mangio frutta fresca.','Como fruta fresca.'),
v('it_a1_u8_v10','verdura','verdura','La verdura è fresca.','La verdura está fresca.'),
v('it_a1_u8_v11','mela','manzana','Una mela è rossa.','Una manzana es roja.'),
v('it_a1_u8_v12','mangiare','comer','Mi piace mangiare la pasta.','Me gusta comer pasta.')
];
const u8Lessons=[
lesson('Lección 1: Alimentos básicos','Reconoce comida, pan y agua.','Cibo es un término general; pane y acqua nombran alimentos/bebidas básicos. Acqua es femenino aunque empiece por vocal.',u8.slice(0,3).map(x=>x.id),[],[
mc(u8[0].id,'¿Qué significa cibo?',['comida','bebida','fruta'],0),
tr(u8[1].id,'Traduce «pan».','pane'),
fill(u8[2].id,'Completa: Bevo ___.','acqua'),
mc(u8[2].id,'¿Qué significa acqua?',['agua','leche','té'],0)
]),
lesson('Lección 2: Bebidas','Nombra leche, café y té.','Latte es masculino; caffè y tè son nombres masculinos. Se puede decir un caffè para pedir un café.',u8.slice(3,6).map(x=>x.id),['it_a1_u1_v08'],[
mc(u8[3].id,'¿Qué significa latte?',['leche','café','agua'],0),
mc(u8[4].id,'¿Qué significa caffè?',['café','té','pan'],0),
tr(u8[5].id,'Traduce «té».','tè'),
fill(u8[4].id,'Completa: Prendo un ___.','caffè'),
tr('it_a1_u1_v08','Traduce «por favor».','per favore')
]),
lesson('Lección 3: Pasta y arroz','Identifica dos alimentos frecuentes y usa mangiare.','Pasta y riso son nombres de alimentos; mangiare es el infinitivo «comer».',u8.slice(6,9).map(x=>x.id),[],[
mc(u8[6].id,'¿Qué significa pasta?',['pasta','arroz','fruta'],0),
mc(u8[7].id,'¿Qué significa riso?',['arroz','verdura','pan'],0),
tr(u8[8].id,'Traduce «fruta».','frutta'),
fill(u8[7].id,'Completa: Il ___ è caldo.','riso'),
tr(u8[6].id,'Traduce «pasta».','pasta')
]),
lesson('Lección 4: Fruta y verdura','Nombra fruta, verdura y una fruta concreta.','Frutta y verdura son nombres colectivos; mela es un sustantivo femenino contable.',u8.slice(9,12).map(x=>x.id),[],[
mc(u8[9].id,'¿Qué significa verdura?',['verdura','fruta','leche'],0),
mc(u8[10].id,'¿Qué significa mela?',['manzana','pera','uva'],0),
tr(u8[11].id,'Traduce «comer».','mangiare'),
fill(u8[10].id,'Completa: Una ___ è rossa.','mela')
]),
lesson('Lección 5: ¿Qué comes?','Expresa preferencias sencillas sobre alimentos y bebidas.','Usa mangiare con nombres de alimentos y recupera formas de cortesía y artículos.',[],[u8[1].id,u8[2].id,u8[4].id,u8[6].id,u8[10].id,'it_a1_u5_v01','it_a1_u1_v08'],[
tr(u8[1].id,'Traduce «pan».','pane'),
mc(u8[2].id,'¿Qué significa acqua?',['agua','café','arroz'],0),
fill(u8[4].id,'Completa: Prendo un ___.','caffè'),
mc(u8[6].id,'¿Qué alimento es pasta?',['pasta','fruta','verdura'],0),
tr(u8[10].id,'Traduce «manzana».','mela'),
mc('it_a1_u5_v01','¿Qué significa il?',['el','la','los'],0),
tr('it_a1_u1_v08','Traduce «por favor».','per favore')
])
];
const u9=[
v('it_a1_u9_v01','bar','bar / cafetería','Il bar è aperto.','La cafetería está abierta.'),
v('it_a1_u9_v02','menu','menú / carta','Il menu è sul tavolo.','El menú está sobre la mesa.'),
v('it_a1_u9_v03','ordinare','pedir / ordenar (en un establecimiento)','Vorrei ordinare un caffè.','Quisiera pedir un café.'),
v('it_a1_u9_v04','vorrei','quisiera','Vorrei un tè, per favore.','Quisiera un té, por favor.'),
v('it_a1_u9_v05','conto','cuenta (de un establecimiento)','Il conto, per favore.','La cuenta, por favor.'),
v('it_a1_u9_v06','quanto costa','cuánto cuesta','Quanto costa il caffè?','¿Cuánto cuesta el café?'),
v('it_a1_u9_v07','euro','euro','Costa due euro.','Cuesta dos euros.'),
v('it_a1_u9_v08','tavolo','mesa','Un tavolo per due, per favore.','Una mesa para dos, por favor.'),
v('it_a1_u9_v09','prenotare','reservar','Vorrei prenotare un tavolo.','Quisiera reservar una mesa.'),
v('it_a1_u9_v10','zucchero','azúcar','Con zucchero, per favore.','Con azúcar, por favor.'),
v('it_a1_u9_v11','senza','sin','Un caffè senza zucchero.','Un café sin azúcar.'),
v('it_a1_u9_v12','acqua frizzante','agua con gas','Vorrei un’acqua frizzante.','Quisiera un agua con gas.')
];
const u9Lessons=[
lesson('Lección 1: En el bar','Reconoce el lugar y consulta la carta.','Bar se usa para un establecimiento donde se sirven café y bebidas; menu significa carta o menú.',u9.slice(0,3).map(x=>x.id),['it_a1_u8_v05'],[
mc(u9[0].id,'¿Qué significa bar en este contexto?',['cafetería','cocina','habitación'],0),
tr(u9[1].id,'Traduce «menú / carta».','menu'),
mc(u9[2].id,'¿Qué significa ordinare en un bar?',['pedir','pagar','cocinar'],0),
fill(u9[1].id,'Completa: Il ___ è sul tavolo.','menu'),
mc('it_a1_u8_v05','¿Qué significa caffè?',['café','té','leche'],0)
]),
lesson('Lección 2: Pedir con cortesía','Formula una petición sencilla con vorrei.','Vorrei es una forma cortés equivalente a «quisiera». Puede ir seguida del producto solicitado.',u9.slice(3,6).map(x=>x.id),['it_a1_u1_v08'],[
fill(u9[3].id,'Completa: ___ un tè, per favore.','Vorrei'),
tr(u9[4].id,'Traduce «cuenta».','conto'),
mc(u9[5].id,'¿Qué pregunta significa «¿Cuánto cuesta?»?',['Quanto costa?','Che ora è?','Come ti chiami?'],0),
order(u9[3].id,'Ordena: «Quisiera un té, por favor».',['per','Vorrei','favore','un','tè'],['Vorrei','un','tè','per','favore']),
tr('it_a1_u1_v08','Traduce «por favor».','per favore')
]),
lesson('Lección 3: Precios y pagos','Pregunta el precio y reconoce la moneda.','Quanto costa? pregunta el precio de un objeto singular; euro nombra la moneda.',u9.slice(6,9).map(x=>x.id),[],[
tr(u9[6].id,'Traduce «euro».','euro'),
mc(u9[5].id,'¿Qué significa quanto costa?',['cuánto cuesta','qué hora es','dónde vives'],0),
fill(u9[6].id,'Completa: Costa due ___.','euro'),
mc(u9[7].id,'¿Qué significa tavolo?',['mesa','cuenta','menú'],0),
tr(u9[8].id,'Traduce «reservar».','prenotare')
]),
lesson('Lección 4: Personalizar el pedido','Pide azúcar o una bebida sin azúcar.','Con significa «con» y senza significa «sin». Zucchero es azúcar; acqua frizzante es agua con gas.',u9.slice(9,12).map(x=>x.id),['it_a1_u8_v03','it_a1_u8_v05'],[
mc(u9[9].id,'¿Qué significa zucchero?',['azúcar','sal','leche'],0),
tr(u9[10].id,'Traduce «sin».','senza'),
tr(u9[11].id,'Traduce «agua con gas».','acqua frizzante'),
fill(u9[10].id,'Completa: Un caffè ___ zucchero.','senza'),
mc(u9[11].id,'¿Qué bebida es acqua frizzante?',['agua con gas','agua sin gas','leche'],0),
mc('it_a1_u8_v03','¿Qué significa acqua?',['agua','leche','café'],0),
mc('it_a1_u8_v05','¿Qué significa caffè?',['café','té','leche'],0)
]),
lesson('Lección 5: Una visita al bar','Integra una petición, una pregunta de precio y la cuenta.','Combina vorrei, per favore, quanto costa y il conto; recupera alimentos y bebidas ya aprendidos.',[],[u9[0].id,u9[3].id,u9[4].id,u9[5].id,u9[10].id,'it_a1_u8_v05','it_a1_u8_v02','it_a1_u1_v08'],[
mc(u9[0].id,'¿Dónde puedes pedir un caffè?',['bar','bagno','camera'],0),
fill(u9[3].id,'Completa: ___ un caffè.','Vorrei'),
tr(u9[4].id,'Traduce «cuenta».','conto'),
mc(u9[5].id,'¿Qué significa quanto costa?',['cuánto cuesta','qué día es','de dónde eres'],0),
fill(u9[10].id,'Completa: Un caffè ___ zucchero.','senza'),
tr('it_a1_u8_v05','Traduce «café».','caffè'),
tr('it_a1_u8_v02','Traduce «pan».','pane'),
tr('it_a1_u1_v08','Traduce «por favor».','per favore')
])
];

const unit7={unitNumber:7,id:'it_a1_u7',title:'Unidad 7: La hora y las fechas',desc:'Pregunta la hora y habla de días y fechas.',grammar:'Usa Che ora è?, È mezzogiorno/mezzanotte y adverbios temporales come oggi, ieri y domani.',trap:{title:'Oggi, ieri y domani no cambian',detail:'Son adverbios invariables. Los días de la semana se escriben normalmente con minúscula.'},vocab:u7,lessons:u7Lessons,exercises:[
mc(u7[0].id,'¿Qué significa ora?',['hora','día','semana'],0),tr(u7[1].id,'Traduce «reloj».','orologio'),fill(u7[2].id,'Completa: Che ___ è?','ora'),mc(u7[3].id,'¿Qué significa mezzogiorno?',['mediodía','medianoche','mañana'],0),mc(u7[4].id,'¿Qué significa mezzanotte?',['mediodía','medianoche','tarde'],1),tr(u7[5].id,'Traduce «hoy».','oggi'),tr(u7[6].id,'Traduce «mañana».','domani'),tr(u7[7].id,'Traduce «ayer».','ieri'),mc(u7[8].id,'¿Qué significa giorno?',['día','semana','fecha'],0),tr(u7[9].id,'Traduce «semana».','settimana'),tr(u7[10].id,'Traduce «lunes».','lunedì'),tr(u7[11].id,'Traduce «fecha».','data'),order(u7[2].id,'Ordena: «¿Qué hora es?».',['è','ora','Che'],['Che','ora','è']),fill(u7[10].id,'Completa: Oggi è ___.','lunedì'),mc('it_a1_u1_v02','¿Qué significa buongiorno?',['buenos días','buenas noches','gracias'],0)
]};
const unit8={unitNumber:8,id:'it_a1_u8',title:'Unidad 8: Comida y bebidas',desc:'Nombra alimentos y bebidas y habla de comer.',grammar:'Usa nombres frecuentes de alimentos y el infinitivo mangiare para hablar de comer.',trap:{title:'Acqua es femenino',detail:'Aunque comienza con vocal, acqua es un sustantivo femenino: l’acqua.'},vocab:u8,lessons:u8Lessons,exercises:[
mc(u8[0].id,'¿Qué significa cibo?',['comida','bebida','fruta'],0),tr(u8[1].id,'Traduce «pan».','pane'),tr(u8[2].id,'Traduce «agua».','acqua'),tr(u8[3].id,'Traduce «leche».','latte'),tr(u8[4].id,'Traduce «café».','caffè'),tr(u8[5].id,'Traduce «té».','tè'),tr(u8[6].id,'Traduce «pasta».','pasta'),tr(u8[7].id,'Traduce «arroz».','riso'),tr(u8[8].id,'Traduce «fruta».','frutta'),tr(u8[9].id,'Traduce «verdura».','verdura'),tr(u8[10].id,'Traduce «manzana».','mela'),tr(u8[11].id,'Traduce «comer».','mangiare'),fill(u8[7].id,'Completa: Il ___ è caldo.','riso'),mc(u8[10].id,'¿Qué fruta es una mela?',['manzana','pera','uva'],0),fill(u8[2].id,'Completa: Bevo ___.','acqua'),order(u8[11].id,'Ordena: «Me gusta comer pasta».',['la','Mi','pasta','mangiare','piace'],['Mi','piace','mangiare','la','pasta'])
]};
const unit9={unitNumber:9,id:'it_a1_u9',title:'Unidad 9: En el bar y peticiones corteses',desc:'Pide bebidas y comida, pregunta precios y solicita la cuenta.',grammar:'Vorrei es una forma cortés para pedir; Quanto costa? pregunta el precio; senza expresa ausencia.',trap:{title:'Vorrei suaviza la petición',detail:'Vorrei un caffè, per favore es una petición cortés; no es necesario traducir palabra por palabra desde el español.'},vocab:u9,lessons:u9Lessons,exercises:[
mc(u9[0].id,'¿Qué significa bar en este contexto?',['cafetería','cocina','habitación'],0),tr(u9[1].id,'Traduce «menú / carta».','menu'),tr(u9[2].id,'Traduce «pedir» en un establecimiento.','ordinare'),tr(u9[3].id,'Traduce «quisiera».','vorrei'),tr(u9[4].id,'Traduce «cuenta».','conto'),tr(u9[5].id,'Traduce «¿cuánto cuesta?».','quanto costa'),tr(u9[6].id,'Traduce «euro».','euro'),tr(u9[7].id,'Traduce «mesa».','tavolo'),tr(u9[8].id,'Traduce «reservar».','prenotare'),tr(u9[9].id,'Traduce «azúcar».','zucchero'),tr(u9[10].id,'Traduce «sin».','senza'),tr(u9[11].id,'Traduce «agua con gas».','acqua frizzante'),order(u9[3].id,'Ordena: «Quisiera un té, por favor».',['per','Vorrei','favore','un','tè'],['Vorrei','un','tè','per','favore']),fill(u9[10].id,'Completa: Un caffè ___ zucchero.','senza'),mc('it_a1_u8_v05','¿Qué significa caffè?',['café','té','leche'],0)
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

ensureItalianA1LessonPractice([unit7, unit8, unit9]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS['it']=root.GUARDI_CURRICULUM_BLOCKS['it']||{};
root.GUARDI_CURRICULUM_BLOCKS['it'].A1=root.GUARDI_CURRICULUM_BLOCKS['it'].A1||{};
root.GUARDI_CURRICULUM_BLOCKS['it'].A1['07-09']={units:[unit7,unit8,unit9]};
})(typeof window!=='undefined'?window:globalThis);
