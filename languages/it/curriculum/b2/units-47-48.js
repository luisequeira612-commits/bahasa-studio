(function(root){
'use strict';
const make=(n,title,desc,grammar,trap,rows,defs,writes)=>{
 const vocab=rows.map((r,i)=>({id:'it_b2_u'+n+'_v'+String(i+1).padStart(2,'0'),target:r[0],esp:r[1],verification:{status:'not_checked',sources:[]}}));
 const ex=(i,type,p)=>{const r=rows[i],v=vocab[i];if(type==='translate_es_target')return {vocabId:v.id,type,prompt:p+' Traduce al italiano: «'+r[3]+'».',answer:r[2],answerLanguage:'it',explanation:'Mantén el sentido y la relación lógica.'};if(type==='mc')return {vocabId:v.id,type,prompt:p+' ¿Qué significa «'+v.target+'»?',options:[v.esp,vocab[(i+1)%12].esp,vocab[(i+2)%12].esp],answer:0,explanation:'La expresión se interpreta en contexto.'};if(type==='order'){const correctOrder=r[2].replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:v.id,type,prompt:p+' Ordena las palabras para expresar «'+v.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Reconstruye la frase italiana.'};}return {vocabId:v.id,type:'write',prompt:p+' '+writes[i-10][0],hint:writes[i-10][1],modelAnswer:writes[i-10][2],explanation:'Se aceptan alternativas equivalentes y bien argumentadas.'};};
 const lessons=defs.map(d=>({title:d.t,objective:d.o,grammar:d.g,vocabIds:d.f.map(i=>vocab[i].id),reviewVocabIds:d.r,exercises:[ex(d.f[0],'translate_es_target','Práctica de lección.'),ex(d.f[1]??d.f[0],'mc','Comprueba la comprensión.').type==='mc'?ex(d.f[1]??d.f[0],'mc','Comprueba la comprensión.'):ex(d.f[0],'mc','Comprueba la comprensión.')]}));
 const exercises=[...[0,1,2,3].map(i=>ex(i,'translate_es_target','Ejercicio de unidad.')),...[4,5,6].map(i=>ex(i,'mc','Selecciona la interpretación.')),...[7,8,9].map(i=>ex(i,'order','Reconstruye la frase.')),...[10,11].map(i=>ex(i,'write','Producción escrita.'))];
 return {unitNumber:n,id:'it_b2_u'+n,title,desc,grammar,trap,vocab,lessons,exercises};
};
const u47=make(47,'Comunicazione organizzativa e gestione del cambiamento','Gestisci comunicazione interna, trasformazioni organizzative e resistenze al cambiamento con messaggi chiari e partecipazione strutturata.','Per il cambiamento: piano di transizione, obiettivi condivisi, resistenza, accompagnamento. Per la comunicazione: trasmettere le ragioni, raccogliere riscontri, chiarire le responsabilità. Le causali e finali collegano decisioni e conseguenze.','Non interpretare ogni resistenza come ostilità: può segnalare rischi, costi o informazioni mancanti. Distingui comunicazione unidirezionale e coinvolgimento reale.',[
['comunicare le ragioni di una trasformazione','comunicar las razones de una transformación','La direzione deve comunicare le ragioni della trasformazione.','La dirección debe comunicar las razones de la transformación.'],
['raccogliere riscontri da chi è coinvolto','recabar comentarios de quienes están implicados','Il gruppo raccoglie riscontri da chi è coinvolto.','El grupo recaba comentarios de quienes están implicados.'],
['accompagnare il personale durante la transizione','acompañar al personal durante la transición','Il piano accompagna il personale durante la transizione.','El plan acompaña al personal durante la transición.'],
['chiarire le responsabilità operative','aclarar las responsabilidades operativas','Il coordinatore chiarisce le responsabilità operative.','El coordinador aclara las responsabilidades operativas.'],
['individuare le cause della resistenza al cambiamento','identificar las causas de la resistencia al cambio','La consultazione individua le cause della resistenza al cambiamento.','La consulta identifica las causas de la resistencia al cambio.'],
['definire obiettivi condivisi e misurabili','definir objetivos compartidos y medibles','Il gruppo definisce obiettivi condivisi e misurabili.','El grupo define objetivos compartidos y medibles.'],
['coordinare le attività tra reparti diversi','coordinar las actividades entre distintos departamentos','La responsabile coordina le attività tra reparti diversi.','La responsable coordina las actividades entre distintos departamentos.'],
['ridurre l’incertezza attraverso aggiornamenti regolari','reducir la incertidumbre mediante actualizaciones periódicas','Gli aggiornamenti regolari riducono l’incertezza.','Las actualizaciones periódicas reducen la incertidumbre.'],
['valutare l’impatto del cambiamento sui processi','evaluar el impacto del cambio en los procesos','L’audit valuta l’impatto del cambiamento sui processi.','La auditoría evalúa el impacto del cambio en los procesos.'],
['favorire l’adesione a una nuova procedura','favorecer la aceptación de un nuevo procedimiento','La formazione favorisce l’adesione alla nuova procedura.','La formación favorece la aceptación del nuevo procedimiento.'],
['prevedere un periodo di adattamento','prever un periodo de adaptación','Il progetto prevede un periodo di adattamento.','El proyecto prevé un periodo de adaptación.'],
['verificare se gli obiettivi siano stati raggiunti','comprobar si se han alcanzado los objetivos','La revisione verifica se gli obiettivi siano stati raggiunti.','La revisión comprueba si se han alcanzado los objetivos.']
],[
{t:'Lección 1: Razones y participación',o:'Explicar motivos del cambio y recoger aportaciones de los implicados.',g:'Comunicare le ragioni y raccogliere riscontri conectan explicación y escucha.',f:[0,1],r:['it_b2_u46_v01']},
{t:'Lección 2: Acompañamiento y roles',o:'Describir apoyo durante la transición y responsabilidades operativas.',g:'Accompagnare durante y chiarire le responsabilità organizan la ejecución.',f:[2,3],r:['it_b2_u46_v03']},
{t:'Lección 3: Resistencia y objetivos',o:'Identificar causas de resistencia y definir metas compartidas.',g:'Individuare le cause y definire obiettivi permiten tratar objeciones con datos.',f:[4,5],r:['it_b2_u46_v05']},
{t:'Lección 4: Coordinación y certidumbre',o:'Coordinar departamentos y reducir incertidumbre con actualizaciones.',g:'Tra reparti diversi y attraverso aggiornamenti precisan coordinación y medio.',f:[6,7],r:['it_b2_u46_v07']},
{t:'Lección 5: Evaluación y adaptación',o:'Medir impactos, favorecer aceptación y comprobar objetivos.',g:'Valutare l’impatto y verificare se + congiuntivo permiten seguimiento.',f:[8,9,10,11],r:['it_b2_u46_v09','it_b2_u46_v10']}
],[
['Explica cómo reducirías la resistencia a un cambio organizativo.','Usa individuare le cause della resistenza al cambiamento.','Per ridurre la resistenza al cambiamento, cercherei di individuare le cause e coinvolgere il personale nella definizione delle soluzioni.'],
['Describe cómo comprobarías si una transformación ha dado resultados.','Usa verificare se gli obiettivi siano stati raggiunti.','Per verificare se gli obiettivi siano stati raggiunti, confronterei gli indicatori iniziali con i risultati osservati dopo il periodo di adattamento.']
]);
const u48=make(48,'Progettazione, innovazione e valutazione dei progetti','Descrivi la progettazione di iniziative complesse, la gestione dei rischi e la valutazione dei risultati rispetto a obiettivi e risorse.','Per i progetti: ambito, traguardo intermedio, dipendenza, indicatore di risultato. Per gestire: assegnare risorse, monitorare scostamenti, rivedere le priorità. Il condizionale formula raccomandazioni; le subordinate finali esplicitano gli obiettivi.','Non confondere attività completate con risultati ottenuti. Collega ogni indicatore a un obiettivo e considera costi, tempi, qualità e benefici per i destinatari.',[
['definire l’ambito di un progetto','definir el alcance de un proyecto','Il gruppo definisce l’ambito del progetto prima di assegnare le risorse.','El grupo define el alcance del proyecto antes de asignar los recursos.'],
['stabilire traguardi intermedi verificabili','establecer hitos intermedios verificables','Il piano stabilisce traguardi intermedi verificabili.','El plan establece hitos intermedios verificables.'],
['assegnare le risorse in modo proporzionato','asignar los recursos de manera proporcional','Il responsabile assegna le risorse in modo proporzionato.','El responsable asigna los recursos de manera proporcional.'],
['monitorare gli scostamenti rispetto al piano','supervisar las desviaciones respecto al plan','Il gruppo monitora gli scostamenti rispetto al piano.','El grupo supervisa las desviaciones respecto al plan.'],
['rivedere le priorità alla luce dei risultati','revisar las prioridades a la luz de los resultados','La direzione rivede le priorità alla luce dei risultati.','La dirección revisa las prioridades a la luz de los resultados.'],
['misurare i benefici per i destinatari','medir los beneficios para los destinatarios','La valutazione misura i benefici per i destinatari.','La evaluación mide los beneficios para los destinatarios.'],
['individuare una dipendenza critica','identificar una dependencia crítica','L’analisi individua una dipendenza critica tra le attività.','El análisis identifica una dependencia crítica entre las actividades.'],
['gestire i rischi prima che si concretizzino','gestionar los riesgos antes de que se materialicen','Il piano gestisce i rischi prima che si concretizzino.','El plan gestiona los riesgos antes de que se materialicen.'],
['confrontare i risultati con gli obiettivi iniziali','comparar los resultados con los objetivos iniciales','Il rapporto confronta i risultati con gli obiettivi iniziali.','El informe compara los resultados con los objetivos iniciales.'],
['documentare le decisioni e le modifiche apportate','documentar las decisiones y los cambios realizados','Il coordinatore documenta le decisioni e le modifiche apportate.','El coordinador documenta las decisiones y los cambios realizados.'],
['valutare il rapporto tra costi e benefici','evaluar la relación entre costes y beneficios','La commissione valuta il rapporto tra costi e benefici.','La comisión evalúa la relación entre costes y beneficios.'],
['trarre indicazioni per i progetti successivi','extraer orientaciones para los proyectos siguientes','Il gruppo trae indicazioni per i progetti successivi.','El grupo extrae orientaciones para los proyectos siguientes.']
],[
{t:'Lección 1: Alcance y metas',o:'Definir el alcance y establecer hitos verificables.',g:'Definire l’ambito y stabilire traguardi organizan alcance y seguimiento.',f:[0,1],r:['it_b2_u47_v01']},
{t:'Lección 2: Recursos y desviaciones',o:'Asignar recursos y detectar desviaciones respecto al plan.',g:'In modo proporzionato y rispetto al piano precisan criterios y referencia.',f:[2,3],r:['it_b2_u47_v03']},
{t:'Lección 3: Prioridades y beneficios',o:'Revisar prioridades y medir beneficios para destinatarios.',g:'Alla luce dei risultati introduce revisión basada en evidencia.',f:[4,5],r:['it_b2_u47_v05']},
{t:'Lección 4: Dependencias y riesgos',o:'Identificar dependencias críticas y gestionar riesgos preventivamente.',g:'Prima che + congiuntivo indica prevención anterior a un posible evento.',f:[6,7],r:['it_b2_u47_v07']},
{t:'Lección 5: Evaluación y aprendizaje',o:'Comparar resultados, documentar cambios y extraer orientaciones.',g:'Confrontare con y trarre indicazioni conectan evaluación y mejora continua.',f:[8,9,10,11],r:['it_b2_u47_v09','it_b2_u47_v10']}
],[
['Explica cómo sabrías si un proyecto ha cumplido su propósito.','Usa confrontare i risultati con gli obiettivi iniziali.','Per capire se il progetto ha raggiunto il suo scopo, confronterei i risultati con gli obiettivi iniziali e misurerei i benefici per i destinatari.'],
['Describe cómo aprovecharías los aprendizajes de un proyecto terminado.','Usa trarre indicazioni per i progetti successivi.','Dopo la valutazione, il gruppo dovrebbe documentare le decisioni e trarre indicazioni per i progetti successivi.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B2=root.GUARDI_CURRICULUM_BLOCKS.it.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B2['47-48']={units:[u47,u48]};
})(typeof window!=='undefined'?window:globalThis);
