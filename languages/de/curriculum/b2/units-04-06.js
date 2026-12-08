/* German B2 curriculum batch U4-U6. Vocabulary verification remains explicitly pending. */
(function(root){
'use strict';
const DATA=[
{n:4,title:'Sociedad, política y participación democrática',desc:'Analiza debates públicos, instituciones y participación ciudadana; formula propuestas y evalúa consecuencias sociales con argumentos matizados.',grammar:'El registro formal emplea pasivas y construcciones impersonales para describir procesos institucionales: Es wird darüber beraten, ob ...; Die Maßnahme gilt als ... . Damit y wodurch expresan finalidad y consecuencia; sofern introduce condiciones.',trap:'No confundas damit (conector de finalidad o pronombre adverbial) con dadurch (medio o consecuencia). La subordinada con damit lleva el verbo al final.',v:[
['die Gesetzgebung','la legislación','Die Gesetzgebung muss gesellschaftliche Veränderungen berücksichtigen.','La legislación debe tener en cuenta los cambios sociales.'],
['die Zuständigkeit, die Zuständigkeiten','la competencia / responsabilidad','Die Zuständigkeit liegt bei der kommunalen Behörde.','La competencia corresponde a la autoridad municipal.'],
['die Rechenschaftspflicht','la obligación de rendir cuentas','Transparenz stärkt die Rechenschaftspflicht öffentlicher Einrichtungen.','La transparencia refuerza la obligación de rendir cuentas de las instituciones públicas.'],
['die Mitbestimmung','la participación en las decisiones','Beschäftigte fordern mehr Mitbestimmung bei betrieblichen Veränderungen.','Los trabajadores exigen mayor participación en las decisiones sobre cambios empresariales.'],
['die Benachteiligung, die Benachteiligungen','la desventaja / discriminación','Die Regelung soll eine Benachteiligung bestimmter Gruppen verhindern.','La norma pretende evitar la discriminación de determinados grupos.'],
['die Maßnahme, die Maßnahmen','la medida','Die vorgeschlagene Maßnahme wird derzeit öffentlich diskutiert.','La medida propuesta se debate actualmente en público.'],
['die Interessenvertretung, die Interessenvertretungen','la representación de intereses','Eine unabhängige Interessenvertretung kann Konflikte frühzeitig erkennen.','Una representación independiente de intereses puede detectar conflictos a tiempo.'],
['die Vereinbarkeit','la compatibilidad / conciliación','Die Vereinbarkeit von Beruf und Familie bleibt eine politische Aufgabe.','La conciliación de la vida laboral y familiar sigue siendo una tarea política.'],
['aushandeln','negociar / pactar','Die Parteien müssen einen tragfähigen Kompromiss aushandeln.','Las partes deben negociar un compromiso viable.'],
['die Umsetzung','la aplicación / ejecución','Bei der Umsetzung der Reform sind regionale Unterschiede zu beachten.','Al aplicar la reforma deben tenerse en cuenta las diferencias regionales.'],
['nachvollziehbar','comprensible / justificable','Die Entscheidung muss für alle Betroffenen nachvollziehbar sein.','La decisión debe ser comprensible para todas las personas afectadas.'],
['die Beteiligung','la participación','Eine frühzeitige Beteiligung erhöht die Akzeptanz des Vorhabens.','Una participación temprana aumenta la aceptación del proyecto.']
],lessons:[
['Describir instituciones y competencias','Explica cómo se distribuyen las responsabilidades entre organismos y niveles administrativos.','Zuständigkeit indica quién es responsable. Es wird beraten, ob ... es una construcción impersonal con subordinada; el verbo conjugado queda al final.'],
['Evaluar medidas públicas','Compara objetivos, efectos previstos y posibles consecuencias no deseadas de una medida.','Die Maßnahme gilt als wirksam presenta una valoración con gelten als. Sofern introduce una condición y exige verbo final.'],
['Debatir representación y participación','Argumenta quién debe intervenir en decisiones colectivas y cómo representar intereses diversos.','Mitbestimmung y Interessenvertretung no son sinónimos. Damit expresa finalidad: Die Regelung wird geändert, damit alle beteiligt werden.'],
['Analizar igualdad y conciliación','Examina barreras sociales y propone medidas para reducir desventajas.','Benachteiligung suele aparecer con verhindern o abbauen. Die Vereinbarkeit von ... mit ... permite hablar de conciliación y compatibilidad.'],
['Negociar y justificar acuerdos','Formula un compromiso y explica cómo se aplicará de manera transparente.','Aushandeln describe el proceso de negociación; Umsetzung, la puesta en práctica. Nachvollziehbar evalúa si una decisión puede comprenderse y justificarse.']
]},
{n:5,title:'Cultura, ética y esfera mediática',desc:'Interpreta discursos culturales y mediáticos, examina dilemas éticos y distingue información, opinión, representación y manipulación.',grammar:'Para atribuir afirmaciones sin asumirlas se usa Konjunktiv I: Der Bericht behauptet, die Zahlen seien ... . Relativsätze con was y worüber amplían referencias abstractas. Einerseits ... andererseits organiza perspectivas contrapuestas.',trap:'En discurso indirecto formal, Konjunktiv I marca distancia respecto de la afirmación citada. No lo sustituyas automáticamente por indicativo si necesitas mantener esa distancia.',v:[
['die Berichterstattung','la cobertura informativa','Eine ausgewogene Berichterstattung stellt unterschiedliche Perspektiven dar.','Una cobertura informativa equilibrada presenta distintas perspectivas.'],
['die Voreingenommenheit','el sesgo / prejuicio','Voreingenommenheit kann die Auswahl vermeintlich neutraler Fakten beeinflussen.','El sesgo puede influir en la selección de hechos supuestamente neutrales.'],
['die Glaubwürdigkeit','la credibilidad','Die Glaubwürdigkeit einer Quelle hängt von ihrer Transparenz ab.','La credibilidad de una fuente depende de su transparencia.'],
['die Darstellung, die Darstellungen','la representación / presentación','Die Darstellung historischer Ereignisse ist nie völlig perspektivlos.','La representación de acontecimientos históricos nunca carece por completo de perspectiva.'],
['der Deutungsrahmen, die Deutungsrahmen','el marco interpretativo','Der Deutungsrahmen beeinflusst, wie das Publikum eine Nachricht versteht.','El marco interpretativo influye en cómo el público entiende una noticia.'],
['die Urteilsbildung','la formación de criterio','Unabhängige Informationen sind für eine fundierte Urteilsbildung unverzichtbar.','La información independiente es imprescindible para formar un criterio fundamentado.'],
['die Meinungsfreiheit','la libertad de expresión','Meinungsfreiheit schützt auch unbequeme und kritische Positionen.','La libertad de expresión protege también posturas incómodas y críticas.'],
['die Verantwortung','la responsabilidad','Redaktionen tragen Verantwortung für die sorgfältige Prüfung ihrer Quellen.','Las redacciones tienen la responsabilidad de verificar cuidadosamente sus fuentes.'],
['hinterfragen','cuestionar / examinar críticamente','Lesende sollten die Herkunft einer Behauptung hinterfragen.','Los lectores deberían cuestionar el origen de una afirmación.'],
['die Zuspitzung, die Zuspitzungen','la exageración / agudización','Eine sprachliche Zuspitzung kann komplexe Zusammenhänge verzerren.','Una exageración lingüística puede distorsionar relaciones complejas.'],
['der Interessenkonflikt, die Interessenkonflikte','el conflicto de intereses','Ein möglicher Interessenkonflikt muss offengelegt werden.','Un posible conflicto de intereses debe hacerse público.'],
['die Einordnung','la contextualización / clasificación','Zur Einordnung einer Aussage gehört auch ihr historischer Kontext.','Contextualizar una afirmación implica también considerar su contexto histórico.']
],lessons:[
['Analizar cobertura y fuentes','Evalúa cómo se seleccionan, contrastan y presentan las noticias.','Berichterstattung nombra la cobertura; Glaubwürdigkeit, la confianza justificada. Usa Konjunktiv I para reproducir afirmaciones: Die Redaktion erklärt, die Quelle sei geprüft worden.'],
['Reconocer sesgos y marcos interpretativos','Identifica cómo la selección léxica y el enfoque influyen en la interpretación.','Voreingenommenheit describe un sesgo previo; Deutungsrahmen, el marco que organiza la interpretación. Hinterfragen exige analizar críticamente una afirmación.'],
['Debatir libertad y responsabilidad','Pondera la libertad de expresión frente a la obligación de evitar daños y desinformación.','Einerseits ... andererseits presenta dos perspectivas. Verantwortung für + acusativo señala quién responde por una decisión.'],
['Interpretar representaciones culturales','Explica cómo el contexto histórico y social modifica la representación de un acontecimiento.','Relativsätze con was retoman una idea completa: Was dabei übersehen wird, ... . Einordnung requiere aportar contexto, no solo resumir.'],
['Formar y justificar un criterio','Construye una valoración propia, distingue hechos de opiniones y señala límites de las fuentes.','Konjunktiv I mantiene distancia en discurso indirecto. Interessenkonflikt y Zuspitzung ayudan a evaluar posibles distorsiones.']
]},
{n:6,title:'Clima, recursos y gobernanza ambiental',desc:'Examina políticas climáticas, conflictos por recursos y estrategias de adaptación; compara soluciones desde una perspectiva científica y social.',grammar:'Las estructuras concesivas y condicionales permiten ponderar políticas: selbst wenn, vorausgesetzt dass y ungeachtet dessen. Partizipialattribute condensan información en textos técnicos. Je ... desto ... expresa correlación entre variables.',trap:'Vorausgesetzt, dass introduce una condición necesaria; selbst wenn expresa una concesión hipotética. No tienen la misma función argumentativa.',v:[
['die Klimaanpassung','la adaptación climática','Klimaanpassung schützt Regionen vor bereits spürbaren Folgen des Klimawandels.','La adaptación climática protege regiones frente a efectos del cambio climático que ya se sienten.'],
['die Emissionsminderung','la reducción de emisiones','Eine wirksame Emissionsminderung erfordert Maßnahmen in mehreren Sektoren.','Una reducción eficaz de emisiones requiere medidas en varios sectores.'],
['die Ressourcenknappheit','la escasez de recursos','Ressourcenknappheit verschärft Verteilungskonflikte zwischen Regionen.','La escasez de recursos agrava los conflictos de distribución entre regiones.'],
['die Kreislaufwirtschaft','la economía circular','Kreislaufwirtschaft soll Materialien möglichst lange im Umlauf halten.','La economía circular pretende mantener los materiales en uso durante el mayor tiempo posible.'],
['die Flächennutzung','el uso del suelo','Die Flächennutzung muss ökologische und wirtschaftliche Interessen ausgleichen.','El uso del suelo debe equilibrar intereses ecológicos y económicos.'],
['die Belastbarkeit','la capacidad de resistencia','Die Belastbarkeit eines Ökosystems hängt von mehreren Faktoren ab.','La capacidad de resistencia de un ecosistema depende de varios factores.'],
['die Versorgungssicherheit','la seguridad del suministro','Versorgungssicherheit gewinnt bei extremen Wetterlagen an Bedeutung.','La seguridad del suministro cobra importancia ante fenómenos meteorológicos extremos.'],
['die Folgekosten','los costes posteriores','Kurzfristige Einsparungen können erhebliche Folgekosten verursachen.','Los ahorros a corto plazo pueden generar costes posteriores considerables.'],
['entgegenwirken','contrarrestar','Gezielte Investitionen können dem Verlust biologischer Vielfalt entgegenwirken.','Las inversiones específicas pueden contrarrestar la pérdida de biodiversidad.'],
['die Abwägung, die Abwägungen','la ponderación','Bei der Abwägung müssen soziale Folgen berücksichtigt werden.','Al ponderar deben tenerse en cuenta las consecuencias sociales.'],
['der Zielkonflikt, die Zielkonflikte','el conflicto entre objetivos','Zwischen bezahlbarer Energie und Klimaschutz besteht nicht zwangsläufig ein Zielkonflikt.','No existe necesariamente un conflicto entre energía asequible y protección climática.'],
['die Wirksamkeit','la eficacia','Die Wirksamkeit einer Maßnahme muss langfristig überprüft werden.','La eficacia de una medida debe evaluarse a largo plazo.']
],lessons:[
['Distinguir mitigación y adaptación','Explica la diferencia entre reducir las causas del cambio climático y gestionar sus efectos.','Emissionsminderung reduce emisiones; Klimaanpassung responde a impactos. Selbst wenn introduce una concesión hipotética y exige verbo al final.'],
['Analizar recursos y distribución','Evalúa cómo la escasez afecta a regiones y grupos sociales de manera desigual.','Ressourcenknappheit y Versorgungssicherheit permiten describir disponibilidad y acceso. Entgegenwirken rige dativo: einer Entwicklung entgegenwirken.'],
['Comparar modelos de producción','Compara economía circular, consumo de materiales y consecuencias del uso del suelo.','Kreislaufwirtschaft busca mantener materiales en circulación. Je effizienter Ressourcen genutzt werden, desto geringer können Folgekosten ausfallen.'],
['Ponderar conflictos ambientales','Contrasta objetivos económicos, sociales y ecológicos sin presentar soluciones simplistas.','Zielkonflikt nombra objetivos en tensión. Ungeachtet + genitivo expresa independencia respecto de una circunstancia; die Abwägung requiere considerar efectos distintos.'],
['Evaluar políticas y eficacia','Propón criterios para medir resultados y revisar una política ambiental.','Vorausgesetzt, dass introduce una condición necesaria. Wirksamkeit se comprueba con resultados; Belastbarkeit describe la capacidad de resistir presiones.']
]}
];
const lessonGroups=[[0,1,2],[3,4,5],[6,7],[8,9],[10,11]];
const types=['mc','order','translate_es_target','write'];
function makeVocab(unitNo,rows){return rows.map((r,i)=>({id:'de_b2_u'+unitNo+'_v'+String(i+1).padStart(2,'0'),target:r[0],esp:r[1],ex:r[2],exEsp:r[3],verification:{status:'not_checked',sources:[]}}));}
function exercise(word,type,words,tag,index){
 const base={vocabId:word.id,explanation:'Práctica de producción y comprensión B2; vocabulario pendiente de cotejo editorial.'};
 if(type==='mc'){const alternatives=words.filter(w=>w.id!==word.id);const a=alternatives[index%alternatives.length],b=alternatives[(index+1)%alternatives.length];const answer=index%3;const options=answer===0?[word.esp,a.esp,b.esp]:answer===1?[a.esp,word.esp,b.esp]:[a.esp,b.esp,word.esp];return {...base,type,prompt:tag+' Selecciona el significado más preciso de «'+word.target+'».',options,answer};}
 if(type==='order'){const correctOrder=word.ex.replace(/[.!?]$/,'').split(/\s+/);const wordsShuffled=[...correctOrder].reverse();if(wordsShuffled.join(' ')===correctOrder.join(' '))wordsShuffled.push(wordsShuffled.shift());return {...base,type,prompt:tag+' Reconstruye la oración formal que contiene «'+word.target+'».',words:wordsShuffled,correctOrder};}
 if(type==='translate_es_target')return {...base,type,prompt:tag+' Traduce al alemán con un registro adecuado: «'+word.exEsp+'».',answer:word.ex,answerLanguage:'de'};
 return {...base,type,prompt:tag+' Redacta una afirmación propia con «'+word.target+'» y añade una precisión o limitación.',hint:'Construye una frase compleja de nivel B2; evita afirmaciones absolutas.',modelAnswer:word.ex+' Dabei müssen jedoch die jeweiligen Rahmenbedingungen berücksichtigt werden.',answerLanguage:'de'};
}
function makeExercises(words,count,tag,offset=0){return Array.from({length:count},(_,i)=>exercise(words[(i+offset)%words.length],types[i%types.length],words,tag+' '+(i+1)+'.',i+offset));}
const units=DATA.map(d=>{
 const vocab=makeVocab(d.n,d.v),introduced=[];
 const lessons=d.lessons.map((spec,i)=>{const current=lessonGroups[i].map(index=>vocab[index].id),review=[...introduced],available=[...review,...current].map(id=>vocab.find(w=>w.id===id));const exercises=makeExercises(available,12,'Lección '+(i+1));introduced.push(...current);return {title:'Lección '+(i+1)+': '+spec[0],objective:spec[1],grammar:spec[2],vocabIds:current,reviewVocabIds:review,exercises};});
 return {unitNumber:d.n,id:'de_b2_u'+d.n,title:'Unidad '+d.n+': '+d.title,desc:d.desc,grammar:d.grammar,trap:{title:'Precisión B2',detail:d.trap},vocab,lessons,exercises:makeExercises(vocab,16,'Repaso de unidad')};
});
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.de=root.GUARDI_CURRICULUM_BLOCKS.de||{};
root.GUARDI_CURRICULUM_BLOCKS.de.B2=root.GUARDI_CURRICULUM_BLOCKS.de.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.de.B2['04-06']={units};
})(typeof window!=='undefined'?window:globalThis);
