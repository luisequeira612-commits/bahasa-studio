(function(root){
'use strict';
const make=(n,title,desc,grammar,trap,rows,defs,writes)=>{
 const vocab=rows.map((r,i)=>({id:'it_b2_u'+n+'_v'+String(i+1).padStart(2,'0'),target:r[0],esp:r[1],verification:{status:'not_checked',sources:[]}}));
 const ex=(i,type,p)=>{const r=rows[i],v=vocab[i];if(type==='translate_es_target')return {vocabId:v.id,type,prompt:p+' Traduce al italiano: «'+r[3]+'».',answer:r[2],answerLanguage:'it',explanation:'Conserva el sentido y la intención.'};if(type==='mc')return {vocabId:v.id,type,prompt:p+' ¿Qué expresa «'+v.target+'»?',options:[v.esp,vocab[(i+1)%12].esp,vocab[(i+2)%12].esp],answer:0,explanation:'La expresión se interpreta en contexto.'};if(type==='order'){const correctOrder=r[2].replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:v.id,type,prompt:p+' Ordena las palabras para expresar «'+v.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Reconstruye la frase italiana.'};}return {vocabId:v.id,type:'write',prompt:p+' '+writes[i-10][0],hint:writes[i-10][1],modelAnswer:writes[i-10][2],explanation:'Se admiten formulaciones equivalentes.'};};
 const lessons=defs.map(d=>({title:d.t,objective:d.o,grammar:d.g,vocabIds:d.f.map(i=>vocab[i].id),reviewVocabIds:d.r,exercises:[ex(d.f[0],'translate_es_target','Práctica de lección.'),ex(d.f[1]??d.f[0],'mc','Comprueba la comprensión.').type==='mc'?ex(d.f[1]??d.f[0],'mc','Comprueba la comprensión.'):ex(d.f[0],'mc','Comprueba la comprensión.')]}));
 const exercises=[...[0,1,2,3].map(i=>ex(i,'translate_es_target','Ejercicio de unidad.')),...[4,5,6].map(i=>ex(i,'mc','Selecciona la interpretación.')),...[7,8,9].map(i=>ex(i,'order','Reconstruye la frase.')),...[10,11].map(i=>ex(i,'write','Producción escrita.'))];
 return {unitNumber:n,id:'it_b2_u'+n,title,desc,grammar,trap,vocab,lessons,exercises};
};
const u45=make(45,'Lingua, variazione e identità sociale','Analizza variazione linguistica, registri e contatto tra lingue considerando contesto, comunità e atteggiamenti verso le varietà.','Per la variazione: varietà regionale, registro, repertorio linguistico, alternanza di codice. Per l’uso: adattare il registro, negoziare l’identità, essere influenzato dal contesto. Le subordinate relative e concessive permettono di precisare gruppi e situazioni.','Non descrivere una varietà come intrinsecamente inferiore o scorretta. Distingui norma standard, uso regionale, registro e contesto comunicativo.',[
['alternare due codici linguistici','alternar dos códigos lingüísticos','Alcuni parlanti alternano due codici linguistici nella stessa conversazione.','Algunos hablantes alternan dos códigos lingüísticos en la misma conversación.'],
['valutare l’adeguatezza pragmatica di una formulazione','evaluar la adecuación pragmática de una formulación','Prima di intervenire, è utile valutare l’adeguatezza pragmatica di una formulazione rispetto al contesto.','Antes de intervenir, conviene evaluar la adecuación pragmática de una formulación según el contexto.'],
['conservare una varietà linguistica locale','conservar una variedad lingüística local','Le iniziative culturali aiutano a conservare una varietà linguistica locale.','Las iniciativas culturales ayudan a conservar una variedad lingüística local.'],
['essere influenzato dal contesto socioculturale','estar influido por el contexto sociocultural','L’uso di una forma è influenzato dal contesto socioculturale.','El uso de una forma está influido por el contexto sociocultural.'],
['distinguere la norma standard dall’uso colloquiale','distinguir la norma estándar del uso coloquial','Il corso distingue la norma standard dall’uso colloquiale.','El curso distingue la norma estándar del uso coloquial.'],
['manifestare un atteggiamento verso una varietà','manifestar una actitud hacia una variedad','Il questionario misura l’atteggiamento verso una varietà regionale.','El cuestionario mide la actitud hacia una variedad regional.'],
['negoziare la propria identità attraverso la lingua','negociar la propia identidad a través de la lengua','I parlanti negoziano la propria identità attraverso la lingua.','Los hablantes negocian su propia identidad a través de la lengua.'],
['riconoscere una differenza di registro','reconocer una diferencia de registro','Il lettore deve riconoscere una differenza di registro.','El lector debe reconocer una diferencia de registro.'],
['trasmettere una lingua tra generazioni','transmitir una lengua entre generaciones','Le famiglie possono trasmettere una lingua tra generazioni.','Las familias pueden transmitir una lengua entre generaciones.'],
['ridurre i pregiudizi linguistici','reducir los prejuicios lingüísticos','La scuola cerca di ridurre i pregiudizi linguistici.','La escuela intenta reducir los prejuicios lingüísticos.'],
['descrivere il repertorio linguistico di una comunità','describir el repertorio lingüístico de una comunidad','La ricerca descrive il repertorio linguistico della comunità.','La investigación describe el repertorio lingüístico de la comunidad.'],
['valutare l’adeguatezza di una scelta linguistica','evaluar la adecuación de una elección lingüística','La valutazione considera l’adeguatezza della scelta linguistica.','La evaluación considera la adecuación de la elección lingüística.']
],[
{t:'Lección 1: Contacto y alternancia',o:'Describir alternancia de códigos y adaptación al interlocutor.',g:'Alternare due codici y adattare il registro describen elecciones situadas.',f:[0,1],r:['it_b2_u44_v01']},
{t:'Lección 2: Variedades y contexto',o:'Explicar conservación de variedades e influencia sociocultural.',g:'Varietà locale y contesto socioculturale sitúan la lengua en una comunidad.',f:[2,3],r:['it_b2_u44_v03']},
{t:'Lección 3: Norma y uso',o:'Distinguir estándar y coloquial sin jerarquizar variedades.',g:'Distinguere A da B organiza categorías; uso colloquiale no implica error.',f:[4,5],r:['it_b2_u44_v05']},
{t:'Lección 4: Identidad y registro',o:'Analizar identidad social y diferencias de registro.',g:'Negoziare l’identità y riconoscere una differenza explican usos sociales.',f:[6,7],r:['it_b2_u44_v07']},
{t:'Lección 5: Transmisión y prejuicios',o:'Describir transmisión intergeneracional y evaluar adecuación.',g:'Trasmettere tra generazioni y ridurre i pregiudizi describen continuidad e inclusión.',f:[8,9,10,11],r:['it_b2_u44_v09','it_b2_u44_v10']}
],[
['Explica cómo reducirías los prejuicios hacia una variedad regional.','Usa ridurre i pregiudizi linguistici.','Per ridurre i pregiudizi linguistici, presenterei le varietà regionali come risorse comunicative e culturali.'],
['Describe cómo elegirías un registro en una situación profesional.','Usa valutare l’adeguatezza di una scelta linguistica.','Per valutare l’adeguatezza di una scelta linguistica, considererei l’interlocutore, lo scopo e il grado di formalità richiesto.']
]);
const u46=make(46,'Cinema, audiovisivo e linguaggi narrativi','Analizza prodotti audiovisivi, scelte di regia e strategie narrative distinguendo linguaggio visivo, montaggio, colonna sonora e ricezione.','Per l’audiovisivo: inquadratura, sequenza, montaggio, ritmo, colonna sonora. Per la critica: costruire tensione, guidare lo sguardo, suggerire un’interpretazione. Le relative e le causali precisano funzioni e rapporti.','Non attribuire a una singola tecnica un effetto universale: considera genere, pubblico, contesto e combinazione degli elementi audiovisivi.',[
['costruire la tensione attraverso il montaggio','construir tensión mediante el montaje','Il regista costruisce la tensione attraverso il montaggio.','El director construye tensión mediante el montaje.'],
['guidare lo sguardo dello spettatore','guiar la mirada del espectador','La composizione guida lo sguardo dello spettatore.','La composición guía la mirada del espectador.'],
['alternare sequenze di ritmo diverso','alternar secuencias de distinto ritmo','Il film alterna sequenze di ritmo diverso.','La película alterna secuencias de distinto ritmo.'],
['utilizzare la colonna sonora in modo evocativo','utilizar la banda sonora de manera evocadora','La produzione utilizza la colonna sonora in modo evocativo.','La producción utiliza la banda sonora de manera evocadora.'],
['creare un contrasto tra immagine e suono','crear un contraste entre imagen y sonido','La scena crea un contrasto tra immagine e suono.','La escena crea un contraste entre imagen y sonido.'],
['ricorrere a un piano sequenza','recurrir a un plano secuencia','Il regista ricorre a un piano sequenza per seguire il protagonista.','El director recurre a un plano secuencia para seguir al protagonista.'],
['suggerire un significato senza esplicitarlo','sugerir un significado sin explicitarlo','Il finale suggerisce un significato senza esplicitarlo.','El final sugiere un significado sin explicitarlo.'],
['caratterizzare un personaggio attraverso i dialoghi','caracterizar a un personaje mediante los diálogos','La sceneggiatura caratterizza il personaggio attraverso i dialoghi.','El guion caracteriza al personaje mediante los diálogos.'],
['analizzare la funzione di una scelta registica','analizar la función de una decisión de dirección','La critica analizza la funzione della scelta registica.','La crítica analiza la función de la decisión de dirección.'],
['adattare un’opera a un linguaggio audiovisivo','adaptar una obra a un lenguaje audiovisual','La serie adatta l’opera a un linguaggio audiovisivo contemporaneo.','La serie adapta la obra a un lenguaje audiovisual contemporáneo.'],
['valutare la coerenza tra stile e contenuto','evaluar la coherencia entre estilo y contenido','Il saggio valuta la coerenza tra stile e contenuto.','El ensayo evalúa la coherencia entre estilo y contenido.'],
['interpretare la ricezione di un’opera in contesti diversi','interpretar la recepción de una obra en contextos distintos','La ricerca interpreta la ricezione dell’opera in contesti diversi.','La investigación interpreta la recepción de la obra en contextos distintos.']
],[
{t:'Lección 1: Montaje y tensión',o:'Describir cómo el montaje organiza ritmo y tensión.',g:'Attraverso il montaggio expresa el medio; ritmo diverso indica contraste.',f:[0,1],r:['it_b2_u45_v01']},
{t:'Lección 2: Mirada y sonido',o:'Analizar composición visual y función de la banda sonora.',g:'Guidare lo sguardo y colonna sonora describen recursos perceptivos.',f:[2,3],r:['it_b2_u45_v03']},
{t:'Lección 3: Contraste y plano secuencia',o:'Explicar relaciones entre imagen y sonido y técnicas de continuidad.',g:'Creare un contrasto y ricorrere a introducen decisiones formales.',f:[4,5],r:['it_b2_u45_v05']},
{t:'Lección 4: Significado y personajes',o:'Interpretar finales y caracterización mediante diálogo.',g:'Senza esplicitare y attraverso i dialoghi expresan sugerencia y medio.',f:[6,7],r:['it_b2_u45_v07']},
{t:'Lección 5: Adaptación y recepción',o:'Evaluar adaptación, coherencia estilística y recepción cultural.',g:'Adattare a y coerenza tra stile e contenuto completan el análisis.',f:[8,9,10,11],r:['it_b2_u45_v09','it_b2_u45_v10']}
],[
['Explica cómo analizarías la relación entre la forma y el contenido de una película.','Usa valutare la coerenza tra stile e contenuto.','Per valutare la coerenza tra stile e contenuto, esaminerei il montaggio, la colonna sonora e il punto di vista narrativo.'],
['Describe cómo puede cambiar la recepción de una obra audiovisual.','Usa interpretare la ricezione di un’opera in contesti diversi.','Per interpretare la ricezione di un’opera in contesti diversi, considererei le aspettative del pubblico e il contesto culturale.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B2=root.GUARDI_CURRICULUM_BLOCKS.it.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B2['45-46']={units:[u45,u46]};
})(typeof window!=='undefined'?window:globalThis);
