/* German B1 curriculum batch U22-U24. Vocabulary verification remains explicitly pending. */
(function(root){
'use strict';
const DATA=[
{n:22,title:'Prevención de riesgos y gestión de crisis',desc:'Comprende avisos públicos, describe medidas preventivas y coordina respuestas ante situaciones de emergencia.',grammar:'Imperativos formales e informales dan instrucciones: Bleiben Sie ruhig! Condicionales con falls describen escenarios. La pasiva permite comunicar procedimientos sin destacar al agente.',trap:'Falls introduce una subordinada con el verbo al final; en instrucciones formales, el verbo ocupa el inicio y el pronombre Sie va después.',v:[
['die Warnung, die Warnungen','la advertencia','Die Warnung vor dem Sturm wurde rechtzeitig veröffentlicht.','La advertencia sobre la tormenta se publicó a tiempo.'],
['der Notfall, die Notfälle','la emergencia','Im Notfall sollte man die Ruhe bewahren.','En caso de emergencia se debería mantener la calma.'],
['die Evakuierung, die Evakuierungen','la evacuación','Die Evakuierung des Gebäudes wurde geübt.','Se practicó la evacuación del edificio.'],
['die Schutzmaßnahme, die Schutzmaßnahmen','la medida de protección','Jede Schutzmaßnahme muss klar erklärt werden.','Cada medida de protección debe explicarse claramente.'],
['der Notruf, die Notrufe','la llamada de emergencia','Beim Notruf muss man den Standort genau nennen.','Al llamar a emergencias hay que indicar exactamente la ubicación.'],
['die Anlaufstelle, die Anlaufstellen','el centro de atención','Die Gemeinde richtet eine Anlaufstelle für Betroffene ein.','El municipio habilita un centro de atención para las personas afectadas.'],
['die Versorgungskette, die Versorgungsketten','la cadena de suministro','Eine stabile Versorgungskette ist in Krisenzeiten besonders wichtig.','Una cadena de suministro estable es especialmente importante durante las crisis.'],
['ausfallen','suspenderse / dejar de funcionar','Wenn der Strom ausfällt, bleibt das Gebäude geschlossen.','Si se corta la electricidad, el edificio permanece cerrado.'],
['vorsorglich','como medida preventiva','Die Schule hat vorsorglich alle Ausflüge abgesagt.','La escuela canceló preventivamente todas las excursiones.'],
['die Einsatzkraft, die Einsatzkräfte','el personal de emergencia','Die Einsatzkräfte arbeiten eng mit der Gemeinde zusammen.','El personal de emergencia trabaja en estrecha colaboración con el municipio.'],
['die Entwarnung','el aviso de que el peligro ha pasado','Nach der Entwarnung durften die Bewohner zurückkehren.','Tras el aviso de que el peligro había pasado, los residentes pudieron regresar.'],
['zuverlässig','fiable','In einer Krise sind zuverlässige Informationen entscheidend.','En una crisis, la información fiable es decisiva.']
],lessons:[
['Avisos y advertencias','Interpreta avisos públicos y explica riesgos de manera clara.','Warnung y Notfall. La pasiva presenta mensajes: Die Warnung wird veröffentlicht.'],
['Medidas preventivas','Describe medidas de protección y preparación antes de una crisis.','Schutzmaßnahme y vorsorglich. Falls introduce condiciones con verbo final.'],
['Emergencias y coordinación','Explica cómo pedir ayuda y comunicar información esencial.','Notruf y Einsatzkraft. Imperativo formal: Nennen Sie bitte ...; Bewahren Sie Ruhe!'],
['Servicios y continuidad','Describe cómo mantener servicios y apoyar a personas afectadas.','Anlaufstelle y Versorgungskette. La pasiva en pasado: Die Hilfe wurde organisiert.'],
['Evaluar una situación','Explica cuándo termina una emergencia y cómo comunicarlo.','Entwarnung y ausfallen. Oraciones temporales con nachdem sitúan el verbo al final.']
]},
{n:23,title:'Alimentación, producción y consumo responsable',desc:'Analiza el origen de los alimentos, compara formas de producción y argumenta decisiones de consumo sostenibles.',grammar:'Oraciones relativas especifican productos y procesos. wegen suele regir genitivo en el registro formal. Con während se contrastan procesos y hábitos.',trap:'Wegen des Preises usa genitivo en el registro formal; während puede funcionar como preposición con genitivo o como conjunción subordinante.',v:[
['die Herkunft, die Herkünfte','el origen','Die Herkunft der Zutaten ist auf dem Etikett angegeben.','El origen de los ingredientes aparece indicado en la etiqueta.'],
['der Anbau','el cultivo','Der regionale Anbau reduziert lange Transportwege.','El cultivo regional reduce los largos trayectos de transporte.'],
['die Lieferkette, die Lieferketten','la cadena de suministro','Kurze Lieferketten können lokale Betriebe stärken.','Las cadenas de suministro cortas pueden fortalecer los negocios locales.'],
['die Lebensmittelverschwendung','el desperdicio de alimentos','Lebensmittelverschwendung lässt sich durch gute Planung vermeiden.','El desperdicio de alimentos puede evitarse mediante una buena planificación.'],
['die Verpackung, die Verpackungen','el envase / embalaje','Viele Geschäfte bieten Produkte ohne zusätzliche Verpackung an.','Muchas tiendas ofrecen productos sin embalaje adicional.'],
['die Ernte, die Ernten','la cosecha','Die Ernte fällt wegen der Trockenheit geringer aus.','La cosecha es menor debido a la sequía.'],
['die Kennzeichnung, die Kennzeichnungen','el etiquetado','Eine klare Kennzeichnung erleichtert die Kaufentscheidung.','Un etiquetado claro facilita la decisión de compra.'],
['regional','regional','Regionale Produkte haben oft kürzere Transportwege.','Los productos regionales suelen tener trayectos de transporte más cortos.'],
['verarbeiten','procesar','Der Betrieb verarbeitet das Obst direkt vor Ort.','La empresa procesa la fruta directamente en el lugar.'],
['die Ressource, die Ressourcen','el recurso','Wasser ist eine wichtige Ressource für die Landwirtschaft.','El agua es un recurso importante para la agricultura.'],
['haltbar','duradero / que se conserva','Trockene Lebensmittel sind häufig lange haltbar.','Los alimentos secos suelen conservarse durante mucho tiempo.'],
['die Nachfrage','la demanda','Die Nachfrage nach saisonalen Produkten steigt.','La demanda de productos de temporada aumenta.']
],lessons:[
['Origen de los alimentos','Describe de dónde proceden los alimentos y cómo se producen.','Herkunft y Anbau. Relativas: Produkte, die aus der Region kommen.'],
['Transporte y distribución','Compara cadenas de suministro y sus efectos en productores y consumidores.','Lieferkette y regional. Wegen + genitivo expresa causa: wegen der Kosten.'],
['Desperdicio y conservación','Explica cómo reducir desperdicios y conservar alimentos.','Lebensmittelverschwendung y haltbar. lassen sich + infinitivo expresa posibilidad.'],
['Etiquetado y decisiones','Interpreta etiquetas y justifica decisiones de compra.','Kennzeichnung y Nachfrage. Während contrasta dos situaciones con verbo final si es conjunción.'],
['Recursos y producción','Argumenta cómo producir y consumir usando recursos responsablemente.','Ressource y verarbeiten. La pasiva y las relativas describen procesos y productos.']
]},
{n:24,title:'Derechos, normas y participación ciudadana',desc:'Explica normas públicas, reconoce derechos y responsabilidades y participa en conversaciones sobre decisiones colectivas.',grammar:'La pasiva con modal expresa obligaciones: Regeln müssen eingehalten werden. Relativas en genitivo aportan precisión: die Rechte, deren ... Konnektoren wie obwohl y deshalb estructuran argumentos.',trap:'En la pasiva con modal, el participio y werden aparecen al final: Die Regeln müssen beachtet werden. Obwohl introduce subordinada con verbo final.',v:[
['das Grundrecht, die Grundrechte','el derecho fundamental','Grundrechte schützen die Freiheit aller Menschen.','Los derechos fundamentales protegen la libertad de todas las personas.'],
['die Verpflichtung, die Verpflichtungen','la obligación','Mit jedem Recht ist auch eine Verpflichtung verbunden.','Cada derecho también conlleva una obligación.'],
['die Vorschrift, die Vorschriften','la norma / disposición','Die Vorschriften müssen für alle verständlich sein.','Las normas deben ser comprensibles para todos.'],
['die Beschwerde, die Beschwerden','la queja / reclamación','Die Beschwerde wurde von der zuständigen Stelle geprüft.','La reclamación fue examinada por la entidad competente.'],
['die Behörde, die Behörden','la autoridad / organismo público','Die Behörde informiert über das neue Verfahren.','La autoridad informa sobre el nuevo procedimiento.'],
['die Gleichbehandlung','la igualdad de trato','Gleichbehandlung ist ein wichtiges Prinzip im öffentlichen Dienst.','La igualdad de trato es un principio importante en el servicio público.'],
['der Widerspruch, die Widersprüche','la objeción / recurso','Gegen die Entscheidung kann man Widerspruch einlegen.','Se puede presentar un recurso contra la decisión.'],
['zuständig','competente / responsable','Für diese Frage ist eine andere Behörde zuständig.','Otro organismo es competente para esta cuestión.'],
['einhalten','cumplir / respetar','Alle Beteiligten müssen die vereinbarten Regeln einhalten.','Todas las personas implicadas deben cumplir las reglas acordadas.'],
['die Mitwirkung','la participación / colaboración','Die Mitwirkung der Bürgerinnen und Bürger ist erwünscht.','Se desea la participación de la ciudadanía.'],
['nachvollziehbar','comprensible / justificable','Die Gründe für eine Entscheidung sollten nachvollziehbar sein.','Los motivos de una decisión deberían ser comprensibles.'],
['der Anspruch, die Ansprüche','el derecho / pretensión','Jede Person hat Anspruch auf eine faire Behandlung.','Toda persona tiene derecho a un trato justo.']
],lessons:[
['Derechos y responsabilidades','Explica la relación entre derechos individuales y responsabilidades comunes.','Grundrecht y Verpflichtung. Obwohl introduce contraste con verbo al final.'],
['Normas y procedimientos','Describe reglas públicas y cómo se aplican.','Vorschrift y einhalten. Pasiva con modal: Regeln müssen beachtet werden.'],
['Organismos y competencias','Explica qué organismo atiende distintos asuntos públicos.','Behörde y zuständig. Relativas precisan funciones: die Stelle, die ...'],
['Quejas y recursos','Describe cómo presentar una reclamación y responder a una decisión.','Beschwerde y Widerspruch. gegen + acusativo; Anspruch auf + acusativo.'],
['Participación y transparencia','Argumenta por qué la participación y las decisiones comprensibles son importantes.','Mitwirkung y nachvollziehbar. La pasiva, deshalb y obwohl organizan argumentos.']
]}
];
const groups=[[0,1,2],[3,4,5],[6,7],[8,9],[10,11]],types=['mc','order','translate_es_target','write'];
function makeVocab(n,rows){return rows.map((r,i)=>({id:'de_b1_u'+n+'_v'+String(i+1).padStart(2,'0'),target:r[0],esp:r[1],ex:r[2],exEsp:r[3],verification:{status:'not_checked',sources:[]}}));}
function makeExercise(word,type,words,tag,i){
 const base={vocabId:word.id,explanation:'Práctica B1; vocabulario pendiente de verificación editorial.'};
 if(type==='mc'){const d=words.filter(w=>w.id!==word.id);return {...base,type,prompt:tag+' Elige el significado de «'+word.target+'».',options:[word.esp,d[(i+2)%d.length].esp,d[(i+5)%d.length].esp],answer:0};}
 if(type==='order'){const correctOrder=word.ex.replace(/[.!?]$/,'').split(/\s+/);const wordsShuffled=[...correctOrder].reverse();if(wordsShuffled.join(' ')===correctOrder.join(' '))wordsShuffled.push(wordsShuffled.shift());return {...base,type,prompt:tag+' Ordena las palabras para formar el ejemplo.',words:wordsShuffled,correctOrder};}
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
root.GUARDI_CURRICULUM_BLOCKS.de.B1['22-24']={units};
})(typeof window!=='undefined'?window:globalThis);
