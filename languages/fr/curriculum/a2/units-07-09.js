(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const tr=(w,prompt,answer)=>({vocabId:w.id,type:'translate_es_target',prompt,answer,answerLanguage:'fr',explanation:'Traduce al francés.'});
const mc=(w,d1,d2)=>({vocabId:w.id,type:'mc',prompt:'¿Qué significa «'+w.target+'»?',options:[w.esp,d1,d2],answer:0,explanation:'Práctica de vocabulario pendiente de revisión.'});
const fill=(w)=>({vocabId:w.id,type:'fill',prompt:'Completa con la expresión francesa para «'+w.esp+'»: ___',answer:w.target,acceptedAnswers:[w.target],answerLanguage:'fr',explanation:'Completa con la expresión francesa adecuada.'});
const order=(w)=>{const correctOrder=w.ex.replace(/[.!?,;:]/g,'').trim().split(/\s+/).filter(Boolean);return {vocabId:w.id,type:'order',prompt:'Ordena: «'+w.ex+'»',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye la frase con los tokens disponibles.'};};
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});
const u7=[
v('fr_a2_u7_v01','la correspondance','la conexión / el transbordo','J\'ai une correspondance à Lyon.','Tengo una conexión en Lyon.'),
v('fr_a2_u7_v02','le quai','el andén','Le train part du quai numéro trois.','El tren sale del andén número tres.'),
v('fr_a2_u7_v03','la voie','la vía','Le train arrive sur la voie deux.','El tren llega por la vía dos.'),
v('fr_a2_u7_v04','le trajet','el trayecto','Le trajet dure quarante minutes.','El trayecto dura cuarenta minutos.'),
v('fr_a2_u7_v05','un aller simple','un billete de ida','Je voudrais un aller simple pour Nantes.','Quisiera un billete de ida a Nantes.'),
v('fr_a2_u7_v06','un aller-retour','un billete de ida y vuelta','Nous prenons un aller-retour pour demain.','Tomamos un billete de ida y vuelta para mañana.'),
v('fr_a2_u7_v07','rater','perder (un tren/autobús)','Je ne veux pas rater le dernier train.','No quiero perder el último tren.'),
v('fr_a2_u7_v08','changer de ligne','cambiar de línea','Il faut changer de ligne à la station centrale.','Hay que cambiar de línea en la estación central.'),
v('fr_a2_u7_v09','monter dans','subir a / montarse en','Elle monte dans le bus devant la gare.','Ella sube al autobús delante de la estación.'),
v('fr_a2_u7_v10','descendre de','bajarse de','Nous descendons du métro au centre.','Nos bajamos del metro en el centro.'),
v('fr_a2_u7_v11','une annonce','un anuncio / aviso','Une annonce indique un retard de dix minutes.','Un aviso indica un retraso de diez minutos.'),
v('fr_a2_u7_v12','être en panne','estar averiado','Le distributeur est en panne aujourd\'hui.','La máquina expendedora está averiada hoy.')
];
const unit7={unitNumber:7,id:'fr_a2_u7',title:'Transporte público y conexiones',desc:'Comprende conexiones, andenes y cambios de línea durante un trayecto.',grammar:'Le trajet describe el recorrido. Pour les transports, monter dans + véhicule y descendre de + véhicule indican subir y bajar. Changer de ligne expresa un transbordo; rater un train significa perderlo. Il faut + infinitivo da una instrucción general.',trap:'No confundas rater un train (perder el tren) con manquer de temps (quedarse sin tiempo).',vocab:u7,lessons:[lesson('Lección 1: El trayecto y las conexiones','Describe un viaje con transbordo.','Une correspondance conecta dos trayectos; le trajet indica el recorrido.',[u7[0].id,u7[1].id,u7[2].id],[],[tr(u7[0],'Traduce «la conexión / el transbordo».',u7[0].target),mc(u7[1],u7[2].esp,u7[3].esp),fill(u7[2])]),lesson('Lección 2: Andenes y vías','Comprende avisos sobre dónde sale o llega un tren.','Quai indica el andén y voie la vía ferroviaria.',[u7[3].id,u7[4].id],[u7[0].id,u7[2].id],[tr(u7[0],'Repasa «la conexión / el transbordo».',u7[0].target),tr(u7[2],'Repasa «la vía».',u7[2].target),tr(u7[3],'Traduce «el trayecto».',u7[3].target),mc(u7[4],u7[5].esp,u7[6].esp)]),lesson('Lección 3: Billetes de ida y vuelta','Pide el tipo de billete que necesitas.','Un aller simple es solo ida; un aller-retour incluye ida y vuelta.',[u7[5].id,u7[6].id,u7[7].id],[u7[3].id,u7[4].id],[tr(u7[3],'Repasa «el trayecto».',u7[3].target),tr(u7[4],'Repasa «un billete de ida».',u7[4].target),tr(u7[5],'Traduce «un billete de ida y vuelta».',u7[5].target),mc(u7[6],u7[7].esp,u7[8].esp),fill(u7[7])]),lesson('Lección 4: Perder un tren y cambiar de línea','Explica un transbordo o una conexión perdida.','Rater + transporte significa perderlo; changer de ligne indica cambiar de línea.',[u7[8].id,u7[9].id],[u7[5].id,u7[7].id],[tr(u7[5],'Repasa «un billete de ida y vuelta».',u7[5].target),tr(u7[7],'Repasa «cambiar de línea».',u7[7].target),tr(u7[8],'Traduce «subir a / montarse en».',u7[8].target),mc(u7[9],u7[10].esp,u7[11].esp)]),lesson('Lección 5: Subir, bajar y escuchar avisos','Comprende instrucciones y avisos de transporte.','Monter dans y descendre de se construyen con preposición; être en panne indica avería.',[u7[10].id,u7[11].id],[u7[8].id,u7[9].id],[tr(u7[8],'Repasa «subir a / montarse en».',u7[8].target),tr(u7[9],'Repasa «bajarse de».',u7[9].target),tr(u7[10],'Traduce «un anuncio / aviso».',u7[10].target),mc(u7[11],u7[0].esp,u7[1].esp)])],exercises:[tr(u7[0],'Traduce «la conexión / el transbordo».',u7[0].target),tr(u7[1],'Traduce «el andén».',u7[1].target),tr(u7[2],'Traduce «la vía».',u7[2].target),tr(u7[3],'Traduce «el trayecto».',u7[3].target),mc(u7[4],u7[5].esp,u7[6].esp),mc(u7[5],u7[6].esp,u7[7].esp),mc(u7[6],u7[7].esp,u7[8].esp),fill(u7[4]),fill(u7[7]),fill(u7[8]),fill(u7[11]),order(u7[0]),order(u7[3]),order(u7[6]),order(u7[9])]};
const u8=[
v('fr_a2_u8_v01','une réservation','una reserva','J\'ai une réservation au nom de Martin.','Tengo una reserva a nombre de Martin.'),
v('fr_a2_u8_v02','confirmer','confirmar','Je voudrais confirmer ma réservation.','Quisiera confirmar mi reserva.'),
v('fr_a2_u8_v03','modifier','modificar / cambiar','Nous devons modifier la date du séjour.','Tenemos que cambiar la fecha de la estancia.'),
v('fr_a2_u8_v04','une chambre double','una habitación doble','Nous réservons une chambre double.','Reservamos una habitación doble.'),
v('fr_a2_u8_v05','une chambre simple','una habitación individual','La chambre simple est disponible ce soir.','La habitación individual está disponible esta noche.'),
v('fr_a2_u8_v06','la réception','la recepción','La réception ferme à vingt-deux heures.','La recepción cierra a las diez de la noche.'),
v('fr_a2_u8_v07','disponible','disponible','Avez-vous une chambre disponible ?','¿Tiene una habitación disponible?'),
v('fr_a2_u8_v08','compris dans','incluido en','Le petit-déjeuner est compris dans le prix.','El desayuno está incluido en el precio.'),
v('fr_a2_u8_v09','en supplément','con coste adicional','Le parking est en supplément.','El estacionamiento tiene un coste adicional.'),
v('fr_a2_u8_v10','séjourner','alojarse / hospedarse','Nous séjournons dans un hôtel près du centre.','Nos alojamos en un hotel cerca del centro.'),
v('fr_a2_u8_v11','la clé','la llave','Voici la clé de votre chambre.','Aquí tiene la llave de su habitación.'),
v('fr_a2_u8_v12','rendre la clé','devolver la llave','Vous devez rendre la clé avant midi.','Debe devolver la llave antes del mediodía.')
];
const unit8={unitNumber:8,id:'fr_a2_u8',title:'Alojamiento y reservas',desc:'Consulta disponibilidad, confirma una reserva y pregunta por los servicios incluidos.',grammar:'Je voudrais + infinitivo expresa una petición cortés. Confirmer y modifier se usan para gestionar una réservation. Compris dans indica que algo está incluido; en supplément señala un coste adicional. Disponible concuerda en género y número con el sustantivo.',trap:'Compris dans indica incluido en el precio o servicio; en supplément indica un cargo adicional.',vocab:u8,lessons:[lesson('Lección 1: Hacer una reserva','Confirma una reserva y proporciona un nombre.','Une réservation es femenino; au nom de introduce el nombre de la reserva.',[u8[0].id,u8[1].id,u8[2].id],[],[tr(u8[0],'Traduce «una reserva».',u8[0].target),mc(u8[1],u8[2].esp,u8[3].esp),fill(u8[2])]),lesson('Lección 2: Cambiar una reserva','Solicita modificar una fecha o un dato.','Confirmer valida una reserva; modifier cambia sus detalles.',[u8[3].id,u8[4].id],[u8[0].id,u8[2].id],[tr(u8[0],'Repasa «una reserva».',u8[0].target),tr(u8[2],'Repasa «modificar / cambiar».',u8[2].target),tr(u8[3],'Traduce «una habitación doble».',u8[3].target),mc(u8[4],u8[5].esp,u8[6].esp)]),lesson('Lección 3: Tipos de habitación','Distingue una habitación doble de una individual.','Chambre double y chambre simple describen la capacidad o tipo de habitación.',[u8[5].id,u8[6].id,u8[7].id],[u8[3].id,u8[4].id],[tr(u8[3],'Repasa «una habitación doble».',u8[3].target),tr(u8[4],'Repasa «una habitación individual».',u8[4].target),tr(u8[5],'Traduce «la recepción».',u8[5].target),mc(u8[6],u8[7].esp,u8[8].esp),fill(u8[7])]),lesson('Lección 4: Recepción y disponibilidad','Pregunta si hay una habitación disponible.','Disponible concuerda con el sustantivo; la réception es femenino.',[u8[8].id,u8[9].id],[u8[5].id,u8[7].id],[tr(u8[5],'Repasa «la recepción».',u8[5].target),tr(u8[7],'Repasa «incluido en».',u8[7].target),tr(u8[8],'Traduce «con coste adicional».',u8[8].target),mc(u8[9],u8[10].esp,u8[11].esp)]),lesson('Lección 5: Servicios incluidos y salida','Pregunta por cargos adicionales y entrega la llave.','Compris dans indica inclusión; en supplément indica un coste aparte; rendre la clé es devolverla.',[u8[10].id,u8[11].id],[u8[8].id,u8[9].id],[tr(u8[8],'Repasa «con coste adicional».',u8[8].target),tr(u8[9],'Repasa «alojarse / hospedarse».',u8[9].target),tr(u8[10],'Traduce «la llave».',u8[10].target),mc(u8[11],u8[0].esp,u8[1].esp)])],exercises:[tr(u8[0],'Traduce «una reserva».',u8[0].target),tr(u8[1],'Traduce «confirmar».',u8[1].target),tr(u8[2],'Traduce «modificar / cambiar».',u8[2].target),tr(u8[3],'Traduce «una habitación doble».',u8[3].target),mc(u8[4],u8[5].esp,u8[6].esp),mc(u8[5],u8[6].esp,u8[7].esp),mc(u8[6],u8[7].esp,u8[8].esp),fill(u8[3]),fill(u8[5]),fill(u8[8]),fill(u8[10]),order(u8[0]),order(u8[3]),order(u8[6]),order(u8[9])]};
const u9=[
v('fr_a2_u9_v01','tomber en panne','averiarse / estropearse','Mon téléphone est tombé en panne hier.','Mi teléfono se averió ayer.'),
v('fr_a2_u9_v02','être bloqué','estar atascado / bloqueado','La porte est bloquée.','La puerta está atascada.'),
v('fr_a2_u9_v03','un problème technique','un problema técnico','Nous avons un problème technique.','Tenemos un problema técnico.'),
v('fr_a2_u9_v04','signaler','comunicar / reportar','Vous devez signaler le problème à l\'accueil.','Debe comunicar el problema en recepción.'),
v('fr_a2_u9_v05','réparer','reparar','Le technicien peut réparer l\'appareil.','El técnico puede reparar el aparato.'),
v('fr_a2_u9_v06','le dépannage','la asistencia técnica / reparación','Le dépannage est disponible toute la journée.','La asistencia técnica está disponible todo el día.'),
v('fr_a2_u9_v07','demander de l\'aide','pedir ayuda','Je vais demander de l\'aide à un collègue.','Voy a pedir ayuda a un compañero.'),
v('fr_a2_u9_v08','une panne','una avería','La panne bloque le système.','La avería bloquea el sistema.'),
v('fr_a2_u9_v09','ne pas fonctionner','no funcionar','L\'écran ne fonctionne pas correctement.','La pantalla no funciona correctamente.'),
v('fr_a2_u9_v10','vérifier','comprobar / revisar','Je vais vérifier la connexion.','Voy a comprobar la conexión.'),
v('fr_a2_u9_v11','remplacer','reemplazar / cambiar','Nous devons remplacer la pièce.','Tenemos que reemplazar la pieza.'),
v('fr_a2_u9_v12','un appareil','un aparato / dispositivo','Cet appareil ne fonctionne plus.','Este aparato ya no funciona.')
];
const unit9={unitNumber:9,id:'fr_a2_u9',title:'Problemas cotidianos y ayuda',desc:'Explica una avería, solicita asistencia y comprende soluciones sencillas.',grammar:'Ne...pas niega el verbo conjugado: ça ne fonctionne pas. Tomber en panne describe el momento en que un aparato o vehículo deja de funcionar; être en panne describe el estado. Pouvoir + infinitivo expresa posibilidad y l\'impératif permite instrucciones breves.',trap:'Distingue tomber en panne (averiarse) de être en panne (estar averiado); en la negación, ne precede al verbo y pas lo sigue.',vocab:u9,lessons:[lesson('Lección 1: Averías y bloqueos','Describe que un dispositivo o acceso ha dejado de funcionar.','Tomber en panne describe el cambio de estado; être bloqué describe un bloqueo.',[u9[0].id,u9[1].id,u9[2].id],[],[tr(u9[0],'Traduce «averiarse / estropearse».',u9[0].target),mc(u9[1],u9[2].esp,u9[3].esp),fill(u9[2])]),lesson('Lección 2: Explicar un problema técnico','Identifica y comunica un problema.','Un problème technique es masculino; signaler indica comunicarlo.',[u9[3].id,u9[4].id],[u9[0].id,u9[2].id],[tr(u9[0],'Repasa «averiarse / estropearse».',u9[0].target),tr(u9[2],'Repasa «un problema técnico».',u9[2].target),tr(u9[3],'Traduce «comunicar / reportar».',u9[3].target),mc(u9[4],u9[5].esp,u9[6].esp)]),lesson('Lección 3: Reparación y asistencia','Comprende quién puede reparar un aparato.','Réparer es reparar; le dépannage es el servicio de asistencia.',[u9[5].id,u9[6].id,u9[7].id],[u9[3].id,u9[4].id],[tr(u9[3],'Repasa «comunicar / reportar».',u9[3].target),tr(u9[4],'Repasa «reparar».',u9[4].target),tr(u9[5],'Traduce «la asistencia técnica / reparación».',u9[5].target),mc(u9[6],u9[7].esp,u9[8].esp),fill(u9[7])]),lesson('Lección 4: Pedir ayuda','Solicita asistencia de manera sencilla.','Demander de l\'aide se construye con de; pouvoir + infinitivo expresa posibilidad.',[u9[8].id,u9[9].id],[u9[5].id,u9[7].id],[tr(u9[5],'Repasa «la asistencia técnica / reparación».',u9[5].target),tr(u9[7],'Repasa «una avería».',u9[7].target),tr(u9[8],'Traduce «no funcionar».',u9[8].target),mc(u9[9],u9[10].esp,u9[11].esp)]),lesson('Lección 5: Comprobar y reemplazar','Explica acciones para resolver una avería.','Vérifier significa comprobar; remplacer significa sustituir; ne...pas niega el verbo.',[u9[10].id,u9[11].id],[u9[8].id,u9[9].id],[tr(u9[8],'Repasa «no funcionar».',u9[8].target),tr(u9[9],'Repasa «comprobar / revisar».',u9[9].target),tr(u9[10],'Traduce «reemplazar / cambiar».',u9[10].target),mc(u9[11],u9[0].esp,u9[1].esp)])],exercises:[tr(u9[0],'Traduce «averiarse / estropearse».',u9[0].target),tr(u9[1],'Traduce «estar atascado / bloqueado».',u9[1].target),tr(u9[2],'Traduce «un problema técnico».',u9[2].target),tr(u9[3],'Traduce «comunicar / reportar».',u9[3].target),mc(u9[4],u9[5].esp,u9[6].esp),mc(u9[5],u9[6].esp,u9[7].esp),mc(u9[6],u9[7].esp,u9[8].esp),fill(u9[0]),fill(u9[1]),fill(u9[8]),fill(u9[10]),order(u9[0]),order(u9[3]),order(u9[6]),order(u9[9])]};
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

completeFrenchA2LessonExercises([unit7,unit8,unit9]);
root.GUARDI_CURRICULUM_BLOCKS.fr.A2['07-09']={units:[unit7,unit8,unit9]};
})(typeof window!=='undefined'?window:globalThis);
