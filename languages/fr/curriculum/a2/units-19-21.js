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
const u19=[
v('fr_a2_u19_v01',"un panneau d'affichage",'un tablón de anuncios',"Les horaires sont sur le panneau d'affichage.",'Los horarios están en el tablón de anuncios.'),
v('fr_a2_u19_v02','une affiche','un cartel','Une affiche indique la date de la réunion.','Un cartel indica la fecha de la reunión.'),
v('fr_a2_u19_v03','un avis','un aviso','Un avis informe les visiteurs du changement.','Un aviso informa a los visitantes del cambio.'),
v('fr_a2_u19_v04','une consigne','una instrucción','Lisez chaque consigne avant de commencer.','Lean cada instrucción antes de empezar.'),
v('fr_a2_u19_v05','un avertissement','una advertencia','Cet avertissement concerne la sécurité.','Esta advertencia se refiere a la seguridad.'),
v('fr_a2_u19_v06','une sortie de secours','una salida de emergencia','La sortie de secours est à gauche.','La salida de emergencia está a la izquierda.'),
v('fr_a2_u19_v07','une entrée interdite','una entrada prohibida','Cette porte est une entrée interdite.','Esta puerta es una entrada prohibida.'),
v('fr_a2_u19_v08','un passage piéton','un paso de peatones','Traversez la rue au passage piéton.','Cruce la calle por el paso de peatones.'),
v('fr_a2_u19_v09','un sens interdit','una dirección prohibida','Il y a un sens interdit dans cette rue.','Hay una dirección prohibida en esta calle.'),
v('fr_a2_u19_v10','ralentir','reducir la velocidad','Les voitures doivent ralentir ici.','Los coches deben reducir la velocidad aquí.'),
v('fr_a2_u19_v11','faire attention à','prestar atención a','Faites attention aux marches.','Preste atención a los escalones.'),
v('fr_a2_u19_v12','suivre les indications','seguir las indicaciones','Suivez les indications pour trouver la salle.','Siga las indicaciones para encontrar la sala.')
];
const unit19=makeUnit(19,'Avisos, señales e instrucciones','Comprende avisos públicos, reconoce señales y sigue instrucciones sencillas en edificios y espacios urbanos.','L’impératif permite dar instrucciones: lisez, traversez, suivez. Devoir + infinitif expresa obligación: les voitures doivent ralentir. Faire attention à se construye con à, que puede contraerse: aux marches.','Un avis es un aviso informativo; un avertissement advierte de un riesgo. Une sortie de secours señala una salida de emergencia, mientras qu’une entrée interdite prohíbe entrar.',u19,[
{title:'Lección 1: Avisos y carteles',objective:'Identifica dónde se publican avisos y qué información presentan.',grammar:'Un panneau d’affichage es el soporte; une affiche es un cartel y un avis es un aviso informativo.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Instrucciones y advertencias',objective:'Comprende instrucciones y advertencias breves.',grammar:'El imperativo se usa para dirigirse directamente a una persona: lisez, regardez, faites attention.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Entradas y salidas',objective:'Reconoce señales de acceso y salidas de emergencia.',grammar:'Interdit funciona como adjetivo; une sortie de secours indica una ruta de evacuación.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Señales de circulación',objective:'Comprende señales peatonales y de circulación.',grammar:'Un passage piéton es una zona para cruzar; un sens interdit prohíbe circular en una dirección.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Seguir indicaciones',objective:'Sigue instrucciones para desplazarte con seguridad.',grammar:'Ralentir es un infinitivo; suivre les indications da una instrucción y faire attention à introduce aquello que requiere cuidado.',fresh:[9,10,11],review:[5,8]}
]);
const u20=[
v('fr_a2_u20_v01','une règle','una regla','Il faut respecter cette règle.','Hay que respetar esta regla.'),
v('fr_a2_u20_v02','un règlement','un reglamento','Le règlement est affiché à l’entrée.','El reglamento está expuesto en la entrada.'),
v('fr_a2_u20_v03','une interdiction','una prohibición','Cette interdiction protège les enfants.','Esta prohibición protege a los niños.'),
v('fr_a2_u20_v04','une obligation','una obligación','Le port du casque est une obligation.','Llevar casco es una obligación.'),
v('fr_a2_u20_v05','autorisé','permitido','Le stationnement est autorisé ici.','El estacionamiento está permitido aquí.'),
v('fr_a2_u20_v06','interdit','prohibido','Il est interdit de fumer dans la salle.','Está prohibido fumar en la sala.'),
v('fr_a2_u20_v07','avoir le droit de','tener derecho a','Les enfants ont le droit de jouer ici.','Los niños tienen derecho a jugar aquí.'),
v('fr_a2_u20_v08','demander la permission','pedir permiso','Je dois demander la permission avant de partir.','Tengo que pedir permiso antes de irme.'),
v('fr_a2_u20_v09','obtenir l’autorisation','obtener la autorización','Elle veut obtenir l’autorisation du responsable.','Quiere obtener la autorización del responsable.'),
v('fr_a2_u20_v10','il est obligatoire de','es obligatorio','Il est obligatoire de porter un badge.','Es obligatorio llevar una identificación.'),
v('fr_a2_u20_v11','il est permis de','está permitido','Il est permis de prendre des photos ici.','Está permitido tomar fotos aquí.'),
v('fr_a2_u20_v12','une amende','una multa','Le conducteur reçoit une amende.','El conductor recibe una multa.')
];
const unit20=makeUnit(20,'Reglas, permisos y obligaciones','Explica reglas cotidianas, distingue lo permitido de lo prohibido y pregunta si una acción está autorizada.','Il est interdit de y il est obligatoire de se construyen con infinitivo. Avoir le droit de expresa un derecho; demander la permission sirve para pedir permiso. Autorisé e interdit concuerdan con el sustantivo al que se refieren.','No confundas une interdiction (la prohibición) con interdit (prohibido); il est permis de e il est obligatoire de expresan ideas diferentes.',u20,[
{title:'Lección 1: Reglas y reglamentos',objective:'Reconoce reglas generales y reglamentos de un lugar.',grammar:'Une règle es una norma concreta; un règlement reúne las normas de un espacio o actividad.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Obligaciones y prohibiciones',objective:'Explica qué es obligatorio y qué está prohibido.',grammar:'Il est obligatoire de y il est interdit de van seguidos de un verbo en infinitivo.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Lo permitido y lo prohibido',objective:'Indica si una actividad está autorizada.',grammar:'Autorisé e interdit describen si una acción o situación está permitida.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Pedir permiso',objective:'Pide permiso y habla de los derechos de otras personas.',grammar:'Avoir le droit de + infinitivo expresa un derecho; demander la permission introduce una petición.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Autorizaciones y sanciones',objective:'Comprende autorizaciones y consecuencias de incumplir una norma.',grammar:'Obtenir l’autorisation indica conseguir permiso; une amende es una sanción económica.',fresh:[9,10,11],review:[5,8]}
]);
const u21=[
v('fr_a2_u21_v01','décrocher','descolgar / contestar el teléfono','Je décroche dès que le téléphone sonne.','Contesto en cuanto suena el teléfono.'),
v('fr_a2_u21_v02','raccrocher','colgar el teléfono','Il doit raccrocher pour entrer dans le métro.','Tiene que colgar para entrar en el metro.'),
v('fr_a2_u21_v03','passer un appel','hacer una llamada','Je vais passer un appel après le cours.','Voy a hacer una llamada después de clase.'),
v('fr_a2_u21_v04','rappeler','volver a llamar','Je te rappelle dans dix minutes.','Te vuelvo a llamar en diez minutos.'),
v('fr_a2_u21_v05','laisser un message','dejar un mensaje','Vous pouvez laisser un message après le signal.','Puede dejar un mensaje después de la señal.'),
v('fr_a2_u21_v06','un appel manqué','una llamada perdida','J’ai trois appels manqués sur mon téléphone.','Tengo tres llamadas perdidas en mi teléfono.'),
v('fr_a2_u21_v07','un message vocal','un mensaje de voz','Elle m’a envoyé un message vocal.','Me envió un mensaje de voz.'),
v('fr_a2_u21_v08','la ligne est occupée','la línea está ocupada','La ligne est occupée, je vais rappeler.','La línea está ocupada; volveré a llamar.'),
v('fr_a2_u21_v09','être joignable','estar localizable','Je serai joignable cet après-midi.','Estaré localizable esta tarde.'),
v('fr_a2_u21_v10','un numéro inconnu','un número desconocido','Je ne réponds pas aux numéros inconnus.','No contesto a números desconocidos.'),
v('fr_a2_u21_v11','mettre en attente','poner en espera','La secrétaire va vous mettre en attente.','La secretaria va a ponerle en espera.'),
v('fr_a2_u21_v12','un correspondant','un interlocutor / la persona que llama','Mon correspondant ne m’entend pas bien.','Mi interlocutor no me oye bien.')
];
const unit21=makeUnit(21,'Llamadas y mensajes telefónicos','Realiza llamadas sencillas, deja mensajes de voz y explica situaciones habituales durante una conversación telefónica.','Le futur proche permite anunciar una llamada: je vais rappeler. Le passé composé relata llamadas terminadas: j’ai reçu un appel. Pouvoir + infinitif sirve para ofrecer una opción: vous pouvez laisser un message.','Décrocher es contestar o descolgar; raccrocher es terminar la llamada. Rappeler significa llamar de nuevo, no responder a un mensaje escrito.',u21,[
{title:'Lección 1: Contestar y terminar una llamada',objective:'Comprende las acciones básicas al iniciar y terminar una llamada.',grammar:'Décrocher y raccrocher son verbos en -er con significados opuestos en el contexto telefónico.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Volver a llamar y dejar mensajes',objective:'Explica cuándo volverás a llamar y cómo dejar un mensaje.',grammar:'Rappeler puede llevar un pronombre de objeto: je te rappelle; laisser un message es una expresión verbal.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Llamadas recibidas',objective:'Habla de llamadas perdidas y mensajes de voz.',grammar:'Un appel manqué y un message vocal son nombres; el passé composé relata lo que ocurrió.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Disponibilidad y línea ocupada',objective:'Explica por qué no puedes comunicarte y cuándo estarás disponible.',grammar:'La ligne est occupée describe el estado de la llamada; être joignable indica disponibilidad para recibirla.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Identificar al interlocutor',objective:'Reconoce llamadas desconocidas y comprende cuándo te ponen en espera.',grammar:'Un numéro inconnu identifica una llamada no reconocida; mettre en attente describe una acción del servicio telefónico.',fresh:[9,10,11],review:[5,8]}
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

completeFrenchA2LessonExercises([unit19,unit20,unit21]);
root.GUARDI_CURRICULUM_BLOCKS.fr.A2['19-21']={units:[unit19,unit20,unit21]};
})(typeof window!=='undefined'?window:globalThis);
