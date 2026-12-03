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
const u37=[
v('fr_a2_u37_v01','un cours','un curso / una clase','Je suis un cours de français le soir.','Sigo un curso de francés por la noche.'),
v('fr_a2_u37_v02','une formation','una formación','Cette formation dure six mois.','Esta formación dura seis meses.'),
v('fr_a2_u37_v03','une matière','una asignatura','Les sciences sont ma matière préférée.','Las ciencias son mi asignatura favorita.'),
v('fr_a2_u37_v04','un diplôme','un título / diploma','Elle prépare un diplôme professionnel.','Ella prepara un título profesional.'),
v('fr_a2_u37_v05','un examen','un examen','Nous avons un examen vendredi.','Tenemos un examen el viernes.'),
v('fr_a2_u37_v06','un devoir','una tarea / deber','Je dois terminer mon devoir ce soir.','Tengo que terminar mi tarea esta noche.'),
v('fr_a2_u37_v07','réviser','repasar / estudiar','Je révise mes notes avant le cours.','Repaso mis apuntes antes de la clase.'),
v('fr_a2_u37_v08','apprendre par cœur','aprender de memoria','Il faut apprendre cette liste par cœur.','Hay que aprender esta lista de memoria.'),
v('fr_a2_u37_v09','réussir','aprobar / lograr','Elle veut réussir son examen.','Ella quiere aprobar su examen.'),
v('fr_a2_u37_v10','échouer','fracasar / suspender','Il a peur d’échouer à l’examen.','Tiene miedo de suspender el examen.'),
v('fr_a2_u37_v11','une compétence','una competencia / habilidad','La communication est une compétence utile.','La comunicación es una habilidad útil.'),
v('fr_a2_u37_v12','s’améliorer','mejorar','Je pratique chaque jour pour m’améliorer.','Practico cada día para mejorar.')
];
const unit37=makeUnit(37,'Estudios y formación continua','Habla de cursos, asignaturas, evaluaciones y habilidades que desarrollas al aprender.','Suivre un cours significa asistir o participar en una clase. Réviser + objeto expresa repasar; réussir y échouer pueden construirse con à o con el nombre de una evaluación según el contexto.','Un cours puede ser una clase o un curso; une formation suele ser un programa organizado para adquirir conocimientos o habilidades.',u37,[
{title:'Lección 1: Cursos y formación',objective:'Distingue una clase de un programa de formación.',grammar:'Suivre un cours expresa asistir a una clase; une formation designa un programa de aprendizaje.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Asignaturas y títulos',objective:'Habla de las materias que estudias y del título que preparas.',grammar:'Une matière es una asignatura; un diplôme acredita una formación o un nivel alcanzado.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Exámenes y tareas',objective:'Nombra evaluaciones y trabajos que debes completar.',grammar:'Un examen evalúa conocimientos; un devoir es un trabajo o tarea que se debe realizar.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Técnicas de estudio',objective:'Explica cómo repasas y memorizas información.',grammar:'Réviser + objeto significa repasar; apprendre par cœur significa memorizar.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Resultados y habilidades',objective:'Habla de aprobar, suspender y mejorar tus competencias.',grammar:'Réussir un examen y échouer à un examen expresan resultados opuestos; s’améliorer es pronominal.',fresh:[9,10,11],review:[5,8]}
]);
const u38=[
v('fr_a2_u38_v01','un roman','una novela','Je lis un roman pendant le voyage.','Leo una novela durante el viaje.'),
v('fr_a2_u38_v02','un recueil','una colección / recopilación','Elle a acheté un recueil de poèmes.','Ella compró una recopilación de poemas.'),
v('fr_a2_u38_v03','un auteur','un autor','Cet auteur écrit des histoires courtes.','Este autor escribe historias cortas.'),
v('fr_a2_u38_v04','un lecteur','un lector','Le lecteur découvre un nouveau personnage.','El lector descubre un personaje nuevo.'),
v('fr_a2_u38_v05','un chapitre','un capítulo','Je termine le dernier chapitre ce soir.','Termino el último capítulo esta noche.'),
v('fr_a2_u38_v06','une bibliothèque','una biblioteca','La bibliothèque ferme à dix-huit heures.','La biblioteca cierra a las dieciocho horas.'),
v('fr_a2_u38_v07','emprunter','pedir prestado','Je voudrais emprunter ce livre.','Quisiera pedir prestado este libro.'),
v('fr_a2_u38_v08','rendre un livre','devolver un libro','Tu dois rendre le livre lundi.','Tienes que devolver el libro el lunes.'),
v('fr_a2_u38_v09','feuilleter','hojear','Elle feuillette le magazine dans le train.','Ella hojea la revista en el tren.'),
v('fr_a2_u38_v10','lire à voix haute','leer en voz alta','Il aime lire à voix haute aux enfants.','Le gusta leer en voz alta a los niños.'),
v('fr_a2_u38_v11','une intrigue','una trama','L’intrigue devient plus intéressante à la fin.','La trama se vuelve más interesante al final.'),
v('fr_a2_u38_v12','un personnage','un personaje','Mon personnage préféré apparaît au début.','Mi personaje favorito aparece al principio.')
];
const unit38=makeUnit(38,'Libros, lectura y bibliotecas','Describe libros, autores, historias y actividades de lectura o préstamo.','Emprunter un livre significa tomarlo prestado; rendre un livre indica devolverlo. Lire à voix haute describe la manera de leer, y feuilleter consiste en pasar páginas rápidamente.','Un auteur escribe una obra; un lecteur la lee. Une intrigue es el desarrollo de la historia, no el libro físico.',u38,[
{title:'Lección 1: Novelas y recopilaciones',objective:'Distingue distintos tipos de libros.',grammar:'Un roman suele contar una historia extensa; un recueil reúne textos, poemas u obras breves.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Autores y lectores',objective:'Habla de quien escribe y de quien lee una obra.',grammar:'Un auteur crea una obra; un lecteur la lee y descubre sus elementos.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Bibliotecas y préstamos',objective:'Explica cómo pedir prestado y devolver un libro.',grammar:'Emprunter significa tomar prestado; rendre un livre significa devolverlo.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Maneras de leer',objective:'Describe cómo hojeas o lees un texto en voz alta.',grammar:'Feuilleter es pasar páginas para mirar su contenido; à voix haute indica que se oye la lectura.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Historias y personajes',objective:'Comenta la trama y los personajes de una historia.',grammar:'Une intrigue es la sucesión de hechos de una historia; un personnage participa en ella.',fresh:[9,10,11],review:[5,8]}
]);
const u39=[
v('fr_a2_u39_v01','un club sportif','un club deportivo','Mon frère rejoint un club sportif.','Mi hermano se une a un club deportivo.'),
v('fr_a2_u39_v02','un joueur','un jugador','Le joueur s’entraîne trois fois par semaine.','El jugador entrena tres veces por semana.'),
v('fr_a2_u39_v03','un adversaire','un adversario','Notre adversaire est très rapide.','Nuestro adversario es muy rápido.'),
v('fr_a2_u39_v04','un terrain','un campo / una cancha','Le match se joue sur ce terrain.','El partido se juega en este campo.'),
v('fr_a2_u39_v05','un arbitre','un árbitro','L’arbitre arrête le match.','El árbitro detiene el partido.'),
v('fr_a2_u39_v06','un entraînement','un entrenamiento','L’entraînement commence à dix-sept heures.','El entrenamiento empieza a las diecisiete horas.'),
v('fr_a2_u39_v07','une compétition','una competición','Elle participe à une compétition régionale.','Ella participa en una competición regional.'),
v('fr_a2_u39_v08','s’entraîner','entrenar','Nous nous entraînons après le travail.','Entrenamos después del trabajo.'),
v('fr_a2_u39_v09','marquer un but','marcar un gol','Il essaie de marquer un but.','Intenta marcar un gol.'),
v('fr_a2_u39_v10','remporter','ganar / conseguir','Notre équipe veut remporter le match.','Nuestro equipo quiere ganar el partido.'),
v('fr_a2_u39_v11','perdre','perder','Ils ne veulent pas perdre la finale.','No quieren perder la final.'),
v('fr_a2_u39_v12','être en forme','estar en forma','Pour courir, il faut être en forme.','Para correr, hay que estar en forma.')
];
const unit39=makeUnit(39,'Deporte y actividad física','Habla de clubes, entrenamientos, competiciones y resultados deportivos.','S’entraîner es un verbo pronominal: je m’entraîne, nous nous entraînons. Remporter y perdre expresan resultados; marquer un but se usa en deportes como el fútbol.','Un entraînement es una sesión de práctica; une compétition es un evento en el que se mide el resultado.',u39,[
{title:'Lección 1: Clubes y jugadores',objective:'Identifica un club deportivo y a las personas que participan.',grammar:'Un club sportif organiza actividades; un joueur participa en un deporte o partido.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Campos y árbitros',objective:'Nombra el lugar de juego y a quien aplica las reglas.',grammar:'Un terrain es el espacio de juego; un arbitre supervisa el encuentro.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Entrenamientos y competiciones',objective:'Habla de las prácticas y de los eventos deportivos.',grammar:'Un entraînement es una sesión de práctica; une compétition reúne a participantes o equipos.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Practicar y marcar',objective:'Explica cómo entrenas y cómo se consigue un gol.',grammar:'S’entraîner es pronominal; marquer un but expresa conseguir un gol.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Ganar, perder y estar en forma',objective:'Describe resultados y condiciones físicas generales.',grammar:'Remporter un match significa ganarlo; perdre es su contrario; être en forme describe una buena condición física.',fresh:[9,10,11],review:[5,8]}
]);
const u40=[
v('fr_a2_u40_v01','être fier de','estar orgulloso de','Elle est fière de son travail.','Ella está orgullosa de su trabajo.'),
v('fr_a2_u40_v02','être déçu','estar decepcionado','Je suis déçu du résultat.','Estoy decepcionado con el resultado.'),
v('fr_a2_u40_v03','être inquiet','estar preocupado','Ses parents sont inquiets pour lui.','Sus padres están preocupados por él.'),
v('fr_a2_u40_v04','être soulagé','estar aliviado','Nous sommes soulagés après la nouvelle.','Estamos aliviados después de la noticia.'),
v('fr_a2_u40_v05','être surpris','estar sorprendido','Il est surpris par cette réponse.','Está sorprendido por esta respuesta.'),
v('fr_a2_u40_v06','être jaloux','estar celoso','Elle est parfois jalouse de sa sœur.','A veces está celosa de su hermana.'),
v('fr_a2_u40_v07','avoir confiance en','confiar en / tener confianza en','J’ai confiance en mes amis.','Confío en mis amigos.'),
v('fr_a2_u40_v08','se sentir coupable','sentirse culpable','Il se sent coupable de son erreur.','Se siente culpable por su error.'),
v('fr_a2_u40_v09','calme','tranquilo / calmado','Elle reste calme pendant la discussion.','Ella permanece tranquila durante la conversación.'),
v('fr_a2_u40_v10','généreux','generoso','Mon voisin est généreux avec tout le monde.','Mi vecino es generoso con todo el mundo.'),
v('fr_a2_u40_v11','timide','tímido','Au début, je suis un peu timide.','Al principio, soy un poco tímido.'),
v('fr_a2_u40_v12','impatient','impaciente','Les enfants sont impatients de partir.','Los niños están impacientes por salir.')
];
const unit40=makeUnit(40,'Emociones y rasgos de personalidad','Expresa emociones habituales y describe rasgos sencillos de personalidad.','Être + adjetivo expresa un estado o una característica; algunos adjetivos concuerdan en género y número. Avoir confiance en + persona expresa confianza; se sentir + adjetivo describe una sensación personal.','Être inquiet describe preocupación; être jaloux expresa celos. Être déçu puede completarse con de o par según el complemento.',u40,[
{title:'Lección 1: Orgullo y decepción',objective:'Expresa satisfacción personal y decepción ante un resultado.',grammar:'Être fier de y être déçu se construyen con être; fière concuerda en femenino.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Preocupación y alivio',objective:'Describe cómo cambia una emoción ante una noticia.',grammar:'Être inquiet y être soulagé describen estados emocionales; los adjetivos concuerdan con el sujeto.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Sorpresa y celos',objective:'Explica que una situación te sorprende o provoca celos.',grammar:'Être surpris par + causa; être jaloux de + persona o cosa.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Confianza y responsabilidad',objective:'Habla de la confianza y de reconocer un error.',grammar:'Avoir confiance en + persona expresa confianza; se sentir coupable describe un sentimiento de culpa.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Rasgos de personalidad',objective:'Describe a una persona con adjetivos sencillos.',grammar:'Calme, généreux, timide e impatient son adjetivos que concuerdan con el sustantivo.',fresh:[9,10,11],review:[5,8]}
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

completeFrenchA2LessonExercises([unit37,unit38,unit39,unit40]);
root.GUARDI_CURRICULUM_BLOCKS.fr.A2['37-40']={units:[unit37,unit38,unit39,unit40]};
})(typeof window!=='undefined'?window:globalThis);
