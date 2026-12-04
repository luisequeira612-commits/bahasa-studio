(function(root){
'use strict';
const v=(id,target,esp,ex)=>({id,target,esp,ex,verification:{status:'not_checked',sources:[]}});
const tr=(w,prompt,answer)=>({vocabId:w.id,type:'translate_es_target',prompt,answer,answerLanguage:'fr',explanation:'Traduce al francés.'});
const mc=(w)=>({vocabId:w.id,type:'mc',prompt:'¿Qué significa '+w.target+'?',options:[w.esp,'casa','agua'],answer:0,explanation:'Práctica de vocabulario.'});
const fill=(w,prompt)=>({vocabId:w.id,type:'fill',prompt,answer:w.target,acceptedAnswers:[w.target],answerLanguage:'fr',explanation:'Completa con el término adecuado.'});
const order=(w,prompt,sentence)=>{const correctOrder=sentence.replace(/[.!?,;:]/g,'').trim().split(/\s+/).filter(Boolean);return {vocabId:w.id,type:'order',prompt,words:[...correctOrder].reverse(),correctOrder,explanation:'Ordena las palabras.'};};
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});
function buildLessons(u,t,fillPrompt){return [
lesson('Lección 1: '+t[0][0],t[0][1],t[0][2],u.slice(0,3).map(w=>w.id),[],[tr(u[0],'Traduce «'+u[0].esp+'».',u[0].target),mc(u[1]),tr(u[2],'Traduce «'+u[2].esp+'».',u[2].target)]),
lesson('Lección 2: '+t[1][0],t[1][1],t[1][2],u.slice(3,5).map(w=>w.id),[u[0].id,u[2].id],[tr(u[0],'Repasa «'+u[0].esp+'».',u[0].target),tr(u[2],'Repasa «'+u[2].esp+'».',u[2].target),tr(u[3],'Traduce «'+u[3].esp+'».',u[3].target),fill(u[4],'Completa: '+u[4].ex.replace(u[4].target,'___'))]),
lesson('Lección 3: '+t[2][0],t[2][1],t[2][2],u.slice(5,8).map(w=>w.id),[u[3].id,u[4].id],[tr(u[3],'Repasa «'+u[3].esp+'».',u[3].target),tr(u[4],'Repasa «'+u[4].esp+'».',u[4].target),tr(u[5],'Traduce «'+u[5].esp+'».',u[5].target),mc(u[6]),tr(u[7],'Traduce «'+u[7].esp+'».',u[7].target)]),
lesson('Lección 4: '+t[3][0],t[3][1],t[3][2],u.slice(8,10).map(w=>w.id),[u[5].id,u[7].id],[tr(u[5],'Repasa «'+u[5].esp+'».',u[5].target),tr(u[7],'Repasa «'+u[7].esp+'».',u[7].target),tr(u[8],'Traduce «'+u[8].esp+'».',u[8].target),order(u[9],'Ordena: «'+u[9].ex+'»',u[9].ex)]),
lesson('Lección 5: '+t[4][0],t[4][1],t[4][2],u.slice(10,12).map(w=>w.id),[u[8].id,u[9].id],[tr(u[8],'Repasa «'+u[8].esp+'».',u[8].target),tr(u[9],'Repasa «'+u[9].esp+'».',u[9].target),mc(u[10]),fill(u[11],fillPrompt),tr(u[11],'Traduce «'+u[11].esp+'».',u[11].target)])
];}
function buildUnit(n,title,desc,grammar,trap,u,t,fillPrompt,orderPrompts){
const lessons=buildLessons(u,t,fillPrompt);
const exercises=[tr(u[0],'Traduce «'+u[0].esp+'».',u[0].target),tr(u[1],'Traduce «'+u[1].esp+'».',u[1].target),mc(u[2]),tr(u[3],'Traduce «'+u[3].esp+'».',u[3].target),fill(u[4],'Completa: '+u[4].ex.replace(u[4].target,'___')),tr(u[5],'Traduce «'+u[5].esp+'».',u[5].target),mc(u[6]),tr(u[7],'Traduce «'+u[7].esp+'».',u[7].target),tr(u[8],'Traduce «'+u[8].esp+'».',u[8].target),tr(u[9],'Traduce «'+u[9].esp+'».',u[9].target),order(u[10],orderPrompts[0].prompt,orderPrompts[0].sentence),tr(u[11],'Traduce «'+u[11].esp+'».',u[11].target),order(u[3],orderPrompts[1].prompt,orderPrompts[1].sentence),order(u[5],orderPrompts[2].prompt,orderPrompts[2].sentence),order(u[7],orderPrompts[3].prompt,orderPrompts[3].sentence)];
return {unitNumber:n,id:'fr_a1_u'+n,title,desc,grammar,trap,vocab:u,lessons,exercises};
}
const u22=[
v('fr_a1_u22_v01','médecin','médico','Je vais chez le médecin.'),
v('fr_a1_u22_v02','pharmacie','farmacia','La pharmacie est près de l’hôpital.'),
v('fr_a1_u22_v03','médicament','medicamento','Je prends un médicament.'),
v('fr_a1_u22_v04','ordonnance','receta médica','Le médecin donne une ordonnance.'),
v('fr_a1_u22_v05','rendez-vous','cita','J’ai un rendez-vous à dix heures.'),
v('fr_a1_u22_v06','fièvre','fiebre','J’ai de la fièvre.'),
v('fr_a1_u22_v07','tousser','toser','Je tousse beaucoup.'),
v('fr_a1_u22_v08','santé','salud','La santé est importante.'),
v('fr_a1_u22_v09','hôpital','hospital','L’hôpital est près du centre.'),
v('fr_a1_u22_v10','infirmier','enfermero','L’infirmier travaille à l’hôpital.'),
v('fr_a1_u22_v11','urgence','urgencia','C’est une urgence.'),
v('fr_a1_u22_v12','blessure','herida','J’ai une blessure au bras.')
];
const t22=[
['Consultar al médico','Pide ayuda y nombra al profesional de salud.','Chez + persona indica el lugar o profesional al que se acude: chez le médecin.'],
['Farmacia y tratamiento','Reconoce farmacia y medicamento en situaciones sencillas.','Pharmacie es femenino; médicament es masculino.'],
['La cita y la fiebre','Habla de una cita y expresa un síntoma.','Rendez-vous es masculino; avoir de la fièvre expresa tener fiebre.'],
['Toser y cuidar la salud','Describe un síntoma y habla de la salud.','Tousser es un verbo regular en -er; santé es femenino.'],
['Hospital y urgencias','Nombra personal, lugares y situaciones de atención médica.','Hôpital e infirmier son masculinos; urgence y blessure son femeninos.']
];
const u22x=buildUnit(22,'Unidad 22: La salud y las consultas','Explica un problema de salud sencillo y comprende palabras frecuentes de una consulta.','Usa chez le médecin para hablar de una consulta, avoir de la fièvre para expresar un síntoma y los nombres de lugares y personas de atención médica.',{title:'Avoir de la fièvre y avoir mal',detail:'En francés se dice avoir de la fièvre; para una parte del cuerpo se usa avoir mal à, por ejemplo j’ai mal au bras.'},u22,t22,'Completa: J’ai une ___ au bras.',[
{prompt:'Ordena: «Es una urgencia».',sentence:'C’est une urgence.'},
{prompt:'Ordena: «El médico da una receta».',sentence:'Le médecin donne une ordonnance.'},
{prompt:'Ordena: «Tengo fiebre».',sentence:'J’ai de la fièvre.'},
{prompt:'Ordena: «La salud es importante».',sentence:'La santé est importante.'}
]);
const u23=[
v('fr_a1_u23_v01','fête','fiesta','La fête commence à huit heures.'),
v('fr_a1_u23_v02','anniversaire','cumpleaños','C’est mon anniversaire.'),
v('fr_a1_u23_v03','cadeau','regalo','J’offre un cadeau.'),
v('fr_a1_u23_v04','inviter','invitar','Je vais inviter mes amis.'),
v('fr_a1_u23_v05','invitation','invitación','Merci pour l’invitation.'),
v('fr_a1_u23_v06','gâteau','pastel','Le gâteau est délicieux.'),
v('fr_a1_u23_v07','bougie','vela','Il y a une bougie sur le gâteau.'),
v('fr_a1_u23_v08','souhaiter','desear','Je souhaite un bon anniversaire.'),
v('fr_a1_u23_v09','félicitations','felicitaciones','Félicitations pour ton succès !'),
v('fr_a1_u23_v10','surprise','sorpresa','C’est une surprise.'),
v('fr_a1_u23_v11','invité','invitado','L’invité arrive à midi.'),
v('fr_a1_u23_v12','célébrer','celebrar','Nous allons célébrer son anniversaire.')
];
const t23=[
['Fiestas y cumpleaños','Nombra una fiesta y habla de un cumpleaños.','Fête y anniversaire son sustantivos; mon anniversaire usa el posesivo masculino.'],
['Regalos e invitaciones','Habla de un regalo y de una invitación.','Cadeau es masculino; invitation es femenino.'],
['El pastel y las velas','Describe elementos sencillos de una celebración.','Gâteau es masculino y bougie es femenino.'],
['Desear y felicitar','Usa souhaiter y félicitations para expresar buenos deseos.','Souhaiter es regular en -er; félicitations se usa normalmente en plural.'],
['Sorpresas e invitados','Habla de invitados y de celebrar juntos.','Invité puede variar a invitée; célébrer es un verbo regular en -er.']
];
const u23x=buildUnit(23,'Unidad 23: Las celebraciones y las invitaciones','Organiza una celebración sencilla, invita a alguien y expresa buenos deseos.','Usa inviter quelqu’un à para invitar a una persona, souhaiter un bon anniversaire para felicitar y aller + infinitivo para hablar de una celebración futura.',{title:'Inviter quelqu’un à',detail:'El verbo inviter se construye con una persona y à antes de la actividad: inviter un ami à une fête.'},u23,t23,'Completa: Nous allons ___ son anniversaire.',[
{prompt:'Ordena: «El invitado llega al mediodía».',sentence:'L’invité arrive à midi.'},
{prompt:'Ordena: «Voy a invitar a mis amigos».',sentence:'Je vais inviter mes amis.'},
{prompt:'Ordena: «El pastel está delicioso».',sentence:'Le gâteau est délicieux.'},
{prompt:'Ordena: «Deseo un feliz cumpleaños».',sentence:'Je veux souhaiter un bon anniversaire.'}
]);
const u24=[
v('fr_a1_u24_v01','semaine','semana','La semaine commence lundi.'),
v('fr_a1_u24_v02','lundi','lunes','Lundi, je travaille.'),
v('fr_a1_u24_v03','mardi','martes','Mardi, je vais au marché.'),
v('fr_a1_u24_v04','mercredi','miércoles','Mercredi, nous étudions.'),
v('fr_a1_u24_v05','jeudi','jueves','Le jeudi, elle a un cours.'),
v('fr_a1_u24_v06','vendredi','viernes','Vendredi, nous sortons.'),
v('fr_a1_u24_v07','samedi','sábado','Samedi, je fais du sport.'),
v('fr_a1_u24_v08','dimanche','domingo','Dimanche, je me repose.'),
v('fr_a1_u24_v09','calendrier','calendario','La date est sur le calendrier.'),
v('fr_a1_u24_v10','date','fecha','Quelle est la date aujourd’hui ?'),
v('fr_a1_u24_v11','prochain','próximo','À lundi prochain !'),
v('fr_a1_u24_v12','bientôt','pronto','À bientôt !')
];
const t24=[
['La semana','Reconoce semaine y sitúa actividades en una semana.','Semaine es femenino; les jours de la semaine se escriben con minúscula.'],
['Lunes y martes','Nombra los dos primeros días de la semana laboral.','Los días no llevan artículo al indicar una fecha concreta: lundi, je travaille.'],
['Miércoles y jueves','Nombra los días y organiza actividades sencillas.','Se usa mercredi y jeudi sin mayúscula en medio de una oración.'],
['Viernes y sábado','Habla de actividades al final de la semana.','Vendredi y samedi se usan sin artículo para indicar un día concreto.'],
['Domingo y próximos planes','Usa calendario, fecha, prochain y bientôt para hablar de planes.','Para un plan cercano se usa aller + infinitivo; prochain concuerda con el sustantivo.']
];
const u24x=buildUnit(24,'Unidad 24: La semana y los próximos planes','Organiza una semana sencilla, pregunta la fecha y habla de planes próximos.','Los días de la semana se escriben en minúscula; prochain concuerda con el sustantivo y bientôt indica que algo ocurrirá pronto.',{title:'Los días de la semana van en minúscula',detail:'En francés los días se escriben con minúscula: lundi, mardi, mercredi. Para un día próximo se puede decir lundi prochain.'},u24,t24,'Completa: Nous allons partir ___.',[
{prompt:'Ordena: «El próximo lunes».',sentence:'À lundi prochain.'},
{prompt:'Ordena: «El martes, trabajo».',sentence:'Mercredi, nous étudions.'},
{prompt:'Ordena: «El viernes, salimos».',sentence:'Vendredi, nous sortons.'},
{prompt:'Ordena: «El domingo, descanso».',sentence:'Dimanche, je me repose.'}
]);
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

completeFrenchA1LessonExercises([u22x,u23x,u24x]);
root.GUARDI_CURRICULUM_BLOCKS.fr.A1['22-24']={units:[u22x,u23x,u24x]};
})(typeof window!=='undefined'?window:globalThis);
