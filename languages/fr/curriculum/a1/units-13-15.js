(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const mc=(vocabId,prompt,options,answer)=>({vocabId,type:'mc',prompt,options,answer,explanation:'Práctica estructural; pendiente de cotejo lingüístico.'});
const tr=(vocabId,prompt,answer)=>({vocabId,type:'translate_es_target',prompt,answer,answerLanguage:'fr',explanation:'Traduce al francés.'});
const fill=(vocabId,prompt,answer)=>({vocabId,type:'fill',prompt,answer,acceptedAnswers:[answer],answerLanguage:'fr',explanation:'Completa la frase con la forma francesa adecuada.'});
const order=(vocabId,prompt,words,correctOrder)=>({vocabId,type:'order',prompt,words,correctOrder,explanation:'Construye la frase con los tokens disponibles.'});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});
const buildLessons=(u,topics,orders)=>[
lesson('Lección 1: '+topics[0][0],topics[0][1],topics[0][2],[u[0].id,u[1].id,u[2].id],[],[
tr(u[0].id,'Traduce «'+u[0].esp+'».',u[0].target),mc(u[1].id,'¿Qué significa '+u[1].target+'?',[u[1].esp,u[0].esp,'agua'],0),tr(u[2].id,'Traduce «'+u[2].esp+'».',u[2].target)]),
lesson('Lección 2: '+topics[1][0],topics[1][1],topics[1][2],[u[3].id,u[4].id],[u[0].id,u[2].id],[
tr(u[0].id,'Repasa «'+u[0].esp+'».',u[0].target),tr(u[2].id,'Repasa «'+u[2].esp+'».',u[2].target),tr(u[3].id,'Traduce «'+u[3].esp+'».',u[3].target),fill(u[4].id,'Completa la frase: '+u[4].ex.replace(u[4].target,'___'),u[4].target)]),
lesson('Lección 3: '+topics[2][0],topics[2][1],topics[2][2],[u[5].id,u[6].id,u[7].id],[u[3].id,u[4].id],[
tr(u[3].id,'Repasa «'+u[3].esp+'».',u[3].target),tr(u[4].id,'Repasa «'+u[4].esp+'».',u[4].target),tr(u[5].id,'Traduce «'+u[5].esp+'».',u[5].target),mc(u[6].id,'¿Qué significa '+u[6].target+'?',[u[6].esp,'casa','agua'],0),tr(u[7].id,'Traduce «'+u[7].esp+'».',u[7].target)]),
lesson('Lección 4: '+topics[3][0],topics[3][1],topics[3][2],[u[8].id,u[9].id],[u[5].id,u[7].id],[
tr(u[5].id,'Repasa «'+u[5].esp+'».',u[5].target),tr(u[7].id,'Repasa «'+u[7].esp+'».',u[7].target),tr(u[8].id,'Traduce «'+u[8].esp+'».',u[8].target),order(u[9].id,orders.prompt,orders.words,orders.correctOrder)]),
lesson('Lección 5: '+topics[4][0],topics[4][1],topics[4][2],[u[10].id,u[11].id],[u[8].id,u[9].id],[
tr(u[8].id,'Repasa «'+u[8].esp+'».',u[8].target),tr(u[9].id,'Repasa «'+u[9].esp+'».',u[9].target),mc(u[10].id,'¿Qué significa '+u[10].target+'?',[u[10].esp,'mañana','noche'],0),fill(u[11].id,'Completa la frase: '+u[11].ex.replace(u[11].target,'___'),u[11].target),tr(u[11].id,'Traduce «'+u[11].esp+'».',u[11].target)])
];
const buildUnit=(n,title,desc,grammar,trap,u,lessons,fillIndex,fillPrompt,fillAnswer,orders)=>({
unitNumber:n,id:'fr_a1_u'+n,title,desc,grammar,trap,vocab:u,lessons,
exercises:[
tr(u[0].id,'Traduce «'+u[0].esp+'».',u[0].target),
tr(u[1].id,'Traduce «'+u[1].esp+'».',u[1].target),
mc(u[2].id,'¿Qué significa '+u[2].target+'?',[u[2].esp,u[0].esp,'agua'],0),
tr(u[3].id,'Traduce «'+u[3].esp+'».',u[3].target),
fill(u[fillIndex].id,fillPrompt,fillAnswer),
tr(u[5].id,'Traduce «'+u[5].esp+'».',u[5].target),
mc(u[6].id,'¿Qué significa '+u[6].target+'?',[u[6].esp,'casa','noche'],0),
tr(u[7].id,'Traduce «'+u[7].esp+'».',u[7].target),
tr(u[8].id,'Traduce «'+u[8].esp+'».',u[8].target),
tr(u[9].id,'Traduce «'+u[9].esp+'».',u[9].target),
order(u[10].id,orders[0].prompt,orders[0].words,orders[0].correctOrder),
tr(u[11].id,'Traduce «'+u[11].esp+'».',u[11].target),
order(u[3].id,orders[1].prompt,orders[1].words,orders[1].correctOrder),
order(u[5].id,orders[2].prompt,orders[2].words,orders[2].correctOrder),
order(u[7].id,orders[3].prompt,orders[3].words,orders[3].correctOrder)
]});
const u13=[
v('fr_a1_u13_v01','école','escuela','Je vais à l’école.','Voy a la escuela.'),
v('fr_a1_u13_v02','classe','clase / aula','La classe est grande.','El aula es grande.'),
v('fr_a1_u13_v03','professeur','profesor / profesora','Le professeur parle.','El profesor habla.'),
v('fr_a1_u13_v04','élève','alumno / alumna','L’élève écoute.','El alumno escucha.'),
v('fr_a1_u13_v05','livre','libro','J’ai un livre.','Tengo un libro.'),
v('fr_a1_u13_v06','cahier','cuaderno','Mon cahier est bleu.','Mi cuaderno es azul.'),
v('fr_a1_u13_v07','stylo','bolígrafo','J’écris avec un stylo.','Escribo con un bolígrafo.'),
v('fr_a1_u13_v08','crayon','lápiz','Le crayon est sur la table.','El lápiz está sobre la mesa.'),
v('fr_a1_u13_v09','table','mesa','Le livre est sur la table.','El libro está sobre la mesa.'),
v('fr_a1_u13_v10','chaise','silla','La chaise est ici.','La silla está aquí.'),
v('fr_a1_u13_v11','apprendre','aprender','J’aime apprendre le français.','Me gusta aprender francés.'),
v('fr_a1_u13_v12','étudier','estudiar','Je veux étudier.','Quiero estudiar.')
];
const u14=[
v('fr_a1_u14_v01','repas','comida / comida del día','Le repas est prêt.','La comida está lista.'),
v('fr_a1_u14_v02','petit-déjeuner','desayuno','Je prends le petit-déjeuner.','Desayuno.'),
v('fr_a1_u14_v03','déjeuner','almuerzo / comida del mediodía','Nous allons déjeuner.','Vamos a almorzar.'),
v('fr_a1_u14_v04','dîner','cena / cenar','Nous allons dîner.','Vamos a cenar.'),
v('fr_a1_u14_v05','pain','pan','Je mange du pain.','Como pan.'),
v('fr_a1_u14_v06','eau','agua','Je bois de l’eau.','Bebo agua.'),
v('fr_a1_u14_v07','lait','leche','Je bois du lait.','Bebo leche.'),
v('fr_a1_u14_v08','pomme','manzana','Je mange une pomme.','Como una manzana.'),
v('fr_a1_u14_v09','fromage','queso','J’aime le fromage.','Me gusta el queso.'),
v('fr_a1_u14_v10','manger','comer','J’aime manger.','Me gusta comer.'),
v('fr_a1_u14_v11','boire','beber','Je veux boire de l’eau.','Quiero beber agua.'),
v('fr_a1_u14_v12','faim','hambre','J’ai faim.','Tengo hambre.')
];
const u15=[
v('fr_a1_u15_v01','maison','casa','Ma maison est petite.','Mi casa es pequeña.'),
v('fr_a1_u15_v02','appartement','apartamento','Mon appartement est grand.','Mi apartamento es grande.'),
v('fr_a1_u15_v03','chambre','habitación / dormitorio','Ma chambre est calme.','Mi habitación es tranquila.'),
v('fr_a1_u15_v04','cuisine','cocina','La cuisine est propre.','La cocina está limpia.'),
v('fr_a1_u15_v05','salle de bains','cuarto de baño','La salle de bains est petite.','El cuarto de baño es pequeño.'),
v('fr_a1_u15_v06','salon','sala de estar','Le salon est grand.','La sala es grande.'),
v('fr_a1_u15_v07','porte','puerta','La porte est ouverte.','La puerta está abierta.'),
v('fr_a1_u15_v08','fenêtre','ventana','La fenêtre est ouverte.','La ventana está abierta.'),
v('fr_a1_u15_v09','lit','cama','Le livre est sur le lit.','El libro está sobre la cama.'),
v('fr_a1_u15_v10','ouvrir','abrir','Je veux ouvrir la fenêtre.','Quiero abrir la ventana.'),
v('fr_a1_u15_v11','habiter','vivir / residir','J’habite dans une maison.','Vivo en una casa.'),
v('fr_a1_u15_v12','fermer','cerrar','Je vais fermer la porte.','Voy a cerrar la puerta.')
];
const l13=buildLessons(u13,[
['La escuela y el aula','Reconoce école, classe y professeur en el entorno escolar.','École y classe nombran lugares de aprendizaje; professeur identifica a quien enseña.'],
['Alumnos y libros','Usa élève y livre en frases sencillas.','Élève puede referirse a alumno o alumna; livre es un sustantivo masculino.'],
['Material escolar','Nombra cahier, stylo y crayon.','Cahier, stylo y crayon son sustantivos masculinos; se usan con artículos.'],
['En el aula','Reconoce table y chaise en el mobiliario.','Table es femenino y chaise también; los artículos ayudan a identificar el género.'],
['Aprender y estudiar','Distingue apprendre y étudier al hablar del aprendizaje.','Apprendre significa aprender; étudier significa estudiar.']
],{prompt:'Ordena: «La silla está aquí».',words:['ici','est','chaise','La'],correctOrder:['La','chaise','est','ici']});
const l14=buildLessons(u14,[
['Las comidas','Reconoce repas y petit-déjeuner para hablar de las comidas.','Repas es masculino; petit-déjeuner nombra la primera comida del día.'],
['Almuerzo y cena','Distingue déjeuner y dîner en el día.','Déjeuner se refiere al almuerzo; dîner puede ser sustantivo o verbo según la frase.'],
['Pan y agua','Nombra pain y eau en expresiones cotidianas.','Pain es masculino; eau es femenino y suele llevar elisión en de l’eau.'],
['Leche y fruta','Reconoce lait y pomme al hablar de alimentos.','Lait es masculino y pomme es femenino; se usan artículos partitivos en contextos de comida.'],
['Queso, comer y beber','Usa fromage, manger, boire y faim en frases básicas.','Manger y boire son infinitivos; avoir faim expresa tener hambre.']
],{prompt:'Ordena: «Bebo agua».',words:['eau','l’','de','boire','veux','Je'],correctOrder:['Je','veux','boire','de','l’','eau']});
const l15=buildLessons(u15,[
['La casa y el apartamento','Distingue maison y appartement al hablar de vivienda.','Maison es femenino y appartement es masculino.'],
['Las habitaciones','Nombra chambre y cuisine en la vivienda.','Chambre y cuisine son sustantivos femeninos.'],
['El cuarto de baño y la sala','Reconoce salle de bains y salon.','Salle de bains es una expresión nominal femenina; salon es masculino.'],
['Puertas y ventanas','Nombra porte y fenêtre y describe su estado.','Porte y fenêtre son femeninos; ouverte concuerda en femenino singular.'],
['La cama y las acciones en casa','Usa lit, ouvrir, habiter y fermer en frases sencillas.','Ouvrir y fermer son infinitivos; habiter expresa el lugar donde se vive.']
],{prompt:'Ordena: «La ventana está abierta».',words:['ouverte','est','fenêtre','La'],correctOrder:['La','fenêtre','est','ouverte']});
const unit13=buildUnit(13,'Unidad 13: La escuela y el aprendizaje','Nombra lugares, personas y materiales del entorno escolar y habla de estudiar.','École, classe y professeur se relacionan con la escuela; livre, cahier, stylo y crayon son materiales; apprendre y étudier describen actividades de aprendizaje.',{title:'Élève no marca el género de la persona',detail:'Élève puede referirse a un alumno o una alumna; el contexto o el artículo permite identificarlo.'},u13,l13,4,'Completa: J’ai un ___.','livre',[
{prompt:'Ordena: «Me gusta aprender francés».',words:['français','le','apprendre','aime','J’'],correctOrder:['J’','aime','apprendre','le','français']},
{prompt:'Ordena: «El alumno escucha».',words:['écoute','élève','L’'],correctOrder:['L’','élève','écoute']},
{prompt:'Ordena: «Mi cuaderno es azul».',words:['bleu','est','cahier','Mon'],correctOrder:['Mon','cahier','est','bleu']},
{prompt:'Ordena: «El lápiz está sobre la mesa».',words:['table','la','sur','est','crayon','Le'],correctOrder:['Le','crayon','est','sur','la','table']}
]);
const unit14=buildUnit(14,'Unidad 14: Las comidas y los alimentos','Nombra comidas y alimentos básicos y expresa acciones de comer, beber y tener hambre.','Repas, petit-déjeuner, déjeuner y dîner se relacionan con las comidas; pain, eau, lait, pomme y fromage son alimentos; manger y boire son verbos.',{title:'Déjeuner puede ser verbo o sustantivo',detail:'Déjeuner puede nombrar el almuerzo o significar almorzar; el contexto y la estructura de la frase aclaran su función.'},u14,l14,5,'Completa: Je bois de l’___.','eau',[
{prompt:'Ordena: «Quiero beber agua».',words:['eau','l’','de','boire','veux','Je'],correctOrder:['Je','veux','boire','de','l’','eau']},
{prompt:'Ordena: «Vamos a cenar».',words:['dîner','allons','Nous'],correctOrder:['Nous','allons','dîner']},
{prompt:'Ordena: «Bebo agua».',words:['eau','l’','de','bois','Je'],correctOrder:['Je','bois','de','l’','eau']},
{prompt:'Ordena: «Como una manzana».',words:['pomme','une','mange','Je'],correctOrder:['Je','mange','une','pomme']}
]);
const unit15=buildUnit(15,'Unidad 15: La casa y las habitaciones','Nombra espacios y objetos de la vivienda y describe acciones sencillas en casa.','Maison y appartement nombran viviendas; chambre, cuisine, salle de bains y salon nombran espacios; ouvrir y fermer describen acciones.',{title:'Maison y chambre no son intercambiables',detail:'Maison nombra la vivienda completa; chambre nombra una habitación o dormitorio.'},u15,l15,3,'Completa: La ___ est propre.','cuisine',[
{prompt:'Ordena: «Vivo en una casa».',words:['maison','une','dans','habite','J’'],correctOrder:['J’','habite','dans','une','maison']},
{prompt:'Ordena: «La cocina está limpia».',words:['propre','est','cuisine','La'],correctOrder:['La','cuisine','est','propre']},
{prompt:'Ordena: «La sala es grande».',words:['grand','est','salon','Le'],correctOrder:['Le','salon','est','grand']},
{prompt:'Ordena: «La ventana está abierta».',words:['ouverte','est','fenêtre','La'],correctOrder:['La','fenêtre','est','ouverte']}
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

completeFrenchA1LessonExercises([unit13,unit14,unit15]);
root.GUARDI_CURRICULUM_BLOCKS.fr.A1['13-15']={units:[unit13,unit14,unit15]};
})(typeof window!=='undefined'?window:globalThis);
