(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const tr=(w,prompt,answer)=>({vocabId:w.id,type:'translate_es_target',prompt,answer,answerLanguage:'fr',explanation:'Traduce al francés.'});
const mc=(w,d1,d2)=>({vocabId:w.id,type:'mc',prompt:'¿Qué significa «'+w.target+'»?',options:[w.esp,d1,d2],answer:0,explanation:'Práctica de vocabulario pendiente de revisión.'});
const fill=(w)=>({vocabId:w.id,type:'fill',prompt:'Completa con la expresión francesa para «'+w.esp+'»: ___',answer:w.target,acceptedAnswers:[w.target],answerLanguage:'fr',explanation:'Completa con la expresión francesa adecuada.'});
const order=(w)=>{const correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:w.id,type:'order',prompt:'Ordena las palabras para expresar «'+w.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye la frase con los tokens disponibles.'};};
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});
const u10=[
v('fr_a2_u10_v01','une entrée','un entrante','J\'ai choisi une entrée légère.','He elegido un entrante ligero.'),
v('fr_a2_u10_v02','le plat principal','el plato principal','Le plat principal est servi avec du riz.','El plato principal se sirve con arroz.'),
v('fr_a2_u10_v03','un dessert','un postre','Nous partageons un dessert.','Compartimos un postre.'),
v('fr_a2_u10_v04','un accompagnement','una guarnición','Les légumes sont un bon accompagnement.','Las verduras son una buena guarnición.'),
v('fr_a2_u10_v05','commander','pedir / ordenar','Nous avons commandé une soupe.','Hemos pedido una sopa.'),
v('fr_a2_u10_v06','recommander','recomendar','Le serveur recommande le poisson.','El camarero recomienda el pescado.'),
v('fr_a2_u10_v07','végétarien','vegetariano','Ce plat est végétarien.','Este plato es vegetariano.'),
v('fr_a2_u10_v08','sans gluten','sin gluten','Je cherche un plat sans gluten.','Busco un plato sin gluten.'),
v('fr_a2_u10_v09','bien cuit','bien cocido','Je préfère le poisson bien cuit.','Prefiero el pescado bien cocido.'),
v('fr_a2_u10_v10','à point','en su punto','Je voudrais un steak à point.','Quisiera un bistec en su punto.'),
v('fr_a2_u10_v11','une addition séparée','una cuenta separada','Nous demandons une addition séparée.','Pedimos una cuenta separada.'),
v('fr_a2_u10_v12','laisser un pourboire','dejar propina','Je laisse un pourboire au serveur.','Dejo propina al camarero.')
];
const unit10={unitNumber:10,id:'fr_a2_u10',title:'Menús y opciones al comer fuera',desc:'Comprende las partes de un menú, expresa preferencias y pide la cuenta.',grammar:'Je voudrais + sustantivo o infinitivo permite pedir con cortesía. Préférer expresa una preferencia. Plus...que y moins...que comparan opciones; bien cuit y à point describen el punto de cocción.',trap:'Bien cuit significa bien cocido; à point indica un punto medio de cocción. No los uses como sinónimos.',vocab:u10,lessons:[lesson('Lección 1: Las partes del menú','Identifica un entrante, un plato principal y un postre.','Une entrée y un dessert son femeninos; le plat principal es masculino.',[u10[0].id,u10[1].id,u10[2].id],[],[tr(u10[0],'Traduce «un entrante».',u10[0].target),mc(u10[1],u10[2].esp,u10[3].esp),fill(u10[2])]),lesson('Lección 2: Guarniciones y preferencias','Describe qué acompaña un plato y qué prefieres.','Un accompagnement indica la guarnición; préférer expresa preferencia.',[u10[3].id,u10[4].id],[u10[0].id,u10[2].id],[tr(u10[0],'Repasa «un entrante».',u10[0].target),tr(u10[2],'Repasa «un postre».',u10[2].target),tr(u10[3],'Traduce «una guarnición».',u10[3].target),mc(u10[4],u10[5].esp,u10[6].esp)]),lesson('Lección 3: Pedir y recomendar','Pide un plato y comprende una recomendación.','Commander significa pedir; recommander significa recomendar.',[u10[5].id,u10[6].id,u10[7].id],[u10[3].id,u10[4].id],[tr(u10[3],'Repasa «una guarnición».',u10[3].target),tr(u10[4],'Repasa «pedir / ordenar».',u10[4].target),tr(u10[5],'Traduce «recomendar».',u10[5].target),mc(u10[6],u10[7].esp,u10[8].esp),fill(u10[7])]),lesson('Lección 4: Ingredientes y punto de cocción','Expresa requisitos sencillos sobre la comida.','Végétarien concuerda con el sustantivo; sans gluten funciona como complemento.',[u10[8].id,u10[9].id],[u10[5].id,u10[7].id],[tr(u10[5],'Repasa «recomendar».',u10[5].target),tr(u10[7],'Repasa «sin gluten».',u10[7].target),tr(u10[8],'Traduce «bien cocido».',u10[8].target),mc(u10[9],u10[10].esp,u10[11].esp)]),lesson('Lección 5: La cuenta y la propina','Solicita una cuenta separada y comprende el vocabulario del pago.','Une addition séparée es una cuenta separada; laisser un pourboire es dejar propina.',[u10[10].id,u10[11].id],[u10[8].id,u10[9].id],[tr(u10[8],'Repasa «bien cocido».',u10[8].target),tr(u10[9],'Repasa «en su punto».',u10[9].target),tr(u10[10],'Traduce «una cuenta separada».',u10[10].target),mc(u10[11],u10[0].esp,u10[1].esp)])],exercises:[tr(u10[0],'Traduce «un entrante».',u10[0].target),tr(u10[1],'Traduce «el plato principal».',u10[1].target),tr(u10[2],'Traduce «un postre».',u10[2].target),tr(u10[3],'Traduce «una guarnición».',u10[3].target),mc(u10[4],u10[5].esp,u10[6].esp),mc(u10[5],u10[6].esp,u10[7].esp),mc(u10[6],u10[7].esp,u10[8].esp),fill(u10[4]),fill(u10[7]),fill(u10[8]),fill(u10[11]),order(u10[0]),order(u10[3]),order(u10[6]),order(u10[9])]};
const u11=[
v('fr_a2_u11_v01','une randonnée','una excursión a pie','Nous avons fait une randonnée dimanche.','Hicimos una excursión a pie el domingo.'),
v('fr_a2_u11_v02','faire une promenade','dar un paseo','J\'ai fait une promenade au bord du lac.','Di un paseo junto al lago.'),
v('fr_a2_u11_v03','une exposition','una exposición','Nous avons visité une exposition.','Visitamos una exposición.'),
v('fr_a2_u11_v04','assister à','asistir a','J\'ai assisté à un concert samedi.','Asistí a un concierto el sábado.'),
v('fr_a2_u11_v05','rencontrer','conocer / encontrarse con','J\'ai rencontré une amie au marché.','Me encontré con una amiga en el mercado.'),
v('fr_a2_u11_v06','découvrir','descubrir','Nous avons découvert un petit musée.','Descubrimos un pequeño museo.'),
v('fr_a2_u11_v07','participer à','participar en','Ils ont participé à un atelier.','Participaron en un taller.'),
v('fr_a2_u11_v08','prendre des photos','hacer fotos','J\'ai pris des photos du parc.','Hice fotos del parque.'),
v('fr_a2_u11_v09','passer la journée','pasar el día','Nous avons passé la journée dehors.','Pasamos el día fuera.'),
v('fr_a2_u11_v10','la semaine dernière','la semana pasada','La semaine dernière, j\'ai visité Rouen.','La semana pasada visité Ruan.'),
v('fr_a2_u11_v11','samedi dernier','el sábado pasado','Samedi dernier, nous avons cuisiné.','El sábado pasado cocinamos.'),
v('fr_a2_u11_v12','récemment','recientemente','J\'ai récemment découvert ce quartier.','Recientemente descubrí este barrio.')
];
const unit11={unitNumber:11,id:'fr_a2_u11',title:'Actividades del fin de semana',desc:'Cuenta actividades recientes y experiencias del fin de semana.',grammar:'El passé composé con avoir se forma con avoir en presente + participe passé: j\'ai visité, nous avons participé. Los participios regulares suelen terminar en -é para verbos en -er; algunos frecuentes son fait, pris y découvert. La semaine dernière y samedi dernier sitúan la acción en el pasado.',trap:'El auxiliar avoir se conjuga según el sujeto; el participio pasado permanece normalmente invariable en estas frases básicas.',vocab:u11,lessons:[lesson('Lección 1: Excursiones y paseos','Cuenta una excursión y un paseo que hiciste.','Faire une randonnée y faire une promenade se usan con faire.',[u11[0].id,u11[1].id,u11[2].id],[],[tr(u11[0],'Traduce «una excursión a pie».',u11[0].target),mc(u11[1],u11[2].esp,u11[3].esp),fill(u11[2])]),lesson('Lección 2: Visitas culturales','Relata una visita a una exposición.','Visiter se conjuga con avoir en passé composé: nous avons visité.',[u11[3].id,u11[4].id],[u11[0].id,u11[2].id],[tr(u11[0],'Repasa «una excursión a pie».',u11[0].target),tr(u11[2],'Repasa «una exposición».',u11[2].target),tr(u11[3],'Traduce «asistir a».',u11[3].target),mc(u11[4],u11[5].esp,u11[6].esp)]),lesson('Lección 3: Conciertos y encuentros','Cuenta a qué evento asististe y a quién conociste.','Assister à conserva la preposición à; rencontrer lleva complemento directo.',[u11[5].id,u11[6].id,u11[7].id],[u11[3].id,u11[4].id],[tr(u11[3],'Repasa «asistir a».',u11[3].target),tr(u11[4],'Repasa «conocer / encontrarse con».',u11[4].target),tr(u11[5],'Traduce «descubrir».',u11[5].target),mc(u11[6],u11[7].esp,u11[8].esp),fill(u11[7])]),lesson('Lección 4: Descubrimientos y actividades','Describe una actividad en la que participaste.','Découvrir y participer à forman passé composé con avoir.',[u11[8].id,u11[9].id],[u11[5].id,u11[7].id],[tr(u11[5],'Repasa «descubrir».',u11[5].target),tr(u11[7],'Repasa «hacer fotos».',u11[7].target),tr(u11[8],'Traduce «pasar el día».',u11[8].target),mc(u11[9],u11[10].esp,u11[11].esp)]),lesson('Lección 5: Marcadores de pasado','Sitúa una experiencia en el tiempo.','La semaine dernière, samedi dernier y récemment sitúan acciones pasadas.',[u11[10].id,u11[11].id],[u11[8].id,u11[9].id],[tr(u11[8],'Repasa «pasar el día».',u11[8].target),tr(u11[9],'Repasa «la semana pasada».',u11[9].target),tr(u11[10],'Traduce «el sábado pasado».',u11[10].target),mc(u11[11],u11[0].esp,u11[1].esp)])],exercises:[tr(u11[0],'Traduce «una excursión a pie».',u11[0].target),tr(u11[1],'Traduce «dar un paseo».',u11[1].target),tr(u11[2],'Traduce «una exposición».',u11[2].target),tr(u11[3],'Traduce «asistir a».',u11[3].target),mc(u11[4],u11[5].esp,u11[6].esp),mc(u11[5],u11[6].esp,u11[7].esp),mc(u11[6],u11[7].esp,u11[8].esp),fill(u11[3]),fill(u11[4]),fill(u11[8]),fill(u11[10]),order(u11[0]),order(u11[3]),order(u11[6]),order(u11[9])]};
const u12=[
v('fr_a2_u12_v01','se rendre à','dirigirse a / ir a','Nous nous sommes rendus au musée.','Fuimos al museo.'),
v('fr_a2_u12_v02','arriver à destination','llegar al destino','Elle est arrivée à destination à midi.','Ella llegó al destino al mediodía.'),
v('fr_a2_u12_v03','partir tôt','salir temprano','Ils sont partis tôt le matin.','Salieron temprano por la mañana.'),
v('fr_a2_u12_v04','rentrer tard','regresar tarde','Nous sommes rentrés tard.','Regresamos tarde.'),
v('fr_a2_u12_v05','un monument','un monumento','Nous avons visité un monument historique.','Visitamos un monumento histórico.'),
v('fr_a2_u12_v06','une visite guidée','una visita guiada','La visite guidée a duré une heure.','La visita guiada duró una hora.'),
v('fr_a2_u12_v07','un guide','un guía','Le guide a expliqué l\'histoire du château.','El guía explicó la historia del castillo.'),
v('fr_a2_u12_v08','le patrimoine','el patrimonio','Nous avons découvert le patrimoine local.','Descubrimos el patrimonio local.'),
v('fr_a2_u12_v09','un paysage','un paisaje','Le paysage était magnifique.','El paisaje era magnífico.'),
v('fr_a2_u12_v10','la durée','la duración','La durée du trajet est de deux heures.','La duración del trayecto es de dos horas.'),
v('fr_a2_u12_v11','un souvenir','un recuerdo','J\'ai acheté un souvenir pour ma famille.','Compré un recuerdo para mi familia.'),
v('fr_a2_u12_v12','prendre le ferry','tomar el ferry','Nous avons pris le ferry pour l\'île.','Tomamos el ferry hacia la isla.')
];
const unit12={unitNumber:12,id:'fr_a2_u12',title:'Viajes y visitas culturales',desc:'Relata desplazamientos, visitas guiadas y experiencias en un destino.',grammar:'El passé composé de varios verbos de movimiento se forma con être: elle est arrivée, ils sont partis. El participio concuerda en género y número con el sujeto: elle est arrivée, ils sont arrivés. Se rendre à es pronominal y también usa être: nous nous sommes rendus.',trap:'Con être, revisa la concordancia del participio con el sujeto; con se rendre, no olvides el pronombre reflexivo.',vocab:u12,lessons:[lesson('Lección 1: Dirigirse a un destino','Relata cómo llegaste a un lugar.','Se rendre à es pronominal y forma el passé composé con être.',[u12[0].id,u12[1].id,u12[2].id],[],[tr(u12[0],'Traduce «dirigirse a / ir a».',u12[0].target),mc(u12[1],u12[2].esp,u12[3].esp),fill(u12[2])]),lesson('Lección 2: Llegadas y salidas','Cuenta a qué hora llegaste o saliste.','Arriver y partir usan être en passé composé; el participio concuerda.',[u12[3].id,u12[4].id],[u12[0].id,u12[2].id],[tr(u12[0],'Repasa «dirigirse a / ir a».',u12[0].target),tr(u12[2],'Repasa «salir temprano».',u12[2].target),tr(u12[3],'Traduce «regresar tarde».',u12[3].target),mc(u12[4],u12[5].esp,u12[6].esp)]),lesson('Lección 3: Regresar y visitar monumentos','Describe el regreso y una visita cultural.','Rentrer suele usar être en el passé composé; visiter usa avoir.',[u12[5].id,u12[6].id,u12[7].id],[u12[3].id,u12[4].id],[tr(u12[3],'Repasa «regresar tarde».',u12[3].target),tr(u12[4],'Repasa «un monumento».',u12[4].target),tr(u12[5],'Traduce «una visita guiada».',u12[5].target),mc(u12[6],u12[7].esp,u12[8].esp),fill(u12[7])]),lesson('Lección 4: Visitas guiadas y patrimonio','Cuenta qué aprendiste durante una visita.','Une visite guidée y le patrimoine amplían el vocabulario cultural.',[u12[8].id,u12[9].id],[u12[5].id,u12[7].id],[tr(u12[5],'Repasa «una visita guiada».',u12[5].target),tr(u12[7],'Repasa «el patrimonio».',u12[7].target),tr(u12[8],'Traduce «un paisaje».',u12[8].target),mc(u12[9],u12[10].esp,u12[11].esp)]),lesson('Lección 5: Paisajes y recuerdos','Describe un paisaje y un recuerdo del viaje.','La durée expresa cuánto dura algo; prendre le ferry usa prendre.',[u12[10].id,u12[11].id],[u12[8].id,u12[9].id],[tr(u12[8],'Repasa «un paisaje».',u12[8].target),tr(u12[9],'Repasa «la duración».',u12[9].target),tr(u12[10],'Traduce «un recuerdo».',u12[10].target),mc(u12[11],u12[0].esp,u12[1].esp)])],exercises:[tr(u12[0],'Traduce «dirigirse a / ir a».',u12[0].target),tr(u12[1],'Traduce «llegar al destino».',u12[1].target),tr(u12[2],'Traduce «salir temprano».',u12[2].target),tr(u12[3],'Traduce «regresar tarde».',u12[3].target),mc(u12[4],u12[5].esp,u12[6].esp),mc(u12[5],u12[6].esp,u12[7].esp),mc(u12[6],u12[7].esp,u12[8].esp),fill(u12[0]),fill(u12[1]),fill(u12[8]),fill(u12[10]),order(u12[0]),order(u12[3]),order(u12[6]),order(u12[9])]};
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

completeFrenchA2LessonExercises([unit10,unit11,unit12]);
root.GUARDI_CURRICULUM_BLOCKS.fr.A2['10-12']={units:[unit10,unit11,unit12]};
})(typeof window!=='undefined'?window:globalThis);
