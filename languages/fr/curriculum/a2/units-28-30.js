(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const tr=(w,prompt)=>({vocabId:w.id,type:'translate_es_target',prompt,answer:w.target,answerLanguage:'fr',explanation:'Traduce al francés.'});
const mc=(w,d1,d2)=>({vocabId:w.id,type:'mc',prompt:'¿Qué significa «'+w.target+'»?',options:[w.esp,d1,d2],answer:0,explanation:'Práctica de vocabulario pendiente de revisión.'});
const fill=(w)=>({vocabId:w.id,type:'fill',prompt:'Completa con la expresión francesa para «'+w.esp+'»: ___',answer:w.target,acceptedAnswers:[w.target],answerLanguage:'fr',explanation:'Completa con la expresión francesa adecuada.'});
const order=(w)=>{const correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:w.id,type:'order',prompt:'Ordena las palabras para expresar «'+w.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye la frase con los tokens disponibles.'};};
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});
const makeUnit=(number,title,desc,grammar,trap,vocab,defs)=>{
 const lessons=defs.map(d=>{
  const vocabIds=d.fresh.map(i=>vocab[i].id),reviewVocabIds=d.review.map(i=>vocab[i].id);
  return lesson(d.title,d.objective,d.grammar,vocabIds,reviewVocabIds,[
   ...d.fresh.map(i=>tr(vocab[i],'Practica «'+vocab[i].esp+'».')),
   ...d.review.map(i=>tr(vocab[i],'Recupera «'+vocab[i].esp+'» sin mirar.'))
  ]);
 });
 const exercises=[
  ...[0,1,2,3].map(i=>tr(vocab[i],'Traduce «'+vocab[i].esp+'».')),
  mc(vocab[4],vocab[5].esp,vocab[6].esp),
  mc(vocab[5],vocab[6].esp,vocab[7].esp),
  mc(vocab[6],vocab[7].esp,vocab[8].esp),
  ...[4,7,8,11].map(i=>fill(vocab[i])),
  ...[0,3,6,9].map(i=>order(vocab[i]))
 ];
 return {unitNumber:number,id:'fr_a2_u'+number,title,desc,grammar,trap,vocab,lessons,exercises};
};
const u28=[
v('fr_a2_u28_v01','un accident','un accidente','Il y a eu un accident près de l’école.','Hubo un accidente cerca de la escuela.'),
v('fr_a2_u28_v02','une urgence','una urgencia','C’est une urgence, appelez les secours.','Es una urgencia, llame a los servicios de emergencia.'),
v('fr_a2_u28_v03','une blessure','una herida / lesión','Il a une blessure à la main.','Tiene una herida en la mano.'),
v('fr_a2_u28_v04','un blessé','un herido','Un blessé attend l’ambulance.','Un herido espera la ambulancia.'),
v('fr_a2_u28_v05','les secours','los servicios de emergencia','Les secours arrivent rapidement.','Los servicios de emergencia llegan rápidamente.'),
v('fr_a2_u28_v06','une ambulance','una ambulancia','Une ambulance transporte le patient.','Una ambulancia transporta al paciente.'),
v('fr_a2_u28_v07','un pompier','un bombero','Le pompier aide la famille.','El bombero ayuda a la familia.'),
v('fr_a2_u28_v08','un pansement','una venda / tirita','Il faut mettre un pansement sur la coupure.','Hay que poner una tirita sobre el corte.'),
v('fr_a2_u28_v09','une trousse de secours','un botiquín','La trousse de secours est dans la voiture.','El botiquín está en el coche.'),
v('fr_a2_u28_v10','appeler les secours','llamar a emergencias','Il faut appeler les secours immédiatement.','Hay que llamar a emergencias inmediatamente.'),
v('fr_a2_u28_v11','protéger','proteger','Protégez la personne du froid.','Proteja a la persona del frío.'),
v('fr_a2_u28_v12','prévenir','avisar','Prévenez les secours sans attendre.','Avise a los servicios de emergencia sin esperar.')
];
const unit28=makeUnit(28,'Accidentes, urgencias y primeros auxilios','Describe un accidente, identifica a las personas y servicios que intervienen y comprende instrucciones básicas de primeros auxilios.','Il faut + infinitif expresa una acción necesaria: il faut appeler les secours. El imperativo permite dar instrucciones directas: protégez, prévenez. Prévenir quelqu’un significa avisar a alguien.','Une blessure es el daño físico; un blessé es la persona herida. Les secours nombra los servicios que intervienen, mientras qu’une ambulance es un vehículo de emergencia.',u28,[
{title:'Lección 1: Accidentes y urgencias',objective:'Identifica un accidente y explica que una situación requiere atención inmediata.',grammar:'Un accident describe un suceso; une urgence indica que hay que actuar rápidamente.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Personas y servicios de ayuda',objective:'Habla de una persona herida y de quién puede ayudarla.',grammar:'Un blessé nombra a la persona herida; les secours se refiere a los servicios de emergencia.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Ambulancias y bomberos',objective:'Identifica a los profesionales y vehículos que intervienen.',grammar:'Une ambulance transporta a una persona; un pompier participa en operaciones de emergencia.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Material de primeros auxilios',objective:'Nombra material básico que se encuentra en un botiquín.',grammar:'Un pansement cubre una herida pequeña; une trousse de secours contiene material de primeros auxilios.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Avisar y proteger',objective:'Comprende instrucciones sencillas para pedir ayuda y proteger a una persona.',grammar:'Appeler les secours expresa pedir ayuda; protéger y prévenir son infinitivos que también pueden usarse en imperativo.',fresh:[9,10,11],review:[5,8]}
]);
const u29=[
v('fr_a2_u29_v01','une recette','una receta','J’ai trouvé une recette facile.','Encontré una receta fácil.'),
v('fr_a2_u29_v02','un ingrédient','un ingrediente','Il manque un ingrédient pour la sauce.','Falta un ingrediente para la salsa.'),
v('fr_a2_u29_v03','un ustensile','un utensilio','Cet ustensile sert à couper les légumes.','Este utensilio sirve para cortar las verduras.'),
v('fr_a2_u29_v04','une planche à découper','una tabla de cortar','La planche à découper est propre.','La tabla de cortar está limpia.'),
v('fr_a2_u29_v05','une poêle','una sartén','Fais chauffer la poêle.','Calienta la sartén.'),
v('fr_a2_u29_v06','une casserole','una cacerola','La casserole est sur le feu.','La cacerola está en el fuego.'),
v('fr_a2_u29_v07','une cuillère','una cuchara','Prends une cuillère en bois.','Toma una cuchara de madera.'),
v('fr_a2_u29_v08','mélanger','mezclar','Mélange les ingrédients dans un bol.','Mezcla los ingredientes en un bol.'),
v('fr_a2_u29_v09','ajouter','añadir','Ajoute un peu de sel.','Añade un poco de sal.'),
v('fr_a2_u29_v10','couper','cortar','Coupe les tomates en petits morceaux.','Corta los tomates en trozos pequeños.'),
v('fr_a2_u29_v11','faire cuire','cocinar / cocer','Fais cuire le riz pendant quinze minutes.','Cuece el arroz durante quince minutos.'),
v('fr_a2_u29_v12','faire bouillir','hervir','Fais bouillir l’eau dans une casserole.','Hierve el agua en una cacerola.')
];
const unit29=makeUnit(29,'Recetas y preparación de comidas','Comprende una receta sencilla, identifica utensilios y sigue pasos básicos para preparar un plato.','El imperativo presenta instrucciones: mélange, ajoute, coupe. Faire cuire y faire bouillir se construyen con faire + infinitivo. Les ingrédients son los productos que se combinan en una receta.','Une poêle es una sartén y une casserole es una cacerola. Faire cuire se refiere a cocinar un alimento; faire bouillir indica llevar un líquido a ebullición.',u29,[
{title:'Lección 1: Leer una receta',objective:'Identifica una receta y los ingredientes que necesita.',grammar:'Une recette explica cómo preparar un plato; un ingrédient forma parte de la preparación.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Utensilios de cocina',objective:'Reconoce utensilios y superficies para preparar alimentos.',grammar:'Un ustensile sirve para realizar una tarea; une planche à découper protege la superficie al cortar.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Ollas y cucharas',objective:'Nombra recipientes y utensilios usados al cocinar.',grammar:'Une poêle se usa para freír o saltear; une casserole sirve para calentar líquidos y alimentos.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Preparar los ingredientes',objective:'Sigue instrucciones para mezclar, añadir y cortar.',grammar:'El imperativo afirmativo da instrucciones: mélange, ajoute, coupe.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Cocinar y hervir',objective:'Comprende instrucciones sencillas sobre el tiempo y el modo de cocción.',grammar:'Faire cuire indica cocinar; faire bouillir indica hervir un líquido.',fresh:[9,10,11],review:[5,8]}
]);
const u30=[
v('fr_a2_u30_v01','une présentation','una presentación','Ma présentation dure cinq minutes.','Mi presentación dura cinco minutos.'),
v('fr_a2_u30_v02','un exposé','una exposición oral','Je prépare un exposé sur les animaux.','Preparo una exposición oral sobre los animales.'),
v('fr_a2_u30_v03','une introduction','una introducción','L’introduction présente le sujet.','La introducción presenta el tema.'),
v('fr_a2_u30_v04','une conclusion','una conclusión','La conclusion résume les idées principales.','La conclusión resume las ideas principales.'),
v('fr_a2_u30_v05','un public','un público','Le public écoute attentivement.','El público escucha atentamente.'),
v('fr_a2_u30_v06','un support visuel','un apoyo visual','J’utilise un support visuel simple.','Utilizo un apoyo visual sencillo.'),
v('fr_a2_u30_v07','une diapositive','una diapositiva','La première diapositive présente le plan.','La primera diapositiva presenta el esquema.'),
v('fr_a2_u30_v08','présenter','presentar','Je vais présenter mon projet.','Voy a presentar mi proyecto.'),
v('fr_a2_u30_v09','décrire','describir','Je peux décrire le problème.','Puedo describir el problema.'),
v('fr_a2_u30_v10','illustrer','ilustrar','Cette image illustre mon idée.','Esta imagen ilustra mi idea.'),
v('fr_a2_u30_v11','résumer','resumir','Je vais résumer les points importants.','Voy a resumir los puntos importantes.'),
v('fr_a2_u30_v12','prendre la parole','tomar la palabra','Elle prend la parole devant la classe.','Ella toma la palabra frente a la clase.')
];
const unit30=makeUnit(30,'Presentaciones y exposiciones sencillas','Organiza una presentación breve, identifica sus partes y explica ideas ante un grupo.','Une présentation suele incluir une introduction y une conclusion. Présenter, décrire, illustrer y résumer son verbos en -er. Prendre la parole es una expresión fija para comenzar a hablar ante un grupo.','Un exposé es una exposición oral; une présentation puede incluir también imágenes o diapositivas. Une conclusion cierra la exposición y resume las ideas principales.',u30,[
{title:'Lección 1: Presentaciones y exposiciones',objective:'Distingue una presentación breve de una exposición oral.',grammar:'Une présentation puede ser oral o visual; un exposé es una intervención organizada sobre un tema.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Introducción y conclusión',objective:'Reconoce las partes inicial y final de una presentación.',grammar:'Une introduction abre el tema; une conclusion cierra y resume las ideas.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Hablar ante un público',objective:'Identifica al público y los apoyos visuales de una exposición.',grammar:'Un public es el grupo que escucha; un support visuel ayuda a comprender la explicación.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Presentar y describir',objective:'Explica cómo presentar un proyecto y describir una idea.',grammar:'Présenter y décrire son infinitivos que permiten explicar información de manera organizada.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Ilustrar y resumir',objective:'Usa imágenes para ilustrar una idea y resume los puntos principales.',grammar:'Illustrer ayuda a hacer una idea más clara; résumer recoge lo esencial; prendre la parole indica comenzar a hablar ante el grupo.',fresh:[9,10,11],review:[5,8]}
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.fr=root.GUARDI_CURRICULUM_BLOCKS.fr||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.A2=root.GUARDI_CURRICULUM_BLOCKS.fr.A2||{};

function completeFrenchA2LessonExercises(units) {
  const types = ['mc', 'translate_es_target', 'fill', 'order'];
  for (const unit of units) {
    const byId = new Map(unit.vocab.map(word => [word.id, word]));
    for (const lesson of unit.lessons || []) {
      const exercises = Array.isArray(lesson.exercises) ? lesson.exercises : [];
      const prompts = new Set(exercises.map(exercise => exercise.prompt));
      const ids = [...new Set([...(lesson.vocabIds || []), ...(lesson.reviewVocabIds || [])])];
      const words = ids.map(id => byId.get(id)).filter(Boolean);
      for (const word of unit.vocab) {
        if (words.length >= 4) break;
        if (!words.some(item => item.id === word.id)) words.push(word);
      }
      if (!words.length) throw new Error(unit.id + ' ' + lesson.title + ': no vocabulary for lesson exercises');
      const counts = Object.fromEntries(types.map(type => [type, exercises.filter(item => item.type === type).length]));
      let added = 0;
      while (exercises.length < 12 && added < 12) {
        const type = types.slice().sort((a, b) => counts[a] - counts[b] || types.indexOf(a) - types.indexOf(b))[0];
        const candidates = words.filter(word => !exercises.some(item => item.type === type && item.vocabId === word.id));
        if (!candidates.length) {
          counts[type] = 999;
          if (types.every(item => counts[item] === 999)) break;
          continue;
        }
        const word = candidates[0];
        const distractors = unit.vocab.filter(item => item.id !== word.id && item.esp !== word.esp);
        const options = [word.esp, distractors[0]?.esp || 'otra expresión', distractors[1]?.esp || 'otra palabra'];
        const sentence = word.ex || word.target;
        const tokens = sentence.replace(/[.!?¿¡]/g, '').trim().split(/\s+/).filter(Boolean);
        const promptsByType = {
          mc: 'Práctica A2: ¿qué significa «' + word.target + '»?',
          translate_es_target: 'Traduce al francés la expresión «' + word.esp + '» en contexto.',
          fill: 'Completa la expresión francesa correspondiente a «' + word.esp + '»: ___',
          order: 'Reconstruye el ejemplo francés que expresa «' + word.esp + '».'
        };
        let prompt = promptsByType[type];
        if (prompts.has(prompt)) prompt += ' (repaso de esta lección)';
        if (prompts.has(prompt)) prompt += ' ' + word.id;
        let exercise;
        if (type === 'mc') {
          exercise = {vocabId:word.id,type,prompt,options,answer:0,explanation:'Comprueba el significado del vocabulario trabajado en esta lección.'};
        } else if (type === 'translate_es_target') {
          exercise = {vocabId:word.id,type,prompt,answer:word.target,answerLanguage:'fr',explanation:'Recupera la expresión francesa a partir de su significado en español.'};
        } else if (type === 'fill') {
          exercise = {vocabId:word.id,type,prompt,answer:word.target,acceptedAnswers:[word.target],answerLanguage:'fr',explanation:'Completa con la forma francesa estudiada.'};
        } else {
          exercise = {vocabId:word.id,type,prompt,words:tokens.slice().reverse(),correctOrder:tokens,explanation:'Reconstruye el ejemplo francés de esta lección.'};
        }
        exercises.push(exercise);
        prompts.add(prompt);
        counts[type]++;
        added++;
      }
      if (exercises.length !== 12) {
        throw new Error(unit.id + ' ' + lesson.title + ': expected 12 lesson exercises, got ' + exercises.length);
      }
      lesson.exercises = exercises;
    }
  }
}

completeFrenchA2LessonExercises([unit28,unit29,unit30]);
root.GUARDI_CURRICULUM_BLOCKS.fr.A2['28-30']={units:[unit28,unit29,unit30]};
})(typeof window!=='undefined'?window:globalThis);
