(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const tr=(w,prompt)=>({vocabId:w.id,type:'translate_es_target',prompt,answer:w.target,answerLanguage:'fr',explanation:'Traduce al francés.'});
const mc=(w,d1,d2)=>({vocabId:w.id,type:'mc',prompt:'¿Qué significa «'+w.target+'»?',options:[w.esp,d1,d2],answer:0,explanation:'Relaciona la expresión con su significado en español.'});
const order=(w)=>{const correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:w.id,type:'order',prompt:'Ordena las palabras para expresar «'+w.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye la frase con los tokens disponibles.'};};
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
  mc(vocab[4],vocab[5].esp,vocab[6].esp),
  mc(vocab[5],vocab[6].esp,vocab[7].esp),
  mc(vocab[6],vocab[7].esp,vocab[8].esp),
  mc(vocab[7],vocab[8].esp,vocab[9].esp),
  ...[0,3,6,9].map(i=>order(vocab[i])),
  ...writing.map(([i,prompt,hint,answer])=>write(vocab[i],prompt,hint,answer))
 ];
 return {unitNumber:number,id:'fr_b1_u'+number,title,desc,grammar,trap,vocab,lessons,exercises};
};
const u19=[
v('fr_b1_u19_v01','une convention collective','un convenio colectivo','La convention collective définit plusieurs règles du secteur.','El convenio colectivo define varias reglas del sector.'),
v('fr_b1_u19_v02','un syndicat','un sindicato','Le syndicat défend les intérêts des salariés.','El sindicato defiende los intereses de los trabajadores.'),
v('fr_b1_u19_v03','un représentant du personnel','un representante de los trabajadores','Le représentant du personnel transmet les demandes de l’équipe.','El representante de los trabajadores transmite las solicitudes del equipo.'),
v('fr_b1_u19_v04','une négociation salariale','una negociación salarial','La négociation salariale aura lieu en juin.','La negociación salarial tendrá lugar en junio.'),
v('fr_b1_u19_v05','un conflit social','un conflicto laboral','Un conflit social peut perturber les transports.','Un conflicto laboral puede alterar el transporte.'),
v('fr_b1_u19_v06','une grève','una huelga','Les employés ont annoncé une grève.','Los empleados anunciaron una huelga.'),
v('fr_b1_u19_v07','un préavis','un preaviso','Les salariés doivent respecter un préavis.','Los trabajadores deben respetar un preaviso.'),
v('fr_b1_u19_v08','un licenciement économique','un despido por causas económicas','Le licenciement économique doit respecter la loi.','El despido por causas económicas debe respetar la ley.'),
v('fr_b1_u19_v09','une indemnité de licenciement','una indemnización por despido','Elle reçoit une indemnité de licenciement.','Ella recibe una indemnización por despido.'),
v('fr_b1_u19_v10','l’inspection du travail','la inspección de trabajo','L’inspection du travail vérifie le respect des règles.','La inspección de trabajo verifica el cumplimiento de las reglas.'),
v('fr_b1_u19_v11','les conditions de travail','las condiciones laborales','Les conditions de travail doivent être améliorées.','Las condiciones laborales deben mejorarse.'),
v('fr_b1_u19_v12','le droit de grève','el derecho a huelga','Le droit de grève est reconnu par la loi.','El derecho a huelga está reconocido por la ley.')
];
const unit19=makeUnit(19,'Derechos laborales y diálogo social','Habla de la representación de los trabajadores, explica cómo se negocian las condiciones laborales y describe conflictos y garantías del trabajo.','Les verbes négocier, défendre y respecter permiten describir relaciones laborales. La voz pasiva presenta garantías y obligaciones: le droit est reconnu, les règles doivent être respectées.','Une convention collective establece reglas negociadas para un sector o empresa; un préavis anuncia una acción con antelación. Un licenciement économique no es una dimisión.',u19,[
{title:'Lección 1: Acuerdos y representación',objective:'Identifica los acuerdos colectivos y las personas que representan a los trabajadores.',grammar:'Une convention collective establece reglas compartidas; un syndicat y un représentant du personnel defienden o transmiten intereses laborales.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Negociación y desacuerdos',objective:'Describe una negociación salarial y sus posibles desacuerdos.',grammar:'Une négociation salariale busca un acuerdo sobre la remuneración; un conflit social puede aparecer cuando las partes no llegan a un acuerdo.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Huelgas y avisos',objective:'Explica por qué se convoca una huelga y qué aviso se debe comunicar.',grammar:'Une grève es una acción colectiva; un préavis anuncia la acción antes de que comience.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Despidos e indemnizaciones',objective:'Comprende las consecuencias de un despido por motivos económicos.',grammar:'Un licenciement économique responde a razones económicas; une indemnité de licenciement puede compensar al trabajador según la normativa.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Inspección y derechos',objective:'Habla de las condiciones laborales y de las garantías reconocidas por la ley.',grammar:'L’inspection du travail controla el cumplimiento de las normas; les conditions de travail describen el entorno laboral y le droit de grève es una garantía colectiva.',fresh:[9,10,11],review:[5,8]}
],[
[0,'Explica para qué sirve un convenio colectivo.','Incluye «une convention collective» y «les salariés».','Une convention collective définit des règles communes pour les salariés d’un secteur.'],
[3,'Describe cómo pueden negociar los trabajadores una mejora salarial.','Usa «une négociation salariale» y una referencia colectiva.','Le syndicat participe à une négociation salariale pour défendre les intérêts des employés.'],
[7,'Explica qué significa un despido por causas económicas.','Incluye «un licenciement économique» y una consecuencia posible.','Un licenciement économique peut entraîner le versement d’une indemnité au salarié.'],
[10,'Describe qué aspectos puede revisar la inspección de trabajo.','Usa «l’inspection du travail» y «les conditions de travail».','L’inspection du travail vérifie les conditions de travail et le respect des règles.']
]);
const u20=[
v('fr_b1_u20_v01','une donnée personnelle','un dato personal','Une donnée personnelle doit être protégée.','Un dato personal debe protegerse.'),
v('fr_b1_u20_v02','une politique de confidentialité','una política de privacidad','La politique de confidentialité explique l’usage des informations.','La política de privacidad explica el uso de la información.'),
v('fr_b1_u20_v03','le consentement éclairé','el consentimiento informado','Le consentement éclairé doit être libre et compréhensible.','El consentimiento informado debe ser libre y comprensible.'),
v('fr_b1_u20_v04','une fuite de données','una filtración de datos','Une fuite de données peut exposer des informations privées.','Una filtración de datos puede exponer información privada.'),
v('fr_b1_u20_v05','un accès non autorisé','un acceso no autorizado','Un accès non autorisé peut compromettre un compte.','Un acceso no autorizado puede comprometer una cuenta.'),
v('fr_b1_u20_v06','une authentification à deux facteurs','una autenticación de dos factores','L’authentification à deux facteurs ajoute une protection.','La autenticación de dos factores añade una protección.'),
v('fr_b1_u20_v07','un chiffrement','un cifrado','Le chiffrement rend les données difficiles à lire sans autorisation.','El cifrado hace que los datos sean difíciles de leer sin autorización.'),
v('fr_b1_u20_v08','un logiciel malveillant','un programa malicioso','Un logiciel malveillant peut endommager un appareil.','Un programa malicioso puede dañar un dispositivo.'),
v('fr_b1_u20_v09','une tentative d’hameçonnage','un intento de suplantación / phishing','Une tentative d’hameçonnage cherche à voler des identifiants.','Un intento de phishing busca robar credenciales.'),
v('fr_b1_u20_v10','un pare-feu','un cortafuegos','Un pare-feu filtre certaines connexions réseau.','Un cortafuegos filtra algunas conexiones de red.'),
v('fr_b1_u20_v11','une sauvegarde chiffrée','una copia de seguridad cifrada','Une sauvegarde chiffrée protège les fichiers copiés.','Una copia de seguridad cifrada protege los archivos copiados.'),
v('fr_b1_u20_v12','exercer un droit d’accès','ejercer un derecho de acceso','Chaque personne peut exercer un droit d’accès à ses données.','Cada persona puede ejercer un derecho de acceso a sus datos.')
];
const unit20=makeUnit(20,'Privacidad y protección de datos','Explica qué información personal se debe proteger, describe riesgos digitales frecuentes y comprende medidas básicas para controlar el acceso a los datos.','Les expressions avoir accès à y exercer un droit de permiten hablar de derechos. Le but se expresa con pour + infinitif: un pare-feu sert à filtrer les connexions. Le conditionnel peut formuler un conseil: il faudrait activer une authentification supplémentaire.','Une donnée personnelle identifica o describe a una persona; une fuite de données es una exposición no autorizada. Le consentement éclairé supone comprender para qué se usarán los datos.',u20,[
{title:'Lección 1: Datos y privacidad',objective:'Identifica los datos personales y comprende qué explica una política de privacidad.',grammar:'Une donnée personnelle requiere protección; une politique de confidentialité explica qué información se recoge y cómo se utiliza.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Filtraciones y accesos',objective:'Describe qué puede ocurrir cuando se exponen datos o alguien entra sin permiso.',grammar:'Une fuite de données expone información; un accès non autorisé permite entrar sin tener permiso.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Verificación y cifrado',objective:'Explica cómo una verificación adicional y el cifrado protegen una cuenta.',grammar:'Une authentification à deux facteurs añade una segunda comprobación; un chiffrement dificulta la lectura de datos protegidos.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Amenazas digitales',objective:'Reconoce programas maliciosos y mensajes que intentan robar credenciales.',grammar:'Un logiciel malveillant puede dañar un dispositivo; une tentative d’hameçonnage intenta engañar a una persona para obtener información.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Protección y derechos',objective:'Describe herramientas de protección y cómo una persona puede consultar sus datos.',grammar:'Un pare-feu filtra conexiones; une sauvegarde chiffrée protege copias; exercer un droit d’accès permite solicitar los datos personales.',fresh:[9,10,11],review:[5,8]}
],[
[0,'Explica por qué deben protegerse los datos personales.','Usa «une donnée personnelle» y «une politique de confidentialité».','Une donnée personnelle doit être protégée et son usage doit être expliqué clairement.'],
[5,'Describe cómo la autenticación de dos factores mejora la seguridad.','Incluye «une authentification à deux facteurs» y su función.','Une authentification à deux facteurs ajoute une vérification avant l’accès au compte.'],
[8,'Explica cómo funciona un intento de phishing.','Usa «une tentative d’hameçonnage» y un verbo de intención.','Une tentative d’hameçonnage cherche à tromper l’utilisateur pour voler ses identifiants.'],
[11,'Describe un derecho que permite a una persona consultar la información que se conserva sobre ella.','Incluye «exercer un droit d’accès» y «ses données».','Chaque personne peut exercer un droit d’accès pour consulter ses données personnelles.']
]);
const u21=[
v('fr_b1_u21_v01','un hébergement écoresponsable','un alojamiento ecológicamente responsable','Un hébergement écoresponsable limite son impact sur l’environnement.','Un alojamiento responsable limita su impacto en el medioambiente.'),
v('fr_b1_u21_v02','une taxe de séjour','un impuesto turístico / tasa de alojamiento','La taxe de séjour contribue aux services de la destination.','La tasa turística contribuye a los servicios del destino.'),
v('fr_b1_u21_v03','la haute saison','la temporada alta','Les prix augmentent pendant la haute saison.','Los precios aumentan durante la temporada alta.'),
v('fr_b1_u21_v04','la basse saison','la temporada baja','La basse saison attire moins de visiteurs.','La temporada baja atrae menos visitantes.'),
v('fr_b1_u21_v05','une capacité d’accueil','una capacidad de acogida','La capacité d’accueil du site est limitée.','La capacidad de acogida del sitio es limitada.'),
v('fr_b1_u21_v06','un sentier balisé','un sendero señalizado','Les visiteurs doivent suivre le sentier balisé.','Los visitantes deben seguir el sendero señalizado.'),
v('fr_b1_u21_v07','un site naturel fragile','un espacio natural frágil','Un site naturel fragile nécessite une protection particulière.','Un espacio natural frágil necesita una protección especial.'),
v('fr_b1_u21_v08','le tourisme de masse','el turismo masivo','Le tourisme de masse peut exercer une pression sur les habitants.','El turismo masivo puede ejercer presión sobre los habitantes.'),
v('fr_b1_u21_v09','une retombée économique','un beneficio / repercusión económica','Une retombée économique peut profiter aux commerces locaux.','Un beneficio económico puede favorecer a los comercios locales.'),
v('fr_b1_u21_v10','un prestataire local','un proveedor local de servicios','Un prestataire local organise des activités pour les visiteurs.','Un proveedor local organiza actividades para los visitantes.'),
v('fr_b1_u21_v11','un séjour hors saison','una estancia fuera de temporada','Un séjour hors saison réduit parfois les dépenses.','Una estancia fuera de temporada a veces reduce los gastos.'),
v('fr_b1_u21_v12','une excursion à faible impact','una excursión de bajo impacto','Une excursion à faible impact respecte les espaces visités.','Una excursión de bajo impacto respeta los espacios visitados.')
];
const unit21=makeUnit(21,'Turismo sostenible y desarrollo local','Compara temporadas turísticas, describe la capacidad de los destinos y explica cómo las visitas pueden apoyar la economía local sin dañar los espacios naturales.','Les expressions permettre de, contribuer à y avoir un impact sur permiten explicar consecuencias. Le comparatif plus… que / moins… que ayuda a comparar temporadas y modalidades de viaje.','La haute saison y la basse saison se refieren a períodos de afluencia. Une capacité d’accueil indica cuántos visitantes puede recibir un lugar sin superar sus límites.',u21,[
{title:'Lección 1: Alojamiento responsable',objective:'Describe alojamientos que intentan reducir su impacto ambiental.',grammar:'Un hébergement écoresponsable adopta prácticas para limitar su impacto; une taxe de séjour puede financiar servicios locales.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Temporadas y visitantes',objective:'Compara la afluencia turística en temporada alta y baja.',grammar:'La haute saison concentra más visitantes; la basse saison suele registrar una afluencia menor.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Protección de espacios naturales',objective:'Explica por qué los visitantes deben respetar senderos y límites de los espacios frágiles.',grammar:'Un sentier balisé orienta a los visitantes; un site naturel fragile necesita medidas de protección.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Turismo y economía local',objective:'Analiza algunos efectos del turismo masivo sobre los destinos y sus habitantes.',grammar:'Le tourisme de masse puede generar presión; une retombée économique describe un efecto sobre la actividad local.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Servicios y viajes de menor impacto',objective:'Describe cómo los servicios locales y los viajes fuera de temporada pueden reducir algunos impactos.',grammar:'Un prestataire local ofrece servicios en el destino; un séjour hors saison y une excursion à faible impact pueden distribuir mejor las visitas.',fresh:[9,10,11],review:[5,8]}
],[
[0,'Explica qué caracteriza a un alojamiento responsable.','Usa «un hébergement écoresponsable» y un verbo de reducción.','Un hébergement écoresponsable cherche à limiter son impact sur l’environnement.'],
[4,'Describe por qué un destino puede limitar el número de visitantes.','Incluye «une capacité d’accueil» y «un site naturel fragile».','La capacité d’accueil doit être respectée pour protéger un site naturel fragile.'],
[8,'Explica cómo el turismo puede beneficiar a los comercios de una región.','Usa «une retombée économique» y «un prestataire local».','Une retombée économique du tourisme peut soutenir un prestataire local et les commerces voisins.'],
[11,'Propón una forma de visitar un lugar reduciendo el impacto ambiental.','Incluye «une excursion à faible impact» y una acción concreta.','Une excursion à faible impact respecte les sentiers et limite les déchets produits.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.fr=root.GUARDI_CURRICULUM_BLOCKS.fr||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1=root.GUARDI_CURRICULUM_BLOCKS.fr.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1['19-21']={units:[unit19,unit20,unit21]};
})(typeof window!=='undefined'?window:globalThis);
