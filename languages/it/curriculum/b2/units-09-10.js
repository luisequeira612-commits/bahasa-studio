(function(root){
'use strict';
const make=(n,title,desc,grammar,trap,rows,defs,writes)=>{
 const vocab=rows.map((r,i)=>({id:'it_b2_u'+n+'_v'+String(i+1).padStart(2,'0'),target:r[0],esp:r[1],verification:{status:'not_checked',sources:[]}}));
 const mk=(i,type,prefix)=>{const r=rows[i],v=vocab[i];if(type==='translate_es_target')return {vocabId:v.id,type,prompt:prefix+' Traduce al italiano: «'+r[3]+'».',answer:r[2],answerLanguage:'it',explanation:'Respeta el sentido y la relación entre las ideas.'};if(type==='mc')return {vocabId:v.id,type,prompt:prefix+' ¿Qué significa «'+v.target+'»?',options:[v.esp,vocab[(i+1)%12].esp,vocab[(i+2)%12].esp],answer:0,explanation:'La colocación se interpreta en su contexto.'};if(type==='order'){const correctOrder=r[2].replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:v.id,type,prompt:prefix+' Ordena las palabras para expresar «'+v.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Reconstruye la frase italiana.'};}return {vocabId:v.id,type:'write',prompt:prefix+' '+writes[i-10][0],hint:writes[i-10][1],modelAnswer:writes[i-10][2],explanation:'Se admiten alternativas correctas que mantengan el significado.'};};
 const lessons=defs.map(d=>({title:d.t,objective:d.o,grammar:d.g,vocabIds:d.f.map(i=>vocab[i].id),reviewVocabIds:d.r,exercises:[mk(d.f[0],'translate_es_target','Práctica de lección.'),mk(d.f[1]??d.f[0],'mc','Comprueba la comprensión.').type==='mc'?mk(d.f[1]??d.f[0],'mc','Comprueba la comprensión.'):mk(d.f[0],'mc','Comprueba la comprensión.')]}));
 const exercises=[...[0,1,2,3].map(i=>mk(i,'translate_es_target','Ejercicio de unidad.')),...[4,5,6].map(i=>mk(i,'mc','Selecciona la interpretación.')),...[7,8,9].map(i=>mk(i,'order','Reconstruye la frase.')),...[10,11].map(i=>mk(i,'write','Producción escrita.'))];
 return {unitNumber:n,id:'it_b2_u'+n,title,desc,grammar,trap,vocab,lessons,exercises};
};
const u9=make(9,'Coesione e architettura del testo','Organizza testi articolati attraverso riferimenti chiari, connettivi precisi e una progressione informativa coerente.','La coesione collega frasi e paragrafi con pronomi, riprese lessicali, ellissi e connettivi. La progressione tematica alterna informazioni note e nuove. I connettivi vanno scelti in base al rapporto logico, non solo alla posizione nel testo.','Un connettivo non rende automaticamente coerente un testo. Verifica che il rapporto logico sia reale e che ogni pronome abbia un referente riconoscibile.',[
['garantire la continuità tematica','garantizar la continuidad temática','La revisione deve garantire la continuità tematica tra i paragrafi.','La revisión debe garantizar la continuidad temática entre los párrafos.'],
['richiamare un elemento già menzionato','retomar un elemento ya mencionado','Il pronome serve a richiamare un elemento già menzionato.','El pronombre sirve para retomar un elemento ya mencionado.'],
['introdurre un’informazione di sfondo','introducir una información de contexto','Il primo paragrafo introduce un’informazione di sfondo.','El primer párrafo introduce una información de contexto.'],
['segnalare un cambio di prospettiva','señalar un cambio de perspectiva','La congiunzione segnala un cambio di prospettiva.','La conjunción señala un cambio de perspectiva.'],
['evitare un salto logico tra due passaggi','evitar un salto lógico entre dos pasos','L’autore ha aggiunto una frase per evitare un salto logico tra due passaggi.','El autor añadió una frase para evitar un salto lógico entre dos pasos.'],
['collegare un’affermazione alla sua premessa','vincular una afirmación con su premisa','Il connettivo collega un’affermazione alla sua premessa.','El conector vincula una afirmación con su premisa.'],
['rendere esplicito il nesso tra le parti','hacer explícito el vínculo entre las partes','La relazione rende esplicito il nesso tra le parti.','El informe hace explícito el vínculo entre las partes.'],
['ricorrere a un’ellissi per evitare una ripetizione','recurrir a una elipsis para evitar una repetición','In questo caso si può ricorrere a un’ellissi per evitare una ripetizione.','En este caso se puede recurrir a una elipsis para evitar una repetición.'],
['organizzare il testo secondo una progressione tematica','organizar el texto según una progresión temática','La redattrice organizza il testo secondo una progressione tematica.','La redactora organiza el texto según una progresión temática.'],
['chiarire il rapporto tra un esempio e la tesi','aclarar la relación entre un ejemplo y la tesis','La nota chiarisce il rapporto tra un esempio e la tesi.','La nota aclara la relación entre un ejemplo y la tesis.'],
['separare le informazioni principali da quelle accessorie','separar la información principal de la secundaria','Il riassunto separa le informazioni principali da quelle accessorie.','El resumen separa la información principal de la secundaria.'],
['costruire una transizione efficace tra i paragrafi','construir una transición eficaz entre los párrafos','Occorre costruire una transizione efficace tra i paragrafi.','Hay que construir una transición eficaz entre los párrafos.']
],[
{t:'Lección 1: Continuidad temática',o:'Mantener el tema central y retomar información conocida con claridad.',g:'Riprese pronominali y lessicali mantienen el referente; la información nueva amplía el tema.',f:[0,1],r:['it_b2_u8_v01']},
{t:'Lección 2: Contexto y perspectiva',o:'Introducir contexto y señalar cambios de perspectiva sin romper la progresión.',g:'Da un lato/dall’altro y per quanto riguarda marcan organización y perspectiva.',f:[2,3],r:['it_b2_u8_v03']},
{t:'Lección 3: Relaciones lógicas',o:'Evitar saltos y hacer explícitos los vínculos entre premisas y afirmaciones.',g:'Pertanto, infatti y di conseguenza expresan relaciones distintas; no son intercambiables.',f:[4,5],r:['it_b2_u8_v05']},
{t:'Lección 4: Elipsis y progresión',o:'Usar elipsis cuando el referente sea recuperable y organizar información con orden.',g:'L’ellissi evita repeticiones cuando el elemento omitido es identificable.',f:[6,7],r:['it_b2_u8_v07']},
{t:'Lección 5: Arquitectura textual',o:'Ordenar ideas, ejemplos y transiciones en textos de varios párrafos.',g:'La progresión temática distribuye información principal y secundaria.',f:[8,9,10,11],r:['it_b2_u8_v09','it_b2_u8_v10']}
],[
['Explica cómo mejorarías la relación entre dos párrafos.','Usa costruire una transizione efficace tra i paragrafi.','Per costruire una transizione efficace tra i paragrafi, riprenderei l’idea centrale e introdurrei il nuovo punto con un connettivo appropriato.'],
['Describe cómo decidirías qué información conservar en un resumen.','Usa separare le informazioni principali da quelle accessorie.','Per scrivere un riassunto efficace, bisogna separare le informazioni principali da quelle accessorie e preservare i rapporti logici.']
]);
const u10=make(10,'Collocazioni e precisione lessicale','Scegli combinazioni lessicali naturali e parole adeguate al contesto, distinguendo sinonimi vicini e sfumature di significato.','Le collocazioni sono combinazioni convenzionali: prendere una decisione, sollevare una questione, svolgere un’indagine. La sinonimia è contestuale: una parola può sostituirne un’altra in un contesto ma non in tutti. I registri e le restrizioni d’uso guidano la scelta.','Evita traduzioni letterali e sinonimi scelti solo perché condividono una definizione. Controlla la parola reggente, la preposizione, il registro e il contesto.',[
['assumersi la responsabilità di una scelta','asumir la responsabilidad de una decisión','Il dirigente si è assunto la responsabilità della scelta.','El directivo asumió la responsabilidad de la decisión.'],
['sollevare una questione delicata','plantear una cuestión delicada','Durante la riunione qualcuno ha sollevato una questione delicata.','Durante la reunión alguien planteó una cuestión delicada.'],
['svolgere un’indagine approfondita','llevar a cabo una investigación exhaustiva','La commissione ha svolto un’indagine approfondita.','La comisión llevó a cabo una investigación exhaustiva.'],
['fornire un contributo significativo','hacer una contribución significativa','Il progetto ha fornito un contributo significativo alla ricerca.','El proyecto hizo una contribución significativa a la investigación.'],
['nutrire forti perplessità','tener serias reservas','Molti esperti nutrono forti perplessità sulla proposta.','Muchos expertos tienen serias reservas sobre la propuesta.'],
['adottare una linea prudente','adoptar una postura prudente','Il governo ha deciso di adottare una linea prudente.','El gobierno decidió adoptar una postura prudente.'],
['raggiungere un compromesso sostenibile','alcanzar un compromiso sostenible','Le parti hanno raggiunto un compromesso sostenibile.','Las partes alcanzaron un compromiso sostenible.'],
['suscitare un dibattito acceso','suscitar un debate intenso','La decisione ha suscitato un dibattito acceso.','La decisión suscitó un debate intenso.'],
['assumere un ruolo centrale','desempeñar un papel central','La scuola assume un ruolo centrale nel progetto.','La escuela desempeña un papel central en el proyecto.'],
['affrontare una questione da una prospettiva diversa','abordar una cuestión desde otra perspectiva','Il saggio affronta la questione da una prospettiva diversa.','El ensayo aborda la cuestión desde otra perspectiva.'],
['formulare un giudizio ponderato','formular un juicio ponderado','Prima di decidere, è opportuno formulare un giudizio ponderato.','Antes de decidir, conviene formular un juicio ponderado.'],
['cogliere una sfumatura di significato','captar un matiz de significado','Il traduttore deve cogliere una sfumatura di significato.','El traductor debe captar un matiz de significado.']
],[
{t:'Lección 1: Responsabilidad y cuestiones',o:'Usar colocaciones frecuentes para hablar de decisiones y problemas delicados.',g:'Assumersi la responsabilità y sollevare una questione son combinaciones convencionales.',f:[0,1],r:['it_b2_u9_v01']},
{t:'Lección 2: Investigación y aportaciones',o:'Describir investigaciones y contribuciones con verbos y adjetivos precisos.',g:'Svolgere un’indagine y fornire un contributo requieren sustantivos específicos.',f:[2,3],r:['it_b2_u9_v03']},
{t:'Lección 3: Reservas y posturas',o:'Expresar reservas y decisiones prudentes sin exagerar el grado de oposición.',g:'Nutrire perplessità expresa una reserva; adottare una linea indica una orientación.',f:[4,5],r:['it_b2_u9_v05']},
{t:'Lección 4: Acuerdos y debate',o:'Hablar de compromisos y reacciones públicas con colocaciones idiomáticas.',g:'Raggiungere un compromesso y suscitare un dibattito describen resultado y efecto.',f:[6,7],r:['it_b2_u9_v07']},
{t:'Lección 5: Matices léxicos',o:'Elegir expresiones precisas y captar diferencias semánticas en contextos complejos.',g:'Assumere un ruolo, affrontare una questione y cogliere una sfumatura tienen combinaciones fijas.',f:[8,9,10,11],r:['it_b2_u9_v09','it_b2_u9_v10']}
],[
['Explica cómo llegarías a una solución negociada.','Usa raggiungere un compromesso sostenibile.','Per risolvere il conflitto, le parti dovrebbero raggiungere un compromesso sostenibile che tenga conto delle esigenze principali.'],
['Describe qué debe hacer un traductor ante expresiones con matices.','Usa cogliere una sfumatura di significato.','Un traduttore deve cogliere una sfumatura di significato e scegliere un’espressione naturale nel contesto di arrivo.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B2=root.GUARDI_CURRICULUM_BLOCKS.it.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B2['09-10']={units:[u9,u10]};
})(typeof window!=='undefined'?window:globalThis);
