(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const tr=(w,prompt)=>({vocabId:w.id,type:'translate_es_target',prompt,answer:w.target,answerLanguage:'fr',explanation:'Traduce al francés.'});
const mc=(w,d1,d2)=>({vocabId:w.id,type:'mc',prompt:'¿Qué significa «'+w.target+'»?',options:[w.esp,d1,d2],answer:0,explanation:'Relaciona la expresión con su significado en español.'});
const order=w=>{const correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:w.id,type:'order',prompt:'Ordena las palabras para expresar «'+w.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye la frase con los tokens disponibles.'};};
const write=(w,prompt,hint,modelAnswer)=>({vocabId:w.id,type:'write',prompt,hint,modelAnswer,explanation:'Producción guiada; el modelo es una respuesta posible, no la única.'});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});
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
 const exercises=[];
  const translatePrompts=['Traduce al francés «','Recupera la expresión francesa para «','¿Cómo expresarías en francés «'];
  const mcPrompts=['¿Qué significa «','En el contexto de esta lección, ¿qué expresa «','Selecciona la glosa correcta de «'];
  const orderPrompts=['Ordena las palabras para expresar «','Reconstruye una frase francesa con «','Reorganiza los elementos para expresar «'];
  const writePrompts=['Redacta una frase francesa con «','Formula una frase contextualizada con «','Emplea «'];
  for(let i=0;i<12;i++){
   const mode=i%4,variation=Math.floor(i/4),vocabIndex=pool[variation%pool.length],w=vocab[vocabIndex];
   if(mode===0){
    exercises.push({vocabId:w.id,type:'translate_es_target',prompt:translatePrompts[variation]+'«'+w.esp+'».',answer:w.target,answerLanguage:'fr',explanation:'Traduce la expresión atendiendo al contexto de la lección.'});
   }else if(mode===1){
    const distractors=[...new Set(vocab.filter((candidate,index)=>index!==vocabIndex&&candidate.esp!==w.esp).map(candidate=>candidate.esp))].slice(0,2);
    exercises.push({vocabId:w.id,type:'mc',prompt:mcPrompts[variation]+'«'+w.target+'»?',options:[w.esp,...distractors],answer:0,explanation:'Relaciona la expresión con su significado en español.'});
   }else if(mode===2){
    const correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\\s+/);
    exercises.push({vocabId:w.id,type:'order',prompt:orderPrompts[variation]+'«'+w.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Reconstruye la frase francesa con los tokens disponibles.'});
   }else{
    const prompt=variation===2?writePrompts[variation]+'«'+w.target+'» dans une phrase complète.':writePrompts[variation]+'«'+w.target+'».';
    exercises.push({vocabId:w.id,type:'write',prompt,hint:w.exEsp,modelAnswer:w.ex,explanation:'Producción guiada; el modelo es una respuesta posible, no la única.'});
   }
  }
  return {title:d.title,objective:d.objective,grammar:d.grammar,vocabIds,reviewVocabIds,exercises};
 });
 const exercises=[
  ...[0,1,2,3].map(i=>tr(vocab[i],'Traduce «'+vocab[i].esp+'».')),
  mc(vocab[4],vocab[5].esp,vocab[6].esp),mc(vocab[5],vocab[6].esp,vocab[7].esp),
  mc(vocab[6],vocab[7].esp,vocab[8].esp),mc(vocab[7],vocab[8].esp,vocab[9].esp),
  ...[0,3,6,9].map(i=>order(vocab[i])),
  ...writing.map(([i,prompt,hint,answer])=>write(vocab[i],prompt,hint,answer))
 ];
 return {unitNumber:number,id:'fr_b1_u'+number,title,desc,grammar,trap,vocab,lessons,exercises};
};
const u28=[
v('fr_b1_u28_v01','un édifice classé','un edificio protegido','Cet édifice classé fait partie du patrimoine local.','Este edificio protegido forma parte del patrimonio local.'),
v('fr_b1_u28_v02','une collection permanente','una colección permanente','La collection permanente présente des œuvres de différentes périodes.','La colección permanente presenta obras de distintas épocas.'),
v('fr_b1_u28_v03','la conservation préventive','la conservación preventiva','La conservation préventive limite les risques de détérioration.','La conservación preventiva limita los riesgos de deterioro.'),
v('fr_b1_u28_v04','un atelier de restauration','una restauración','La restauration de la façade demande plusieurs mois.','La restauración de la fachada requiere varios meses.'),
v('fr_b1_u28_v05','un inventaire patrimonial','un inventario patrimonial','L’équipe réalise un inventaire patrimonial avant les travaux.','El equipo realiza un inventario patrimonial antes de las obras.'),
v('fr_b1_u28_v06','un objet d’art','un objeto artístico','Chaque objet d’art est documenté dans le catalogue.','Cada objeto artístico está documentado en el catálogo.'),
v('fr_b1_u28_v07','une archive','un documento de archivo','Cette archive apporte des informations sur l’histoire du quartier.','Este documento de archivo aporta información sobre la historia del barrio.'),
v('fr_b1_u28_v08','une exposition temporaire','una exposición temporal','Le musée prépare une exposition temporaire sur les métiers anciens.','El museo prepara una exposición temporal sobre los oficios antiguos.'),
v('fr_b1_u28_v09','un cartel explicatif','una cartela explicativa','Un cartel explicatif accompagne chaque œuvre.','Una cartela explicativa acompaña cada obra.'),
v('fr_b1_u28_v10','un parcours commenté','una visita guiada','La visite guidée permet de mieux comprendre le bâtiment.','La visita guiada permite comprender mejor el edificio.'),
v('fr_b1_u28_v11','un médiateur culturel','un mediador cultural','Un médiateur culturel répond aux questions des visiteurs.','Un mediador cultural responde a las preguntas de los visitantes.'),
v('fr_b1_u28_v12','transmettre un savoir-faire','transmitir un saber hacer','Les artisans transmettent un savoir-faire aux nouvelles générations.','Los artesanos transmiten un saber hacer a las nuevas generaciones.')
];
const unit28=makeUnit(28,'Patrimonio cultural y conservación','Describe un bien patrimonial, explica cómo se documenta y conserva una colección y presenta actividades que acercan el patrimonio al público.','Les verbes préserver, restaurer y transmettre permiten explicar la conservación. Les expressions avant de + infinitif y afin de + infinitif expresan el orden y la finalidad de una intervención.','La conservation préventive busca reducir los riesgos antes de que aparezcan daños; la restauration interviene sobre un bien deteriorado. No son procedimientos intercambiables.',u28,[
{title:'Lección 1: Bienes y colecciones',objective:'Identifica edificios protegidos y describe una colección museística.',grammar:'Un édifice classé posee protección patrimonial; une collection permanente reúne obras conservadas y presentadas al público.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Conservar y restaurar',objective:'Distingue la conservación preventiva de una intervención de restauración.',grammar:'La conservation préventive limita riesgos; une restauration actúa sobre un bien para estabilizarlo o recuperar su legibilidad.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Documentar el patrimonio',objective:'Explica cómo un inventario y los archivos aportan información sobre los bienes culturales.',grammar:'Un inventaire patrimonial registra bienes; une archive conserva documentos que ayudan a estudiar su historia.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Presentar una colección',objective:'Describe una exposición temporal y los recursos que orientan a los visitantes.',grammar:'Une exposition temporaire presenta una selección durante un período; un cartel explicatif aporta información sobre una obra.',fresh:[7,8],review:[3,5]},
{title:'Lección 5: Mediar y transmitir',objective:'Explica cómo una visita guiada y los profesionales facilitan la transmisión cultural.',grammar:'Une visite guidée organiza el recorrido; un médiateur culturel acompaña la interpretación y los artesanos pueden transmettre un savoir-faire.',fresh:[9,10,11],review:[6,8]}
],[
[0,'Explica por qué un edificio protegido necesita un plan de conservación.','Incluye «un édifice classé» y «la conservation préventive».','Un édifice classé nécessite une conservation préventive afin de limiter les risques de détérioration.'],
[4,'Describe cómo se registra una colección antes de una intervención.','Usa «un inventaire patrimonial» y «un objet d’art».','Avant les travaux, l’équipe réalise un inventaire patrimonial de chaque objet d’art.'],
[7,'Presenta una exposición y explica cómo se informa al público.','Incluye «une exposition temporaire» y «un cartel explicatif».','Le musée organise une exposition temporaire et place un cartel explicatif près de chaque œuvre.'],
[11,'Explica cómo se transmite una técnica artesanal a las nuevas generaciones.','Usa «un médiateur culturel» y «transmettre un savoir-faire».','Un médiateur culturel présente le travail des artisans qui souhaitent transmettre un savoir-faire.']
]);
const u29=[
v('fr_b1_u29_v01','une rampe d’accès','una rampa de acceso','Une rampe d’accès facilite l’entrée dans le bâtiment.','Una rampa de acceso facilita la entrada al edificio.'),
v('fr_b1_u29_v02','un cheminement accessible','un itinerario accesible','Un cheminement accessible relie l’arrêt de bus à l’entrée.','Un itinerario accesible conecta la parada de autobús con la entrada.'),
v('fr_b1_u29_v03','une bande podotactile','una banda podotáctil','La bande podotactile signale un changement de niveau.','La banda podotáctil señala un cambio de nivel.'),
v('fr_b1_u29_v04','un plan incliné','un plano inclinado','Le plan incliné permet de franchir une petite différence de hauteur.','El plano inclinado permite superar una pequeña diferencia de altura.'),
v('fr_b1_u29_v05','une boucle magnétique','un bucle magnético','La boucle magnétique améliore l’écoute pour certains appareils auditifs.','El bucle magnético mejora la escucha para ciertos audífonos.'),
v('fr_b1_u29_v06','un sous-titrage','un subtitulado','Le sous-titrage rend la vidéo plus facile à suivre.','El subtitulado hace que el vídeo sea más fácil de seguir.'),
v('fr_b1_u29_v07','une audiodescription','una audiodescripción','L’audiodescription décrit les éléments visuels d’un spectacle.','La audiodescripción describe los elementos visuales de un espectáculo.'),
v('fr_b1_u29_v08','un document en langage facile à lire','un documento en lenguaje fácil de leer','Le document en langage facile à lire présente les informations essentielles.','El documento en lenguaje fácil de leer presenta la información esencial.'),
v('fr_b1_u29_v09','un accueil adapté','una atención adaptada','Un accueil adapté tient compte des besoins de chaque visiteur.','Una atención adaptada tiene en cuenta las necesidades de cada visitante.'),
v('fr_b1_u29_v10','un obstacle architectural','una barrera arquitectónica','Un obstacle architectural peut empêcher l’accès à un service.','Una barrera arquitectónica puede impedir el acceso a un servicio.'),
v('fr_b1_u29_v11','une signalétique contrastée','una señalización de alto contraste','Une signalétique contrastée facilite le repérage dans le bâtiment.','Una señalización de alto contraste facilita la orientación en el edificio.'),
v('fr_b1_u29_v12','une autonomie de déplacement','una autonomía de desplazamiento','Les aménagements favorisent une autonomie de déplacement plus importante.','Las adaptaciones favorecen una mayor autonomía de desplazamiento.')
];
const unit29=makeUnit(29,'Accesibilidad de espacios y servicios','Describe adaptaciones físicas y recursos de comunicación que permiten a personas con necesidades diversas acceder a edificios, actividades e información con mayor autonomía.','Les verbes permettre de, faciliter y favoriser expriment l’effet d’un aménagement. Les tournures tenir compte de y être adapté à servent à décrire des besoins différents.','L’accessibilité ne se limite pas à une rampe ou à un seul type de handicap : elle concerne les déplacements, l’information, la communication et l’usage des services.',u29,[
{title:'Lección 1: Entradas y recorridos',objective:'Describe una entrada accesible y un recorrido continuo dentro de un espacio público.',grammar:'Une rampe d’accès y un plan incliné reducen ciertas barreras; un cheminement accessible conecta los distintos puntos de un recorrido.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Señales y orientación',objective:'Reconoce señales táctiles y visuales que ayudan a orientarse.',grammar:'Une bande podotactile transmite información mediante el tacto; une signalétique contrastée mejora la visibilidad de las indicaciones.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Información sonora y escrita',objective:'Explica cómo subtítulos y audiodescripciones facilitan el acceso a contenidos.',grammar:'Un sous-titrage presenta información hablada por escrito; une audiodescription describe elementos visuales mediante audio.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Información comprensible',objective:'Describe documentos y formas de atención que se adaptan a distintos públicos.',grammar:'Un document en langage facile à lire simplifica la presentación; un accueil adapté toma en cuenta las necesidades expresadas.',fresh:[7,8],review:[3,5]},
{title:'Lección 5: Identificar barreras y autonomía',objective:'Explica cómo una barrera puede limitar el acceso y cómo las adaptaciones favorecen la autonomía.',grammar:'Un obstacle architectural puede dificultar el acceso; une autonomie de déplacement describe la posibilidad de moverse con mayor independencia.',fresh:[9,10,11],review:[6,8]}
],[
[0,'Describe cómo se puede mejorar la entrada de un edificio público.','Incluye «une rampe d’accès» y «un cheminement accessible».','La mairie installe une rampe d’accès et améliore le cheminement accessible jusqu’à l’accueil.'],
[4,'Explica cómo una señal táctil puede ayudar a una persona a orientarse.','Usa «une bande podotactile» y «une signalétique contrastée».','Une bande podotactile et une signalétique contrastée facilitent le repérage dans la gare.'],
[7,'Propón dos recursos para que una información sea más fácil de comprender.','Incluye «un sous-titrage» y «un document en langage facile à lire».','Le service propose un sous-titrage et un document en langage facile à lire.'],
[11,'Explica por qué conviene eliminar una barrera arquitectónica.','Usa «un obstacle architectural» y «une autonomie de déplacement».','Supprimer un obstacle architectural peut renforcer l’autonomie de déplacement des visiteurs.']
]);
const u30=[
v('fr_b1_u30_v01','une association de quartier','una asociación vecinal','Une association de quartier organise des activités pour les habitants.','Una asociación vecinal organiza actividades para los habitantes.'),
v('fr_b1_u30_v02','une mission bénévole','una misión de voluntariado','La mission bénévole consiste à accompagner des personnes isolées.','La misión de voluntariado consiste en acompañar a personas aisladas.'),
v('fr_b1_u30_v03','un engagement ponctuel','un compromiso puntual','Un engagement ponctuel permet de participer selon ses disponibilités.','Un compromiso puntual permite participar según la disponibilidad.'),
v('fr_b1_u30_v04','une collecte solidaire','una recogida solidaria','Les habitants organisent une collecte solidaire de fournitures.','Los habitantes organizan una recogida solidaria de material.'),
v('fr_b1_u30_v05','un appel à bénévoles','una convocatoria de voluntariado','L’association publie un appel à bénévoles pour son événement.','La asociación publica una convocatoria de voluntariado para su evento.'),
v('fr_b1_u30_v06','un créneau de disponibilité','una franja de disponibilidad','Chaque participant indique un créneau de disponibilité.','Cada participante indica una franja de disponibilidad.'),
v('fr_b1_u30_v07','une réunion d’information','una reunión informativa','Une réunion d’information présente les objectifs du projet.','Una reunión informativa presenta los objetivos del proyecto.'),
v('fr_b1_u30_v08','un partage de compétences','un intercambio de competencias','Le partage de compétences aide l’équipe à progresser.','El intercambio de competencias ayuda al equipo a progresar.'),
v('fr_b1_u30_v09','une initiative citoyenne','un proyecto colectivo','Le projet collectif rassemble plusieurs générations.','El proyecto colectivo reúne a varias generaciones.'),
v('fr_b1_u30_v10','une action de proximité','una acción de proximidad','Une action de proximité répond à un besoin local.','Una acción de proximidad responde a una necesidad local.'),
v('fr_b1_u30_v11','un compte rendu','un informe / acta','Le compte rendu résume les décisions de la réunion.','El informe resume las decisiones de la reunión.'),
v('fr_b1_u30_v12','une reconnaissance de l’engagement','un reconocimiento del compromiso','La reconnaissance de l’engagement valorise la contribution des bénévoles.','El reconocimiento del compromiso pone en valor la contribución de los voluntarios.')
];
const unit30=makeUnit(30,'Participación vecinal y voluntariado','Explica cómo una asociación organiza una misión voluntaria, coordina disponibilidades y competencias y evalúa una acción colectiva a escala local.','Les verbes s’engager, participer à, coordonner y contribuer à ayudan a describir la participación. Les expressions selon ses disponibilités y en fonction de introducen condiciones prácticas.','Un engagement bénévole no equivale a un empleo remunerado. Las condiciones de cada misión dependen de la asociación y del marco aplicable; los ejemplos presentan situaciones generales, no derechos automáticos.',u30,[
{title:'Lección 1: Asociaciones y misiones',objective:'Identifica una asociación local y describe el objetivo de una misión voluntaria.',grammar:'Une association de quartier reúne a habitantes; une mission bénévole describe una tarea realizada voluntariamente.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Acciones y convocatorias',objective:'Describe una acción solidaria y comprende cómo se buscan participantes.',grammar:'Une collecte solidaire organiza una aportación común; un appel à bénévoles invita a participar.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Coordinar disponibilidades',objective:'Explica cómo se organiza una participación compatible con los horarios de cada persona.',grammar:'Un créneau de disponibilité indica cuándo puede participar alguien; une réunion d’information presenta la organización.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Cooperar en un proyecto',objective:'Describe cómo se combinan competencias para realizar un proyecto colectivo.',grammar:'Un partage de compétences permite colaborar; un projet collectif reúne aportaciones hacia un objetivo común.',fresh:[7,8],review:[3,5]},
{title:'Lección 5: Evaluar y reconocer',objective:'Explica el alcance de una acción local y cómo se registran sus resultados y contribuciones.',grammar:'Une action de proximité responde a una necesidad local; un compte rendu resume decisiones y la reconnaissance de l’engagement valora la contribución.',fresh:[9,10,11],review:[6,8]}
],[
[0,'Presenta una asociación local y explica qué tarea propone.','Incluye «une association de quartier» y «une mission bénévole».','Une association de quartier propose une mission bénévole pour accompagner les habitants.'],
[4,'Explica cómo una asociación invita a participar en una recogida.','Usa «un appel à bénévoles» y «une collecte solidaire».','L’association lance un appel à bénévoles pour organiser une collecte solidaire.'],
[7,'Describe cómo un equipo combina las habilidades de sus miembros.','Incluye «un partage de compétences» y «un projet collectif».','Le partage de compétences permet à chacun de contribuer au projet collectif.'],
[11,'Explica cómo se documentan los resultados y se reconoce la contribución voluntaria.','Usa «un compte rendu» y «une reconnaissance de l’engagement».','Le compte rendu présente les résultats et la reconnaissance de l’engagement valorise les bénévoles.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.fr=root.GUARDI_CURRICULUM_BLOCKS.fr||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1=root.GUARDI_CURRICULUM_BLOCKS.fr.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1['28-30']={units:[unit28,unit29,unit30]};
})(typeof window!=='undefined'?window:globalThis);
