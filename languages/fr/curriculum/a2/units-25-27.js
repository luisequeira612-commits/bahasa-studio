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
const u25=[
v('fr_a2_u25_v01','un journal','un periódico','Je lis un journal le matin.','Leo un periódico por la mañana.'),
v('fr_a2_u25_v02','une actualité','una noticia / actualidad','Cette actualité est importante pour la ville.','Esta noticia es importante para la ciudad.'),
v('fr_a2_u25_v03','un article','un artículo','J’ai lu un article sur les transports.','Leí un artículo sobre el transporte.'),
v('fr_a2_u25_v04','un titre','un titular','Le titre résume le sujet de l’article.','El titular resume el tema del artículo.'),
v('fr_a2_u25_v05','un reportage','un reportaje','Nous regardons un reportage à la télévision.','Vemos un reportaje en la televisión.'),
v('fr_a2_u25_v06','un journaliste','un periodista','Le journaliste pose des questions aux témoins.','El periodista hace preguntas a los testigos.'),
v('fr_a2_u25_v07','une source','una fuente','Il faut vérifier la source de cette information.','Hay que comprobar la fuente de esta información.'),
v('fr_a2_u25_v08','une rumeur','un rumor','Cette rumeur n’est pas confirmée.','Este rumor no está confirmado.'),
v('fr_a2_u25_v09','une information','una información','Cette information vient d’un site officiel.','Esta información viene de un sitio oficial.'),
v('fr_a2_u25_v10','un sujet','un tema','Le sujet du reportage est la santé.','El tema del reportaje es la salud.'),
v('fr_a2_u25_v11','consulter','consultar','Je vais consulter le site du journal.','Voy a consultar el sitio del periódico.'),
v('fr_a2_u25_v12','publier','publicar','Le journal publie un nouvel article.','El periódico publica un nuevo artículo.')
];
const unit25=makeUnit(25,'Noticias, prensa e información','Comprende noticias sencillas, identifica fuentes y distingue una información confirmada de un rumor.','Un titre resume le sujet d’un article. Consulter y publier son verbes en -er. Il faut + infinitif exprime une nécessité générale. Une source permet d’identifier l’origine d’une information.','Un journal es el periódico; un journaliste es la persona que informa. Une rumeur no equivale a una información confirmada. Consulter significa consultar un medio o una fuente; publier significa hacer pública una información.',u25,[
{title:'Lección 1: La prensa y las noticias',objective:'Identifica un periódico y una noticia de actualidad.',grammar:'Un journal es una publicación; une actualité nombra un hecho reciente o un asunto de actualidad.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Titulares y reportajes',objective:'Reconoce el tema principal de un artículo o reportaje.',grammar:'Un titre resume un contenido; un reportage presenta información sobre un tema.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Quién informa',objective:'Identifica a la persona que informa y el origen de los datos.',grammar:'Un journaliste prepara o presenta información; une source indica de dónde procede.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Rumores e información',objective:'Distingue un rumor de una información comprobable.',grammar:'Une rumeur no está necesariamente confirmada; une information puede proceder de una fuente identificable.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Consultar y publicar',objective:'Habla de comprobar datos y publicar una noticia.',grammar:'Consulter y publier son infinitivos; il faut + infinitivo expresa una necesidad.',fresh:[9,10,11],review:[5,8]}
]);
const u26=[
v('fr_a2_u26_v01','un malentendu','un malentendido','Il y a eu un malentendu entre nous.','Hubo un malentendido entre nosotros.'),
v('fr_a2_u26_v02','se disputer','discutir / pelearse','Ils ne veulent pas se disputer.','No quieren pelearse.'),
v('fr_a2_u26_v03','se réconcilier','reconciliarse','Les deux amis vont se réconcilier.','Los dos amigos van a reconciliarse.'),
v('fr_a2_u26_v04','s’excuser','disculparse','Je voudrais m’excuser pour mon retard.','Quisiera disculparme por mi retraso.'),
v('fr_a2_u26_v05','pardonner','perdonar','Elle peut pardonner cette erreur.','Ella puede perdonar este error.'),
v('fr_a2_u26_v06','s’entendre avec','llevarse bien con','Je m’entends bien avec mes collègues.','Me llevo bien con mis compañeros.'),
v('fr_a2_u26_v07','faire connaissance','conocerse','Nous allons faire connaissance avec les voisins.','Vamos a conocer a los vecinos.'),
v('fr_a2_u26_v08','rendre visite à','visitar','Je vais rendre visite à ma tante dimanche.','Voy a visitar a mi tía el domingo.'),
v('fr_a2_u26_v09','un invité','un invitado','Chaque invité reçoit un message.','Cada invitado recibe un mensaje.'),
v('fr_a2_u26_v10','accueillir','recibir / dar la bienvenida','Nous allons accueillir les nouveaux voisins.','Vamos a dar la bienvenida a los nuevos vecinos.'),
v('fr_a2_u26_v11','un désaccord','un desacuerdo','Ils ont un désaccord sur ce sujet.','Tienen un desacuerdo sobre este tema.'),
v('fr_a2_u26_v12','un comportement','un comportamiento','Son comportement est respectueux.','Su comportamiento es respetuoso.')
];
const unit26=makeUnit(26,'Relaciones, desacuerdos y reconciliación','Describe malentendidos y desacuerdos, se disculpa y habla de cómo mantener buenas relaciones con otras personas.','Se disputer, se réconcilier, s’excuser y s’entendre son verbos pronominales. Pardonner se construye con à cuando se indica a quién se perdona. Faire connaissance y rendre visite à son expresiones fijas.','S’excuser significa disculparse; pardonner significa perdonar. S’entendre avec describe una relación, no la comprensión literal de un mensaje.',u26,[
{title:'Lección 1: Los malentendidos',objective:'Explica que hubo una confusión entre dos personas.',grammar:'Un malentendu nombra una confusión en la comunicación; un désaccord expresa que dos personas no comparten una opinión.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Disculparse y perdonar',objective:'Se disculpa y responde a una disculpa.',grammar:'S’excuser es pronominal; pardonner puede llevar à + persona.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Llevarse bien',objective:'Describe la relación con amigos, vecinos o compañeros.',grammar:'S’entendre avec + persona expresa llevarse bien; el pronombre cambia según el sujeto.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Visitas e invitados',objective:'Habla de visitar a alguien y recibir invitados.',grammar:'Rendre visite à se construye con à; accueillir significa recibir o dar la bienvenida.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Convivencia respetuosa',objective:'Describe un comportamiento y cómo resolver un desacuerdo.',grammar:'Un comportement describe una manera de actuar; se réconcilier indica recuperar una buena relación.',fresh:[9,10,11],review:[5,8]}
]);
const u27=[
v('fr_a2_u27_v01','une association','una asociación','Cette association aide les familles du quartier.','Esta asociación ayuda a las familias del barrio.'),
v('fr_a2_u27_v02','un bénévole','un voluntario','Un bénévole accueille les participants.','Un voluntario recibe a los participantes.'),
v('fr_a2_u27_v03','faire du bénévolat','hacer voluntariado','Elle veut faire du bénévolat le samedi.','Ella quiere hacer voluntariado el sábado.'),
v('fr_a2_u27_v04','un événement','un evento','L’événement commence à dix heures.','El evento empieza a las diez.'),
v('fr_a2_u27_v05','un atelier','un taller','Les enfants participent à un atelier créatif.','Los niños participan en un taller creativo.'),
v('fr_a2_u27_v06','une collecte','una colecta','Nous organisons une collecte de vêtements.','Organizamos una colecta de ropa.'),
v('fr_a2_u27_v07','un membre','un miembro','Chaque membre peut proposer une idée.','Cada miembro puede proponer una idea.'),
v('fr_a2_u27_v08','un projet collectif','un proyecto colectivo','Le projet collectif réunit plusieurs voisins.','El proyecto colectivo reúne a varios vecinos.'),
v('fr_a2_u27_v09','s’inscrire à','inscribirse en','Je vais m’inscrire à l’atelier de cuisine.','Voy a inscribirme en el taller de cocina.'),
v('fr_a2_u27_v10','donner un coup de main','echar una mano','Nous pouvons donner un coup de main samedi.','Podemos echar una mano el sábado.'),
v('fr_a2_u27_v11','une équipe','un equipo','Notre équipe prépare la salle.','Nuestro equipo prepara la sala.'),
v('fr_a2_u27_v12','organiser','organizar','Les voisins veulent organiser une fête.','Los vecinos quieren organizar una fiesta.')
];
const unit27=makeUnit(27,'Asociaciones y participación comunitaria','Habla de asociaciones locales, voluntariado y actividades organizadas en grupo.','Faire du bénévolat nombra una actividad voluntaria. S’inscrire à se construye con à. Donner un coup de main es una expresión idiomática para ofrecer ayuda. Organiser + sustantivo indica preparar una actividad.','Un bénévole participa sin recibir un salario por esa actividad; un membre forma parte de una asociación o equipo. S’inscrire à no es lo mismo que participer à.',u27,[
{title:'Lección 1: Asociaciones y voluntariado',objective:'Identifica una asociación y explica qué hace una persona voluntaria.',grammar:'Une association es una organización; un bénévole realiza una actividad voluntaria.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Eventos y talleres',objective:'Habla de eventos y actividades organizadas para un grupo.',grammar:'Un événement es una actividad especial; un atelier es una sesión práctica sobre un tema.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Colectas y miembros',objective:'Describe una colecta y las personas que colaboran.',grammar:'Une collecte reúne objetos o fondos; un membre pertenece a una organización.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Proyectos en grupo',objective:'Explica cómo un proyecto reúne a varias personas.',grammar:'Un projet collectif se realiza en grupo; une équipe reúne a personas que colaboran.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Ayudar y organizar',objective:'Ofrece ayuda y habla de organizar una actividad comunitaria.',grammar:'Donner un coup de main ofrece ayuda; organiser + sustantivo expresa preparar una actividad.',fresh:[9,10,11],review:[5,8]}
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

completeFrenchA2LessonExercises([unit25,unit26,unit27]);
root.GUARDI_CURRICULUM_BLOCKS.fr.A2['25-27']={units:[unit25,unit26,unit27]};
})(typeof window!=='undefined'?window:globalThis);
