/* German B1 curriculum batch U13-U15. Vocabulary verification remains explicitly pending. */
(function(root){
'use strict';
const DATA=[
{n:13,title:'Salud pública y prevención',desc:'Habla de hábitos saludables, prevención y servicios sanitarios; explica recomendaciones y comprende información sobre salud pública.',grammar:'Las recomendaciones pueden expresarse con sollte + infinitivo. La pasiva con werden destaca medidas y procesos. Damit introduce finalidad cuando cambia el sujeto; um ... zu se usa cuando el sujeto es el mismo.',trap:'Distingue um ... zu (mismo sujeto) de damit (sujeto igual o diferente). En la pasiva, werden se conjuga y el participio va al final.',v:[
['die Vorsorge','la prevención / atención preventiva','Regelmäßige Vorsorge kann Krankheiten früh erkennen.','La atención preventiva puede detectar enfermedades a tiempo.'],
['die Untersuchung, die Untersuchungen','el examen / reconocimiento','Vor der Untersuchung füllt man einen kurzen Fragebogen aus.','Antes del examen se rellena un breve cuestionario.'],
['die Ernährung','la alimentación','Eine ausgewogene Ernährung unterstützt die Gesundheit.','Una alimentación equilibrada favorece la salud.'],
['die Bewegung','la actividad física / movimiento','Ausreichend Bewegung tut Körper und Seele gut.','Hacer suficiente actividad física beneficia al cuerpo y a la mente.'],
['die Behandlung, die Behandlungen','el tratamiento','Die Behandlung beginnt nächste Woche.','El tratamiento comienza la próxima semana.'],
['die Krankenkasse, die Krankenkassen','el seguro médico','Die Krankenkasse übernimmt einen Teil der Kosten.','El seguro médico cubre una parte de los gastos.'],
['empfehlen','recomendar','Die Ärztin empfiehlt mir mehr Bewegung.','La médica me recomienda hacer más actividad física.'],
['vermeiden','evitar','Man sollte unnötigen Stress möglichst vermeiden.','Se debería evitar en lo posible el estrés innecesario.'],
['die Nebenwirkung, die Nebenwirkungen','el efecto secundario','Fragen Sie nach möglichen Nebenwirkungen des Medikaments.','Pregunte por los posibles efectos secundarios del medicamento.'],
['die Maßnahme, die Maßnahmen','la medida','Die Stadt plant Maßnahmen gegen Luftverschmutzung.','La ciudad planea medidas contra la contaminación del aire.'],
['sich erholen','recuperarse / descansar','Nach der Krankheit muss er sich noch erholen.','Después de la enfermedad todavía tiene que recuperarse.'],
['gesundheitsbewusst','consciente de la salud','Viele Menschen möchten gesundheitsbewusster leben.','Muchas personas quieren vivir de forma más saludable.']
],lessons:[
['Hábitos y bienestar','Describe hábitos que ayudan a mantener la salud física y mental.','Sollte + infinitivo expresa recomendaciones. Ausreichend y regelmäßig ayudan a precisar frecuencia y cantidad.'],
['Reconocimientos preventivos','Explica para qué sirven los exámenes y cómo prepararse.','Um ... zu expresa finalidad con el mismo sujeto. Eine Untersuchung durchführen y einen Fragebogen ausfüllen son colocaciones útiles.'],
['Tratamientos y seguros','Pregunta por tratamientos, cobertura y posibles efectos secundarios.','Nach etwas fragen rige dativo. Die Krankenkasse übernimmt Kosten; mögliche Nebenwirkungen debe aclararse con personal sanitario.'],
['Recomendaciones y medidas','Formula recomendaciones y describe medidas de prevención.','La pasiva con werden: Maßnahmen werden geplant. El participio va al final; sollte expresa consejo, no obligación absoluta.'],
['Recuperación y prevención','Explica cómo recuperarse y qué cambios pueden prevenir problemas.','Damit introduce finalidad cuando el sujeto cambia. Sich erholen es reflexivo; gesundheitsbewusst describe una actitud.']
]},
{n:14,title:'Migración, diversidad e integración',desc:'Habla de movilidad, diversidad cultural y adaptación; describe retos de integración y propone formas de convivencia respetuosa.',grammar:'Wechselpräpositionen rigen acusativo para dirección y dativo para ubicación. Relativas aportan información adicional. Konjunktiv II permite formular propuestas prudentes; sowohl ... als auch conecta elementos equivalentes.',trap:'Con an, auf, in y otras preposiciones de doble caso, pregunta wohin? (acusativo, dirección) o wo? (dativo, ubicación).',v:[
['die Migration','la migración','Migration hat viele persönliche und gesellschaftliche Gründe.','La migración tiene muchas razones personales y sociales.'],
['die Herkunft','el origen / procedencia','Die Herkunft sagt wenig über die Fähigkeiten eines Menschen aus.','El origen dice poco sobre las capacidades de una persona.'],
['die Vielfalt','la diversidad','Kulturelle Vielfalt kann eine Gesellschaft bereichern.','La diversidad cultural puede enriquecer una sociedad.'],
['die Integration','la integración','Integration gelingt besser, wenn alle Seiten mitwirken.','La integración funciona mejor cuando todas las partes colaboran.'],
['die Aufenthaltserlaubnis, die Aufenthaltserlaubnisse','el permiso de residencia','Für den Antrag braucht man eine gültige Aufenthaltserlaubnis.','Para la solicitud se necesita un permiso de residencia válido.'],
['die Sprachkenntnisse','los conocimientos lingüísticos','Gute Sprachkenntnisse erleichtern den Alltag.','Un buen conocimiento del idioma facilita la vida cotidiana.'],
['sich einleben','adaptarse / establecerse','Nach einigen Monaten hatte sie sich gut eingelebt.','Después de unos meses se había adaptado bien.'],
['die Diskriminierung','la discriminación','Diskriminierung muss klar benannt und verhindert werden.','La discriminación debe señalarse claramente y prevenirse.'],
['die Begegnung, die Begegnungen','el encuentro','Begegnungen schaffen Gelegenheiten zum gegenseitigen Lernen.','Los encuentros crean oportunidades para aprender mutuamente.'],
['gegenseitig','mutuo / recíproco','Gegenseitiger Respekt ist für das Zusammenleben wichtig.','El respeto mutuo es importante para la convivencia.'],
['die Unterstützung','el apoyo','Neue Familien benötigen manchmal praktische Unterstützung.','Las familias recién llegadas a veces necesitan apoyo práctico.'],
['teilhaben an + Dat.','participar en / tener parte en','Alle Menschen sollten am gesellschaftlichen Leben teilhaben können.','Todas las personas deberían poder participar en la vida social.']
],lessons:[
['Movilidad y motivos','Explica por qué las personas se trasladan y qué cambios implica.','Migration y Herkunft. Wegen suele introducir causas; las relativas permiten precisar personas y circunstancias.'],
['Llegada y trámites','Describe documentos y pasos habituales al instalarse en un lugar nuevo.','Aufenthaltserlaubnis. Para ubicación: in der Stadt (dativo); para dirección: in die Stadt (acusativo).'],
['Lengua y adaptación','Explica cómo el idioma facilita la vida cotidiana y la participación.','Sich einleben y Sprachkenntnisse. Teilhaben an + dativo expresa participación en una actividad o ámbito.'],
['Diversidad y convivencia','Habla de diversidad cultural, respeto y prevención de la discriminación.','Sowohl ... als auch conecta elementos equivalentes. Gegenseitig modifica acciones o relaciones recíprocas.'],
['Apoyo e integración','Propón medidas para facilitar la integración y los encuentros comunitarios.','Konjunktiv II suaviza propuestas: Es wäre hilfreich, wenn ... Die Begegnung mit + dativo describe contacto con otras personas.']
]},
{n:15,title:'Economía cotidiana y decisiones de consumo',desc:'Compara ofertas, planifica gastos y explica decisiones de compra teniendo en cuenta calidad, sostenibilidad y presupuesto.',grammar:'Comparativos y superlativos permiten evaluar opciones. Je ... desto ... expresa relación proporcional. La pasiva con werden destaca procesos; obwohl y trotzdem sirven para contrastar una ventaja y una limitación.',trap:'Je ... desto ... requiere dos partes: Je günstiger ein Produkt ist, desto genauer sollte man die Qualität prüfen.',v:[
['die Ausgabe, die Ausgaben','el gasto','Feste Ausgaben sollte man bei der Planung zuerst berücksichtigen.','Los gastos fijos deberían tenerse en cuenta primero al planificar.'],
['die Einnahme, die Einnahmen','el ingreso','Die monatlichen Einnahmen reichen für die Miete aus.','Los ingresos mensuales alcanzan para pagar el alquiler.'],
['das Budget, die Budgets','el presupuesto','Vor dem Einkauf lege ich ein festes Budget fest.','Antes de comprar establezco un presupuesto fijo.'],
['der Verbraucher, die Verbraucher','el consumidor','Verbraucher vergleichen häufig Preise im Internet.','Los consumidores suelen comparar precios en internet.'],
['die Qualität','la calidad','Die Qualität ist wichtiger als eine auffällige Verpackung.','La calidad es más importante que un empaque llamativo.'],
['nachhaltig','sostenible','Nachhaltige Produkte halten oft länger.','Los productos sostenibles suelen durar más.'],
['vergleichen','comparar','Vor dem Kauf sollte man mehrere Angebote vergleichen.','Antes de comprar se deberían comparar varias ofertas.'],
['sich leisten können','poder permitirse','Nicht jeder kann sich ein neues Gerät leisten.','No todo el mundo puede permitirse un aparato nuevo.'],
['der Rabatt, die Rabatte','el descuento','Der Rabatt gilt nur bis zum Monatsende.','El descuento solo es válido hasta fin de mes.'],
['die Rückgabe, die Rückgaben','la devolución','Laut den Geschäftsbedingungen ist eine Rückgabe innerhalb von vierzehn Tagen möglich.','Según las condiciones de compra, la devolución es posible dentro de catorce días.'],
['die Nachfrage','la demanda','Die Nachfrage nach gebrauchten Fahrrädern steigt.','La demanda de bicicletas usadas está aumentando.'],
['der Mangel, die Mängel','el defecto / la carencia','Bei einem Mangel kann man den Verkäufer kontaktieren.','Si hay un defecto, se puede contactar al vendedor.']
],lessons:[
['Ingresos y gastos','Describe ingresos regulares, gastos fijos y prioridades financieras.','Einnahmen und Ausgaben. Ausreichen für + acusativo expresa suficiencia; berücksichtigen significa tener en cuenta.'],
['Comparar productos','Compara ofertas según precio, calidad y duración.','Comparativo: günstiger als; superlativo: am günstigsten. Je ... desto ... conecta dos cambios relacionados.'],
['Comprar con criterio','Explica cómo decidir si una compra es necesaria y asequible.','Sich etwas leisten können lleva acusativo. Nachhaltig y Qualität ayudan a evaluar más que el precio.'],
['Derechos y devoluciones','Describe qué hacer ante un defecto y cómo solicitar una devolución.','Bei einem Mangel. La pasiva puede describir procedimientos: Die Ware wird zurückgenommen.'],
['Consumo responsable','Propón decisiones de consumo que equilibren presupuesto y sostenibilidad.','Obwohl introduce una concesión con verbo al final; trotzdem inicia una oración principal con inversión.']
]}
];
const groups=[[0,1,2],[3,4,5],[6,7],[8,9],[10,11]],types=['mc','order','translate_es_target','write'];
function makeVocab(n,rows){return rows.map((r,i)=>({id:'de_b1_u'+n+'_v'+String(i+1).padStart(2,'0'),target:r[0],esp:r[1],ex:r[2],exEsp:r[3],verification:{status:'not_checked',sources:[]}}));}
function makeExercise(word,type,words,tag,i){
 const base={vocabId:word.id,explanation:'Práctica B1; vocabulario pendiente de verificación editorial.'};
 if(type==='mc'){const d=words.filter(w=>w.id!==word.id);return {...base,type,prompt:tag+' Elige el significado de «'+word.target+'».',options:[word.esp,d[(i+2)%d.length].esp,d[(i+5)%d.length].esp],answer:0};}
 if(type==='order'){const correctOrder=word.ex.replace(/[.!?]$/,'').split(/\s+/);return {...base,type,prompt:tag+' Ordena las palabras para formar el ejemplo.',words:[...correctOrder].reverse(),correctOrder};}
 if(type==='translate_es_target')return {...base,type,prompt:tag+' Traduce al alemán: «'+word.exEsp+'».',answer:word.ex,answerLanguage:'de'};
 return {...base,type,prompt:tag+' Escribe una frase propia con «'+word.target+'» en un contexto realista.',hint:'Incluye una razón, un ejemplo o un detalle concreto.',modelAnswer:word.ex,answerLanguage:'de'};
}
function makeExercises(words,count,tag){return Array.from({length:count},(_,i)=>makeExercise(words[i%words.length],types[i%4],words,tag+' '+(i+1)+'.',i));}
const units=DATA.map(d=>{
 const vocab=makeVocab(d.n,d.v);let introduced=[];
 const lessons=d.lessons.map((spec,i)=>{
  const current=groups[i].map(index=>vocab[index].id),review=[...introduced],available=[...review,...current].map(id=>vocab.find(w=>w.id===id));
  const exercises=makeExercises(available,12,'Lección '+(i+1));introduced.push(...current);
  return {title:'Lección '+(i+1)+': '+spec[0],objective:spec[1],grammar:spec[2],vocabIds:current,reviewVocabIds:review,exercises};
 });
 return {unitNumber:d.n,id:'de_b1_u'+d.n,title:'Unidad '+d.n+': '+d.title,desc:d.desc,grammar:d.grammar,trap:{title:'Atención a la estructura',detail:d.trap},vocab,lessons,exercises:makeExercises(vocab,16,'Repaso de unidad')};
});
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.de=root.GUARDI_CURRICULUM_BLOCKS.de||{};
root.GUARDI_CURRICULUM_BLOCKS.de.B1=root.GUARDI_CURRICULUM_BLOCKS.de.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.de.B1['13-15']={units};
})(typeof window!=='undefined'?window:globalThis);
