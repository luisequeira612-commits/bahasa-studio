(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const tr=(w,prompt)=>({vocabId:w.id,type:'translate_es_target',prompt,answer:w.target,answerLanguage:'fr',explanation:'Traduce al francés.'});
const mc=(w,d1,d2)=>({vocabId:w.id,type:'mc',prompt:'¿Qué significa «'+w.target+'»?',options:[w.esp,d1,d2],answer:0,explanation:'Práctica de vocabulario pendiente de revisión.'});
const fill=(w)=>({vocabId:w.id,type:'fill',prompt:'Completa con la expresión francesa para «'+w.esp+'»: ___',answer:w.target,acceptedAnswers:[w.target],answerLanguage:'fr',explanation:'Completa con la expresión francesa adecuada.'});
const order=(w)=>{const correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:w.id,type:'order',prompt:'Ordena las palabras para expresar «'+w.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye la frase con los tokens disponibles.'};};
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});
const makeUnit=(number,title,desc,grammar,trap,vocab,lessonDefs)=>{
 const lessons=lessonDefs.map(def=>{
  const vocabIds=def.newWords.map(i=>vocab[i].id);
  const reviewVocabIds=def.review.map(i=>vocab[i].id);
  const exercises=[...def.newWords.map(i=>tr(vocab[i],'Practica «'+vocab[i].esp+'».')),...def.review.map(i=>tr(vocab[i],'Recupera «'+vocab[i].esp+'» sin mirar.'))];
  return lesson(def.title,def.objective,def.grammar,vocabIds,reviewVocabIds,exercises);
 });
 const unitExercises=[
  ...[0,1,2,3].map(i=>tr(vocab[i],'Traduce «'+vocab[i].esp+'».')),
  mc(vocab[4],vocab[5].esp,vocab[6].esp),
  mc(vocab[5],vocab[6].esp,vocab[7].esp),
  mc(vocab[6],vocab[7].esp,vocab[8].esp),
  ...[4,7,8,11].map(i=>fill(vocab[i])),
  ...[0,3,6,9].map(i=>order(vocab[i]))
 ];
 return {unitNumber:number,id:'fr_a2_u'+number,title,desc,grammar,trap,vocab,lessons,exercises:unitExercises};
};
const u13=[
v("fr_a2_u13_v01","une pièce d'identité","un documento de identidad","J'ai présenté ma pièce d'identité à l'accueil.","Presenté mi documento de identidad en recepción."),
v("fr_a2_u13_v02","un justificatif de domicile","un comprobante de domicilio","Il faut fournir un justificatif de domicile.","Hay que entregar un comprobante de domicilio."),
v("fr_a2_u13_v03","un formulaire","un formulario","Je remplis le formulaire en ligne.","Relleno el formulario en línea."),
v("fr_a2_u13_v04","remplir","rellenar / completar","Vous devez remplir ce document.","Debe rellenar este documento."),
v("fr_a2_u13_v05","signer","firmar","Elle doit signer chaque page.","Ella debe firmar cada página."),
v("fr_a2_u13_v06","renouveler","renovar","Je dois renouveler ma carte.","Tengo que renovar mi tarjeta."),
v("fr_a2_u13_v07","un rendez-vous","una cita","J'ai pris un rendez-vous à la mairie.","He pedido una cita en el ayuntamiento."),
v("fr_a2_u13_v08","un guichet","una ventanilla","Le guichet ouvre à neuf heures.","La ventanilla abre a las nueve."),
v("fr_a2_u13_v09","un dossier","un expediente","Votre dossier est complet.","Su expediente está completo."),
v("fr_a2_u13_v10","une demande","una solicitud","Nous envoyons une demande officielle.","Enviamos una solicitud oficial."),
v("fr_a2_u13_v11","fournir","proporcionar / entregar","Vous devez fournir deux documents.","Debe proporcionar dos documentos."),
v("fr_a2_u13_v12","un délai","un plazo","Le délai est de quinze jours.","El plazo es de quince días.")
];
const unit13=makeUnit(13,"Trámites y documentos personales","Prepara documentos, completa formularios y comprende instrucciones para realizar trámites.","Devoir + infinitif expresa obligación: vous devez remplir. Il faut + infinitif expresa necesidad general. El imperativo sirve para instrucciones: remplissez le formulaire, signez ici.","No confundas un rendez-vous (una cita) con un délai (un plazo); fournir significa entregar o proporcionar, no rellenar.",u13,[
{title:"Lección 1: Documentos personales",objective:"Identifica los documentos que suelen pedir en un trámite.",grammar:"Une pièce d'identité y un justificatif de domicile nombran documentos que se presentan.",newWords:[0,1,2],review:[]},
{title:"Lección 2: Completar formularios",objective:"Comprende instrucciones para rellenar y firmar documentos.",grammar:"Remplir y signer se usan después de devoir para expresar una obligación.",newWords:[3,4],review:[0,2]},
{title:"Lección 3: Renovaciones y citas",objective:"Explica qué necesitas renovar y cuándo tienes una cita.",grammar:"Prendre un rendez-vous es una expresión frecuente; devoir + infinitif indica lo que tienes que hacer.",newWords:[5,6],review:[1,4]},
{title:"Lección 4: Atención en ventanilla",objective:"Comprende dónde presentar un expediente y cómo hacer una solicitud.",grammar:"Un guichet es el lugar de atención; un dossier reúne los documentos de una solicitud.",newWords:[7,8],review:[3,6]},
{title:"Lección 5: Entrega y plazos",objective:"Pregunta qué documentos debes entregar y cuánto tarda el trámite.",grammar:"Fournir un document significa entregarlo; un délai indica el tiempo previsto para completar algo.",newWords:[9,10,11],review:[5,8]}
]);
const u14=[
v("fr_a2_u14_v01","un emploi","un empleo","Elle cherche un emploi dans un hôtel.","Ella busca un empleo en un hotel."),
v("fr_a2_u14_v02","un poste","un puesto de trabajo","Ce poste demande une expérience.","Este puesto requiere experiencia."),
v("fr_a2_u14_v03","un CV","un currículum","J'envoie mon CV par courriel.","Envío mi currículum por correo electrónico."),
v("fr_a2_u14_v04","une candidature","una candidatura / solicitud de empleo","Sa candidature est complète.","Su candidatura está completa."),
v("fr_a2_u14_v05","postuler à","postularse a","Je vais postuler à cette offre.","Voy a postularme a esta oferta."),
v("fr_a2_u14_v06","un entretien d'embauche","una entrevista de trabajo","J'ai un entretien d'embauche demain.","Tengo una entrevista de trabajo mañana."),
v("fr_a2_u14_v07","une expérience professionnelle","una experiencia profesional","Il a trois ans d'expérience professionnelle.","Tiene tres años de experiencia profesional."),
v("fr_a2_u14_v08","un collègue","un compañero de trabajo","Mon collègue commence à huit heures.","Mi compañero de trabajo empieza a las ocho."),
v("fr_a2_u14_v09","un horaire","un horario","Mes horaires changent chaque semaine.","Mis horarios cambian cada semana."),
v("fr_a2_u14_v10","à temps partiel","a tiempo parcial","Elle travaille à temps partiel.","Ella trabaja a tiempo parcial."),
v("fr_a2_u14_v11","à temps plein","a tiempo completo","Il travaille à temps plein.","Él trabaja a tiempo completo."),
v("fr_a2_u14_v12","un salaire","un salario","Le salaire est versé chaque mois.","El salario se paga cada mes.")
];
const unit14=makeUnit(14,"Empleo y vida laboral","Habla de ofertas de trabajo, candidaturas, entrevistas, horarios y condiciones laborales.","Chercher un emploi y postuler à une offre describen la búsqueda de trabajo. Aller + infinitif forma el futur proche: je vais postuler. Depuis indica el inicio de una situación que continúa en el presente.","Postuler se construye con à: postuler à un poste. À temps partiel y à temps plein describen la jornada, no el horario concreto.",u14,[
{title:"Lección 1: Ofertas de empleo",objective:"Comprende anuncios y distingue un empleo de un puesto concreto.",grammar:"Un emploi se refiere al trabajo; un poste suele designar una función específica.",newWords:[0,1,2],review:[]},
{title:"Lección 2: CV y candidaturas",objective:"Describe los documentos que envías al solicitar un trabajo.",grammar:"Une candidature es la solicitud; envoyer un CV permite presentar la experiencia.",newWords:[3,4],review:[0,2]},
{title:"Lección 3: Entrevistas y experiencia",objective:"Habla de una entrevista y de tu experiencia profesional.",grammar:"Un entretien d'embauche es una entrevista para conseguir un empleo; avoir + durée expresa experiencia acumulada.",newWords:[5,6],review:[1,4]},
{title:"Lección 4: Compañeros y horarios",objective:"Describe con quién trabajas y cuándo empieza tu jornada.",grammar:"Un collègue es una persona del mismo equipo; un horaire indica las horas previstas.",newWords:[7,8],review:[3,6]},
{title:"Lección 5: Jornada y salario",objective:"Explica si trabajas a tiempo parcial o completo y pregunta por el salario.",grammar:"À temps partiel y à temps plein expresan la duración de la jornada; le salaire es la remuneración.",newWords:[9,10,11],review:[5,8]}
]);
const u15=[
v("fr_a2_u15_v01","un compte","una cuenta","J'ai créé un compte sur le site.","He creado una cuenta en el sitio."),
v("fr_a2_u15_v02","un mot de passe","una contraseña","Choisissez un mot de passe difficile.","Elija una contraseña difícil."),
v("fr_a2_u15_v03","se connecter","iniciar sesión / conectarse","Je me connecte à mon compte.","Inicio sesión en mi cuenta."),
v("fr_a2_u15_v04","une application","una aplicación","Cette application est facile à utiliser.","Esta aplicación es fácil de usar."),
v("fr_a2_u15_v05","une mise à jour","una actualización","Une mise à jour est disponible.","Hay una actualización disponible."),
v("fr_a2_u15_v06","télécharger","descargar","Je télécharge le document.","Descargo el documento."),
v("fr_a2_u15_v07","envoyer","enviar","Elle envoie une pièce jointe.","Ella envía un archivo adjunto."),
v("fr_a2_u15_v08","recevoir","recibir","Nous avons reçu votre message.","Hemos recibido su mensaje."),
v("fr_a2_u15_v09","répondre à","responder a","Je réponds à ton courriel.","Respondo a tu correo electrónico."),
v("fr_a2_u15_v10","une pièce jointe","un archivo adjunto","Le message contient une pièce jointe.","El mensaje contiene un archivo adjunto."),
v("fr_a2_u15_v11","un appel vidéo","una videollamada","Nous faisons un appel vidéo.","Hacemos una videollamada."),
v("fr_a2_u15_v12","une connexion Wi-Fi","una conexión Wi-Fi","La connexion Wi-Fi est lente.","La conexión Wi-Fi es lenta.")
];
const unit15=makeUnit(15,"Comunicación digital","Usa vocabulario para acceder a cuentas, intercambiar mensajes y comunicarse por internet.","Se connecter à indica acceder a una cuenta o servicio. Répondre à conserva la preposición à. El passé composé con avoir permite contar acciones terminadas: nous avons reçu.","Télécharger significa descargar desde internet; envoyer significa enviar. Répondre à requiere la preposición à.",u15,[
{title:"Lección 1: Cuentas y acceso",objective:"Habla de cuentas y de cómo acceder a ellas.",grammar:"Un compte suele protegerse con un mot de passe; se connecter es un verbo pronominal.",newWords:[0,1,2],review:[]},
{title:"Lección 2: Aplicaciones y actualizaciones",objective:"Describe una aplicación y comprende cuándo necesita actualizarse.",grammar:"Une mise à jour es una actualización de un programa o aplicación.",newWords:[3,4],review:[0,2]},
{title:"Lección 3: Descargar y enviar",objective:"Explica cómo descargas documentos y envías información.",grammar:"Télécharger y envoyer son verbos regulares en -er.",newWords:[5,6],review:[1,4]},
{title:"Lección 4: Mensajes y respuestas",objective:"Cuenta qué mensaje recibiste y a quién respondiste.",grammar:"Recevoir tiene un participio irregular: reçu. Répondre se construye con à.",newWords:[7,8],review:[3,6]},
{title:"Lección 5: Archivos y videollamadas",objective:"Habla de archivos adjuntos, videollamadas y conexión a internet.",grammar:"Une pièce jointe acompaña un mensaje; une connexion Wi-Fi permite acceder a una red inalámbrica.",newWords:[9,10,11],review:[5,8]}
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

completeFrenchA2LessonExercises([unit13,unit14,unit15]);
root.GUARDI_CURRICULUM_BLOCKS.fr.A2['13-15']={units:[unit13,unit14,unit15]};
})(typeof window!=='undefined'?window:globalThis);
