(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const mc=(vocabId,prompt,options,answer)=>({vocabId,type:'mc',prompt,options,answer,explanation:'Práctica estructural; pendiente de cotejo lingüístico.'});
const order=(vocabId,prompt,words,correctOrder)=>({vocabId,type:'order',prompt,words,correctOrder,explanation:'Construye la frase con los tokens disponibles.'});
const tr=(vocabId,prompt,answer)=>({vocabId,type:'translate_es_target',prompt,answer,answerLanguage:'it',explanation:'Traduce al italiano.'});
const fill=(vocabId,prompt,answer,acceptedAnswers=[])=>({vocabId,type:'fill',prompt,answer,acceptedAnswers:acceptedAnswers.length?acceptedAnswers:[answer],answerLanguage:'it',explanation:'Completa la frase con la forma italiana adecuada.'});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});

const u4=[
v('it_a1_u4_v01','paese','país','L’Italia è un paese.','Italia es un país.'),
v('it_a1_u4_v02','nazionalità','nacionalidad','Qual è la tua nazionalità?','¿Cuál es tu nacionalidad?'),
v('it_a1_u4_v03','italiano','italiano / de nacionalidad italiana (masculino)','Sono italiano.','Soy italiano.'),
v('it_a1_u4_v04','italiana','italiana / de nacionalidad italiana (femenino)','Sono italiana.','Soy italiana.'),
v('it_a1_u4_v05','nicaraguense','nicaragüense','Sono nicaraguense.','Soy nicaragüense.'),
v('it_a1_u4_v06','lingua','idioma / lengua','L’italiano è una lingua.','El italiano es un idioma.'),
v('it_a1_u4_v07','parlare','hablar','Parlo italiano.','Hablo italiano.'),
v('it_a1_u4_v08','lavoro','trabajo','Il mio lavoro è interessante.','Mi trabajo es interesante.'),
v('it_a1_u4_v09','professione','profesión','Qual è la tua professione?','¿Cuál es tu profesión?'),
v('it_a1_u4_v10','insegnante','docente / profesor(a)','Sono insegnante.','Soy docente.'),
v('it_a1_u4_v11','studente','estudiante (masculino)','Lui è studente.','Él es estudiante.'),
v('it_a1_u4_v12','studentessa','estudiante (femenino)','Lei è studentessa.','Ella es estudiante.')
];

const u4Lessons=[
lesson('Lección 1: Países y nacionalidad','Identifica país y nacionalidad en preguntas personales.','Paese nombra un país; nazionalità pregunta o describe la nacionalidad. Qual è...? pregunta «¿cuál es...?».',u4.slice(0,2).map(x=>x.id),[],[
mc(u4[0].id,'¿Qué significa paese?',['país','idioma','profesión'],0),
tr(u4[1].id,'Traduce «nacionalidad».','nazionalità'),
fill(u4[1].id,'Completa: Qual è la tua ___?','nazionalità')
]),
lesson('Lección 2: Italiano e italiana','Distingue las formas italiano e italiana según el género gramatical de quien habla.','Italiano es masculino e italiana es femenino cuando funcionan como adjetivos de nacionalidad.',u4.slice(2,5).map(x=>x.id),[],[
mc(u4[2].id,'Un hombre dice «Soy italiano». ¿Qué forma usa?',['italiana','italiano','nicaraguense'],1),
mc(u4[3].id,'Una mujer dice «Soy italiana». ¿Qué forma usa?',['italiano','italiana','paese'],1),
tr(u4[4].id,'Traduce «nicaragüense».','nicaraguense'),
fill(u4[2].id,'Completa: Sono ___. (habla un hombre)','italiano')
]),
lesson('Lección 3: Idiomas','Nombra un idioma y expresa qué lengua hablas.','Lingua significa idioma o lengua. Parlo es la forma de primera persona singular de parlare.',u4.slice(5,7).map(x=>x.id),[],[
mc(u4[5].id,'¿Qué significa lingua?',['idioma','país','trabajo'],0),
fill(u4[6].id,'Completa: ___ italiano. (Hablo italiano)','Parlo'),
tr(u4[5].id,'Traduce «lengua / idioma».','lingua'),
order(u4[6].id,'Ordena: «Hablo italiano».',['italiano','Parlo'],['Parlo','italiano'])
]),
lesson('Lección 4: Profesión y trabajo','Pregunta por la profesión y reconoce dos nombres de ocupación.','Lavoro significa trabajo; professione, profesión. Insegnante sirve para hombre y mujer; studente/studentessa varía.',u4.slice(7,12).map(x=>x.id),[],[
mc(u4[7].id,'¿Qué significa lavoro?',['trabajo','país','idioma'],0),
tr(u4[8].id,'Traduce «profesión».','professione'),
mc(u4[10].id,'¿Cuál es la forma femenina de estudiante?',['studente','studentessa','insegnante'],1),
mc(u4[11].id,'¿Qué significa studentessa?',['estudiante (femenino)','docente','nacionalidad'],0),
tr(u4[9].id,'Traduce «docente».','insegnante')
]),
lesson('Lección 5: Mi perfil','Integra país, nacionalidad, idioma y profesión en una presentación breve.','Combina Sono..., Parlo... y Sono insegnante/studente para dar información personal.',[],[u4[0].id,u4[2].id,u4[4].id,u4[6].id,u4[9].id],[ 
mc(u4[0].id,'¿Qué palabra nombra un país?',['paese','lingua','lavoro'],0),
fill(u4[2].id,'Completa: Sono ___. (masculino)','italiano'),
tr(u4[4].id,'Traduce «nicaragüense».','nicaraguense'),
order(u4[6].id,'Ordena: «Hablo italiano».',['Parlo','italiano'],['Parlo','italiano']),
mc(u4[9].id,'¿Qué significa insegnante?',['docente','estudiante','país'],0)
])
];

const u5=[
v('it_a1_u5_v01','il','el (artículo masculino singular)','Il fratello è qui.','El hermano está aquí.'),
v('it_a1_u5_v02','lo','el (masculino singular ante ciertos grupos consonánticos)','Lo studente è qui.','El estudiante está aquí.'),
v('it_a1_u5_v03','la','la (artículo femenino singular)','La sorella è qui.','La hermana está aquí.'),
v('it_a1_u5_v04','l’','el / la (singular ante vocal)','L’amico è qui.','El amigo está aquí.'),
v('it_a1_u5_v05','i','los (masculino plural)','I fratelli sono qui.','Los hermanos están aquí.'),
v('it_a1_u5_v06','gli','los (masculino plural ante vocal y ciertos grupos)','Gli studenti sono qui.','Los estudiantes están aquí.'),
v('it_a1_u5_v07','le','las (femenino plural)','Le sorelle sono qui.','Las hermanas están aquí.'),
v('it_a1_u5_v08','un','un (masculino singular)','Un paese è vicino.','Un país está cerca.'),
v('it_a1_u5_v09','uno','un (masculino singular ante ciertos grupos consonánticos)','Uno studente parla.','Un estudiante habla.'),
v('it_a1_u5_v10','una','una (femenino singular)','Una lingua è importante.','Un idioma es importante.'),
v('it_a1_u5_v11','un’','una (femenino singular ante vocal)','Un’amica è qui.','Una amiga está aquí.'),
v('it_a1_u5_v12','plurale','plural','Studenti è il plurale di studente.','Studenti es el plural de studente.')
];

const u5Lessons=[
lesson('Lección 1: Artículos il, lo y la','Reconoce tres artículos definidos singulares.','Il acompaña muchos nombres masculinos; lo se usa ante s + consonante, z y algunos grupos; la acompaña nombres femeninos.',u5.slice(0,3).map(x=>x.id),['it_a1_u3_v03','it_a1_u3_v04'],[ 
mc(u5[0].id,'¿Qué artículo acompaña fratello?',['il','la','le'],0),
mc(u5[1].id,'¿Qué artículo aparece en lo studente?',['il','lo','la'],1),
mc(u5[2].id,'¿Qué artículo acompaña sorella?',['la','lo','i'],0),
tr('it_a1_u3_v03','Traduce «hermano».','fratello'),
tr('it_a1_u3_v04','Traduce «hermana».','sorella'),
fill(u5[0].id,'Completa: ___ fratello è qui.','Il'),
fill('it_a1_u3_v03','Completa: Il ___ è qui.','fratello')
]),
lesson('Lección 2: El artículo l’','Usa l’ delante de un nombre singular que comienza por vocal.','El artículo definido singular se elide en l’ ante vocal, tanto en masculino como en femenino: l’amico, l’amica.',[u5[3].id],[u4[2].id],[ 
mc(u5[3].id,'¿Qué forma se escribe delante de amico?',['lo','l’','il'],1),
fill(u5[3].id,'Completa: ___ amico è qui.','L’'),
tr(u5[3].id,'Traduce la forma de artículo «el/la» ante vocal.','l’'),
tr(u4[2].id,'Traduce «italiano».','italiano')
]),
lesson('Lección 3: Artículos plurales','Distingue i, gli y le en grupos nominales plurales.','I es masculino plural regular; gli se usa ante vocal y ciertos grupos consonánticos; le es femenino plural.',u5.slice(4,7).map(x=>x.id),['it_a1_u3_v03','it_a1_u3_v04'],[ 
mc(u5[4].id,'¿Qué artículo aparece en i fratelli?',['i','gli','le'],0),
mc(u5[5].id,'¿Qué artículo aparece en gli studenti?',['i','gli','le'],1),
mc(u5[6].id,'¿Qué artículo acompaña sorelle?',['gli','i','le'],2),
order(u5[5].id,'Ordena: «Los estudiantes están aquí».',['qui','studenti','Gli','sono'],['Gli','studenti','sono','qui']),
fill(u5[6].id,'Completa: ___ sorelle sono qui.','Le'),
tr('it_a1_u3_v03','Traduce «hermano».','fratello'),
tr('it_a1_u3_v04','Traduce «hermana».','sorella')
]),
lesson('Lección 4: Artículos indefinidos','Elige un, uno, una y un’ según el sustantivo.','Un se usa con muchos masculinos; uno ante s + consonante, z y ciertos grupos; una ante femenino; un’ ante femenino que empieza por vocal.',u5.slice(7,11).map(x=>x.id),[u4[0].id,u4[5].id],[ 
mc(u5[7].id,'¿Qué forma acompaña paese?',['un','una','un’'],0),
mc(u5[8].id,'¿Qué forma acompaña studente?',['un','uno','una'],1),
mc(u5[9].id,'¿Qué forma acompaña lingua?',['uno','un’','una'],2),
mc(u5[10].id,'¿Qué forma acompaña amica?',['un','un’','uno'],1),
fill(u5[8].id,'Completa: ___ studente parla.','Uno'),
tr(u4[0].id,'Traduce «país».','paese'),
tr(u4[5].id,'Traduce «idioma».','lingua')
]),
lesson('Lección 5: Singular y plural','Relaciona los artículos con el número y recupera sustantivos ya conocidos.','Los artículos concuerdan en género y número con el sustantivo. El plural de studente es studenti.',[u5[11].id],[u5[0].id,u5[2].id,u5[5].id,u4[10].id],[ 
mc(u5[11].id,'¿Qué significa plurale?',['plural','singular','femenino'],0),
mc(u5[5].id,'¿Qué artículo plural aparece en gli studenti?',['gli','le','la'],0),
tr(u5[11].id,'Traduce «plural».','plurale'),
fill(u4[10].id,'Completa: Lui è ___.','studente'),
mc(u5[0].id,'¿Qué artículo aparece en il fratello?',['il','la','gli'],0),
mc(u5[2].id,'¿Qué artículo aparece en la sorella?',['la','lo','i'],0)
])
];

const u6=[
v('it_a1_u6_v01','casa','casa / hogar','La mia casa è piccola.','Mi casa es pequeña.'),
v('it_a1_u6_v02','appartamento','apartamento','Abito in un appartamento.','Vivo en un apartamento.'),
v('it_a1_u6_v03','stanza','habitación / cuarto','La stanza è grande.','La habitación es grande.'),
v('it_a1_u6_v04','cucina','cocina','La cucina è qui.','La cocina está aquí.'),
v('it_a1_u6_v05','bagno','baño','Il bagno è piccolo.','El baño es pequeño.'),
v('it_a1_u6_v06','camera','habitación; normalmente dormitorio en este contexto','La camera è luminosa.','El dormitorio es luminoso.'),
v('it_a1_u6_v07','tavolo','mesa','Il tavolo è in cucina.','La mesa está en la cocina.'),
v('it_a1_u6_v08','sedia','silla','La sedia è vicino al tavolo.','La silla está cerca de la mesa.'),
v('it_a1_u6_v09','letto','cama','Il letto è nella camera.','La cama está en el dormitorio.'),
v('it_a1_u6_v10','porta','puerta','La porta è aperta.','La puerta está abierta.'),
v('it_a1_u6_v11','finestra','ventana','La finestra è grande.','La ventana es grande.'),
v('it_a1_u6_v12','chiave','llave','La chiave è sul tavolo.','La llave está sobre la mesa.')
];

const u6Lessons=[
lesson('Lección 1: La casa','Nombra la casa y el tipo de vivienda.','Casa puede significar casa u hogar; appartamento nombra una vivienda en un edificio.',u6.slice(0,2).map(x=>x.id),['it_a1_u2_v11'],[ 
mc(u6[0].id,'¿Qué significa casa?',['casa / hogar','cocina','habitación'],0),
tr(u6[1].id,'Traduce «apartamento».','appartamento'),
fill(u6[1].id,'Completa: Abito in un ___.','appartamento'),
tr('it_a1_u2_v11','Traduce «vivir / residir».','abitare')
]),
lesson('Lección 2: Habitaciones','Identifica habitaciones de una vivienda.','Stanza es una habitación en sentido general; camera suele referirse al dormitorio. Cucina y bagno nombran espacios concretos.',u6.slice(2,6).map(x=>x.id),[],[
mc(u6[2].id,'¿Qué significa stanza?',['habitación','puerta','cama'],0),
mc(u6[3].id,'¿Qué significa cucina?',['cocina','baño','ventana'],0),
mc(u6[4].id,'¿Qué significa bagno?',['baño','cocina','mesa'],0),
mc(u6[5].id,'¿Qué significa camera en este contexto?',['dormitorio','llave','apartamento'],0),
tr(u6[2].id,'Traduce «habitación».','stanza')
]),
lesson('Lección 3: Muebles','Nombra muebles básicos de la casa.','Tavolo es masculino; sedia es femenino; letto es masculino. El artículo concuerda con el sustantivo.',u6.slice(6,9).map(x=>x.id),[u5[0].id,u5[2].id],[ 
mc(u6[6].id,'¿Qué significa tavolo?',['mesa','silla','cama'],0),
mc(u6[7].id,'¿Qué significa sedia?',['silla','mesa','puerta'],0),
mc(u6[8].id,'¿Qué significa letto?',['cama','ventana','baño'],0),
fill(u6[6].id,'Completa: Il ___ è in cucina.','tavolo'),
fill(u6[7].id,'Completa: La ___ è qui.','sedia'),
mc(u5[0].id,'¿Qué artículo acompaña un nombre masculino singular como fratello?',['il','la','le'],0),
mc(u5[2].id,'¿Qué artículo acompaña un nombre femenino singular como sorella?',['la','lo','i'],0)
]),
lesson('Lección 4: Puertas y ventanas','Reconoce elementos y objetos cotidianos de una vivienda.','Porta y finestra son nombres femeninos; chiave también es femenino.',u6.slice(9,12).map(x=>x.id),[],[
mc(u6[9].id,'¿Qué significa porta?',['puerta','ventana','llave'],0),
mc(u6[10].id,'¿Qué significa finestra?',['ventana','puerta','mesa'],0),
tr(u6[11].id,'Traduce «llave».','chiave'),
fill(u6[11].id,'Completa: La ___ è sul tavolo.','chiave')
]),
lesson('Lección 5: Mi vivienda','Describe una vivienda y sitúa objetos en sus habitaciones.','Integra nombres de habitaciones, muebles y artículos definidos ya estudiados.',[],[u6[0].id,u6[3].id,u6[6].id,u6[8].id,u6[10].id,u5[0].id,u5[2].id],[ 
order(u6[6].id,'Ordena: «La mesa está en la cocina».',['cucina','Il','tavolo','in','è'],['Il','tavolo','è','in','cucina']),
mc(u6[8].id,'¿Qué mueble se encuentra normalmente en una camera?',['letto','finestra','chiave'],0),
tr(u6[0].id,'Traduce «casa».','casa'),
fill(u6[10].id,'Completa: La ___ è grande.','finestra'),
mc(u6[3].id,'¿Dónde se prepara la comida?',['cucina','bagno','camera'],0),
mc(u5[0].id,'¿Qué artículo acompaña fratello?',['il','la','le'],0),
mc(u5[2].id,'¿Qué artículo acompaña sorella?',['la','lo','i'],0)
])
];

const unit4={
unitNumber:4,id:'it_a1_u4',title:'Unidad 4: Países, idiomas y profesiones',
desc:'Describe tu país, nacionalidad, idioma y profesión.',
grammar:'Italiano/italiana concuerdan con el género; insegnante es común a ambos géneros; studente/studentessa varían.',
trap:{title:'La nacionalidad concuerda',detail:'Usa italiano si quien habla es hombre e italiana si quien habla es mujer. Nicaraguense tiene la misma forma para ambos.'},
vocab:u4,lessons:u4Lessons,
exercises:[
mc(u4[0].id,'¿Qué significa paese?',['país','idioma','profesión'],0),
tr(u4[1].id,'Traduce «nacionalidad».','nazionalità'),
mc(u4[2].id,'¿Qué forma usa un hombre?',['italiana','italiano','studentessa'],1),
mc(u4[3].id,'¿Qué forma usa una mujer?',['italiano','italiana','studente'],1),
tr(u4[4].id,'Traduce «nicaragüense».','nicaraguense'),
mc(u4[5].id,'¿Qué significa lingua?',['idioma','trabajo','país'],0),
fill(u4[6].id,'Completa: ___ italiano. (Hablo)','Parlo'),
tr(u4[7].id,'Traduce «trabajo».','lavoro'),
tr(u4[8].id,'Traduce «profesión».','professione'),
mc(u4[9].id,'¿Qué significa insegnante?',['docente','estudiante','país'],0),
mc(u4[10].id,'¿Qué forma es masculina?',['studentessa','studente','italiana'],1),
mc(u4[11].id,'¿Qué forma es femenina?',['studente','studentessa','italiano'],1),
order(u4[6].id,'Ordena: «Hablo italiano».',['italiano','Parlo'],['Parlo','italiano']),
fill(u4[10].id,'Completa: Lui è ___.','studente'),
fill(u4[11].id,'Completa: Lei è ___.','studentessa')
]
};
const unit5={
unitNumber:5,id:'it_a1_u5',title:'Unidad 5: Artículos y género gramatical',
desc:'Usa artículos definidos e indefinidos en singular y plural.',
grammar:'Los artículos italianos varían según género, número y sonido inicial del sustantivo.',
trap:{title:'No todos los masculinos usan il',detail:'Lo studente y gli studenti muestran que el artículo depende también del sonido inicial.'},
vocab:u5,lessons:u5Lessons,
exercises:[
mc(u5[0].id,'¿Qué artículo acompaña fratello?',['il','la','le'],0),
mc(u5[1].id,'¿Qué artículo acompaña studente?',['lo','il','la'],0),
mc(u5[2].id,'¿Qué artículo acompaña sorella?',['la','lo','i'],0),
fill(u5[3].id,'Completa: ___ amico è qui.','L’'),
mc(u5[4].id,'¿Cuál es el plural masculino de il?',['i','gli','le'],0),
mc(u5[5].id,'¿Qué artículo aparece en gli studenti?',['i','gli','le'],1),
mc(u5[6].id,'¿Qué artículo acompaña sorelle?',['gli','i','le'],2),
mc(u5[7].id,'¿Qué forma acompaña paese?',['un','una','un’'],0),
mc(u5[8].id,'¿Qué forma acompaña studente?',['un','uno','una'],1),
mc(u5[9].id,'¿Qué forma acompaña lingua?',['uno','un’','una'],2),
mc(u5[10].id,'¿Qué forma acompaña amica?',['un','un’','uno'],1),
tr(u5[11].id,'Traduce «plural».','plurale'),
order(u5[5].id,'Ordena: «Los estudiantes están aquí».',['qui','studenti','Gli','sono'],['Gli','studenti','sono','qui']),
fill(u5[8].id,'Completa: ___ studente parla.','Uno'),
fill(u5[10].id,'Completa: ___ amica è qui.','Un’')
]
};
const unit6={
unitNumber:6,id:'it_a1_u6',title:'Unidad 6: La casa y los objetos cotidianos',
desc:'Nombra habitaciones, muebles y objetos de una vivienda.',
grammar:'Los nombres de habitaciones y objetos llevan artículos que concuerdan en género y número.',
trap:{title:'Camera y stanza no son idénticos',detail:'Stanza es una habitación en general; camera suele referirse al dormitorio.'},
vocab:u6,lessons:u6Lessons,
exercises:[
mc(u6[0].id,'¿Qué significa casa?',['casa / hogar','cocina','habitación'],0),
tr(u6[1].id,'Traduce «apartamento».','appartamento'),
mc(u6[2].id,'¿Qué significa stanza?',['habitación','puerta','cama'],0),
mc(u6[3].id,'¿Qué significa cucina?',['cocina','baño','ventana'],0),
mc(u6[4].id,'¿Qué significa bagno?',['baño','cocina','mesa'],0),
mc(u6[5].id,'¿Qué significa camera?',['dormitorio','llave','apartamento'],0),
mc(u6[6].id,'¿Qué significa tavolo?',['mesa','silla','cama'],0),
mc(u6[7].id,'¿Qué significa sedia?',['silla','mesa','puerta'],0),
mc(u6[8].id,'¿Qué significa letto?',['cama','ventana','baño'],0),
mc(u6[9].id,'¿Qué significa porta?',['puerta','ventana','llave'],0),
mc(u6[10].id,'¿Qué significa finestra?',['ventana','puerta','mesa'],0),
tr(u6[11].id,'Traduce «llave».','chiave'),
order(u6[6].id,'Ordena: «La mesa está en la cocina».',['cucina','Il','tavolo','in','è'],['Il','tavolo','è','in','cucina']),
fill(u6[11].id,'Completa: La ___ è sul tavolo.','chiave'),
tr(u6[0].id,'Traduce «casa».','casa')
]
};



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

ensureItalianA1LessonPractice([unit4, unit5, unit6]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS['it']=root.GUARDI_CURRICULUM_BLOCKS['it']||{};
root.GUARDI_CURRICULUM_BLOCKS['it'].A1=root.GUARDI_CURRICULUM_BLOCKS['it'].A1||{};
root.GUARDI_CURRICULUM_BLOCKS['it'].A1['04-06']={units:[unit4,unit5,unit6]};
})(typeof window!=='undefined'?window:globalThis);
