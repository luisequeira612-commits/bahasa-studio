/* German B1 curriculum batch U28-U30. Vocabulary verification remains explicitly pending. */
(function(root){'use strict';
const DATA=[
{n:28,title:'Medios, información y pensamiento crítico',desc:'Evalúa fuentes, distingue hechos y opiniones y explica cómo se difunde información en distintos medios.',grammar:'La voz pasiva destaca procesos y resultados: Die Meldung wurde veröffentlicht. Con während se comparan acciones simultáneas; indem introduce el medio o método y lleva el verbo al final.',trap:'Indem introduce una subordinada con verbo final; la pasiva usa werden más participio, o wurden en Präteritum.',v:[
['die Quelle, die Quellen','la fuente','Vor der Weitergabe sollte man die Quelle einer Nachricht prüfen.','Antes de compartir una noticia se debería comprobar su fuente.'],
['die Berichterstattung','la cobertura informativa','Eine ausgewogene Berichterstattung zeigt verschiedene Perspektiven.','Una cobertura informativa equilibrada muestra distintas perspectivas.'],
['die Schlagzeile, die Schlagzeilen','el titular','Die Schlagzeile fasst das wichtigste Thema kurz zusammen.','El titular resume brevemente el tema más importante.'],
['die Falschmeldung, die Falschmeldungen','la noticia falsa','Eine Falschmeldung kann sich in sozialen Netzwerken schnell verbreiten.','Una noticia falsa puede difundirse rápidamente en las redes sociales.'],
['die Veröffentlichung, die Veröffentlichungen','la publicación','Die Veröffentlichung des Berichts wurde auf nächste Woche verschoben.','La publicación del informe se aplazó hasta la próxima semana.'],
['der Zusammenhang, die Zusammenhänge','el contexto / la relación','Ohne den Zusammenhang kann eine Aussage missverstanden werden.','Sin el contexto una afirmación puede malinterpretarse.'],
['überprüfen','comprobar / verificar','Die Redaktion überprüft die Angaben vor der Veröffentlichung.','La redacción verifica los datos antes de la publicación.'],
['glaubwürdig','creíble','Eine glaubwürdige Quelle nennt ihre Belege.','Una fuente creíble indica sus pruebas.'],
['die Umfrage, die Umfragen','la encuesta','Die Umfrage zeigt unterschiedliche Einstellungen zum Thema.','La encuesta muestra distintas posturas sobre el tema.'],
['die Zustimmung','la aprobación','Die Zustimmung zu der Maßnahme ist in der Bevölkerung gestiegen.','La aprobación de la medida ha aumentado entre la población.'],
['veröffentlichen','publicar','Das Institut veröffentlicht die Ergebnisse auf seiner Webseite.','El instituto publica los resultados en su página web.'],
['die Perspektive, die Perspektiven','la perspectiva','Ein Perspektivwechsel kann die Diskussion bereichern.','Un cambio de perspectiva puede enriquecer el debate.']
],lessons:[
['Fuentes y credibilidad','Explica cómo identificar fuentes fiables y comprobar datos.','Quelle y glaubwürdig. Indem explica el método con verbo final.'],
['Titulares y contexto','Interpreta titulares y explica por qué el contexto importa.','Schlagzeile y Zusammenhang. Relativas amplían información sobre una noticia.'],
['Noticias falsas','Describe cómo se difunde la información engañosa y cómo verificarla.','Falschmeldung y überprüfen. La pasiva describe procesos de difusión.'],
['Cobertura y perspectivas','Compara enfoques informativos y reconoce diferentes perspectivas.','Berichterstattung y Perspektive. während contrasta acciones con verbo final.'],
['Opinión y evidencia','Expresa una opinión basada en datos y resultados publicados.','Umfrage y Zustimmung. deshalb y obwohl conectan argumentos.']
]},
{n:29,title:'Ciencia, tecnología y decisiones éticas',desc:'Describe avances científicos, sopesa oportunidades y riesgos y argumenta sobre el uso responsable de la tecnología.',grammar:'Infinitivos con zu aparecen después de expresiones como es ist wichtig; brauchen ... nicht zu expresa ausencia de necesidad. Con einerseits ... andererseits se equilibran argumentos.',trap:'El zu va delante del infinitivo y después de verbos separables se inserta: einzusetzen; brauchen ... nicht zu expresa que algo no es necesario.',v:[
['die Forschung','la investigación','Die Forschung untersucht mögliche Folgen der neuen Technik.','La investigación estudia las posibles consecuencias de la nueva tecnología.'],
['der Fortschritt, die Fortschritte','el avance','Technischer Fortschritt verändert viele Arbeitsbereiche.','El avance tecnológico transforma muchos ámbitos laborales.'],
['die Anwendung, die Anwendungen','la aplicación','Die Anwendung muss vor dem Einsatz gründlich geprüft werden.','La aplicación debe comprobarse a fondo antes de utilizarse.'],
['die Datenschutzregel, die Datenschutzregeln','la norma de protección de datos','Jede Anwendung sollte klare Datenschutzregeln haben.','Cada aplicación debería tener normas claras de protección de datos.'],
['die Auswirkung, die Auswirkungen','el efecto / impacto','Die Auswirkungen der Entscheidung sind noch nicht vollständig bekannt.','Los efectos de la decisión todavía no se conocen por completo.'],
['die Verantwortung','la responsabilidad','Für den Einsatz der Technologie trägt das Unternehmen Verantwortung.','La empresa asume la responsabilidad del uso de la tecnología.'],
['die Voraussetzung, die Voraussetzungen','el requisito','Transparenz ist eine wichtige Voraussetzung für Vertrauen.','La transparencia es un requisito importante para la confianza.'],
['entwickeln','desarrollar','Das Forschungsteam entwickelt ein energiesparendes Verfahren.','El equipo de investigación desarrolla un procedimiento que ahorra energía.'],
['zuverlässig','fiable','Die Ergebnisse müssen zuverlässig und nachvollziehbar sein.','Los resultados deben ser fiables y comprensibles.'],
['die Grenze, die Grenzen','el límite','Auch neue Technologien brauchen klare Grenzen.','Las nuevas tecnologías también necesitan límites claros.'],
['abwägen','sopesar','Vor der Entscheidung sollte man Risiken und Vorteile abwägen.','Antes de decidir se deberían sopesar los riesgos y las ventajas.'],
['der Datenschutz','la protección de datos','Datenschutz muss bereits bei der Entwicklung berücksichtigt werden.','La protección de datos debe tenerse en cuenta desde el desarrollo.']
],lessons:[
['Investigación y avances','Describe objetivos y resultados de proyectos científicos.','Forschung y Fortschritt. La pasiva presenta resultados y procesos.'],
['Aplicaciones y riesgos','Explica usos posibles y evalúa sus consecuencias.','Anwendung y Auswirkung. Infinitivo con zu expresa finalidad o necesidad.'],
['Datos y privacidad','Argumenta sobre protección de datos y transparencia.','Datenschutz y Datenschutzregel. brauchen ... nicht zu expresa que algo no hace falta.'],
['Responsabilidad tecnológica','Explica quién debe asumir responsabilidades y establecer límites.','Verantwortung y Grenze. Relativas precisan condiciones y obligaciones.'],
['Decisiones equilibradas','Sopesa ventajas y riesgos y formula una conclusión razonada.','abwägen y Voraussetzung. einerseits ... andererseits organiza dos perspectivas.']
]},
{n:30,title:'Cultura, identidad y convivencia intercultural',desc:'Compara prácticas culturales sin generalizar, describe experiencias interculturales y explica cómo resolver malentendidos.',grammar:'Con sowohl ... als auch se coordinan elementos equivalentes; weder ... noch niega ambos. Als ob introduce una comparación hipotética con Konjunktiv II y verbo final.',trap:'Sowohl ... als auch une elementos paralelos; als ob introduce subordinada y suele usar Konjunktiv II.',v:[
['die Zugehörigkeit','la pertenencia','Sprache kann ein Gefühl der Zugehörigkeit stärken.','La lengua puede fortalecer el sentimiento de pertenencia.'],
['die Gewohnheit, die Gewohnheiten','la costumbre','Gewohnheiten unterscheiden sich oft von Familie zu Familie.','Las costumbres suelen variar de una familia a otra.'],
['das Vorurteil, die Vorurteile','el prejuicio','Ein persönliches Gespräch kann helfen, Vorurteile abzubauen.','Una conversación personal puede ayudar a reducir los prejuicios.'],
['die Begegnung, die Begegnungen','el encuentro','Die Begegnung mit anderen Perspektiven erweitert den eigenen Blick.','El encuentro con otras perspectivas amplía la propia mirada.'],
['die Verständigung','el entendimiento / la comunicación','Für eine gute Verständigung braucht man Geduld und Offenheit.','Para lograr un buen entendimiento se necesitan paciencia y apertura.'],
['das Missverständnis, die Missverständnisse','el malentendido','Ein Missverständnis entsteht manchmal durch unterschiedliche Erwartungen.','Un malentendido surge a veces por expectativas diferentes.'],
['respektvoll','respetuoso','Respektvoller Austausch setzt aktives Zuhören voraus.','El intercambio respetuoso requiere escucha activa.'],
['sich anpassen an + Akk.','adaptarse a','Neue Mitarbeitende müssen sich an verschiedene Abläufe anpassen.','Los nuevos empleados deben adaptarse a distintos procedimientos.'],
['die Mehrsprachigkeit','el multilingüismo','Mehrsprachigkeit kann den Zugang zu anderen Kulturen erleichtern.','El multilingüismo puede facilitar el acceso a otras culturas.'],
['die Herkunft, die Herkünfte','el origen','Die Herkunft einer Person sagt nicht alles über ihre Erfahrungen aus.','El origen de una persona no dice todo sobre sus experiencias.'],
['vermitteln','mediar / transmitir','Eine neutrale Person kann zwischen den Beteiligten vermitteln.','Una persona neutral puede mediar entre las partes implicadas.'],
['die Gemeinsamkeit, die Gemeinsamkeiten','la similitud / punto en común','Trotz unterschiedlicher Traditionen gibt es viele Gemeinsamkeiten.','A pesar de las distintas tradiciones existen muchos puntos en común.']
],lessons:[
['Identidad y pertenencia','Describe factores que influyen en la identidad y el sentimiento de pertenencia.','Zugehörigkeit y Herkunft. Relativas aportan detalles sin generalizar.'],
['Costumbres y perspectivas','Compara costumbres con respeto y evita estereotipos.','Gewohnheit y Vorurteil. sowohl ... als auch coordina elementos.'],
['Encuentros interculturales','Relata encuentros y explica cómo cambia la propia perspectiva.','Begegnung y Mehrsprachigkeit. Perfekt narra experiencias.'],
['Comunicación y malentendidos','Identifica malentendidos y propone estrategias para resolverlos.','Verständigung y Missverständnis. als ob introduce una comparación hipotética.'],
['Mediación y convivencia','Propone formas de mediar y encontrar puntos en común.','vermitteln y Gemeinsamkeit. weder ... noch niega dos posibilidades.']
]}
];
const groups=[[0,1,2],[3,4],[5,6],[7,8,9],[10,11]],types=['mc','order','translate_es_target','write'];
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
root.GUARDI_CURRICULUM_BLOCKS.de.B1['28-30']={units};
})(typeof window!=='undefined'?window:globalThis);
