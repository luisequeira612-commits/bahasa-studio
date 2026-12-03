(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const mc=(vocabId,prompt,options,answer)=>({vocabId,type:'mc',prompt,options,answer,explanation:'Práctica estructural; pendiente de cotejo lingüístico.'});
const order=(vocabId,prompt,words,correctOrder)=>({vocabId,type:'order',prompt,words,correctOrder,explanation:'Construye la frase con los tokens disponibles.'});
const tr=(vocabId,prompt,answer)=>({vocabId,type:'translate_es_target',prompt,answer,answerLanguage:'it',explanation:'Traduce al italiano.'});
const fill=(vocabId,prompt,answer)=>({vocabId,type:'fill',prompt,answer,acceptedAnswers:[answer],answerLanguage:'it',explanation:'Completa la frase con la forma italiana adecuada.'});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});

const u13=[
v('it_a1_u13_v01','lavorare','trabajar','Lavoro in ufficio.','Trabajo en una oficina.'),
v('it_a1_u13_v02','ufficio','oficina','L’ufficio è vicino al centro.','La oficina está cerca del centro.'),
v('it_a1_u13_v03','collega','colega','La mia collega è gentile.','Mi colega es amable.'),
v('it_a1_u13_v04','orario','horario','Qual è il tuo orario di lavoro?','¿Cuál es tu horario de trabajo?'),
v('it_a1_u13_v05','pausa','pausa / descanso','Faccio una pausa.','Hago una pausa.'),
v('it_a1_u13_v06','iniziare','empezar / comenzar','La riunione inizia alle nove.','La reunión empieza a las nueve.'),
v('it_a1_u13_v07','finire','terminar / acabar','Il lavoro finisce alle cinque.','El trabajo termina a las cinco.'),
v('it_a1_u13_v08','turno','turno (de trabajo)','Oggi ho il turno di mattina.','Hoy tengo el turno de mañana.'),
v('it_a1_u13_v09','riunione','reunión','La riunione è alle dieci.','La reunión es a las diez.'),
v('it_a1_u13_v10','computer','computadora / ordenador','Il computer è nuovo.','La computadora es nueva.'),
v('it_a1_u13_v11','email','correo electrónico','Mando un’email.','Envío un correo electrónico.'),
v('it_a1_u13_v12','giornata','jornada / día','È una giornata lunga.','Es una jornada larga.')
];
const u13Lessons=[
lesson('Lección 1: Trabajar','Habla de trabajar y del lugar de trabajo.','Lavorare es un verbo regular en -are. Ufficio nombra el lugar; collega puede referirse a un hombre o una mujer.',u13.slice(0,3).map(x=>x.id),[],[
mc(u13[0].id,'¿Qué significa lavorare?',['trabajar','estudiar','descansar'],0),tr(u13[1].id,'Traduce «oficina».','ufficio'),fill(u13[2].id,'Completa: La mia ___ è gentile.','collega'),order(u13[0].id,'Ordena: «Trabajo en una oficina».',['in','Lavoro','ufficio'],['Lavoro','in','ufficio'])
]),
lesson('Lección 2: Horarios y pausas','Pregunta por el horario y habla de un descanso.','Orario significa horario; pausa es un descanso. La expresión fare una pausa significa hacer una pausa.',u13.slice(3,6).map(x=>x.id),['it_a1_u7_v12'],[
tr(u13[3].id,'Traduce «horario».','orario'),mc(u13[4].id,'¿Qué significa pausa?',['pausa','reunión','turno'],0),fill(u13[5].id,'Completa: La riunione ___ alle nove.','inizia'),tr('it_a1_u7_v12','Traduce «fecha».','data')
]),
lesson('Lección 3: Empezar y terminar','Indica cuándo empieza y termina una actividad.','Iniziare y finire son infinitivos; sus formas inizia y finisce concuerdan con un sujeto singular.',u13.slice(6,8).map(x=>x.id),[u13[5].id],[
tr(u13[6].id,'Traduce «terminar».','finire'),mc(u13[7].id,'¿Qué significa turno en este contexto?',['turno de trabajo','descanso','salario'],0),fill(u13[6].id,'Completa: Il lavoro ___ alle cinque.','finisce'),tr(u13[5].id,'Traduce «empezar».','iniziare')
]),
lesson('Lección 4: Reuniones y herramientas','Nombra una reunión y herramientas de oficina.','Riunione es femenino; computer es masculino. Se dice una riunione y il computer.',u13.slice(8,10).map(x=>x.id),[u13[1].id],[
tr(u13[8].id,'Traduce «reunión».','riunione'),mc(u13[9].id,'¿Qué significa computer?',['computadora','reunión','horario'],0),fill(u13[8].id,'Completa: La ___ è alle dieci.','riunione'),tr(u13[1].id,'Traduce «oficina».','ufficio')
]),
lesson('Lección 5: Una jornada de trabajo','Describe mensajes y una jornada laboral.','Email se usa como sustantivo femenino; giornata nombra el transcurso del día. Recupera vocabulario del trabajo y las horas.',u13.slice(10,12).map(x=>x.id),[u13[0].id,u13[2].id,u13[3].id,u13[8].id,'it_a1_u4_v09'],[
tr(u13[10].id,'Traduce «correo electrónico».','email'),mc(u13[11].id,'¿Qué significa giornata?',['jornada','semana','reunión'],0),fill(u13[10].id,'Completa: Mando un’___.','email'),tr(u13[3].id,'Traduce «horario».','orario'),mc(u13[8].id,'¿Qué significa riunione?',['reunión','pausa','oficina'],0),tr('it_a1_u4_v09','Traduce «profesión».','professione'),tr(u13[0].id,'Traduce «trabajar».','lavorare'),tr(u13[2].id,'Traduce «colega».','collega')
])
];
const unit13={unitNumber:13,id:'it_a1_u13',title:'Unidad 13: El trabajo y la jornada',desc:'Habla del lugar de trabajo, horarios, reuniones y tareas sencillas.',grammar:'Usa lavorare, iniziare y finire para describir una jornada; combina los verbos con expresiones de hora.',trap:{title:'Collega puede ser masculino o femenino',detail:'El artículo y los adjetivos muestran el género: il collega gentile / la collega gentile.'},vocab:u13,lessons:u13Lessons,exercises:[
tr(u13[0].id,'Traduce «trabajar».','lavorare'),tr(u13[1].id,'Traduce «oficina».','ufficio'),tr(u13[2].id,'Traduce «colega».','collega'),tr(u13[3].id,'Traduce «horario».','orario'),tr(u13[4].id,'Traduce «pausa».','pausa'),tr(u13[5].id,'Traduce «empezar».','iniziare'),tr(u13[6].id,'Traduce «terminar».','finire'),tr(u13[7].id,'Traduce «turno».','turno'),tr(u13[8].id,'Traduce «reunión».','riunione'),tr(u13[9].id,'Traduce «computadora».','computer'),tr(u13[10].id,'Traduce «correo electrónico».','email'),tr(u13[11].id,'Traduce «jornada».','giornata'),order(u13[0].id,'Ordena: «Trabajo en una oficina».',['in','Lavoro','ufficio'],['Lavoro','in','ufficio']),fill(u13[5].id,'Completa: La riunione ___ alle nove.','inizia'),mc(u13[7].id,'¿Qué significa turno?',['turno de trabajo','descanso','horario'],0)
]};

const u14=[
v('it_a1_u14_v01','studiare','estudiar','Studio italiano ogni giorno.','Estudio italiano todos los días.'),
v('it_a1_u14_v02','scuola','escuela','La scuola è vicina.','La escuela está cerca.'),
v('it_a1_u14_v03','corso','curso','Frequento un corso di italiano.','Asisto a un curso de italiano.'),
v('it_a1_u14_v04','lezione','clase / lección','La lezione inizia alle otto.','La clase empieza a las ocho.'),
v('it_a1_u14_v05','compito','tarea / deber','Ho un compito per domani.','Tengo una tarea para mañana.'),
v('it_a1_u14_v06','esame','examen','L’esame è difficile.','El examen es difícil.'),
v('it_a1_u14_v07','libro','libro','Leggo un libro.','Leo un libro.'),
v('it_a1_u14_v08','quaderno','cuaderno','Scrivo sul quaderno.','Escribo en el cuaderno.'),
v('it_a1_u14_v09','imparare','aprender','Voglio imparare l’italiano.','Quiero aprender italiano.'),
v('it_a1_u14_v10','potere','poder','Posso parlare italiano.','Puedo hablar italiano.'),
v('it_a1_u14_v11','dovere','deber / tener que','Devo studiare oggi.','Tengo que estudiar hoy.'),
v('it_a1_u14_v12','volere','querer','Voglio imparare.','Quiero aprender.')
];
const u14Lessons=[
lesson('Lección 1: Estudiar','Habla de estudiar y de los lugares de aprendizaje.','Studiare es un verbo regular en -are. Scuola es femenino y corso es masculino.',u14.slice(0,3).map(x=>x.id),['it_a1_u13_v01'],[
mc(u14[0].id,'¿Qué significa studiare?',['estudiar','trabajar','leer'],0),tr(u14[1].id,'Traduce «escuela».','scuola'),fill(u14[2].id,'Completa: Frequento un ___ di italiano.','corso'),tr('it_a1_u13_v01','Traduce «trabajar».','lavorare')
]),
lesson('Lección 2: Clases y tareas','Nombra una clase, una tarea y un examen.','Lezione significa clase o lección; compito es una tarea y esame un examen. Son nombres masculinos salvo lezione.',u14.slice(3,6).map(x=>x.id),[u14[0].id],[
tr(u14[3].id,'Traduce «clase».','lezione'),mc(u14[4].id,'¿Qué significa compito?',['tarea','examen','curso'],0),fill(u14[5].id,'Completa: L’___ è difficile.','esame'),tr(u14[0].id,'Traduce «estudiar».','studiare')
]),
lesson('Lección 3: Libros y cuadernos','Habla de materiales para estudiar.','Libro es libro y quaderno es cuaderno. Usa leggere para leer y scrivere para escribir.',u14.slice(6,8).map(x=>x.id),[u14[3].id],[
tr(u14[6].id,'Traduce «libro».','libro'),mc(u14[7].id,'¿Qué significa quaderno?',['cuaderno','libro','examen'],0),fill(u14[7].id,'Completa: Scrivo sul ___.','quaderno'),tr(u14[3].id,'Traduce «lección».','lezione')
]),
lesson('Lección 4: Aprender y poder','Expresa qué quieres aprender y qué puedes hacer.','Imparare significa aprender. Potere es un modal que se combina con un infinitivo: posso parlare, puoi studiare.',u14.slice(8,10).map(x=>x.id),[u14[0].id,u14[2].id],[
tr(u14[8].id,'Traduce «aprender».','imparare'),mc(u14[9].id,'¿Qué significa potere?',['poder','deber','querer'],0),fill(u14[9].id,'Completa: ___ parlare italiano. (Puedo)','Posso'),tr(u14[2].id,'Traduce «curso».','corso'),tr(u14[0].id,'Traduce «estudiar».','studiare')
]),
lesson('Lección 5: Lo que debo y quiero hacer','Expresa obligaciones y deseos con dos verbos modales.','Dovere y volere se combinan con un infinitivo: devo studiare, voglio imparare. El verbo siguiente permanece en infinitivo.',u14.slice(10,12).map(x=>x.id),[u14[0].id,u14[8].id,u14[9].id,u14[5].id,'it_a1_u13_v04'],[
tr(u14[10].id,'Traduce «deber / tener que».','dovere'),mc(u14[11].id,'¿Qué significa volere?',['querer','poder','deber'],0),fill(u14[10].id,'Completa: ___ studiare oggi. (Tengo que)','Devo'),tr(u14[8].id,'Traduce «aprender».','imparare'),mc(u14[9].id,'¿Qué significa posso?',['puedo','quiero','debo'],0),tr('it_a1_u13_v04','Traduce «horario».','orario'),tr(u14[0].id,'Traduce «estudiar».','studiare'),tr(u14[7].id,'Traduce «cuaderno».','quaderno'),tr(u14[4].id,'Traduce «tarea».','compito'),tr(u14[5].id,'Traduce «examen».','esame')
])
];
const unit14={unitNumber:14,id:'it_a1_u14',title:'Unidad 14: Estudios y aprendizaje',desc:'Habla de clases, tareas, materiales y lo que puedes o debes hacer.',grammar:'Usa studiare e imparare; combina potere, dovere y volere con otro verbo en infinitivo.',trap:{title:'Los verbos modales llevan otro infinitivo',detail:'Después de potere, dovere y volere se usa el infinitivo: posso studiare, devo leggere, voglio imparare.'},vocab:u14,lessons:u14Lessons,exercises:[
tr(u14[0].id,'Traduce «estudiar».','studiare'),tr(u14[1].id,'Traduce «escuela».','scuola'),tr(u14[2].id,'Traduce «curso».','corso'),tr(u14[3].id,'Traduce «clase».','lezione'),tr(u14[4].id,'Traduce «tarea».','compito'),tr(u14[5].id,'Traduce «examen».','esame'),tr(u14[6].id,'Traduce «libro».','libro'),tr(u14[7].id,'Traduce «cuaderno».','quaderno'),tr(u14[8].id,'Traduce «aprender».','imparare'),tr(u14[9].id,'Traduce «poder».','potere'),tr(u14[10].id,'Traduce «deber».','dovere'),tr(u14[11].id,'Traduce «querer».','volere'),order(u14[8].id,'Ordena: «Quiero aprender italiano».',['imparare','Voglio','italiano'],['Voglio','imparare','italiano']),fill(u14[10].id,'Completa: ___ studiare oggi. (Tengo que)','Devo'),mc(u14[9].id,'¿Qué significa potere?',['poder','deber','querer'],0)
]};

const u15=[
v('it_a1_u15_v01','tempo libero','tiempo libre','Nel tempo libero leggo.','En mi tiempo libre leo.'),
v('it_a1_u15_v02','leggere','leer','Mi piace leggere.','Me gusta leer.'),
v('it_a1_u15_v03','ascoltare','escuchar','Ascolto la musica.','Escucho música.'),
v('it_a1_u15_v04','musica','música','La musica è bella.','La música es bonita.'),
v('it_a1_u15_v05','sport','deporte','Faccio sport nel fine settimana.','Hago deporte el fin de semana.'),
v('it_a1_u15_v06','nuotare','nadar','Mi piace nuotare.','Me gusta nadar.'),
v('it_a1_u15_v07','correre','correr','Vado a correre al parco.','Voy a correr al parque.'),
v('it_a1_u15_v08','ballare','bailar','Mi piace ballare.','Me gusta bailar.'),
v('it_a1_u15_v09','guardare','mirar / ver','Guardo un film.','Veo una película.'),
v('it_a1_u15_v10','film','película / filme','Il film è interessante.','La película es interesante.'),
v('it_a1_u15_v11','spesso','a menudo','Leggo spesso.','Leo a menudo.'),
v('it_a1_u15_v12','mai','nunca','Non guardo mai la televisione.','Nunca veo la televisión.')
];
const u15Lessons=[
lesson('Lección 1: El tiempo libre','Habla de actividades fuera del trabajo o los estudios.','Tempo libero es una expresión fija. Leggere significa leer y ascoltare escuchar.',u15.slice(0,3).map(x=>x.id),['it_a1_u14_v09'],[
mc(u15[0].id,'¿Qué significa tempo libero?',['tiempo libre','tiempo de trabajo','fin de semana'],0),tr(u15[1].id,'Traduce «leer».','leggere'),fill(u15[2].id,'Completa: ___ la musica. (Escucho)','Ascolto'),tr('it_a1_u14_v09','Traduce «aprender».','imparare'),tr(u15[2].id,'Traduce «escuchar».','ascoltare')
]),
lesson('Lección 2: Música y deporte','Nombra música y actividades deportivas.','Musica es femenino; sport se usa como sustantivo masculino. Nuotare significa nadar.',u15.slice(3,6).map(x=>x.id),[u15[1].id],[
tr(u15[3].id,'Traduce «música».','musica'),mc(u15[4].id,'¿Qué significa sport?',['deporte','música','película'],0),fill(u15[5].id,'Completa: Mi piace ___. (nadar)','nuotare'),tr(u15[1].id,'Traduce «leer».','leggere')
]),
lesson('Lección 3: Correr y bailar','Habla de dos actividades físicas.','Correre y ballare son infinitivos. Se puede usar mi piace + infinitivo para expresar gusto.',u15.slice(6,8).map(x=>x.id),[u15[4].id],[
tr(u15[6].id,'Traduce «correr».','correre'),mc(u15[7].id,'¿Qué significa ballare?',['bailar','nadar','escuchar'],0),fill(u15[6].id,'Completa: Vado a ___ al parco.','correre'),tr(u15[4].id,'Traduce «deporte».','sport')
]),
lesson('Lección 4: Ver películas','Expresa que ves una película.','Guardare significa mirar o ver; film es masculino: un film, il film.',u15.slice(8,10).map(x=>x.id),[u15[0].id],[
tr(u15[8].id,'Traduce «ver / mirar».','guardare'),mc(u15[9].id,'¿Qué significa film?',['película','música','libro'],0),fill(u15[9].id,'Completa: Il ___ è interessante.','film'),tr(u15[0].id,'Traduce «tiempo libre».','tempo libero')
]),
lesson('Lección 5: Con qué frecuencia','Indica si haces algo a menudo o nunca.','Spesso significa a menudo. Mai significa nunca y suele aparecer con non: non guardo mai. Recupera aficiones y verbos modales.',u15.slice(10,12).map(x=>x.id),[u15[1].id,u15[2].id,u15[3].id,u15[4].id,'it_a1_u14_v09'],[
tr(u15[10].id,'Traduce «a menudo».','spesso'),mc(u15[11].id,'¿Qué significa mai en «non... mai»?',['nunca','siempre','a menudo'],0),fill(u15[10].id,'Completa: Leggo ___. (a menudo)','spesso'),tr(u15[1].id,'Traduce «leer».','leggere'),tr(u15[2].id,'Traduce «escuchar».','ascoltare'),tr(u15[3].id,'Traduce «música».','musica'),mc(u15[4].id,'¿Qué significa sport?',['deporte','música','película'],0),tr('it_a1_u14_v09','Traduce «aprender».','imparare')
])
];
const unit15={unitNumber:15,id:'it_a1_u15',title:'Unidad 15: Aficiones y tiempo libre',desc:'Habla de música, deporte, lectura, películas y frecuencia.',grammar:'Usa mi piace + infinitivo para hablar de gustos y spesso/mai para indicar frecuencia.',trap:{title:'Mai suele usarse con non',detail:'Para decir «nunca», la estructura habitual es non + verbo + mai: non guardo mai.'},vocab:u15,lessons:u15Lessons,exercises:[
tr(u15[0].id,'Traduce «tiempo libre».','tempo libero'),tr(u15[1].id,'Traduce «leer».','leggere'),tr(u15[2].id,'Traduce «escuchar».','ascoltare'),tr(u15[3].id,'Traduce «música».','musica'),tr(u15[4].id,'Traduce «deporte».','sport'),tr(u15[5].id,'Traduce «nadar».','nuotare'),tr(u15[6].id,'Traduce «correr».','correre'),tr(u15[7].id,'Traduce «bailar».','ballare'),tr(u15[8].id,'Traduce «ver / mirar».','guardare'),tr(u15[9].id,'Traduce «película».','film'),tr(u15[10].id,'Traduce «a menudo».','spesso'),tr(u15[11].id,'Traduce «nunca».','mai'),order(u15[1].id,'Ordena: «Me gusta leer».',['leggere','Mi','piace'],['Mi','piace','leggere']),fill(u15[10].id,'Completa: Leggo ___. (a menudo)','spesso'),mc(u15[11].id,'¿Qué significa mai?',['nunca','siempre','a menudo'],0)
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

ensureItalianA1LessonPractice([unit13, unit14, unit15]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS['it']=root.GUARDI_CURRICULUM_BLOCKS['it']||{};
root.GUARDI_CURRICULUM_BLOCKS['it'].A1=root.GUARDI_CURRICULUM_BLOCKS['it'].A1||{};
root.GUARDI_CURRICULUM_BLOCKS['it'].A1['13-15']={units:[unit13,unit14,unit15]};
})(typeof window!=='undefined'?window:globalThis);
