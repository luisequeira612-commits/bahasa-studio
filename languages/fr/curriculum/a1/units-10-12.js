(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const mc=(vocabId,prompt,options,answer)=>({vocabId,type:'mc',prompt,options,answer,explanation:'Práctica estructural; pendiente de cotejo lingüístico.'});
const order=(vocabId,prompt,words,correctOrder)=>({vocabId,type:'order',prompt,words,correctOrder,explanation:'Construye la frase con los tokens disponibles.'});
const tr=(vocabId,prompt,answer)=>({vocabId,type:'translate_es_target',prompt,answer,answerLanguage:'fr',explanation:'Traduce al francés.'});
const fill=(vocabId,prompt,answer)=>({vocabId,type:'fill',prompt,answer,acceptedAnswers:[answer],answerLanguage:'fr',explanation:'Completa la frase con la forma francesa adecuada.'});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});
const makeLessons=(u,d,orderWords)=>[
 lesson('Lección 1: '+d[0][0],d[0][1],d[0][2],[u[0].id,u[1].id,u[2].id],[],[
  tr(u[0].id,'Traduce «'+u[0].esp+'».',u[0].target),
  mc(u[1].id,'¿Qué significa '+u[1].target+'?',[u[1].esp,u[0].esp,'agua'],0),
  tr(u[2].id,'Traduce «'+u[2].esp+'».',u[2].target)
 ]),
 lesson('Lección 2: '+d[1][0],d[1][1],d[1][2],[u[3].id,u[4].id],[u[0].id,u[2].id],[
  tr(u[0].id,'Repasa «'+u[0].esp+'».',u[0].target),
  tr(u[2].id,'Repasa «'+u[2].esp+'».',u[2].target),
  tr(u[3].id,'Traduce «'+u[3].esp+'».',u[3].target),
  fill(u[4].id,'Completa: '+u[4].ex.replace(u[4].target,'___'),u[4].target)
 ]),
 lesson('Lección 3: '+d[2][0],d[2][1],d[2][2],[u[5].id,u[6].id,u[7].id],[u[3].id,u[4].id],[
  tr(u[3].id,'Repasa «'+u[3].esp+'».',u[3].target),
  tr(u[4].id,'Repasa «'+u[4].esp+'».',u[4].target),
  tr(u[5].id,'Traduce «'+u[5].esp+'».',u[5].target),
  mc(u[6].id,'¿Qué significa '+u[6].target+'?',[u[6].esp,'casa','agua'],0),
  tr(u[7].id,'Traduce «'+u[7].esp+'».',u[7].target)
 ]),
 lesson('Lección 4: '+d[3][0],d[3][1],d[3][2],[u[8].id,u[9].id],[u[5].id,u[7].id],[
  tr(u[5].id,'Repasa «'+u[5].esp+'».',u[5].target),
  tr(u[7].id,'Repasa «'+u[7].esp+'».',u[7].target),
  tr(u[8].id,'Traduce «'+u[8].esp+'».',u[8].target),
  order(u[9].id,orderWords.prompt,orderWords.words,orderWords.correctOrder)
 ]),
 lesson('Lección 5: '+d[4][0],d[4][1],d[4][2],[u[10].id,u[11].id],[u[8].id,u[9].id],[
  tr(u[8].id,'Repasa «'+u[8].esp+'».',u[8].target),
  tr(u[9].id,'Repasa «'+u[9].esp+'».',u[9].target),
  mc(u[10].id,'¿Qué significa '+u[10].target+'?',[u[10].esp,'mañana','noche'],0),
  fill(u[11].id,'Completa: '+u[11].ex.replace(u[11].target,'___'),u[11].target),
  tr(u[11].id,'Traduce «'+u[11].esp+'».',u[11].target)
 ])
];
const u10=[
v('fr_a1_u10_v01','famille','familia','Ma famille habite ici.','Mi familia vive aquí.'),
v('fr_a1_u10_v02','mère','madre','Ma mère est gentille.','Mi madre es amable.'),
v('fr_a1_u10_v03','père','padre','Mon père travaille.','Mi padre trabaja.'),
v('fr_a1_u10_v04','sœur','hermana','Ma sœur habite ici.','Mi hermana vive aquí.'),
v('fr_a1_u10_v05','frère','hermano','Mon frère est étudiant.','Mi hermano es estudiante.'),
v('fr_a1_u10_v06','parents','padres','Mes parents sont à la maison.','Mis padres están en casa.'),
v('fr_a1_u10_v07','fils','hijo','Mon fils est petit.','Mi hijo es pequeño.'),
v('fr_a1_u10_v08','fille','hija / niña','Ma fille aime la musique.','A mi hija le gusta la música.'),
v('fr_a1_u10_v09','enfant','niño / niña, hijo / hija','L’enfant joue ici.','El niño juega aquí.'),
v('fr_a1_u10_v10','ami','amigo','Mon ami arrive demain.','Mi amigo llega mañana.'),
v('fr_a1_u10_v11','mari','esposo','Son mari est gentil.','Su esposo es amable.'),
v('fr_a1_u10_v12','femme','esposa / mujer','Sa femme est médecin.','Su esposa es médica.')
];
const u11=[
v('fr_a1_u11_v01','tête','cabeza','J’ai mal à la tête.','Me duele la cabeza.'),
v('fr_a1_u11_v02','main','mano','Ma main est froide.','Mi mano está fría.'),
v('fr_a1_u11_v03','bras','brazo','Mon bras est ici.','Mi brazo está aquí.'),
v('fr_a1_u11_v04','jambe','pierna','Ma jambe est fatiguée.','Mi pierna está cansada.'),
v('fr_a1_u11_v05','pied','pie','Mon pied me fait mal.','Me duele el pie.'),
v('fr_a1_u11_v06','yeux','ojos','J’ai les yeux bleus.','Tengo los ojos azules.'),
v('fr_a1_u11_v07','bouche','boca','Ouvre la bouche.','Abre la boca.'),
v('fr_a1_u11_v08','nez','nariz','Mon nez est rouge.','Mi nariz está roja.'),
v('fr_a1_u11_v09','dos','espalda','J’ai mal au dos.','Me duele la espalda.'),
v('fr_a1_u11_v10','malade','enfermo / enferma','Je suis malade.','Estoy enfermo.'),
v('fr_a1_u11_v11','fatigué','cansado, masculino singular','Je suis fatigué.','Estoy cansado.'),
v('fr_a1_u11_v12','douleur','dolor','J’ai une douleur au bras.','Tengo un dolor en el brazo.')
];
const u12=[
v('fr_a1_u12_v01','musique','música','J’écoute de la musique.','Escucho música.'),
v('fr_a1_u12_v02','sport','deporte','J’aime le sport.','Me gusta el deporte.'),
v('fr_a1_u12_v03','film','película','Je regarde un film.','Veo una película.'),
v('fr_a1_u12_v04','danse','baile / danza','La danse est amusante.','El baile es divertido.'),
v('fr_a1_u12_v05','jouer','jugar / tocar un instrumento','J’aime jouer au football.','Me gusta jugar al fútbol.'),
v('fr_a1_u12_v06','écouter','escuchar','J’aime écouter la musique.','Me gusta escuchar música.'),
v('fr_a1_u12_v07','regarder','mirar / ver','Je veux regarder un film.','Quiero ver una película.'),
v('fr_a1_u12_v08','chanter','cantar','J’aime chanter.','Me gusta cantar.'),
v('fr_a1_u12_v09','dessiner','dibujar','Je veux dessiner.','Quiero dibujar.'),
v('fr_a1_u12_v10','nager','nadar','Je sais nager.','Sé nadar.'),
v('fr_a1_u12_v11','courir','correr','J’aime courir.','Me gusta correr.'),
v('fr_a1_u12_v12','guitare','guitarra','Je joue de la guitare.','Toco la guitarra.')
];
const l10=makeLessons(u10,[
['La familia','Reconoce famille, mère y père al hablar de la familia.','Famille nombra al grupo familiar; mère y père identifican a la madre y al padre.'],
['Hermanas y hermanos','Nombra sœur y frère y reconoce parents.','Sœur es hermana, frère es hermano y parents se refiere a los padres.'],
['Hijos e hijas','Distingue fils, fille y enfant en frases cotidianas.','Fils significa hijo; fille puede significar hija o niña; enfant es un término general.'],
['Amistades','Usa ami para hablar de una amistad.','Ami significa amigo; su forma femenina es amie.'],
['Parejas y familia','Reconoce mari y femme en contextos familiares.','Mari significa esposo; femme puede significar mujer o esposa según el contexto.']
],{prompt:'Ordena: «Mi amigo llega mañana».',words:['demain','arrive','ami','Mon'],correctOrder:['Mon','ami','arrive','demain']});
const l11=makeLessons(u11,[
['La cabeza y las manos','Reconoce tête, main y bras para nombrar partes del cuerpo.','Tête es femenino, main es femenino y bras es masculino; se usan con artículos.'],
['Piernas y pies','Distingue jambe y pied en descripciones sencillas.','Jambe es femenino y pied es masculino; las frases pueden localizar molestias.'],
['Los ojos y la boca','Nombra yeux, bouche y nez.','Yeux es el plural irregular de œil; bouche y nez nombran otras partes de la cara.'],
['La espalda y el malestar','Reconoce dos para hablar de la espalda y malade para describir cómo se siente alguien.','Dos es masculino; malade puede concordar en género y número con la persona.'],
['Cansancio y dolor','Usa fatigué y douleur en expresiones muy básicas.','Fatigué es la forma masculina singular; douleur es un sustantivo femenino.']
],{prompt:'Ordena: «Estoy enfermo».',words:['malade','suis','Je'],correctOrder:['Je','suis','malade']});
const l12=makeLessons(u12,[
['Música y deporte','Reconoce musique y sport al hablar de actividades favoritas.','Musique es femenino y sport es masculino; aimer permite expresar gustos.'],
['Películas y baile','Nombra film y danse en actividades de ocio.','Film es masculino y danse es femenino; regarder y aimer aparecen en frases sencillas.'],
['Jugar y escuchar','Usa jouer y écouter para hablar de actividades.','Jouer puede ir seguido de à para deportes y écouter se usa directamente con lo que se escucha.'],
['Ver y cantar','Reconoce regarder y chanter en el tiempo libre.','Regarder y chanter son infinitivos regulares en -er.'],
['Otras actividades','Nombra dessiner, nager, courir y guitare en actividades y música.','Dessiner y nager son infinitivos en -er; courir es irregular; jouer de la guitare expresa tocar guitarra.']
],{prompt:'Ordena: «Sé nadar».',words:['nager','sais','Je'],correctOrder:['Je','sais','nager']});
const makeUnit=(n,id,title,desc,grammar,trap,words,lessons,fillIndex,fillPrompt,fillAnswer,orders)=>({
unitNumber:n,id,title,desc,grammar,trap,vocab:words,lessons,
exercises:[
tr(words[0].id,'Traduce «'+words[0].esp+'».',words[0].target),
tr(words[1].id,'Traduce «'+words[1].esp+'».',words[1].target),
mc(words[2].id,'¿Qué significa '+words[2].target+'?',[words[2].esp,words[0].esp,'agua'],0),
tr(words[3].id,'Traduce «'+words[3].esp+'».',words[3].target),
fill(words[fillIndex].id,fillPrompt,fillAnswer),
tr(words[5].id,'Traduce «'+words[5].esp+'».',words[5].target),
mc(words[6].id,'¿Qué significa '+words[6].target+'?',[words[6].esp,'casa','noche'],0),
tr(words[7].id,'Traduce «'+words[7].esp+'».',words[7].target),
tr(words[8].id,'Traduce «'+words[8].esp+'».',words[8].target),
tr(words[9].id,'Traduce «'+words[9].esp+'».',words[9].target),
order(words[10].id,orders[0].prompt,orders[0].words,orders[0].correctOrder),
tr(words[11].id,'Traduce «'+words[11].esp+'».',words[11].target),
order(words[3].id,orders[1].prompt,orders[1].words,orders[1].correctOrder),
order(words[5].id,orders[2].prompt,orders[2].words,orders[2].correctOrder),
order(words[7].id,orders[3].prompt,orders[3].words,orders[3].correctOrder)
]});
const unit10=makeUnit(10,'fr_a1_u10','Unidad 10: La familia y las personas','Nombra a familiares, hijos, amistades y personas cercanas.','Famille, mère, père, sœur, frère y parents nombran relaciones familiares; ami, mari y femme describen otras relaciones personales.',{title:'Fille y femme tienen significados distintos',detail:'Fille puede significar hija o niña; femme puede significar mujer o esposa según el contexto.'},u10,l10,1,'Completa: C’est ma ___.','mère',[
{prompt:'Ordena: «Su esposo es amable».',words:['gentil','est','mari','Son'],correctOrder:['Son','mari','est','gentil']},
{prompt:'Ordena: «Mi hermana vive aquí».',words:['ici','habite','sœur','Ma'],correctOrder:['Ma','sœur','habite','ici']},
{prompt:'Ordena: «Mis padres están en casa».',words:['maison','la','à','sont','parents','Mes'],correctOrder:['Mes','parents','sont','à','la','maison']},
{prompt:'Ordena: «A mi hija le gusta la música».',words:['musique','la','aime','fille','Ma'],correctOrder:['Ma','fille','aime','la','musique']}
]);
const unit11=makeUnit(11,'fr_a1_u11','Unidad 11: El cuerpo y cómo nos sentimos','Nombra partes del cuerpo y expresa sensaciones sencillas de malestar y cansancio.','Tête, main, bras, jambe, pied, yeux, bouche, nez y dos nombran partes del cuerpo; malade, fatigué y douleur expresan estados o sensaciones.',{title:'Malade y fatigué no funcionan igual',detail:'Malade es una forma que no cambia entre masculino y femenino singular; fatigué sí cambia: fatiguée en femenino.'},u11,l11,0,'Completa: J’ai mal à la ___.','tête',[
{prompt:'Ordena: «Estoy cansado».',words:['fatigué','suis','Je'],correctOrder:['Je','suis','fatigué']},
{prompt:'Ordena: «Mi pierna está cansada».',words:['fatiguée','est','jambe','Ma'],correctOrder:['Ma','jambe','est','fatiguée']},
{prompt:'Ordena: «Tengo los ojos azules».',words:['bleus','yeux','les','ai','J’'],correctOrder:['J’','ai','les','yeux','bleus']},
{prompt:'Ordena: «Mi nariz está roja».',words:['rouge','est','nez','Mon'],correctOrder:['Mon','nez','est','rouge']}
]);
const unit12=makeUnit(12,'fr_a1_u12','Unidad 12: Aficiones y tiempo libre','Habla de música, deporte, películas y actividades de ocio.','Aimer expresa gustos; jouer, écouter, regarder, chanter, dessiner, nager y courir describen actividades; jouer de la guitare expresa tocar un instrumento.',{title:'Jouer cambia según la actividad',detail:'Jouer à se usa con muchos deportes o juegos; jouer de se usa con instrumentos musicales.'},u12,l12,2,'Completa: Je regarde un ___.','film',[
{prompt:'Ordena: «Me gusta correr».',words:['courir','aime','J’'],correctOrder:['J’','aime','courir']},
{prompt:'Ordena: «El baile es divertido».',words:['amusante','est','danse','La'],correctOrder:['La','danse','est','amusante']},
{prompt:'Ordena: «Me gusta escuchar música».',words:['musique','la','écouter','aime','J’'],correctOrder:['J’','aime','écouter','la','musique']},
{prompt:'Ordena: «Me gusta cantar».',words:['chanter','aime','J’'],correctOrder:['J’','aime','chanter']}
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.fr=root.GUARDI_CURRICULUM_BLOCKS.fr||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.A1=root.GUARDI_CURRICULUM_BLOCKS.fr.A1||{};

function completeFrenchA1LessonExercises(units) {
  for (const unit of units) {
    const byId = new Map(unit.vocab.map(word => [word.id, word]));
    for (const lesson of unit.lessons || []) {
      const exercises = Array.isArray(lesson.exercises) ? lesson.exercises : [];
      const prompts = new Set(exercises.map(exercise => exercise.prompt));
      const lessonWords = (lesson.vocabIds || []).map(id => byId.get(id)).filter(Boolean);
      const words = lessonWords.length ? lessonWords : unit.vocab.slice(0, 3);
      const add = exercise => {
        if (exercises.length < 12 && !prompts.has(exercise.prompt)) {
          exercises.push(exercise);
          prompts.add(exercise.prompt);
        }
      };
      for (let variant = 0; variant < 4 && exercises.length < 12; variant++) {
        for (const word of words) {
          if (exercises.length >= 12) break;
          const distractors = unit.vocab.filter(item => item.id !== word.id && item.esp !== word.esp);
          const options = [word.esp, distractors[0]?.esp || 'otra expresión', distractors[1]?.esp || 'otra palabra'];
          const sentence = word.ex || word.target;
          const sentenceEs = word.exEsp || word.esp;
          const tokens = sentence.replace(/[.!?¿¡]/g, '').trim().split(/\s+/).filter(Boolean);
          const mcPrompts = [
            '¿Qué significa «' + word.target + '»?',
            'Selecciona el significado de «' + word.target + '».',
            'En este vocabulario, «' + word.target + '» significa…',
            'Identifica la traducción de «' + word.target + '».'
          ];
          const translatePrompts = [
            'Traduce «' + word.esp + '» al francés.',
            'Escribe en francés: «' + word.esp + '».',
            'Pasa al francés la expresión «' + word.esp + '».',
            '¿Cómo se dice «' + word.esp + '» en francés?'
          ];
          const fillPrompts = [
            'Completa: «' + word.esp + '» en francés es ___.',
            'Escribe el equivalente francés de «' + word.esp + '»: ___',
            'Completa el vocabulario: «' + word.esp + '» → ___',
            'La palabra francesa para «' + word.esp + '» es ___.'
          ];
          const orderPrompts = [
            'Ordena las palabras del ejemplo de «' + word.target + '»: «' + sentenceEs + '».',
            'Reconstruye la frase francesa para «' + sentenceEs + '».',
            'Ordena la frase que expresa «' + sentenceEs + '».',
            'Pon en orden el ejemplo: «' + sentenceEs + '».'
          ];
          add({vocabId:word.id,type:'mc',prompt:mcPrompts[variant],options,answer:0,explanation:'Comprueba el significado del vocabulario de esta lección.'});
          add({vocabId:word.id,type:'translate_es_target',prompt:translatePrompts[variant],answer:word.target,answerLanguage:'fr',explanation:'Recupera la palabra francesa a partir de su significado.'});
          add({vocabId:word.id,type:'fill',prompt:fillPrompts[variant],answer:word.target,acceptedAnswers:[word.target],answerLanguage:'fr',explanation:'Completa con el término francés estudiado.'});
          add({vocabId:word.id,type:'order',prompt:orderPrompts[variant],words:tokens.slice().reverse(),correctOrder:tokens,explanation:'Reconstruye el ejemplo francés de la lección.'});
        }
      }
      lesson.exercises = exercises;
    }
  }
}

completeFrenchA1LessonExercises([unit10,unit11,unit12]);
root.GUARDI_CURRICULUM_BLOCKS.fr.A1['10-12']={units:[unit10,unit11,unit12]};
})(typeof window!=='undefined'?window:globalThis);
