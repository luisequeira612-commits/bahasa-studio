(function(root){
'use strict';
const v=(id,target,esp,ex)=>({id,target,esp,ex,verification:{status:'not_checked',sources:[]}});
const tr=(w,prompt,answer)=>({vocabId:w.id,type:'translate_es_target',prompt,answer,answerLanguage:'fr',explanation:'Traduce al francés.'});
const mc=(w)=>({vocabId:w.id,type:'mc',prompt:'¿Qué significa '+w.target+'?',[ 'options' ]:[w.esp,'casa','agua'],answer:0,explanation:'Práctica de vocabulario.'});
const fill=(w,prompt,answer=w.target)=>({vocabId:w.id,type:'fill',prompt,answer,acceptedAnswers:[answer],answerLanguage:'fr',explanation:'Completa con el término adecuado.'});
const order=(w,prompt,words,correctOrder)=>({vocabId:w.id,type:'order',prompt,words,correctOrder,explanation:'Ordena las palabras.'});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});
function lessons(u,topics,orders){
 return [
 lesson('Lección 1: '+topics[0][0],topics[0][1],topics[0][2],u.slice(0,3).map(w=>w.id),[],[tr(u[0],'Traduce «'+u[0].esp+'».',u[0].target),mc(u[1]),tr(u[2],'Traduce «'+u[2].esp+'».',u[2].target)]),
 lesson('Lección 2: '+topics[1][0],topics[1][1],topics[1][2],u.slice(3,5).map(w=>w.id),[u[0].id,u[2].id],[tr(u[0],'Repasa «'+u[0].esp+'».',u[0].target),tr(u[2],'Repasa «'+u[2].esp+'».',u[2].target),tr(u[3],'Traduce «'+u[3].esp+'».',u[3].target),fill(u[4],'Completa: '+u[4].ex.replace(u[4].target,'___'))]),
 lesson('Lección 3: '+topics[2][0],topics[2][1],topics[2][2],u.slice(5,8).map(w=>w.id),[u[3].id,u[4].id],[tr(u[3],'Repasa «'+u[3].esp+'».',u[3].target),tr(u[4],'Repasa «'+u[4].esp+'».',u[4].target),tr(u[5],'Traduce «'+u[5].esp+'».',u[5].target),mc(u[6]),tr(u[7],'Traduce «'+u[7].esp+'».',u[7].target)]),
 lesson('Lección 4: '+topics[3][0],topics[3][1],topics[3][2],u.slice(8,10).map(w=>w.id),[u[5].id,u[7].id],[tr(u[5],'Repasa «'+u[5].esp+'».',u[5].target),tr(u[7],'Repasa «'+u[7].esp+'».',u[7].target),tr(u[8],'Traduce «'+u[8].esp+'».',u[8].target),order(u[9],'Ordena: «'+u[9].ex+'»',u[9].ex.replace(/[.!?]/g,'').split(' ').reverse(),u[9].ex.replace(/[.!?]/g,'').split(' '))]),
 lesson('Lección 5: '+topics[4][0],topics[4][1],topics[4][2],u.slice(10,12).map(w=>w.id),[u[8].id,u[9].id],[tr(u[8],'Repasa «'+u[8].esp+'».',u[8].target),tr(u[9],'Repasa «'+u[9].esp+'».',u[9].target),mc(u[10]),fill(u[11],u[11].target==='préférer'?'Completa: Je ___ le cinéma.':u[11].target==='chaud'?'Completa: Après une course, j’ai ___.':'Completa: '+u[11].ex.replace(u[11].target,'___'),u[11].target==='préférer'?'préfère':u[11].target),tr(u[11],'Traduce «'+u[11].esp+'».',u[11].target)])
 ];
}
function unit(n,title,desc,grammar,trap,u,topics,fillIndex,fillPrompt,orders){
 const ls=lessons(u,topics,orders);
 const exercises=[tr(u[0],'Traduce «'+u[0].esp+'».',u[0].target),tr(u[1],'Traduce «'+u[1].esp+'».',u[1].target),mc(u[2]),tr(u[3],'Traduce «'+u[3].esp+'».',u[3].target),fill(u[fillIndex],fillPrompt),tr(u[5],'Traduce «'+u[5].esp+'».',u[5].target),mc(u[6]),tr(u[7],'Traduce «'+u[7].esp+'».',u[7].target),tr(u[8],'Traduce «'+u[8].esp+'».',u[8].target),tr(u[9],'Traduce «'+u[9].esp+'».',u[9].target),order(u[10],orders[0].prompt,orders[0].words,orders[0].correctOrder),tr(u[11],'Traduce «'+u[11].esp+'».',u[11].target),order(u[3],orders[1].prompt,orders[1].words,orders[1].correctOrder),order(u[5],orders[2].prompt,orders[2].words,orders[2].correctOrder),order(u[7],orders[3].prompt,orders[3].words,orders[3].correctOrder)];
 return {unitNumber:n,id:'fr_a1_u'+n,title,desc,grammar,trap,vocab:u,lessons:ls,exercises};
}
const u16=[
v('fr_a1_u16_v01','corps','cuerpo','Le corps humain.'),v('fr_a1_u16_v02','tête','cabeza','J’ai mal à la tête.'),v('fr_a1_u16_v03','main','mano','La main est propre.'),v('fr_a1_u16_v04','bras','brazo','Il lève le bras.'),v('fr_a1_u16_v05','jambe','pierna','Ma jambe est fatiguée.'),v('fr_a1_u16_v06','pied','pie','Mon pied est froid.'),v('fr_a1_u16_v07','yeux','ojos','J’ai les yeux bleus.'),v('fr_a1_u16_v08','bouche','boca','La bouche est fermée.'),v('fr_a1_u16_v09','mal','dolor / mal','J’ai mal.'),v('fr_a1_u16_v10','fatigué','cansado','Je suis fatigué.'),v('fr_a1_u16_v11','froid','frío','J’ai froid.'),v('fr_a1_u16_v12','chaud','caliente / calor','J’ai chaud.')
];
const u17=[
v('fr_a1_u17_v01','loisir','pasatiempo / ocio','La lecture est un loisir.'),v('fr_a1_u17_v02','musique','música','J’aime la musique.'),v('fr_a1_u17_v03','sport','deporte','Le sport est bon.'),v('fr_a1_u17_v04','danser','bailar','J’aime danser.'),v('fr_a1_u17_v05','chanter','cantar','Elle aime chanter.'),v('fr_a1_u17_v06','lire','leer','Je veux lire.'),v('fr_a1_u17_v07','dessiner','dibujar','Je sais dessiner.'),v('fr_a1_u17_v08','jouer','jugar / tocar','Je vais jouer.'),v('fr_a1_u17_v09','cinéma','cine','Nous allons au cinéma.'),v('fr_a1_u17_v10','film','película','Le film est intéressant.'),v('fr_a1_u17_v11','week-end','fin de semana','Bon week-end !'),v('fr_a1_u17_v12','préférer','preferir','Je préfère la musique.')
];
const u18=[
v('fr_a1_u18_v01','voyage','viaje','Le voyage est long.'),v('fr_a1_u18_v02','train','tren','Le train arrive.'),v('fr_a1_u18_v03','bus','autobús','Je prends le bus.'),v('fr_a1_u18_v04','gare','estación de tren','La gare est grande.'),v('fr_a1_u18_v05','billet','billete / boleto','J’ai un billet.'),v('fr_a1_u18_v06','voiture','coche / automóvil','La voiture est rouge.'),v('fr_a1_u18_v07','vélo','bicicleta','Je fais du vélo.'),v('fr_a1_u18_v08','route','carretera / ruta','La route est longue.'),v('fr_a1_u18_v09','partir','salir / partir','Nous allons partir.'),v('fr_a1_u18_v10','arriver','llegar','Le train va arriver.'),v('fr_a1_u18_v11','prendre','tomar','Je vais prendre le train.'),v('fr_a1_u18_v12','loin','lejos','La gare est loin.')
];
const t16=[['Partes del cuerpo','Nombra cuerpo, cabeza y mano.','Corps es masculino; tête y main son femeninos.'],['Brazos y piernas','Identifica bras y jambe.','Bras tiene la misma forma en singular y plural; jambe es femenino.'],['Pies, ojos y boca','Reconoce pied, yeux y bouche.','Yeux es el plural irregular de œil; bouche es femenino.'],['Expresar dolor','Usa mal para expresar dolor.','La expresión avoir mal permite hablar de dolor; la parte del cuerpo suele ir con à.'],['Sensaciones físicas','Distingue fatigué, froid y chaud.','Avoir froid y avoir chaud expresan sensaciones; être fatigué describe cansancio.']];
const t17=[['Tiempo libre','Reconoce loisir, musique y sport.','Loisir y sport son masculinos; musique es femenino.'],['Bailar y cantar','Usa danser y chanter para hablar de actividades.','Después de aimer se puede usar un infinitivo.'],['Leer y dibujar','Nombra lire y dessiner.','Lire y dessiner son infinitivos; se usan después de vouloir o savoir.'],['El cine y las películas','Reconoce cinéma y film para hablar de películas.','Cinéma y film son sustantivos masculinos.'],['Preferencias y fin de semana','Usa week-end y préférer.','Préférer expresa preferencia y cambia la e por è en algunas formas conjugadas.']];
const t18=[['Los viajes','Reconoce voyage, train y bus.','Voyage y train son masculinos; bus también es masculino.'],['La estación y el billete','Nombra gare y billet.','Gare es femenino y billet es masculino.'],['Coche y bicicleta','Distingue voiture y vélo.','Voiture es femenino; vélo es masculino.'],['Salir y llegar','Usa partir y arriver para hablar de desplazamientos.','Partir es irregular y pertenece al tercer grupo; arriver es regular y pertenece al primero.'],['Tomar transporte y expresar distancia','Usa prendre y loin.','Prendre es irregular y pertenece al tercer grupo; loin indica distancia.']];
const u16x=unit(16,'Unidad 16: El cuerpo y las sensaciones','Nombra partes básicas del cuerpo y expresa dolor, cansancio, frío y calor.','Corps, tête, main, bras, jambe, pied, yeux y bouche nombran partes del cuerpo; avoir mal, avoir froid y avoir chaud expresan sensaciones.',{title:'Avoir froid y être froid no significan lo mismo',detail:'Avoir froid expresa que una persona siente frío; être froid describe que algo está frío.'},u16,t16,10,'Completa: Après une promenade dans la neige, j’ai ___.',[
{prompt:'Ordena: «Tengo frío».',words:["froid","J’ai"],correctOrder:["J’ai","froid"]},
{prompt:'Ordena: «El brazo se levanta».',words:["bras","le","lève","Il"],correctOrder:["Il","lève","le","bras"]},
{prompt:'Ordena: «Mi pie está frío».',words:["froid","est","pied","Mon"],correctOrder:["Mon","pied","est","froid"]},
{prompt:'Ordena: «La boca está cerrada».',words:["fermée","est","bouche","La"],correctOrder:["La","bouche","est","fermée"]}
]);
const u17x=unit(17,'Unidad 17: Las aficiones y el tiempo libre','Habla de aficiones, actividades y preferencias sencillas para el tiempo libre.','Loisir, musique y sport nombran aficiones; danser, chanter, lire, dessiner y jouer expresan actividades.',{title:'Jouer cambia de sentido según el complemento',detail:'Jouer à se usa con juegos y deportes; jouer de se usa con instrumentos musicales.'},u17,t17,5,'Completa: Je veux ___.',[
{prompt:'Ordena: «Buen fin de semana».',words:['week-end','Bon'],correctOrder:['Bon','week-end']},
{prompt:'Ordena: «Me gusta bailar».',words:['danser','aime','J’'],correctOrder:['J’','aime','danser']},
{prompt:'Ordena: «Quiero leer».',words:['lire','veux','Je'],correctOrder:['Je','veux','lire']},
{prompt:'Ordena: «Voy a jugar».',words:['jouer','vais','Je'],correctOrder:['Je','vais','jouer']}
]);
const u18x=unit(18,'Unidad 18: Los viajes y el transporte','Nombra medios de transporte y lugares de viaje y expresa movimientos básicos.','Train, bus, voiture y vélo son medios de transporte; gare y billet se relacionan con viajar; partir, arriver y prendre son verbos.',{title:'Gare y station no siempre son intercambiables',detail:'Gare se usa especialmente para estaciones de tren; station aparece en otros contextos como metro o autobús.'},u18,t18,1,'Completa: Je prends le ___.',[
{prompt:'Ordena: «Voy a tomar el tren».',words:['train','le','prendre','vais','Je'],correctOrder:['Je','vais','prendre','le','train']},
{prompt:'Ordena: «La estación es grande».',words:['grande','est','gare','La'],correctOrder:['La','gare','est','grande']},
{prompt:'Ordena: «El coche es rojo».',words:['rouge','est','voiture','La'],correctOrder:['La','voiture','est','rouge']},
{prompt:'Ordena: «La carretera es larga».',words:['longue','est','route','La'],correctOrder:['La','route','est','longue']}
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};root.GUARDI_CURRICULUM_BLOCKS.fr=root.GUARDI_CURRICULUM_BLOCKS.fr||{};root.GUARDI_CURRICULUM_BLOCKS.fr.A1=root.GUARDI_CURRICULUM_BLOCKS.fr.A1||{};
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

completeFrenchA1LessonExercises([u16x,u17x,u18x]);
root.GUARDI_CURRICULUM_BLOCKS.fr.A1['16-18']={units:[u16x,u17x,u18x]};
})(typeof window!=='undefined'?window:globalThis);
