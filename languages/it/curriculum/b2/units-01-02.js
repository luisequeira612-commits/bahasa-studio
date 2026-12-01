(function(root){
'use strict';
const make=(n,title,desc,grammar,trap,rows,defs,writes)=>{
 const examples=rows.map(x=>({it:x[2],es:x[3]}));
 const vocab=rows.map((x,i)=>({id:'it_b2_u'+n+'_v'+String(i+1).padStart(2,'0'),target:x[0],esp:x[1],verification:{status:'not_checked',sources:[]}}));
 const tr=i=>({vocabId:vocab[i].id,type:'translate_es_target',prompt:'Traduce al italiano: «'+examples[i].es+'».',answer:examples[i].it,answerLanguage:'it',explanation:'Conserva el sentido y el registro del ejemplo.'});
 const mc=i=>({vocabId:vocab[i].id,type:'mc',prompt:'¿Qué expresa «'+vocab[i].target+'» en este contexto?',options:[vocab[i].esp,vocab[(i+1)%12].esp,vocab[(i+2)%12].esp],answer:0,explanation:'Relaciona la expresión con su función en el contexto.'});
 const ord=i=>{const correctOrder=examples[i].it.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:vocab[i].id,type:'order',prompt:'Ordena las palabras para expresar «'+vocab[i].esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Reconstruye una frase italiana coherente.'};};
 const wr=(i,p,h,a)=>({vocabId:vocab[i].id,type:'write',prompt:p,hint:h,modelAnswer:a,explanation:'El modelo es una respuesta posible; se aceptan otras formulaciones correctas.'});
 const lessons=defs.map(d=>({title:d.t,objective:d.o,grammar:d.g,vocabIds:d.f.map(i=>vocab[i].id),reviewVocabIds:d.r.map(i=>vocab[i].id),exercises:[tr(d.f[0]),mc(d.r.length?d.r[0]:(d.f[1]??d.f[0]))]}));
 const exercises=[...[0,1,2,3].map(tr),...[4,5,6].map(mc),...[7,8,9].map(ord),...writes.slice(2).map(x=>wr(...x))];
 return {unitNumber:n,id:'it_b2_u'+n,title,desc,grammar,trap,vocab,lessons,exercises};
};
const unit1=make(1,'Argomentare e sostenere una tesi','Costruisci un’argomentazione articolata: formula una tesi, valuta le prove, considera obiezioni e limiti e arriva a una conclusione motivata.','Per introdurre una posizione: sostengo che, ritengo che + congiuntivo, a mio avviso. Per collegare gli argomenti: innanzitutto, inoltre, dal momento che, di conseguenza. Per concedere o contestare: sebbene + congiuntivo, pur riconoscendo che, tuttavia. Per limitare una conclusione: sulla base dei dati disponibili, almeno per il momento.','Distingui sempre un fatto verificabile dalla sua interpretazione. Prendere in esame un’obiezione non significa accettarla; confutarla richiede una ragione pertinente. Evita conclusioni più ampie delle prove disponibili.',[
['formulare una tesi articolata','formular una tesis elaborada','Nel saggio, l’autrice formula una tesi articolata sul ruolo dell’istruzione.','En el ensayo, la autora formula una tesis elaborada sobre el papel de la educación.'],
['sostenere una tesi con prove','respaldar una tesis con pruebas','Per sostenere una tesi con prove, occorre citare dati attendibili.','Para respaldar una tesis con pruebas, hay que citar datos fiables.'],
['distinguere i fatti dalle interpretazioni','distinguir los hechos de las interpretaciones','Un buon lettore sa distinguere i fatti dalle interpretazioni.','Un buen lector sabe distinguir los hechos de las interpretaciones.'],
['prendere in esame un’obiezione','examinar una objeción','Prima di rispondere, conviene prendere in esame un’obiezione.','Antes de responder, conviene examinar una objeción.'],
['confutare un argomento','refutar un argumento','Non basta confutare un argomento: bisogna spiegare perché è debole.','No basta con refutar un argumento: hay que explicar por qué es débil.'],
['riconoscere la validità di un’obiezione','reconocer la validez de una objeción','Anche chi difende la proposta può riconoscere la validità di un’obiezione.','Incluso quien defiende la propuesta puede reconocer la validez de una objeción.'],
['precisare i limiti di un’affermazione','precisar los límites de una afirmación','Per essere accurato, il relatore deve precisare i limiti di un’affermazione.','Para ser preciso, el ponente debe precisar los límites de una afirmación.'],
['mettere in discussione un presupposto','cuestionar un supuesto','I nuovi dati possono mettere in discussione un presupposto condiviso.','Los nuevos datos pueden cuestionar un supuesto compartido.'],
['corroborare un dato','corroborar un dato','Una seconda indagine può corroborare un dato raccolto in precedenza.','Una segunda investigación puede corroborar un dato recogido anteriormente.'],
['trarre una conclusione provvisoria','extraer una conclusión provisional','In attesa di ulteriori risultati, possiamo trarre una conclusione provvisoria.','A la espera de nuevos resultados, podemos extraer una conclusión provisional.'],
['dare conto di una contraddizione','dar cuenta de una contradicción','La relazione deve dare conto di una contraddizione tra le due testimonianze.','El informe debe dar cuenta de una contradicción entre los dos testimonios.'],
['giungere a una posizione condivisa','llegar a una postura compartida','Dopo il confronto, il gruppo è riuscito a giungere a una posizione condivisa.','Después del intercambio, el grupo logró llegar a una postura compartida.']
],[
{t:'Lección 1: Formular una tesis',o:'Presentar una posición clara y delimitar el tema que se va a defender.',g:'Sostengo che y ritengo che introducen una postura; el congiuntivo aparece en la subordinada cuando la estructura lo requiere.',f:[0,1],r:[]},
{t:'Lección 2: Valorar pruebas y datos',o:'Distinguir información verificable de interpretaciones y examinar una objeción.',g:'Distinguere tra organiza una oposición conceptual; prima di + infinitivo expresa anterioridad.',f:[2,3],r:[0]},
{t:'Lección 3: Responder a objeciones',o:'Refutar un argumento sin caricaturizar la postura contraria y reconocer concesiones válidas.',g:'Non basta... bisogna... expresa contraste entre insuficiencia y requisito; pur riconoscendo che introduce concesión.',f:[4,5],r:[2]},
{t:'Lección 4: Delimitar afirmaciones',o:'Precisar el alcance de una afirmación y revisar los supuestos en que se apoya.',g:'Per essere + adjetivo introduce un criterio; mettere in discussione dirige la atención hacia un supuesto.',f:[6,7],r:[4]},
{t:'Lección 5: Concluir con cautela',o:'Corroborar datos, explicar contradicciones y formular una conclusión proporcionada.',g:'In attesa di + sustantivo limita temporalmente una conclusión; riuscire a + infinitivo expresa resultado alcanzado.',f:[8,9,10,11],r:[6,7]}
],[
[8,'Explica qué harías antes de aceptar un dato importante.','Usa corroborare un dato y una fuente adicional.','Prima di accettare un dato importante, cercherei una seconda fonte indipendente per corroborare il dato e verificarne il contesto.'],
[9,'Formula una conclusión prudente cuando todavía faltan resultados.','Usa trarre una conclusione provvisoria.','Sulla base delle informazioni disponibili, possiamo trarre una conclusione provvisoria, ma sarà necessario esaminare i risultati successivi.'],
[10,'Describe cómo explicarías dos testimonios que parecen incompatibles.','Usa dare conto di una contraddizione.','La relazione dovrebbe dare conto di una contraddizione tra le testimonianze e chiarire quali elementi sono stati verificati.'],
[11,'Propón cómo cerrar una discusión con varios puntos de vista.','Usa giungere a una posizione condivisa.','Dopo aver valutato le diverse ragioni, il gruppo potrebbe giungere a una posizione condivisa senza nascondere i punti ancora controversi.']
]);
const unit2=make(2,'Riformulare e riorganizzare un discorso','Riformula idee complesse senza alterarne il significato, elimina ripetizioni, chiarisce i riferimenti e adatta la forma al destinatario.','Per riformulare: in altre parole, vale a dire, più precisamente. Per condensare: in sintesi, in breve. Le nominalizzazioni rendono il testo più compatto, ma non devono oscurare chi compie l’azione. I pronomi e le ellissi richiedono riferimenti chiari; il registro va adattato allo scopo e al destinatario.','Una parafrasi efficace conserva il significato di fondo e rende più chiaro il testo. Non sostituire parole con sinonimi solo per variare: controlla collocazioni, referente, registro e rapporto logico tra le frasi.',[
['riformulare un passaggio senza alterarne il senso','reformular un pasaje sin alterar su sentido','Il redattore deve riformulare un passaggio senza alterarne il senso.','El redactor debe reformular un pasaje sin alterar su sentido.'],
['esplicitare un passaggio sottinteso','hacer explícito un paso implícito','Nel riassunto occorre esplicitare un passaggio sottinteso del ragionamento.','En el resumen hay que hacer explícito un paso implícito del razonamiento.'],
['condensare un ragionamento complesso','condensar un razonamiento complejo','La conclusione riesce a condensare un ragionamento complesso in poche righe.','La conclusión consigue condensar un razonamiento complejo en pocas líneas.'],
['sviluppare un’idea in modo organico','desarrollar una idea de manera coherente','Il secondo paragrafo sviluppa un’idea in modo organico.','El segundo párrafo desarrolla una idea de manera coherente.'],
['ricorrere a una perifrasi','recurrir a una perífrasis','Quando manca il termine preciso, si può ricorrere a una perifrasi.','Cuando falta el término preciso, se puede recurrir a una perífrasis.'],
['evitare ripetizioni superflue','evitar repeticiones innecesarias','Una revisione attenta permette di evitare ripetizioni superflue.','Una revisión atenta permite evitar repeticiones innecesarias.'],
['chiarire il referente di un pronome','aclarar el referente de un pronombre','Per evitare ambiguità, bisogna chiarire il referente di un pronome.','Para evitar ambigüedades, hay que aclarar el referente de un pronombre.'],
['riorganizzare le informazioni secondo una priorità','reorganizar la información según una prioridad','Per preparare la relazione, dobbiamo riorganizzare le informazioni secondo una priorità.','Para preparar el informe, debemos reorganizar la información según una prioridad.'],
['mantenere la coesione del testo','mantener la cohesión del texto','I connettivi aiutano a mantenere la coesione del testo.','Los conectores ayudan a mantener la cohesión del texto.'],
['adattare la formulazione al destinatario','adaptar la formulación al destinatario','In una comunicazione professionale è importante adattare la formulazione al destinatario.','En una comunicación profesional es importante adaptar la formulación al destinatario.'],
['preservare il significato di fondo','preservar el significado esencial','La parafrasi deve preservare il significato di fondo del messaggio.','La paráfrasis debe preservar el significado esencial del mensaje.'],
['passare da un registro colloquiale a uno formale','pasar de un registro coloquial a uno formal','Per la domanda di lavoro, dovrai passare da un registro colloquiale a uno formale.','Para la solicitud de empleo, tendrás que pasar de un registro coloquial a uno formal.']
],[
{t:'Lección 1: Parafrasear con precisión',o:'Expresar una idea con palabras propias y explicar lo que el texto deja implícito.',g:'In altre parole y vale a dire introducen reformulaciones; occorre che + congiuntivo expresa necesidad en un registro cuidado.',f:[0,1],r:[]},
{t:'Lección 2: Condensar y desarrollar',o:'Resumir un razonamiento sin perder sus relaciones principales y ampliar una idea con orden.',g:'In sintesi señala condensación; sviluppare un’idea organiza la progresión temática.',f:[2,3],r:[0]},
{t:'Lección 3: Variar el léxico sin cambiar el sentido',o:'Usar perífrasis cuando sea necesario y eliminar repeticiones que no aportan información.',g:'Si può + infinitivo expresa posibilidad impersonal; una revisione attenta permite presentar medios y resultados.',f:[4,5],r:[2]},
{t:'Lección 4: Referencias y cohesión',o:'Aclarar pronombres, ordenar información y mantener vínculos claros entre frases.',g:'Per evitare + sustantivo/infinitivo expresa finalidad; i connettivi collegano unidades del texto.',f:[6,7],r:[4]},
{t:'Lección 5: Adaptar el registro',o:'Ajustar la formulación al lector y revisar que el cambio de estilo no altere el significado.',g:'È importante + infinitivo introduce una valoración; dovere + infinitivo expresa una exigencia contextual.',f:[8,9,10,11],r:[6,7]}
],[
[8,'Explica qué recursos ayudan a que un texto largo sea fácil de seguir.','Usa mantenere la coesione del testo.','Per mantenere la coesione del testo, bisogna organizzare i paragrafi, usare connettivi adeguati e rendere chiari i riferimenti.'],
[9,'Describe cómo cambiarías un mensaje para enviarlo a una institución.','Usa adattare la formulazione al destinatario.','Adatterei la formulazione al destinatario, scegliendo un registro formale e indicando con precisione lo scopo della richiesta.'],
[10,'Explica qué debe conservar una paráfrasis bien hecha.','Usa preservare il significato di fondo.','Una parafrasi efficace deve preservare il significato di fondo, anche quando cambia l’ordine delle informazioni o la struttura delle frasi.'],
[11,'Describe cómo transformarías un mensaje informal en uno formal.','Usa passare da un registro colloquiale a uno formale.','Per passare da un registro colloquiale a uno formale, sostituirei le espressioni troppo dirette, chiarirei la richiesta e sceglierei formule di cortesia.']
]);
unit1.lessons.forEach(l=>{l.reviewVocabIds=[];});
unit2.lessons.forEach((l,i)=>{l.reviewVocabIds=i===0?[]:i===1?[unit1.vocab[0].id]:i===2?[unit1.vocab[2].id]:i===3?[unit1.vocab[4].id]:[unit1.vocab[6].id,unit1.vocab[7].id];});
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B2=root.GUARDI_CURRICULUM_BLOCKS.it.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B2['01-02']={units:[unit1,unit2]};
})(typeof window!=='undefined'?window:globalThis);
