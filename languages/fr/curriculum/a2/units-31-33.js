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
const u31=[
v('fr_a2_u31_v01','une prévision météo','un pronóstico del tiempo','La prévision météo annonce de la pluie demain.','El pronóstico del tiempo anuncia lluvia mañana.'),
v('fr_a2_u31_v02','une averse','un chubasco','Une averse commence pendant notre promenade.','Un chubasco empieza durante nuestro paseo.'),
v('fr_a2_u31_v03','un orage','una tormenta','Un orage approche de la côte.','Una tormenta se acerca a la costa.'),
v('fr_a2_u31_v04','le brouillard','la niebla','Le brouillard réduit la visibilité sur la route.','La niebla reduce la visibilidad en la carretera.'),
v('fr_a2_u31_v05','la canicule','la ola de calor','La canicule dure plusieurs jours en été.','La ola de calor dura varios días en verano.'),
v('fr_a2_u31_v06','la sécheresse','la sequía','La sécheresse touche plusieurs régions.','La sequía afecta a varias regiones.'),
v('fr_a2_u31_v07','être couvert','estar nublado','Le ciel va être couvert cet après-midi.','El cielo estará nublado esta tarde.'),
v('fr_a2_u31_v08','faire doux','hacer una temperatura agradable','Il fait doux au printemps.','En primavera hace una temperatura agradable.'),
v('fr_a2_u31_v09','geler','helar / congelarse','L’eau peut geler pendant la nuit.','El agua puede helarse durante la noche.'),
v('fr_a2_u31_v10','un degré','un grado','La température descend à zéro degré.','La temperatura baja a cero grados.'),
v('fr_a2_u31_v11','une alerte météo','una alerta meteorológica','Une alerte météo conseille de rester chez soi.','Una alerta meteorológica aconseja quedarse en casa.'),
v('fr_a2_u31_v12','se protéger de','protegerse de','Il faut se protéger du soleil pendant la canicule.','Hay que protegerse del sol durante la ola de calor.')
];
const unit31=makeUnit(31,'Clima, pronósticos y fenómenos meteorológicos','Comprende pronósticos sencillos y describe fenómenos meteorológicos, temperaturas y precauciones.','La prévision météo anuncia un fenómeno o una temperatura. Faire doux describe una temperatura agradable; être couvert describe el cielo. Il faut + infinitivo expresa una precaución.','Une averse es un chubasco breve; un orage es una tormenta con actividad eléctrica. La sécheresse es la falta prolongada de lluvia; la canicule es un periodo de calor intenso.',u31,[
{title:'Lección 1: El pronóstico del tiempo',objective:'Comprende un pronóstico y reconoce fenómenos de lluvia.',grammar:'Une prévision météo anuncia el tiempo esperado; une averse es una lluvia breve e intensa.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Niebla y temperaturas',objective:'Describe la niebla y los periodos de calor intenso.',grammar:'Le brouillard reduce la visibilidad; la canicule nombra un periodo de calor excepcional.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Sequía y cielo',objective:'Habla de periodos sin lluvia y describe el estado del cielo.',grammar:'La sécheresse nombra la falta prolongada de lluvia; être couvert describe un cielo con nubes.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Temperaturas y heladas',objective:'Describe temperaturas suaves y el agua que se congela.',grammar:'Faire doux es una expresión impersonal; geler es un verbo; un degré expresa una unidad de temperatura.',fresh:[7,8,9],review:[3,6]},
{title:'Lección 5: Alertas y precauciones',objective:'Comprende una alerta meteorológica y expresa cómo protegerse.',grammar:'Une alerte météo comunica un riesgo; se protéger de + sustantivo indica la protección necesaria.',fresh:[10,11],review:[7,8,9]}
]);
const u32=[
v('fr_a2_u32_v01','une pièce de théâtre','una obra de teatro','Nous allons voir une pièce de théâtre samedi.','Vamos a ver una obra de teatro el sábado.'),
v('fr_a2_u32_v02','un spectacle','un espectáculo','Le spectacle commence à vingt heures.','El espectáculo empieza a las veinte horas.'),
v('fr_a2_u32_v03','une scène','un escenario / una escena','L’actrice entre en scène.','La actriz entra en escena.'),
v('fr_a2_u32_v04','un acteur','un actor','Cet acteur joue dans une comédie.','Este actor actúa en una comedia.'),
v('fr_a2_u32_v05','une actrice','una actriz','L’actrice interprète le personnage principal.','La actriz interpreta al personaje principal.'),
v('fr_a2_u32_v06','un rôle','un papel','Il joue le rôle d’un médecin.','Él interpreta el papel de un médico.'),
v('fr_a2_u32_v07','une représentation','una función / representación','La représentation dure deux heures.','La función dura dos horas.'),
v('fr_a2_u32_v08','un spectateur','un espectador','Chaque spectateur reçoit un programme.','Cada espectador recibe un programa.'),
v('fr_a2_u32_v09','une salle','una sala','La salle accueille les spectateurs avant le spectacle.','La sala recibe a los espectadores antes del espectáculo.'),
v('fr_a2_u32_v10','applaudir','aplaudir','Les spectateurs applaudissent les artistes.','Los espectadores aplauden a los artistas.'),
v('fr_a2_u32_v11','interpréter','interpretar','Elle interprète une chanson traditionnelle.','Ella interpreta una canción tradicional.'),
v('fr_a2_u32_v12','avoir lieu','tener lugar / celebrarse','La représentation a lieu dans le centre culturel.','La función tiene lugar en el centro cultural.')
];
const unit32=makeUnit(32,'Teatro, espectáculos y artes escénicas','Habla de obras teatrales, artistas, personajes, funciones y reacciones del público.','Une pièce de théâtre es una obra; une représentation es una función concreta. Jouer le rôle de + personaje expresa interpretar un papel. Avoir lieu indica dónde o cuándo sucede algo.','Un acteur o une actrice interpreta un papel; un spectateur asiste como público. Un spectacle es más amplio que una obra de teatro.',u32,[
{title:'Lección 1: Obras y espectáculos',objective:'Distingue una obra teatral de un espectáculo en general.',grammar:'Une pièce de théâtre nombra una obra escrita o representada; un spectacle puede ser teatral o musical.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Actores y actrices',objective:'Identifica a quienes interpretan una obra.',grammar:'Acteur y actrice designan a los intérpretes; scène puede referirse al escenario.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Personajes y papeles',objective:'Explica qué papel interpreta una persona.',grammar:'Jouer le rôle de + nombre describe el personaje interpretado.',fresh:[5,6],review:[1,3]},
{title:'Lección 4: Espectadores y aplausos',objective:'Describe a los espectadores y el espacio de una función.',grammar:'Un spectateur asiste a una función; une salle es el espacio donde se presenta; applaudir expresa aprobación.',fresh:[7,8,9],review:[4,6]}, 
{title:'Lección 5: Interpretar y asistir',objective:'Habla de una interpretación y de dónde tiene lugar una función.',grammar:'Interpréter puede referirse a una canción o un papel; avoir lieu indica dónde o cuándo sucede un evento.',fresh:[10,11],review:[5,8,9]}
]);
const u33=[
v('fr_a2_u33_v01','une tradition','una tradición','Cette tradition existe depuis longtemps.','Esta tradición existe desde hace mucho tiempo.'),
v('fr_a2_u33_v02','une coutume','una costumbre','C’est une coutume de partager un repas en famille.','Es una costumbre compartir una comida en familia.'),
v('fr_a2_u33_v03','un festival culturel','un festival cultural','Le festival culturel attire des visiteurs de la région.','El festival cultural atrae a visitantes de la región.'),
v('fr_a2_u33_v04','un défilé','un desfile','Le défilé traverse les rues du centre.','El desfile atraviesa las calles del centro.'),
v('fr_a2_u33_v05','un costume','un traje / disfraz','Les danseurs portent un costume coloré.','Los bailarines llevan un traje colorido.'),
v('fr_a2_u33_v06','une cérémonie','una ceremonia','La cérémonie commence à midi.','La ceremonia empieza al mediodía.'),
v('fr_a2_u33_v07','un feu d’artifice','un espectáculo de fuegos artificiales','Le feu d’artifice illumine le ciel.','El espectáculo de fuegos artificiales ilumina el cielo.'),
v('fr_a2_u33_v08','décorer','decorar','Nous allons décorer la place avec des fleurs.','Vamos a decorar la plaza con flores.'),
v('fr_a2_u33_v09','commémorer','conmemorar','Les habitants commémorent cette date importante.','Los habitantes conmemoran esta fecha importante.'),
v('fr_a2_u33_v10','offrir','regalar / ofrecer','Ils vont offrir des fleurs aux artistes.','Van a regalar flores a los artistas.'),
v('fr_a2_u33_v11','adresser ses vœux à','expresar sus buenos deseos a','Je voudrais adresser mes vœux à ma voisine.','Quisiera expresar mis buenos deseos a mi vecina.'),
v('fr_a2_u33_v12','une occasion','una ocasión','C’est une occasion de retrouver la famille.','Es una ocasión para reunirse con la familia.')
];
const unit33=makeUnit(33,'Fiestas, tradiciones y celebraciones','Describe costumbres, fiestas tradicionales, ceremonias y actividades culturales compartidas.','Une tradition y une coutume describen prácticas transmitidas o habituales. Célébrer + événement expresa participar en una celebración. Offrir quelque chose à quelqu’un indica a quién se da un regalo.','Un festival culturel es un evento artístico o cultural; un défilé es un recorrido organizado; un feu d’artifice es un espectáculo pirotécnico.',u33,[
{title:'Lección 1: Tradiciones y costumbres',objective:'Describe una práctica cultural habitual.',grammar:'Une tradition se transmite entre generaciones; une coutume es una práctica habitual de un grupo.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Desfiles y trajes',objective:'Habla de un desfile y de la ropa tradicional.',grammar:'Un défilé recorre un espacio; un costume puede ser un traje tradicional o de representación.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Ceremonias y fuegos artificiales',objective:'Reconoce actividades que forman parte de una celebración.',grammar:'Une cérémonie es un acto organizado; un feu d’artifice es un espectáculo de luces en el cielo.',fresh:[5,6],review:[1,3]},
{title:'Lección 4: Preparar y conmemorar',objective:'Explica cómo se prepara un espacio y se recuerda una fecha importante.',grammar:'Décorer + lugar indica adornar; commémorer + fecha recuerda un acontecimiento importante.',fresh:[7,8],review:[4,6]}, 
{title:'Lección 5: Regalos y buenos deseos',objective:'Ofrece un regalo y expresa buenos deseos.',grammar:'Offrir quelque chose à quelqu’un indica destinatario; adresser ses vœux à + persona expresa buenos deseos.',fresh:[9,10,11],review:[5,8]}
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

completeFrenchA2LessonExercises([unit31,unit32,unit33]);
root.GUARDI_CURRICULUM_BLOCKS.fr.A2['31-33']={units:[unit31,unit32,unit33]};
})(typeof window!=='undefined'?window:globalThis);
