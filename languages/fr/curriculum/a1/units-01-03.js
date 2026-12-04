(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const mc=(vocabId,prompt,options,answer)=>({vocabId,type:'mc',prompt,options,answer,explanation:'Práctica estructural; pendiente de cotejo lingüístico.'});
const order=(vocabId,prompt,words,correctOrder)=>({vocabId,type:'order',prompt,words,correctOrder,explanation:'Construye la frase con los tokens disponibles.'});
const tr=(vocabId,prompt,answer)=>({vocabId,type:'translate_es_target',prompt,answer,answerLanguage:'fr',explanation:'Traduce al francés.'});
const fill=(vocabId,prompt,answer,acceptedAnswers=[])=>({vocabId,type:'fill',prompt,answer,acceptedAnswers:acceptedAnswers.length?acceptedAnswers:[answer],answerLanguage:'fr',explanation:'Completa la frase con la forma francesa adecuada.'});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});

const u1=[
v('fr_a1_u1_v01','bonjour','hola / buenos días','Bonjour, Marie !','¡Hola, Marie!'),
v('fr_a1_u1_v02','salut','hola / adiós informal','Salut, Paul !','¡Hola, Paul!'),
v('fr_a1_u1_v03','bonsoir','buenas tardes / buenas noches al saludar','Bonsoir, madame.','Buenas tardes, señora.'),
v('fr_a1_u1_v04','au revoir','adiós / hasta luego','Au revoir, à demain.','Adiós, hasta mañana.'),
v('fr_a1_u1_v05','merci','gracias','Merci, Marie !','¡Gracias, Marie!'),
v('fr_a1_u1_v06','de rien','de nada','Merci. — De rien.','Gracias. — De nada.'),
v('fr_a1_u1_v07','s’il vous plaît','por favor, registro formal','Un café, s’il vous plaît.','Un café, por favor.'),
v('fr_a1_u1_v08','excusez-moi','disculpe / perdón, formal','Excusez-moi, monsieur.','Disculpe, señor.'),
v('fr_a1_u1_v09','je','yo','Je suis Luis.','Yo soy Luis.'),
v('fr_a1_u1_v10','tu','tú','Tu es Ana.','Tú eres Ana.'),
v('fr_a1_u1_v11','être','ser / estar','Je suis Luis.','Yo soy Luis.'),
v('fr_a1_u1_v12','ça va','¿qué tal? / estoy bien según el contexto','Ça va ? — Ça va bien.','¿Qué tal? — Estoy bien.')
];
const u2=[
v('fr_a1_u2_v01','s’appeler','llamarse','Je m’appelle Luis.','Me llamo Luis.'),v('fr_a1_u2_v02','je m’appelle','me llamo','Je m’appelle Ana.','Me llamo Ana.'),v('fr_a1_u2_v03','comment','cómo','Comment tu t’appelles ?','¿Cómo te llamas?'),v('fr_a1_u2_v04','nom','nombre / apellido según el contexto','Mon nom est Luis.','Mi nombre es Luis.'),v('fr_a1_u2_v05','prénom','nombre de pila','Mon prénom est Luis.','Mi nombre es Luis.'),v('fr_a1_u2_v06','d’où','de dónde','D’où viens-tu ?','¿De dónde vienes?'),v('fr_a1_u2_v07','venir','venir','Je viens du Nicaragua.','Vengo de Nicaragua.'),v('fr_a1_u2_v08','habiter','vivir / residir','J’habite à Managua.','Vivo en Managua.'),v('fr_a1_u2_v09','à','en / a, para una ciudad','J’habite à Managua.','Vivo en Managua.'),v('fr_a1_u2_v10','en','en, con ciertos países femeninos o lugares','Je vis en France.','Vivo en Francia.'),v('fr_a1_u2_v11','ville','ciudad','Managua est une ville.','Managua es una ciudad.'),v('fr_a1_u2_v12','pays','país','Le Nicaragua est un pays.','Nicaragua es un país.')
];
const u3=[
v('fr_a1_u3_v01','famille','familia','Ma famille est grande.','Mi familia es grande.'),v('fr_a1_u3_v02','mère','madre','Ma mère s’appelle Ana.','Mi madre se llama Ana.'),v('fr_a1_u3_v03','père','padre','Mon père s’appelle Luis.','Mi padre se llama Luis.'),v('fr_a1_u3_v04','frère','hermano','Mon frère habite à Managua.','Mi hermano vive en Managua.'),v('fr_a1_u3_v05','sœur','hermana','Ma sœur est étudiante.','Mi hermana es estudiante.'),v('fr_a1_u3_v06','enfant','hijo / hija, niño / niña según contexto','Mon enfant a cinq ans.','Mi hijo tiene cinco años.'),v('fr_a1_u3_v07','fils','hijo varón','Mon fils a cinq ans.','Mi hijo tiene cinco años.'),v('fr_a1_u3_v08','fille','hija / niña','Ma fille a cinq ans.','Mi hija tiene cinco años.'),v('fr_a1_u3_v09','mon','mi / mío, masculino singular','Mon frère est ici.','Mi hermano está aquí.'),v('fr_a1_u3_v10','ma','mi / mía, femenino singular','Ma sœur est ici.','Mi hermana está aquí.'),v('fr_a1_u3_v11','mes','mis / míos / mías, plural','Mes parents sont ici.','Mis padres están aquí.'),v('fr_a1_u3_v12','parents','padres','Mes parents sont à la maison.','Mis padres están en casa.')
];
const u1Lessons=[
lesson('Lección 1: Saludos básicos','Reconoce bonjour, salut y bonsoir según la situación.','Bonjour es un saludo neutro frecuente; salut es informal; bonsoir se usa al saludar por la tarde o noche.',[u1[0].id,u1[1].id,u1[2].id],[],[mc(u1[0].id,'¿Qué significa bonjour?',['hola / buenos días','adiós','gracias'],0),mc(u1[1].id,'¿Cuál es el saludo informal?',['bonjour','salut','bonsoir'],1),tr(u1[2].id,'Traduce «buenas tardes».','bonsoir')]),
lesson('Lección 2: Despedidas y cortesía','Usa au revoir, merci y de rien en intercambios breves.','Au revoir funciona como despedida; merci expresa agradecimiento y de rien responde a merci.',[u1[3].id,u1[4].id,u1[5].id],[u1[0].id],[tr(u1[3].id,'Traduce «adiós».','au revoir'),mc(u1[4].id,'¿Qué significa merci?',['por favor','gracias','disculpe'],1),mc(u1[5].id,'¿Qué respondes normalmente a merci?',['de rien','au revoir','bonjour'],0),mc(u1[0].id,'¿Qué saludo corresponde a «hola» en un contexto neutro?',['bonjour','au revoir','de rien'],0)]),
lesson('Lección 3: Pedir con cortesía','Reconoce s’il vous plaît y excusez-moi en situaciones formales.','S’il vous plaît expresa una petición cortés; excusez-moi sirve para llamar la atención o disculparse de forma formal/plural.',[u1[6].id,u1[7].id],[u1[3].id,u1[4].id],[tr(u1[6].id,'Traduce «por favor».','s’il vous plaît'),mc(u1[7].id,'¿Qué significa excusez-moi?',['disculpe / perdón','de nada','buenas noches'],0),tr(u1[3].id,'Recuerda «adiós».','au revoir'),mc(u1[4].id,'Recuerda «gracias».',['gracias','por favor','adiós'],0),order(u1[6].id,'Ordena: «Un café, por favor».',['café','Un','s’il','vous','plaît'],['Un','café','s’il','vous','plaît'])]),
lesson('Lección 4: Yo, tú y être','Construye presentaciones muy básicas con je, tu y être.','Je corresponde a «yo» y tu a «tú»; être es el infinitivo de ser/estar.',[u1[8].id,u1[9].id,u1[10].id],[u1[0].id,u1[1].id],[mc(u1[0].id,'Recuerda: bonjour?',['hola / buenos días','adiós','gracias'],0),mc(u1[1].id,'Recuerda: salut?',['hola / buenas','gracias','hasta luego'],0),mc(u1[8].id,'¿Qué significa je?',['yo','tú','él'],0),mc(u1[9].id,'¿Qué significa tu?',['yo','tú','ella'],1),fill(u1[10].id,'Completa: Je ___ Luis.','suis')]),
lesson('Lección 5: ¿Qué tal?','Usa ça va para preguntar y responder de forma básica.','Ça va? puede significar «¿qué tal?»; ça va bien expresa que todo va bien.',[u1[11].id],[u1[8].id,u1[10].id],[mc(u1[8].id,'Recuerda: je?',['yo','tú','él'],0),fill(u1[10].id,'Recuerda: Je ___ Luis.','suis'),mc(u1[11].id,'¿Qué significa «Ça va ?»?',['¿Qué tal?','¿Cómo te llamas?','¿De dónde eres?'],0),fill(u1[11].id,'Completa: Ça ___ bien.','va'),order(u1[11].id,'Ordena: «¿Qué tal?».',['va','Ça'],['Ça','va'])])
];
const u2Lessons=[lesson('Lección 1: El nombre','Pregunta y responde cómo te llamas.','Comment tu t’appelles ? pregunta el nombre; je m’appelle introduce la respuesta.',[u2[0].id,u2[1].id,u2[2].id],[],[mc(u2[2].id,'¿Qué significa comment?',['cómo','dónde','quién'],0),fill(u2[1].id,'Completa: Je ___ appelle Luis.','m’appelle'),order(u2[2].id,'Ordena: «¿Cómo te llamas?».',['t’appelles','Comment','tu'],['Comment','tu','t’appelles'])]),lesson('Lección 2: Nombre y nombre de pila','Distingue nom y prénom en presentaciones personales.','Nom puede referirse al nombre/apellido según el contexto; prénom especifica el nombre de pila.',[u2[3].id,u2[4].id],[u2[1].id],[fill(u2[1].id,'Recuerda: Je ___ appelle Luis.','m’appelle'),mc(u2[3].id,'¿Qué significa nom?',['nombre / apellido según el contexto','ciudad','país'],0),mc(u2[4].id,'¿Qué significa prénom?',['apellido','nombre de pila','dirección'],1),tr(u2[4].id,'Traduce «nombre de pila».','prénom')]),lesson('Lección 3: Origen','Pregunta de dónde viene alguien y expresa el origen.','D’où viens-tu? pregunta el origen; venir se combina aquí con de/du según el país.',[u2[5].id,u2[6].id],[u2[2].id,u2[3].id],[order(u2[2].id,'Recuerda «¿Cómo te llamas?».',['t’appelles','Comment','tu'],['Comment','tu','t’appelles']),tr(u2[3].id,'Recuerda «nombre».','nom'),tr(u2[5].id,'Traduce «de dónde».','d’où'),fill(u2[6].id,'Completa: Je ___ du Nicaragua.','viens'),order(u2[5].id,'Ordena: «¿De dónde vienes?».',['viens','tu','D’où'],['D’où','viens','tu'])]),lesson('Lección 4: Dónde vives','Expresa residencia con habiter y à.','Habiter expresa residencia; à se usa normalmente delante de nombres de ciudades.',[u2[7].id,u2[8].id],[u2[6].id],[fill(u2[6].id,'Recuerda: Je ___ du Nicaragua.','viens'),tr(u2[7].id,'Traduce «vivir / residir».','habiter'),fill(u2[7].id,'Completa: J’___ à Managua.','habite'),order(u2[8].id,'Ordena: «Vivo en Managua».',['Managua','habite','J’','à'],['J’','habite','à','Managua'])]),lesson('Lección 5: Ciudades y países','Distingue ville y pays y recupera el origen y residencia.','Ville significa ciudad y pays significa país; en francés, en se usa con determinados nombres de países y lugares.',[u2[9].id,u2[10].id,u2[11].id],[u2[5].id,u2[7].id],[tr(u2[5].id,'Recuerda «de dónde».','d’où'),tr(u2[7].id,'Recuerda «vivir / residir».','habiter'),mc(u2[10].id,'¿Qué significa ville?',['ciudad','país','nombre'],0),mc(u2[11].id,'¿Qué significa pays?',['familia','país','ciudad'],1),fill(u2[9].id,'Completa: Je vis ___ France.','en')])];
const u3Lessons=[lesson('Lección 1: La familia','Reconoce famille y los familiares más cercanos.','Famille es un sustantivo femenino; mère y père designan a los padres.',[u3[0].id,u3[1].id,u3[2].id],[],[mc(u3[0].id,'¿Qué significa famille?',['familia','madre','hija'],0),tr(u3[1].id,'Traduce «madre».','mère'),tr(u3[2].id,'Traduce «padre».','père')]),lesson('Lección 2: Hermanos','Habla de frère y sœur y recupera los nombres de familia.','Frère es masculino y sœur femenino; los artículos y posesivos se ajustan al género del sustantivo.',[u3[3].id,u3[4].id],[u3[0].id,u3[1].id],[mc(u3[0].id,'Recuerda «familia».',['familia','padre','hermana'],0),tr(u3[1].id,'Recuerda «madre».','mère'),tr(u3[3].id,'Traduce «hermano».','frère'),tr(u3[4].id,'Traduce «hermana».','sœur'),mc(u3[4].id,'¿Cuál significa «hermana»?',['frère','sœur','fils'],1)]),lesson('Lección 3: Hijos','Distingue enfant, fils y fille en contextos familiares.','Enfant puede referirse a un hijo o hija; fils especifica hijo varón y fille especifica hija.',[u3[5].id,u3[6].id,u3[7].id],[u3[3].id,u3[4].id],[tr(u3[3].id,'Recuerda «hermano».','frère'),tr(u3[4].id,'Recuerda «hermana».','sœur'),mc(u3[5].id,'¿Qué significa enfant?',['hijo / hija, niño / niña según contexto','padre','hermano'],0),tr(u3[6].id,'Traduce «hijo».','fils'),tr(u3[7].id,'Traduce «hija».','fille')]),lesson('Lección 4: Posesivos singulares','Usa mon y ma con familiares singulares.','Mon acompaña aquí a un sustantivo masculino singular; ma a uno femenino singular.',[u3[8].id,u3[9].id],[u3[3].id,u3[4].id],[tr(u3[3].id,'Recuerda «hermano».','frère'),tr(u3[4].id,'Recuerda «hermana».','sœur'),mc(u3[8].id,'¿Qué completa «___ frère»?',['mon','ma','mes'],0),mc(u3[9].id,'¿Qué completa «___ sœur»?',['mon','ma','mes'],1),order(u3[8].id,'Ordena: «Mi hermano está aquí».',['frère','ici','Mon','est'],['Mon','frère','est','ici'])]),lesson('Lección 5: Posesivo plural y familia','Usa mes y parents para presentar a la familia.','Mes acompaña sustantivos plurales; parents significa padres y suele aparecer con un posesivo plural.',[u3[10].id,u3[11].id],[u3[8].id,u3[9].id],[mc(u3[8].id,'Recuerda «mon».',['mon','ma','mes'],0),mc(u3[9].id,'Recuerda «ma».',['mon','ma','mes'],1),mc(u3[10].id,'¿Qué significa mes?',['mi','mis','mío'],1),tr(u3[11].id,'Traduce «padres».','parents'),fill(u3[11].id,'Completa: Mes ___ sont ici.','parents')])];
const unit1={unitNumber:1,id:'fr_a1_u1',title:'Unidad 1: Saludos y primeras interacciones',desc:'Saluda, se despide, pide con cortesía y construye intercambios básicos con je, tu y être.',grammar:'Bonjour, salut y bonsoir cubren saludos frecuentes; je/tu y être permiten presentaciones mínimas.',trap:{title:'Salut no equivale siempre a un registro neutro',detail:'Salut es informal y puede servir para saludar o despedirse. En situaciones formales, bonjour y au revoir son opciones más seguras.'},vocab:u1,lessons:u1Lessons,exercises:[mc(u1[0].id,'¿Qué significa bonjour?',['hola / buenos días','adiós','gracias'],0),mc(u1[1].id,'¿Cuál es informal?',['bonjour','salut','bonsoir'],1),tr(u1[2].id,'Traduce «buenas tardes».','bonsoir'),tr(u1[3].id,'Traduce «adiós».','au revoir'),mc(u1[4].id,'¿Qué significa merci?',['gracias','por favor','perdón'],0),mc(u1[5].id,'¿Qué respondes a merci?',['de rien','bonjour','au revoir'],0),tr(u1[6].id,'Traduce «por favor».','s’il vous plaît'),mc(u1[7].id,'¿Qué significa excusez-moi?',['disculpe / perdón','de nada','buenos días'],0),mc(u1[8].id,'¿Qué significa je?',['yo','tú','él'],0),mc(u1[9].id,'¿Qué significa tu?',['yo','tú','ella'],1),fill(u1[10].id,'Completa: Je ___ Luis.','suis'),fill(u1[11].id,'Completa: Ça ___ bien.','va'),order(u1[11].id,'Ordena: «¿Qué tal?».',['va','Ça'],['Ça','va']),order(u1[8].id,'Ordena: «Yo soy Luis».',['Luis','suis','Je'],['Je','suis','Luis']),tr(u1[0].id,'Traduce «hola».','bonjour')]};
const unit2={unitNumber:2,id:'fr_a1_u2',title:'Unidad 2: Nombre, origen y residencia',desc:'Pregunta el nombre, expresa de dónde vienes y di dónde vives.',grammar:'Comment tu t’appelles? pregunta el nombre; venir expresa origen y habiter + à expresa residencia en una ciudad.',trap:{title:'D’où y où no cumplen la misma función',detail:'D’où pregunta procedencia («de dónde»); à indica destino o residencia en una ciudad en estos ejemplos.'},vocab:u2,lessons:u2Lessons,exercises:[mc(u2[2].id,'¿Qué significa comment?',['cómo','dónde','quién'],0),fill(u2[1].id,'Completa: Je ___ appelle Luis.','m’appelle'),tr(u2[3].id,'Traduce «nombre».','nom'),tr(u2[4].id,'Traduce «nombre de pila».','prénom'),tr(u2[5].id,'Traduce «de dónde».','d’où'),fill(u2[6].id,'Completa: Je ___ du Nicaragua.','viens'),tr(u2[7].id,'Traduce «vivir / residir».','habiter'),fill(u2[7].id,'Completa: J’___ à Managua.','habite'),fill(u2[8].id,'Completa: J’habite ___ Managua.','à'),fill(u2[9].id,'Completa: Je vis ___ France.','en'),mc(u2[10].id,'¿Qué significa ville?',['ciudad','país','familia'],0),mc(u2[11].id,'¿Qué significa pays?',['nombre','país','ciudad'],1),order(u2[2].id,'Ordena: «¿Cómo te llamas?».',['t’appelles','Comment','tu'],['Comment','tu','t’appelles']),order(u2[8].id,'Ordena: «Vivo en Managua».',['Managua','habite','J’','à'],['J’','habite','à','Managua'])]};
const unit3={unitNumber:3,id:'fr_a1_u3',title:'Unidad 3: La familia y los posesivos',desc:'Habla de familiares cercanos y usa mon, ma y mes para describir tu familia.',grammar:'Mon acompaña sustantivos masculinos singulares, ma femeninos singulares y mes sustantivos plurales.',trap:{title:'El posesivo depende del sustantivo',detail:'Mon frère, ma sœur y mes parents muestran tres formas que deben aprenderse con el género y el número del sustantivo.'},vocab:u3,lessons:u3Lessons,exercises:[mc(u3[0].id,'¿Qué significa famille?',['familia','padre','hermana'],0),tr(u3[1].id,'Traduce «madre».','mère'),tr(u3[2].id,'Traduce «padre».','père'),tr(u3[3].id,'Traduce «hermano».','frère'),tr(u3[4].id,'Traduce «hermana».','sœur'),mc(u3[5].id,'¿Qué significa enfant?',['hijo / hija, niño / niña según contexto','padre','hermano'],0),tr(u3[6].id,'Traduce «hijo».','fils'),tr(u3[7].id,'Traduce «hija».','fille'),mc(u3[8].id,'¿Qué completa «___ frère»?',['mon','ma','mes'],0),mc(u3[9].id,'¿Qué completa «___ sœur»?',['mon','ma','mes'],1),mc(u3[10].id,'¿Qué significa mes?',['mi','mis','mío'],1),tr(u3[11].id,'Traduce «padres».','parents'),order(u3[8].id,'Ordena: «Mi hermano está aquí».',['frère','ici','Mon','est'],['Mon','frère','est','ici']),fill(u3[11].id,'Completa: Mes ___ sont ici.','parents')]};
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};root.GUARDI_CURRICULUM_BLOCKS['fr']=root.GUARDI_CURRICULUM_BLOCKS['fr']||{};root.GUARDI_CURRICULUM_BLOCKS['fr'].A1=root.GUARDI_CURRICULUM_BLOCKS['fr'].A1||{};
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

completeFrenchA1LessonExercises([unit1,unit2,unit3]);
root.GUARDI_CURRICULUM_BLOCKS['fr'].A1['01-03']={units:[unit1,unit2,unit3]};
})(typeof window!=='undefined'?window:globalThis);
