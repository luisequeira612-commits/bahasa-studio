(function(root){
'use strict';
const build=(n,title,desc,grammar,trap,rows,defs,writes)=>{
 const vocab=rows.map((r,i)=>({id:'it_b2_u'+n+'_v'+String(i+1).padStart(2,'0'),target:r[0],esp:r[1],verification:{status:'not_checked',sources:[]}}));
 const make=(i,type,prefix)=>{const r=rows[i],v=vocab[i];if(type==='translate_es_target')return {vocabId:v.id,type,prompt:prefix+' Traduce al italiano: «'+r[3]+'».',answer:r[2],answerLanguage:'it',explanation:'Conserva el significado y el registro.'};if(type==='mc')return {vocabId:v.id,type,prompt:prefix+' ¿Qué significa «'+v.target+'»?',options:[v.esp,vocab[(i+1)%12].esp,vocab[(i+2)%12].esp],answer:0,explanation:'Interpreta la expresión en su contexto.'};if(type==='order'){const correctOrder=r[2].replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:v.id,type,prompt:prefix+' Ordena las palabras para expresar «'+v.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Reconstruye la frase italiana.'};}return {vocabId:v.id,type:'write',prompt:prefix+' '+writes[i-10][0],hint:writes[i-10][1],modelAnswer:writes[i-10][2],explanation:'Se aceptan formulaciones equivalentes correctas.'};};
 const lessons=defs.map(d=>({title:d.t,objective:d.o,grammar:d.g,vocabIds:d.f.map(i=>vocab[i].id),reviewVocabIds:d.r,exercises:[make(d.f[0],'translate_es_target','Práctica de lección.'),make(d.f[1]??d.f[0],'mc','Comprueba la comprensión.').type==='mc'?make(d.f[1]??d.f[0],'mc','Comprueba la comprensión.'):make(d.f[0],'mc','Comprueba la comprensión.')]}));
 const exercises=[...[0,1,2,3].map(i=>make(i,'translate_es_target','Ejercicio de unidad.')),...[4,5,6].map(i=>make(i,'mc','Selecciona la interpretación.')),...[7,8,9].map(i=>make(i,'order','Reconstruye la frase.')),...[10,11].map(i=>make(i,'write','Producción escrita.'))];
 return {unitNumber:n,id:'it_b2_u'+n,title,desc,grammar,trap,vocab,lessons,exercises};
};
const u15=build(15,'Economia, lavoro e trasformazioni del mercato','Analizza dinamiche economiche, condizioni di lavoro e trasformazioni produttive con lessico preciso e valutazioni caute.','Per descrivere tendenze: registrare un aumento/calo, incidere su, essere soggetto a. Per interpretare: fattore determinante, margine di crescita, potere d’acquisto. Il condizionale e formule come secondo le stime attenuano previsioni incerte.','Non confondere correlazione e causalità; specifica periodo, settore e indicatore quando descrivi una tendenza economica.',[
['registrare un aumento significativo','registrar un aumento significativo','Il settore ha registrato un aumento significativo degli investimenti.','El sector registró un aumento significativo de las inversiones.'],
['subire una contrazione della domanda','sufrir una contracción de la demanda','Le imprese hanno subito una contrazione della domanda.','Las empresas sufrieron una contracción de la demanda.'],
['incidere sul potere d’acquisto','repercutir en el poder adquisitivo','L’inflazione continua a incidere sul potere d’acquisto delle famiglie.','La inflación sigue repercutiendo en el poder adquisitivo de las familias.'],
['essere soggetto a forti oscillazioni','estar sujeto a fuertes fluctuaciones','Il prezzo dell’energia è soggetto a forti oscillazioni.','El precio de la energía está sujeto a fuertes fluctuaciones.'],
['ampliare il margine di crescita','ampliar el margen de crecimiento','L’innovazione può ampliare il margine di crescita dell’impresa.','La innovación puede ampliar el margen de crecimiento de la empresa.'],
['garantire condizioni di lavoro dignitose','garantizar condiciones laborales dignas','Le politiche pubbliche dovrebbero garantire condizioni di lavoro dignitose.','Las políticas públicas deberían garantizar condiciones laborales dignas.'],
['favorire la mobilità professionale','favorecer la movilidad profesional','La formazione continua favorisce la mobilità professionale.','La formación continua favorece la movilidad profesional.'],
['colmare la carenza di personale qualificato','cubrir la escasez de personal cualificado','Il programma intende colmare la carenza di personale qualificato.','El programa pretende cubrir la escasez de personal cualificado.'],
['diversificare le fonti di reddito','diversificar las fuentes de ingresos','Molte famiglie cercano di diversificare le fonti di reddito.','Muchas familias intentan diversificar las fuentes de ingresos.'],
['negoziare un adeguamento salariale','negociar un ajuste salarial','I dipendenti chiedono di negoziare un adeguamento salariale.','Los empleados piden negociar un ajuste salarial.'],
['risentire dell’andamento congiunturale','verse afectado por la evolución económica','Il comparto risente dell’andamento congiunturale.','El sector se ve afectado por la evolución económica.'],
['valutare la sostenibilità di un investimento','evaluar la viabilidad de una inversión','Prima di procedere, occorre valutare la sostenibilità dell’investimento.','Antes de proceder, hay que evaluar la viabilidad de la inversión.']
],[
{t:'Lección 1: Tendencias y demanda',o:'Describir aumentos, contracciones y variaciones de la demanda.',g:'Registrare un aumento y subire una contrazione describen cambios medibles.',f:[0,1],r:['it_b2_u14_v01']},
{t:'Lección 2: Precios y poder adquisitivo',o:'Explicar cómo los precios y la volatilidad afectan a hogares y sectores.',g:'Incidere su y essere soggetto a expresan impacto y exposición.',f:[2,3],r:['it_b2_u14_v03']},
{t:'Lección 3: Crecimiento y condiciones',o:'Analizar crecimiento empresarial y condiciones laborales.',g:'Ampliare il margine y garantire condizioni describen posibilidades y estándares.',f:[4,5],r:['it_b2_u14_v05']},
{t:'Lección 4: Formación y empleo',o:'Relacionar cualificación, movilidad y necesidades de personal.',g:'Favorire + sustantivo expresa facilitación; colmare una carenza indica respuesta a una falta.',f:[6,7],r:['it_b2_u14_v07']},
{t:'Lección 5: Ingresos y sostenibilidad',o:'Negociar remuneración y evaluar inversiones en contextos cambiantes.',g:'Risентire di indica verse afectado; valutare la sostenibilità exige criterios.',f:[8,9,10,11],r:['it_b2_u14_v09','it_b2_u14_v10']}
],[
['Explica cómo una empresa puede prepararse ante cambios de la demanda.','Usa essere soggetto a forti oscillazioni.','Poiché il mercato può essere soggetto a forti oscillazioni, l’impresa dovrebbe diversificare le attività e monitorare i costi.'],
['Describe qué factores analizarías antes de realizar una inversión.','Usa valutare la sostenibilità di un investimento.','Prima di valutare la sostenibilità di un investimento, esaminerei i costi, i rischi, i tempi di recupero e gli effetti sul personale.']
]);
const u16=build(16,'Salute pubblica, benessere e servizi','Descrivi servizi sanitari, prevenzione e benessere collettivo distinguendo evidenze, raccomandazioni e responsabilità istituzionali.','Per parlare di prevenzione: sottoporsi a controlli, aderire a uno screening, ridurre un fattore di rischio. Per i servizi: garantire l’assistenza, accedere alle cure, liste d’attesa. Le forme impersonali evitano prescrizioni individuali non fondate.','Distingui informazione generale da consiglio medico individuale; evita affermazioni assolute e indica quando un dato dipende da età, contesto o condizioni specifiche.',[
['garantire un accesso equo alle cure','garantizar un acceso equitativo a la atención sanitaria','Il sistema dovrebbe garantire un accesso equo alle cure.','El sistema debería garantizar un acceso equitativo a la atención sanitaria.'],
['sottoporsi a controlli periodici','someterse a revisiones periódicas','È consigliabile sottoporsi a controlli periodici secondo le indicazioni del medico.','Es recomendable someterse a revisiones periódicas según las indicaciones del médico.'],
['aderire a un programma di screening','participar en un programa de cribado','La campagna invita i cittadini ad aderire a un programma di screening.','La campaña invita a los ciudadanos a participar en un programa de cribado.'],
['ridurre un fattore di rischio','reducir un factor de riesgo','Le iniziative mirano a ridurre un fattore di rischio modificabile.','Las iniciativas pretenden reducir un factor de riesgo modificable.'],
['smaltire le liste d’attesa','reducir las listas de espera','La regione cerca di smaltire le liste d’attesa.','La región intenta reducir las listas de espera.'],
['potenziare i servizi territoriali','reforzar los servicios de proximidad','Il piano prevede di potenziare i servizi territoriali.','El plan prevé reforzar los servicios de proximidad.'],
['promuovere il benessere psicofisico','promover el bienestar psicofísico','La scuola promuove il benessere psicofisico degli studenti.','La escuela promueve el bienestar psicofísico de los estudiantes.'],
['fornire informazioni basate su evidenze','proporcionar información basada en evidencias','Le istituzioni devono fornire informazioni basate su evidenze.','Las instituciones deben proporcionar información basada en evidencias.'],
['prendersi cura della propria salute','cuidar de la propia salud','È importante prendersi cura della propria salute senza trascurare la prevenzione.','Es importante cuidar de la propia salud sin descuidar la prevención.'],
['affrontare una condizione in modo multidisciplinare','abordar una condición de manera multidisciplinar','Il centro affronta la condizione in modo multidisciplinare.','El centro aborda la condición de manera multidisciplinar.'],
['garantire la continuità assistenziale','garantizar la continuidad asistencial','Il servizio mira a garantire la continuità assistenziale.','El servicio pretende garantizar la continuidad asistencial.'],
['valutare l’efficacia di un intervento preventivo','evaluar la eficacia de una intervención preventiva','Lo studio valuta l’efficacia di un intervento preventivo.','El estudio evalúa la eficacia de una intervención preventiva.']
],[
{t:'Lección 1: Acceso y prevención',o:'Hablar de acceso equitativo y controles preventivos sin prescribir tratamientos.',g:'Garantire + sustantivo expresa una responsabilidad del sistema; sottoporsi a rige a.',f:[0,1],r:['it_b2_u15_v01']},
{t:'Lección 2: Programas y riesgos',o:'Describir programas de cribado y reducción de riesgos con lenguaje prudente.',g:'Aderire a indica participación; ridurre un fattore di rischio expresa prevención.',f:[2,3],r:['it_b2_u15_v03']},
{t:'Lección 3: Organización de servicios',o:'Explicar listas de espera y refuerzo de servicios territoriales.',g:'Smaltire le liste d’attesa y potenziare i servizi son colocaciones institucionales.',f:[4,5],r:['it_b2_u15_v05']},
{t:'Lección 4: Bienestar e información',o:'Promover bienestar y distinguir información basada en evidencias.',g:'Promuovere il benessere y basato su evidenze permiten formular mensajes generales.',f:[6,7],r:['it_b2_u15_v07']},
{t:'Lección 5: Atención integral',o:'Describir continuidad asistencial y evaluación de prevención.',g:'Prendersi cura di es pronominal; valutare l’efficacia di exige un criterio medible.',f:[8,9,10,11],r:['it_b2_u15_v09','it_b2_u15_v10']}
],[
['Explica cómo una comunidad puede mejorar la información sanitaria.','Usa fornire informazioni basate su evidenze.','Le istituzioni dovrebbero fornire informazioni basate su evidenze e chiarire i limiti dei dati disponibili.'],
['Describe cómo evaluarías un programa de prevención.','Usa valutare l’efficacia di un intervento preventivo.','Per valutare l’efficacia di un intervento preventivo, confronterei gli obiettivi, i risultati osservati e le caratteristiche della popolazione coinvolta.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B2=root.GUARDI_CURRICULUM_BLOCKS.it.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B2['15-16']={units:[u15,u16]};
})(typeof window!=='undefined'?window:globalThis);
