(function(root){
'use strict';
const make=(n,title,desc,grammar,trap,rows,defs,writes)=>{
 const vocab=rows.map((r,i)=>({id:'it_b2_u'+n+'_v'+String(i+1).padStart(2,'0'),target:r[0],esp:r[1],verification:{status:'not_checked',sources:[]}}));
 const ex=(i,type,p)=>{const r=rows[i],v=vocab[i];if(type==='translate_es_target')return {vocabId:v.id,type,prompt:p+' Traduce al italiano: «'+r[3]+'».',answer:r[2],answerLanguage:'it',explanation:'Mantén el significado y el registro.'};if(type==='mc')return {vocabId:v.id,type,prompt:p+' ¿Qué significa «'+v.target+'»?',options:[v.esp,vocab[(i+1)%12].esp,vocab[(i+2)%12].esp],answer:0,explanation:'El contexto permite elegir el sentido preciso.'};if(type==='order'){const correctOrder=r[2].replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:v.id,type,prompt:p+' Ordena las palabras para expresar «'+v.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Reconstruye la frase italiana.'};}return {vocabId:v.id,type:'write',prompt:p+' '+writes[i-10][0],hint:writes[i-10][1],modelAnswer:writes[i-10][2],explanation:'Se admiten reformulaciones equivalentes.'};};
 const lessons=defs.map(d=>({title:d.t,objective:d.o,grammar:d.g,vocabIds:d.f.map(i=>vocab[i].id),reviewVocabIds:d.r,exercises:[ex(d.f[0],'translate_es_target','Práctica de lección.'),ex(d.f[1]??d.f[0],'mc','Comprueba la comprensión.').type==='mc'?ex(d.f[1]??d.f[0],'mc','Comprueba la comprensión.'):ex(d.f[0],'mc','Comprueba la comprensión.')]}));
 const exercises=[...[0,1,2,3].map(i=>ex(i,'translate_es_target','Ejercicio de unidad.')),...[4,5,6].map(i=>ex(i,'mc','Selecciona la interpretación.')),...[7,8,9].map(i=>ex(i,'order','Reconstruye la frase.')),...[10,11].map(i=>ex(i,'write','Producción escrita.'))];
 return {unitNumber:n,id:'it_b2_u'+n,title,desc,grammar,trap,vocab,lessons,exercises};
};
const u29=make(29,'Finanza personale e decisioni economiche','Descrivi strumenti finanziari quotidiani, pianificazione del bilancio e valutazione dei rischi senza confondere informazione generale e consulenza individuale.','Per il bilancio: entrate, uscite, risparmio, spese impreviste. Per gli strumenti: tasso d’interesse, commissione, liquidità, indebitamento. Per valutare: confrontare condizioni, leggere le clausole, stimare la capacità di rimborso.','Non presentare rendimenti come garantiti né raccomandare prodotti specifici. Distingui rischio, costo, orizzonte temporale e situazione individuale.',[
['tenere sotto controllo le spese ricorrenti','mantener bajo control los gastos recurrentes','Un bilancio mensile aiuta a tenere sotto controllo le spese ricorrenti.','Un presupuesto mensual ayuda a mantener bajo control los gastos recurrentes.'],
['accantonare una somma per le emergenze','reservar una cantidad para emergencias','È prudente accantonare una somma per le emergenze.','Es prudente reservar una cantidad para emergencias.'],
['confrontare il costo complessivo di un prestito','comparar el coste total de un préstamo','Prima di firmare, bisogna confrontare il costo complessivo del prestito.','Antes de firmar, hay que comparar el coste total del préstamo.'],
['valutare la propria capacità di rimborso','evaluar la propia capacidad de reembolso','La banca valuta la capacità di rimborso del richiedente.','El banco evalúa la capacidad de reembolso del solicitante.'],
['considerare il tasso d’interesse effettivo','tener en cuenta el tipo de interés efectivo','Il confronto dovrebbe considerare il tasso d’interesse effettivo.','La comparación debería tener en cuenta el tipo de interés efectivo.'],
['leggere attentamente le clausole contrattuali','leer atentamente las cláusulas contractuales','È importante leggere attentamente le clausole contrattuali.','Es importante leer atentamente las cláusulas contractuales.'],
['integrare il reddito con attività secondarie','complementar los ingresos con actividades secundarias','Alcune famiglie cercano di diversificare le fonti di reddito.','Algunas familias intentan complementar los ingresos con actividades secundarias.'],
['evitare un indebitamento eccessivo','evitar un endeudamiento excesivo','Una pianificazione attenta aiuta a evitare un indebitamento eccessivo.','Una planificación cuidadosa ayuda a evitar un endeudamiento excesivo.'],
['mantenere una riserva di liquidità','mantener una reserva de liquidez','L’impresa mantiene una riserva di liquidità per gli imprevisti.','La empresa mantiene una reserva de liquidez para imprevistos.'],
['stimare le spese nel medio periodo','estimar los gastos a medio plazo','Il piano consente di stimare le spese nel medio periodo.','El plan permite estimar los gastos a medio plazo.'],
['distinguere il rendimento atteso dal rischio assunto','distinguir el rendimiento esperado del riesgo asumido','Chi investe dovrebbe distinguere il rendimento atteso dal rischio assunto.','Quien invierte debería distinguir el rendimiento esperado del riesgo asumido.'],
['verificare le condizioni prima di sottoscrivere un servizio','comprobar las condiciones antes de contratar un servicio','Occorre verificare le condizioni prima di sottoscrivere un servizio.','Hay que comprobar las condiciones antes de contratar un servicio.']
],[
{t:'Lección 1: Presupuesto y emergencias',o:'Organizar gastos y reservar recursos para imprevistos.',g:'Tenere sotto controllo y accantonare una somma describen planificación financiera.',f:[0,1],r:['it_b2_u28_v01']},
{t:'Lección 2: Préstamos y capacidad',o:'Comparar costes y valorar capacidad de reembolso.',g:'Costo complessivo incluye cargos; capacità di rimborso depende de ingresos y obligaciones.',f:[2,3],r:['it_b2_u28_v03']},
{t:'Lección 3: Intereses y contratos',o:'Interpretar tipos de interés y cláusulas contractuales.',g:'Tasso effettivo y clausole contrattuali requieren lectura contextual.',f:[4,5],r:['it_b2_u28_v05']},
{t:'Lección 4: Ingresos y endeudamiento',o:'Diversificar ingresos y evitar endeudamiento excesivo.',g:'Diversificare le fonti y evitare un indebitamento expresan gestión de riesgo.',f:[6,7],r:['it_b2_u28_v07']},
{t:'Lección 5: Liquidez y riesgo',o:'Estimar gastos y distinguir rendimiento esperado de riesgo.',g:'Nel medio periodo fija horizonte; distinguere A da B evita falsas equivalencias.',f:[8,9,10,11],r:['it_b2_u28_v09','it_b2_u28_v10']}
],[
['Explica cómo prepararías un presupuesto para gastos inesperados.','Usa mantenere una riserva di liquidità.','Per affrontare spese impreviste, manterrei una riserva di liquidità e aggiornerei regolarmente il bilancio familiare.'],
['Describe qué comprobarías antes de contratar un producto financiero.','Usa verificare le condizioni prima di sottoscrivere un servizio.','Prima di sottoscrivere un servizio finanziario, verificherei costi, rischi, durata, clausole e condizioni di recesso.']
]);
const u30=make(30,'Amministrazione pubblica e servizi ai cittadini','Descrivi procedure amministrative, servizi digitali e responsabilità pubbliche, valutando trasparenza, accessibilità ed efficienza.','Per le procedure: presentare un’istanza, allegare documentazione, rispettare una scadenza. Per i servizi: sportello, piattaforma digitale, identità digitale. Per valutare: tempi di risposta, semplificazione, accessibilità.','Non confondere la disponibilità online con l’accessibilità effettiva. Considera competenze digitali, alternative assistite, protezione dei dati e chiarezza delle procedure.',[
['presentare un’istanza agli uffici competenti','presentar una solicitud ante las oficinas competentes','Il cittadino può presentare un’istanza agli uffici competenti.','El ciudadano puede presentar una solicitud ante las oficinas competentes.'],
['allegare la documentazione richiesta','adjuntar la documentación requerida','La domanda deve allegare la documentazione richiesta.','La solicitud debe adjuntar la documentación requerida.'],
['rispettare una scadenza amministrativa','respetar un plazo administrativo','È necessario rispettare la scadenza amministrativa.','Es necesario respetar el plazo administrativo.'],
['semplificare l’accesso ai servizi pubblici','simplificar el acceso a los servicios públicos','La riforma intende semplificare l’accesso ai servizi pubblici.','La reforma pretende simplificar el acceso a los servicios públicos.'],
['garantire un’alternativa allo sportello digitale','garantizar una alternativa a la ventanilla digital','L’ente deve garantire un’alternativa allo sportello digitale.','La entidad debe garantizar una alternativa a la ventanilla digital.'],
['ridurre i tempi di risposta','reducir los tiempos de respuesta','Il nuovo sistema dovrebbe ridurre i tempi di risposta.','El nuevo sistema debería reducir los tiempos de respuesta.'],
['proteggere i dati personali dei richiedenti','proteger los datos personales de los solicitantes','La piattaforma deve proteggere i dati personali dei richiedenti.','La plataforma debe proteger los datos personales de los solicitantes.'],
['rendere comprensibili le istruzioni operative','hacer comprensibles las instrucciones operativas','Gli uffici devono rendere comprensibili le istruzioni operative.','Las oficinas deben hacer comprensibles las instrucciones operativas.'],
['monitorare la qualità dei servizi erogati','supervisar la calidad de los servicios prestados','Il comune monitora la qualità dei servizi erogati.','El municipio supervisa la calidad de los servicios prestados.'],
['fornire assistenza a chi incontra difficoltà','proporcionar asistencia a quien encuentra dificultades','Il personale fornisce assistenza a chi incontra difficoltà.','El personal proporciona asistencia a quien encuentra dificultades.'],
['garantire la continuità dei servizi essenziali','garantizar la continuidad de los servicios esenciales','Il piano garantisce la continuità dei servizi essenziali.','El plan garantiza la continuidad de los servicios esenciales.'],
['valutare l’efficienza di una procedura','evaluar la eficiencia de un procedimiento','La revisione valuta l’efficienza della procedura amministrativa.','La revisión evalúa la eficiencia del procedimiento administrativo.']
],[
{t:'Lección 1: Solicitudes y documentos',o:'Describir cómo presentar solicitudes y adjuntar documentación.',g:'Presentare un’istanza y allegare documentazione son verbos típicos de procedimientos.',f:[0,1],r:['it_b2_u29_v01']},
{t:'Lección 2: Plazos y acceso',o:'Hablar de plazos y simplificación del acceso a servicios.',g:'Rispettare una scadenza y semplificare l’accesso precisan obligación y objetivo.',f:[2,3],r:['it_b2_u29_v03']},
{t:'Lección 3: Canales y respuesta',o:'Comparar canales digitales y alternativas asistidas.',g:'Alternativa allo sportello y tempi di risposta describen acceso y rendimiento.',f:[4,5],r:['it_b2_u29_v05']},
{t:'Lección 4: Datos e instrucciones',o:'Explicar protección de datos y claridad de instrucciones.',g:'Proteggere i dati y rendere comprensibili describen salvaguardas y comunicación.',f:[6,7],r:['it_b2_u29_v07']},
{t:'Lección 5: Calidad y continuidad',o:'Evaluar calidad, asistencia y continuidad de los servicios.',g:'Monitorare la qualità y valutare l’efficienza son procesos de mejora.',f:[8,9,10,11],r:['it_b2_u29_v09','it_b2_u29_v10']}
],[
['Explica cómo harías un servicio público más accesible.','Usa fornire assistenza a chi incontra difficoltà.','Per rendere il servizio più accessibile, fornirei assistenza a chi incontra difficoltà e manterrei canali alternativi a quello digitale.'],
['Describe cómo medirías la calidad de un procedimiento administrativo.','Usa valutare l’efficienza di una procedura.','Per valutare l’efficienza di una procedura, misurerei i tempi di risposta, il numero di passaggi e la chiarezza delle istruzioni.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B2=root.GUARDI_CURRICULUM_BLOCKS.it.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B2['29-30']={units:[u29,u30]};
})(typeof window!=='undefined'?window:globalThis);
