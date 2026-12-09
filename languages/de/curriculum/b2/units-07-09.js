/* German B2 curriculum batch U7-U9. Vocabulary verification remains explicitly pending. */
(function(root){
'use strict';
const DATA=[
{n:7,title:'Salud pública, investigación y dilemas bioéticos',desc:'Evalúa decisiones sanitarias, evidencia científica y dilemas bioéticos; distingue riesgos individuales, responsabilidad colectiva y límites de la intervención.',grammar:'La argumentación científica requiere Konjunktiv II para hipótesis y recomendaciones prudentes: Es wäre sinnvoll, ... . Infinitivgruppen con um ... zu expresan finalidad; je nachdem, ob ... introduce dependencia de una condición.',trap:'Un estudio que muestra correlación no demuestra por sí solo causalidad. Usa Hinweise auf y nicht zwangsläufig, para evitar conclusiones absolutas.',v:[
['die Prävention','la prevención','Gezielte Prävention kann langfristige Gesundheitsrisiken verringern.','La prevención específica puede reducir riesgos sanitarios a largo plazo.'],
['die Versorgungslücke, die Versorgungslücken','la carencia de atención','In ländlichen Gebieten besteht teilweise eine erhebliche Versorgungslücke.','En zonas rurales existe en parte una importante carencia de atención.'],
['die Nebenwirkung, die Nebenwirkungen','el efecto secundario','Mögliche Nebenwirkungen müssen verständlich erläutert werden.','Los posibles efectos secundarios deben explicarse de forma comprensible.'],
['die Studienlage','el conjunto de estudios disponibles','Die aktuelle Studienlage erlaubt noch keine eindeutige Schlussfolgerung.','El conjunto actual de estudios todavía no permite una conclusión inequívoca.'],
['die Einwilligung','el consentimiento','Eine informierte Einwilligung setzt eine verständliche Aufklärung voraus.','El consentimiento informado requiere una explicación comprensible.'],
['die Selbstbestimmung','la autodeterminación','Medizinische Entscheidungen sollten die Selbstbestimmung der Betroffenen achten.','Las decisiones médicas deberían respetar la autodeterminación de las personas afectadas.'],
['die Risikobewertung','la evaluación de riesgos','Eine transparente Risikobewertung berücksichtigt Unsicherheiten.','Una evaluación transparente de riesgos tiene en cuenta las incertidumbres.'],
['die Datengrundlage, die Datengrundlagen','la base de datos / evidencia','Die Datengrundlage muss repräsentativ und nachvollziehbar sein.','La base de datos debe ser representativa y comprensible.'],
['abwägen','sopesar','Vor einer Empfehlung sind Nutzen und mögliche Schäden abzuwägen.','Antes de recomendar algo hay que sopesar los beneficios y los posibles daños.'],
['die Chancengleichheit','la igualdad de oportunidades','Chancengleichheit im Gesundheitswesen bleibt eine gesellschaftliche Herausforderung.','La igualdad de oportunidades en la atención sanitaria sigue siendo un reto social.'],
['die Leitlinie, die Leitlinien','la directriz clínica','Eine Leitlinie fasst den aktuellen fachlichen Kenntnisstand zusammen.','Una directriz resume el conocimiento técnico actual.'],
['vertretbar','justificable / aceptable','Die Entscheidung ist nur unter klar definierten Bedingungen vertretbar.','La decisión solo es justificable bajo condiciones claramente definidas.']
],lessons:[
['Interpretar evidencia y estudios','Distingue resultados, limitaciones metodológicas y conclusiones justificadas.','Studienlage resume la evidencia disponible. Hinweise auf indica indicios, no prueba definitiva. Es wäre verfrüht, daraus eine allgemeine Regel abzuleiten.'],
['Evaluar riesgos y beneficios','Compara probabilidades, gravedad y posibles efectos secundarios antes de recomendar una intervención.','Risikobewertung requiere datos y reconocer incertidumbre. Nutzen und Schäden abwägen es una combinación frecuente; mögliche Nebenwirkungen deben explicitarse.'],
['Debatir consentimiento y autonomía','Argumenta cómo garantizar decisiones informadas y respetar la autodeterminación.','Einwilligung presupone Aufklärung. Um eine informierte Entscheidung zu ermöglichen, müssen Alternativen verständlich erklärt werden: um ... zu expresa finalidad.'],
['Analizar acceso y prevención','Examina desigualdades territoriales y sociales en el acceso a la atención.','Versorgungslücke nombra una carencia estructural. Chancengleichheit se refiere a oportunidades comparables, no necesariamente a resultados idénticos.'],
['Formular recomendaciones prudentes','Propón criterios de decisión y reconoce cuándo la evidencia no basta para una conclusión firme.','Konjunktiv II suaviza recomendaciones: Es wäre vertretbar, sofern ... . Je nachdem, ob ... muestra que la valoración depende de la condición.']
]},
{n:8,title:'Digitalización, inteligencia artificial y privacidad',desc:'Examina el impacto de sistemas automatizados, protección de datos y transformación digital; valora transparencia, responsabilidad y consecuencias sociales.',grammar:'Las construcciones pasivas impersonales describen procesos técnicos: Dabei werden Daten verarbeitet. Relativos con dessen/deren expresan posesión; als ob + Konjunktiv II presenta una apariencia hipotética.',trap:'Datenschutz se refiere a la protección de datos personales; Datensicherheit, a la seguridad técnica de los datos. Son conceptos relacionados, pero no intercambiables.',v:[
['die Datenverarbeitung','el tratamiento de datos','Die Datenverarbeitung muss transparent und zweckgebunden erfolgen.','El tratamiento de datos debe realizarse de forma transparente y limitada a su finalidad.'],
['die Nachvollziehbarkeit','la trazabilidad / explicabilidad','Die Nachvollziehbarkeit automatisierter Entscheidungen ist entscheidend.','La trazabilidad de las decisiones automatizadas es fundamental.'],
['die Verzerrung, die Verzerrungen','el sesgo / distorsión','Verzerrungen in Trainingsdaten können systematische Nachteile verstärken.','Los sesgos en los datos de entrenamiento pueden reforzar desventajas sistemáticas.'],
['die Rechenschaft','la rendición de cuentas','Für folgenreiche automatisierte Entscheidungen muss Rechenschaft abgelegt werden.','Debe rendirse cuentas por decisiones automatizadas de gran impacto.'],
['die Zweckbindung','la limitación a una finalidad','Die Zweckbindung begrenzt die Nutzung personenbezogener Informationen.','La limitación de finalidad restringe el uso de información personal.'],
['die Schnittstelle, die Schnittstellen','la interfaz','Eine verständliche Schnittstelle erleichtert die Kontrolle durch Nutzende.','Una interfaz comprensible facilita el control por parte de los usuarios.'],
['die Überwachung','la vigilancia','Eine umfassende Überwachung kann Grundrechte beeinträchtigen.','Una vigilancia exhaustiva puede perjudicar derechos fundamentales.'],
['die Datenhoheit','el control sobre los datos','Datenhoheit betrifft die Frage, wer über persönliche Informationen bestimmen darf.','El control sobre los datos plantea quién puede decidir sobre la información personal.'],
['automatisieren','automatizar','Nicht jeder Verwaltungsprozess lässt sich sinnvoll automatisieren.','No todos los procesos administrativos pueden automatizarse de manera útil.'],
['die Zugänglichkeit','la accesibilidad','Digitale Angebote müssen auch für Menschen mit Einschränkungen zugänglich sein.','Los servicios digitales también deben ser accesibles para personas con limitaciones.'],
['die Sicherheitslücke, die Sicherheitslücken','la vulnerabilidad de seguridad','Eine unentdeckte Sicherheitslücke kann sensible Daten gefährden.','Una vulnerabilidad no detectada puede poner en peligro datos sensibles.'],
['missbrauchsanfällig','susceptible de abuso','Intransparente Systeme sind besonders missbrauchsanfällig.','Los sistemas opacos son especialmente susceptibles de abuso.']
],lessons:[
['Describir sistemas y flujos de datos','Explica qué información se recoge, procesa y conserva en un servicio digital.','Datenverarbeitung describe el proceso; Zweckbindung limita su finalidad. En pasiva: Personenbezogene Daten werden verschlüsselt gespeichert.'],
['Evaluar decisiones automatizadas','Analiza criterios, sesgos y posibilidades de impugnar resultados automatizados.','Verzerrung puede surgir en datos o diseño. Nachvollziehbarkeit permite examinar una decisión; dessen/deren enlaza posesión con un antecedente.'],
['Debatir privacidad y vigilancia','Pondera seguridad, derechos fundamentales y límites de la supervisión digital.','Datenschutz no equivale a Datensicherheit. Überwachung puede afectar derechos; Datenhoheit pregunta quién controla la información.'],
['Diseñar servicios accesibles y seguros','Propón mejoras de interfaz, accesibilidad y protección frente a vulnerabilidades.','Zugänglichkeit incluye barreras de uso. Sicherheitslücke es una debilidad técnica; missbrauchsanfällig describe el riesgo de uso indebido.'],
['Exigir transparencia y responsabilidad','Formula criterios para auditar sistemas y asignar responsabilidades por sus efectos.','Rechenschaft ablegen significa rendir cuentas. Als ob + Konjunktiv II expresa apariencia: Das System arbeitet, als ob es fehlerfrei wäre.']
]},
{n:9,title:'Migración, identidad y cohesión social',desc:'Analiza movilidad humana, integración, pertenencia e identidad múltiple; debate políticas de acogida y participación desde perspectivas diversas.',grammar:'Conectores concesivos como wenngleich y obgleich introducen reservas; indem explica el medio o procedimiento. Nominalizaciones como die Zugehörigkeit y die Teilhabe permiten condensar argumentos formales.',trap:'Integration no significa asimilación completa. Zugehörigkeit puede coexistir con identidades múltiples y vínculos transnacionales.',v:[
['die Zugehörigkeit','la pertenencia','Zugehörigkeit entsteht durch soziale Beziehungen und gemeinsame Erfahrungen.','La pertenencia surge mediante relaciones sociales y experiencias compartidas.'],
['die Teilhabe','la participación plena','Gesellschaftliche Teilhabe setzt faire Zugänge zu Bildung und Arbeit voraus.','La participación plena en la sociedad requiere acceso justo a la educación y al trabajo.'],
['der Aufenthaltstitel, die Aufenthaltstitel','el título de residencia / permiso de residencia','Der Aufenthaltstitel ist an bestimmte rechtliche Voraussetzungen gebunden.','El título de residencia está sujeto a determinados requisitos legales.'],
['die Anerkennung','el reconocimiento / homologación','Die Anerkennung ausländischer Abschlüsse erleichtert den Berufseinstieg.','El reconocimiento de títulos extranjeros facilita el acceso al empleo.'],
['die Mehrsprachigkeit','el multilingüismo','Mehrsprachigkeit kann eine gesellschaftliche und berufliche Ressource sein.','El multilingüismo puede ser un recurso social y profesional.'],
['die Diskriminierung, die Diskriminierungen','la discriminación','Wirksame Maßnahmen müssen strukturelle Diskriminierung berücksichtigen.','Las medidas eficaces deben tener en cuenta la discriminación estructural.'],
['die Aufnahmegesellschaft, die Aufnahmegesellschaften','la sociedad de acogida','Auch die Aufnahmegesellschaft verändert sich durch Migration.','La sociedad de acogida también cambia a través de la migración.'],
['die Rückkehrperspektive, die Rückkehrperspektiven','la perspectiva de retorno','Eine Rückkehrperspektive hängt von persönlichen und politischen Umständen ab.','La perspectiva de retorno depende de circunstancias personales y políticas.'],
['sich zurechtfinden','orientarse / desenvolverse','Neu Zugewanderte müssen sich in komplexen Verwaltungsstrukturen zurechtfinden.','Las personas recién llegadas deben desenvolverse en estructuras administrativas complejas.'],
['die Vermittlung','la mediación','Sprachliche Vermittlung kann Missverständnisse in Behörden vermeiden.','La mediación lingüística puede evitar malentendidos en las instituciones públicas.'],
['die Herkunft','el origen / procedencia','Die Herkunft einer Person sagt wenig über ihre individuellen Erfahrungen aus.','El origen de una persona dice poco sobre sus experiencias individuales.'],
['wechselseitig','mutuo / recíproco','Integration ist ein wechselseitiger gesellschaftlicher Prozess.','La integración es un proceso social recíproco.']
],lessons:[
['Explorar pertenencia e identidad','Explica cómo se construyen identidades personales y colectivas en contextos diversos.','Zugehörigkeit no exige una identidad única. Herkunft no determina experiencias; wenngleich introduce una concesión que matiza una afirmación.'],
['Analizar acceso y reconocimiento','Evalúa obstáculos administrativos y profesionales que afectan a personas migrantes.','Aufenthaltstitel es el término general para un título de residencia en el marco jurídico alemán. Anerkennung ausländischer Abschlüsse facilita el acceso profesional; sich zurechtfinden rige en reflexivo.'],
['Debatir integración y participación','Compara políticas que favorecen Teilhabe sin imponer asimilación cultural.','Teilhabe implica participación efectiva. Integration es wechselseitig: indem beide Seiten Zugänge schaffen, wird Austausch ermöglicht.'],
['Valorar multilingüismo y mediación','Argumenta cómo las lenguas y la mediación mejoran la comunicación institucional y social.','Mehrsprachigkeit puede ser un recurso. Vermittlung ayuda a evitar malentendidos; Herkunft no debe usarse como estereotipo.'],
['Proponer políticas de cohesión','Diseña medidas que reduzcan discriminación y fortalezcan relaciones entre comunidades.','Aufnahmegesellschaft también cambia. Obgleich introduce una concesión formal; Rückkehrperspektive depende de condiciones que no pueden generalizarse.']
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
root.GUARDI_CURRICULUM_BLOCKS.de.B2['07-09']={units};
})(typeof window!=='undefined'?window:globalThis);
