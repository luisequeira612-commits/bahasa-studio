(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const mc=(vocabId,prompt,options,answer)=>({vocabId,type:'mc',prompt,options,answer,explanation:'Práctica estructural; pendiente de cotejo lingüístico.'});
const order=(vocabId,prompt,words,correctOrder)=>({vocabId,type:'order',prompt,words,correctOrder,explanation:'Construye la frase con los tokens disponibles.'});
const tr=(vocabId,prompt,answer)=>({vocabId,type:'translate_es_target',prompt,answer,answerLanguage:'fr',explanation:'Traduce al francés.'});
const fill=(vocabId,prompt,answer)=>({vocabId,type:'fill',prompt,answer,acceptedAnswers:[answer],answerLanguage:'fr',explanation:'Completa la frase con la forma francesa adecuada.'});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});
const makeLessons=(u,topic,descs)=>[
lesson('Lección 1: '+descs[0][0],descs[0][1],descs[0][2],[u[0].id,u[1].id,u[2].id],[],[tr(u[0].id,'Traduce «'+u[0].esp+'».',u[0].target),mc(u[1].id,'¿Qué significa '+u[1].target+'?',[u[1].esp,u[0].esp,'gracias'],0),tr(u[2].id,'Traduce «'+u[2].esp+'».',u[2].target)]),
lesson('Lección 2: '+descs[1][0],descs[1][1],descs[1][2],[u[3].id,u[4].id],[u[0].id,u[2].id],[tr(u[0].id,'Repasa «'+u[0].esp+'».',u[0].target),tr(u[2].id,'Repasa «'+u[2].esp+'».',u[2].target),tr(u[3].id,'Traduce «'+u[3].esp+'».',u[3].target),fill(u[4].id,'Completa con «'+u[4].esp+'»: ___ .',u[4].target)]),
lesson('Lección 3: '+descs[2][0],descs[2][1],descs[2][2],[u[5].id,u[6].id,u[7].id],[u[3].id,u[4].id],[tr(u[3].id,'Repasa «'+u[3].esp+'».',u[3].target),tr(u[4].id,'Repasa «'+u[4].esp+'».',u[4].target),tr(u[5].id,'Traduce «'+u[5].esp+'».',u[5].target),mc(u[6].id,'¿Qué significa '+u[6].target+'?',[u[6].esp,'casa','agua'],0),fill(u[7].id,'Completa con «'+u[7].esp+'»: ___ .',u[7].target)]),
lesson('Lección 4: '+descs[3][0],descs[3][1],descs[3][2],[u[8].id,u[9].id],[u[5].id,u[7].id],[tr(u[5].id,'Repasa «'+u[5].esp+'».',u[5].target),tr(u[7].id,'Repasa «'+u[7].esp+'».',u[7].target),tr(u[8].id,'Traduce «'+u[8].esp+'».',u[8].target),order(u[9].id,'Ordena una frase con '+u[9].target+'.',[u[9].target,'Je','vois'],['Je','vois',u[9].target])]),
lesson('Lección 5: '+descs[4][0],descs[4][1],descs[4][2],[u[10].id,u[11].id],[u[8].id,u[9].id],[tr(u[8].id,'Repasa «'+u[8].esp+'».',u[8].target),tr(u[9].id,'Repasa «'+u[9].esp+'».',u[9].target),mc(u[10].id,'¿Qué significa '+u[10].target+'?',[u[10].esp,'mañana','noche'],0),fill(u[11].id,'Completa con «'+u[11].esp+'»: ___ .',u[11].target),tr(u[11].id,'Traduce «'+u[11].esp+'».',u[11].target)])
];
const u7=[
v('fr_a1_u7_v01','magasin','tienda','Je vais au magasin.','Voy a la tienda.'),
v('fr_a1_u7_v02','marché','mercado','Je vais au marché.','Voy al mercado.'),
v('fr_a1_u7_v03','prix','precio','Quel est le prix ?','¿Cuál es el precio?'),
v('fr_a1_u7_v04','combien','cuánto / cuántos','Combien ça coûte ?','¿Cuánto cuesta?'),
v('fr_a1_u7_v05','cher','caro','C’est trop cher.','Es demasiado caro.'),
v('fr_a1_u7_v06','acheter','comprar','Je veux acheter du pain.','Quiero comprar pan.'),
v('fr_a1_u7_v07','payer','pagar','Je peux payer ici.','Puedo pagar aquí.'),
v('fr_a1_u7_v08','argent','dinero','J’ai de l’argent.','Tengo dinero.'),
v('fr_a1_u7_v09','carte','tarjeta / mapa','Je paie par carte.','Pago con tarjeta.'),
v('fr_a1_u7_v10','taille','talla / tamaño','Quelle taille ?','¿Qué talla?'),
v('fr_a1_u7_v11','robe','vestido','Cette robe est jolie.','Este vestido es bonito.'),
v('fr_a1_u7_v12','chaussures','zapatos','Mes chaussures sont neuves.','Mis zapatos son nuevos.')
];
const u8=[
v('fr_a1_u8_v01','ville','ciudad','J’habite dans une ville.','Vivo en una ciudad.'),
v('fr_a1_u8_v02','rue','calle','La rue est longue.','La calle es larga.'),
v('fr_a1_u8_v03','place','plaza','La place est grande.','La plaza es grande.'),
v('fr_a1_u8_v04','gare','estación de tren','La gare est ici.','La estación está aquí.'),
v('fr_a1_u8_v05','bus','autobús','Je prends le bus.','Tomo el autobús.'),
v('fr_a1_u8_v06','métro','metro','Le métro est rapide.','El metro es rápido.'),
v('fr_a1_u8_v07','billet','billete','J’ai un billet.','Tengo un billete.'),
v('fr_a1_u8_v08','aller','ir','Je vais à la gare.','Voy a la estación.'),
v('fr_a1_u8_v09','tourner','girar','Il faut tourner ici.','Hay que girar aquí.'),
v('fr_a1_u8_v10','gauche','izquierda','Tournez à gauche.','Gire a la izquierda.'),
v('fr_a1_u8_v11','droite','derecha','Tournez à droite.','Gire a la derecha.'),
v('fr_a1_u8_v12','près','cerca','La gare est près d’ici.','La estación está cerca de aquí.')
];
const u9=[
v('fr_a1_u9_v01','météo','tiempo meteorológico','La météo est bonne.','El tiempo está bueno.'),
v('fr_a1_u9_v02','soleil','sol','Il y a du soleil.','Hay sol.'),
v('fr_a1_u9_v03','pluie','lluvia','La pluie commence.','Empieza la lluvia.'),
v('fr_a1_u9_v04','vent','viento','Il y a du vent.','Hace viento.'),
v('fr_a1_u9_v05','chaud','caliente / calor','Il fait chaud.','Hace calor.'),
v('fr_a1_u9_v06','froid','frío','Il fait froid.','Hace frío.'),
v('fr_a1_u9_v07','saison','estación del año','Quelle est ta saison préférée ?','¿Cuál es tu estación favorita?'),
v('fr_a1_u9_v08','printemps','primavera','Au printemps, il fait doux.','En primavera, el clima es templado.'),
v('fr_a1_u9_v09','été','verano','En été, il fait chaud.','En verano, hace calor.'),
v('fr_a1_u9_v10','automne','otoño','En automne, il y a du vent.','En otoño, hace viento.'),
v('fr_a1_u9_v11','hiver','invierno','En hiver, il fait froid.','En invierno, hace frío.'),
v('fr_a1_u9_v12','parapluie','paraguas','J’ai un parapluie.','Tengo un paraguas.')
];
const lessons7=makeLessons(u7,'shopping',[
['En tiendas y mercados','Reconoce lugares donde comprar y pregunta por precios.','Magasin y marché nombran lugares de compra; prix permite preguntar por el coste.'],
['Preguntar el precio','Usa combien y cher para preguntar cuánto cuesta algo.','Combien pregunta por cantidad o precio; cher expresa que algo cuesta mucho.'],
['Comprar y pagar','Expresa acciones sencillas de compra y pago.','Acheter y payer son verbos en infinitivo; argent nombra el dinero.'],
['Tarjeta y talla','Reconoce medios de pago y pregunta por la talla.','Carte puede significar tarjeta o mapa según el contexto; taille se usa para la talla.'],
['Ropa y calzado','Nombra prendas y objetos básicos de vestir.','Robe es un vestido y chaussures son zapatos; el número plural de chaussures es fijo en este uso.']
]);
const lessons8=makeLessons(u8,'city',[
['La ciudad y sus calles','Reconoce ville, rue y place para describir el entorno.','Ville nombra una ciudad; rue una calle y place una plaza o espacio público.'],
['La estación y el autobús','Identifica lugares y medios de transporte.','Gare es estación de tren; bus es autobús y métro es metro.'],
['Moverse por la ciudad','Usa aller para expresar desplazamiento y billet para viajar.','Aller es un verbo irregular; billet puede ser un billete de transporte.'],
['Indicaciones sencillas','Reconoce tourner y las direcciones gauche y droite.','Tourner significa girar; gauche y droite indican izquierda y derecha.'],
['Ubicación cercana','Usa près para indicar proximidad.','Près suele aparecer con de para expresar que algo está cerca de un lugar.']
]);
const lessons9=makeLessons(u9,'weather',[
['El tiempo','Reconoce météo, soleil y pluie al hablar del clima.','Météo se refiere al pronóstico o estado del tiempo; soleil es sol y pluie es lluvia.'],
['Viento y temperatura','Describe condiciones con vent, chaud y froid.','Il y a du vent expresa que hace viento; il fait chaud/froid describe la temperatura.'],
['Las estaciones','Reconoce saison y las estaciones printemps y été.','Saison nombra una estación del año; printemps es primavera y été es verano.'],
['Otoño e invierno','Distingue automne e hiver en frases sobre el clima.','Automne es otoño e hiver es invierno; se usan con en para situar una estación.'],
['Prepararse para la lluvia','Nombra un objeto útil cuando llueve.','Parapluie significa paraguas y puede aparecer con avoir.']
]);
const unit=(n,id,title,desc,grammar,trap,words,lessons)=>({unitNumber:n,id,title,desc,grammar,trap,vocab:words,lessons,exercises:[
tr(words[0].id,'Traduce «'+words[0].esp+'».',words[0].target),
tr(words[1].id,'Traduce «'+words[1].esp+'».',words[1].target),
mc(words[2].id,'¿Qué significa '+words[2].target+'?',[words[2].esp,words[0].esp,'agua'],0),
tr(words[3].id,'Traduce «'+words[3].esp+'».',words[3].target),
fill(words[4].id,'Completa con «'+words[4].esp+'»: ___ .',words[4].target),
tr(words[5].id,'Traduce «'+words[5].esp+'».',words[5].target),
mc(words[6].id,'¿Qué significa '+words[6].target+'?',[words[6].esp,'casa','noche'],0),
fill(words[7].id,'Completa con «'+words[7].esp+'»: ___ .',words[7].target),
tr(words[8].id,'Traduce «'+words[8].esp+'».',words[8].target),
tr(words[9].id,'Traduce «'+words[9].esp+'».',words[9].target),
order(words[10].id,'Ordena una frase con '+words[10].target+'.',[words[10].target,'Je','vois'],['Je','vois',words[10].target]),
tr(words[11].id,'Traduce «'+words[11].esp+'».',words[11].target),
order(words[3].id,'Ordena: «Je vais».',['vais','Je'],['Je','vais']),
order(words[5].id,'Ordena: «Je veux».',['veux','Je'],['Je','veux']),
order(words[7].id,'Ordena: «J’ai».',['ai','J’'],['J’','ai'])
]});
const unit7=unit(7,'fr_a1_u7','Unidad 7: Compras y ropa','Pregunta por precios, compra productos y reconoce prendas básicas.','Magasin, marché y prix permiten iniciar compras; combien y cher sirven para preguntar por coste; acheter y payer expresan acciones.',{title:'Carte tiene varios sentidos',detail:'Carte puede referirse a una tarjeta de pago o a un mapa; aquí se presenta en el contexto de pagar.'},u7,lessons7);
const unit8=unit(8,'fr_a1_u8','Unidad 8: La ciudad y el transporte','Nombra lugares de la ciudad, medios de transporte y direcciones básicas.','Ville, rue y place describen el entorno; gare, bus, métro y billet se relacionan con desplazamientos; gauche y droite indican dirección.',{title:'Gauche y droite se confunden fácilmente',detail:'Gauche significa izquierda y droite significa derecha; conviene practicarlas en pares.'},u8,lessons8);
const unit9=unit(9,'fr_a1_u9','Unidad 9: El tiempo y las estaciones','Describe el tiempo meteorológico y nombra las estaciones del año.','Météo, soleil, pluie y vent nombran condiciones; chaud y froid describen temperatura; las estaciones se usan con en.',{title:'Météo no es una estación del año',detail:'Météo se refiere al tiempo atmosférico; saison se refiere a una estación del año.'},u9,lessons9);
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

completeFrenchA1LessonExercises([unit7,unit8,unit9]);
root.GUARDI_CURRICULUM_BLOCKS.fr.A1['07-09']={units:[unit7,unit8,unit9]};
})(typeof window!=='undefined'?window:globalThis);
