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
  ...[7,8,9,11].map(i=>fill(vocab[i])),
  ...[0,3,6,9].map(i=>order(vocab[i]))
 ];
 return {unitNumber:number,id:'fr_a2_u'+number,title,desc,grammar,trap,vocab,lessons,exercises};
};
const u16=[
v('fr_a2_u16_v01','chercher un logement','buscar una vivienda','Nous cherchons un logement près du centre.','Buscamos una vivienda cerca del centro.'),
v('fr_a2_u16_v02','une annonce immobilière','un anuncio inmobiliario','J’ai trouvé une annonce immobilière intéressante.','He encontrado un anuncio inmobiliario interesante.'),
v('fr_a2_u16_v03','un loyer','un alquiler / una renta','Le loyer est trop élevé pour nous.','El alquiler es demasiado alto para nosotros.'),
v('fr_a2_u16_v04','les charges locatives','los gastos de alquiler','Les charges locatives sont comprises dans le prix.','Los gastos de alquiler están incluidos en el precio.'),
v('fr_a2_u16_v05','un bail','un contrato de alquiler','Nous signons un bail de trois ans.','Firmamos un contrato de alquiler de tres años.'),
v('fr_a2_u16_v06','un propriétaire','un propietario / arrendador','Le propriétaire répond à notre message.','El propietario responde a nuestro mensaje.'),
v('fr_a2_u16_v07','un locataire','un inquilino','Le locataire paie le loyer chaque mois.','El inquilino paga el alquiler cada mes.'),
v('fr_a2_u16_v08','emménager','mudarse a una vivienda','Nous allons emménager samedi.','Vamos a mudarnos el sábado.'),
v('fr_a2_u16_v09','déménager','mudarse de vivienda','Ils déménagent dans un autre quartier.','Se mudan a otro barrio.'),
v('fr_a2_u16_v10','un état des lieux','un inventario del estado de la vivienda','Nous faisons l’état des lieux avant d’entrer.','Hacemos el inventario del estado de la vivienda antes de entrar.'),
v('fr_a2_u16_v11','une réparation','una reparación','Le propriétaire organise une réparation.','El propietario organiza una reparación.'),
v('fr_a2_u16_v12','rendre les clés','devolver las llaves','Nous devons rendre les clés vendredi.','Tenemos que devolver las llaves el viernes.')
];
const unit16=makeUnit(16,'Vivienda y alquiler','Busca una vivienda, comprende las condiciones de alquiler y describe una mudanza.',"Chercher un logement y trouver une annonce permiten hablar de la búsqueda de vivienda. On signe un bail. Emménager indica entrar a vivir; déménager indica cambiar de vivienda. Les charges locatives peuvent être comprises dans le loyer ou indiquées séparément.",'No confundas emménager (entrar a vivir) con déménager (cambiar de vivienda); un loyer es el importe del alquiler y un bail es el contrato.',u16,[
{title:'Lección 1: Buscar vivienda',objective:'Describe qué tipo de vivienda buscas y cómo encuentras anuncios.',grammar:'Chercher + sustantivo expresa búsqueda; une annonce immobilière es un anuncio de vivienda.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Precio y contrato',objective:'Comprende el alquiler, los gastos y las condiciones de un contrato.',grammar:'Le loyer es el precio periódico; les charges locatives son gastos asociados al alquiler; un bail es el contrato.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Propietario e inquilino',objective:'Identifica a las personas que participan en un alquiler.',grammar:'Un propriétaire posee la vivienda; un locataire la ocupa mediante alquiler.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: La mudanza',objective:'Explica cuándo entras a vivir o cambias de vivienda.',grammar:'Emménager y déménager son verbos en -er, pero describen momentos distintos de una mudanza.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Estado y entrega de la vivienda',objective:'Habla del inventario, las reparaciones y la devolución de llaves.',grammar:'Faire un état des lieux registra el estado de la vivienda; rendre les clés marca la entrega.',fresh:[9,10,11],review:[5,8]}
]);
const u17=[
v('fr_a2_u17_v01','un compte bancaire','una cuenta bancaria','J’ouvre un compte bancaire dans cette agence.','Abro una cuenta bancaria en esta sucursal.'),
v('fr_a2_u17_v02','une carte bancaire','una tarjeta bancaria','Je paie avec ma carte bancaire.','Pago con mi tarjeta bancaria.'),
v('fr_a2_u17_v03','un distributeur automatique','un cajero automático','Le distributeur automatique est devant la banque.','El cajero automático está delante del banco.'),
v('fr_a2_u17_v04','retirer de l’argent','retirar dinero','Je dois retirer de l’argent avant le voyage.','Tengo que retirar dinero antes del viaje.'),
v('fr_a2_u17_v05','déposer de l’argent','depositar dinero','Elle va déposer de l’argent sur son compte.','Ella va a depositar dinero en su cuenta.'),
v('fr_a2_u17_v06','un virement','una transferencia bancaria','Je fais un virement chaque mois.','Hago una transferencia cada mes.'),
v('fr_a2_u17_v07','un paiement sans contact','un pago sin contacto','Le paiement sans contact est accepté ici.','Aquí se acepta el pago sin contacto.'),
v('fr_a2_u17_v08','une facture','una factura','Je dois payer cette facture aujourd’hui.','Tengo que pagar esta factura hoy.'),
v('fr_a2_u17_v09','payer en espèces','pagar en efectivo','Préférez-vous payer en espèces ?','¿Prefiere pagar en efectivo?'),
v('fr_a2_u17_v10','rendre la monnaie','dar el cambio','Le vendeur va rendre la monnaie.','El vendedor va a dar el cambio.'),
v('fr_a2_u17_v11','économiser','ahorrar','Nous essayons d’économiser chaque mois.','Intentamos ahorrar cada mes.'),
v('fr_a2_u17_v12','dépenser','gastar','Il ne veut pas dépenser tout son argent.','No quiere gastar todo su dinero.')
];
const unit17=makeUnit(17,'Dinero y servicios bancarios','Realiza operaciones bancarias sencillas, paga compras y habla de cómo administrar el dinero.',"Retirer de l’argent y déposer de l’argent describen operaciones opuestas. Faire un virement indica transferir dinero. Payer puede construirse con en espèces o avec une carte. Économiser y dépenser expresan acciones contrarias.",'No confundas retirer (sacar) con déposer (ingresar); rendre la monnaie significa devolver el cambio, no devolver un producto.',u17,[
{title:'Lección 1: Cuentas y tarjetas',objective:'Nombra los medios básicos para guardar y utilizar dinero.',grammar:'Un compte bancaire se abre en una entidad bancaria; une carte bancaire sirve para pagar.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Ingresar y retirar dinero',objective:'Explica cómo sacas o depositas dinero.',grammar:'Retirer y déposer expresan movimientos opuestos de dinero; de l’argent es una expresión partitiva.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Transferencias y pagos',objective:'Habla de transferencias y pagos sin contacto.',grammar:'Faire un virement describe una transferencia; un paiement sans contact nombra una modalidad de pago.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Facturas y efectivo',objective:'Comprende una factura y explica cómo prefieres pagar.',grammar:'Payer une facture es pagar una factura; payer en espèces significa pagar en efectivo.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Cambio y presupuesto',objective:'Habla del cambio y de hábitos para administrar el dinero.',grammar:'Rendre la monnaie devuelve el cambio; économiser y dépenser describen ahorrar y gastar.',fresh:[9,10,11],review:[5,8]}
]);
const u18=[
v('fr_a2_u18_v01','l’environnement','el medio ambiente','Nous devons protéger l’environnement.','Debemos proteger el medio ambiente.'),
v('fr_a2_u18_v02','la pollution','la contaminación','La pollution de l’air augmente en ville.','La contaminación del aire aumenta en la ciudad.'),
v('fr_a2_u18_v03','polluer','contaminar','Les voitures peuvent polluer l’air.','Los coches pueden contaminar el aire.'),
v('fr_a2_u18_v04','trier les déchets','separar los residuos','Nous trions les déchets à la maison.','Separamos los residuos en casa.'),
v('fr_a2_u18_v05','recycler','reciclar','Il faut recycler le papier et le verre.','Hay que reciclar el papel y el vidrio.'),
v('fr_a2_u18_v06','réutilisable','reutilizable','J’utilise une bouteille réutilisable.','Uso una botella reutilizable.'),
v('fr_a2_u18_v07','jetable','desechable','Évitons les produits jetables.','Evitemos los productos desechables.'),
v('fr_a2_u18_v08','économiser l’eau','ahorrar agua','On peut économiser l’eau en prenant une douche courte.','Se puede ahorrar agua tomando una ducha corta.'),
v('fr_a2_u18_v09','gaspiller','desperdiciar','Il ne faut pas gaspiller la nourriture.','No hay que desperdiciar la comida.'),
v('fr_a2_u18_v10','réduire les déchets','reducir los residuos','Cette famille essaie de réduire les déchets.','Esta familia intenta reducir los residuos.'),
v('fr_a2_u18_v11','protéger la nature','proteger la naturaleza','Nous voulons protéger la nature.','Queremos proteger la naturaleza.'),
v('fr_a2_u18_v12','les énergies renouvelables','las energías renovables','Les énergies renouvelables sont importantes.','Las energías renovables son importantes.')
];
const unit18=makeUnit(18,'Medio ambiente y consumo responsable','Describe problemas ambientales y propone hábitos sencillos para reducir el impacto cotidiano.',"Il faut + infinitif expresa una necesidad: il faut recycler. Pouvoir + infinitif expresa posibilidad. Les adjectifs réutilisable y jetable caracterizan objetos; réduire les déchets y économiser l’eau describen acciones responsables.",'Polluer es el verbo (contaminar) y la pollution es el sustantivo (contaminación); réutilisable y jetable expresan ideas opuestas.',u18,[
{title:'Lección 1: El medio ambiente',objective:'Nombra el medio ambiente y algunos problemas de contaminación.',grammar:'L’environnement es masculino; la pollution es femenino; polluer es el verbo correspondiente.',fresh:[0,1,2],review:[]},
{title:'Lección 2: Separar y reciclar',objective:'Explica cómo separas y reciclas residuos.',grammar:'Trier les déchets y recycler son acciones; il faut + infinitif expresa una recomendación general.',fresh:[3,4],review:[0,2]},
{title:'Lección 3: Objetos reutilizables',objective:'Distingue objetos reutilizables de productos desechables.',grammar:'Réutilisable y jetable son adjetivos que describen el uso de un objeto.',fresh:[5,6],review:[1,4]},
{title:'Lección 4: Ahorrar recursos',objective:'Propone maneras de ahorrar agua y evitar desperdicios.',grammar:'Économiser l’eau expresa ahorrar un recurso; gaspiller significa utilizar sin cuidado o desperdiciar.',fresh:[7,8],review:[3,6]},
{title:'Lección 5: Reducir y proteger',objective:'Explica acciones para reducir residuos y proteger la naturaleza.',grammar:'Réduire + sustantivo indica disminuir una cantidad; protéger + complemento expresa cuidado.',fresh:[9,10,11],review:[5,8]}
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

completeFrenchA2LessonExercises([unit16,unit17,unit18]);
root.GUARDI_CURRICULUM_BLOCKS.fr.A2['16-18']={units:[unit16,unit17,unit18]};
})(typeof window!=='undefined'?window:globalThis);
