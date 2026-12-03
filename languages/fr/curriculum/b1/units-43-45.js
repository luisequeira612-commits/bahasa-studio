(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const tr=w=>({vocabId:w.id,type:'translate_es_target',prompt:'Traduce «'+w.esp+'» al francés.',answer:w.target,answerLanguage:'fr',explanation:'Elige la expresión francesa que corresponde al contexto.'});
const mc=(w,d1,d2)=>({vocabId:w.id,type:'mc',prompt:'¿Qué significa «'+w.target+'»?',options:[w.esp,d1,d2],answer:0,explanation:'Relaciona la expresión con su significado contextual.'});
const order=w=>{const correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:w.id,type:'order',prompt:'Ordena las palabras para expresar «'+w.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye la frase con los tokens disponibles.'};};
const write=(w,prompt,hint,modelAnswer)=>({vocabId:w.id,type:'write',prompt,hint,modelAnswer,explanation:'Producción guiada; el modelo es una respuesta posible, no la única.'});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,vocab)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises:[...vocabIds,...reviewVocabIds].map(id=>tr(vocab.find(w=>w.id===id)))});
const makeUnit=(number,title,desc,grammar,trap,vocab,defs,writing)=>{
 const lessons=defs.map((d,lessonIndex)=>{
  const vocabIds=d.fresh.map(i=>vocab[i].id),reviewVocabIds=d.review.map(i=>vocab[i].id);
  const pool=[...d.fresh,...d.review],exercises=[];
  const translatePrompts=['Traduce al francés «','Recupera la expresión francesa para «','¿Cómo expresarías en francés «'];
  const mcPrompts=['¿Qué significa «','En el contexto de esta lección, ¿qué expresa «','Selecciona la glosa correcta de «'];
  const orderPrompts=['Ordena las palabras para expresar «','Reconstruye una frase francesa con «','Reorganiza los elementos para expresar «'];
  const writePrompts=['Redacta una frase francesa con «','Formula una frase contextualizada con «','Emplea «'];
  for(let i=0;i<12;i++){
   const mode=i%4,variation=Math.floor(i/4),vocabIndex=pool[variation%pool.length],w=vocab[vocabIndex];
   if(mode===0) exercises.push({vocabId:w.id,type:'translate_es_target',prompt:translatePrompts[variation]+'«'+w.esp+'».',answer:w.target,answerLanguage:'fr',explanation:'Traduce la expresión atendiendo al contexto de la lección.'});
   else if(mode===1){
    const distractors=[...new Set(vocab.filter((candidate,index)=>index!==vocabIndex&&candidate.esp!==w.esp).map(candidate=>candidate.esp))].slice(0,2);
    exercises.push({vocabId:w.id,type:'mc',prompt:mcPrompts[variation]+'«'+w.target+'»?',options:[w.esp,...distractors],answer:0,explanation:'Relaciona la expresión con su significado en español.'});
   }else if(mode===2){
    const correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\s+/);
    exercises.push({vocabId:w.id,type:'order',prompt:orderPrompts[variation]+'«'+w.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Reconstruye la frase francesa con los tokens disponibles.'});
   }else{
    const prompt=variation===2?writePrompts[variation]+'«'+w.target+'» dans une phrase complète.':writePrompts[variation]+'«'+w.target+'».';
    exercises.push({vocabId:w.id,type:'write',prompt,hint:w.exEsp,modelAnswer:w.ex,explanation:'Producción guiada; el modelo es una respuesta posible, no la única.'});
   }
  }
  return {title:d.title,objective:d.objective,grammar:d.grammar,vocabIds,reviewVocabIds,exercises};
 });
 const exercises=[
  ...[0,1,2,3].map(i=>tr(vocab[i])),
  mc(vocab[4],vocab[5].esp,vocab[6].esp),mc(vocab[5],vocab[6].esp,vocab[7].esp),
  mc(vocab[6],vocab[7].esp,vocab[8].esp),mc(vocab[7],vocab[8].esp,vocab[9].esp),
  ...[0,3,6,9].map(i=>order(vocab[i])),
  ...writing.map(([i,prompt,hint,answer])=>write(vocab[i],prompt,hint,answer))
 ];
 return {unitNumber:number,id:'fr_b1_u'+number,title,desc,grammar,trap,vocab,lessons,exercises};
};
const u43=[
v('fr_b1_u43_v01','une source fiable','una fuente fiable','Le journaliste cite une source fiable pour confirmer son information.','El periodista cita una fuente fiable para confirmar su información.'),
v('fr_b1_u43_v02','recouper les informations','contrastar la información','Il faut recouper les informations avant de partager un article.','Hay que contrastar la información antes de compartir un artículo.'),
v('fr_b1_u43_v03','valider une déclaration','validar una declaración','La rédaction valide une déclaration avant de la publier.','La redacción verifica una afirmación antes de publicarla.'),
v('fr_b1_u43_v04','un indice de crédibilité','un indicio de credibilidad','La date de publication constitue un indice de crédibilité à examiner.','La fecha de publicación constituye un indicio de credibilidad que debe examinarse.'),
v('fr_b1_u43_v05','une information trompeuse','una información engañosa','Une information trompeuse peut circuler rapidement sur les réseaux.','Una información engañosa puede circular rápidamente en las redes.'),
v('fr_b1_u43_v06','une rumeur persistante','un rumor persistente','Une rumeur persistante continue malgré les démentis.','Un rumor persistente continúa a pesar de los desmentidos.'),
v('fr_b1_u43_v07','une publication anonyme','una publicación anónima','Une publication anonyme ne permet pas toujours d’identifier son auteur.','Una publicación anónima no siempre permite identificar a su autor.'),
v('fr_b1_u43_v08','une donnée vérifiable','un dato verificable','Le rapport présente une donnée vérifiable et indique son origine.','El informe presenta un dato verificable e indica su origen.'),
v('fr_b1_u43_v09','un contexte manquant','un contexto ausente','Un contexte manquant peut modifier le sens d’une déclaration.','Un contexto ausente puede cambiar el sentido de una declaración.'),
v('fr_b1_u43_v10','une interprétation hâtive','una interpretación precipitada','Une interprétation hâtive risque de déformer les faits.','Una interpretación precipitada puede deformar los hechos.'),
v('fr_b1_u43_v11','rectifier une erreur','corregir un error','Le média publie une note pour rectifier une erreur.','El medio publica una nota para corregir un error.'),
v('fr_b1_u43_v12','diffuser une information','difundir una información','Un organisme doit diffuser une information claire et vérifiée.','Una organización debe difundir información clara y verificada.')
];
const unit43=makeUnit(43,'Verificar información y evaluar las fuentes','Explica cómo se comprueba una afirmación, se comparan fuentes y se detectan informaciones engañosas antes de difundirlas.','Pour évaluer une information, on peut identifier sa source, recouper les informations et vérifier les affirmations. Une donnée vérifiable doit être replacée dans son contexte avant toute interprétation.','Une source fiable n’est pas infaillible; il faut examiner la date, l’auteur, le contexte et les éléments de preuve. Une information trompeuse peut contenir des éléments exacts présentés de manière incomplète.',u43,[
{title:'Lección 1: Identificar fuentes y comprobar afirmaciones',objective:'Describe cómo se reconoce una fuente y cómo se verifica una afirmación.','grammar':'Une source fiable présente une origine identifiable; recouper les informations consiste à comparer plusieurs sources avant de valider une déclaration.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Evaluar la credibilidad',objective:'Explica qué indicios ayudan a evaluar la credibilidad de una publicación.','grammar':'Un indice de crédibilité est un élément à examiner; une information trompeuse peut présenter des faits de manière incomplète ou déformée.',fresh:[3,4],review:[0,1]},
{title:'Lección 3: Reconocer rumores y publicaciones anónimas',objective:'Distingue una información atribuible de un rumor que no se puede confirmar.','grammar':'Une rumeur persistante circule même lorsque sa véracité est contestée; une publication anonyme ne permet pas toujours de connaître son origine.',fresh:[5,6],review:[2,3]},
{title:'Lección 4: Examinar los datos y el contexto',objective:'Explica por qué los datos deben verificarse y situarse en contexto.','grammar':'Une donnée vérifiable peut être contrôlée; un contexte manquant peut changer le sens d’une déclaration.',fresh:[7,8],review:[4,5,6]},
{title:'Lección 5: Evitar interpretaciones precipitadas',objective:'Describe cómo corregir un error y difundir información comprobada.','grammar':'Une interprétation hâtive tire une conclusion trop rapidement; rectifier une erreur permet de corriger une publication avant de diffuser une information vérifiée.',fresh:[9,10,11],review:[1,7,8]}
],[
[0,'Explica cómo se puede comprobar una noticia antes de compartirla.','Incluye «une source fiable» y «recouper les informations».','Avant de partager une nouvelle, il faut consulter une source fiable et recouper les informations.'],
[4,'Describe cómo detectar una información que puede inducir a error.','Usa «un indice de crédibilité» y «une information trompeuse».','Un indice de crédibilité aide à repérer une information trompeuse avant sa diffusion.'],
[7,'Explica por qué una afirmación debe verificarse en su contexto.','Incluye «une donnée vérifiable» y «un contexte manquant».','Une donnée vérifiable doit être examinée, car un contexte manquant peut changer son sens.'],
[11,'Describe qué debe hacer un medio cuando descubre un error.','Usa «rectifier une erreur» y «diffuser une information».','Le média doit rectifier une erreur avant de diffuser une information corrigée.']
]);
const u44=[
v('fr_b1_u44_v01','un code culturel','un código cultural','Un code culturel influence parfois la manière de saluer une personne.','Un código cultural a veces influye en la manera de saludar a una persona.'),
v('fr_b1_u44_v02','une référence implicite','una referencia implícita','Cette plaisanterie repose sur une référence implicite à un événement local.','Esta broma se basa en una referencia implícita a un acontecimiento local.'),
v('fr_b1_u44_v03','une expression idiomatique','una expresión idiomática','Une expression idiomatique ne se traduit pas toujours mot à mot.','Una expresión idiomática no siempre se traduce palabra por palabra.'),
v('fr_b1_u44_v04','un malentendu culturel','un malentendido cultural','Un malentendu culturel peut apparaître lorsque les gestes sont interprétés différemment.','Un malentendido cultural puede aparecer cuando los gestos se interpretan de manera diferente.'),
v('fr_b1_u44_v05','interpréter un geste','interpretar un gesto','Il est risqué d’interpréter un geste sans connaître la situation.','Es arriesgado interpretar un gesto sin conocer la situación.'),
v('fr_b1_u44_v06','adapter son registre','adaptar su registro','On peut adapter son registre selon le contexte et les interlocuteurs.','Se puede adaptar el registro según el contexto y los interlocutores.'),
v('fr_b1_u44_v07','clarifier une intention','aclarar una intención','Elle clarifie son intention pour éviter une mauvaise interprétation.','Ella aclara su intención para evitar una mala interpretación.'),
v('fr_b1_u44_v08','tenir compte des différences','tener en cuenta las diferencias','Tenir compte des différences facilite les échanges entre collègues.','Tener en cuenta las diferencias facilita los intercambios entre colegas.'),
v('fr_b1_u44_v09','une norme sociale','una norma social','Une norme sociale peut varier selon les milieux et les situations.','Una norma social puede variar según los entornos y las situaciones.'),
v('fr_b1_u44_v10','une communication indirecte','una comunicación indirecta','Une communication indirecte peut rendre le refus difficile à comprendre.','Una comunicación indirecta puede hacer que una negativa sea difícil de comprender.'),
v('fr_b1_u44_v11','garder une certaine distance','mantener cierta distancia','Garder une certaine distance aide à comprendre le point de vue de l’autre personne.','Tomar distancia ayuda a comprender el punto de vista de la otra persona.'),
v('fr_b1_u44_v12','rétablir la compréhension','restablecer la comprensión','Un échange calme permet de rétablir la compréhension entre les deux groupes.','Un intercambio tranquilo permite restablecer la comprensión entre los dos grupos.')
];
const unit44=makeUnit(44,'Comunicación intercultural y prevención de malentendidos','Describe cómo las referencias culturales, los gestos y las normas sociales pueden influir en la comunicación y explica cómo aclarar intenciones y adaptar el registro.','Un code culturel peut influencer les gestes, les salutations et les attentes. Pour éviter un malentendu, il est utile de clarifier une intention, de tenir compte des différences et d’adapter son registre au contexte.','Un geste n’a pas nécessairement le même sens dans toutes les situations. Une expression idiomatique ne se comprend pas toujours en traduisant chaque mot séparément.',u44,[
{title:'Lección 1: Reconocer referencias culturales',objective:'Identifica referencias y expresiones que dependen de un contexto cultural.','grammar':'Un code culturel regroupe des habitudes partagées; une référence implicite suppose que les interlocuteurs connaissent déjà un contexte.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Interpretar gestos y situaciones',objective:'Explica por qué un gesto puede producir un malentendido.','grammar':'Un malentendu culturel apparaît lorsque des signes sont compris différemment; interpréter un geste exige de tenir compte de la situation.',fresh:[3,4],review:[0,1]},
{title:'Lección 3: Adaptar el registro y aclarar intenciones',objective:'Describe cómo ajustar la manera de hablar y explicar una intención.','grammar':'Adapter son registre consiste à choisir une manière de parler adaptée au contexte; clarifier une intention permet de réduire les interprétations erronées.',fresh:[5,6],review:[2,3]},
{title:'Lección 4: Tener en cuenta las normas sociales',objective:'Compara normas sociales y explica por qué las diferencias deben considerarse.','grammar':'Une norme sociale dépend parfois du milieu ou de la situation; tenir compte des différences facilite la communication.',fresh:[7,8],review:[4,5,6]},
{title:'Lección 5: Restablecer la comprensión',objective:'Explica cómo recuperar el entendimiento cuando la comunicación es indirecta o confusa.','grammar':'Une communication indirecte exprime parfois une idée sans la formuler explicitement; garder une certaine distance aide à rétablir la compréhension.',fresh:[9,10,11],review:[1,7,8]}
],[
[0,'Explica por qué una referencia cultural puede no ser evidente para todos.','Incluye «un code culturel» y «une référence implicite».','Un code culturel peut expliquer une référence implicite que certains interlocuteurs ne connaissent pas.'],
[4,'Describe cómo un gesto puede interpretarse de manera diferente.','Usa «un malentendu culturel» y «interpréter un geste».','Un malentendu culturel peut apparaître si chacun interprète un geste différemment.'],
[6,'Explica cómo aclarar una intención en una conversación intercultural.','Incluye «adapter son registre» y «clarifier une intention».','Il est utile d’adapter son registre et de clarifier une intention pendant l’échange.'],
[11,'Describe cómo restablecer la comprensión después de un malentendido.','Usa «garder une certaine distance» y «rétablir la compréhension».','Prendre du recul permet parfois de rétablir la compréhension entre les interlocuteurs.']
]);
const u45=[
v('fr_b1_u45_v01','un enjeu mondial','un desafío mundial','L’accès à l’eau potable représente un enjeu mondial.','El acceso al agua potable representa un desafío mundial.'),
v('fr_b1_u45_v02','une interdépendance','una interdependencia','La crise montre l’interdépendance des économies.','La crisis muestra la interdependencia de las economías.'),
v('fr_b1_u45_v03','un réseau d’approvisionnement','una red de suministro','Une interruption du réseau d’approvisionnement peut retarder la production.','Una interrupción de la cadena de suministro puede retrasar la producción.'),
v('fr_b1_u45_v04','un accord multilatéral','un acuerdo multilateral','Plusieurs pays signent un accord multilatéral sur la protection des océans.','Varios países firman un acuerdo multilateral sobre la protección de los océanos.'),
v('fr_b1_u45_v05','un objectif commun','un objetivo común','Les partenaires définissent un objectif commun avant de commencer.','Los socios definen un objetivo común antes de comenzar.'),
v('fr_b1_u45_v06','un partenaire international','un socio internacional','Chaque partenaire international apporte une expérience différente.','Cada socio internacional aporta una experiencia diferente.'),
v('fr_b1_u45_v07','coordonner une action','coordinar una acción','Les organisations doivent coordonner une action dans plusieurs régions.','Las organizaciones deben coordinar una acción en varias regiones.'),
v('fr_b1_u45_v08','une ressource partagée','un recurso compartido','L’eau est une ressource partagée qui demande une gestion collective.','El agua es un recurso compartido que requiere una gestión colectiva.'),
v('fr_b1_u45_v09','un impact transfrontalier','un impacto transfronterizo','La pollution peut avoir un impact transfrontalier.','La contaminación puede tener un impacto transfronterizo.'),
v('fr_b1_u45_v10','une responsabilité collective','una responsabilidad colectiva','La protection du climat implique une responsabilité collective.','La protección del clima implica una responsabilidad colectiva.'),
v('fr_b1_u45_v11','une réponse concertée','una respuesta coordinada','Une réponse concertée exige un échange régulier entre les partenaires.','Una respuesta coordinada exige un intercambio regular entre los socios.'),
v('fr_b1_u45_v12','un engagement à long terme','un compromiso a largo plazo','La coopération demande un engagement à long terme.','La cooperación requiere un compromiso a largo plazo.')
];
const unit45=makeUnit(45,'Desafíos mundiales y cooperación internacional','Explica cómo los países y las organizaciones dependen unos de otros y cómo pueden coordinar acciones para responder a desafíos que superan las fronteras.','Un enjeu mondial concerne plusieurs pays ou populations. L’interdépendance relie leurs activités; un accord multilatéral et une réponse concertée peuvent soutenir un objectif commun.','Un accord multilatéral réunit plusieurs parties; il ne garantit pas à lui seul que les engagements seront appliqués. Une ressource partagée nécessite des règles de gestion et une coopération durable.',u45,[
{title:'Lección 1: Comprender los desafíos mundiales',objective:'Describe un desafío que afecta a varios países y explica la interdependencia.','grammar':'Un enjeu mondial concerne plusieurs régions; une interdépendance signifie que les décisions ou les activités d’un groupe peuvent affecter les autres.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Establecer acuerdos y objetivos',objective:'Explica cómo varias partes pueden definir un objetivo común y un acuerdo.','grammar':'Un accord multilatéral réunit plusieurs pays ou organisations; un objectif commun donne une direction partagée à leur coopération.',fresh:[3,4],review:[0,1]},
{title:'Lección 3: Coordinar a los socios',objective:'Describe cómo los socios internacionales pueden organizar una acción conjunta.','grammar':'Un partenaire international participe à une action entre pays; coordonner une action consiste à organiser les contributions de plusieurs acteurs.',fresh:[5,6],review:[2,3]},
{title:'Lección 4: Gestionar recursos e impactos',objective:'Explica por qué los recursos compartidos pueden producir impactos más allá de una frontera.','grammar':'Une ressource partagée doit être gérée selon des règles communes; un impact transfrontalier touche plusieurs territoires.',fresh:[7,8],review:[4,5,6]},
{title:'Lección 5: Mantener una cooperación duradera',objective:'Describe cómo se sostiene una respuesta coordinada y un compromiso a largo plazo.','grammar':'Une responsabilité collective concerne plusieurs acteurs; une réponse concertée repose sur la coordination et un engagement à long terme.',fresh:[9,10,11],review:[1,7,8]}
],[
[0,'Explica por qué un desafío mundial puede afectar a varios países.','Incluye «un enjeu mondial» y «une interdépendance».','Un enjeu mondial montre l’interdépendance des pays et de leurs activités.'],
[4,'Describe cómo varios países pueden establecer un objetivo compartido.','Usa «un accord multilatéral» y «un objectif commun».','Un accord multilatéral peut aider plusieurs pays à définir un objectif commun.'],
[8,'Explica cómo un recurso compartido puede tener un impacto transfronterizo.','Incluye «une ressource partagée» y «un impact transfrontalier».','Une ressource partagée peut avoir un impact transfrontalier si elle est mal gérée.'],
[11,'Describe qué necesita una cooperación internacional para durar.','Usa «une réponse concertée» y «un engagement à long terme».','Une réponse concertée demande un engagement à long terme de tous les partenaires.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.fr=root.GUARDI_CURRICULUM_BLOCKS.fr||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1=root.GUARDI_CURRICULUM_BLOCKS.fr.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1['43-45']=Object.freeze({units:Object.freeze([unit43,unit44,unit45])});
})(typeof window!=='undefined'?window:globalThis);
