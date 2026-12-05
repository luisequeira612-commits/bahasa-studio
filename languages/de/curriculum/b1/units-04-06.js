/* German B1 curriculum batch U4-U6. Vocabulary verification remains explicitly pending. */
(function(root){
'use strict';
const DATA=[
{n:4,title:'Comunicación y medios digitales',desc:'Comprende información en distintos medios, describe hábitos digitales y conversa sobre ventajas, riesgos y fiabilidad de la información.',grammar:'Las pasivas con werden destacan el proceso o la acción: Nachrichten werden online veröffentlicht. Para expresar una suposición sobre el presente se usa vermutlich, wahrscheinlich o wohl. Relativas con preposición: die Plattform, auf der ...; la preposición determina el caso del relativo.',trap:'En la pasiva de proceso, werden se conjuga y el Partizip II va al final. No confundas werden + Partizip II con werden + infinitivo.',v:[
['die Nachricht, die Nachrichten','la noticia / el mensaje','Die Nachricht wurde gestern veröffentlicht.','La noticia se publicó ayer.'],
['die Quelle, die Quellen','la fuente','Vor dem Teilen prüfe ich die Quelle.','Antes de compartirlo, compruebo la fuente.'],
['die Meldung, die Meldungen','el informe breve / comunicado','Die Meldung verbreitete sich sehr schnell.','El comunicado se difundió muy rápidamente.'],
['veröffentlichen','publicar','Die Zeitung veröffentlicht täglich neue Artikel.','El periódico publica artículos nuevos a diario.'],
['die Privatsphäre','la privacidad','Soziale Netzwerke können die Privatsphäre gefährden.','Las redes sociales pueden poner en riesgo la privacidad.'],
['der Datenschutz','la protección de datos','Beim Datenschutz gelten klare Regeln.','La protección de datos está sujeta a reglas claras.'],
['zuverlässig','fiable','Nicht jede Webseite ist eine zuverlässige Quelle.','No todas las páginas web son una fuente fiable.'],
['die Suchmaschine, die Suchmaschinen','el motor de búsqueda','Eine Suchmaschine zeigt nicht immer die besten Quellen zuerst.','Un motor de búsqueda no siempre muestra primero las mejores fuentes.'],
['der Beitrag, die Beiträge','la publicación / contribución','Der Beitrag wurde tausendfach geteilt.','La publicación se compartió miles de veces.'],
['die Werbung','la publicidad','Im Internet begegnet man überall Werbung.','En internet uno se encuentra publicidad por todas partes.'],
['die Einstellung, die Einstellungen','la configuración / ajuste','Ich ändere regelmäßig meine Datenschutzeinstellungen.','Cambio regularmente mis ajustes de privacidad.'],
['die Glaubwürdigkeit','la credibilidad','Die Glaubwürdigkeit eines Berichts hängt von der Quelle ab.','La credibilidad de un informe depende de la fuente.']
],lessons:[
['Información y fuentes','Distingue noticias, mensajes y comunicados e identifica quién los publica.','Veröffentlichen es un verbo separable? No: es inseparable y su participio es veröffentlicht. La pasiva de proceso se forma con werden + Partizip II.'],
['Evaluar la fiabilidad','Explica por qué una fuente merece confianza o necesita comprobación.','Zuverlässig y Glaubwürdigkeit sirven para valorar fuentes. Las oraciones relativas con preposición colocan el verbo al final: die Quelle, aus der ...'],
['Hábitos digitales','Describe el uso de buscadores, publicaciones y publicidad en línea.','Adverbios como vermutlich y wahrscheinlich expresan probabilidad. El verbo modal o adverbio debe mantener clara la diferencia entre hecho y suposición.'],
['Privacidad y protección de datos','Habla de ajustes de privacidad y de los riesgos de compartir información.','Datenschutzeinstellungen es un compuesto. En una relativa: die Einstellungen, mit denen ...; mit rige dativo.'],
['Debatir sobre medios','Resume una noticia y valora sus efectos y su credibilidad.','La pasiva destaca la acción: Der Beitrag wurde geteilt. El agente puede añadirse con von + dativo si es relevante.']
]},
{n:5,title:'Educación y aprendizaje permanente',desc:'Describe experiencias educativas, métodos de aprendizaje y objetivos de formación, y explica cómo organizar el aprendizaje a largo plazo.',grammar:'Infinitivo con zu aparece después de expresiones como es ist wichtig, ... y ich habe vor, ... Los verbos con preposición exigen una preposición fija: teilnehmen an + dativo, sich vorbereiten auf + acusativo. Da- y wo-compuestos sustituyen complementos no personales: daran teilnehmen, worauf du dich vorbereitest.',trap:'Participar en un curso es an einem Kurs teilnehmen (dativo). Prepararse para un examen es sich auf eine Prüfung vorbereiten (acusativo).',v:[
['die Ausbildung, die Ausbildungen','la formación profesional','Nach der Schule begann sie eine Ausbildung.','Después de la escuela comenzó una formación profesional.'],
['die Weiterbildung, die Weiterbildungen','la formación continua','Eine Weiterbildung eröffnet neue berufliche Möglichkeiten.','Una formación continua abre nuevas oportunidades profesionales.'],
['die Fähigkeit, die Fähigkeiten','la habilidad / capacidad','Sprachenlernen fördert verschiedene Fähigkeiten.','Aprender idiomas desarrolla distintas capacidades.'],
['die Prüfung, die Prüfungen','el examen','Vor der Prüfung wiederhole ich den Lernstoff.','Antes del examen repaso el material de estudio.'],
['teilnehmen an + Dat.','participar en','Ich nehme an einem Onlinekurs teil.','Participo en un curso en línea.'],
['sich vorbereiten auf + Akk.','prepararse para','Wir bereiten uns auf die Abschlussprüfung vor.','Nos preparamos para el examen final.'],
['die Voraussetzung, die Voraussetzungen','el requisito','Regelmäßige Übung ist eine wichtige Voraussetzung für Fortschritte.','La práctica regular es un requisito importante para progresar.'],
['der Lernstoff','el material de estudio','Der Lernstoff wird in kleine Themen eingeteilt.','El material de estudio se divide en temas pequeños.'],
['die Lernmethode, die Lernmethoden','el método de aprendizaje','Nicht jede Lernmethode passt zu jeder Person.','No todos los métodos de aprendizaje sirven para cada persona.'],
['sich verbessern','mejorar','Mit täglicher Übung kann man sich deutlich verbessern.','Con práctica diaria uno puede mejorar notablemente.'],
['die Konzentration','la concentración','Kurze Pausen helfen mir bei der Konzentration.','Las pausas cortas me ayudan a concentrarme.'],
['selbstständig','de manera autónoma','Sie lernt selbstständig und plant ihre Woche.','Ella estudia de manera autónoma y planifica su semana.']
],lessons:[
['Trayectorias educativas','Cuenta qué formación has recibido y qué te gustaría aprender.','Ausbildung suele referirse a formación profesional. Ich habe vor, ... zu ... expresa un plan; el infinitivo con zu aparece al final.'],
['Métodos de aprendizaje','Compara métodos y explica cuáles te ayudan a aprender mejor.','Lernmethode y Lernstoff describen el proceso. Es ist hilfreich, regelmäßig zu üben usa infinitivo con zu.'],
['Cursos y participación','Habla de cursos y actividades formativas en las que participas.','Teilnehmen an + dativo. El compuesto daran puede retomar la actividad: Ich nehme daran teil.'],
['Preparación y objetivos','Describe cómo te preparas para un examen y cómo mides tus avances.','Sich vorbereiten auf + acusativo. Worauf pregunta por el complemento; darauf retoma la preposición: Worauf bereitest du dich vor?'],
['Aprendizaje permanente','Explica por qué aprender de forma autónoma es útil a lo largo de la vida.','Selbstständig es un adverbio/adjetivo. Para hablar de finalidad: um ... zu, si el sujeto coincide; damit si cambia.']
]},
{n:6,title:'Medio ambiente y sostenibilidad',desc:'Habla de hábitos sostenibles, problemas ambientales y medidas colectivas, y sopesa costes y beneficios de distintas soluciones.',grammar:'Um ... zu expresa finalidad con el mismo sujeto; damit se usa cuando el sujeto de la subordinada es diferente. Je ... desto/umso compara cambios correlacionados: Je weniger Energie wir verbrauchen, desto niedriger sind die Kosten. Wegen rige genitivo en el registro estándar.',trap:'Usa damit cuando los sujetos son distintos: Ich spare Wasser, damit meine Familie weniger verbraucht. Usa um ... zu cuando el sujeto es el mismo.',v:[
['die Umwelt','el medio ambiente','Wir müssen die Umwelt besser schützen.','Tenemos que proteger mejor el medio ambiente.'],
['die Nachhaltigkeit','la sostenibilidad','Nachhaltigkeit spielt im Alltag eine wichtige Rolle.','La sostenibilidad desempeña un papel importante en la vida diaria.'],
['der Verbrauch, die Verbräuche','el consumo','Der Stromverbrauch ist im Winter höher.','El consumo de electricidad es mayor en invierno.'],
['die Maßnahme, die Maßnahmen','la medida','Die Stadt plant neue Maßnahmen gegen den Verkehrslärm.','La ciudad planea nuevas medidas contra el ruido del tráfico.'],
['vermeiden','evitar','Mit Mehrwegflaschen lässt sich viel Abfall vermeiden.','Con botellas reutilizables se puede evitar mucha basura.'],
['die erneuerbare Energie, die erneuerbaren Energien','la energía renovable','Erneuerbare Energien werden immer wichtiger.','Las energías renovables son cada vez más importantes.'],
['die Ressource, die Ressourcen','el recurso','Wasser ist eine wertvolle Ressource.','El agua es un recurso valioso.'],
['die Verschmutzung','la contaminación','Die Verschmutzung der Flüsse bedroht viele Tiere.','La contaminación de los ríos amenaza a muchos animales.'],
['recyceln','reciclar','Viele Verpackungen können recycelt werden.','Muchos envases pueden reciclarse.'],
['die Auswirkung, die Auswirkungen','el efecto / impacto','Der Klimawandel hat weltweite Auswirkungen.','El cambio climático tiene efectos en todo el mundo.'],
['einsparen','ahorrar / reducir el consumo','Durch bessere Dämmung lässt sich Energie einsparen.','Con un mejor aislamiento se puede ahorrar energía.'],
['verantwortungsvoll','responsable','Wir sollten verantwortungsvoll mit Ressourcen umgehen.','Deberíamos utilizar los recursos de manera responsable.']
],lessons:[
['Hábitos sostenibles','Describe hábitos cotidianos que reducen residuos y consumo.','Vermeiden y einsparen describen acciones preventivas. Um ... zu expresa el objetivo cuando el sujeto es el mismo: Ich fahre mit dem Rad, um Energie zu sparen.'],
['Recursos y energía','Compara fuentes de energía y explica sus ventajas y límites.','Erneuerbare Energien es plural. La pasiva permite destacar procesos: Energie wird eingespart; Verpackungen werden recycelt.'],
['Problemas ambientales','Describe causas y efectos de la contaminación y del cambio climático.','Wegen rige genitivo en el estándar: wegen des Klimawandels. Auswirkung auf + acusativo indica aquello que resulta afectado.'],
['Medidas colectivas','Propón medidas para la comunidad y explica quién se beneficia.','Damit introduce finalidad con sujeto diferente. Je ... desto/umso expresa relación proporcional entre dos cambios.'],
['Evaluar soluciones','Sopesa costes, beneficios y responsabilidades de una medida ambiental.','Verantwortungsvoll describe el modo de actuar. Para comparar: Je konsequenter ..., desto größer ...; cuida la concordancia de los adjetivos.']
]}
];
const makeVocab=(n,rows)=>rows.map((r,i)=>({id:'de_b1_u'+n+'_v'+String(i+1).padStart(2,'0'),target:r[0],esp:r[1],ex:r[2],exEsp:r[3],verification:{status:'not_checked',sources:[]}}));
const groups=[[0,1,2],[3,4,5],[6,7],[8,9],[10,11]];
const types=['mc','order','translate_es_target','write'];
function exercise(word,type,words,tag,i){
 const base={vocabId:word.id,explanation:'Práctica B1; vocabulario pendiente de verificación editorial.'};
 if(type==='mc'){const opts=words.filter(w=>w.id!==word.id).slice((i*3)%11).concat(words.filter(w=>w.id!==word.id)).slice(0,2);return {...base,type,prompt:tag+' Elige el significado de «'+word.target+'».',options:[word.esp,...opts.map(w=>w.esp)],answer:0};}
 if(type==='order'){const correctOrder=word.ex.replace(/[.!?]$/,'').split(/\s+/);return {...base,type,prompt:tag+' Ordena las palabras para formar el ejemplo.',words:[...correctOrder].reverse(),correctOrder};}
 if(type==='translate_es_target')return {...base,type,prompt:tag+' Traduce al alemán: «'+word.exEsp+'».',answer:word.ex,answerLanguage:'de'};
 return {...base,type,prompt:tag+' Escribe una frase propia con «'+word.target+'» en un contexto realista.',hint:'Incluye un detalle que aclare el contexto.',modelAnswer:word.ex,answerLanguage:'de'};
}
function exercises(words,count,tag){return Array.from({length:count},(_,i)=>exercise(words[i%words.length],types[i%4],words,tag+' '+(i+1)+'.',i));}
const units=DATA.map(d=>{
 const vocab=makeVocab(d.n,d.v),introduced=[];
 const lessons=d.lessons.map((s,i)=>{
  const current=groups[i].map(j=>vocab[j].id),review=[...introduced];
  const available=[...review,...current].map(id=>vocab.find(w=>w.id===id));
  const ex=exercises(available,12,'Lección '+(i+1));
  introduced.push(...current);
  return {title:'Lección '+(i+1)+': '+s[0],objective:s[1],grammar:s[2],vocabIds:current,reviewVocabIds:review,exercises:ex};
 });
 return {unitNumber:d.n,id:'de_b1_u'+d.n,title:'Unidad '+d.n+': '+d.title,desc:d.desc,grammar:d.grammar,trap:{title:'Atención a la estructura',detail:d.trap},vocab,lessons,exercises:exercises(vocab,16,'Repaso de unidad')};
});
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.de=root.GUARDI_CURRICULUM_BLOCKS.de||{};
root.GUARDI_CURRICULUM_BLOCKS.de.B1=root.GUARDI_CURRICULUM_BLOCKS.de.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.de.B1['04-06']={units};
})(typeof window!=='undefined'?window:globalThis);
