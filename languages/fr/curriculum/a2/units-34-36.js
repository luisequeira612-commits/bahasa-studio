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

const u34=[
v('fr_a2_u34_v01','un emploi','un empleo','Je cherche un emploi dans ma ville.','Busco un empleo en mi ciudad.'),
v('fr_a2_u34_v02','un métier','un oficio / profesión','Elle aime son métier.','A ella le gusta su profesión.'),
v('fr_a2_u34_v03','un collègue','un compañero de trabajo','Mon collègue travaille avec moi.','Mi compañero de trabajo trabaja conmigo.'),
v('fr_a2_u34_v04','un entretien d’embauche','una entrevista de trabajo','J’ai un entretien d’embauche demain.','Tengo una entrevista de trabajo mañana.'),
v('fr_a2_u34_v05','un CV','un currículum','J’envoie mon CV par courriel.','Envío mi currículum por correo electrónico.'),
v('fr_a2_u34_v06','une candidature','una candidatura','Ma candidature est complète.','Mi candidatura está completa.'),
v('fr_a2_u34_v07','postuler','solicitar un puesto / postularse','Je vais postuler à cette offre.','Voy a postularme a esta oferta.'),
v('fr_a2_u34_v08','embaucher','contratar','Cette entreprise veut embaucher deux personnes.','Esta empresa quiere contratar a dos personas.'),
v('fr_a2_u34_v09','un salaire','un salario','Le salaire dépend de l’expérience.','El salario depende de la experiencia.'),
v('fr_a2_u34_v10','un horaire','un horario','Mon horaire commence à huit heures.','Mi horario empieza a las ocho.'),
v('fr_a2_u34_v11','à temps partiel','a tiempo parcial','Elle travaille à temps partiel.','Ella trabaja a tiempo parcial.'),
v('fr_a2_u34_v12','à temps plein','a tiempo completo','Il travaille à temps plein.','Él trabaja a tiempo completo.')
];
const unit34=makeUnit(34,'Trabajo y búsqueda de empleo','Habla de profesiones, compañeros, candidaturas y condiciones laborales básicas.','Un emploi designa un puesto de trabajo y un métier una profesión u oficio. Postuler à + oferta expresa solicitar un puesto. À temps partiel y à temps plein indican la duración habitual del trabajo.','Un emploi no significa exactamente métier: emploi se refiere al puesto o trabajo que se tiene; métier se refiere a la profesión u oficio.',u34,[
{title:'Lección 1: Empleos y profesiones',objective:'Distingue un puesto de trabajo de una profesión.',grammar:'Un emploi se refiere al trabajo o puesto; un métier identifica la profesión u oficio.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Candidaturas y entrevistas',objective:'Habla de una candidatura y de una entrevista laboral.',grammar:'Une candidature es la solicitud presentada; un entretien d’embauche es la entrevista para un puesto.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Solicitar y contratar',objective:'Explica que alguien solicita un puesto y que una empresa contrata.',grammar:'Postuler à + puesto/oferta expresa solicitar; embaucher significa contratar a una persona.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Salario y horario',objective:'Describe condiciones básicas de un empleo.',grammar:'Un salaire es la remuneración; un horaire indica las horas previstas de trabajo.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Jornada laboral',objective:'Distingue trabajo a tiempo parcial y a tiempo completo.',grammar:'À temps partiel y à temps plein describen la modalidad de jornada.',fresh:[9,10,11],review:[5,8]}
]);
const u35=[
v('fr_a2_u35_v01','un écran','una pantalla','Je regarde l’écran de mon téléphone.','Miro la pantalla de mi teléfono.'),
v('fr_a2_u35_v02','un mot de passe','una contraseña','Je dois changer mon mot de passe.','Tengo que cambiar mi contraseña.'),
v('fr_a2_u35_v03','un compte en ligne','una cuenta en línea','J’ai créé un compte en ligne.','Creé una cuenta en línea.'),
v('fr_a2_u35_v04','une pièce jointe','un archivo adjunto','Le message contient une pièce jointe.','El mensaje contiene un archivo adjunto.'),
v('fr_a2_u35_v05','un lien','un enlace','Cliquez sur le lien dans le message.','Haga clic en el enlace del mensaje.'),
v('fr_a2_u35_v06','une notification','una notificación','Je reçois une notification sur mon téléphone.','Recibo una notificación en mi teléfono.'),
v('fr_a2_u35_v07','télécharger','descargar','Je vais télécharger le document.','Voy a descargar el documento.'),
v('fr_a2_u35_v08','envoyer','enviar','Je peux envoyer le fichier maintenant.','Puedo enviar el archivo ahora.'),
v('fr_a2_u35_v09','enregistrer','guardar','N’oublie pas d’enregistrer le document.','No olvides guardar el documento.'),
v('fr_a2_u35_v10','se connecter','iniciar sesión / conectarse','Je dois me connecter à mon compte.','Tengo que iniciar sesión en mi cuenta.'),
v('fr_a2_u35_v11','en ligne','en línea','Le service est disponible en ligne.','El servicio está disponible en línea.'),
v('fr_a2_u35_v12','hors ligne','sin conexión / fuera de línea','Cette application fonctionne hors ligne.','Esta aplicación funciona sin conexión.')
];
const unit35=makeUnit(35,'Tecnología y vida digital','Comprende acciones digitales frecuentes y habla de cuentas, mensajes, archivos y conexión.','Se connecter à + cuenta expresa acceder a un servicio. Télécharger y enregistrer describen acciones sobre archivos. En ligne y hors ligne indican si un servicio funciona conectado a Internet o sin conexión.','Télécharger significa descargar; envoyer significa enviar. Enregistrer un document significa guardarlo, no registrarse en un servicio.',u35,[
{title:'Lección 1: Pantallas y acceso',objective:'Nombra elementos básicos de un dispositivo y protege el acceso a una cuenta.',grammar:'Un écran es la superficie donde se muestra la información; un mot de passe protege una cuenta.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Mensajes y archivos',objective:'Identifica un archivo adjunto y un enlace dentro de un mensaje.',grammar:'Une pièce jointe es un archivo añadido a un mensaje; un lien permite acceder a otra página o recurso.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Notificaciones y descargas',objective:'Habla de avisos del teléfono y de descargar documentos.',grammar:'Une notification informa de una actividad; télécharger + objeto indica obtener un archivo en el dispositivo.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Enviar y guardar',objective:'Envía y guarda un archivo digital.',grammar:'Envoyer transmite un archivo o mensaje; enregistrer guarda una copia para usarla después.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Conectarse o trabajar sin conexión',objective:'Explica si una aplicación o servicio funciona conectado o sin conexión.',grammar:'Se connecter à + cuenta indica acceso; en ligne y hors ligne describen el estado de conexión.',fresh:[9,10,11],review:[5,8]}
]);
const u36=[
v('fr_a2_u36_v01','un déchet','un residuo','Il faut trier les déchets.','Hay que separar los residuos.'),
v('fr_a2_u36_v02','le recyclage','el reciclaje','Le recyclage réduit certains déchets.','El reciclaje reduce algunos residuos.'),
v('fr_a2_u36_v03','une bouteille réutilisable','una botella reutilizable','J’utilise une bouteille réutilisable au travail.','Uso una botella reutilizable en el trabajo.'),
v('fr_a2_u36_v04','économiser l’eau','ahorrar agua','Nous devons économiser l’eau.','Debemos ahorrar agua.'),
v('fr_a2_u36_v05','économiser l’énergie','ahorrar energía','Éteindre la lumière permet d’économiser l’énergie.','Apagar la luz permite ahorrar energía.'),
v('fr_a2_u36_v06','trier','separar / clasificar','Nous trions le papier et le verre.','Separamos el papel y el vidrio.'),
v('fr_a2_u36_v07','réutiliser','reutilizar','Je préfère réutiliser ce sac.','Prefiero reutilizar esta bolsa.'),
v('fr_a2_u36_v08','réduire','reducir','Il faut réduire la consommation de plastique.','Hay que reducir el consumo de plástico.'),
v('fr_a2_u36_v09','une consommation','un consumo','Notre consommation d’eau est trop élevée.','Nuestro consumo de agua es demasiado alto.'),
v('fr_a2_u36_v10','respectueux de l’environnement','respetuoso con el medio ambiente','Ce produit est respectueux de l’environnement.','Este producto es respetuoso con el medio ambiente.'),
v('fr_a2_u36_v11','une ressource','un recurso','L’eau est une ressource précieuse.','El agua es un recurso valioso.'),
v('fr_a2_u36_v12','protéger la nature','proteger la naturaleza','Nous pouvons protéger la nature ensemble.','Podemos proteger la naturaleza juntos.')
];
const unit36=makeUnit(36,'Medio ambiente y consumo responsable','Habla de residuos, reciclaje, ahorro de recursos y acciones sencillas para proteger el medio ambiente.','Trier, réutiliser y réduire son verbos en -er y expresan acciones concretas. Économiser + recurso indica usar menos. Respectueux de l’environnement describe algo que causa menos impacto ambiental.','Économiser l’eau y économiser l’énergie expresan reducir el uso; réduire puede referirse a una cantidad o consumo. Réutiliser significa usar de nuevo un objeto, no simplemente reciclarlo.',u36,[
{title:'Lección 1: Residuos y reciclaje',objective:'Identifica residuos y explica por qué se clasifican.',grammar:'Un déchet es algo que se desecha; le recyclage permite transformar ciertos materiales para volver a utilizarlos.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Ahorrar agua y energía',objective:'Explica acciones sencillas para ahorrar recursos.',grammar:'Économiser + recurso expresa usar menos; économiser l’eau y l’énergie son expresiones frecuentes.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Separar y reutilizar',objective:'Habla de clasificar residuos y volver a usar objetos.',grammar:'Trier separa por categorías; réutiliser significa usar de nuevo un objeto.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Reducir el consumo',objective:'Explica cómo reducir el uso de determinados materiales.',grammar:'Réduire + sustantivo expresa disminuir una cantidad; une consommation indica la cantidad o manera de consumir.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Proteger el entorno',objective:'Describe productos y acciones respetuosos con el medio ambiente.',grammar:'Respectueux de l’environnement describe una característica; protéger la nature expresa una acción de cuidado.',fresh:[9,10,11],review:[5,8]}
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
        if (type === 'mc') exercise = {vocabId:word.id,type,prompt,options,answer:0,explanation:'Comprueba el significado del vocabulario trabajado en esta lección.'};
        else if (type === 'translate_es_target') exercise = {vocabId:word.id,type,prompt,answer:word.target,answerLanguage:'fr',explanation:'Recupera la expresión francesa a partir de su significado en español.'};
        else if (type === 'fill') exercise = {vocabId:word.id,type,prompt,answer:word.target,acceptedAnswers:[word.target],answerLanguage:'fr',explanation:'Completa con la forma francesa estudiada.'};
        else exercise = {vocabId:word.id,type,prompt,words:tokens.slice().reverse(),correctOrder:tokens,explanation:'Reconstruye el ejemplo francés de esta lección.'};
        exercises.push(exercise); prompts.add(prompt); counts[type]++; added++;
      }
      if (exercises.length !== 12) throw new Error(unit.id + ' ' + lesson.title + ': expected 12 lesson exercises, got ' + exercises.length);
      lesson.exercises = exercises;
    }
  }
}

completeFrenchA2LessonExercises([unit34,unit35,unit36]);
root.GUARDI_CURRICULUM_BLOCKS.fr.A2['34-36']={units:[unit34,unit35,unit36]};
})(typeof window!=='undefined'?window:globalThis);
