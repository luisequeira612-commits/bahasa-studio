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
const u4=[
v('fr_b1_u4_v01','un reportage d’investigation','un reportaje de investigación','Le reportage d’investigation révèle des pratiques inconnues.','El reportaje de investigación revela prácticas desconocidas.'),
v('fr_b1_u4_v02','un biais médiatique','un sesgo mediático','Un biais médiatique peut influencer la présentation d’un événement.','Un sesgo mediático puede influir en la presentación de un acontecimiento.'),
v('fr_b1_u4_v03','une source indépendante','una fuente independiente','Elle consulte une source indépendante avant de partager l’article.','Ella consulta una fuente independiente antes de compartir el artículo.'),
v('fr_b1_u4_v04','une vérification des faits','una verificación de hechos','La vérification des faits prend du temps.','La verificación de hechos lleva tiempo.'),
v('fr_b1_u4_v05','une fausse information','una información falsa','Une fausse information circule rapidement sur les réseaux.','Una información falsa circula rápidamente por las redes.'),
v('fr_b1_u4_v06','la désinformation','la desinformación','La désinformation peut modifier l’opinion publique.','La desinformación puede modificar la opinión pública.'),
v('fr_b1_u4_v07','un titre trompeur','un titular engañoso','Ce titre trompeur ne reflète pas le contenu du reportage.','Este titular engañoso no refleja el contenido del reportaje.'),
v('fr_b1_u4_v08','recouper des témoignages','contrastar testimonios','Les journalistes doivent recouper des témoignages avant de publier.','Los periodistas deben contrastar testimonios antes de publicar.'),
v('fr_b1_u4_v09','vérifier une affirmation','verificar una afirmación','Il faut vérifier une affirmation avec plusieurs documents.','Hay que verificar una afirmación con varios documentos.'),
v('fr_b1_u4_v10','mettre en évidence','poner de manifiesto','Ce graphique met en évidence une différence importante.','Este gráfico pone de manifiesto una diferencia importante.'),
v('fr_b1_u4_v11','un manque de contexte','un contexto ausente','Sans le contexte manquant, le chiffre semble alarmant.','Sin la falta de contexto, la cifra parece alarmante.'),
v('fr_b1_u4_v12','une couverture médiatique','una cobertura mediática','La couverture médiatique de l’événement a été très large.','La cobertura mediática del acontecimiento fue muy amplia.')
];
const unit4=makeUnit(4,'Medios de comunicación y pensamiento crítico','Evalúa la fiabilidad de una noticia, identifica sesgos y explica por qué conviene contrastar fuentes antes de compartir información.','Para valorar una noticia, distingue el contenido de su presentación. Las construcciones pasivas y las relativas permiten describir cómo se presenta una información; il faut + infinitivo expresa una medida necesaria.','Une fausse information puede circular sin intención deliberada; la désinformation implica una difusión engañosa o manipuladora. Un titre trompeur no representa fielmente el contenido.',u4,[
{title:'Lección 1: Reportajes y sesgos',objective:'Distingue una investigación periodística de una presentación sesgada.',grammar:'Un reportage d’investigation busca revelar hechos; un biais médiatique puede orientar la manera de presentarlos.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Verificar la información',objective:'Explica por qué una noticia necesita comprobación.',grammar:'Une vérification des faits contrasta datos; une fausse information presenta un dato incorrecto como verdadero.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Desinformación y titulares',objective:'Reconoce una estrategia de desinformación y un titular engañoso.',grammar:'La désinformation puede influir en la opinión pública; un titre trompeur exagera o distorsiona el contenido.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Contrastar testimonios',objective:'Describe cómo se comprueba una afirmación con distintas fuentes.',grammar:'Recouper des témoignages significa comparar relatos; vérifier une affirmation exige consultar documentos o pruebas.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Contexto y cobertura',objective:'Explica cómo el contexto cambia la interpretación de una noticia.',grammar:'Mettre en évidence destaca un dato; un manque de contexte puede llevar a una interpretación equivocada.',fresh:[9,10,11],review:[5,8]}
],[
[2,'Explica por qué un periodista consulta más de una fuente.','Incluye «une source indépendante» y una razón.','Elle consulte une source indépendante avant de partager l’article.'],
[5,'Describe cómo la desinformación puede influir en una discusión pública.','Usa «la désinformation» en una frase completa.','La désinformation peut modifier l’opinion publique et influencer le débat.'],
[8,'Escribe dos frases sobre cómo verificar una afirmación.','Incluye «vérifier une affirmation» y menciona documentos.','Il faut vérifier une affirmation avec plusieurs documents avant de la publier.'],
[10,'Explica por qué falta contexto en una noticia.','Usa «un manque de contexte» y describe el efecto.','Sans le contexte manquant, le chiffre semble alarmant et peut être mal interprété.']
]);
const u5=[
v('fr_b1_u5_v01','une hypothèse de recherche','una hipótesis de investigación','L’équipe formule une hypothèse de recherche avant l’étude.','El equipo formula una hipótesis de investigación antes del estudio.'),
v('fr_b1_u5_v02','un protocole expérimental','un protocolo experimental','Le protocole expérimental décrit chaque étape de l’essai.','El protocolo experimental describe cada etapa del ensayo.'),
v('fr_b1_u5_v03','un échantillon','una muestra','Les chercheurs analysent un échantillon de cent personnes.','Los investigadores analizan una muestra de cien personas.'),
v('fr_b1_u5_v04','une variable','una variable','Une variable peut modifier le résultat de l’expérience.','Una variable puede modificar el resultado del experimento.'),
v('fr_b1_u5_v05','un laboratoire','un laboratorio','Le laboratoire dispose d’un équipement spécialisé.','El laboratorio dispone de equipo especializado.'),
v('fr_b1_u5_v06','une observation','una observación','L’observation se répète dans plusieurs conditions.','La observación se repite en varias condiciones.'),
v('fr_b1_u5_v07','un résultat inattendu','un resultado inesperado','Le résultat inattendu oblige l’équipe à revoir son analyse.','El resultado inesperado obliga al equipo a revisar su análisis.'),
v('fr_b1_u5_v08','mesurer avec précision','medir con precisión','Nous devons mesurer la température avec précision.','Debemos medir la temperatura con precisión.'),
v('fr_b1_u5_v09','mettre à l’épreuve','poner a prueba','Les chercheurs mettent à l’épreuve une nouvelle méthode.','Los investigadores ponen a prueba un método nuevo.'),
v('fr_b1_u5_v10','confirmer une hypothèse','confirmar una hipótesis','Ces données peuvent confirmer une hypothèse.','Estos datos pueden confirmar una hipótesis.'),
v('fr_b1_u5_v11','infirmer une théorie','refutar una teoría','Une expérience supplémentaire pourrait infirmer cette théorie.','Un experimento adicional podría refutar esta teoría.'),
v('fr_b1_u5_v12','une découverte scientifique','un descubrimiento científico','Cette découverte scientifique ouvre de nouvelles pistes.','Este descubrimiento científico abre nuevas vías.')
];
const unit5=makeUnit(5,'Ciencia, investigación y descubrimientos','Describe una investigación, explica cómo se comprueba una hipótesis y presenta resultados que confirman o cuestionan una explicación.','En una descripción científica, el condicional puede expresar una posibilidad y le subjonctif aparece después de expresiones como il est possible que. Los conectores de causa y consecuencia ayudan a interpretar resultados.','Confirmer une hypothèse aporta apoyo a una explicación; infirmer une théorie aporta razones para rechazarla o revisarla. Un résultat inattendu no invalida automáticamente un estudio.',u5,[
{title:'Lección 1: Hipótesis y protocolos',objective:'Explica qué se plantea antes de iniciar una investigación.',grammar:'Une hypothèse de recherche propone una explicación que se pondrá a prueba; un protocole expérimental organiza el procedimiento.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Muestras y variables',objective:'Describe qué se observa y qué puede influir en un ensayo.',grammar:'Un échantillon representa el conjunto estudiado; une variable puede cambiar el resultado.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Observar resultados',objective:'Presenta una observación y reconoce un resultado inesperado.',grammar:'Une observation registra lo que ocurre; un résultat inattendu puede exigir una revisión del análisis.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Medición y pruebas',objective:'Explica cómo se mide y se pone a prueba una idea.',grammar:'Mesurer avec précision describe una medición rigurosa; mettre à l’épreuve significa someter una idea a una prueba.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Confirmar o refutar',objective:'Distingue los resultados que apoyan o cuestionan una teoría.',grammar:'Confirmer une hypothèse aporta evidencia favorable; infirmer une théorie aporta evidencia que la contradice.',fresh:[9,10,11],review:[5,8]}
],[
[0,'Formula una hipótesis para una investigación sencilla.','Usa «une hypothèse de recherche» y expresa qué quieres comprobar.','L’équipe formule une hypothèse de recherche avant de commencer l’étude.'],
[6,'Explica cómo un resultado inesperado cambia el trabajo del equipo.','Incluye «un résultat inattendu» y una consecuencia.','Le résultat inattendu oblige l’équipe à revoir son analyse et son protocole.'],
[8,'Describe cómo se pone a prueba un método nuevo.','Usa «mettre à l’épreuve» en presente.','Les chercheurs mettent à l’épreuve une nouvelle méthode dans le laboratoire.'],
[10,'Explica qué podría refutar una teoría.','Usa «infirmer une théorie» y menciona un experimento.','Une expérience supplémentaire pourrait infirmer cette théorie.']
]);
const u6=[
v('fr_b1_u6_v01','l’empreinte carbone','la huella de carbono','L’empreinte carbone de ce bâtiment a diminué.','La huella de carbono de este edificio ha disminuido.'),
v('fr_b1_u6_v02','les émissions de carbone','las emisiones de carbono','Les émissions de carbone doivent baisser d’ici 2030.','Las emisiones de carbono deben bajar de aquí a 2030.'),
v('fr_b1_u6_v03','la transition énergétique','la transición energética','La transition énergétique demande des investissements importants.','La transición energética requiere inversiones importantes.'),
v('fr_b1_u6_v04','la biodiversité','la biodiversidad','La biodiversité est menacée par la disparition des habitats.','La biodiversidad está amenazada por la desaparición de los hábitats.'),
v('fr_b1_u6_v05','une politique climatique','una política climática','Une politique climatique efficace exige des objectifs mesurables.','Una política climática eficaz exige objetivos medibles.'),
v('fr_b1_u6_v06','une réglementation environnementale','una normativa medioambiental','La réglementation environnementale impose de nouvelles normes.','La normativa medioambiental impone nuevas normas.'),
v('fr_b1_u6_v07','un accord international','un acuerdo internacional','Un accord international peut coordonner les efforts.','Un acuerdo internacional puede coordinar los esfuerzos.'),
v('fr_b1_u6_v08','une mesure incitative','una medida de incentivo','Une mesure incitative encourage les transports moins polluants.','Una medida de incentivo fomenta transportes menos contaminantes.'),
v('fr_b1_u6_v09','un investissement durable','una inversión sostenible','Un investissement durable peut réduire les coûts à long terme.','Una inversión sostenible puede reducir los costos a largo plazo.'),
v('fr_b1_u6_v10','s’adapter aux changements','adaptarse a los cambios','Les villes doivent s’adapter aux changements climatiques.','Las ciudades deben adaptarse a los cambios climáticos.'),
v('fr_b1_u6_v11','réduire les émissions','reducir las emisiones','Plusieurs pays cherchent à réduire les émissions.','Varios países buscan reducir las emisiones.'),
v('fr_b1_u6_v12','un plafond d’émissions','un límite de emisiones','Le gouvernement propose un plafond d’émissions pour les grandes industries.','El agua dulce sigue siendo un límite de emisiones en esta región.')
];
const unit6=makeUnit(6,'Clima y políticas públicas','Explica el impacto de las emisiones, describe medidas colectivas y compara decisiones para proteger los recursos y la biodiversidad.','Pour que + subjonctif expresa un objetivo; afin de + infinitivo presenta la finalidad de una medida. Los conectores de concesión y consecuencia ayudan a comparar políticas y sus efectos.','Une politique climatique describe decisiones públicas; une mesure incitative busca orientar comportamientos mediante un incentivo. Une ressource limitée no puede usarse sin considerar su disponibilidad.',u6,[
{title:'Lección 1: Huella y emisiones',objective:'Describe el impacto ambiental de una actividad.',grammar:'L’empreinte carbone estima el impacto climático; les émissions de carbone nombran gases liberados a la atmósfera.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Transición y biodiversidad',objective:'Explica cambios necesarios para proteger los ecosistemas.',grammar:'La transition énergétique modifica la producción y el uso de energía; la biodiversité reúne la variedad de seres vivos.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Políticas y normas',objective:'Describe decisiones públicas y reglas ambientales.',grammar:'Une politique climatique fija objetivos colectivos; une réglementation environnementale establece normas que deben respetarse.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Incentivos e inversiones',objective:'Explica cómo una medida puede orientar una decisión.',grammar:'Une mesure incitative anima a elegir una opción; un investissement durable busca beneficios a largo plazo.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Adaptación y recursos',objective:'Propone acciones para reducir emisiones y proteger recursos.',grammar:'S’adapter aux changements expresa adaptación; réduire les émissions presenta una acción; un plafond d’émissions exige un uso responsable.',fresh:[9,10,11],review:[5,8]}
],[
[0,'Describe cómo cambió la huella de carbono de un edificio.','Usa «l’empreinte carbone» y compara dos momentos.','L’empreinte carbone de ce bâtiment a diminué au cours des dernières années.'],
[4,'Explica qué necesita una política climática eficaz.','Incluye «une politique climatique» y un objetivo medible.','Une politique climatique efficace exige des objectifs mesurables et un suivi régulier.'],
[7,'Describe cómo una medida puede cambiar un comportamiento.','Usa «une mesure incitative» y un ejemplo.','Une mesure incitative encourage les transports moins polluants dans les grandes villes.'],
[10,'Propón una acción para reducir el impacto ambiental.','Usa «réduire les émissions» y explica la finalidad.','Plusieurs pays cherchent à réduire les émissions pour limiter le réchauffement climatique.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.fr=root.GUARDI_CURRICULUM_BLOCKS.fr||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1=root.GUARDI_CURRICULUM_BLOCKS.fr.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.fr.B1['04-06']={units:[unit4,unit5,unit6]};
})(typeof window!=='undefined'?window:globalThis);
