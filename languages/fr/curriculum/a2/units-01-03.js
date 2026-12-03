(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const tr=(w,prompt,answer)=>({vocabId:w.id,type:'translate_es_target',prompt,answer,answerLanguage:'fr',explanation:'Traduce al francés.'});
const mc=(w,d1,d2)=>({vocabId:w.id,type:'mc',prompt:'¿Qué significa «'+w.target+'»?',options:[w.esp,d1,d2],answer:0,explanation:'Práctica de vocabulario pendiente de revisión.'});
const fill=(w)=>({vocabId:w.id,type:'fill',prompt:'Completa con la expresión francesa para «'+w.esp+'»: ___',answer:w.target,acceptedAnswers:[w.target],answerLanguage:'fr',explanation:'Completa con la expresión francesa adecuada.'});
const order=(w)=>{const correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:w.id,type:'order',prompt:'Ordena: «'+w.ex+'»',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye la frase con los tokens disponibles.'};};
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});
const u1=[
v('fr_a2_u1_v01','se préparer','prepararse / arreglarse','Je me prépare avant de sortir.','Me preparo antes de salir.'),
v('fr_a2_u1_v02','se dépêcher','darse prisa','Nous nous dépêchons le matin.','Nos damos prisa por la mañana.'),
v('fr_a2_u1_v03','prendre son temps','tomarse su tiempo','Le dimanche, je prends mon temps.','Los domingos me tomo mi tiempo.'),
v('fr_a2_u1_v04','d\'habitude','normalmente','D\'habitude, elle prend le bus.','Normalmente, ella toma el autobús.'),
v('fr_a2_u1_v05','souvent','a menudo','Il travaille souvent à la maison.','Él trabaja a menudo en casa.'),
v('fr_a2_u1_v06','rarement','rara vez','Je mange rarement au restaurant.','Rara vez como en un restaurante.'),
v('fr_a2_u1_v07','de temps en temps','de vez en cuando','De temps en temps, nous cuisinons ensemble.','De vez en cuando cocinamos juntos.'),
v('fr_a2_u1_v08','tous les deux jours','cada dos días','Je fais du sport tous les deux jours.','Hago deporte cada dos días.'),
v('fr_a2_u1_v09','faire le ménage','hacer la limpieza','Nous faisons le ménage le samedi.','Hacemos la limpieza los sábados.'),
v('fr_a2_u1_v10','prendre une pause','tomarse un descanso','Elle prend une pause à midi.','Ella se toma un descanso al mediodía.'),
v('fr_a2_u1_v11','être en avance','llegar temprano','Aujourd\'hui, je suis en avance.','Hoy llego temprano.'),
v('fr_a2_u1_v12','être en retard','llegar tarde','Le bus est en retard ce matin.','El autobús llega tarde esta mañana.')
];
const unit1={unitNumber:1,id:'fr_a2_u1',title:'Rutinas y frecuencia ampliadas',desc:'Describe hábitos, frecuencia y el orden de las actividades cotidianas.',grammar:'Los verbos pronominales llevan un pronombre que concuerda con el sujeto: je me réveille, nous nous préparons. Souvent y rarement suelen colocarse cerca del verbo conjugado; d\'habitude, de temps en temps y tous les deux jours expresan frecuencia.',trap:'No omitas el pronombre reflexivo: je me réveille significa me despierto.',vocab:u1,lessons:[lesson('Lección 1: Hábitos y verbos pronominales','Describe acciones habituales de la mañana.','El pronombre reflexivo precede al verbo conjugado y cambia según la persona.',[u1[0].id,u1[1].id,u1[2].id],[],[tr(u1[0],'Traduce «despertarse».',u1[0].target),mc(u1[1],u1[2].esp,u1[3].esp),fill(u1[2])]),lesson('Lección 2: La frecuencia de las actividades','Indica con qué frecuencia haces algo.','Souvent y rarement se colocan normalmente antes del verbo.',[u1[3].id,u1[4].id],[u1[0].id,u1[2].id],[tr(u1[0],'Repasa «despertarse».',u1[0].target),tr(u1[2],'Repasa «tomarse su tiempo».',u1[2].target),tr(u1[3],'Traduce «normalmente».',u1[3].target),mc(u1[4],u1[5].esp,u1[6].esp)]),lesson('Lección 3: Rutinas de vez en cuando','Distingue hábitos regulares de actividades ocasionales.','De temps en temps introduce una frecuencia ocasional; tous les deux jours expresa periodicidad.',[u1[5].id,u1[6].id,u1[7].id],[u1[3].id,u1[4].id],[tr(u1[3],'Repasa «normalmente».',u1[3].target),tr(u1[4],'Repasa «a menudo».',u1[4].target),tr(u1[5],'Traduce «rara vez».',u1[5].target),mc(u1[6],u1[7].esp,u1[8].esp),fill(u1[7])]),lesson('Lección 4: Tareas y pausas','Habla de tareas domésticas y descansos.','Faire le ménage y prendre une pause se conjugan con faire y prendre.',[u1[8].id,u1[9].id],[u1[5].id,u1[7].id],[tr(u1[5],'Repasa «rara vez».',u1[5].target),tr(u1[7],'Repasa «cada dos días».',u1[7].target),tr(u1[8],'Traduce «hacer la limpieza».',u1[8].target),mc(u1[9],u1[10].esp,u1[11].esp)]),lesson('Lección 5: Puntualidad y organización','Explica si llegas temprano o tarde.','Être en avance y être en retard se construyen con être.',[u1[10].id,u1[11].id],[u1[8].id,u1[9].id],[tr(u1[8],'Repasa «hacer la limpieza».',u1[8].target),tr(u1[9],'Repasa «tomarse un descanso».',u1[9].target),tr(u1[10],'Traduce «llegar temprano».',u1[10].target),mc(u1[11],u1[0].esp,u1[1].esp)])],exercises:[tr(u1[0],'Traduce «despertarse».',u1[0].target),tr(u1[1],'Traduce «darse prisa».',u1[1].target),tr(u1[2],'Traduce «tomarse su tiempo».',u1[2].target),tr(u1[3],'Traduce «normalmente».',u1[3].target),mc(u1[4],u1[5].esp,u1[6].esp),mc(u1[5],u1[6].esp,u1[7].esp),mc(u1[6],u1[7].esp,u1[8].esp),fill(u1[4]),fill(u1[7]),fill(u1[8]),fill(u1[9]),order(u1[0]),order(u1[3]),order(u1[6]),order(u1[9])]};
const u2=[
v('fr_a2_u2_v01','ranger','ordenar / guardar','Je range les livres dans l\'armoire.','Guardo los libros en el armario.'),
v('fr_a2_u2_v02','nettoyer','limpiar','Nous nettoyons la salle de bains.','Limpiamos el baño.'),
v('fr_a2_u2_v03','faire la vaisselle','lavar los platos','Je fais la vaisselle après le dîner.','Lavo los platos después de cenar.'),
v('fr_a2_u2_v04','faire la lessive','hacer la colada','Elle fait la lessive le mercredi.','Ella hace la colada los miércoles.'),
v('fr_a2_u2_v05','étendre le linge','tender la ropa','Il étend le linge sur le balcon.','Él tiende la ropa en el balcón.'),
v('fr_a2_u2_v06','repasser','planchar','Je repasse une chemise pour demain.','Plancho una camisa para mañana.'),
v('fr_a2_u2_v07','passer l\'aspirateur','pasar la aspiradora','Nous passons l\'aspirateur dans le salon.','Pasamos la aspiradora en la sala.'),
v('fr_a2_u2_v08','sortir les poubelles','sacar la basura','Tu sors les poubelles ce soir.','Tú sacas la basura esta noche.'),
v('fr_a2_u2_v09','partager les tâches','repartir las tareas','Nous partageons les tâches à la maison.','Repartimos las tareas en casa.'),
v('fr_a2_u2_v10','chacun','cada uno','Chacun prépare une partie du repas.','Cada uno prepara una parte de la comida.'),
v('fr_a2_u2_v11','en désordre','desordenado','La chambre est en désordre.','La habitación está desordenada.'),
v('fr_a2_u2_v12','propre','limpio','La cuisine est propre maintenant.','La cocina está limpia ahora.')
];
const unit2={unitNumber:2,id:'fr_a2_u2',title:'Tareas domésticas y convivencia',desc:'Explica cómo se organiza una casa y cómo se reparten las tareas.',grammar:'El imperativo afirmativo permite dar instrucciones: range ta chambre, nettoyez la cuisine. Para expresar reparto se usan chacun/chacune y ensemble. En faire la vaisselle y faire la lessive, el sustantivo forma parte de la expresión verbal.',trap:'Distingue ranger (poner en orden) de nettoyer (limpiar).',vocab:u2,lessons:[lesson('Lección 1: Ordenar y limpiar','Distingue acciones para organizar y limpiar espacios.','Ranger organiza objetos; nettoyer limpia una superficie o un espacio.',[u2[0].id,u2[1].id,u2[2].id],[],[tr(u2[0],'Traduce «ordenar / guardar».',u2[0].target),mc(u2[1],u2[2].esp,u2[3].esp),fill(u2[2])]),lesson('Lección 2: La ropa y la colada','Describe el lavado y cuidado de la ropa.','Faire la lessive, étendre le linge y repasser son expresiones de tareas.',[u2[3].id,u2[4].id],[u2[0].id,u2[2].id],[tr(u2[0],'Repasa «ordenar / guardar».',u2[0].target),tr(u2[2],'Repasa «lavar los platos».',u2[2].target),tr(u2[3],'Traduce «hacer la colada».',u2[3].target),mc(u2[4],u2[5].esp,u2[6].esp)]),lesson('Lección 3: Las tareas de la casa','Nombra tareas domésticas frecuentes.','Faire la vaisselle y passer l\'aspirateur describen acciones habituales.',[u2[5].id,u2[6].id,u2[7].id],[u2[3].id,u2[4].id],[tr(u2[3],'Repasa «hacer la colada».',u2[3].target),tr(u2[4],'Repasa «tender la ropa».',u2[4].target),tr(u2[5],'Traduce «planchar».',u2[5].target),mc(u2[6],u2[7].esp,u2[8].esp),fill(u2[7])]),lesson('Lección 4: Repartir responsabilidades','Explica cómo se distribuyen las tareas.','Partager + sustantivo expresa reparto; chacun señala a cada integrante.',[u2[8].id,u2[9].id],[u2[5].id,u2[7].id],[tr(u2[5],'Repasa «planchar».',u2[5].target),tr(u2[7],'Repasa «sacar la basura».',u2[7].target),tr(u2[8],'Traduce «repartir las tareas».',u2[8].target),mc(u2[9],u2[10].esp,u2[11].esp)]),lesson('Lección 5: El estado de una habitación','Describe orden y limpieza.','En désordre funciona como expresión adjetival; propre concuerda en género y número.',[u2[10].id,u2[11].id],[u2[8].id,u2[9].id],[tr(u2[8],'Repasa «repartir las tareas».',u2[8].target),tr(u2[9],'Repasa «cada uno».',u2[9].target),tr(u2[10],'Traduce «desordenado».',u2[10].target),mc(u2[11],u2[0].esp,u2[1].esp)])],exercises:[tr(u2[0],'Traduce «ordenar / guardar».',u2[0].target),tr(u2[1],'Traduce «limpiar».',u2[1].target),tr(u2[2],'Traduce «lavar los platos».',u2[2].target),tr(u2[3],'Traduce «hacer la colada».',u2[3].target),mc(u2[4],u2[5].esp,u2[6].esp),mc(u2[5],u2[6].esp,u2[7].esp),mc(u2[6],u2[7].esp,u2[8].esp),fill(u2[7]),fill(u2[8]),fill(u2[9]),fill(u2[11]),order(u2[0]),order(u2[3]),order(u2[6]),order(u2[9])]};
const u3=[
v('fr_a2_u3_v01','le quartier','el barrio','Mon quartier est calme le soir.','Mi barrio es tranquilo por la noche.'),
v('fr_a2_u3_v02','la mairie','el ayuntamiento','La mairie est près de la place.','El ayuntamiento está cerca de la plaza.'),
v('fr_a2_u3_v03','le bureau de poste','la oficina de correos','Le bureau de poste ouvre à neuf heures.','La oficina de correos abre a las nueve.'),
v('fr_a2_u3_v04','l\'arrêt de bus','la parada de autobús','L\'arrêt de bus est à côté de la banque.','La parada de autobús está al lado del banco.'),
v('fr_a2_u3_v05','prendre rendez-vous','concertar una cita','Je voudrais prendre rendez-vous mardi.','Quisiera concertar una cita el martes.'),
v('fr_a2_u3_v06','annuler','cancelar','Je dois annuler mon rendez-vous.','Tengo que cancelar mi cita.'),
v('fr_a2_u3_v07','déplacer','cambiar / trasladar','Nous devons déplacer le rendez-vous à jeudi.','Tenemos que cambiar la cita al jueves.'),
v('fr_a2_u3_v08','être ouvert','estar abierto','Le bureau est ouvert le samedi matin.','La oficina está abierta el sábado por la mañana.'),
v('fr_a2_u3_v09','être fermé','estar cerrado','La mairie est fermée aujourd\'hui.','El ayuntamiento está cerrado hoy.'),
v('fr_a2_u3_v10','à proximité de','cerca de','La poste est à proximité de la mairie.','Correos está cerca del ayuntamiento.'),
v('fr_a2_u3_v11','à côté de','al lado de','La pharmacie est à côté de la banque.','La farmacia está al lado del banco.'),
v('fr_a2_u3_v12','au bout de','al final de','Le café est au bout de la rue.','El café está al final de la calle.')
];
const unit3={unitNumber:3,id:'fr_a2_u3',title:'Servicios del barrio y citas',desc:'Localiza servicios, consulta horarios y organiza una cita.',grammar:'On puede expresar una acción general: ici, on peut prendre rendez-vous. Prendre rendez-vous es concertar una cita; déplacer un rendez-vous cambia su hora o fecha y annuler un rendez-vous lo cancela. Près de, à côté de y au bout de sitúan lugares.',trap:'No confundas déplacer (cambiar de lugar/fecha) con annuler (cancelar); être ouvert y être fermé concuerdan con el lugar.',vocab:u3,lessons:[lesson('Lección 1: Los servicios del barrio','Identifica servicios públicos y lugares cercanos.','Le es artículo masculino; la es femenino; l\' aparece ante vocal o h muda.',[u3[0].id,u3[1].id,u3[2].id],[],[tr(u3[0],'Traduce «el barrio».',u3[0].target),mc(u3[1],u3[2].esp,u3[3].esp),fill(u3[2])]),lesson('Lección 2: Localizar un servicio','Indica dónde se encuentra un lugar.','Près de, à proximité de, à côté de y au bout de expresan relaciones espaciales.',[u3[3].id,u3[4].id],[u3[0].id,u3[2].id],[tr(u3[0],'Repasa «el barrio».',u3[0].target),tr(u3[2],'Repasa «la oficina de correos».',u3[2].target),tr(u3[3],'Traduce «la parada de autobús».',u3[3].target),mc(u3[4],u3[5].esp,u3[6].esp)]),lesson('Lección 3: Concertar una cita','Pide una cita de forma sencilla y cortés.','Prendre rendez-vous se usa para concertar; je voudrais suaviza la petición.',[u3[5].id,u3[6].id,u3[7].id],[u3[3].id,u3[4].id],[tr(u3[3],'Repasa «la parada de autobús».',u3[3].target),tr(u3[4],'Repasa «concertar una cita».',u3[4].target),tr(u3[5],'Traduce «cancelar».',u3[5].target),mc(u3[6],u3[7].esp,u3[8].esp),fill(u3[7])]),lesson('Lección 4: Cambiar o cancelar una cita','Explica que debes cambiar o cancelar una cita.','Annuler elimina la cita; déplacer cambia su fecha u hora.',[u3[8].id,u3[9].id],[u3[5].id,u3[7].id],[tr(u3[5],'Repasa «cancelar».',u3[5].target),tr(u3[7],'Repasa «estar abierto».',u3[7].target),tr(u3[8],'Traduce «estar cerrado».',u3[8].target),mc(u3[9],u3[10].esp,u3[11].esp)]),lesson('Lección 5: Horarios y disponibilidad','Pregunta si un servicio está abierto o cerrado.','Être ouvert y être fermé concuerdan con el sujeto; on peut expresa posibilidad general.',[u3[10].id,u3[11].id],[u3[8].id,u3[9].id],[tr(u3[8],'Repasa «estar cerrado».',u3[8].target),tr(u3[9],'Repasa «cerca de».',u3[9].target),tr(u3[10],'Traduce «al lado de».',u3[10].target),mc(u3[11],u3[0].esp,u3[1].esp)])],exercises:[tr(u3[0],'Traduce «el barrio».',u3[0].target),tr(u3[1],'Traduce «el ayuntamiento».',u3[1].target),tr(u3[2],'Traduce «la oficina de correos».',u3[2].target),tr(u3[3],'Traduce «la parada de autobús».',u3[3].target),mc(u3[4],u3[5].esp,u3[6].esp),mc(u3[5],u3[6].esp,u3[7].esp),mc(u3[6],u3[7].esp,u3[8].esp),fill(u3[5]),fill(u3[6]),fill(u3[9]),fill(u3[11]),order(u3[0]),order(u3[3]),order(u3[6]),order(u3[9])]};
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};root.GUARDI_CURRICULUM_BLOCKS.fr=root.GUARDI_CURRICULUM_BLOCKS.fr||{};root.GUARDI_CURRICULUM_BLOCKS.fr.A2=root.GUARDI_CURRICULUM_BLOCKS.fr.A2||{};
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

completeFrenchA2LessonExercises([unit1,unit2,unit3]);
root.GUARDI_CURRICULUM_BLOCKS.fr.A2['01-03']={units:[unit1,unit2,unit3]};
})(typeof window!=='undefined'?window:globalThis);
