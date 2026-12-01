(function(root){
'use strict';
const make=(n,title,desc,grammar,trap,rows,defs,writes)=>{
 const vocab=rows.map((r,i)=>({id:'it_b2_u'+n+'_v'+String(i+1).padStart(2,'0'),target:r[0],esp:r[1],verification:{status:'not_checked',sources:[]}}));
 const ex=(i,type,p)=>{const r=rows[i],v=vocab[i];if(type==='translate_es_target')return {vocabId:v.id,type,prompt:p+' Traduce al italiano: «'+r[3]+'».',answer:r[2],answerLanguage:'it',explanation:'Respeta el sentido y la intención comunicativa.'};if(type==='mc')return {vocabId:v.id,type,prompt:p+' ¿Qué significa «'+v.target+'»?',options:[v.esp,vocab[(i+1)%12].esp,vocab[(i+2)%12].esp],answer:0,explanation:'La expresión se interpreta en contexto.'};if(type==='order'){const correctOrder=r[2].replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:v.id,type,prompt:p+' Ordena las palabras para expresar «'+v.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Reconstruye la frase italiana.'};}return {vocabId:v.id,type:'write',prompt:p+' '+writes[i-10][0],hint:writes[i-10][1],modelAnswer:writes[i-10][2],explanation:'Se admiten reformulaciones equivalentes.'};};
 const lessons=defs.map(d=>({title:d.t,objective:d.o,grammar:d.g,vocabIds:d.f.map(i=>vocab[i].id),reviewVocabIds:d.r,exercises:[ex(d.f[0],'translate_es_target','Práctica de lección.'),ex(d.f[1]??d.f[0],'mc','Comprueba la comprensión.').type==='mc'?ex(d.f[1]??d.f[0],'mc','Comprueba la comprensión.'):ex(d.f[0],'mc','Comprueba la comprensión.')]}));
 const exercises=[...[0,1,2,3].map(i=>ex(i,'translate_es_target','Ejercicio de unidad.')),...[4,5,6].map(i=>ex(i,'mc','Selecciona la interpretación.')),...[7,8,9].map(i=>ex(i,'order','Reconstruye la frase.')),...[10,11].map(i=>ex(i,'write','Producción escrita.'))];
 return {unitNumber:n,id:'it_b2_u'+n,title,desc,grammar,trap,vocab,lessons,exercises};
};
const u25=make(25,'Arte, estetica e interpretazione','Descrivi opere, pratiche artistiche e interpretazioni critiche distinguendo osservazione, giudizio estetico e contesto storico.','Per analizzare: composizione, prospettiva, tecnica, linguaggio visivo. Per interpretare: suggerire un significato, suscitare una reazione, essere influenzato da. Le formule a mio avviso e si potrebbe sostenere che segnalano interpretazioni personali e caute.','Distingui una descrizione verificabile da un giudizio soggettivo. Un’interpretazione va motivata con elementi dell’opera e del contesto.',[
['analizzare la composizione di un’opera','analizar la composición de una obra','La critica analizza la composizione dell’opera e il rapporto tra le sue parti.','La crítica analiza la composición de la obra y la relación entre sus partes.'],
['mettere in risalto un dettaglio significativo','destacar un detalle significativo','La luce mette in risalto un dettaglio significativo.','La luz destaca un detalle significativo.'],
['suscitare una reazione nel pubblico','provocar una reacción en el público','L’installazione suscita una reazione diversa in ogni visitatore.','La instalación provoca una reacción distinta en cada visitante.'],
['essere influenzato dal contesto storico','estar influido por el contexto histórico','Lo stile è influenzato dal contesto storico in cui nasce.','El estilo está influido por el contexto histórico en el que surge.'],
['interpretare un’immagine da più prospettive','interpretar una imagen desde varias perspectivas','Il catalogo invita a interpretare l’immagine da più prospettive.','El catálogo invita a interpretar la imagen desde varias perspectivas.'],
['ricorrere a una tecnica non convenzionale','recurrir a una técnica no convencional','L’artista ricorre a una tecnica non convenzionale.','El artista recurre a una técnica no convencional.'],
['sovvertire le convenzioni di un genere','subvertir las convenciones de un género','L’opera sovverte le convenzioni del genere.','La obra subvierte las convenciones del género.'],
['stabilire un dialogo tra forma e contenuto','establecer un diálogo entre forma y contenido','La mostra stabilisce un dialogo tra forma e contenuto.','La exposición establece un diálogo entre forma y contenido.'],
['attribuire un significato simbolico a un elemento','atribuir un significado simbólico a un elemento','È possibile attribuire un significato simbolico a questo elemento.','Es posible atribuir un significado simbólico a este elemento.'],
['valutare la coerenza del percorso espositivo','evaluar la coherencia del recorrido expositivo','Il curatore valuta la coerenza del percorso espositivo.','El comisario evalúa la coherencia del recorrido expositivo.'],
['contestualizzare una scelta stilistica','contextualizar una elección estilística','Per comprendere la scelta occorre contestualizzare la scelta stilistica.','Para comprender la elección hay que contextualizar la decisión estilística.'],
['formulare un giudizio argomentato','formular un juicio argumentado','Il saggio formula un giudizio argomentato sull’opera.','El ensayo formula un juicio argumentado sobre la obra.']
],[
{t:'Lección 1: Composición y observación',o:'Describir la composición y destacar detalles observables.',g:'Analizzare la composizione y mettere in risalto un detalle conectan observación y estructura.',f:[0,1],r:['it_b2_u24_v01']},
{t:'Lección 2: Recepción y contexto',o:'Explicar reacciones del público y la influencia histórica.',g:'Suscitare una reazione y essere influenzato da describen recepción y contexto.',f:[2,3],r:['it_b2_u24_v03']},
{t:'Lección 3: Perspectivas y técnicas',o:'Interpretar obras desde distintos puntos de vista y describir técnicas.',g:'Da più prospettive y ricorrere a permiten expresar pluralidad y elección técnica.',f:[4,5],r:['it_b2_u24_v05']},
{t:'Lección 4: Convenciones y significado',o:'Analizar innovaciones formales y relaciones entre forma y contenido.',g:'Sovvertire le convenzioni y stabilire un dialogo expresan ruptura y correspondencia.',f:[6,7],r:['it_b2_u24_v07']},
{t:'Lección 5: Interpretación crítica',o:'Argumentar interpretaciones y contextualizar elecciones estéticas.',g:'Attribuire un significato y formulare un giudizio exigen justificar la interpretación.',f:[8,9,10,11],r:['it_b2_u24_v09','it_b2_u24_v10']}
],[
['Describe cómo justificarías una interpretación artística.','Usa formulare un giudizio argomentato.','Per formulare un giudizio argomentato, farei riferimento alla composizione, alla tecnica e al contesto storico dell’opera.'],
['Explica por qué el contexto puede cambiar la lectura de una obra.','Usa essere influenzato dal contesto storico.','Il significato di un’opera può essere influenzato dal contesto storico e dalle convenzioni artistiche del periodo.']
]);
const u26=make(26,'Letteratura, narrazione e critica','Analizza strutture narrative, punti di vista e strategie retoriche, formulando interpretazioni sostenute da indizi testuali.','Per la narrazione: narratore, focalizzazione, sviluppo della trama, arco del personaggio. Per la critica: alludere a, mettere in discussione, anticipare un esito. Il discorso indiretto e il congiuntivo consentono di riferire interpretazioni e ipotesi.','Non confondere autore, narratore e personaggio. Un tema ricorrente non equivale automaticamente all’intenzione dichiarata dell’autore.',[
['adottare un punto di vista interno','adoptar un punto de vista interno','Il romanzo adotta un punto di vista interno al protagonista.','La novela adopta un punto de vista interno al protagonista.'],
['sviluppare una trama non lineare','desarrollar una trama no lineal','L’autrice sviluppa una trama non lineare.','La autora desarrolla una trama no lineal.'],
['costruire un personaggio credibile','construir un personaje verosímil','Il racconto costruisce un personaggio credibile attraverso le sue scelte.','El relato construye un personaje verosímil a través de sus decisiones.'],
['anticipare un esito senza rivelarlo','anticipar un desenlace sin revelarlo','Il narratore anticipa un esito senza rivelarlo apertamente.','El narrador anticipa un desenlace sin revelarlo abiertamente.'],
['alludere a un evento storico','aludir a un acontecimiento histórico','Il testo allude a un evento storico senza nominarlo.','El texto alude a un acontecimiento histórico sin nombrarlo.'],
['mettere in discussione una convenzione narrativa','cuestionar una convención narrativa','L’autore mette in discussione una convenzione narrativa consolidata.','El autor cuestiona una convención narrativa consolidada.'],
['ricostruire la voce del narratore','reconstruir la voz del narrador','L’analisi ricostruisce la voce del narratore.','El análisis reconstruye la voz del narrador.'],
['individuare un motivo ricorrente','identificar un motivo recurrente','Il lettore può individuare un motivo ricorrente nel romanzo.','El lector puede identificar un motivo recurrente en la novela.'],
['distinguere il piano della storia da quello del racconto','distinguir el plano de la historia del del relato','La critica distingue il piano della storia da quello del racconto.','La crítica distingue el plano de la historia del del relato.'],
['interpretare un passaggio alla luce del finale','interpretar un pasaje a la luz del final','Il lettore interpreta il passaggio alla luce del finale.','El lector interpreta el pasaje a la luz del final.'],
['sostenere una tesi con indizi testuali','respaldar una tesis con indicios textuales','Il saggio sostiene la tesi con indizi testuali precisi.','El ensayo respalda la tesis con indicios textuales precisos.'],
['riconoscere l’ambiguità di una voce narrativa','reconocer la ambigüedad de una voz narrativa','L’analisi riconosce l’ambiguità della voce narrativa.','El análisis reconoce la ambigüedad de la voz narrativa.']
],[
{t:'Lección 1: Perspectiva narrativa',o:'Distinguir narrador, focalización y punto de vista.',g:'Punto di vista interno identifica acceso a la experiencia de un personaje.',f:[0,1],r:['it_b2_u25_v01']},
{t:'Lección 2: Trama y personajes',o:'Describir estructuras temporales y construcción de personajes.',g:'Trama non lineare altera el orden; personaggio credibile depende de motivaciones coherentes.',f:[2,3],r:['it_b2_u25_v03']},
{t:'Lección 3: Alusión y convenciones',o:'Reconocer alusiones y analizar rupturas de convenciones narrativas.',g:'Alludere a rige a; mettere in discussione introduce revisión crítica.',f:[4,5],r:['it_b2_u25_v05']},
{t:'Lección 4: Motivos y planos narrativos',o:'Identificar motivos y separar historia de discurso narrativo.',g:'Piano della storia y piano del racconto son niveles analíticos distintos.',f:[6,7],r:['it_b2_u25_v07']},
{t:'Lección 5: Interpretación argumentada',o:'Relacionar pasajes con el desenlace y sostener tesis con indicios textuales.',g:'Alla luce di introduce un marco interpretativo; sostenere una tesi con evidencia.',f:[8,9,10,11],r:['it_b2_u25_v09','it_b2_u25_v10']}
],[
['Explica cómo defenderías una interpretación de un texto literario.','Usa sostenere una tesi con indizi testuali.','Per sostenere una tesi con indizi testuali, citerei passaggi pertinenti e spiegherei il loro rapporto con la struttura narrativa.'],
['Describe cómo distinguirías la voz del narrador de la del autor.','Usa riconoscere l’ambiguità di una voce narrativa.','Per riconoscere l’ambiguità di una voce narrativa, distinguerei le informazioni fornite dal narratore dalle dichiarazioni documentate dell’autore.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B2=root.GUARDI_CURRICULUM_BLOCKS.it.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B2['25-26']={units:[u25,u26]};
})(typeof window!=='undefined'?window:globalThis);
