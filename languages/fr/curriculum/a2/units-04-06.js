(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const tr=(w,prompt,answer)=>({vocabId:w.id,type:'translate_es_target',prompt,answer,answerLanguage:'fr',explanation:'Traduce al francés.'});
const mc=(w,d1,d2)=>({vocabId:w.id,type:'mc',prompt:'¿Qué significa «'+w.target+'»?',options:[w.esp,d1,d2],answer:0,explanation:'Práctica de vocabulario pendiente de revisión.'});
const fill=(w)=>({vocabId:w.id,type:'fill',prompt:'Completa con la expresión francesa para «'+w.esp+'»: ___',answer:w.target,acceptedAnswers:[w.target],answerLanguage:'fr',explanation:'Completa con la expresión francesa adecuada.'});
const order=(w)=>{const correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:w.id,type:'order',prompt:'Ordena: «'+w.ex+'»',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye la frase con los tokens disponibles.'};};
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});
const u4=[
v('fr_a2_u4_v01','un paquet de','un paquete de','J\'achète un paquet de riz.','Compro un paquete de arroz.'),
v('fr_a2_u4_v02','une boîte de','una lata / caja de','Elle ouvre une boîte de tomates.','Ella abre una lata de tomates.'),
v('fr_a2_u4_v03','une tranche de','una rebanada de','Je prends une tranche de jambon.','Tomo una rebanada de jamón.'),
v('fr_a2_u4_v04','une bouteille de','una botella de','Nous achetons une bouteille de jus.','Compramos una botella de zumo.'),
v('fr_a2_u4_v05','une douzaine de','una docena de','Il faut une douzaine d\'œufs.','Hace falta una docena de huevos.'),
v('fr_a2_u4_v06','un kilo de','un kilo de','Je voudrais un kilo de pommes.','Quisiera un kilo de manzanas.'),
v('fr_a2_u4_v07','la quantité','la cantidad','La quantité de sucre est indiquée.','La cantidad de azúcar está indicada.'),
v('fr_a2_u4_v08','le rayon','la sección / el pasillo','Le rayon des fruits est au fond.','La sección de frutas está al fondo.'),
v('fr_a2_u4_v09','les produits frais','los productos frescos','Les produits frais sont ici.','Los productos frescos están aquí.'),
v('fr_a2_u4_v10','choisir','elegir','Vous pouvez choisir un fromage.','Puede elegir un queso.'),
v('fr_a2_u4_v11','coûter','costar','Combien coûte ce paquet ?','¿Cuánto cuesta este paquete?'),
v('fr_a2_u4_v12','en promotion','en oferta','Le café est en promotion cette semaine.','El café está en oferta esta semana.')
];
const unit4={unitNumber:4,id:'fr_a2_u4',title:'Compras de alimentos y cantidades',desc:'Pide productos, compara cantidades y localiza artículos en una tienda.',grammar:'Los artículos partitivos du, de la, de l\' y des presentan cantidades no especificadas. Después de una cantidad o un envase se usa de: un kilo de pommes, une bouteille de jus. Combien coûte...? pregunta por el precio.',trap:'Después de un envase o cantidad se usa de, no el artículo partitivo: une boîte de tomates, un kilo de pommes.',vocab:u4,lessons:[lesson('Lección 1: Envases y paquetes','Pide productos en envases habituales.','Un paquet de y une boîte de se construyen con de.',[u4[0].id,u4[1].id,u4[2].id],[],[tr(u4[0],'Traduce «un paquete de».',u4[0].target),mc(u4[1],u4[2].esp,u4[3].esp),fill(u4[2])]),lesson('Lección 2: Porciones y cantidades','Expresa cantidades concretas de alimentos.','Une tranche de y une douzaine de van seguidas de de; ante vocal aparece d\'.',[u4[3].id,u4[4].id],[u4[0].id,u4[2].id],[tr(u4[0],'Repasa «un paquete de».',u4[0].target),tr(u4[2],'Repasa «una rebanada de».',u4[2].target),tr(u4[3],'Traduce «una botella de».',u4[3].target),mc(u4[4],u4[5].esp,u4[6].esp)]),lesson('Lección 3: Comprar por peso','Pide una cantidad en una tienda.','Un kilo de introduce el producto; je voudrais suaviza la petición.',[u4[5].id,u4[6].id,u4[7].id],[u4[3].id,u4[4].id],[tr(u4[3],'Repasa «una botella de».',u4[3].target),tr(u4[4],'Repasa «una docena de».',u4[4].target),tr(u4[5],'Traduce «un kilo de».',u4[5].target),mc(u4[6],u4[7].esp,u4[8].esp),fill(u4[7])]),lesson('Lección 4: Secciones y productos','Localiza productos y secciones de una tienda.','Le rayon indica la sección; les produits frais es una expresión plural.',[u4[8].id,u4[9].id],[u4[5].id,u4[7].id],[tr(u4[5],'Repasa «un kilo de».',u4[5].target),tr(u4[7],'Repasa «la sección / el pasillo».',u4[7].target),tr(u4[8],'Traduce «los productos frescos».',u4[8].target),mc(u4[9],u4[10].esp,u4[11].esp)]),lesson('Lección 5: Elegir y comparar precios','Pregunta por precios y reconoce ofertas.','Combien coûte...? pregunta por el precio; en promotion indica una oferta.',[u4[10].id,u4[11].id],[u4[8].id,u4[9].id],[tr(u4[8],'Repasa «los productos frescos».',u4[8].target),tr(u4[9],'Repasa «elegir».',u4[9].target),tr(u4[10],'Traduce «costar».',u4[10].target),mc(u4[11],u4[0].esp,u4[1].esp)])],exercises:[tr(u4[0],'Traduce «un paquete de».',u4[0].target),tr(u4[1],'Traduce «una lata / caja de».',u4[1].target),tr(u4[2],'Traduce «una rebanada de».',u4[2].target),tr(u4[3],'Traduce «una botella de».',u4[3].target),mc(u4[4],u4[5].esp,u4[6].esp),mc(u4[5],u4[6].esp,u4[7].esp),mc(u4[6],u4[7].esp,u4[8].esp),fill(u4[4]),fill(u4[7]),fill(u4[8]),fill(u4[11]),order(u4[0]),order(u4[3]),order(u4[6]),order(u4[9])]};
const u5=[
v('fr_a2_u5_v01','à pois','de lunares','Elle porte une jupe à pois.','Ella lleva una falda de lunares.'),
v('fr_a2_u5_v02','à rayures','de rayas','Je préfère les chemises à rayures.','Prefiero las camisas de rayas.'),
v('fr_a2_u5_v03','à carreaux','de cuadros','Il choisit une veste à carreaux.','Él elige una chaqueta de cuadros.'),
v('fr_a2_u5_v04','à manches longues','de manga larga','Je cherche un pull à manches longues.','Busco un suéter de manga larga.'),
v('fr_a2_u5_v05','à manches courtes','de manga corta','Elle porte un tee-shirt à manches courtes.','Ella lleva una camiseta de manga corta.'),
v('fr_a2_u5_v06','en laine','de lana','Ce bonnet est en laine.','Este gorro es de lana.'),
v('fr_a2_u5_v07','en cuir','de cuero','Il achète une ceinture en cuir.','Él compra un cinturón de cuero.'),
v('fr_a2_u5_v08','la cabine d\'essayage','el probador','La cabine d\'essayage est libre.','El probador está libre.'),
v('fr_a2_u5_v09','la fermeture éclair','la cremallera','La fermeture éclair est cassée.','La cremallera está rota.'),
v('fr_a2_u5_v10','le tissu','la tela / el tejido','Ce tissu est doux.','Esta tela es suave.'),
v('fr_a2_u5_v11','un modèle','un modelo','Ce modèle existe en bleu.','Este modelo existe en azul.'),
v('fr_a2_u5_v12','convenir','quedar bien / convenir','Cette veste peut vous convenir.','Esta chaqueta puede quedarle bien.')
];
const unit5={unitNumber:5,id:'fr_a2_u5',title:'Ropa, estilos y comparaciones',desc:'Describe estampados, materiales y prendas que te quedan bien.',grammar:'Los estampados se describen con à pois, à rayures y à carreaux. Los materiales suelen introducirse con en: en laine, en cuir. Para comparar se usan plus...que, moins...que y aussi...que; ce/cet/cette/ces concuerdan con el sustantivo.',trap:'Distingue el estampado (à rayures) del material (en laine); el adjetivo demostrativo concuerda con el sustantivo.',vocab:u5,lessons:[lesson('Lección 1: Estampados y diseños','Describe prendas según sus estampados.','À pois, à rayures y à carreaux describen patrones.',[u5[0].id,u5[1].id,u5[2].id],[],[tr(u5[0],'Traduce «de lunares».',u5[0].target),mc(u5[1],u5[2].esp,u5[3].esp),fill(u5[2])]),lesson('Lección 2: Mangas y prendas','Especifica el tipo de manga que buscas.','À manches longues y à manches courtes funcionan como complementos del nombre.',[u5[3].id,u5[4].id],[u5[0].id,u5[2].id],[tr(u5[0],'Repasa «de lunares».',u5[0].target),tr(u5[2],'Repasa «de cuadros».',u5[2].target),tr(u5[3],'Traduce «de manga larga».',u5[3].target),mc(u5[4],u5[5].esp,u5[6].esp)]),lesson('Lección 3: Materiales y tejidos','Identifica de qué material está hecha una prenda.','En + material expresa composición: en laine, en cuir.',[u5[5].id,u5[6].id,u5[7].id],[u5[3].id,u5[4].id],[tr(u5[3],'Repasa «de manga larga».',u5[3].target),tr(u5[4],'Repasa «de manga corta».',u5[4].target),tr(u5[5],'Traduce «de lana».',u5[5].target),mc(u5[6],u5[7].esp,u5[8].esp),fill(u5[7])]),lesson('Lección 4: Probarse ropa y detalles','Pregunta por el probador y describe cierres y tejidos.','La cabine d\'essayage y la fermeture éclair son grupos nominales femeninos.',[u5[8].id,u5[9].id],[u5[5].id,u5[7].id],[tr(u5[5],'Repasa «de lana».',u5[5].target),tr(u5[7],'Repasa «el probador».',u5[7].target),tr(u5[8],'Traduce «la cremallera».',u5[8].target),mc(u5[9],u5[10].esp,u5[11].esp)]),lesson('Lección 5: Comparar modelos y preferencias','Compara prendas y expresa si una te queda bien.','Plus...que, moins...que y aussi...que comparan; convenir se usa con la persona a quien algo le queda bien.',[u5[10].id,u5[11].id],[u5[8].id,u5[9].id],[tr(u5[8],'Repasa «la cremallera».',u5[8].target),tr(u5[9],'Repasa «la tela / el tejido».',u5[9].target),tr(u5[10],'Traduce «un modelo».',u5[10].target),mc(u5[11],u5[0].esp,u5[1].esp)])],exercises:[tr(u5[0],'Traduce «de lunares».',u5[0].target),tr(u5[1],'Traduce «de rayas».',u5[1].target),tr(u5[2],'Traduce «de cuadros».',u5[2].target),tr(u5[3],'Traduce «de manga larga».',u5[3].target),mc(u5[4],u5[5].esp,u5[6].esp),mc(u5[5],u5[6].esp,u5[7].esp),mc(u5[6],u5[7].esp,u5[8].esp),fill(u5[3]),fill(u5[4]),fill(u5[8]),fill(u5[10]),order(u5[0]),order(u5[3]),order(u5[6]),order(u5[9])]};
const u6=[
v('fr_a2_u6_v01','avoir mal à la gorge','tener dolor de garganta','J\'ai mal à la gorge depuis hier.','Tengo dolor de garganta desde ayer.'),
v('fr_a2_u6_v02','avoir mal au ventre','tener dolor de estómago','Elle a mal au ventre après le repas.','A ella le duele el estómago después de comer.'),
v('fr_a2_u6_v03','avoir mal au dos','tener dolor de espalda','Il a mal au dos ce matin.','A él le duele la espalda esta mañana.'),
v('fr_a2_u6_v04','éternuer','estornudar','Je n\'arrête pas d\'éternuer.','No paro de estornudar.'),
v('fr_a2_u6_v05','le rhume','el resfriado','J\'ai un rhume depuis deux jours.','Tengo un resfriado desde hace dos días.'),
v('fr_a2_u6_v06','un symptôme','un síntoma','La toux est un symptôme du rhume.','La tos es un síntoma del resfriado.'),
v('fr_a2_u6_v07','se sentir épuisé','sentirse agotado','Après le voyage, je me sens épuisé.','Después del viaje me siento agotado.'),
v('fr_a2_u6_v08','se reposer','descansar','Tu dois te reposer aujourd\'hui.','Debes descansar hoy.'),
v('fr_a2_u6_v09','prendre sa température','tomarse la temperatura','Elle va prendre sa température.','Ella va a tomarse la temperatura.'),
v('fr_a2_u6_v10','respirer profondément','respirar profundamente','Respirez profondément, s\'il vous plaît.','Respire profundamente, por favor.'),
v('fr_a2_u6_v11','avoir des vertiges','tener mareos','J\'ai des vertiges quand je me lève.','Me mareo cuando me levanto.'),
v('fr_a2_u6_v12','une consultation','una consulta','La consultation dure quinze minutes.','La consulta dura quince minutos.')
];
const unit6={unitNumber:6,id:'fr_a2_u6',title:'Síntomas y necesidades en una consulta',desc:'Describe molestias y comprende indicaciones sencillas durante una consulta.',grammar:'Avoir mal à + parte del cuerpo expresa dolor: j\'ai mal à la gorge, elle a mal au ventre. La contracción à + le produce au. Se sentir se conjuga como verbo pronominal y el adjetivo concuerda con la persona. Devoir + infinitivo expresa obligación o recomendación general.',trap:'Usa à la, au o aux según el género y número del sustantivo; se sentir exige pronombre reflexivo.',vocab:u6,lessons:[lesson('Lección 1: Describir molestias','Expresa dónde sientes dolor.','Avoir mal à se combina con à la, au o aux según el sustantivo.',[u6[0].id,u6[1].id,u6[2].id],[],[tr(u6[0],'Traduce «tener dolor de garganta».',u6[0].target),mc(u6[1],u6[2].esp,u6[3].esp),fill(u6[2])]),lesson('Lección 2: Síntomas frecuentes','Nombra síntomas sencillos y un resfriado.','Un symptôme es masculino; le rhume también es masculino.',[u6[3].id,u6[4].id],[u6[0].id,u6[2].id],[tr(u6[0],'Repasa «tener dolor de garganta».',u6[0].target),tr(u6[2],'Repasa «tener dolor de espalda».',u6[2].target),tr(u6[3],'Traduce «estornudar».',u6[3].target),mc(u6[4],u6[5].esp,u6[6].esp)]),lesson('Lección 3: Cómo te sientes','Describe tu estado después de una actividad.','Se sentir es pronominal; épuisé concuerda con quien habla.',[u6[5].id,u6[6].id,u6[7].id],[u6[3].id,u6[4].id],[tr(u6[3],'Repasa «estornudar».',u6[3].target),tr(u6[4],'Repasa «el resfriado».',u6[4].target),tr(u6[5],'Traduce «un síntoma».',u6[5].target),mc(u6[6],u6[7].esp,u6[8].esp),fill(u6[7])]),lesson('Lección 4: Indicaciones y cuidados','Comprende instrucciones sencillas durante una consulta.','Devoir + infinitivo expresa obligación; se reposer y prendre sa température son expresiones verbales.',[u6[8].id,u6[9].id],[u6[5].id,u6[7].id],[tr(u6[5],'Repasa «un síntoma».',u6[5].target),tr(u6[7],'Repasa «descansar».',u6[7].target),tr(u6[8],'Traduce «tomarse la temperatura».',u6[8].target),mc(u6[9],u6[10].esp,u6[11].esp)]),lesson('Lección 5: La consulta','Describe acciones sencillas en una consulta.','Respirer profondément es una instrucción; une consultation es femenino.',[u6[10].id,u6[11].id],[u6[8].id,u6[9].id],[tr(u6[8],'Repasa «tomarse la temperatura».',u6[8].target),tr(u6[9],'Repasa «respirar profundamente».',u6[9].target),tr(u6[10],'Traduce «tener mareos».',u6[10].target),mc(u6[11],u6[0].esp,u6[1].esp)])],exercises:[tr(u6[0],'Traduce «tener dolor de garganta».',u6[0].target),tr(u6[1],'Traduce «tener dolor de estómago».',u6[1].target),tr(u6[2],'Traduce «tener dolor de espalda».',u6[2].target),tr(u6[3],'Traduce «estornudar».',u6[3].target),mc(u6[4],u6[5].esp,u6[6].esp),mc(u6[5],u6[6].esp,u6[7].esp),mc(u6[6],u6[7].esp,u6[8].esp),fill(u6[0]),fill(u6[1]),fill(u6[8]),fill(u6[10]),order(u6[0]),order(u6[3]),order(u6[6]),order(u6[9])]};
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};root.GUARDI_CURRICULUM_BLOCKS.fr=root.GUARDI_CURRICULUM_BLOCKS.fr||{};root.GUARDI_CURRICULUM_BLOCKS.fr.A2=root.GUARDI_CURRICULUM_BLOCKS.fr.A2||{};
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

completeFrenchA2LessonExercises([unit4,unit5,unit6]);
root.GUARDI_CURRICULUM_BLOCKS.fr.A2['04-06']={units:[unit4,unit5,unit6]};
})(typeof window!=='undefined'?window:globalThis);
