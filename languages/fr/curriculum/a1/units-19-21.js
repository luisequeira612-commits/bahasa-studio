(function(root){
'use strict';
const v=(id,target,esp,ex)=>({id,target,esp,ex,verification:{status:'not_checked',sources:[]}});
const tr=(w,prompt,answer)=>({vocabId:w.id,type:'translate_es_target',prompt,answer,answerLanguage:'fr',explanation:'Traduce al francés.'});
const mc=(w)=>({vocabId:w.id,type:'mc',prompt:'¿Qué significa '+w.target+'?',options:[w.esp,'casa','agua'],answer:0,explanation:'Práctica de vocabulario.'});
const fill=(w,prompt)=>({vocabId:w.id,type:'fill',prompt,answer:w.target,acceptedAnswers:[w.target],answerLanguage:'fr',explanation:'Completa con el término adecuado.'});
const order=(w,prompt,sentence)=>{const correctOrder=sentence.replace(/[.!?,;:]/g,'').split(' ');return {vocabId:w.id,type:'order',prompt,words:[...correctOrder].reverse(),correctOrder,explanation:'Ordena las palabras.'};};
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});
function buildLessons(u,t,fillPrompt){
 return [
 lesson('Lección 1: '+t[0][0],t[0][1],t[0][2],u.slice(0,3).map(w=>w.id),[],[tr(u[0],'Traduce «'+u[0].esp+'».',u[0].target),mc(u[1]),tr(u[2],'Traduce «'+u[2].esp+'».',u[2].target)]),
 lesson('Lección 2: '+t[1][0],t[1][1],t[1][2],u.slice(3,5).map(w=>w.id),[u[0].id,u[2].id],[tr(u[0],'Repasa «'+u[0].esp+'».',u[0].target),tr(u[2],'Repasa «'+u[2].esp+'».',u[2].target),tr(u[3],'Traduce «'+u[3].esp+'».',u[3].target),fill(u[4],'Completa: '+u[4].ex.replace(u[4].target,'___'))]),
 lesson('Lección 3: '+t[2][0],t[2][1],t[2][2],u.slice(5,8).map(w=>w.id),[u[3].id,u[4].id],[tr(u[3],'Repasa «'+u[3].esp+'».',u[3].target),tr(u[4],'Repasa «'+u[4].esp+'».',u[4].target),tr(u[5],'Traduce «'+u[5].esp+'».',u[5].target),mc(u[6]),tr(u[7],'Traduce «'+u[7].esp+'».',u[7].target)]),
 lesson('Lección 4: '+t[3][0],t[3][1],t[3][2],u.slice(8,10).map(w=>w.id),[u[5].id,u[7].id],[tr(u[5],'Repasa «'+u[5].esp+'».',u[5].target),tr(u[7],'Repasa «'+u[7].esp+'».',u[7].target),tr(u[8],'Traduce «'+u[8].esp+'».',u[8].target),order(u[9],'Ordena: «'+u[9].ex+'»',u[9].ex)]),
 lesson('Lección 5: '+t[4][0],t[4][1],t[4][2],u.slice(10,12).map(w=>w.id),[u[8].id,u[9].id],[tr(u[8],'Repasa «'+u[8].esp+'».',u[8].target),tr(u[9],'Repasa «'+u[9].esp+'».',u[9].target),mc(u[10]),fill(u[11],fillPrompt),tr(u[11],'Traduce «'+u[11].esp+'».',u[11].target)])
 ];
}
function buildUnit(n,title,desc,grammar,trap,u,t,fillPrompt,orderPrompts){
 const lessons=buildLessons(u,t,fillPrompt);
 const exercises=[tr(u[0],'Traduce «'+u[0].esp+'».',u[0].target),tr(u[1],'Traduce «'+u[1].esp+'».',u[1].target),mc(u[2]),tr(u[3],'Traduce «'+u[3].esp+'».',u[3].target),fill(u[4],'Completa: '+u[4].ex.replace(u[4].target,'___')),tr(u[5],'Traduce «'+u[5].esp+'».',u[5].target),mc(u[6]),tr(u[7],'Traduce «'+u[7].esp+'».',u[7].target),tr(u[8],'Traduce «'+u[8].esp+'».',u[8].target),tr(u[9],'Traduce «'+u[9].esp+'».',u[9].target),order(u[10],orderPrompts[0].prompt,orderPrompts[0].sentence),tr(u[11],'Traduce «'+u[11].esp+'».',u[11].target),order(u[3],orderPrompts[1].prompt,orderPrompts[1].sentence),order(u[5],orderPrompts[2].prompt,orderPrompts[2].sentence),order(u[7],orderPrompts[3].prompt,orderPrompts[3].sentence)];
 return {unitNumber:n,id:'fr_a1_u'+n,title,desc,grammar,trap,vocab:u,lessons,exercises};
}
const u19=[
v('fr_a1_u19_v01','matin','mañana (parte del día)','Le matin, je lis.'),v('fr_a1_u19_v02','se réveiller','despertarse','Je me réveille à sept heures.'),v('fr_a1_u19_v03','se lever','levantarse','Je me lève tôt.'),v('fr_a1_u19_v04','se laver','lavarse','Je me lave le visage.'),v('fr_a1_u19_v05','s’habiller','vestirse','Elle va s’habiller avant de sortir.'),v('fr_a1_u19_v06','petit déjeuner','desayuno','Je prends le petit déjeuner.'),v('fr_a1_u19_v07','déjeuner','almorzar','Nous déjeunons à midi.'),v('fr_a1_u19_v08','dîner','cenar','Je dîne à huit heures.'),v('fr_a1_u19_v09','commencer','comenzar','Le cours commence à neuf heures.'),v('fr_a1_u19_v10','finir','terminar','Je finis à cinq heures.'),v('fr_a1_u19_v11','rentrer','regresar a casa','Je rentre à la maison.'),v('fr_a1_u19_v12','dormir','dormir','Je vais dormir à vingt-deux heures.')
];
const t19=[
['La mañana','Reconoce matin y habla de cuándo empieza el día.','Matin es masculino; le matin indica una parte del día.'],
['Aseo y vestido','Usa se laver y s’habiller para hablar de la higiene y la ropa.','Se laver y s’habiller son verbos pronominales y llevan un pronombre reflexivo.'],
['Las comidas del día','Nombra petit déjeuner, déjeuner y dîner.','Petit déjeuner nombra la primera comida; déjeuner y dîner pueden funcionar como verbos.'],
['Empezar y terminar','Expresa cuándo comienza y termina una actividad.','Commencer y finir son verbos regulares del primer y segundo grupo, respectivamente.'],
['Regresar y dormir','Habla del regreso a casa y de la hora de dormir.','Rentrer y dormir son infinitivos; dormir es irregular en presente.']
];
const u19x=buildUnit(19,'Unidad 19: La rutina diaria','Describe una rutina sencilla desde la mañana hasta la noche.','Los verbos pronominales describen acciones que una persona realiza sobre sí misma; las comidas y los verbos de actividad permiten ordenar el día.',{title:'Los verbos pronominales necesitan pronombre',detail:'Se réveiller, se lever, se laver y s’habiller cambian con la persona: je me réveille, tu te réveilles.'},u19,t19,'Completa: Je vais ___ à vingt-deux heures.',[
{prompt:'Ordena: «Voy a regresar a casa».',sentence:'Je vais rentrer.'},
{prompt:'Ordena: «Me lavo la cara».',sentence:'Je me lave le visage.'},
{prompt:'Ordena: «Tomo el desayuno».',sentence:'Je prends le petit déjeuner.'},
{prompt:'Ordena: «Ceno a las ocho».',sentence:'Je dîne à huit heures.'}
]);
const u20=[
v('fr_a1_u20_v01','météo','pronóstico del tiempo','La météo est bonne.'),v('fr_a1_u20_v02','temps','tiempo (meteorológico)','Quel temps fait-il ?'),v('fr_a1_u20_v03','soleil','sol','Le soleil brille.'),v('fr_a1_u20_v04','pluie','lluvia','La pluie tombe.'),v('fr_a1_u20_v05','neige','nieve','La neige est blanche.'),v('fr_a1_u20_v06','vent','viento','Le vent souffle.'),v('fr_a1_u20_v07','nuage','nube','Un nuage arrive.'),v('fr_a1_u20_v08','printemps','primavera','Au printemps, il fait doux.'),v('fr_a1_u20_v09','été','verano','En été, les jours sont longs.'),v('fr_a1_u20_v10','automne','otoño','En automne, les feuilles tombent.'),v('fr_a1_u20_v11','hiver','invierno','En hiver, il neige.'),v('fr_a1_u20_v12','saison','estación (del año)','L’été est une saison.')
];
const t20=[
['El tiempo','Reconoce météo, temps y soleil.','Météo y saison son femeninos; temps y soleil son masculinos.'],
['Lluvia y nieve','Nombra dos formas de precipitación.','Pluie y neige son femeninos; se dice de la pluie y de la neige.'],
['Viento, nubes y primavera','Nombra vent, nuage y printemps.','Vent, nuage y printemps son masculinos; se dice au printemps.'],
['Verano y otoño','Nombra été y automne y habla del clima.','Été y automne son masculinos; se dice en été y en automne.'],
['Invierno y estaciones','Reconoce hiver y saison.','Hiver es masculino y saison es femenino; se dice en hiver.']
];
const u20x=buildUnit(20,'Unidad 20: El tiempo y las estaciones','Describe el tiempo atmosférico y nombra las cuatro estaciones.','Météo, temps, soleil, pluie, neige, vent y nuage permiten describir el cielo; printemps, été, automne e hiver nombran las estaciones.',{title:'Temps tiene varios usos',detail:'Le temps puede significar el tiempo meteorológico o el tiempo que pasa; la expresión quel temps fait-il pregunta por el clima.'},u20,t20,'Completa: L’été est une ___.',[
{prompt:'Ordena: «En invierno, nieva».',sentence:'En hiver, il neige.'},
{prompt:'Ordena: «La lluvia cae».',sentence:'La pluie tombe.'},
{prompt:'Ordena: «El viento sopla».',sentence:'Le vent souffle.'},
{prompt:'Ordena: «En primavera, hace templado».',sentence:'Au printemps, il fait doux.'}
]);
const u21=[
v('fr_a1_u21_v01','ville','ciudad','La ville est grande.'),v('fr_a1_u21_v02','rue','calle','La rue est longue.'),v('fr_a1_u21_v03','place','plaza','La place est au centre.'),v('fr_a1_u21_v04','magasin','tienda','Le magasin est ouvert.'),v('fr_a1_u21_v05','marché','mercado','Le marché est près de la place.'),v('fr_a1_u21_v06','boulangerie','panadería','La boulangerie est ouverte.'),v('fr_a1_u21_v07','supermarché','supermercado','Le supermarché est grand.'),v('fr_a1_u21_v08','mairie','alcaldía / ayuntamiento','La mairie est au centre.'),v('fr_a1_u21_v09','à gauche','a la izquierda','La banque est à gauche.'),v('fr_a1_u21_v10','à droite','a la derecha','La boulangerie est à droite.'),v('fr_a1_u21_v11','tout droit','todo recto','Allez tout droit.'),v('fr_a1_u21_v12','près de','cerca de','La poste est près de la mairie.')
];
const t21=[
['La ciudad','Reconoce ville, rue y place.','Ville y place son femeninos; rue también es femenino.'],
['Tiendas y mercado','Nombra magasin y marché.','Magasin y marché son masculinos.'],
['Comercios y servicios','Distingue boulangerie, supermarché y mairie.','Boulangerie y mairie son femeninos; supermarché es masculino.'],
['Indicar izquierda y derecha','Usa à gauche y à droite para ubicar lugares.','À gauche y à droite son expresiones fijas para indicar dirección.'],
['Seguir y localizar','Comprende tout droit y près de en indicaciones sencillas.','Tout droit indica continuar sin girar; près de expresa proximidad.']
];
const u21x=buildUnit(21,'Unidad 21: La ciudad y las direcciones','Nombra lugares de la ciudad y comprende indicaciones básicas para orientarse.','Los nombres de comercios y servicios permiten localizar destinos; à gauche, à droite, tout droit y près de expresan dirección y proximidad.',{title:'À gauche y à droite llevan à',detail:'Para indicar dirección se dice tourner à gauche o tourner à droite; près de va seguido de un lugar.'},u21,t21,'Completa: La poste est ___ la mairie.',[
{prompt:'Ordena: «La panadería está a la derecha».',sentence:'La boulangerie est à droite.'},
{prompt:'Ordena: «La tienda está abierta».',sentence:'Le magasin est ouvert.'},
{prompt:'Ordena: «La alcaldía está en el centro».',sentence:'La mairie est au centre.'},
{prompt:'Ordena: «La calle es larga».',sentence:'La rue est longue.'}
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

completeFrenchA1LessonExercises([u19x,u20x,u21x]);
root.GUARDI_CURRICULUM_BLOCKS.fr.A1['19-21']={units:[u19x,u20x,u21x]};
})(typeof window!=='undefined'?window:globalThis);
