/* German B2 curriculum batch U1-U3. Vocabulary verification remains explicitly pending. */
(function(root){
'use strict';
const DATA=[
{n:1,title:'Argumentación compleja y retórica',desc:'Defiende una tesis con argumentos matizados, reconoce objeciones y construye conclusiones coherentes en debates formales.',grammar:'B2 exige relacionar ideas con conectores precisos: insofern, als; sofern; wohingegen, nichtsdestotrotz y demzufolge. Las construcciones concesivas y restrictivas permiten matizar una tesis. La nominalización condensa procesos y aporta un registro formal: obwohl die Kosten steigen → trotz steigender Kosten.',trap:'No confundas trotzdem (adverbio en oración principal, con inversión) con obwohl (conjunción subordinante, verbo al final). Pese a su significado próximo, su sintaxis es distinta.',v:[
['die These, die Thesen','la tesis','Die These lässt sich anhand mehrerer Beispiele überprüfen.','La tesis puede comprobarse mediante varios ejemplos.'],
['die Gegenargumentation, die Gegenargumentationen','la contraargumentación','Eine überzeugende Gegenargumentation greift die stärksten Einwände auf.','Una contraargumentación convincente aborda las objeciones más sólidas.'],
['der Einwand, die Einwände','la objeción','Der Einwand ist berechtigt, widerlegt die These jedoch nicht.','La objeción es válida, pero no refuta la tesis.'],
['abwägen','sopesar / ponderar','Vor einer Entscheidung sollte man die Folgen sorgfältig abwägen.','Antes de decidir conviene sopesar cuidadosamente las consecuencias.'],
['die Voraussetzung, die Voraussetzungen','la condición previa','Unter der Voraussetzung, dass alle zustimmen, kann das Experiment beginnen.','Con la condición de que todos estén de acuerdo, puede comenzar el experimento.'],
['nichtsdestotrotz','no obstante / aun así','Die Datenlage ist begrenzt; nichtsdestotrotz ist der Befund relevant.','Los datos son limitados; aun así, el hallazgo es relevante.'],
['demzufolge','por consiguiente','Die Nachfrage ist gesunken; demzufolge wurde die Planung angepasst.','La demanda ha disminuido; por consiguiente, se adaptó la planificación.'],
['die Schlussfolgerung, die Schlussfolgerungen','la conclusión / deducción','Diese Schlussfolgerung ergibt sich nicht unmittelbar aus den Zahlen.','Esta conclusión no se desprende directamente de las cifras.'],
['einschränken','limitar / matizar','Diese Aussage muss in mehrfacher Hinsicht eingeschränkt werden.','Esta afirmación debe matizarse en varios aspectos.'],
['die Tragweite','el alcance / la trascendencia','Die Tragweite der Reform wurde zunächst unterschätzt.','Al principio se subestimó el alcance de la reforma.'],
['wohingegen','mientras que / en cambio','Ein Ansatz ist kostengünstig, wohingegen der andere präzisere Ergebnisse liefert.','Un enfoque es económico, mientras que el otro ofrece resultados más precisos.'],
['die Überzeugungskraft','la fuerza persuasiva','Die Überzeugungskraft eines Arguments hängt auch von seiner Begründung ab.','La fuerza persuasiva de un argumento también depende de su justificación.']
],lessons:[
['Formular y delimitar una tesis','Presenta una tesis precisa y delimita el alcance de lo que afirmas.','Usa zwar ... aber para conceder y restringir. La nominalización permite un registro formal: die Untersuchung der Folgen statt dass man die Folgen untersucht.'],
['Desarrollar argumentos y pruebas','Sostén una postura con razones, ejemplos y evidencias pertinentes.','Demzufolge introduce una consecuencia en oración principal. Insofern, als introduce una subordinada que precisa el alcance de una afirmación; el verbo va al final.'],
['Responder a objeciones','Reconoce una objeción válida y explica por qué no invalida toda la tesis.','Obwohl rige una subordinada con verbo final; trotzdem introduce una principal con verbo en segunda posición. Einwand y Gegenargumentation ayudan a estructurar la respuesta.'],
['Matizar y comparar posiciones','Compara propuestas y señala condiciones, límites y diferencias relevantes.','Wohingegen contrapone dos hechos en una subordinada. Sofern expresa una condición; nichtsdestotrotz introduce una concesión en la oración principal.'],
['Construir una conclusión sólida','Resume los argumentos y formula una conclusión proporcionada a la evidencia.','Una Schlussfolgerung debe derivarse de las premisas. Usa Tragweite para hablar del alcance y einschränken para evitar generalizaciones excesivas.']
]},
{n:2,title:'Ciencia, investigación y conocimiento',desc:'Describe procesos de investigación, interpreta resultados y comunica hallazgos distinguiendo datos, hipótesis y límites metodológicos.',grammar:'El registro científico utiliza con frecuencia la voz pasiva y construcciones impersonales: Die Daten wurden erhoben; es lässt sich feststellen, dass ... Los atributos participiales condensan información: die im Labor untersuchten Proben. El Konjunktiv I permite reproducir afirmaciones ajenas sin asumirlas como propias.',trap:'El Konjunktiv I señala discurso referido, no una hipótesis propia. Si coincide con el indicativo y genera ambigüedad, puede usarse Konjunktiv II como forma de sustitución.',v:[
['die Datenerhebung, die Datenerhebungen','la recopilación de datos','Die Datenerhebung erfolgte unter standardisierten Bedingungen.','La recopilación de datos se realizó en condiciones estandarizadas.'],
['der Befund, die Befunde','el hallazgo','Der Befund muss in weiteren Studien bestätigt werden.','El hallazgo debe confirmarse en estudios posteriores.'],
['die Stichprobe, die Stichproben','la muestra (estadística)','Die Stichprobe bildet nicht alle Altersgruppen gleichmäßig ab.','La muestra no representa por igual a todos los grupos de edad.'],
['die Hypothese, die Hypothesen','la hipótesis','Die Hypothese wurde anhand der Messwerte überprüft.','La hipótesis se comprobó mediante los valores medidos.'],
['nachweisen','demostrar / comprobar','Die Forschenden konnten einen Zusammenhang nachweisen.','Los investigadores pudieron demostrar una relación.'],
['die Aussagekraft','el valor informativo / la capacidad explicativa','Die Aussagekraft der Studie ist wegen der kleinen Stichprobe begrenzt.','El valor informativo del estudio es limitado por el tamaño reducido de la muestra.'],
['die Replikation, die Replikationen','la replicación','Eine unabhängige Replikation bestätigte die zentralen Ergebnisse.','Una replicación independiente confirmó los resultados principales.'],
['auswerten','evaluar / analizar datos','Anschließend wurden die Antworten systematisch ausgewertet.','Después se analizaron sistemáticamente las respuestas.'],
['die Verzerrung, die Verzerrungen','el sesgo / la distorsión','Eine unbewusste Verzerrung kann die Ergebnisse beeinflussen.','Un sesgo inconsciente puede influir en los resultados.'],
['laut','según / de acuerdo con','Laut dem Bericht ist ein weiterer Vergleich erforderlich.','Según el informe, hace falta otra comparación.'],
['der Zusammenhang, die Zusammenhänge','la relación / correlación','Aus einer Korrelation folgt nicht automatisch ein ursächlicher Zusammenhang.','De una correlación no se deduce automáticamente una relación causal.'],
['nachvollziehbar','comprensible / verificable','Die Methodik muss für andere Forschende nachvollziehbar sein.','La metodología debe ser comprensible para otros investigadores.']
],lessons:[
['Plantear preguntas e hipótesis','Formula una pregunta de investigación y distingue hipótesis de resultados.','Una hipótesis se überprüfen o widerlegen. Las preguntas indirectas introducidas por ob exigen el verbo al final.'],
['Describir métodos y procedimientos','Explica cómo se obtuvo una muestra y cómo se recopilaron los datos.','La voz pasiva destaca el proceso: Die Daten wurden erhoben. Los atributos participiales condensan información: die sorgfältig ausgewählten Proben.'],
['Presentar e interpretar hallazgos','Resume resultados sin convertir una correlación en causalidad.','Es lässt sich feststellen, dass ... presenta una observación impersonal. Aussagekraft y Stichprobe sirven para precisar los límites del resultado.'],
['Referir fuentes y afirmaciones','Atribuye correctamente las afirmaciones a informes, autores o equipos de investigación.','Konjunktiv I reproduce discurso indirecto: Die Autorin erklärt, die Ergebnisse seien vorläufig. Laut + dativo introduce la fuente.'],
['Evaluar límites y reproducibilidad','Explica posibles sesgos y qué necesitaría una investigación posterior.','Nachvollziehbar describe un método que puede seguirse y verificarse. Usa wegen + genitivo en registro formal para explicar limitaciones.']
]},
{n:3,title:'Economía, innovación y transformación laboral',desc:'Analiza cambios económicos y tecnológicos, evalúa decisiones empresariales y debate sus consecuencias para el empleo y la sociedad.',grammar:'Para expresar escenarios y recomendaciones se usa Konjunktiv II: Es wäre sinnvoll, wenn ...; Unternehmen sollten ... El Futur I expresa previsiones y el Futur II una suposición sobre un hecho ya concluido. Las construcciones con indem explican el medio; dadurch dass destaca el mecanismo.',trap:'Indem introduce el medio o procedimiento y exige verbo al final. Dadurch expresa una consecuencia en una oración principal; dadurch, dass introduce el mecanismo en una subordinada.',v:[
['der Strukturwandel','la transformación estructural','Der Strukturwandel verändert ganze Branchen und Berufsbilder.','La transformación estructural cambia sectores enteros y perfiles profesionales.'],
['die Wertschöpfung, die Wertschöpfungen','la creación de valor','Digitale Dienstleistungen tragen zunehmend zur Wertschöpfung bei.','Los servicios digitales contribuyen cada vez más a la creación de valor.'],
['die Lieferkette, die Lieferketten','la cadena de suministro','Unternehmen müssen ihre Lieferketten widerstandsfähiger gestalten.','Las empresas deben hacer más resilientes sus cadenas de suministro.'],
['die Fachkraft, die Fachkräfte','el trabajador cualificado / especialista','In vielen Regionen fehlen qualifizierte Fachkräfte.','En muchas regiones faltan trabajadores cualificados.'],
['die Umstrukturierung, die Umstrukturierungen','la reestructuración','Die Umstrukturierung soll Abläufe vereinfachen und Kosten senken.','La reestructuración pretende simplificar procesos y reducir costes.'],
['nachhaltig','sostenible','Eine nachhaltige Investition berücksichtigt langfristige Folgen.','Una inversión sostenible tiene en cuenta las consecuencias a largo plazo.'],
['die Wettbewerbsfähigkeit','la competitividad','Innovation kann die Wettbewerbsfähigkeit eines Betriebs stärken.','La innovación puede fortalecer la competitividad de una empresa.'],
['die Rahmenbedingung, die Rahmenbedingungen','la condición marco / el contexto regulatorio','Klare Rahmenbedingungen erleichtern langfristige Investitionen.','Unas condiciones marco claras facilitan las inversiones a largo plazo.'],
['sich durchsetzen','imponerse / abrirse paso','Neue Arbeitsmodelle setzen sich nicht in allen Branchen gleich schnell durch.','Los nuevos modelos laborales no se imponen igual de rápido en todos los sectores.'],
['die Auslastung','el nivel de utilización / ocupación','Eine flexible Planung verbessert die Auslastung der Anlagen.','Una planificación flexible mejora el nivel de utilización de las instalaciones.'],
['der Engpass, die Engpässe','el cuello de botella / la escasez','Ein Mangel an Bauteilen wurde zum entscheidenden Engpass.','La falta de componentes se convirtió en el cuello de botella decisivo.'],
['die Umstellung, die Umstellungen','la transición / adaptación','Die Umstellung auf erneuerbare Energien erfordert Investitionen.','La transición a energías renovables requiere inversiones.']
],lessons:[
['Analizar cambios estructurales','Describe cómo la innovación modifica sectores, tareas y perfiles profesionales.','Strukturwandel y Umstellung nombran procesos distintos. Usa Futur I para previsiones y Konjunktiv II para escenarios posibles: Die Branche könnte sich verändern.'],
['Evaluar estrategias empresariales','Compara decisiones de inversión, competitividad y sostenibilidad.','Indem explica el medio: Ein Betrieb spart Energie, indem er Prozesse optimiert. Nachhaltig suele referirse a efectos duraderos y no solo a una ventaja inmediata.'],
['Debatir el futuro del empleo','Valora oportunidades, riesgos y necesidades de cualificación.','Konjunktiv II suaviza recomendaciones: Unternehmen sollten ...; Es wäre sinnvoll, wenn ... La subordinada con wenn lleva el verbo al final.'],
['Explicar cadenas y cuellos de botella','Describe cómo una interrupción afecta a proveedores, producción y entregas.','Dadurch, dass explica el mecanismo de una consecuencia. Lieferkette, Engpass y Auslastung permiten describir procesos interdependientes.'],
['Proponer una transición viable','Formula medidas realistas para adaptar una organización a nuevas condiciones.','Futur II puede expresar una suposición sobre algo ya completado: Bis dahin wird der Betrieb die Umstellung abgeschlossen haben. Rahmenbedingungen aparece habitualmente en plural.']
]}
];
const lessonGroups=[[0,1,2],[3,4,5],[6,7],[8,9],[10,11]];
const types=['mc','order','translate_es_target','write'];
function makeVocab(unitNo,rows){return rows.map((r,i)=>({id:'de_b2_u'+unitNo+'_v'+String(i+1).padStart(2,'0'),target:r[0],esp:r[1],ex:r[2],exEsp:r[3],verification:{status:'not_checked',sources:[]}}));}
function exercise(word,type,words,tag,index){
 const base={vocabId:word.id,explanation:'Práctica de producción y comprensión B2; vocabulario pendiente de cotejo editorial.'};
 if(type==='mc'){
  const alternatives=words.filter(w=>w.id!==word.id);
  const a=alternatives[index%alternatives.length],b=alternatives[(index+1)%alternatives.length];
  const answer=index%3;
  const options=answer===0?[word.esp,a.esp,b.esp]:answer===1?[a.esp,word.esp,b.esp]:[a.esp,b.esp,word.esp];
  return {...base,type,prompt:tag+' Selecciona el significado más preciso de «'+word.target+'».',options,answer};
 }
 if(type==='order'){
  const correctOrder=word.ex.replace(/[.!?]$/,'').split(/\s+/);
  const wordsShuffled=[...correctOrder].reverse();
  if(wordsShuffled.join(' ')===correctOrder.join(' '))wordsShuffled.push(wordsShuffled.shift());
  return {...base,type,prompt:tag+' Reconstruye la oración formal que contiene «'+word.target+'».',words:wordsShuffled,correctOrder};
 }
 if(type==='translate_es_target')return {...base,type,prompt:tag+' Traduce al alemán con un registro adecuado: «'+word.exEsp+'».',answer:word.ex,answerLanguage:'de'};
 return {...base,type,prompt:tag+' Redacta una afirmación propia con «'+word.target+'» y añade una precisión o limitación.',hint:'Construye una frase compleja de nivel B2; evita afirmaciones absolutas.',modelAnswer:word.ex+' Dabei müssen jedoch die jeweiligen Rahmenbedingungen berücksichtigt werden.',answerLanguage:'de'};
}
function makeExercises(words,count,tag,offset=0){return Array.from({length:count},(_,i)=>exercise(words[(i+offset)%words.length],types[i%types.length],words,tag+' '+(i+1)+'.',i+offset));}
const units=DATA.map(d=>{
 const vocab=makeVocab(d.n,d.v),introduced=[];
 const lessons=d.lessons.map((spec,i)=>{
  const current=lessonGroups[i].map(index=>vocab[index].id),review=[...introduced];
  const available=[...review,...current].map(id=>vocab.find(w=>w.id===id));
  const exercises=makeExercises(available,12,'Lección '+(i+1));
  introduced.push(...current);
  return {title:'Lección '+(i+1)+': '+spec[0],objective:spec[1],grammar:spec[2],vocabIds:current,reviewVocabIds:review,exercises};
 });
 return {unitNumber:d.n,id:'de_b2_u'+d.n,title:'Unidad '+d.n+': '+d.title,desc:d.desc,grammar:d.grammar,trap:{title:'Precisión B2',detail:d.trap},vocab,lessons,exercises:makeExercises(vocab,16,'Repaso de unidad')};
});
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.de=root.GUARDI_CURRICULUM_BLOCKS.de||{};
root.GUARDI_CURRICULUM_BLOCKS.de.B2=root.GUARDI_CURRICULUM_BLOCKS.de.B2||{};
root.GUARDI_CURRICULUM_BLOCKS.de.B2['01-03']={units};
})(typeof window!=='undefined'?window:globalThis);
