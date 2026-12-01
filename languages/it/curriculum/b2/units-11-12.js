(function(root){
'use strict';
const make=(n,title,desc,grammar,trap,rows,defs,writes)=>{
 const vocab=rows.map((r,i)=>({id:'it_b2_u'+n+'_v'+String(i+1).padStart(2,'0'),target:r[0],esp:r[1],verification:{status:'not_checked',sources:[]}}));
 const mk=(i,type,prefix)=>{const r=rows[i],v=vocab[i];if(type==='translate_es_target')return {vocabId:v.id,type,prompt:prefix+' Traduce al italiano: «'+r[3]+'».',answer:r[2],answerLanguage:'it',explanation:'Mantén el sentido y el registro del original.'};if(type==='mc')return {vocabId:v.id,type,prompt:prefix+' ¿Qué significa «'+v.target+'»?',options:[v.esp,vocab[(i+1)%12].esp,vocab[(i+2)%12].esp],answer:0,explanation:'El contexto precisa el significado.'};if(type==='order'){const correctOrder=r[2].replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:v.id,type,prompt:prefix+' Ordena las palabras para expresar «'+v.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Reconstruye la frase.'};}return {vocabId:v.id,type:'write',prompt:prefix+' '+writes[i-10][0],hint:writes[i-10][1],modelAnswer:writes[i-10][2],explanation:'Se aceptan respuestas equivalentes correctas.'};};
 const lessons=defs.map(d=>({title:d.t,objective:d.o,grammar:d.g,vocabIds:d.f.map(i=>vocab[i].id),reviewVocabIds:d.r,exercises:[mk(d.f[0],'translate_es_target','Práctica de lección.'),mk(d.f[1]??d.f[0],'mc','Comprueba la comprensión.').type==='mc'?mk(d.f[1]??d.f[0],'mc','Comprueba la comprensión.'):mk(d.f[0],'mc','Comprueba la comprensión.')]}));
 const exercises=[...[0,1,2,3].map(i=>mk(i,'translate_es_target','Ejercicio de unidad.')),...[4,5,6].map(i=>mk(i,'mc','Selecciona la interpretación.')),...[7,8,9].map(i=>mk(i,'order','Reconstruye la frase.')),...[10,11].map(i=>mk(i,'write','Producción escrita.'))];
 return {unitNumber:n,id:'it_b2_u'+n,title,desc,grammar,trap,vocab,lessons,exercises};
};
const u11=make(11,'Comunicazione professionale e negoziazione','Gestisci proposte, riunioni, rapporti di lavoro e negoziazioni, esprimendo obiettivi e dissenso con precisione.','Per proporre: proporrei di, sarebbe opportuno. Per negoziare: trovare un accordo, venire incontro a, a patto che. Per definire responsabilità: farsi carico di, attenersi a, dare seguito a. Il condizionale attenua le richieste senza renderle vaghe.','Distingui un impegno concreto da una disponibilità generica. In una negoziazione esplicita chi fa cosa, entro quando e a quali condizioni.',[
['definire le priorità operative','definir las prioridades operativas','Prima della riunione occorre definire le priorità operative.','Antes de la reunión hay que definir las prioridades operativas.'],
['assumersi un incarico specifico','asumir una tarea específica','Mi sono assunto un incarico specifico nel gruppo di lavoro.','Asumí una tarea específica en el equipo de trabajo.'],
['presentare una proposta articolata','presentar una propuesta detallada','La consulente ha presentato una proposta articolata.','La consultora presentó una propuesta detallada.'],
['negoziare una scadenza realistica','negociar un plazo realista','Dobbiamo negoziare una scadenza realistica con il cliente.','Debemos negociar un plazo realista con el cliente.'],
['raggiungere un accordo vincolante','alcanzar un acuerdo vinculante','Le parti hanno raggiunto un accordo vincolante.','Las partes alcanzaron un acuerdo vinculante.'],
['dare seguito a un impegno preso','dar seguimiento a un compromiso adquirido','L’ufficio darà seguito all’impegno preso.','La oficina dará seguimiento al compromiso adquirido.'],
['distribuire le responsabilità in modo equo','distribuir las responsabilidades de manera justa','Il coordinatore deve distribuire le responsabilità in modo equo.','El coordinador debe distribuir las responsabilidades de manera justa.'],
['rispettare una procedura concordata','respetar un procedimiento acordado','Tutti devono rispettare la procedura concordata.','Todos deben respetar el procedimiento acordado.'],
['venire incontro alle esigenze di entrambe le parti','atender las necesidades de ambas partes','La soluzione cerca di venire incontro alle esigenze di entrambe le parti.','La solución intenta atender las necesidades de ambas partes.'],
['chiarire i margini di negoziazione','aclarar los márgenes de negociación','Prima di iniziare, bisogna chiarire i margini di negoziazione.','Antes de empezar, hay que aclarar los márgenes de negociación.'],
['formalizzare un’intesa per iscritto','formalizar un entendimiento por escrito','Le parti hanno deciso di formalizzare l’intesa per iscritto.','Las partes decidieron formalizar el entendimiento por escrito.'],
['monitorare l’attuazione di un accordo','supervisar la aplicación de un acuerdo','Un gruppo indipendente monitorerà l’attuazione dell’accordo.','Un grupo independiente supervisará la aplicación del acuerdo.']
],[
{t:'Lección 1: Prioridades y responsabilidades',o:'Definir tareas y asignar responsabilidades de forma precisa.',g:'Occuparsi di y farsi carico di expresan responsabilidad; incarico especifica la tarea.',f:[0,1],r:['it_b2_u10_v01']},
{t:'Lección 2: Presentar propuestas',o:'Presentar propuestas articuladas y justificar plazos realistas.',g:'Proporrei di + infinitivo atenúa; occorre che + congiuntivo formula una necesidad.',f:[2,3],r:['it_b2_u10_v03']},
{t:'Lección 3: Alcanzar acuerdos',o:'Negociar compromisos y distinguir acuerdos vinculantes de propuestas.',g:'A patto che + congiuntivo expresa condición; raggiungere un accordo presenta el resultado.',f:[4,5],r:['it_b2_u10_v05']},
{t:'Lección 4: Procedimientos y equidad',o:'Distribuir responsabilidades y respetar procedimientos acordados.',g:'In modo equo expresa criterio de distribución; attenersi a indica cumplimiento.',f:[6,7],r:['it_b2_u10_v07']},
{t:'Lección 5: Formalizar y supervisar',o:'Atender necesidades, formalizar acuerdos y comprobar su aplicación.',g:'Venire incontro a expresa adaptación; monitorare l’attuazione indica seguimiento.',f:[8,9,10,11],r:['it_b2_u10_v09','it_b2_u10_v10']}
],[
['Explica cómo asegurarías que un acuerdo se cumpla.','Usa monitorare l’attuazione di un accordo.','Per garantire il rispetto degli impegni, un gruppo indipendente dovrebbe monitorare l’attuazione dell’accordo e riferire eventuali ritardi.'],
['Describe cómo prepararías una negociación equilibrada.','Usa venire incontro alle esigenze di entrambe le parti.','Una soluzione efficace dovrebbe venire incontro alle esigenze di entrambe le parti e definire responsabilità e scadenze verificabili.']
]);
const u12=make(12,'Istruzione, apprendimento e conoscenza','Descrivi percorsi formativi, metodi di ricerca e processi di apprendimento, valutandone risultati e limiti.','Per descrivere processi: acquisire competenze, consolidare conoscenze, colmare lacune. Per valutare: misurare l’efficacia, verificare i risultati, trarre indicazioni. Il lessico accademico distingue dati, interpretazioni, metodo e conclusioni.','Non confondere memorizzazione e competenza. Un risultato misurabile va interpretato alla luce degli obiettivi, del campione e del metodo usato.',[
['acquisire competenze trasferibili','adquirir competencias transferibles','Il corso aiuta ad acquisire competenze trasferibili.','El curso ayuda a adquirir competencias transferibles.'],
['consolidare le conoscenze pregresse','consolidar los conocimientos previos','Gli esercizi servono a consolidare le conoscenze pregresse.','Los ejercicios sirven para consolidar los conocimientos previos.'],
['colmare una lacuna formativa','cubrir una carencia formativa','Il programma mira a colmare una lacuna formativa.','El programa pretende cubrir una carencia formativa.'],
['valutare l’efficacia di un metodo','evaluar la eficacia de un método','Lo studio valuta l’efficacia di un metodo didattico.','El estudio evalúa la eficacia de un método didáctico.'],
['favorire l’apprendimento autonomo','favorecer el aprendizaje autónomo','La piattaforma dovrebbe favorire l’apprendimento autonomo.','La plataforma debería favorecer el aprendizaje autónomo.'],
['sviluppare capacità di analisi critica','desarrollar capacidades de análisis crítico','Il laboratorio sviluppa capacità di analisi critica.','El laboratorio desarrolla capacidades de análisis crítico.'],
['verificare il raggiungimento degli obiettivi','comprobar el logro de los objetivos','Il docente verifica il raggiungimento degli obiettivi.','El docente comprueba el logro de los objetivos.'],
['interpretare i risultati alla luce del metodo','interpretar los resultados a la luz del método','I risultati vanno interpretati alla luce del metodo adottato.','Los resultados deben interpretarse a la luz del método utilizado.'],
['distinguere la padronanza dalla semplice familiarità','distinguir el dominio del simple conocimiento','La prova distingue la padronanza dalla semplice familiarità con il tema.','La prueba distingue el dominio del simple conocimiento del tema.'],
['trasferire una competenza a contesti nuovi','transferir una competencia a contextos nuevos','Gli studenti imparano a trasferire una competenza a contesti nuovi.','Los estudiantes aprenden a transferir una competencia a contextos nuevos.'],
['individuare i fattori che ostacolano il progresso','identificar los factores que dificultan el progreso','La ricerca individua i fattori che ostacolano il progresso.','La investigación identifica los factores que dificultan el progreso.'],
['trarre indicazioni utili dai risultati','extraer orientaciones útiles de los resultados','Il gruppo ha tratto indicazioni utili dai risultati.','El grupo extrajo orientaciones útiles de los resultados.']
],[
{t:'Lección 1: Competencias y conocimientos',o:'Distinguir adquisición de competencias y consolidación de conocimientos.',g:'Acquisire y consolidare describen fases distintas del aprendizaje.',f:[0,1],r:['it_b2_u11_v01']},
{t:'Lección 2: Necesidades formativas',o:'Identificar lagunas y proponer itinerarios de aprendizaje autónomo.',g:'Colmare una lacuna y favorire l’apprendimento expresan intervención y finalidad.',f:[2,3],r:['it_b2_u11_v03']},
{t:'Lección 3: Métodos y pensamiento crítico',o:'Valorar métodos y desarrollar análisis crítico.',g:'Valutare l’efficacia di y sviluppare capacità di expresan evaluación y desarrollo.',f:[4,5],r:['it_b2_u11_v05']},
{t:'Lección 4: Resultados y objetivos',o:'Comprobar objetivos e interpretar resultados teniendo en cuenta el método.',g:'Vanno interpretati expresa obligación impersonal; alla luce di introduce el criterio.',f:[6,7],r:['it_b2_u11_v07']},
{t:'Lección 5: Transferencia y síntesis',o:'Transferir competencias y extraer orientaciones útiles de una investigación.',g:'Trasferire a describe aplicación a otro contexto; trarre indicazioni resume el aprendizaje.',f:[8,9,10,11],r:['it_b2_u11_v09','it_b2_u11_v10']}
],[
['Explica por qué una competencia debe poder usarse en contextos diferentes.','Usa trasferire una competenza a contesti nuovi.','La capacità di trasferire una competenza a contesti nuovi dimostra che l’apprendimento non si limita alla memorizzazione.'],
['Describe cómo interpretarías los resultados de una evaluación.','Usa interpretare i risultati alla luce del metodo.','Per interpretare i risultati alla luce del metodo, confronterei gli obiettivi iniziali, il campione e i criteri di valutazione.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B2=root.GUARDI_CURRICULUM_BLOCKS.it.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B2['11-12']={units:[u11,u12]};
})(typeof window!=='undefined'?window:globalThis);
