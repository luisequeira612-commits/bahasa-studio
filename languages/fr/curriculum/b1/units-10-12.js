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
  const pool=[...d.fresh,...d.review];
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
const u10=[
v('fr_b1_u10_v01','une consultation publique','una consulta pública','La commune organise une consultation publique sur le projet.','El municipio organiza una consulta pública sobre el proyecto.'),
v('fr_b1_u10_v02','un conseil municipal','un concejo municipal','Le conseil municipal examine les propositions des habitants.','El concejo municipal examina las propuestas de los habitantes.'),
v('fr_b1_u10_v03','un élu local','un representante electo local','Un élu local présente le budget devant l’assemblée.','Un representante electo local presenta el presupuesto ante la asamblea.'),
v('fr_b1_u10_v04','une pétition','una petición','Les habitants lancent une pétition pour protéger le parc.','Los habitantes lanzan una petición para proteger el parque.'),
v('fr_b1_u10_v05','un scrutin','una votación / unos comicios','Le scrutin aura lieu au printemps prochain.','La votación tendrá lugar la próxima primavera.'),
v('fr_b1_u10_v06','un bulletin de vote','una papeleta de voto','Chaque électeur dépose son bulletin de vote dans l’urne.','Cada elector deposita su papeleta de voto en la urna.'),
v('fr_b1_u10_v07','un taux de participation','una tasa de participación','Le taux de participation a augmenté cette année.','La tasa de participación aumentó este año.'),
v('fr_b1_u10_v08','un mandat électif','un mandato electivo','Elle exerce un mandat électif depuis trois ans.','Ella ejerce un mandato electivo desde hace tres años.'),
v('fr_b1_u10_v09','une décision collective','una decisión colectiva','La décision collective sera annoncée vendredi.','La decisión colectiva se anunciará el viernes.'),
v('fr_b1_u10_v10','déposer une candidature','presentar una candidatura','Il veut déposer une candidature aux prochaines élections.','Quiere presentar una candidatura en las próximas elecciones.'),
v('fr_b1_u10_v11','prendre part à','participar en','Les citoyens peuvent prendre part à la réunion.','Los ciudadanos pueden participar en la reunión.'),
v('fr_b1_u10_v12','représenter les habitants','representar a los habitantes','Cette élue représente les habitants de son quartier.','Esta representante electa representa a los habitantes de su barrio.')
];
const unit10=makeUnit(10,'Instituciones y participación ciudadana','Describe cómo participan los ciudadanos en decisiones locales, cómo se organizan las votaciones y qué papel tienen los representantes electos.','Prendre part à introduce la actividad en la que alguien participa. Déposer une candidature expresa formalmente la intención de presentarse a una elección. Les relatives qui y que permiten precisar las responsabilidades de un representante.','Un scrutin es el proceso de votación; un bulletin de vote es el documento que marca el elector. Un élu local ejerce una función representativa, no es simplemente un empleado municipal.',u10,[
{title:'Lección 1: Consultas y decisiones locales',objective:'Explica cómo los habitantes expresan su opinión sobre un proyecto.',grammar:'Une consultation publique recoge opiniones; un conseil municipal debate y toma decisiones locales.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Representantes electos',objective:'Describe la función de una persona elegida para representar a una comunidad.',grammar:'Un élu local ocupa un cargo elegido; représenter les habitants describe su responsabilidad principal.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Peticiones y votaciones',objective:'Habla de una petición y de un proceso electoral.',grammar:'Une pétition reúne apoyos; un scrutin organiza una votación formal.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Participación electoral',objective:'Describe cómo votan los ciudadanos y cómo se mide la participación.',grammar:'Un bulletin de vote es la papeleta; un taux de participation indica cuántos electores participaron.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Mandatos y candidaturas',objective:'Explica cómo alguien se presenta a una elección y participa en decisiones.',grammar:'Un mandat électif es una función obtenida por elección; déposer une candidature formaliza la presentación; prendre part à expresa participación.',fresh:[9,10,11],review:[5,8]}
],[
[2,'Describe qué hace una persona elegida en el ámbito local.','Usa «un élu local» y explica a quién representa.','Un élu local présente les besoins des habitants devant le conseil municipal.'],
[4,'Explica cómo se organiza una votación local.','Incluye «un scrutin» y una fecha o condición.','Le scrutin aura lieu au printemps prochain dans toute la commune.'],
[7,'Describe la responsabilidad de una persona que ocupa un cargo electivo.','Usa «un mandat électif» en una frase completa.','Elle exerce un mandat électif depuis trois ans et représente son quartier.'],
[10,'Propón una manera de participar en una decisión comunitaria.','Usa «prendre part à» y una actividad cívica.','Les citoyens peuvent prendre part à la réunion et présenter leurs propositions.']
]);
const u11=[
v('fr_b1_u11_v01','un parcours migratoire','una trayectoria migratoria','Son parcours migratoire a commencé il y a dix ans.','Su trayectoria migratoria comenzó hace diez años.'),
v('fr_b1_u11_v02','un pays d’accueil','un país de acogida','Le pays d’accueil propose des cours de langue.','El país de acogida ofrece cursos de idioma.'),
v('fr_b1_u11_v03','une demande d’asile','una solicitud de asilo','La demande d’asile est examinée par une commission.','La solicitud de asilo es examinada por una comisión.'),
v('fr_b1_u11_v04','un titre de séjour','un permiso de residencia','Son titre de séjour doit être renouvelé.','Su permiso de residencia debe renovarse.'),
v('fr_b1_u11_v05','un regroupement familial','una reagrupación familiar','Le regroupement familial permet à des proches de se retrouver.','La reagrupación familiar permite que los familiares se reúnan.'),
v('fr_b1_u11_v06','une barrière linguistique','una barrera lingüística','Une barrière linguistique peut compliquer les démarches.','Una barrera lingüística puede complicar los trámites.'),
v('fr_b1_u11_v07','un échange interculturel','un intercambio intercultural','Un échange interculturel enrichit la vie du quartier.','Un intercambio intercultural enriquece la vida del barrio.'),
v('fr_b1_u11_v08','s’intégrer','integrarse','Il cherche à s’intégrer dans la société locale.','Busca integrarse en la sociedad local.'),
v('fr_b1_u11_v09','être confronté à','enfrentarse a','Les nouveaux arrivants sont parfois confrontés à des difficultés.','Los recién llegados a veces se enfrentan a dificultades.'),
v('fr_b1_u11_v10','une communauté d’origine','una comunidad de origen','La communauté d’origine organise une rencontre annuelle.','La comunidad de origen organiza un encuentro anual.'),
v('fr_b1_u11_v11','un sentiment d’appartenance','un sentimiento de pertenencia','Le sentiment d’appartenance se construit avec le temps.','El sentimiento de pertenencia se construye con el tiempo.'),
v('fr_b1_u11_v12','favoriser l’inclusion','favorecer la inclusión','L’association souhaite favoriser l’inclusion des nouveaux habitants.','La asociación desea favorecer la inclusión de los nuevos habitantes.')
];
const unit11=makeUnit(11,'Migración, integración y diversidad cultural','Habla de trayectorias migratorias, trámites de residencia y procesos de integración, con un enfoque respetuoso sobre la diversidad cultural.','Être confronté à + sustantivo describe una dificultad o situación encontrada. S’intégrer es pronominal; favoriser l’inclusion expresa una acción destinada a facilitar la participación de todos.','Un pays d’accueil es el país donde una persona se instala; une communauté d’origine reúne a personas vinculadas por un origen compartido. Los términos administrativos no sustituyen asesoramiento jurídico.',u11,[
{title:'Lección 1: Trayectorias y acogida',objective:'Describe una trayectoria migratoria y el contexto de llegada.',grammar:'Un parcours migratoire reúne las etapas de una migración; un pays d’accueil es el país donde una persona llega a vivir.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Trámites y residencia',objective:'Nombra documentos y procedimientos relacionados con la residencia.',grammar:'Une demande d’asile es una solicitud de protección; un titre de séjour acredita una situación de residencia.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Familia y barreras lingüísticas',objective:'Explica cómo se reúnen familiares y qué dificultades puede causar el idioma.',grammar:'Un regroupement familial permite reunir a miembros de una familia; une barrière linguistique dificulta la comunicación.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Integración y encuentros',objective:'Habla de la integración y de los intercambios entre culturas.',grammar:'S’intégrer describe un proceso de participación en una sociedad; un échange interculturel permite compartir experiencias culturales.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Pertenencia e inclusión',objective:'Describe la relación con una comunidad y las medidas que favorecen la inclusión.',grammar:'Une communauté d’origine puede ofrecer vínculos; un sentiment d’appartenance se construye con el tiempo; favoriser l’inclusion promueve la participación.',fresh:[9,10,11],review:[5,8]}
],[
[1,'Describe qué puede ofrecer un país a las personas que llegan a vivir allí.','Usa «un pays d’accueil» y menciona un servicio.','Le pays d’accueil propose des cours de langue et un accompagnement administratif.'],
[5,'Explica cómo una barrera lingüística puede afectar la vida cotidiana.','Incluye «une barrière linguistique» y una consecuencia.','Une barrière linguistique peut compliquer les démarches et limiter les échanges.'],
[8,'Describe una dificultad que pueden encontrar las personas recién llegadas.','Usa «être confronté à» con un sustantivo.','Les nouveaux arrivants sont parfois confrontés à des difficultés administratives et sociales.'],
[11,'Propón una acción para que todos puedan participar en la vida local.','Usa «favoriser l’inclusion» y una medida concreta.','L’association souhaite favoriser l’inclusion des nouveaux habitants grâce à des activités collectives.']
]);
const u12=[
v('fr_b1_u12_v01','un projet entrepreneurial','un proyecto empresarial','Ce projet entrepreneurial répond à un besoin local.','Este proyecto empresarial responde a una necesidad local.'),
v('fr_b1_u12_v02','un porteur de projet','una persona promotora de un proyecto','Le porteur de projet présente son idée aux partenaires.','La persona promotora presenta su idea a los socios.'),
v('fr_b1_u12_v03','un modèle économique','un modelo económico','Un modèle économique précise les sources de revenus.','Un modelo económico precisa las fuentes de ingresos.'),
v('fr_b1_u12_v04','une étude de marché','un estudio de mercado','L’étude de marché révèle les attentes des clients.','El estudio de mercado revela las expectativas de los clientes.'),
v('fr_b1_u12_v05','un financement participatif','una financiación colectiva','Le financement participatif permet de réunir des fonds.','La financiación colectiva permite reunir fondos.'),
v('fr_b1_u12_v06','un investisseur','un inversor','Un investisseur soutient le développement de l’entreprise.','Un inversor apoya el desarrollo de la empresa.'),
v('fr_b1_u12_v07','une start-up','una empresa emergente','Cette start-up développe une application éducative.','Esta empresa emergente desarrolla una aplicación educativa.'),
v('fr_b1_u12_v08','un lancement de produit','un lanzamiento de producto','Le lancement de produit est prévu pour septembre.','El lanzamiento del producto está previsto para septiembre.'),
v('fr_b1_u12_v09','développer une activité','desarrollar una actividad empresarial','Elle veut développer une activité dans sa région.','Quiere desarrollar una actividad en su región.'),
v('fr_b1_u12_v10','prendre un risque calculé','asumir un riesgo calculado','Un entrepreneur doit parfois prendre un risque calculé.','Un emprendedor a veces debe asumir un riesgo calculado.'),
v('fr_b1_u12_v11','une clientèle cible','una clientela objetivo','La clientèle cible comprend les petites entreprises.','La clientela objetivo incluye pequeñas empresas.'),
v('fr_b1_u12_v12','un chiffre d’affaires','una cifra de negocios / facturación','Le chiffre d’affaires a progressé cette année.','La facturación aumentó este año.')
];
const unit12=makeUnit(12,'Emprendimiento e innovación','Explica cómo nace un proyecto empresarial, cómo se estudia un mercado y qué recursos permiten desarrollar una actividad.','Un modèle économique presenta cómo una organización genera ingresos. Les expressions permettre de y afin de explican la función de una estrategia; prendre un risque calculé describe una decisión tomada tras evaluar sus posibles efectos.','Un financement participatif reúne aportaciones de varias personas; un investisseur aporta capital. Le chiffre d’affaires representa las ventas, no el beneficio neto.',u12,[
{title:'Lección 1: Ideas y proyectos',objective:'Describe una idea empresarial y a la persona que la impulsa.',grammar:'Un projet entrepreneurial busca desarrollar una actividad; un porteur de projet coordina su puesta en marcha.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Modelos y mercados',objective:'Explica cómo se estudia un mercado y se define una estrategia económica.',grammar:'Un modèle économique describe las fuentes de ingresos; une étude de marché analiza las necesidades de los clientes.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Financiación e inversión',objective:'Habla de distintas formas de conseguir recursos para un proyecto.',grammar:'Un financement participatif reúne aportaciones; un investisseur aporta capital para apoyar el desarrollo.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Lanzamiento y desarrollo',objective:'Describe cómo se presenta un producto y se desarrolla una actividad.',grammar:'Un lancement de produit presenta una oferta al mercado; développer une activité describe su crecimiento.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Riesgos y clientes',objective:'Explica cómo se evalúan los riesgos y se identifica la clientela.',grammar:'Prendre un risque calculé supone evaluar las consecuencias; une clientèle cible identifica a los clientes principales.',fresh:[9,10,11],review:[5,8]}
],[
[0,'Describe un proyecto empresarial que responda a una necesidad local.','Usa «un projet entrepreneurial» y explica su objetivo.','Ce projet entrepreneurial répond à un besoin local et propose une solution pratique.'],
[3,'Explica para qué sirve un estudio de mercado.','Incluye «une étude de marché» y qué permite conocer.','L’étude de marché révèle les attentes des clients avant le lancement du produit.'],
[7,'Describe cuándo se presentará un producto nuevo.','Usa «un lancement de produit» y una fecha.','Le lancement de produit est prévu pour septembre après plusieurs mois de préparation.'],
[11,'Explica qué mide la cifra de negocios de una empresa.','Usa «un chiffre d’affaires» y evita confundirlo con el beneficio neto.','Le chiffre d’affaires représente les ventes réalisées par l’entreprise pendant une période donnée.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.fr=root.GUARDI_CURRICULUM_BLOCKS.fr||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1=root.GUARDI_CURRICULUM_BLOCKS.fr.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1['10-12']={units:[unit10,unit11,unit12]};
})(typeof window!=='undefined'?window:globalThis);
