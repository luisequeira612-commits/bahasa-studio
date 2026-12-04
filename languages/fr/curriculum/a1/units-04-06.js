(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const mc=(vocabId,prompt,options,answer)=>({vocabId,type:'mc',prompt,options,answer,explanation:'Práctica estructural; pendiente de cotejo lingüístico.'});
const order=(vocabId,prompt,words,correctOrder)=>({vocabId,type:'order',prompt,words,correctOrder,explanation:'Construye la frase con los tokens disponibles.'});
const tr=(vocabId,prompt,answer)=>({vocabId,type:'translate_es_target',prompt,answer,answerLanguage:'fr',explanation:'Traduce al francés.'});
const fill=(vocabId,prompt,answer,acceptedAnswers=[])=>({vocabId,type:'fill',prompt,answer,acceptedAnswers:acceptedAnswers.length?acceptedAnswers:[answer],answerLanguage:'fr',explanation:'Completa la frase con la forma francesa adecuada.'});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});

const u4=[
v('fr_a1_u4_v01','pain','pan','Je mange du pain.','Como pan.'),
v('fr_a1_u4_v02','eau','agua','Je bois de l’eau.','Bebo agua.'),
v('fr_a1_u4_v03','café','café','Je prends un café.','Tomo un café.'),
v('fr_a1_u4_v04','thé','té','Je prends un thé.','Tomo un té.'),
v('fr_a1_u4_v05','manger','comer','J’aime manger.','Me gusta comer.'),
v('fr_a1_u4_v06','boire','beber','Je veux boire de l’eau.','Quiero beber agua.'),
v('fr_a1_u4_v07','vouloir','querer','Je veux un café.','Quiero un café.'),
v('fr_a1_u4_v08','prendre','tomar','Je prends un thé.','Tomo un té.'),
v('fr_a1_u4_v09','restaurant','restaurante','Je suis au restaurant.','Estoy en el restaurante.'),
v('fr_a1_u4_v10','menu','menú','Le menu, s’il vous plaît.','El menú, por favor.'),
v('fr_a1_u4_v11','addition','cuenta','L’addition, s’il vous plaît.','La cuenta, por favor.'),
v('fr_a1_u4_v12','délicieux','delicioso','C’est délicieux.','Es delicioso.')
];
const u5=[
v('fr_a1_u5_v01','matin','mañana / por la mañana','Le matin, je travaille.','Por la mañana, trabajo.'),
v('fr_a1_u5_v02','soir','tarde / noche','Le soir, je lis.','Por la noche, leo.'),
v('fr_a1_u5_v03','aujourd’hui','hoy','Aujourd’hui, je travaille.','Hoy trabajo.'),
v('fr_a1_u5_v04','demain','mañana','À demain !','¡Hasta mañana!'),
v('fr_a1_u5_v05','heure','hora','Quelle heure est-il ?','¿Qué hora es?'),
v('fr_a1_u5_v06','maintenant','ahora','Je mange maintenant.','Como ahora.'),
v('fr_a1_u5_v07','travailler','trabajar','Je travaille à Managua.','Trabajo en Managua.'),
v('fr_a1_u5_v08','étudier','estudiar','J’étudie le français.','Estudio francés.'),
v('fr_a1_u5_v09','dormir','dormir','Je veux dormir.','Quiero dormir.'),
v('fr_a1_u5_v10','lire','leer','J’aime lire.','Me gusta leer.'),
v('fr_a1_u5_v11','tôt','temprano','Je me lève tôt.','Me levanto temprano.'),
v('fr_a1_u5_v12','tard','tarde','Je travaille tard.','Trabajo hasta tarde.')
];
const u6=[
v('fr_a1_u6_v01','maison','casa','Ma maison est grande.','Mi casa es grande.'),
v('fr_a1_u6_v02','appartement','apartamento','J’habite dans un appartement.','Vivo en un apartamento.'),
v('fr_a1_u6_v03','chambre','habitación','Ma chambre est petite.','Mi habitación es pequeña.'),
v('fr_a1_u6_v04','cuisine','cocina','La cuisine est ici.','La cocina está aquí.'),
v('fr_a1_u6_v05','salle de bains','baño','La salle de bains est là.','El baño está allí.'),
v('fr_a1_u6_v06','salon','sala de estar','Je suis dans le salon.','Estoy en la sala.'),
v('fr_a1_u6_v07','table','mesa','La table est dans la cuisine.','La mesa está en la cocina.'),
v('fr_a1_u6_v08','chaise','silla','La chaise est dans la cuisine.','La silla está en la cocina.'),
v('fr_a1_u6_v09','ici','aquí','Je suis ici.','Estoy aquí.'),
v('fr_a1_u6_v10','là','allí / ahí','Le livre est là.','El libro está allí.'),
v('fr_a1_u6_v11','grand','grande / grande, masculino singular','Mon appartement est grand.','Mi apartamento es grande.'),
v('fr_a1_u6_v12','petit','pequeño, masculino singular','Mon appartement est petit.','Mi apartamento es pequeño.')
];

const u4Lessons=[
lesson('Lección 1: Comida y bebida','Reconoce pain, eau, café y thé en situaciones cotidianas.','Los nombres de alimentos y bebidas aparecen aquí con expresiones básicas como manger, boire y prendre.',[u4[0].id,u4[1].id,u4[2].id,u4[3].id],[],[tr(u4[0].id,'Traduce «pan».','pain'),tr(u4[1].id,'Traduce «agua».','eau'),mc(u4[2].id,'¿Qué significa café?',['café','té','pan'],0),tr(u4[3].id,'Traduce «té».','thé')]),
lesson('Lección 2: Comer y beber','Usa manger, boire y vouloir para expresar acciones y deseos simples.','Manger y boire son infinitivos; vouloir introduce deseos como «quiero» en estas frases.',[u4[4].id,u4[5].id,u4[6].id],[u4[0].id,u4[1].id],[tr(u4[0].id,'Recuerda «pan».','pain'),tr(u4[1].id,'Recuerda «agua».','eau'),fill(u4[4].id,'Completa: J’aime ___ .','manger'),fill(u4[5].id,'Completa: Je veux ___ de l’eau.','boire'),mc(u4[6].id,'¿Qué significa vouloir?',['tomar','querer','comer'],1)]),
lesson('Lección 3: Pedir una bebida','Practica prendre con las bebidas café y thé al pedir algo.','Prendre significa tomar/coger; en pedidos básicos puede aparecer con café o thé.',[u4[7].id],[u4[2].id,u4[6].id],[tr(u4[2].id,'Recuerda «café».','café'),tr(u4[6].id,'Recuerda «querer».','vouloir'),fill(u4[7].id,'Completa: Je ___ un thé.','prends'),order(u4[7].id,'Ordena: «Tomo un café».',['café','Je','prends','un'],['Je','prends','un','café'])]),
lesson('Lección 4: En el restaurante','Pide el menú y reconoce restaurant y menu en una situación básica.','Restaurant designa el lugar; menu designa la lista de platos y bebidas.',[u4[8].id,u4[9].id],[u4[4].id,u4[7].id],[tr(u4[4].id,'Recuerda «comer».','manger'),tr(u4[7].id,'Recuerda «tomar».','prendre'),mc(u4[8].id,'¿Qué significa restaurant?',['restaurante','cuenta','menú'],0),tr(u4[9].id,'Traduce «menú».','menu'),order(u4[9].id,'Ordena: «El menú, por favor».',['menu','s’il','vous','plaît','Le'],['Le','menu','s’il','vous','plaît'])]),
lesson('Lección 5: La cuenta y la valoración','Pide la cuenta y expresa una valoración sencilla.','Addition significa cuenta; délicieux sirve para describir algo como muy bueno o delicioso.',[u4[10].id,u4[11].id],[u4[9].id,u4[8].id],[tr(u4[9].id,'Recuerda «menú».','menu'),mc(u4[8].id,'Recuerda: ¿dónde comes?',['restaurant','maison','ville'],0),tr(u4[10].id,'Traduce «cuenta».','addition'),tr(u4[11].id,'Traduce «delicioso».','délicieux'),order(u4[10].id,'Ordena: «La cuenta, por favor».',['addition','L’','s’il','vous','plaît'],['L’','addition','s’il','vous','plaît'])])
];

const u5Lessons=[
lesson('Lección 1: Mañana y noche','Distingue matin y soir para hablar de partes del día.','Matin se usa para la mañana y soir para la tarde/noche en expresiones de tiempo.',[u5[0].id,u5[1].id,u5[2].id],[],[tr(u5[0].id,'Traduce «mañana / por la mañana».','matin'),tr(u5[1].id,'Traduce «tarde / noche».','soir'),mc(u5[2].id,'¿Qué significa aujourd’hui?',['hoy','mañana','ahora'],0)]),
lesson('Lección 2: Hoy y mañana','Usa aujourd’hui y demain para situar acciones en el tiempo.','Aujourd’hui significa hoy y demain significa mañana; ambos ayudan a situar acciones sencillas.',[u5[3].id,u5[4].id],[u5[0].id,u5[2].id],[tr(u5[0].id,'Recuerda «mañana / por la mañana».','matin'),tr(u5[2].id,'Recuerda «hoy».','aujourd’hui'),tr(u5[3].id,'Traduce «mañana».','demain'),mc(u5[4].id,'¿Qué significa heure?',['hora','día','noche'],0),order(u5[3].id,'Ordena: «Hasta mañana».',['demain','À'],['À','demain'])]),
lesson('Lección 3: ¿Qué hora es?','Usa heure y maintenant para preguntar o situar una acción.','Heure designa una hora; maintenant significa ahora y sitúa una acción en el momento presente.',[u5[5].id,u5[6].id],[u5[3].id,u5[4].id],[tr(u5[3].id,'Recuerda «mañana».','demain'),tr(u5[4].id,'Recuerda «hora».','heure'),tr(u5[5].id,'Traduce «ahora».','maintenant'),fill(u5[6].id,'Completa: Je ___ à Managua.','travaille'),order(u5[4].id,'Ordena: «¿Qué hora es?».',['heure','est-il','Quelle'],['Quelle','heure','est-il'])]),
lesson('Lección 4: Trabajo y estudio','Habla de trabajar y estudiar con frases muy básicas.','Travailler y étudier son infinitivos; con je se usan aquí como travaille y étudie.',[u5[7].id,u5[8].id],[u5[6].id,u5[5].id],[tr(u5[6].id,'Recuerda «trabajar».','travailler'),tr(u5[5].id,'Recuerda «ahora».','maintenant'),fill(u5[7].id,'Completa: J’___ le français.','étudie'),fill(u5[8].id,'Completa: Je ___ tôt.','dors'),tr(u5[7].id,'Traduce «estudiar».','étudier')]),
lesson('Lección 5: Rutinas y horarios','Expresa dormir, leer y la diferencia entre temprano y tarde.','Dormir y lire describen rutinas; tôt y tard sitúan una acción en el tiempo.',[u5[9].id,u5[10].id,u5[11].id],[u5[7].id,u5[8].id],[tr(u5[7].id,'Recuerda «estudiar».','étudier'),tr(u5[8].id,'Recuerda «dormir».','dormir'),tr(u5[9].id,'Traduce «leer».','lire'),fill(u5[10].id,'Completa: Je me lève ___.','tôt'),tr(u5[11].id,'Traduce «tarde».','tard'),order(u5[10].id,'Ordena: «Me levanto temprano».',['tôt','me','lève','Je'],['Je','me','lève','tôt'])])
];

const u6Lessons=[
lesson('Lección 1: La casa','Reconoce maison y appartement al hablar de dónde vives.','Maison significa casa; appartement designa una vivienda en un edificio.',[u6[0].id,u6[1].id,u6[2].id],[],[tr(u6[0].id,'Traduce «casa».','maison'),tr(u6[1].id,'Traduce «apartamento».','appartement'),mc(u6[2].id,'¿Qué significa chambre?',['habitación','cocina','mesa'],0)]),
lesson('Lección 2: Habitaciones','Distingue chambre, cuisine y salle de bains.','Los nombres de las habitaciones se combinan con être y artículos para localizar espacios.',[u6[3].id,u6[4].id],[u6[0].id,u6[2].id],[tr(u6[0].id,'Recuerda «casa».','maison'),tr(u6[2].id,'Recuerda «habitación».','chambre'),tr(u6[3].id,'Traduce «cocina».','cuisine'),tr(u6[4].id,'Traduce «baño».','salle de bains'),order(u6[3].id,'Ordena: «La cocina está aquí».',['ici','cuisine','La','est'],['La','cuisine','est','ici'])]),
lesson('Lección 3: La sala y los objetos','Nombra la sala, la mesa y la silla.','Salon designa la sala de estar; table y chaise nombran objetos domésticos comunes.',[u6[5].id,u6[6].id,u6[7].id],[u6[3].id,u6[4].id],[tr(u6[3].id,'Recuerda «cocina».','cuisine'),tr(u6[4].id,'Recuerda «baño».','salle de bains'),tr(u6[5].id,'Traduce «sala de estar».','salon'),tr(u6[6].id,'Traduce «mesa».','table'),tr(u6[7].id,'Traduce «silla».','chaise')]),
lesson('Lección 4: Aquí y allí','Localiza personas y objetos con ici y là.','Ici significa aquí y là significa allí/aquí según el contexto; aquí se practican como contrastes básicos de lugar.',[u6[8].id,u6[9].id],[u6[5].id,u6[6].id],[tr(u6[5].id,'Recuerda «sala».','salon'),tr(u6[6].id,'Recuerda «mesa».','table'),tr(u6[8].id,'Traduce «aquí».','ici'),tr(u6[9].id,'Traduce «allí / ahí».','là'),order(u6[8].id,'Ordena: «Estoy aquí».',['ici','suis','Je'],['Je','suis','ici'])]),
lesson('Lección 5: Grande y pequeño','Describe una vivienda con grand y petit.','Grand y petit son adjetivos; aquí se practican en masculino singular con appartement.',[u6[10].id,u6[11].id],[u6[8].id,u6[9].id],[tr(u6[8].id,'Recuerda «aquí».','ici'),tr(u6[9].id,'Recuerda «allí».','là'),mc(u6[10].id,'¿Qué significa grand?',['grande','pequeño','nuevo'],0),fill(u6[11].id,'Completa: Mon appartement est ___.','petit'),order(u6[10].id,'Ordena: «Mi apartamento es grande».',['grand','Mon','est','appartement'],['Mon','appartement','est','grand'])])
];

const unit4={unitNumber:4,id:'fr_a1_u4',title:'Unidad 4: Comida y restaurante',desc:'Habla de alimentos y bebidas y practica pedidos sencillos en un restaurante.',grammar:'Manger, boire, vouloir y prendre permiten construir intercambios básicos sobre comida y bebida.',trap:{title:'Vouloir y prendre cumplen funciones distintas',detail:'Vouloir expresa deseo; prendre expresa tomar/coger y aparece aquí en pedidos de bebidas.'},vocab:u4,lessons:u4Lessons,exercises:[tr(u4[0].id,'Traduce «pan».','pain'),tr(u4[1].id,'Traduce «agua».','eau'),mc(u4[2].id,'¿Qué significa café?',['café','té','pan'],0),tr(u4[3].id,'Traduce «té».','thé'),tr(u4[4].id,'Traduce «comer».','manger'),tr(u4[5].id,'Traduce «beber».','boire'),mc(u4[6].id,'¿Qué significa vouloir?',['tomar','querer','comer'],1),fill(u4[7].id,'Completa: Je ___ un thé.','prends'),mc(u4[8].id,'¿Qué significa restaurant?',['restaurante','cuenta','menú'],0),tr(u4[9].id,'Traduce «menú».','menu'),tr(u4[10].id,'Traduce «cuenta».','addition'),tr(u4[11].id,'Traduce «delicioso».','délicieux'),order(u4[9].id,'Ordena: «El menú, por favor».',['menu','s’il','vous','plaît','Le'],['Le','menu','s’il','vous','plaît']),order(u4[10].id,'Ordena: «La cuenta, por favor».',['addition','L’','s’il','vous','plaît'],['L’','addition','s’il','vous','plaît']),order(u4[7].id,'Ordena: «Tomo un café».',['café','Je','prends','un'],['Je','prends','un','café'])]};
const unit5={unitNumber:5,id:'fr_a1_u5',title:'Unidad 5: Rutina y tiempo',desc:'Habla de momentos del día, actividades frecuentes y horarios básicos.',grammar:'Aujourd’hui, demain, maintenant, heure, tôt y tard permiten situar acciones; travailler, étudier, dormir y lire describen rutinas.',trap:{title:'Matin y demain no significan lo mismo',detail:'Matin se refiere a la mañana; demain se refiere al día siguiente.'},vocab:u5,lessons:u5Lessons,exercises:[tr(u5[0].id,'Traduce «mañana / por la mañana».','matin'),tr(u5[1].id,'Traduce «tarde / noche».','soir'),tr(u5[2].id,'Traduce «hoy».','aujourd’hui'),tr(u5[3].id,'Traduce «mañana».','demain'),mc(u5[4].id,'¿Qué significa heure?',['hora','día','noche'],0),tr(u5[5].id,'Traduce «ahora».','maintenant'),tr(u5[6].id,'Traduce «trabajar».','travailler'),tr(u5[7].id,'Traduce «estudiar».','étudier'),tr(u5[8].id,'Traduce «dormir».','dormir'),tr(u5[9].id,'Traduce «leer».','lire'),fill(u5[10].id,'Completa: Je me lève ___.','tôt'),tr(u5[11].id,'Traduce «tarde».','tard'),order(u5[3].id,'Ordena: «Hasta mañana».',['demain','À'],['À','demain']),order(u5[4].id,'Ordena: «¿Qué hora es?».',['heure','est-il','Quelle'],['Quelle','heure','est-il']),order(u5[10].id,'Ordena: «Me levanto temprano».',['tôt','me','lève','Je'],['Je','me','lève','tôt'])]};
const unit6={unitNumber:6,id:'fr_a1_u6',title:'Unidad 6: La casa y los espacios',desc:'Nombra habitaciones y objetos del hogar y localiza cosas con ici y là.',grammar:'Maison, appartement y habitaciones describen el hogar; ici y là permiten localizar; grand y petit describen tamaño.',trap:{title:'Ici y là indican lugar',detail:'Ici se usa para «aquí» y là para «allí/ahí»; el contexto determina la referencia exacta.'},vocab:u6,lessons:u6Lessons,exercises:[tr(u6[0].id,'Traduce «casa».','maison'),tr(u6[1].id,'Traduce «apartamento».','appartement'),tr(u6[2].id,'Traduce «habitación».','chambre'),tr(u6[3].id,'Traduce «cocina».','cuisine'),tr(u6[4].id,'Traduce «baño».','salle de bains'),tr(u6[5].id,'Traduce «sala de estar».','salon'),tr(u6[6].id,'Traduce «mesa».','table'),tr(u6[7].id,'Traduce «silla».','chaise'),tr(u6[8].id,'Traduce «aquí».','ici'),tr(u6[9].id,'Traduce «allí / ahí».','là'),mc(u6[10].id,'¿Qué significa grand?',['grande','pequeño','nuevo'],0),fill(u6[11].id,'Completa: Mon appartement est ___.','petit'),order(u6[3].id,'Ordena: «La cocina está aquí».',['ici','cuisine','La','est'],['La','cuisine','est','ici']),order(u6[8].id,'Ordena: «Estoy aquí».',['ici','suis','Je'],['Je','suis','ici']),order(u6[10].id,'Ordena: «Mi apartamento es grande».',['grand','Mon','est','appartement'],['Mon','appartement','est','grand'])]};

root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS['fr']=root.GUARDI_CURRICULUM_BLOCKS['fr']||{};
root.GUARDI_CURRICULUM_BLOCKS['fr'].A1=root.GUARDI_CURRICULUM_BLOCKS['fr'].A1||{};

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

completeFrenchA1LessonExercises([unit4,unit5,unit6]);
root.GUARDI_CURRICULUM_BLOCKS['fr'].A1['04-06']={units:[unit4,unit5,unit6]};
})(typeof window!=='undefined'?window:globalThis);
