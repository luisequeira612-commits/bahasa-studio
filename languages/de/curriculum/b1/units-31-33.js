/* German B1 curriculum batch U31-U33. Vocabulary verification remains explicitly pending. */
(function(root){'use strict';
const DATA=[
{n:31,title:'Ciudad, vivienda y desarrollo urbano sostenible',desc:'Describe cambios urbanos, compara opciones de vivienda y argumenta sobre movilidad y espacios públicos sostenibles.',grammar:'Las subordinadas con damit expresan finalidad y usan verbo final; um ... zu se emplea cuando el sujeto de ambas acciones coincide. Con je ... desto se comparan cambios proporcionales.',trap:'Damit puede usarse aunque el sujeto coincida; um ... zu suele ser más conciso cuando el sujeto es el mismo. Je ... desto expresa una relación proporcional.',v:[
['die Wohnungsnot','la escasez de vivienda','In vielen Städten verschärft sich die Wohnungsnot.','En muchas ciudades se agrava la escasez de vivienda.'],
['der Wohnraum','el espacio habitable','Bezahlbarer Wohnraum ist für Familien besonders wichtig.','La vivienda asequible es especialmente importante para las familias.'],
['die Infrastruktur','la infraestructura','Eine gute Infrastruktur erleichtert den Alltag.','Una buena infraestructura facilita la vida cotidiana.'],
['der Nahverkehr','el transporte público local','Ein zuverlässiger Nahverkehr kann den Autoverkehr verringern.','Un transporte público local fiable puede reducir el tráfico de automóviles.'],
['die Fußgängerzone, die Fußgängerzonen','la zona peatonal','Die Fußgängerzone wurde nach einer langen Diskussion erweitert.','La zona peatonal se amplió después de un largo debate.'],
['die Grünfläche, die Grünflächen','el espacio verde','Neue Grünflächen verbessern die Lebensqualität im Viertel.','Los nuevos espacios verdes mejoran la calidad de vida del barrio.'],
['die Stadtplanung','la planificación urbana','Bei der Stadtplanung müssen verschiedene Interessen berücksichtigt werden.','En la planificación urbana deben tenerse en cuenta distintos intereses.'],
['nachhaltig','sostenible','Nachhaltige Stadtentwicklung braucht langfristige Entscheidungen.','El desarrollo urbano sostenible necesita decisiones a largo plazo.'],
['sanieren','renovar / rehabilitar','Die Gemeinde möchte ältere Gebäude energetisch sanieren.','El municipio quiere rehabilitar energéticamente edificios antiguos.'],
['die Miete, die Mieten','el alquiler','Steigende Mieten belasten viele Haushalte.','El aumento de los alquileres afecta a muchos hogares.'],
['die Baustelle, die Baustellen','la obra / zona de construcción','Wegen der Baustelle wird eine Straße vorübergehend gesperrt.','Debido a las obras, una calle se cerrará temporalmente.'],
['die Beteiligung','la participación','Die Beteiligung der Anwohner verbessert die Planung.','La participación de los residentes mejora la planificación.']
],lessons:[
['Vivienda y acceso','Explica problemas de vivienda y compara alternativas habitacionales.','Wohnungsnot y Wohnraum. wegen introduce una causa con genitivo en el registro formal.'],
['Movilidad urbana','Compara medios de transporte y propone mejoras para los desplazamientos.','Nahverkehr e Infrastruktur. damit expresa finalidad con verbo final.'],
['Espacios públicos','Describe parques, zonas peatonales y necesidades del vecindario.','Grünfläche y Fußgängerzone. Relativas precisan características de los lugares.'],
['Planificación sostenible','Explica medidas urbanas y sus efectos a largo plazo.','Stadtplanung y nachhaltig. um ... zu expresa finalidad con sujeto compartido.'],
['Participación ciudadana','Argumenta cómo integrar a residentes en decisiones locales.','Beteiligung y sanieren. je ... desto expresa una relación proporcional.']
]},
{n:32,title:'Consumo, economía circular y responsabilidad',desc:'Evalúa hábitos de compra, explica el ciclo de vida de los productos y propone decisiones de consumo más responsables.',grammar:'Las construcciones pasivas permiten destacar procesos: Produkte werden wiederverwendet. Con obwohl se introduce una concesión; trotzdem conecta una oración principal con contraste.',trap:'Obwohl introduce subordinada con verbo final; trotzdem ocupa una posición en la principal y el verbo conjugado queda en segunda posición.',v:[
['der Verbrauch','el consumo','Der Verbrauch von Energie lässt sich im Alltag reduzieren.','El consumo de energía puede reducirse en la vida cotidiana.'],
['die Verpackung, die Verpackungen','el envase / embalaje','Viele Verpackungen bestehen aus mehreren Materialien.','Muchos envases están hechos de varios materiales.'],
['wiederverwenden','reutilizar','Man kann Behälter reinigen und wiederverwenden.','Se pueden limpiar y reutilizar los recipientes.'],
['die Kreislaufwirtschaft','la economía circular','Die Kreislaufwirtschaft soll Rohstoffe länger im Umlauf halten.','La economía circular pretende mantener las materias primas en circulación durante más tiempo.'],
['der Rohstoff, die Rohstoffe','la materia prima, las materias primas','Seltene Rohstoffe müssen verantwortungsvoll eingesetzt werden.','Las materias primas escasas deben utilizarse responsablemente.'],
['die Lieferkette, die Lieferketten','la cadena de suministro','Unternehmen sollten ihre Lieferketten transparenter machen.','Las empresas deberían hacer más transparentes sus cadenas de suministro.'],
['die Herstellung','la fabricación','Bei der Herstellung entstehen manchmal vermeidbare Abfälle.','Durante la fabricación a veces se generan residuos evitables.'],
['reparieren','reparar','Ein repariertes Gerät muss nicht sofort ersetzt werden.','Un aparato reparado no tiene que sustituirse inmediatamente.'],
['langlebig','duradero','Langlebige Produkte können langfristig Kosten sparen.','Los productos duraderos pueden ahorrar costes a largo plazo.'],
['die Entsorgung','la eliminación / gestión de residuos','Die richtige Entsorgung schützt Boden und Wasser.','La eliminación correcta de residuos protege el suelo y el agua.'],
['verzichten auf + Akk.','prescindir de','Viele Menschen verzichten auf unnötige Einwegprodukte.','Muchas personas prescinden de productos desechables innecesarios.'],
['die Kaufentscheidung, die Kaufentscheidungen','la decisión de compra','Eine bewusste Kaufentscheidung berücksichtigt Qualität und Herkunft.','Una decisión de compra consciente tiene en cuenta la calidad y el origen.']
],lessons:[
['Hábitos de consumo','Describe hábitos de compra y evalúa el consumo de recursos.','Verbrauch y Kaufentscheidung. obwohl introduce una concesión.'],
['Materiales y envases','Compara materiales y explica cómo reducir residuos de envases.','Verpackung y Rohstoffe. La pasiva destaca el tratamiento de materiales.'],
['Reutilización y reparación','Propone alternativas a los productos de un solo uso.','wiederverwenden y reparieren. Infinitivos con zu expresan recomendaciones.'],
['Producción responsable','Explica fabricación, durabilidad y transparencia de proveedores.','Herstellung y Lieferkette. Relativas describen procesos y productos.'],
['Economía circular','Resume medidas para alargar el ciclo de vida de los productos.','Kreislaufwirtschaft y Entsorgung. trotzdem contrasta una consecuencia esperada.']
]},
{n:33,title:'Salud pública, prevención y bienestar comunitario',desc:'Habla de campañas de prevención, servicios comunitarios y factores sociales que influyen en el bienestar colectivo.',grammar:'Con indem se explica el medio para lograr algo; dadurch señala el resultado. Las construcciones con lassen expresan posibilidad o facilidad: Probleme lassen sich früh erkennen.',trap:'Indem introduce una subordinada con verbo final; dadurch suele iniciar la consecuencia en una oración principal con inversión verbal.',v:[
['die Gesundheitsvorsorge','la atención sanitaria preventiva','Gesundheitsvorsorge kann helfen, Risiken früh zu erkennen.','La prevención sanitaria puede ayudar a detectar riesgos temprano.'],
['die Aufklärung','la sensibilización / información','Aufklärung vermittelt verständliche Informationen für alle Altersgruppen.','La sensibilización transmite información comprensible para todas las edades.'],
['die Einrichtung, die Einrichtungen','el centro / institución','Öffentliche Einrichtungen bieten verschiedene Beratungsangebote an.','Las instituciones públicas ofrecen distintos servicios de asesoramiento.'],
['die Versorgung','la atención / provisión de servicios','Eine gute Versorgung sollte auch ländliche Regionen erreichen.','Una buena atención también debería llegar a las zonas rurales.'],
['die Prävention','la prevención','Prävention beginnt oft mit verständlicher Information.','La prevención suele comenzar con información comprensible.'],
['die Belastung, die Belastungen','la carga','Soziale Belastungen können das Wohlbefinden beeinflussen.','Las cargas sociales pueden influir en el bienestar.'],
['das Wohlbefinden','el bienestar','Gemeinschaftliche Aktivitäten können das Wohlbefinden stärken.','Las actividades comunitarias pueden fortalecer el bienestar.'],
['die Unterstützung','el apoyo','Familien brauchen manchmal zusätzliche Unterstützung.','Las familias a veces necesitan apoyo adicional.'],
['zugänglich','accesible','Beratungsangebote müssen für alle zugänglich sein.','Los servicios de asesoramiento deben ser accesibles para todos.'],
['die Maßnahme, die Maßnahmen','la medida','Die Maßnahme wurde gemeinsam mit lokalen Vereinen geplant.','La medida se planificó junto con asociaciones locales.'],
['fördern','fomentar','Sportangebote fördern Begegnungen im Stadtteil.','Las actividades deportivas fomentan los encuentros en el barrio.'],
['die Zusammenarbeit','la colaboración','Eine enge Zusammenarbeit verbessert die Angebote vor Ort.','Una colaboración estrecha mejora los servicios locales.']
],lessons:[
['Prevención y hábitos','Describe medidas generales de prevención y comunicación pública.','Gesundheitsvorsorge y Prävention. indem explica el medio para alcanzar un objetivo.'],
['Servicios comunitarios','Explica qué servicios ofrecen instituciones y centros locales.','Einrichtung y Versorgung. La pasiva describe servicios organizados.'],
['Bienestar y entorno social','Analiza factores sociales que influyen en el bienestar colectivo.','Wohlbefinden y Belastung. dadurch introduce un resultado.'],
['Apoyo y accesibilidad','Propone cómo hacer más accesibles los recursos comunitarios.','Unterstützung y zugänglich. lassen + infinitivo expresa posibilidad.'],
['Cooperación local','Explica cómo coordinar medidas con asociaciones y residentes.','Maßnahme y Zusammenarbeit. Relativas y conectores causales organizan propuestas.']
]}
];
const groups=[[0,1,2],[3,4],[5,6],[7,8,9],[10,11]],types=['mc','order','translate_es_target','write'];
function makeVocab(n,rows){return rows.map((r,i)=>({id:'de_b1_u'+n+'_v'+String(i+1).padStart(2,'0'),target:r[0],esp:r[1],ex:r[2],exEsp:r[3],verification:{status:'not_checked',sources:[]}}));}
function makeExercise(word,type,words,tag,i){
 const base={vocabId:word.id,explanation:'Práctica B1; vocabulario pendiente de verificación editorial.'};
 if(type==='mc'){const d=words.filter(w=>w.id!==word.id);const distractors=[d[(i+2)%d.length].esp,d[(i+5)%d.length].esp];const answer=Math.floor(i/4)%3;const options=answer===0?[word.esp,...distractors]:answer===1?[distractors[0],word.esp,distractors[1]]:[...distractors,word.esp];return {...base,type,prompt:tag+' Elige el significado de «'+word.target+'».',options,answer};}
 if(type==='order'){const correctOrder=word.ex.replace(/[.!?]$/,'').split(/\s+/);const wordsShuffled=[...correctOrder].reverse();if(wordsShuffled.join(' ')===correctOrder.join(' '))wordsShuffled.push(wordsShuffled.shift());return {...base,type,prompt:tag+' Ordena las palabras para formar el ejemplo.',words:wordsShuffled,correctOrder};}
 if(type==='translate_es_target')return {...base,type,prompt:tag+' Traduce al alemán: «'+word.exEsp+'».',answer:word.ex,answerLanguage:'de'};
 return {...base,type,prompt:tag+' Escribe una frase propia con «'+word.target+'» en un contexto realista.',hint:'Incluye una razón, un ejemplo o un detalle concreto.',modelAnswer:word.ex,answerLanguage:'de'};
}
function makeExercises(words,count,tag){return Array.from({length:count},(_,i)=>makeExercise(words[i%words.length],types[i%4],words,tag+' '+(i+1)+'.',i));}
const units=DATA.map(d=>{const vocab=makeVocab(d.n,d.v);let introduced=[];
 const lessons=d.lessons.map((spec,i)=>{const current=groups[i].map(index=>vocab[index].id),review=[...introduced],available=[...review,...current].map(id=>vocab.find(w=>w.id===id));const exercises=makeExercises(available,12,'Lección '+(i+1));introduced.push(...current);return {title:'Lección '+(i+1)+': '+spec[0],objective:spec[1],grammar:spec[2],vocabIds:current,reviewVocabIds:review,exercises};});
 return {unitNumber:d.n,id:'de_b1_u'+d.n,title:'Unidad '+d.n+': '+d.title,desc:d.desc,grammar:d.grammar,trap:{title:'Atención a la estructura',detail:d.trap},vocab,lessons,exercises:makeExercises(vocab,16,'Repaso de unidad')};
});
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};root.GUARDI_CURRICULUM_BLOCKS.de=root.GUARDI_CURRICULUM_BLOCKS.de||{};root.GUARDI_CURRICULUM_BLOCKS.de.B1=root.GUARDI_CURRICULUM_BLOCKS.de.B1||{};root.GUARDI_CURRICULUM_BLOCKS.de.B1['31-33']={units};
})(typeof window!=='undefined'?window:globalThis);
