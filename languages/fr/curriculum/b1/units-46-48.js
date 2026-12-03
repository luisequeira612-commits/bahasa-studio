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
const u46=[
v('fr_b1_u46_v01','un logement abordable','una vivienda asequible','Trouver un logement abordable devient difficile dans certains quartiers.','Encontrar una vivienda asequible se vuelve difícil en algunos barrios.'),
v('fr_b1_u46_v02','le coût du logement','el costo de la vivienda','Le coût du logement représente une part importante du budget familial.','El costo de la vivienda representa una parte importante del presupuesto familiar.'),
v('fr_b1_u46_v03','une offre locative','una oferta de alquiler','L’offre locative reste limitée près du centre-ville.','La oferta de alquiler sigue siendo limitada cerca del centro.'),
v('fr_b1_u46_v04','un bail de location','un contrato de alquiler','Le bail de location précise les droits et les obligations des deux parties.','El contrato de alquiler precisa los derechos y las obligaciones de ambas partes.'),
v('fr_b1_u46_v05','une garantie locative','una garantía de alquiler','Le propriétaire demande une garantie locative avant la remise des clés.','El propietario solicita una garantía de alquiler antes de entregar las llaves.'),
v('fr_b1_u46_v06','un constat d’entrée','un informe de inspección inicial','Les locataires réalisent un constat d’entrée avant leur installation.','Los inquilinos realizan un inventario del estado del inmueble antes de instalarse.'),
v('fr_b1_u46_v07','des travaux d’isolation','unas obras de aislamiento','Des travaux d’isolation améliorent le confort du bâtiment.','La renovación energética mejora el aislamiento del edificio.'),
v('fr_b1_u46_v08','un habitat partagé','una vivienda compartida','Un habitat partagé permet à plusieurs personnes d’utiliser certains espaces communs.','Una vivienda compartida permite que varias personas utilicen algunos espacios comunes.'),
v('fr_b1_u46_v09','une copropriété','una comunidad de propietarios','La copropriété organise l’entretien des parties communes.','La comunidad de propietarios organiza el mantenimiento de las zonas comunes.'),
v('fr_b1_u46_v10','une charge de copropriété','un gasto de comunidad','Les charges de copropriété couvrent plusieurs services de l’immeuble.','Los gastos de comunidad cubren varios servicios del edificio.'),
v('fr_b1_u46_v11','un quartier résidentiel','un barrio residencial','Le quartier résidentiel dispose de commerces et de transports à proximité.','El barrio residencial cuenta con comercios y transporte cercanos.'),
v('fr_b1_u46_v12','une demande de logement','una solicitud de vivienda','La mairie reçoit une demande de logement chaque semaine.','El ayuntamiento recibe una solicitud de vivienda cada semana.')
];
const unit46=makeUnit(46,'Vivienda, alquiler y condiciones de habitabilidad','Describe el acceso a la vivienda, las condiciones de alquiler, los gastos compartidos y las mejoras que pueden hacer un edificio más habitable y eficiente.','Le bail de location précise les conditions du contrat; l’état des lieux décrit l’état du logement à un moment donné. Des travaux d’isolation peuvent réduire les besoins en énergie et améliorer le confort.','Une garantie locative est une somme ou une garantie prévue pour protéger le bailleur selon les règles locales; elle n’est pas identique dans tous les pays. Les charges de copropriété concernent les dépenses communes de l’immeuble.',u46,[
{title:'Lección 1: Acceder a una vivienda',objective:'Describe las dificultades para encontrar una vivienda y el peso de su costo.','grammar':'Un logement abordable reste accessible par rapport aux revenus; le coût du logement désigne les dépenses liées à l’habitation.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Comprender un contrato de alquiler',objective:'Identifica las condiciones principales de un contrato y una garantía de alquiler.','grammar':'Un bail de location fixe les conditions entre le propriétaire et le locataire; une garantie locative protège le bailleur selon les règles applicables.',fresh:[3,4],review:[0,1]},
{title:'Lección 3: Describir el estado del inmueble',objective:'Explica por qué se registra el estado de una vivienda antes de instalarse.','grammar':'Un constat d’entrée décrit l’état du logement au début ou à la fin de la location; des travaux d’isolation améliorent la performance du bâtiment.',fresh:[5,6],review:[2,3]},
{title:'Lección 4: Compartir espacios y gastos',objective:'Describe formas de vivienda compartida y gastos comunes.','grammar':'Un habitat partagé organise l’usage de certains espaces; une copropriété gère les parties communes et les charges associées.',fresh:[7,8,9],review:[4,5,6]},
{title:'Lección 5: Solicitar una vivienda y elegir un barrio',objective:'Explica cómo se presenta una solicitud y qué servicios puede ofrecer un barrio residencial.','grammar':'Une demande de logement présente un besoin; un quartier résidentiel peut être évalué selon les services et les transports disponibles.',fresh:[10,11],review:[1,7,8,9]}
],[
[0,'Explica por qué el acceso a una vivienda puede resultar difícil.','Incluye «un logement abordable» y «le coût du logement».','Le coût du logement augmente et il devient difficile de trouver un logement abordable.'],
[4,'Describe qué información se encuentra en un contrato de alquiler.','Usa «un bail de location» y «une garantie locative».','Le bail de location précise les conditions et la garantie locative prévue par les parties.'],
[8,'Explica cómo se organizan los gastos de un edificio compartido.','Incluye «une copropriété» y «une charge de copropriété».','La copropriété organise les dépenses communes et répartit chaque charge de copropriété.'],
[11,'Describe qué se puede tener en cuenta al solicitar una vivienda.','Usa «une demande de logement» y «un quartier résidentiel».','Une demande de logement peut préciser pourquoi un quartier résidentiel correspond aux besoins du foyer.']
]);
const u47=[
v('fr_b1_u47_v01','un mode de déplacement','un medio de desplazamiento','Le vélo est un mode de déplacement adapté aux trajets courts.','La bicicleta es un medio de desplazamiento adecuado para trayectos cortos.'),
v('fr_b1_u47_v02','un réseau de transport','una red de transporte','Un réseau de transport efficace relie les quartiers périphériques au centre.','Una red de transporte eficaz conecta los barrios periféricos con el centro.'),
v('fr_b1_u47_v03','un trajet domicile-travail','un trayecto entre casa y trabajo','Son trajet domicile-travail dure presque une heure.','Su trayecto entre casa y trabajo dura casi una hora.'),
v('fr_b1_u47_v04','un abonnement mensuel','un abono mensual','Un abonnement mensuel peut réduire le coût des déplacements réguliers.','Un abono mensual puede reducir el costo de los desplazamientos habituales.'),
v('fr_b1_u47_v05','une correspondance','un transbordo','La correspondance entre les deux lignes prend cinq minutes.','El transbordo entre las dos líneas toma cinco minutos.'),
v('fr_b1_u47_v06','une piste cyclable','un carril bici','Une piste cyclable sécurisée encourage les déplacements à vélo.','Un carril bici seguro fomenta los desplazamientos en bicicleta.'),
v('fr_b1_u47_v07','un service de covoiturage','un servicio de coche compartido','Un service de covoiturage permet de partager certains trajets.','Un servicio de coche compartido permite compartir algunos trayectos.'),
v('fr_b1_u47_v08','une zone à faibles émissions','una zona de bajas emisiones','La ville crée une zone à faibles émissions pour limiter la pollution.','La ciudad crea una zona de bajas emisiones para limitar la contaminación.'),
v('fr_b1_u47_v09','un temps de parcours','un tiempo de recorrido','Le temps de parcours varie selon l’heure et le trafic.','El tiempo de recorrido varía según la hora y el tráfico.'),
v('fr_b1_u47_v10','une perturbation du trafic','una alteración del tráfico','Une perturbation du trafic retarde plusieurs lignes de bus.','Una alteración del tráfico retrasa varias líneas de autobús.'),
v('fr_b1_u47_v11','une alternative à la voiture','una alternativa al automóvil','Le train constitue une alternative à la voiture pour ce trajet.','El tren constituye una alternativa al automóvil para este trayecto.'),
v('fr_b1_u47_v12','faciliter les déplacements','facilitar los desplazamientos','De nouveaux horaires peuvent faciliter les déplacements des habitants.','Nuevos horarios pueden facilitar los desplazamientos de los habitantes.')
];
const unit47=makeUnit(47,'Movilidad cotidiana y opciones de transporte','Compara medios de transporte, describe trayectos habituales y explica cómo las redes, los servicios compartidos y las medidas urbanas influyen en la movilidad.','Un mode de déplacement peut être choisi selon la distance, le coût et le temps de parcours. Un réseau de transport bien organisé facilite les correspondances et peut proposer une alternative à la voiture.','Une zone à faibles émissions limite l’accès de certains véhicules selon des règles locales; les critères et les exemptions varient selon la ville.',u47,[
{title:'Lección 1: Comparar medios de desplazamiento',objective:'Compara distintos medios de transporte según la distancia y las necesidades.','grammar':'Un mode de déplacement désigne une manière de se déplacer; un réseau de transport relie plusieurs lieux et services.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Organizar los trayectos habituales',objective:'Describe un trayecto entre casa y trabajo y el uso de un abono.','grammar':'Un trajet domicile-travail relie le domicile au lieu de travail; un abonnement mensuel peut réduire le coût des trajets réguliers.',fresh:[3,4],review:[0,1]},
{title:'Lección 3: Utilizar infraestructuras y servicios compartidos',objective:'Explica cómo un carril bici y un servicio compartido pueden facilitar un trayecto.','grammar':'Une piste cyclable réserve un espace aux vélos; un service de covoiturage permet à plusieurs personnes de partager un trajet.',fresh:[5,6],review:[2,3]},
{title:'Lección 4: Comprender las medidas urbanas',objective:'Describe una zona de bajas emisiones y sus posibles efectos sobre la movilidad.','grammar':'Une zone à faibles émissions vise à limiter certaines émissions; le temps de parcours dépend aussi des conditions de circulation.',fresh:[7,8],review:[4,5,6]},
{title:'Lección 5: Adaptarse a las perturbaciones',objective:'Explica cómo una perturbación puede cambiar un trayecto y qué alternativas existen.','grammar':'Une perturbation du trafic peut modifier les horaires; une alternative à la voiture peut faciliter les déplacements selon la situation.',fresh:[9,10,11],review:[1,7,8]}
],[
[0,'Compara dos medios de desplazamiento para un trayecto corto.','Incluye «un mode de déplacement» y «un réseau de transport».','Le vélo est un mode de déplacement pratique si le réseau de transport propose des voies adaptées.'],
[4,'Describe cómo un abono puede ayudar a organizar los desplazamientos.','Usa «un abonnement mensuel» y «une correspondance».','Un abonnement mensuel facilite les trajets réguliers et les correspondances entre les lignes.'],
[7,'Explica por qué una ciudad puede crear una zona de bajas emisiones.','Incluye «une zone à faibles émissions» y «une piste cyclable».','Une zone à faibles émissions et une piste cyclable peuvent encourager des déplacements moins polluants.'],
[11,'Describe qué puede hacer una persona cuando hay una alteración del tráfico.','Usa «une perturbation du trafic» y «une alternative à la voiture».','En cas de perturbation du trafic, le train peut devenir une alternative à la voiture.']
]);
const u48=[
v('fr_b1_u48_v01','la charge de travail','la carga de trabajo','La charge de travail augmente pendant les périodes de forte activité.','La carga de trabajo aumenta durante los períodos de mucha actividad.'),
v('fr_b1_u48_v02','un horaire flexible','un horario flexible','Un horaire flexible permet de mieux organiser certaines obligations.','Un horario flexible permite organizar mejor algunas obligaciones.'),
v('fr_b1_u48_v03','le télétravail régulier','el teletrabajo habitual','Le télétravail régulier réduit parfois le temps passé dans les transports.','El teletrabajo habitual a veces reduce el tiempo dedicado al transporte.'),
v('fr_b1_u48_v04','une frontière entre les sphères','una frontera entre los ámbitos','Il est parfois difficile de maintenir une frontière entre les sphères professionnelle et personnelle.','A veces es difícil mantener una frontera entre los ámbitos profesional y personal.'),
v('fr_b1_u48_v05','préserver son temps personnel','preservar su tiempo personal','Il faut préserver son temps personnel après la journée de travail.','Hay que preservar el tiempo personal después de la jornada laboral.'),
v('fr_b1_u48_v06','le droit à la déconnexion','el derecho a la desconexión','Le droit à la déconnexion concerne les périodes où le salarié n’est pas tenu de répondre.','El derecho a la desconexión se refiere a los períodos en que el trabajador no está obligado a responder.'),
v('fr_b1_u48_v07','répartir les tâches domestiques','repartir las tareas domésticas','Les membres du foyer décident de répartir les tâches domestiques.','Los miembros del hogar deciden repartir las tareas domésticas.'),
v('fr_b1_u48_v08','une contrainte familiale','una obligación familiar','Une contrainte familiale peut nécessiter un changement d’horaire.','Una obligación familiar puede requerir un cambio de horario.'),
v('fr_b1_u48_v09','aménager son emploi du temps','adaptar su horario','Elle aménage son emploi du temps pour accompagner son enfant.','Ella adapta su horario para acompañar a su hijo.'),
v('fr_b1_u48_v10','une pause récupératrice','una pausa reparadora','Une pause récupératrice aide à reprendre une activité avec plus d’attention.','Una pausa reparadora ayuda a retomar una actividad con más atención.'),
v('fr_b1_u48_v11','prévenir l’épuisement','prevenir el agotamiento','Une organisation réaliste peut prévenir l’épuisement.','Una organización realista puede prevenir el agotamiento.'),
v('fr_b1_u48_v12','concilier deux obligations','conciliar dos obligaciones','Il cherche à concilier deux obligations sans négliger sa santé.','Busca conciliar dos obligaciones sin descuidar su salud.')
];
const unit48=makeUnit(48,'Equilibrio entre vida laboral y vida personal','Describe cómo la carga de trabajo, los horarios y las responsabilidades familiares influyen en la organización del tiempo y explica qué medidas pueden proteger el descanso.','Un horaire flexible peut faciliter l’organisation de plusieurs obligations. Préserver son temps personnel, répartir les tâches domestiques et aménager son emploi du temps peuvent aider à prévenir l’épuisement.','Le droit à la déconnexion dépend des règles applicables dans chaque pays et secteur; il ne signifie pas que toute communication professionnelle est interdite en dehors des horaires.',u48,[
{title:'Lección 1: Comprender la carga de trabajo',objective:'Describe cómo varía la carga de trabajo y cómo influye en la vida cotidiana.','grammar':'La charge de travail désigne l’ensemble des tâches à réaliser; un horaire flexible permet d’adapter certaines heures aux besoins.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Mantener límites entre ámbitos',objective:'Explica por qué puede ser difícil separar el trabajo y el tiempo personal.','grammar':'Une frontière entre les sphères professionnelle et personnelle aide à distinguer les obligations; préserver son temps personnel permet de garder des périodes de repos.',fresh:[3,4],review:[0,1]},
{title:'Lección 3: Comprender la desconexión y repartir tareas',objective:'Describe cómo la desconexión y el reparto doméstico pueden apoyar el equilibrio.','grammar':'Le droit à la déconnexion concerne les périodes de repos; répartir les tâches domestiques permet de partager les responsabilités du foyer.',fresh:[5,6],review:[2,3]},
{title:'Lección 4: Adaptarse a las obligaciones familiares',objective:'Explica cómo una obligación familiar puede modificar la organización del horario.','grammar':'Une contrainte familiale peut demander un aménagement; aménager son emploi du temps consiste à adapter ses horaires à une situation.',fresh:[7,8],review:[4,5,6]},
{title:'Lección 5: Proteger el descanso y prevenir el agotamiento',objective:'Describe cómo las pausas y la organización pueden ayudar a prevenir el agotamiento.','grammar':'Une pause récupératrice aide à retrouver de l’attention; prévenir l’épuisement demande de concilier les obligations sans négliger les besoins de repos.',fresh:[9,10,11],review:[1,7,8]}
],[
[0,'Explica cómo una carga de trabajo elevada puede afectar la organización diaria.','Incluye «la charge de travail» y «un horaire flexible».','Un horaire flexible peut aider à organiser la charge de travail pendant une période chargée.'],
[4,'Describe por qué es importante preservar el tiempo personal.','Usa «une frontière entre les sphères» y «préserver son temps personnel».','Il est important de maintenir une frontière entre les sphères et de préserver son temps personnel.'],
[7,'Explica cómo se pueden organizar las responsabilidades familiares.','Incluye «une contrainte familiale» y «aménager son emploi du temps».','Une contrainte familiale peut obliger à aménager son emploi du temps de manière réaliste.'],
[11,'Describe dos medidas que pueden ayudar a prevenir el agotamiento.','Usa «une pause récupératrice» y «prévenir l’épuisement».','Une pause récupératrice et une organisation réaliste peuvent aider à prévenir l’épuisement.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.fr=root.GUARDI_CURRICULUM_BLOCKS.fr||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1=root.GUARDI_CURRICULUM_BLOCKS.fr.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1['46-48']=Object.freeze({units:Object.freeze([unit46,unit47,unit48])});
})(typeof window!=='undefined'?window:globalThis);
