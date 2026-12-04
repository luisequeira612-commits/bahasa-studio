(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const mc=(id,prompt,options,answer)=>({vocabId:id,type:'mc',prompt,options,answer,explanation:'Práctica estructural; pendiente de cotejo lingüístico.'});
const order=(id,prompt,words,correctOrder)=>({vocabId:id,type:'order',prompt,words,correctOrder,explanation:'Construye la frase con los tokens disponibles.'});
const tr=(id,prompt,answer)=>({vocabId:id,type:'translate_es_target',prompt,answer,answerLanguage:'it',explanation:'Traduce al italiano.'});
const fill=(id,prompt,answer)=>({vocabId:id,type:'fill',prompt,answer,acceptedAnswers:[answer],answerLanguage:'it',explanation:'Completa la frase con la forma italiana adecuada.'});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});

const u16=[
v('it_a1_u16_v01','tempo','tiempo atmosférico','Che tempo fa oggi?','¿Qué tiempo hace hoy?'),
v('it_a1_u16_v02','sole','sol','Oggi c’è il sole.','Hoy hace sol.'),
v('it_a1_u16_v03','pioggia','lluvia','La pioggia è forte.','La lluvia es fuerte.'),
v('it_a1_u16_v04','piovere','llover','Oggi piove.','Hoy llueve.'),
v('it_a1_u16_v05','vento','viento','C’è molto vento.','Hace mucho viento.'),
v('it_a1_u16_v06','neve','nieve','La neve è bianca.','La nieve es blanca.'),
v('it_a1_u16_v07','caldo','calor / caliente','In estate fa caldo.','En verano hace calor.'),
v('it_a1_u16_v08','freddo','frío','In inverno fa freddo.','En invierno hace frío.'),
v('it_a1_u16_v09','primavera','primavera','La primavera è mite.','La primavera es templada.'),
v('it_a1_u16_v10','estate','verano','In estate vado al mare.','En verano voy al mar.'),
v('it_a1_u16_v11','autunno','otoño','In autunno piove spesso.','En otoño llueve a menudo.'),
v('it_a1_u16_v12','inverno','invierno','L’inverno è freddo.','El invierno es frío.')
];
const unit16={unitNumber:16,id:'it_a1_u16',title:'Unidad 16: El tiempo y las estaciones',desc:'Pregunta por el tiempo, describe el clima y nombra las cuatro estaciones.',grammar:'Usa Che tempo fa?, c’è il sole / vento y fa caldo / freddo. Piovere se usa de forma impersonal: piove.',trap:{title:'Fa caldo y c’è il sole',detail:'Para hablar del clima se dice fa caldo/freddo; para el sol o el viento, c’è il sole / c’è vento.'},vocab:u16,lessons:[
lesson('Lección 1: ¿Qué tiempo hace?','Pregunta por el tiempo y reconoce el sol y la lluvia.','La pregunta habitual es Che tempo fa?; para el sol se usa c’è il sole.',u16.slice(0,3).map(x=>x.id),[],[
mc(u16[0].id,'¿Qué significa Che tempo fa?',['¿Qué tiempo hace?','¿Qué hora es?','¿Qué día es?'],0),tr(u16[1].id,'Traduce «sol».','sole'),fill(u16[2].id,'Completa: La ___ è forte.','pioggia')
]),
lesson('Lección 2: Lluvia y viento','Describe si llueve o hace viento.','Piovere se usa normalmente en tercera persona singular: piove. Para el viento se usa c’è vento.',u16.slice(3,5).map(x=>x.id),[u16[0].id],[
tr(u16[3].id,'Traduce «llover».','piovere'),mc(u16[4].id,'¿Qué significa vento?',['viento','nieve','lluvia'],0),fill(u16[3].id,'Completa: Oggi ___. (llueve)','piove'),tr(u16[0].id,'Traduce «tiempo atmosférico».','tempo')
]),
lesson('Lección 3: Nieve y temperatura','Habla de la nieve, el calor y el frío.','Se dice fa caldo y fa freddo para describir la temperatura; neve es un sustantivo femenino.',u16.slice(5,8).map(x=>x.id),[],[
tr(u16[5].id,'Traduce «nieve».','neve'),mc(u16[6].id,'¿Qué significa fa caldo?',['hace calor','hace frío','hace viento'],0),fill(u16[7].id,'Completa: In inverno fa ___.','freddo')
]),
lesson('Lección 4: Primavera y verano','Nombra las estaciones cálidas.','Las estaciones suelen llevar artículo cuando son sujeto; con in se usa in primavera e in estate.',u16.slice(8,10).map(x=>x.id),[u16[6].id],[
tr(u16[8].id,'Traduce «primavera».','primavera'),mc(u16[9].id,'¿Qué significa estate?',['verano','otoño','invierno'],0),fill(u16[9].id,'Completa: In ___ fa caldo.','estate'),tr(u16[6].id,'Traduce «calor».','caldo')
]),
lesson('Lección 5: Otoño e invierno','Describe el tiempo en las estaciones frías.','Autunno e inverno completan las cuatro estaciones. Recupera el vocabulario del tiempo en frases sencillas.',u16.slice(10,12).map(x=>x.id),[u16[7].id,'it_a1_u15_v05'],[
tr(u16[10].id,'Traduce «otoño».','autunno'),mc(u16[11].id,'¿Qué significa inverno?',['invierno','verano','primavera'],0),fill(u16[10].id,'Completa: In ___ piove spesso.','autunno'),tr(u16[7].id,'Traduce «frío».','freddo'),tr('it_a1_u15_v05','Traduce «deporte».','sport')
])
],exercises:[
tr(u16[0].id,'Traduce «tiempo atmosférico».','tempo'),tr(u16[1].id,'Traduce «sol».','sole'),tr(u16[2].id,'Traduce «lluvia».','pioggia'),tr(u16[3].id,'Traduce «llover».','piovere'),tr(u16[4].id,'Traduce «viento».','vento'),tr(u16[5].id,'Traduce «nieve».','neve'),tr(u16[6].id,'Traduce «calor».','caldo'),tr(u16[7].id,'Traduce «frío».','freddo'),tr(u16[8].id,'Traduce «primavera».','primavera'),tr(u16[9].id,'Traduce «verano».','estate'),tr(u16[10].id,'Traduce «otoño».','autunno'),tr(u16[11].id,'Traduce «invierno».','inverno'),order(u16[9].id,'Ordena: «En verano hace calor».',['caldo','In','estate','fa'],['In','estate','fa','caldo']),fill(u16[3].id,'Completa: Oggi ___. (llueve)','piove'),mc(u16[8].id,'¿Qué significa primavera?',['primavera','verano','invierno'],0)
]};

const u17=[
v('it_a1_u17_v01','vestiti','ropa','I vestiti sono nell’armadio.','La ropa está en el armario.'),
v('it_a1_u17_v02','maglietta','camiseta','La maglietta è bianca.','La camiseta es blanca.'),
v('it_a1_u17_v03','camicia','camisa','Indosso una camicia.','Llevo una camisa.'),
v('it_a1_u17_v04','pantaloni','pantalones','I pantaloni sono neri.','Los pantalones son negros.'),
v('it_a1_u17_v05','gonna','falda','La gonna è lunga.','La falda es larga.'),
v('it_a1_u17_v06','vestito','vestido','Il vestito è elegante.','El vestido es elegante.'),
v('it_a1_u17_v07','giacca','chaqueta','La giacca è blu.','La chaqueta es azul.'),
v('it_a1_u17_v08','cappotto','abrigo','Metto il cappotto quando fa freddo.','Me pongo el abrigo cuando hace frío.'),
v('it_a1_u17_v09','scarpe','zapatos','Le scarpe sono comode.','Los zapatos son cómodos.'),
v('it_a1_u17_v10','stivali','botas','Gli stivali sono neri.','Las botas son negras.'),
v('it_a1_u17_v11','indossare','llevar puesto / vestir','Indosso una maglietta.','Llevo puesta una camiseta.'),
v('it_a1_u17_v12','mettere','poner(se) / ponerse','Metto le scarpe.','Me pongo los zapatos.')
];
const unit17={unitNumber:17,id:'it_a1_u17',title:'Unidad 17: La ropa y cómo vestirse',desc:'Nombra prendas de vestir y explica qué llevas puesto o qué te pones.',grammar:'Usa indossare para llevar una prenda y mettere para ponérsela. Los adjetivos concuerdan en género y número.',trap:{title:'Pantaloni y scarpe suelen ir en plural',detail:'Se dice i pantaloni / le scarpe; el artículo y el adjetivo también van en plural.'},vocab:u17,lessons:[
lesson('Lección 1: La ropa','Habla de la ropa y de una camiseta.','Vestiti es una forma plural; maglietta es femenino singular.',u17.slice(0,2).map(x=>x.id),[],[
mc(u17[0].id,'¿Qué significa vestiti?',['ropa','zapatos','abrigo'],0),tr(u17[1].id,'Traduce «camiseta».','maglietta'),fill(u17[0].id,'Completa: I ___ sono nell’armadio.','vestiti')
]),
lesson('Lección 2: Camisa y pantalones','Nombra prendas de la parte superior e inferior.','Camicia es femenino singular; pantaloni es masculino plural y suele llevar artículo plural.',u17.slice(2,4).map(x=>x.id),[u17[1].id],[
tr(u17[2].id,'Traduce «camisa».','camicia'),mc(u17[3].id,'¿Qué significa pantaloni?',['pantalones','camisas','vestidos'],0),fill(u17[3].id,'Completa: I ___ sono neri.','pantaloni'),tr(u17[1].id,'Traduce «camiseta».','maglietta')
]),
lesson('Lección 3: Falda y vestido','Describe dos prendas habituales.','Gonna es femenino; vestito es masculino. Los adjetivos concuerdan: gonna lunga, vestito elegante.',u17.slice(4,6).map(x=>x.id),[],[
tr(u17[4].id,'Traduce «falda».','gonna'),mc(u17[5].id,'¿Qué significa vestito?',['vestido','abrigo','camisa'],0),fill(u17[4].id,'Completa: La ___ è lunga.','gonna')
]),
lesson('Lección 4: Chaqueta, abrigo y calzado','Nombra prendas para el frío y zapatos.','Giacca y scarpe son femeninos; cappotto es masculino. Relaciona cappotto con fa freddo.',u17.slice(6,10).map(x=>x.id),['it_a1_u16_v08'],[
tr(u17[6].id,'Traduce «chaqueta».','giacca'),mc(u17[7].id,'¿Qué significa cappotto?',['abrigo','camiseta','falda'],0),fill(u17[8].id,'Completa: Le ___ sono comode.','scarpe'),tr('it_a1_u16_v08','Traduce «frío».','freddo'),tr(u17[9].id,'Traduce «botas».','stivali')
]),
lesson('Lección 5: Qué llevas puesto','Explica qué ropa llevas o te pones.','Indossare significa llevar puesto; mettere significa poner o ponerse. Ambos pueden ir seguidos del nombre de una prenda.',u17.slice(10,12).map(x=>x.id),[u17[1].id,u17[7].id],[
tr(u17[10].id,'Traduce «llevar puesto».','indossare'),mc(u17[11].id,'¿Qué significa mettere?',['poner(se)','quitar(se)','comprar'],0),fill(u17[10].id,'Completa: ___ una camicia. (Llevo puesta)','Indosso'),tr(u17[1].id,'Traduce «camiseta».','maglietta'),tr(u17[7].id,'Traduce «abrigo».','cappotto')
])
],exercises:[
tr(u17[0].id,'Traduce «ropa».','vestiti'),tr(u17[1].id,'Traduce «camiseta».','maglietta'),tr(u17[2].id,'Traduce «camisa».','camicia'),tr(u17[3].id,'Traduce «pantalones».','pantaloni'),tr(u17[4].id,'Traduce «falda».','gonna'),tr(u17[5].id,'Traduce «vestido».','vestito'),tr(u17[6].id,'Traduce «chaqueta».','giacca'),tr(u17[7].id,'Traduce «abrigo».','cappotto'),tr(u17[8].id,'Traduce «zapatos».','scarpe'),tr(u17[9].id,'Traduce «botas».','stivali'),tr(u17[10].id,'Traduce «llevar puesto».','indossare'),tr(u17[11].id,'Traduce «ponerse».','mettere'),order(u17[10].id,'Ordena: «Llevo puesta una camisa».',['una','Indosso','camicia'],['Indosso','una','camicia']),fill(u17[7].id,'Completa: Metto il ___ quando fa freddo.','cappotto'),mc(u17[3].id,'¿Qué significa pantaloni?',['pantalones','camisas','vestidos'],0)
]};

const u18=[
v('it_a1_u18_v01','corpo','cuerpo','Il corpo umano è complesso.','El cuerpo humano es complejo.'),
v('it_a1_u18_v02','testa','cabeza','Mi fa male la testa.','Me duele la cabeza.'),
v('it_a1_u18_v03','mal di testa','dolor de cabeza','Ho mal di testa.','Tengo dolor de cabeza.'),
v('it_a1_u18_v04','febbre','fiebre','Ho la febbre.','Tengo fiebre.'),
v('it_a1_u18_v05','tosse','tos','Ho la tosse.','Tengo tos.'),
v('it_a1_u18_v06','raffreddore','resfriado','Ho il raffreddore.','Estoy resfriado.'),
v('it_a1_u18_v07','medico','médico','Il medico è qui.','El médico está aquí.'),
v('it_a1_u18_v08','visita','visita / consulta','Ho una visita dal medico.','Tengo una consulta con el médico.'),
v('it_a1_u18_v09','medicina','medicina / medicamento','Prendo una medicina.','Tomo un medicamento.'),
v('it_a1_u18_v10','riposo','descanso','Ho bisogno di riposo.','Necesito descansar.'),
v('it_a1_u18_v11','stare male','encontrarse mal','Oggi sto male.','Hoy me encuentro mal.'),
v('it_a1_u18_v12','prendere','tomar','Prendo una medicina.','Tomo un medicamento.')
];
const unit18={unitNumber:18,id:'it_a1_u18',title:'Unidad 18: La salud y cómo te sientes',desc:'Expresa síntomas sencillos, pide ayuda y cuenta brevemente qué te ha pasado.',grammar:'Usa avere con síntomas (ho la febbre) y stare male. Introducción al passato prossimo con avere: ho avuto, ho preso.',trap:{title:'Los síntomas suelen usar avere',detail:'En italiano se dice ho mal di testa, ho la febbre y ho il raffreddore. Para expresar el estado general: sto male.'},vocab:u18,lessons:[
lesson('Lección 1: El cuerpo y la cabeza','Nombra el cuerpo y expresa dolor de cabeza.','Testa es femenino. La expresión mi fa male la testa usa fare male para expresar dolor.',u18.slice(0,3).map(x=>x.id),[],[
tr(u18[0].id,'Traduce «cuerpo».','corpo'),mc(u18[1].id,'¿Qué significa testa?',['cabeza','cuerpo','fiebre'],0),fill(u18[2].id,'Completa: Ho ___ ___. (dolor de cabeza)','mal di testa')
]),
lesson('Lección 2: Síntomas comunes','Expresa que tienes fiebre, tos o un resfriado.','Avere se usa con muchos síntomas: ho la febbre, ho la tosse, ho il raffreddore.',u18.slice(3,6).map(x=>x.id),[u18[2].id],[
tr(u18[3].id,'Traduce «fiebre».','febbre'),mc(u18[4].id,'¿Qué significa tosse?',['tos','fiebre','resfriado'],0),fill(u18[5].id,'Completa: Ho il ___. (resfriado)','raffreddore'),tr(u18[2].id,'Traduce «dolor de cabeza».','mal di testa')
]),
lesson('Lección 3: Médico y consulta','Identifica al médico y habla de una consulta.','Medico es masculino y visita es femenino. Medicina puede significar medicamento en este contexto.',u18.slice(6,9).map(x=>x.id),[],[
tr(u18[6].id,'Traduce «médico».','medico'),mc(u18[7].id,'¿Qué significa visita?',['visita / consulta','hospital','medicina'],0),fill(u18[8].id,'Completa: Prendo una ___.','medicina')
]),
lesson('Lección 4: Descansar y encontrarse mal','Expresa que necesitas descansar y que te encuentras mal.','Avere bisogno di significa necesitar. Stare se conjuga: sto male (me encuentro mal).',u18.slice(9,11).map(x=>x.id),[u18[3].id],[
tr(u18[9].id,'Traduce «descanso».','riposo'),mc(u18[10].id,'¿Qué significa stare male?',['encontrarse mal','descansar','tomar una medicina'],0),fill(u18[9].id,'Completa: Ho bisogno di ___.','riposo'),tr(u18[3].id,'Traduce «fiebre».','febbre')
]),
lesson('Lección 5: Contar qué te ha pasado','Cuenta de forma sencilla que tuviste fiebre o tomaste un medicamento.','Introducción al passato prossimo con avere: ho avuto la febbre, ho preso una medicina. El participio passato de avere es avuto y el de prendere es preso.',u18.slice(11,12).map(x=>x.id),[u18[10].id,'it_a1_u14_v11','it_a1_u17_v08'],[
tr(u18[11].id,'Traduce «tomar».','prendere'),mc(u18[11].id,'¿Qué significa prendere?',['tomar','descansar','encontrarse mal'],0),fill(u18[11].id,'Completa: Ho ___ una medicina. (tomado)','preso'),tr(u18[10].id,'Traduce «encontrarse mal».','stare male'),tr('it_a1_u14_v11','Traduce «deber / tener que».','dovere'),tr('it_a1_u17_v08','Traduce «abrigo».','cappotto')
])
],exercises:[
tr(u18[0].id,'Traduce «cuerpo».','corpo'),tr(u18[1].id,'Traduce «cabeza».','testa'),tr(u18[2].id,'Traduce «dolor de cabeza».','mal di testa'),tr(u18[3].id,'Traduce «fiebre».','febbre'),tr(u18[4].id,'Traduce «tos».','tosse'),tr(u18[5].id,'Traduce «resfriado».','raffreddore'),tr(u18[6].id,'Traduce «médico».','medico'),tr(u18[7].id,'Traduce «visita / consulta».','visita'),tr(u18[8].id,'Traduce «medicamento».','medicina'),tr(u18[9].id,'Traduce «descanso».','riposo'),tr(u18[10].id,'Traduce «encontrarse mal».','stare male'),tr(u18[11].id,'Traduce «tomar».','prendere'),order(u18[2].id,'Ordena: «Tengo dolor de cabeza».',['testa','Ho','mal','di'],['Ho','mal','di','testa']),fill(u18[11].id,'Completa: Ho ___ una medicina. (tomado)','preso'),mc(u18[3].id,'¿Qué significa febbre?',['fiebre','tos','resfriado'],0)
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

ensureItalianA1LessonPractice([unit16, unit17, unit18]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS['it']=root.GUARDI_CURRICULUM_BLOCKS['it']||{};
root.GUARDI_CURRICULUM_BLOCKS['it'].A1=root.GUARDI_CURRICULUM_BLOCKS['it'].A1||{};
root.GUARDI_CURRICULUM_BLOCKS['it'].A1['16-18']={units:[unit16,unit17,unit18]};
})(typeof window!=='undefined'?window:globalThis);
