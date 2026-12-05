/* German B1 curriculum batch U16-U18. Vocabulary verification remains explicitly pending. */
(function(root){
'use strict';
const DATA=[
{n:16,title:'Vivienda y vida en el vecindario',desc:'Describe viviendas, compara opciones de alquiler y conversa sobre convivencia, servicios y mejoras en el barrio.',grammar:'Relativas con preposición precisan lugares y objetos: das Haus, in dem ...; der Nachbar, mit dem ... Los verbos con preposición mantienen su régimen: sich kümmern um + Akk., teilnehmen an + Dat. Infinitivos con zu expresan planes y necesidades.',trap:'La preposición determina el caso del pronombre relativo: in dem (dativo, ubicación), in das (acusativo, dirección).',v:[
['die Unterkunft, die Unterkünfte','el alojamiento','Die Unterkunft liegt in der Nähe des Bahnhofs.','El alojamiento está cerca de la estación.'],
['die Miete, die Mieten','el alquiler','Die Miete ist in den letzten Jahren gestiegen.','El alquiler ha subido en los últimos años.'],
['der Mietvertrag, die Mietverträge','el contrato de alquiler','Vor der Unterschrift sollte man den Mietvertrag genau lesen.','Antes de firmar se debería leer detenidamente el contrato de alquiler.'],
['die Nebenkosten','los gastos adicionales','Die Nebenkosten sind in diesem Angebot nicht enthalten.','Los gastos adicionales no están incluidos en esta oferta.'],
['der Vermieter, die Vermieter','el arrendador / propietario','Der Vermieter lässt die Heizung reparieren.','El propietario manda reparar la calefacción.'],
['die Hausordnung, die Hausordnungen','el reglamento del edificio','Alle Bewohner müssen die Hausordnung beachten.','Todos los residentes deben respetar el reglamento del edificio.'],
['die Nachbarschaft','el vecindario','In unserer Nachbarschaft gibt es einen kleinen Park.','En nuestro vecindario hay un pequeño parque.'],
['sich kümmern um + Akk.','ocuparse de','Die Hausverwaltung kümmert sich um die Reparatur.','La administración del edificio se ocupa de la reparación.'],
['die Einrichtung, die Einrichtungen','el mobiliario / instalación','Die Wohnung wird ohne Einrichtung vermietet.','El apartamento se alquila sin muebles.'],
['der Mangel, die Mängel','el defecto','Einen Mangel sollte man dem Vermieter schriftlich melden.','Un defecto se debería comunicar por escrito al propietario.'],
['die Besichtigung, die Besichtigungen','la visita / inspección','Für Samstag wurde eine Besichtigung vereinbart.','Se acordó una visita para el sábado.'],
['bezahlbar','asequible','Eine bezahlbare Wohnung zu finden ist nicht einfach.','Encontrar una vivienda asequible no es fácil.']
],lessons:[
['Buscar vivienda','Describe una vivienda y explica qué características son importantes.','Unterkunft y Einrichtung. Las relativas precisan objetos: eine Wohnung, die ...; in der Nähe von + dativo indica proximidad.'],
['Alquiler y contrato','Compara alquileres y explica qué revisar antes de firmar.','Miete, Mietvertrag y Nebenkosten. Vor + dativo puede indicar anterioridad; genau lesen recomienda revisar los detalles.'],
['Derechos y responsabilidades','Explica responsabilidades del propietario y de quienes alquilan.','Sich kümmern um + acusativo. Einen Mangel melden; lassen + infinitivo describe que alguien encarga una reparación.'],
['Convivencia vecinal','Habla de normas, ruidos y acuerdos para convivir.','Hausordnung y Nachbarschaft. Rücksicht nehmen auf + acusativo significa tener consideración por alguien o algo.'],
['Mejoras del barrio','Propón mejoras para que el vecindario sea más cómodo y accesible.','Konjunktiv II formula propuestas: Es wäre sinnvoll, ... Infinitivo con zu: Es ist wichtig, die Wege zu verbessern.']
]},
{n:17,title:'Movilidad, transporte y turismo responsable',desc:'Compara medios de transporte, organiza desplazamientos y explica cómo viajar de forma segura y respetuosa con el entorno.',grammar:'Con damit se expresa finalidad cuando el sujeto puede cambiar; um ... zu se usa con el mismo sujeto. Adverbios como deshalb, daher y trotzdem conectan oraciones principales con inversión. Verbos separables conservan el prefijo al final en infinitivo y participio.',trap:'En una subordinada con damit, el verbo conjugado va al final. En una principal con deshalb, el verbo va inmediatamente después del conector.',v:[
['die Verbindung, die Verbindungen','la conexión / enlace','Die Verbindung zwischen den beiden Städten ist zuverlässig.','La conexión entre las dos ciudades es fiable.'],
['die Verspätung, die Verspätungen','el retraso','Wegen einer Verspätung habe ich den Anschluss verpasst.','Debido a un retraso perdí el enlace.'],
['der Fahrplan, die Fahrpläne','el horario de transporte','Den aktuellen Fahrplan findet man online.','El horario actualizado se encuentra en internet.'],
['umsteigen','hacer transbordo','In Leipzig müssen wir in einen anderen Zug umsteigen.','En Leipzig tenemos que hacer transbordo a otro tren.'],
['die Fahrkarte, die Fahrkarten','el billete','Die Fahrkarte gilt für alle Busse im Stadtgebiet.','El billete es válido para todos los autobuses de la ciudad.'],
['die Strecke, die Strecken','el trayecto / recorrido','Diese Strecke kann man bequem mit dem Fahrrad fahren.','Este trayecto se puede recorrer cómodamente en bicicleta.'],
['die Umweltbelastung','el impacto ambiental','Bahnreisen verursachen oft weniger Umweltbelastung als Autofahrten.','Los viajes en tren suelen causar menos impacto ambiental que los viajes en automóvil.'],
['die Unterkunft, die Unterkünfte','el alojamiento','Wir suchen eine Unterkunft, die mit öffentlichen Verkehrsmitteln erreichbar ist.','Buscamos un alojamiento al que se pueda llegar en transporte público.'],
['reservieren','reservar','Ich möchte zwei Plätze im Nachtzug reservieren.','Quiero reservar dos plazas en el tren nocturno.'],
['die Reiseversicherung, die Reiseversicherungen','el seguro de viaje','Vor einer längeren Reise prüfe ich meine Reiseversicherung.','Antes de un viaje largo reviso mi seguro de viaje.'],
['sich verspäten','retrasarse','Der Bus hat sich wegen des Verkehrs verspätet.','El autobús se retrasó debido al tráfico.'],
['rücksichtsvoll','considerado / respetuoso','Reisende sollten sich anderen Fahrgästen gegenüber rücksichtsvoll verhalten.','Los viajeros deberían comportarse de manera considerada con los demás pasajeros.']
],lessons:[
['Elegir una conexión','Compara rutas y medios de transporte según duración y comodidad.','Verbindung, Strecke y Fahrplan. Mit + dativo expresa el medio: mit dem Zug; deshalb conecta una causa con su consecuencia.'],
['Resolver retrasos y transbordos','Explica qué hacer si pierdes un enlace o cambia el horario.','Sich verspäten y umsteigen. Wegen + genitivo expresa causa; trotzdem introduce un contraste en oración principal.'],
['Planificar un viaje','Organiza billetes, reservas y alojamiento para un desplazamiento.','Reservieren y Fahrkarte. Relativas describen servicios: ein Hotel, das ...; erreichbar sein indica accesibilidad.'],
['Viajar con responsabilidad','Compara el impacto ambiental y propone alternativas sostenibles.','Umweltbelastung. Damit expresa finalidad con cambio de sujeto; um ... zu cuando el sujeto es el mismo.'],
['Convivir durante el viaje','Formula recomendaciones para respetar a otros pasajeros y visitantes.','Rücksichtsvoll y sich verhalten. Gegenüber + dativo señala hacia quién se dirige una actitud.']
]},
{n:18,title:'Generaciones y convivencia familiar',desc:'Habla de relaciones entre generaciones, cambios en la vida familiar y maneras de resolver desacuerdos con respeto.',grammar:'Verbos reflexivos y recíprocos describen relaciones: sich einigen auf + Akk., sich unterhalten mit + Dat. Konjunktiv II permite sugerir soluciones con tacto. Während puede contrastar generaciones; trotzdem introduce una oración principal con inversión.',trap:'Sich einigen auf rige acusativo; sich unterhalten mit rige dativo. No confundas el caso exigido por cada preposición.',v:[
['die Generation, die Generationen','la generación','Jede Generation wächst unter anderen Bedingungen auf.','Cada generación crece en condiciones diferentes.'],
['die Erziehung','la crianza / educación','Bei der Erziehung spielen Vertrauen und klare Regeln eine Rolle.','En la crianza, la confianza y las reglas claras desempeñan un papel.'],
['die Gewohnheit, die Gewohnheiten','la costumbre','Manche Gewohnheiten ändern sich nur langsam.','Algunas costumbres cambian lentamente.'],
['der Unterschied, die Unterschiede','la diferencia','Zwischen den Generationen gibt es oft unterschiedliche Erwartungen.','A menudo hay expectativas diferentes entre generaciones.'],
['die Beziehung, die Beziehungen','la relación','Eine gute Beziehung braucht Zeit und gegenseitigen Respekt.','Una buena relación necesita tiempo y respeto mutuo.'],
['der Streit, die Streite','la discusión / pelea','Nach dem Streit haben beide miteinander gesprochen.','Después de la discusión, ambos hablaron entre sí.'],
['sich einigen auf + Akk.','ponerse de acuerdo sobre','Wir konnten uns auf eine gemeinsame Lösung einigen.','Pudimos ponernos de acuerdo sobre una solución común.'],
['der Kompromiss, die Kompromisse','el compromiso / acuerdo','Ein Kompromiss berücksichtigt die Bedürfnisse aller Beteiligten.','Un acuerdo tiene en cuenta las necesidades de todas las personas implicadas.'],
['sich unterhalten mit + Dat.','conversar con','Ich unterhalte mich gern mit meinen Großeltern über früher.','Me gusta conversar con mis abuelos sobre el pasado.'],
['die Unterstützung','el apoyo','Viele Familien brauchen Unterstützung bei der Betreuung älterer Angehöriger.','Muchas familias necesitan apoyo para cuidar a familiares mayores.'],
['selbstständig','independiente / autónomo','Jugendliche möchten zunehmend selbstständig entscheiden.','Los jóvenes quieren decidir cada vez con más independencia.'],
['verständnisvoll','comprensivo','In schwierigen Gesprächen hilft eine verständnisvolle Haltung.','En conversaciones difíciles ayuda una actitud comprensiva.']
],lessons:[
['Cambios entre generaciones','Describe cómo cambian hábitos, expectativas y formas de vida.','Generation y Gewohnheit. Während introduce una comparación subordinada; el verbo conjugado aparece al final.'],
['Relaciones y comunicación','Explica cómo mantener relaciones respetuosas entre familiares de distintas edades.','Sich unterhalten mit + dativo. Gegenseitiger Respekt y verständnisvoll describen una comunicación considerada.'],
['Desacuerdos familiares','Relata un desacuerdo y explica qué necesitan las partes.','Streit y Unterschied. Trotzdem conecta una concesión con una oración principal; beide Seiten señala a ambas partes.'],
['Negociar soluciones','Propón un compromiso y explica cómo llegar a un acuerdo.','Sich einigen auf + acusativo. Konjunktiv II suaviza propuestas: Wir könnten ...; Es wäre besser, wenn ...'],
['Apoyo y autonomía','Habla de cómo combinar apoyo familiar e independencia personal.','Unterstützung y selbstständig. Brauchen + acusativo expresa necesidad; bei + dativo indica el ámbito en el que se presta apoyo.']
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
root.GUARDI_CURRICULUM_BLOCKS.de.B1['16-18']={units};
})(typeof window!=='undefined'?window:globalThis);
