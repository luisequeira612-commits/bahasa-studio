(function(root){
'use strict';
const mkUnit=(n,title,desc,grammar,trap,rows,defs,writes)=>{
 const vocab=rows.map((r,i)=>({id:'it_b2_u'+n+'_v'+String(i+1).padStart(2,'0'),target:r[0],esp:r[1],verification:{status:'not_checked',sources:[]}}));
 const ex=(i,type,p)=>{const r=rows[i],v=vocab[i];if(type==='translate_es_target')return {vocabId:v.id,type,prompt:p+' Traduce al italiano: «'+r[3]+'».',answer:r[2],answerLanguage:'it',explanation:'Conserva el sentido del original.'};if(type==='mc')return {vocabId:v.id,type,prompt:p+' ¿Qué expresa «'+v.target+'»?',options:[v.esp,vocab[(i+1)%12].esp,vocab[(i+2)%12].esp],answer:0,explanation:'El contexto determina la opción correcta.'};if(type==='order'){const correctOrder=r[2].replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:v.id,type,prompt:p+' Ordena las palabras para expresar «'+v.esp+'».',words:[...correctOrder].reverse(),correctOrder,explanation:'Reconstruye la frase italiana.'};}return {vocabId:v.id,type:'write',prompt:p+' '+writes[i-10][0],hint:writes[i-10][1],modelAnswer:writes[i-10][2],explanation:'Se admiten alternativas equivalentes.'};};
 const lessons=defs.map(d=>({title:d.t,objective:d.o,grammar:d.g,vocabIds:d.f.map(i=>vocab[i].id),reviewVocabIds:d.r,exercises:[ex(d.f[0],'translate_es_target','Práctica de lección.'),ex(d.f[1]??d.f[0],'mc','Comprueba la comprensión.').type==='mc'?ex(d.f[1]??d.f[0],'mc','Comprueba la comprensión.'):ex(d.f[0],'mc','Comprueba la comprensión.')]}));
 const exercises=[...[0,1,2,3].map(i=>ex(i,'translate_es_target','Ejercicio de unidad.')),...[4,5,6].map(i=>ex(i,'mc','Selecciona la interpretación.')),...[7,8,9].map(i=>ex(i,'order','Reconstruye la frase.')),...[10,11].map(i=>ex(i,'write','Producción escrita.'))];
 return {unitNumber:n,id:'it_b2_u'+n,title,desc,grammar,trap,vocab,lessons,exercises};
};
const u13=mkUnit(13,'Tecnologia, innovazione e società','Valuta opportunità e rischi dell’innovazione, descrivendo conseguenze sociali e scelte di progettazione.','Il lessico distingue diffusione, adozione, accessibilità, tutela dei dati e responsabilità. Le costruzioni impersonali aiutano a discutere tendenze senza attribuire intenzioni non dimostrate.','Non confondere innovazione con progresso automatico: considera accesso, costi, impatto, sicurezza e gruppi esclusi.',[
['colmare il divario digitale','reducir la brecha digital','Il progetto mira a colmare il divario digitale nelle aree rurali.','El proyecto pretende reducir la brecha digital en las zonas rurales.'],
['tutelare la riservatezza degli utenti','proteger la privacidad de los usuarios','La piattaforma deve tutelare la riservatezza degli utenti.','La plataforma debe proteger la privacidad de los usuarios.'],
['garantire l’interoperabilità dei sistemi','garantizar la interoperabilidad de los sistemas','Lo standard garantisce l’interoperabilità dei sistemi.','El estándar garantiza la interoperabilidad de los sistemas.'],
['valutare l’impatto di un’innovazione','evaluar el impacto de una innovación','Occorre valutare l’impatto di un’innovazione prima di adottarla.','Hay que evaluar el impacto de una innovación antes de adoptarla.'],
['rendere un servizio accessibile a tutti','hacer un servicio accesible para todos','La riforma intende rendere il servizio accessibile a tutti.','La reforma pretende hacer el servicio accesible para todos.'],
['prevenire un uso improprio dei dati','prevenir un uso indebido de los datos','Le regole servono a prevenire un uso improprio dei dati.','Las normas sirven para prevenir un uso indebido de los datos.'],
['introdurre una tecnologia su larga scala','introducir una tecnología a gran escala','L’azienda introdurrà la tecnologia su larga scala.','La empresa introducirá la tecnología a gran escala.'],
['ridurre la dipendenza da un fornitore','reducir la dependencia de un proveedor','L’ente vuole ridurre la dipendenza da un fornitore unico.','La entidad quiere reducir la dependencia de un proveedor único.'],
['valutare i rischi prima della diffusione','evaluar los riesgos antes de la difusión','Il comitato valuta i rischi prima della diffusione.','El comité evalúa los riesgos antes de la difusión.'],
['promuovere un’adozione responsabile','promover una adopción responsable','La campagna promuove un’adozione responsabile degli strumenti digitali.','La campaña promueve una adopción responsable de las herramientas digitales.'],
['coinvolgere gli utenti nella progettazione','involucrar a los usuarios en el diseño','Il gruppo coinvolge gli utenti nella progettazione del servizio.','El grupo involucra a los usuarios en el diseño del servicio.'],
['mitigare le conseguenze indesiderate','mitigar las consecuencias no deseadas','Il piano prevede misure per mitigare le conseguenze indesiderate.','El plan prevé medidas para mitigar las consecuencias no deseadas.']
],[
{t:'Lección 1: Acceso e inclusión',o:'Describir desigualdades de acceso y medidas para reducirlas.',g:'Colmare un divario expresa reducción de desigualdad; rendere accessibile indica inclusión.',f:[0,1],r:['it_b2_u12_v01']},
{t:'Lección 2: Sistemas y garantías',o:'Explicar interoperabilidad y protección de información personal.',g:'Garantire y tutelare expresan obligaciones institucionales.',f:[2,3],r:['it_b2_u12_v03']},
{t:'Lección 3: Evaluar impactos',o:'Valorar una innovación antes de aplicarla a gran escala.',g:'Prima di + infinitivo ordena evaluación y adopción.',f:[4,5],r:['it_b2_u12_v05']},
{t:'Lección 4: Dependencias y riesgos',o:'Analizar proveedores, riesgos y consecuencias de una implantación amplia.',g:'Ridurre la dipendenza y valutare i rischi describen gestión preventiva.',f:[6,7],r:['it_b2_u12_v07']},
{t:'Lección 5: Innovación responsable',o:'Incluir usuarios y mitigar efectos adversos.',g:'Coinvolgere qualcuno in qualcosa y mitigare le conseguenze expresan participación y prevención.',f:[8,9,10,11],r:['it_b2_u12_v09','it_b2_u12_v10']}
],[
['Describe cómo se puede introducir una herramienta nueva de forma responsable.','Usa promuovere un’adozione responsabile.','Per promuovere un’adozione responsabile, occorre informare gli utenti, valutare i rischi e prevedere assistenza adeguata.'],
['Explica por qué los usuarios deberían participar en el diseño.','Usa coinvolgere gli utenti nella progettazione.','Coinvolgere gli utenti nella progettazione permette di individuare esigenze concrete e ridurre gli ostacoli all’accessibilità.']
]);
const u14=mkUnit(14,'Media, informazione e opinione pubblica','Esamina la credibilità delle notizie, la costruzione delle narrazioni pubbliche e la circolazione di informazioni fuorvianti.','Distinzione tra cronaca, commento, fonte primaria e fonte secondaria. Per attribuire: secondo la ricostruzione, stando a, come emerge da. Per verificare: risalire alla fonte, confrontare le versioni, contestualizzare un dato.','Una notizia molto condivisa non è necessariamente verificata. Controlla provenienza, data, contesto, conferme indipendenti e differenza tra fatto e commento.',[
['verificare la provenienza di una notizia','verificar la procedencia de una noticia','La redazione verifica la provenienza di una notizia prima di pubblicarla.','La redacción verifica la procedencia de una noticia antes de publicarla.'],
['risalire alla fonte primaria','rastrear la fuente primaria','Il giornalista è riuscito a risalire alla fonte primaria.','El periodista logró rastrear la fuente primaria.'],
['contestualizzare un dato fuori contesto','contextualizar un dato descontextualizado','Il rapporto contestualizza un dato fuori contesto.','El informe contextualiza un dato descontextualizado.'],
['confrontare versioni discordanti','comparar versiones contradictorias','Gli investigatori confrontano versioni discordanti del fatto.','Los investigadores comparan versiones contradictorias del hecho.'],
['distinguere il resoconto dal commento','distinguir el relato del comentario','Il lettore dovrebbe distinguere il resoconto dal commento.','El lector debería distinguir el relato del comentario.'],
['diffondere un’informazione fuorviante','difundir información engañosa','Un titolo ambiguo può diffondere un’informazione fuorviante.','Un titular ambiguo puede difundir información engañosa.'],
['correggere una ricostruzione inesatta','corregir una reconstrucción inexacta','La testata ha corretto una ricostruzione inesatta.','El medio corrigió una reconstrucción inexacta.'],
['attribuire correttamente una dichiarazione','atribuir correctamente una declaración','L’articolo attribuisce correttamente la dichiarazione al suo autore.','El artículo atribuye correctamente la declaración a su autor.'],
['valutare l’indipendenza di una fonte','evaluar la independencia de una fuente','Prima di citare il dato, occorre valutare l’indipendenza della fonte.','Antes de citar el dato, hay que evaluar la independencia de la fuente.'],
['riconoscere una manipolazione dell’immagine','reconocer una manipulación de la imagen','Gli strumenti digitali aiutano a riconoscere una manipolazione dell’immagine.','Las herramientas digitales ayudan a reconocer una manipulación de la imagen.'],
['ricostruire il contesto di una dichiarazione','reconstruir el contexto de una declaración','La verifica ricostruisce il contesto della dichiarazione.','La verificación reconstruye el contexto de la declaración.'],
['rettificare un’informazione pubblicata','rectificar una información publicada','La redazione ha deciso di rettificare un’informazione pubblicata.','La redacción decidió rectificar una información publicada.']
],[
{t:'Lección 1: Procedencia y fuentes',o:'Rastrear información hasta su origen y evaluar la calidad de las fuentes.',g:'Risalire a y provenienza di permiten identificar el origen.',f:[0,1],r:['it_b2_u13_v01']},
{t:'Lección 2: Contexto y contraste',o:'Contextualizar datos y comparar versiones diferentes.',g:'Confrontare A con B expresa contraste entre versiones.',f:[2,3],r:['it_b2_u13_v03']},
{t:'Lección 3: Hechos y comentarios',o:'Separar información factual de interpretación editorial.',g:'Distinguere tra marca categorías; attribuire correttamente indica responsabilidad.',f:[4,5],r:['it_b2_u13_v05']},
{t:'Lección 4: Corrección y verificación',o:'Corregir errores y detectar manipulaciones.',g:'Riconoscere y correggere describen detección y reparación.',f:[6,7],r:['it_b2_u13_v07']},
{t:'Lección 5: Credibilidad pública',o:'Evaluar independencia, reconstruir contexto y rectificar errores publicados.',g:'Occorre + infinitivo formula una necesidad; rettificare indica corrección pública.',f:[8,9,10,11],r:['it_b2_u13_v09','it_b2_u13_v10']}
],[
['Explica qué harías antes de compartir una noticia dudosa.','Usa verificare la provenienza di una notizia.','Prima di condividere una notizia dubbia, verificherei la provenienza e confronterei le informazioni con fonti indipendenti.'],
['Describe cómo debería actuar un medio si publica un dato incorrecto.','Usa rettificare un’informazione pubblicata.','Se il dato risultasse errato, la redazione dovrebbe rettificare l’informazione pubblicata e spiegare il contesto della correzione.']
]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B2=root.GUARDI_CURRICULUM_BLOCKS.it.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.it.B2['13-14']={units:[u13,u14]};
})(typeof window!=='undefined'?window:globalThis);
