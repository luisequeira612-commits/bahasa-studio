/* German B1 curriculum batch U7-U9. Vocabulary verification remains explicitly pending. */
(function(root){
'use strict';
const DATA=[
{n:7,title:'Salud, bienestar y hábitos',desc:'Explica hábitos saludables, describe molestias y conversa sobre prevención, descanso y equilibrio personal.',grammar:'Para aconsejar se usa sollte + infinitivo; para expresar necesidad, müssen. Damit introduce finalidad con sujeto propio. Verbos reflexivos como sich erholen y sich fühlen requieren pronombre acorde al sujeto. Wegen rige genitivo en el registro estándar.',trap:'Sich fühlen describe cómo se encuentra una persona; fühlen sin pronombre suele referirse a una sensación percibida. Wegen des Stresses usa genitivo.',v:[
['das Wohlbefinden','el bienestar','Ausreichend Schlaf ist wichtig für mein Wohlbefinden.','Dormir lo suficiente es importante para mi bienestar.'],
['die Beschwerde, die Beschwerden','la molestia','Bei starken Beschwerden sollte man ärztlichen Rat suchen.','Ante molestias fuertes se debería buscar consejo médico.'],
['die Vorsorge','la prevención','Regelmäßige Vorsorge kann Krankheiten früh erkennen.','La prevención regular puede detectar enfermedades temprano.'],
['sich erholen','recuperarse / descansar','Nach einer anstrengenden Woche muss ich mich erholen.','Después de una semana agotadora necesito recuperarme.'],
['die Ernährung','la alimentación','Eine ausgewogene Ernährung liefert wichtige Nährstoffe.','Una alimentación equilibrada aporta nutrientes importantes.'],
['die Bewegung','el movimiento / la actividad física','Schon tägliche Bewegung wirkt sich positiv aus.','Incluso la actividad física diaria tiene efectos positivos.'],
['der Schlafmangel','la falta de sueño','Schlafmangel kann die Konzentration beeinträchtigen.','La falta de sueño puede perjudicar la concentración.'],
['die Gewohnheit, die Gewohnheiten','el hábito','Eine neue Gewohnheit entsteht nicht über Nacht.','Un hábito nuevo no se forma de la noche a la mañana.'],
['sich fühlen','sentirse','Wie fühlst du dich nach dem Training?','¿Cómo te sientes después del entrenamiento?'],
['die Belastung, die Belastungen','la carga / el esfuerzo','Zu viel Arbeit wird schnell zu einer Belastung.','Demasiado trabajo se convierte rápidamente en una carga.'],
['ausgewogen','equilibrado','Eine ausgewogene Woche enthält Arbeit und Erholung.','Una semana equilibrada incluye trabajo y descanso.'],
['vorbeugen','prevenir','Mit regelmäßigen Pausen kann man Stress vorbeugen.','Con pausas regulares se puede prevenir el estrés.']
],lessons:[
['Bienestar y rutina','Describe qué actividades favorecen tu bienestar y cómo organizas tu día.','Sich fühlen y sich erholen son reflexivos. Sollte expresa una recomendación moderada: Du solltest regelmäßiger Pausen machen.'],
['Alimentación y movimiento','Compara hábitos alimenticios y formas de mantenerse activo.','Ausgewogen concuerda como adjetivo. Sich positiv auswirken auf + acusativo describe un efecto sobre algo.'],
['Molestias y prevención','Explica qué haces cuando tienes molestias y qué medidas preventivas conoces.','Bei + dativo introduce una situación. Sollte man ... es una recomendación general; wegen des Schlafmangels usa genitivo.'],
['Estrés y descanso','Habla de cargas diarias, descanso y estrategias para recuperarte.','Vorbeugen rige dativo: Stress vorbeugen. Damit se usa para expresar finalidad cuando el sujeto cambia.'],
['Equilibrio a largo plazo','Propón cambios realistas para mantener hábitos saludables.','Um ... zu expresa finalidad con el mismo sujeto; damit con sujetos distintos. Konjunktiv II con könnte suaviza propuestas.']
]},
{n:8,title:'Ciencia, tecnología e innovación',desc:'Describe avances técnicos, explica cómo funcionan los inventos y sopesa oportunidades, límites y consecuencias de la innovación.',grammar:'Las oraciones relativas pueden referirse a cosas con was después de alles, etwas o nichts. Las pasivas con werden destacan procesos; sein + Partizip II describe un estado resultante. Para expresar consecuencias se usan dadurch, sodass y deshalb.',trap:'Werden + Partizip II expresa un proceso; sein + Partizip II suele describir el estado resultante: Die Daten werden gespeichert / Die Daten sind gespeichert.',v:[
['die Entwicklung, die Entwicklungen','el desarrollo','Die technische Entwicklung verändert viele Berufe.','El desarrollo tecnológico cambia muchas profesiones.'],
['die Erfindung, die Erfindungen','el invento','Diese Erfindung erleichtert den Alltag.','Este invento facilita la vida cotidiana.'],
['die Anwendung, die Anwendungen','la aplicación','Die Anwendung lässt sich leicht bedienen.','La aplicación es fácil de utilizar.'],
['die Forschung','la investigación','Die Forschung sucht nach neuen Lösungen.','La investigación busca nuevas soluciones.'],
['die Daten (Plural)','los datos','Persönliche Daten müssen geschützt werden.','Los datos personales deben protegerse.'],
['speichern','guardar / almacenar','Das Gerät speichert alle Informationen automatisch.','El dispositivo almacena toda la información automáticamente.'],
['die künstliche Intelligenz','la inteligencia artificial','Künstliche Intelligenz wird in vielen Bereichen eingesetzt.','La inteligencia artificial se utiliza en muchos ámbitos.'],
['die Sicherheit','la seguridad','Bei digitalen Geräten spielt Sicherheit eine große Rolle.','La seguridad desempeña un papel importante en los dispositivos digitales.'],
['die Voraussetzung, die Voraussetzungen','el requisito','Eine stabile Verbindung ist Voraussetzung für den Dienst.','Una conexión estable es un requisito para el servicio.'],
['der Fortschritt, die Fortschritte','el progreso','Der Fortschritt bringt neue Möglichkeiten mit sich.','El progreso trae consigo nuevas posibilidades.'],
['zuverlässig','fiable','Die Messung ist nur mit zuverlässigen Geräten genau.','La medición solo es precisa con dispositivos fiables.'],
['die Auswirkung, die Auswirkungen','la consecuencia / el efecto','Wir müssen auch mögliche Auswirkungen berücksichtigen.','También debemos tener en cuenta las posibles consecuencias.']
],lessons:[
['Inventos y desarrollos','Presenta un invento y explica qué problema intenta resolver.','Entwicklung y Erfindung son sustantivos femeninos. Las relativas añaden información: ein Gerät, das ...; el verbo va al final.'],
['Investigación y resultados','Describe una investigación y comunica sus resultados con cautela.','La pasiva de proceso se forma con werden + Partizip II. Dadurch conecta una causa con el resultado.'],
['Aplicaciones y datos','Explica cómo se utiliza una aplicación y qué datos necesita.','Speichern es regular. Datos personales: persönliche Daten; la pasiva puede expresar una obligación: Daten müssen geschützt werden.'],
['Oportunidades y riesgos','Sopesa ventajas de la inteligencia artificial y posibles riesgos.','Sodass introduce una consecuencia y lleva el verbo al final. Alles, was ... permite referirse a un conjunto o contenido no especificado.'],
['Evaluar la innovación','Valora si una innovación es fiable y qué condiciones necesita.','Distingue werden gespeichert (proceso) de sind gespeichert (estado). Zuverlässig y Sicherheit ayudan a formular criterios de evaluación.']
]},
{n:9,title:'Viajes, cultura y encuentros',desc:'Relata viajes y encuentros interculturales, resuelve situaciones durante un desplazamiento y reflexiona sobre costumbres diferentes.',grammar:'Plusquamperfekt expresa una acción anterior a otra acción pasada: Nachdem ich angekommen war, rief ich an. Nachdem suele introducir la acción anterior y el verbo va al final. Trotzdem conecta una oración principal con inversión; obwohl introduce una subordinada.',trap:'En nachdem, la acción anterior suele ir en Plusquamperfekt y la posterior en Präteritum o Perfekt. El auxiliar del Plusquamperfekt va al final de la subordinada.',v:[
['die Unterkunft, die Unterkünfte','el alojamiento','Die Unterkunft lag in der Nähe des Bahnhofs.','El alojamiento estaba cerca de la estación.'],
['die Sehenswürdigkeit, die Sehenswürdigkeiten','el lugar de interés','Wir besuchten mehrere Sehenswürdigkeiten in der Altstadt.','Visitamos varios lugares de interés en el casco antiguo.'],
['die Begegnung, die Begegnungen','el encuentro','Die Begegnung mit den Einheimischen war besonders interessant.','El encuentro con los habitantes locales fue especialmente interesante.'],
['die Gewohnheit, die Gewohnheiten','la costumbre','Manche Gewohnheiten unterscheiden sich von Land zu Land.','Algunas costumbres varían de un país a otro.'],
['sich verständigen','entenderse / comunicarse','Mit einfachen Worten konnten wir uns verständigen.','Pudimos comunicarnos con palabras sencillas.'],
['die Verspätung, die Verspätungen','el retraso','Wegen einer Verspätung verpassten wir den Anschluss.','Por un retraso perdimos la conexión.'],
['die Verbindung, die Verbindungen','la conexión','Die nächste Verbindung fährt in zwanzig Minuten.','La próxima conexión sale en veinte minutos.'],
['einheimisch','local / nativo','Einheimische empfehlen oft kleine Restaurants.','Los habitantes locales suelen recomendar pequeños restaurantes.'],
['die Rücksicht','la consideración','Im Ausland sollte man Rücksicht auf lokale Regeln nehmen.','En el extranjero se debería tener consideración por las normas locales.'],
['missverstehen','malinterpretar','Wegen des Lärms habe ich die Frage missverstanden.','Por el ruido interpreté mal la pregunta.'],
['die Erfahrung, die Erfahrungen','la experiencia','Die Reise war eine wertvolle kulturelle Erfahrung.','El viaje fue una valiosa experiencia cultural.'],
['sich anpassen an + Akk.','adaptarse a','Es dauert manchmal, sich an neue Gewohnheiten anzupassen.','A veces lleva tiempo adaptarse a nuevas costumbres.']
],lessons:[
['Planificar un viaje','Compara alojamientos, conexiones y lugares que quieres visitar.','Unterkunft y Verbindung son sustantivos femeninos. Relativas con preposición: ein Hotel, in dem ...; in rige dativo para ubicación.'],
['Relatar un desplazamiento','Cuenta qué ocurrió antes y después durante un viaje.','Plusquamperfekt: hatte/war + Partizip II. Nachdem ich angekommen war, ...; la acción anterior aparece en Plusquamperfekt.'],
['Encuentros interculturales','Describe un encuentro y explica diferencias de costumbres con respeto.','Einheimisch puede usarse como adjetivo o sustantivo. Rücksicht nehmen auf + acusativo significa tener consideración por algo.'],
['Resolver imprevistos','Explica cómo resolviste un retraso o un malentendido durante el viaje.','Wegen rige genitivo en el estándar. Trotzdem introduce oración principal con inversión; obwohl introduce subordinada con verbo al final.'],
['Reflexionar sobre experiencias','Evalúa qué aprendiste y cómo te adaptaste a otro entorno.','Sich anpassen an + acusativo. Para expresar una acción previa usa nachdem + Plusquamperfekt.']
]}
];
const makeVocab=(n,rows)=>rows.map((r,i)=>({id:'de_b1_u'+n+'_v'+String(i+1).padStart(2,'0'),target:r[0],esp:r[1],ex:r[2],exEsp:r[3],verification:{status:'not_checked',sources:[]}}));
const groups=[[0,1,2],[3,4,5],[6,7],[8,9],[10,11]],types=['mc','order','translate_es_target','write'];
function exercise(word,type,words,tag,i){
 const base={vocabId:word.id,explanation:'Práctica B1; vocabulario pendiente de verificación editorial.'};
 if(type==='mc'){const distractors=words.filter(w=>w.id!==word.id);return {...base,type,prompt:tag+' Elige el significado de «'+word.target+'».',options:[word.esp,distractors[(i+2)%distractors.length].esp,distractors[(i+5)%distractors.length].esp],answer:0};}
 if(type==='order'){const correctOrder=word.ex.replace(/[.!?]$/,'').split(/\s+/);return {...base,type,prompt:tag+' Ordena las palabras para formar el ejemplo.',words:[...correctOrder].reverse(),correctOrder};}
 if(type==='translate_es_target')return {...base,type,prompt:tag+' Traduce al alemán: «'+word.exEsp+'».',answer:word.ex,answerLanguage:'de'};
 return {...base,type,prompt:tag+' Escribe una frase propia con «'+word.target+'» en un contexto realista.',hint:'Incluye una razón, un ejemplo o un detalle concreto.',modelAnswer:word.ex,answerLanguage:'de'};
}
function exercises(words,count,tag){return Array.from({length:count},(_,i)=>exercise(words[i%words.length],types[i%4],words,tag+' '+(i+1)+'.',i));}
const units=DATA.map(d=>{
 const vocab=makeVocab(d.n,d.v),introduced=[];
 const lessons=d.lessons.map((s,i)=>{
  const current=groups[i].map(j=>vocab[j].id),review=[...introduced],available=[...review,...current].map(id=>vocab.find(w=>w.id===id));
  const ex=exercises(available,12,'Lección '+(i+1));introduced.push(...current);
  return {title:'Lección '+(i+1)+': '+s[0],objective:s[1],grammar:s[2],vocabIds:current,reviewVocabIds:review,exercises:ex};
 });
 return {unitNumber:d.n,id:'de_b1_u'+d.n,title:'Unidad '+d.n+': '+d.title,desc:d.desc,grammar:d.grammar,trap:{title:'Atención a la estructura',detail:d.trap},vocab,lessons,exercises:exercises(vocab,16,'Repaso de unidad')};
});
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.de=root.GUARDI_CURRICULUM_BLOCKS.de||{};
root.GUARDI_CURRICULUM_BLOCKS.de.B1=root.GUARDI_CURRICULUM_BLOCKS.de.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.de.B1['07-09']={units};
})(typeof window!=='undefined'?window:globalThis);
