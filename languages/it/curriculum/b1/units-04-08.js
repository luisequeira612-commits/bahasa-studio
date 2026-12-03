(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});
const makeUnit=(number,title,desc,grammar,trap,items,lessonDefs,writes)=>{
 const vocab=items.map((x,i)=>v('it_b1_u'+number+'_v'+String(i+1).padStart(2,'0'),...x));
 const tr=(w,prompt)=>({vocabId:w.id,type:'translate_es_target',prompt,answer:w.target,answerLanguage:'it',explanation:'Traduce al italiano y conserva el sentido del contexto.'});
 const mc=(i,a,b)=>({vocabId:vocab[i].id,type:'mc',prompt:'¿Qué significa «'+vocab[i].target+'»?',options:[vocab[i].esp,a,b],answer:0,explanation:'Relaciona la expresión con su significado contextual.'});
 const order=i=>{const w=vocab[i],correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:w.id,type:'order',prompt:'Ordena las palabras para expresar «'+w.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Construye la frase con los tokens disponibles.'};};
 const write=(i,prompt,hint,modelAnswer)=>({vocabId:vocab[i].id,type:'write',prompt,hint,modelAnswer,explanation:'Producción guiada; el modelo es una respuesta posible, no la única.'});
 const lessons=lessonDefs.map(d=>lesson(d.title,d.objective,d.grammar,d.fresh.map(i=>vocab[i].id),d.review.map(i=>vocab[i].id),[
  ...d.fresh.map(i=>tr(vocab[i],'Practica «'+vocab[i].esp+'» en una frase.')),
  ...d.review.map(i=>tr(vocab[i],'Recupera «'+vocab[i].esp+'» sin mirar.')),
  {vocabId:vocab[d.fresh[0]].id,type:'mc',prompt:'Elige el sentido adecuado de «'+vocab[d.fresh[0]].target+'» en contexto.',options:[vocab[d.fresh[0]].esp,vocab[(d.fresh[0]+1)%12].esp,vocab[(d.fresh[0]+2)%12].esp],answer:0,explanation:'Comprueba el significado de la expresión en contexto.'}
 ]));
 const exercises=[
  ...[0,1,2,3].map(i=>tr(vocab[i],'Traduce «'+vocab[i].esp+'».')),
  mc(4,vocab[5].esp,vocab[6].esp),mc(5,vocab[6].esp,vocab[7].esp),mc(6,vocab[7].esp,vocab[8].esp),mc(7,vocab[8].esp,vocab[9].esp),
  ...[0,3,6,9].map(order),
  ...writes.map(([i,p,h,a])=>write(i,p,h,a))
 ];
 return {unitNumber:number,id:'it_b1_u'+number,title,desc,grammar,trap,vocab,lessons,exercises};
};
const u4=makeUnit(4,'Decisiones y resultados','Explica decisiones tomadas ante una situación concreta, los obstáculos encontrados y los resultados obtenidos.','Perché y siccome introducen causas; quindi y perciò presentan consecuencias. La causa debe distinguirse del resultado.','No uses quindi para introducir una causa: presenta lo que ocurre como resultado de la información anterior.',[
['una scelta ponderata','una elección meditada','Prima di cambiare lavoro, ho fatto una scelta ponderata.','Antes de cambiar de trabajo, hice una elección meditada.'],
['tenere conto di','tener en cuenta','Nella decisione abbiamo tenuto conto dei costi e dei tempi.','En la decisión tuvimos en cuenta los costos y los plazos.'],
['una conseguenza concreta','una consecuencia concreta','Ogni scelta può avere una conseguenza concreta.','Cada decisión puede tener una consecuencia concreta.'],
['un margine di errore','un margen de error','Il piano prevede un piccolo margine di errore.','El plan prevé un pequeño margen de error.'],
['scartare una proposta','descartar una propuesta','Abbiamo deciso di scartare una proposta troppo costosa.','Decidimos descartar una propuesta demasiado costosa.'],
['puntare su','apostar por','Il gruppo ha scelto di puntare su una soluzione semplice.','El grupo decidió apostar por una solución sencilla.'],
['a causa di','a causa de','A causa del traffico, siamo arrivati in ritardo.','A causa del tráfico, llegamos tarde.'],
['per questo motivo','por este motivo','Il documento era incompleto; per questo motivo abbiamo aspettato.','El documento estaba incompleto; por este motivo esperamos.'],
['determinare un esito','determinar un resultado','La scelta ha determinato un esito positivo.','La elección produjo un resultado positivo.'],
['ottenere un risultato','obtener un resultado','Con una buona organizzazione possiamo ottenere un risultato migliore.','Con una buena organización podemos obtener un resultado mejor.'],
['a lungo termine','a largo plazo','A lungo termine, la scelta si è rivelata vantaggiosa.','A largo plazo, la elección resultó ventajosa.'],
['fare una valutazione','hacer una evaluación','Prima di procedere, dobbiamo fare una valutazione completa.','Antes de proceder, debemos hacer una evaluación completa.']
],[
{title:'Lección 1: Elegir con criterio',objective:'Explica una elección y los factores que se tuvieron en cuenta.',grammar:'Una scelta ponderata expresa una decisión reflexionada; tenere conto di introduce los factores considerados.',fresh:[0,1],review:[]},
{title:'Lección 2: Valorar las consecuencias',objective:'Identifica posibles consecuencias y límites de una decisión.',grammar:'Una conseguenza concreta nombra un efecto; un margine di errore expresa el límite de imprecisión aceptado.',fresh:[2,3],review:[0]},
{title:'Lección 3: Descartar o apoyar una opción',objective:'Justifica por qué se abandona una opción y se elige otra.',grammar:'Scartare una proposta expresa descartar una alternativa; puntare su indica la opción en la que se deposita confianza.',fresh:[4,5],review:[1,2]},
{title:'Lección 4: Explicar causas',objective:'Relaciona las causas de un problema con la decisión tomada.',grammar:'A causa di introduce el motivo; per questo motivo conecta ese motivo con una respuesta.',fresh:[6,7],review:[3,4]},
{title:'Lección 5: Evaluar resultados',objective:'Describe el resultado inmediato y su posible efecto a largo plazo.',grammar:'Determinare un esito expresa el resultado producido por una decisión; a lungo termine sitúa la evaluación en un horizonte amplio.',fresh:[8,9,10,11],review:[5,6,7]}
],[
[1,'Explica qué factores tuviste en cuenta antes de decidir.','Incluye una elección meditada y dos factores.','Prima di scegliere abbiamo tenuto conto dei costi e dei tempi e abbiamo fatto una scelta ponderata.'],
[4,'Describe una opción a la que decidiste renunciar.','Usa scartare una proposta y explica el motivo.','Abbiamo deciso di scartare quella proposta perché richiedeva troppo tempo e risorse.'],
[7,'Explica una causa y la decisión que provocó.','Usa a causa di y per questo motivo.','A causa di un problema tecnico, per questo motivo abbiamo deciso di rimandare la presentazione.'],
[10,'Valora una decisión a largo plazo.','Incluye resultado y evaluación.','A lungo termine la scelta si è rivelata utile e abbiamo ottenuto un risultato migliore.']
]);
const u5=makeUnit(5,'Sentimientos e impresiones','Relata reacciones ante experiencias, expresa impresiones matizadas y explica por qué un hecho tuvo importancia.','Mi è sembrato/a che y ho avuto l’impressione che introducen percepciones; essere colpito da expresa una reacción intensa.','Distingue lo que ocurrió de la impresión personal: mi è sembrato no presenta un hecho objetivo por sí solo.',[
['lasciare il segno','dejar huella','Quell’incontro mi ha lasciato il segno.','Aquel encuentro me dejó huella.'],
['provare gratitudine','sentir gratitud','Ho provato gratitudine per l’aiuto ricevuto.','Sentí gratitud por la ayuda recibida.'],
['essere colpito da','quedarse impresionado por','Sono rimasto colpito dalla gentilezza del personale.','Me impresionó la amabilidad del personal.'],
['una sensazione contrastante','una sensación contradictoria','Alla fine ho avuto una sensazione contrastante.','Al final tuve una sensación contradictoria.'],
['avere l’impressione che','tener la impresión de que','Ho l’impressione che la situazione stia migliorando.','Tengo la impresión de que la situación está mejorando.'],
['sentirsi a proprio agio','sentirse a gusto','Nel nuovo gruppo mi sono sentito a mio agio.','En el nuevo grupo me sentí a gusto.'],
['suscitare interesse','despertar interés','La proposta ha suscitato interesse tra i partecipanti.','La propuesta despertó interés entre los participantes.'],
['rimanere deluso da','quedarse decepcionado con','Sono rimasto deluso dal risultato finale.','Me quedé decepcionado con el resultado final.'],
['avere un’impressione positiva','tener una impresión positiva','Ho avuto un’impressione positiva del progetto.','Tuve una impresión positiva del proyecto.'],
['un’esperienza coinvolgente','una experiencia envolvente','È stata un’esperienza coinvolgente per tutto il gruppo.','Fue una experiencia envolvente para todo el grupo.'],
['apprezzare un gesto','valorar un gesto','Ho apprezzato il gesto e la disponibilità dimostrata.','Valoré el gesto y la disponibilidad demostrada.'],
['trasmettere fiducia','transmitir confianza','Il modo di parlare trasmetteva fiducia.','La manera de hablar transmitía confianza.']
],[
{title:'Lección 1: Experiencias que dejan huella',objective:'Explica por qué una experiencia permaneció en la memoria.',grammar:'Lasciare il segno presenta un efecto duradero; provare gratitudine nombra una reacción emocional.',fresh:[0,1],review:[]},
{title:'Lección 2: Reacciones e impresiones',objective:'Describe una reacción intensa y una sensación ambivalente.',grammar:'Essere colpito da expresa impacto; una sensazione contrastante reúne reacciones diferentes.',fresh:[2,3],review:[0]},
{title:'Lección 3: Interpretar una situación',objective:'Expresa una impresión personal y describe cómo te sentiste.',grammar:'Avere l’impressione che introduce una percepción; sentirse a proprio agio describe comodidad en un entorno.',fresh:[4,5],review:[1,2]},
{title:'Lección 4: Interés y decepción',objective:'Valora el efecto de una propuesta y expresa una decepción.',grammar:'Suscitare interesse presenta la reacción de otras personas; rimanere deluso da expresa una valoración negativa.',fresh:[6,7],review:[3,4]},
{title:'Lección 5: Una valoración equilibrada',objective:'Construye una valoración personal con razones y ejemplos.',grammar:'Impressione positiva, esperienza coinvolgente y apprezzare un gesto permiten matizar una valoración; trasmettere fiducia describe el efecto de una actitud.',fresh:[8,9,10,11],review:[5,6,7]}
],[
[1,'Cuenta cómo reaccionaste cuando alguien te ayudó.','Incluye gratitud y el gesto que valoraste.','Ho provato gratitudine per l’aiuto ricevuto e ho apprezzato il gesto sincero.'],
[3,'Describe una experiencia que te produjo sentimientos distintos.','Usa sensazione contrastante y explica las dos reacciones.','Alla fine ho avuto una sensazione contrastante perché ero soddisfatto del risultato ma stanco del percorso.'],
[5,'Explica cuándo te sentiste a gusto en un grupo.','Incluye el contexto y una razón.','Nel nuovo gruppo mi sono sentito a mio agio perché tutti ascoltavano con attenzione.'],
[9,'Valora una experiencia y explica qué te transmitió.','Usa esperienza coinvolgente y trasmettere fiducia.','È stata un’esperienza coinvolgente e il comportamento del gruppo mi ha trasmesso fiducia.']
]);
const u6=makeUnit(6,'Descripciones detalladas','Describe personas, lugares y situaciones con precisión, añadiendo matices y detalles relevantes.','Los adjetivos pueden preceder o seguir al sustantivo según el uso y el matiz; molto, piuttosto y particolarmente modifican la intensidad.','No cambies la posición del adjetivo de forma mecánica: algunas posiciones alteran el matiz o el significado.',[
['un tratto distintivo','un rasgo distintivo','La pazienza è un tratto distintivo del suo carattere.','La paciencia es un rasgo distintivo de su carácter.'],
['un ambiente raccolto','un ambiente íntimo y tranquilo','La biblioteca offre un ambiente raccolto e silenzioso.','La biblioteca ofrece un ambiente íntimo y silencioso.'],
['una struttura articolata','una estructura compleja','Il progetto ha una struttura articolata ma chiara.','El proyecto tiene una estructura compleja pero clara.'],
['un dettaglio rilevante','un detalle relevante','Nel rapporto manca un dettaglio rilevante.','En el informe falta un detalle relevante.'],
['particolarmente curato','especialmente cuidado','Il giardino è particolarmente curato in ogni stagione.','El jardín está especialmente cuidado en cada estación.'],
['piuttosto insolito','bastante inusual','Abbiamo scelto un percorso piuttosto insolito.','Elegimos un recorrido bastante inusual.'],
['di notevole interesse','de notable interés','La mostra presenta documenti di notevole interesse.','La exposición presenta documentos de notable interés.'],
['ben organizzato','bien organizado','L’incontro è stato ben organizzato fin dall’inizio.','El encuentro estuvo bien organizado desde el principio.'],
['un’atmosfera vivace','un ambiente animado','Nel quartiere si respira un’atmosfera vivace.','En el barrio se respira un ambiente animado.'],
['un aspetto significativo','un aspecto significativo','Un aspetto significativo riguarda la partecipazione.','Un aspecto significativo se refiere a la participación.'],
['a prima vista','a primera vista','A prima vista, il problema sembra semplice.','A primera vista, el problema parece sencillo.'],
['nel complesso','en conjunto','Nel complesso, la descrizione è chiara e completa.','En conjunto, la descripción es clara y completa.']
],[
{title:'Lección 1: Rasgos y características',objective:'Selecciona detalles que distinguen a una persona o situación.',grammar:'Un tratto distintivo destaca una característica que permite reconocer algo o a alguien.',fresh:[0,1],review:[]},
{title:'Lección 2: Estructura y precisión',objective:'Describe la organización de un objeto, proyecto o espacio.',grammar:'Struttura articolata y dettaglio rilevante permiten distinguir la organización general de una información concreta.',fresh:[2,3],review:[0]},
{title:'Lección 3: Intensidad y matices',objective:'Ajusta la intensidad de una descripción con modificadores.',grammar:'Particolarmente y piuttosto modifican el grado; di notevole interesse expresa una valoración formal.',fresh:[4,5],review:[1,2]},
{title:'Lección 4: Organización y ambiente',objective:'Describe cómo está organizado un evento y qué ambiente presenta.',grammar:'Ben organizzato describe una disposición eficaz; atmosfera vivace caracteriza el ambiente.',fresh:[6,7,8],review:[3,4]},
{title:'Lección 5: Síntesis descriptiva',objective:'Resume los rasgos principales y añade una valoración global.',grammar:'Aspetto significativo destaca un elemento; a prima vista introduce una impresión inicial y nel complesso una valoración de conjunto.',fresh:[9,10,11],review:[5,6,7]}
],[
[1,'Describe un lugar y el ambiente que ofrece.','Incluye dos características del entorno.','La biblioteca offre un ambiente raccolto e silenzioso, ideale per leggere e studiare.'],
[3,'Explica qué detalle consideras importante en un informe.','Usa dettaglio rilevante y explica su función.','Nel rapporto manca un dettaglio rilevante che aiuterebbe a comprendere meglio il progetto.'],
[5,'Describe una elección poco habitual y justifícala.','Usa piuttosto insolito.','Abbiamo scelto un percorso piuttosto insolito perché permetteva di osservare il paesaggio da un’altra prospettiva.'],
[11,'Haz una valoración global de una actividad.','Incluye impresión inicial y evaluación final.','A prima vista l’attività sembrava complessa, ma nel complesso è stata chiara e ben organizzata.']
]);
const u7=makeUnit(7,'Comparar opciones','Compara alternativas con criterios claros y explica semejanzas y diferencias entre personas, objetos y experiencias.','Più/meno... di compara cantidades o cualidades; più/meno... che compara elementos de distinta naturaleza o acciones; tanto... quanto expresa igualdad.','Usa di ante un término de comparación nominal frecuente y che al comparar dos adjetivos, acciones o elementos no paralelos.',[
['un criterio di scelta','un criterio de elección','Il prezzo non è l’unico criterio di scelta.','El precio no es el único criterio de elección.'],
['avere un vantaggio rispetto a','tener una ventaja con respecto a','Questa soluzione ha un vantaggio rispetto all’altra.','Esta solución tiene una ventaja con respecto a la otra.'],
['essere meno adatto a','ser menos adecuado para','Questo metodo è meno adatto a un gruppo numeroso.','Este método es menos adecuado para un grupo numeroso.'],
['essere più conveniente di','ser más conveniente que','Il treno è più conveniente dell’automobile in questo caso.','El tren es más conveniente que el automóvil en este caso.'],
['tanto... quanto','tanto... como','Il secondo percorso è tanto breve quanto il primo.','El segundo recorrido es tan corto como el primero.'],
['a differenza di','a diferencia de','A differenza del primo piano, il secondo include una pausa.','A diferencia del primer plan, el segundo incluye una pausa.'],
['da un lato... dall’altro','por un lado... por otro','Da un lato è economico, dall’altro richiede più tempo.','Por un lado es económico, por otro requiere más tiempo.'],
['rispetto a','en comparación con / respecto a','Rispetto all’anno scorso, il servizio è migliorato.','En comparación con el año pasado, el servicio ha mejorado.'],
['un punto a favore','un punto a favor','La flessibilità è un punto a favore di questa proposta.','La flexibilidad es un punto a favor de esta propuesta.'],
['un limite da considerare','un límite que considerar','Il costo resta un limite da considerare.','El costo sigue siendo un límite que considerar.'],
['in misura maggiore','en mayor medida','La seconda opzione riduce in misura maggiore i tempi.','La segunda opción reduce en mayor medida los tiempos.'],
['in modo equivalente','de manera equivalente','Le due alternative rispondono in modo equivalente alla richiesta.','Las dos alternativas responden de manera equivalente a la solicitud.']
],[
{title:'Lección 1: Criterios para comparar',objective:'Define criterios antes de comparar dos alternativas.',grammar:'Un criterio di scelta indica la base de comparación; avere un vantaggio rispetto a presenta una diferencia favorable.',fresh:[0,1],review:[]},
{title:'Lección 2: Más o menos adecuado',objective:'Compara la adecuación y la conveniencia de dos opciones.',grammar:'Meno adatto a y più conveniente di expresan grados relativos con términos de comparación.',fresh:[2,3],review:[0]},
{title:'Lección 3: Expresar igualdad y diferencia',objective:'Expresa semejanzas y diferencias entre dos alternativas.',grammar:'Tanto... quanto expresa igualdad; a differenza di introduce un contraste.',fresh:[4,5],review:[1,2]},
{title:'Lección 4: Presentar dos perspectivas',objective:'Expone ventajas y desventajas sin reducir la comparación a una sola razón.',grammar:'Da un lato... dall’altro organiza perspectivas; rispetto a fija el término de comparación.',fresh:[6,7],review:[3,4]},
{title:'Lección 5: Concluir una comparación',objective:'Resume puntos favorables, límites y diferencias de grado.',grammar:'Punto a favore y limite da considerare equilibran la valoración; in misura maggiore e in modo equivalente precisan el grado.',fresh:[8,9,10,11],review:[5,6,7]}
],[
[1,'Compara dos opciones usando un criterio de elección.','Explica una ventaja y una limitación.','Il prezzo è un criterio di scelta, ma questa soluzione ha un vantaggio rispetto all’altra perché è più flessibile.'],
[3,'Explica qué opción resulta más conveniente y por qué.','Usa più conveniente di y un motivo concreto.','Il treno è più conveniente dell’automobile perché permette di evitare il traffico e ridurre le spese.'],
[5,'Compara dos planes destacando una diferencia.','Usa a differenza di y da un lato... dall’altro.','A differenza del primo piano, il secondo è più breve; da un lato costa meno, dall’altro offre meno servizi.'],
[10,'Resume una comparación con una conclusión equilibrada.','Incluye un punto a favor y un límite.','La flessibilità è un punto a favore della prima opzione, ma il costo resta un limite da considerare.']
]);
const u8=makeUnit(8,'Elegir y valorar','Valora alternativas, expresa preferencias con matices y justifica una elección mediante criterios personales y prácticos.','Il più... di expresa superlativo relativo; molto, davvero y estremamente refuerzan cualidades. Preferire A a B y trovare qualcosa utile/efficace expresan valoración.','No confundas el comparativo con el superlativo relativo: il più adatto identifica el grado máximo dentro de un conjunto.',[
['la soluzione più adatta','la solución más adecuada','Questa è la soluzione più adatta alle nostre esigenze.','Esta es la solución más adecuada para nuestras necesidades.'],
['il meno impegnativo','el menos exigente','Abbiamo scelto il percorso meno impegnativo.','Elegimos el recorrido menos exigente.'],
['preferire qualcosa a qualcos’altro','preferir algo a otra cosa','Preferisco una spiegazione chiara a una lunga lista di regole.','Prefiero una explicación clara a una larga lista de reglas.'],
['valutare attentamente','evaluar detenidamente','È importante valutare attentamente ogni proposta.','Es importante evaluar detenidamente cada propuesta.'],
['un rapporto qualità-prezzo','una relación calidad-precio','Il prodotto offre un buon rapporto qualità-prezzo.','El producto ofrece una buena relación calidad-precio.'],
['essere particolarmente efficace','ser especialmente eficaz','Questo esercizio è particolarmente efficace per ripassare.','Este ejercicio es especialmente eficaz para repasar.'],
['una priorità assoluta','una prioridad absoluta','La sicurezza è una priorità assoluta.','La seguridad es una prioridad absoluta.'],
['un compromesso accettabile','un compromiso aceptable','Abbiamo trovato un compromesso accettabile per tutti.','Encontramos un compromiso aceptable para todos.'],
['il più possibile','lo máximo posible','Cerchiamo di ridurre gli sprechi il più possibile.','Intentamos reducir los desperdicios lo máximo posible.'],
['senza dubbio','sin duda','Senza dubbio, questa è la scelta più pratica.','Sin duda, esta es la elección más práctica.'],
['essere disposto a','estar dispuesto a','Sono disposto a modificare il piano se necessario.','Estoy dispuesto a modificar el plan si es necesario.'],
['alla fine dei conti','al fin y al cabo','Alla fine dei conti, conta la qualità del risultato.','Al fin y al cabo, importa la calidad del resultado.']
],[
{title:'Lección 1: Identificar la opción más adecuada',objective:'Selecciona una opción dentro de un conjunto y explica por qué.',grammar:'La soluzione più adatta y il meno impegnativo expresan el grado máximo o mínimo dentro de un conjunto.',fresh:[0,1],review:[]},
{title:'Lección 2: Expresar preferencias',objective:'Compara preferencias personales con una estructura clara.',grammar:'Preferire qualcosa a qualcos’altro introduce una preferencia; valutare attentamente indica examinar antes de decidir.',fresh:[2,3],review:[0]},
{title:'Lección 3: Valorar calidad y eficacia',objective:'Justifica una valoración usando calidad, precio y eficacia.',grammar:'Rapporto qualità-prezzo resume valor y costo; particolarmente efficace destaca la utilidad de una acción.',fresh:[4,5],review:[1,2]},
{title:'Lección 4: Negociar prioridades',objective:'Explica una prioridad y propone una solución intermedia.',grammar:'Priorità assoluta expresa máxima importancia; compromesso accettabile presenta un acuerdo viable.',fresh:[6,7],review:[3,4]},
{title:'Lección 5: Decisión final',objective:'Formula una conclusión y expresa disposición a ajustar el plan.',grammar:'Il più possibile intensifica una meta; senza dubbio expresa seguridad; essere disposto a presenta voluntad y alla fine dei conti resume una valoración final.',fresh:[8,9,10,11],review:[5,6,7]}
],[
[1,'Explica por qué elegiste la opción menos exigente.','Usa superlativo y una razón.','Abbiamo scelto il percorso meno impegnativo perché avevamo poco tempo a disposizione.'],
[3,'Describe cómo evaluaste dos propuestas.','Usa valutare attentamente y un criterio.','Prima di decidere abbiamo valutato attentamente ogni proposta e confrontato i vantaggi principali.'],
[5,'Explica qué hace eficaz a un ejercicio.','Incluye particolarmente efficace y una finalidad.','Questo esercizio è particolarmente efficace perché permette di ripassare le strutture in un contesto concreto.'],
[11,'Concluye una elección y explica qué estás dispuesto a hacer.','Usa senza dubbio y alla fine dei conti.','Senza dubbio sono disposto a modificare il piano perché, alla fine dei conti, conta la qualità del risultato.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1=root.GUARDI_CURRICULUM_BLOCKS.it.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B1['04-08']=Object.freeze({units:Object.freeze([u4,u5,u6,u7,u8])});


function ensureItalianB1LessonPractice(units){
 for(const unit of units){
  const byId=new Map(unit.vocab.map(word=>[word.id,word]));
  const vocabIndex=new Map(unit.vocab.map((word,index)=>[word.id,index]));
  const examples=(root.GUARDI_CURRICULUM_B1_EXAMPLES||{})[unit.id]||[];
  const contextFor=word=>{const example=examples[vocabIndex.get(word.id)]||{};return {it:word.ex||example.it||word.target,es:word.exEsp||example.es||word.esp};};
  const introduced=new Set();
  for(const [lessonIndex,lesson] of unit.lessons.entries()){
   const exercises=lesson.exercises||(lesson.exercises=[]);
   if(exercises.length>12)throw new Error(unit.id+' / '+lesson.title+': more than 12 authored lesson exercises.');
   const seen=new Set(exercises.map(item=>String(item.prompt||'').trim().toLocaleLowerCase('it')));
   const ids=[...new Set([...introduced,...(lesson.reviewVocabIds||[]),...(lesson.vocabIds||[])])];
   const pool=ids.map(id=>byId.get(id)).filter(word=>word&&word.target&&word.esp);
   const generated=[];
   const add=item=>{const key=String(item.prompt||'').trim().toLocaleLowerCase('it');if(!key||seen.has(key))return;seen.add(key);generated.push(item);};
   for(const [wordIndex,word] of pool.entries()){
    const example=contextFor(word);
    const distractors=unit.vocab.filter(other=>other.id!==word.id).map(other=>other.esp);
    const options=[...new Set([word.esp,...distractors])].slice(0,3);
    while(options.length<3)options.push('otra expresión '+options.length);
    add({vocabId:word.id,type:'mc',prompt:'¿Qué significa «'+word.target+'» en este contexto?',options,answer:0,explanation:'Relaciona la expresión italiana con su significado.'});
    add({vocabId:word.id,type:'translate_es_target',prompt:'Traduce al italiano: «'+word.esp+'».',answer:word.target,answerLanguage:'it',explanation:'Recuperación activa del vocabulario de la lección.'});
    const correct=String(example.it).replace(/[.!?,;:]/g,'').split(/\s+/);
    if(correct.length>1){let scrambled=correct.slice().reverse();if(scrambled.join(' ')===correct.join(' '))scrambled=correct.slice(1).concat(correct[0]);add({vocabId:word.id,type:'order',prompt:'Ordena la frase italiana: «'+example.es+'».',words:scrambled,correctOrder:correct,explanation:'Reconstruye una frase completa con el vocabulario aprendido.'});}
    add({vocabId:word.id,type:'write',prompt:'Escribe una frase propia con «'+word.target+'».',hint:'Usa la expresión con este significado: '+word.esp+'.',modelAnswer:example.it,explanation:'Producción escrita guiada; el modelo es una respuesta posible.'});
    add({vocabId:word.id,type:'translate_es_target',prompt:'Traduce al italiano la frase: «'+example.es+'».',answer:example.it,answerLanguage:'it',explanation:'Aplica el vocabulario en un contexto completo.'});
    const contextOptions=[example.es,...unit.vocab.filter(other=>other.id!==word.id).map(other=>contextFor(other).es)].slice(0,3);
    add({vocabId:word.id,type:'mc',prompt:'¿Qué comunica esta frase: «'+example.it+'»?',options:contextOptions,answer:0,explanation:'Interpreta el sentido de la frase en contexto.'});
   }
   if(exercises.length+generated.length<12)throw new Error(unit.id+' / '+lesson.title+': insufficient distinct practice ('+exercises.length+' existing, '+generated.length+' generated).');
   const selected=[];
   for(const type of ['mc','order','translate_es_target','write'])if(!exercises.some(item=>item.type===type)){const index=generated.findIndex(item=>item.type===type);if(index>=0)selected.push(generated.splice(index,1)[0]);}
   exercises.push(...selected,...generated.slice(0,Math.max(0,12-exercises.length-selected.length)));
   if(exercises.length!==12)throw new Error(unit.id+' / '+lesson.title+': expected 12 exercises, received '+exercises.length+'.');
   for(const id of lesson.vocabIds||[])introduced.add(id);
  }
  const unitExercisePrompts=new Set((unit.exercises||[]).map(item=>String(item.prompt||'').trim().toLocaleLowerCase('it')));
  for(const [lessonIndex,lesson] of unit.lessons.entries())for(const exercise of lesson.exercises||[]){
   const prompt=String(exercise.prompt||'').trim().toLocaleLowerCase('it');
   if(prompt&&unitExercisePrompts.has(prompt))exercise.prompt='Lección '+(lessonIndex+1)+' · '+exercise.prompt;
  }
 }
}

const currentB1Block=root.GUARDI_CURRICULUM_BLOCKS.it.B1['04-08'];
ensureItalianB1LessonPractice(currentB1Block.units);

})(typeof window!=='undefined'?window:globalThis);
