(function(root){
'use strict';
const make=(n,title,desc,grammar,trap,rows,defs,writes)=>{
 const vocab=rows.map((r,i)=>({id:'it_b2_u'+n+'_v'+String(i+1).padStart(2,'0'),target:r[0],esp:r[1],verification:{status:'not_checked',sources:[]}}));
 const ex=(i,type,p)=>{const r=rows[i],v=vocab[i];if(type==='translate_es_target')return {vocabId:v.id,type,prompt:p+' Traduce al italiano: «'+r[3]+'».',answer:r[2],answerLanguage:'it',explanation:'Mantén el significado y la precisión.'};if(type==='mc')return {vocabId:v.id,type,prompt:p+' ¿Qué expresa «'+v.target+'»?',options:[v.esp,vocab[(i+1)%12].esp,vocab[(i+2)%12].esp],answer:0,explanation:'Interpreta la expresión dentro del argumento.'};if(type==='order'){const correctOrder=r[2].replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:v.id,type,prompt:p+' Ordena las palabras para expresar «'+v.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Reconstruye la frase italiana.'};}return {vocabId:v.id,type:'write',prompt:p+' '+writes[i-10][0],hint:writes[i-10][1],modelAnswer:writes[i-10][2],explanation:'Se admiten alternativas coherentes y bien justificadas.'};};
 const lessons=defs.map(d=>({title:d.t,objective:d.o,grammar:d.g,vocabIds:d.f.map(i=>vocab[i].id),reviewVocabIds:d.r,exercises:[ex(d.f[0],'translate_es_target','Práctica de lección.'),ex(d.f[1]??d.f[0],'mc','Comprueba la comprensión.').type==='mc'?ex(d.f[1]??d.f[0],'mc','Comprueba la comprensión.'):ex(d.f[0],'mc','Comprueba la comprensión.')]}));
 const exercises=[...[0,1,2,3].map(i=>ex(i,'translate_es_target','Ejercicio de unidad.')),...[4,5,6].map(i=>ex(i,'mc','Selecciona la interpretación.')),...[7,8,9].map(i=>ex(i,'order','Reconstruye la frase.')),...[10,11].map(i=>ex(i,'write','Producción escrita.'))];
 return {unitNumber:n,id:'it_b2_u'+n,title,desc,grammar,trap,vocab,lessons,exercises};
};
const u39=make(39,'Etica, filosofia e dilemmi contemporanei','Argomenta su questioni etiche complesse, distinguendo principi, conseguenze, responsabilità e conflitti di valori.','Per argomentare: presupposto, conseguenza, obiezione, principio. Per l’etica: dilema, responsabilità collettiva, autonomia, proporzionalità. Le strutture concessive e il periodo ipotetico servono a considerare obiezioni e scenari alternativi.','Non presentare un giudizio morale come fatto neutro. Esplicita il principio adottato, i soggetti coinvolti e le conseguenze prevedibili.',[
['mettere a confronto principi in conflitto','comparar principios en conflicto','Il dibattito mette a confronto principi in conflitto.','El debate compara principios en conflicto.'],
['valutare le conseguenze di una scelta','evaluar las consecuencias de una decisión','Occorre valutare le conseguenze di una scelta prima di giudicarla.','Hay que evaluar las consecuencias de una decisión antes de juzgarla.'],
['riconoscere un conflitto di valori','reconocer un conflicto de valores','Il caso presenta un evidente conflitto di valori.','El caso presenta un evidente conflicto de valores.'],
['giustificare una decisione sul piano etico','justificar una decisión desde el punto de vista ético','La commissione deve giustificare la decisione sul piano etico.','La comisión debe justificar la decisión desde el punto de vista ético.'],
['considerare il punto di vista delle persone coinvolte','tener en cuenta el punto de vista de las personas implicadas','È necessario considerare il punto di vista delle persone coinvolte.','Es necesario tener en cuenta el punto de vista de las personas implicadas.'],
['distinguere l’intenzione dall’effetto concreto','distinguir la intención del efecto concreto','La valutazione distingue l’intenzione dall’effetto concreto.','La evaluación distingue la intención del efecto concreto.'],
['applicare un criterio di proporzionalità','aplicar un criterio de proporcionalidad','La misura dovrebbe applicare un criterio di proporzionalità.','La medida debería aplicar un criterio de proporcionalidad.'],
['assumersi la responsabilità delle conseguenze','asumir la responsabilidad de las consecuencias','Chi decide deve assumersi la responsabilità delle conseguenze.','Quien decide debe asumir la responsabilidad de las consecuencias.'],
['formulare un’obiezione fondata','formular una objeción fundamentada','La ricercatrice formula un’obiezione fondata.','La investigadora formula una objeción fundamentada.'],
['riconoscere i limiti di un principio generale','reconocer los límites de un principio general','Il testo riconosce i limiti del principio generale.','El texto reconoce los límites del principio general.'],
['trovare un equilibrio tra autonomia e tutela','encontrar un equilibrio entre autonomía y protección','La proposta cerca un equilibrio tra autonomia e tutela.','La propuesta busca un equilibrio entre autonomía y protección.'],
['sostenere una posizione con argomenti coerenti','defender una postura con argumentos coherentes','È importante sostenere una posizione con argomenti coerenti.','Es importante defender una postura con argumentos coherentes.']
],[
{t:'Lección 1: Principios en conflicto',o:'Comparar principios y reconocer conflictos entre valores.',g:'Mettere a confronto y riconoscere un conflitto describen análisis de tensiones.',f:[0,1],r:['it_b2_u38_v01']},
{t:'Lección 2: Consecuencias y justificación',o:'Evaluar consecuencias y justificar decisiones desde una perspectiva ética.',g:'Sul piano etico delimita el ámbito de evaluación.',f:[2,3],r:['it_b2_u38_v03']},
{t:'Lección 3: Perspectivas e intención',o:'Incluir perspectivas afectadas y distinguir intención de resultado.',g:'Considerare il punto di vista y distinguere A da B evitan simplificaciones.',f:[4,5],r:['it_b2_u38_v05']},
{t:'Lección 4: Proporcionalidad y responsabilidad',o:'Aplicar criterios proporcionales y asumir consecuencias.',g:'Applicare un criterio di y assumersi la responsabilità expresan juicio y obligación.',f:[6,7],r:['it_b2_u38_v07']},
{t:'Lección 5: Objeciones y síntesis',o:'Formular objeciones y defender posiciones con coherencia.',g:'Obiezione fondata y argomenti coerenti sostienen una argumentación matizada.',f:[8,9,10,11],r:['it_b2_u38_v09','it_b2_u38_v10']}
],[
['Explica cómo defenderías una decisión ética ante una objeción razonable.','Usa formulare un’obiezione fondata.','Per rispondere a un’obiezione fondata, chiarirei i principi adottati e valuterei se la decisione rispetta criteri di proporzionalità.'],
['Describe cómo equilibrarías autonomía individual y protección colectiva.','Usa trovare un equilibrio tra autonomia e tutela.','Per trovare un equilibrio tra autonomia e tutela, considererei i rischi concreti e limiterei gli interventi a ciò che risulta proporzionato.']
]);
const u40=make(40,'Traduzione, mediazione e comunicazione interculturale','Gestisci differenze linguistiche e culturali, spiegando concetti non equivalenti e adattando il messaggio senza alterarne il contenuto essenziale.','Per la traduzione: equivalenza funzionale, calco, falso amico, nota esplicativa. Per la mediazione: riformulare, esplicitare un riferimento, negoziare il significato. Il discorso indiretto e le subordinate concessive aiutano a riportare prospettive diverse.','Non cercare sempre una corrispondenza parola per parola. Distingui equivalenza di forma, funzione e registro; segnala quando una scelta comporta una perdita o un adattamento.',[
['individuare un falso amico','identificar un falso amigo','Il traduttore deve individuare un falso amico prima di scegliere l’equivalente.','El traductor debe identificar un falso amigo antes de elegir el equivalente.'],
['rendere esplicito un riferimento culturale','hacer explícita una referencia cultural','La nota rende esplicito un riferimento culturale poco noto.','La nota hace explícita una referencia cultural poco conocida.'],
['preservare il registro del testo di partenza','preservar el registro del texto de origen','La versione cerca di preservare il registro del testo di partenza.','La versión intenta preservar el registro del texto de origen.'],
['ricorrere a una parafrasi chiarificatrice','recurrir a una paráfrasis aclaratoria','In questo caso è preferibile ricorrere a una parafrasi chiarificatrice.','En este caso es preferible recurrir a una paráfrasis aclaratoria.'],
['negoziare il significato di un’espressione ambigua','negociar el significado de una expresión ambigua','Gli interlocutori devono negoziare il significato dell’espressione ambigua.','Los interlocutores deben negociar el significado de la expresión ambigua.'],
['evitare un calco poco naturale','evitar un calco poco natural','La revisione serve a evitare un calco poco naturale.','La revisión sirve para evitar un calco poco natural.'],
['adattare un messaggio al destinatario','adaptar un mensaje al destinatario','Il mediatore adatta il messaggio al destinatario.','El mediador adapta el mensaje al destinatario.'],
['segnalare una perdita di sfumatura','señalar una pérdida de matiz','La traduzione segnala una perdita di sfumatura.','La traducción señala una pérdida de matiz.'],
['distinguere l’equivalenza formale da quella funzionale','distinguir la equivalencia formal de la funcional','Il corso distingue l’equivalenza formale da quella funzionale.','El curso distingue la equivalencia formal de la funcional.'],
['mediare tra aspettative comunicative diverse','mediar entre expectativas comunicativas distintas','La consulente media tra aspettative comunicative diverse.','La consultora media entre expectativas comunicativas distintas.'],
['riformulare un concetto senza impoverirlo','reformular un concepto sin empobrecerlo','È possibile riformulare il concetto senza impoverirlo.','Es posible reformular el concepto sin empobrecerlo.'],
['chiarire i limiti di una scelta traduttiva','aclarar los límites de una elección traductora','Il traduttore chiarisce i limiti della scelta traduttiva.','El traductor aclara los límites de la elección traductora.']
],[
{t:'Lección 1: Equivalencias y falsos amigos',o:'Identificar falsos amigos y distinguir equivalencia de forma y función.',g:'Falso amico y equivalenza funzionale exigen analizar contexto y uso.',f:[0,1],r:['it_b2_u39_v01']},
{t:'Lección 2: Referencias y registro',o:'Explicitar referencias culturales y preservar el registro.',g:'Rendere esplicito y preservare il registro describen adaptación controlada.',f:[2,3],r:['it_b2_u39_v03']},
{t:'Lección 3: Paráfrasis y ambigüedad',o:'Reformular expresiones ambiguas sin imponer equivalencias literales.',g:'Ricorrere a una parafrasi y negoziare il significato facilitan comprensión.',f:[4,5],r:['it_b2_u39_v05']},
{t:'Lección 4: Destinatario y matices',o:'Adaptar mensajes y reconocer pérdidas de matiz.',g:'Adattare al destinatario y segnalare una perdita explicitan decisiones de mediación.',f:[6,7],r:['it_b2_u39_v07']},
{t:'Lección 5: Mediación crítica',o:'Distinguir equivalencias y justificar límites de decisiones traductoras.',g:'Senza impoverire y chiarire i limiti sostienen una mediación transparente.',f:[8,9,10,11],r:['it_b2_u39_v09','it_b2_u39_v10']}
],[
['Explica cómo traducirías una expresión cultural sin equivalente directo.','Usa rendere esplicito un riferimento culturale.','Quando manca un equivalente diretto, renderei esplicito il riferimento culturale e aggiungerei una breve spiegazione.'],
['Describe cómo informarías al lector sobre una pérdida de matiz.','Usa segnalare una perdita di sfumatura.','Se una scelta comporta una perdita di sfumatura, la segnalerei in una nota e spiegherei perché ho privilegiato l’equivalenza funzionale.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B2=root.GUARDI_CURRICULUM_BLOCKS.it.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B2['39-40']={units:[u39,u40]};
})(typeof window!=='undefined'?window:globalThis);
