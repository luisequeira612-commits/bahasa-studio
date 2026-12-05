/* German B1 curriculum batch U1-U3. Vocabulary verification remains explicitly pending. */
(function(root){
'use strict';
const DATA=[
{n:1,title:'Experiencias personales y biografía',desc:'Relata experiencias, explica cambios importantes y reconstruye acontecimientos de tu vida con orden y detalle.',grammar:'Para narrar hechos pasados se combinan Perfekt y Präteritum: el Perfekt es habitual en la conversación y el Präteritum aparece con frecuencia en sein, haben y verbos modales. Als introduce un momento único del pasado; wenn expresa repetición o condición. Los conectores zuerst, danach, während y schließlich organizan la narración.',trap:'Als se usa para un acontecimiento único del pasado; wenn se usa para hechos repetidos o condiciones. No los intercambies automáticamente.',v:[
['die Erfahrung, die Erfahrungen','la experiencia','Diese Erfahrung hat meine Einstellung verändert.','Esta experiencia ha cambiado mi manera de pensar.'],
['die Erinnerung, die Erinnerungen','el recuerdo','An diese Reise habe ich schöne Erinnerungen.','Tengo buenos recuerdos de ese viaje.'],
['die Entscheidung, die Entscheidungen','la decisión','Die Entscheidung fiel mir nicht leicht.','La decisión no me resultó fácil.'],
['sich erinnern an + Akk.','recordar algo','Ich erinnere mich noch gut an meinen ersten Arbeitstag.','Todavía recuerdo bien mi primer día de trabajo.'],
['die Veränderung, die Veränderungen','el cambio','Die Veränderung kam für alle überraschend.','El cambio llegó por sorpresa para todos.'],
['damals','en aquel entonces','Damals wohnte ich noch bei meinen Eltern.','En aquel entonces todavía vivía con mis padres.'],
['inzwischen','entretanto / mientras tanto','Inzwischen habe ich viel dazugelernt.','Entretanto he aprendido muchas cosas.'],
['der Lebensabschnitt, die Lebensabschnitte','la etapa de la vida','Jeder Lebensabschnitt bringt neue Aufgaben mit sich.','Cada etapa de la vida trae nuevas tareas.'],
['sich gewöhnen an + Akk.','acostumbrarse a algo','Am Anfang musste ich mich an den neuen Alltag gewöhnen.','Al principio tuve que acostumbrarme a la nueva rutina.'],
['die Herausforderung, die Herausforderungen','el desafío / reto','Der Umzug war eine große Herausforderung.','La mudanza fue un gran desafío.'],
['prägen','marcar / influir profundamente','Meine Schulzeit hat mich stark geprägt.','Mi etapa escolar me marcó mucho.'],
['rückblickend','mirando atrás / retrospectivamente','Rückblickend war der Wechsel die richtige Entscheidung.','Mirando atrás, el cambio fue la decisión correcta.']
],lessons:[
['Etapas y acontecimientos','Presenta las etapas principales de tu vida y sitúa acontecimientos en el tiempo.','El Präteritum de sein y haben es frecuente al narrar: ich war, ich hatte. Usa damals para situar una etapa pasada y inzwischen para contrastarla con el presente.'],
['Contar experiencias','Relata una experiencia concreta y explica qué ocurrió primero y después.','El Perfekt combina haben o sein con Partizip II. Als introduce una situación única: Als ich nach Berlin zog, ...'],
['Recuerdos y cambios','Describe cómo recuerdas una experiencia y qué cambió después.','Sich erinnern an rige acusativo. Inzwischen señala un cambio entre el pasado y el presente.'],
['Adaptarse a una situación nueva','Explica una dificultad y cómo te acostumbraste a ella.','Sich gewöhnen an rige acusativo. La estructura es sich an etwas gewöhnen; el pronombre reflexivo concuerda con el sujeto.'],
['Valorar una experiencia','Resume lo que aprendiste y evalúa una decisión mirando atrás.','Rückblickend introduce una valoración retrospectiva. Prägen suele llevar acusativo para expresar aquello que influyó en una persona.']
]},
{n:2,title:'Opiniones y debates sociales',desc:'Expresa una postura, justifica argumentos, reconoce puntos de vista opuestos y participa en conversaciones sobre temas sociales.',grammar:'Weil y obwohl introducen subordinadas con el verbo al final. Deshalb y trotzdem ocupan normalmente la primera posición de una oración principal, seguida del verbo conjugado. Einerseits ... andererseits presenta dos perspectivas; meiner Ansicht nach introduce una opinión.',trap:'Después de deshalb y trotzdem el verbo conjugado va inmediatamente después: Deshalb finde ich ...; Trotzdem sollte man ...',v:[
['die Meinung, die Meinungen','la opinión','Meiner Meinung nach brauchen Städte mehr Grünflächen.','En mi opinión, las ciudades necesitan más zonas verdes.'],
['der Standpunkt, die Standpunkte','el punto de vista','Ich kann deinen Standpunkt nachvollziehen.','Puedo comprender tu punto de vista.'],
['das Argument, die Argumente','el argumento','Dieses Argument überzeugt mich nicht vollständig.','Este argumento no me convence del todo.'],
['zustimmen','estar de acuerdo','In diesem Punkt kann ich dir zustimmen.','En este punto puedo darte la razón.'],
['widersprechen','contradecir / discrepar','Ich möchte dir nicht widersprechen, aber ...','No quiero contradecirte, pero...'],
['die Auswirkung, die Auswirkungen','el efecto / la repercusión','Die Entscheidung hat langfristige Auswirkungen.','La decisión tiene repercusiones a largo plazo.'],
['die Verantwortung, die Verantwortungen','la responsabilidad','Jeder trägt Verantwortung für sein Verhalten.','Cada persona tiene responsabilidad por su comportamiento.'],
['die Gesellschaft, die Gesellschaften','la sociedad','Die Gesellschaft verändert sich ständig.','La sociedad cambia constantemente.'],
['gerecht','justo / equitativo','Eine gerechte Lösung berücksichtigt alle Beteiligten.','Una solución justa tiene en cuenta a todas las partes.'],
['allerdings','sin embargo / eso sí','Die Idee ist gut, allerdings kostet sie viel Zeit.','La idea es buena; sin embargo, cuesta mucho tiempo.'],
['während','mientras que / durante','Während manche dafür sind, lehnen andere den Vorschlag ab.','Mientras algunos están a favor, otros rechazan la propuesta.'],
['der Kompromiss, die Kompromisse','el compromiso / acuerdo intermedio','Am Ende fanden beide Seiten einen Kompromiss.','Al final, ambas partes encontraron un acuerdo intermedio.']
],lessons:[
['Formular una opinión','Expresa tu postura y diferencia una opinión personal de un hecho.','Meiner Meinung nach y aus meiner Sicht introducen opiniones. Para suavizar una afirmación puedes usar ich glaube, dass ...'],
['Justificar argumentos','Explica causas y consecuencias con conectores variados.','Weil introduce una subordinada y coloca el verbo al final. Deshalb conecta dos oraciones principales y provoca inversión: Deshalb ist ...'],
['Comparar perspectivas','Presenta dos lados de un debate sin simplificar la postura contraria.','Einerseits ... andererseits permite organizar dos perspectivas. Während puede introducir una comparación y exige verbo al final en su uso subordinante.'],
['Estar de acuerdo y discrepar','Responde a otra persona con acuerdo parcial o desacuerdo respetuoso.','Zustimmen y widersprechen suelen construirse con dativo: jemandem zustimmen, jemandem widersprechen. Allerdings limita o matiza una afirmación.'],
['Buscar soluciones comunes','Propón un compromiso y explica por qué sería justo para las partes.','Obwohl introduce una concesión con el verbo al final. Trotzdem inicia una oración principal con inversión; gerecht describe una solución equitativa.']
]},
{n:3,title:'Trabajo y desarrollo profesional',desc:'Habla de tu trayectoria laboral, presenta una candidatura y participa en situaciones habituales de selección y formación profesional.',grammar:'Las oraciones relativas amplían información sobre personas y cosas; el pronombre relativo concuerda en género y número con el antecedente y adopta el caso exigido por su función. Konjunktiv II permite formular peticiones corteses y situaciones hipotéticas: Ich würde gern ...; Könnten Sie ...? Las construcciones con um ... zu expresan finalidad cuando el sujeto es el mismo.',trap:'En una oración relativa, el verbo conjugado va al final. El caso del pronombre relativo depende de su función dentro de la subordinada, no solo del antecedente.',v:[
['die Bewerbung, die Bewerbungen','la candidatura / solicitud de empleo','Meine Bewerbung enthält alle wichtigen Unterlagen.','Mi candidatura contiene todos los documentos importantes.'],
['der Lebenslauf, die Lebensläufe','el currículum','Im Lebenslauf stehen meine Ausbildung und Berufserfahrung.','En el currículum aparecen mi formación y experiencia laboral.'],
['das Vorstellungsgespräch, die Vorstellungsgespräche','la entrevista de trabajo','Vor dem Vorstellungsgespräch bereite ich Fragen vor.','Antes de la entrevista de trabajo preparo preguntas.'],
['die Berufserfahrung','la experiencia profesional','Für diese Stelle ist Berufserfahrung von Vorteil.','Para este puesto, la experiencia profesional es una ventaja.'],
['die Fähigkeit, die Fähigkeiten','la capacidad / habilidad','Teamfähigkeit ist in diesem Beruf besonders wichtig.','La capacidad de trabajar en equipo es especialmente importante en esta profesión.'],
['die Voraussetzung, die Voraussetzungen','el requisito / condición previa','Gute Deutschkenntnisse sind eine wichtige Voraussetzung.','Un buen conocimiento de alemán es un requisito importante.'],
['sich bewerben um + Akk.','solicitar / postularse a','Ich bewerbe mich um eine Stelle im Kundenservice.','Me postulo a un puesto en atención al cliente.'],
['die Stelle, die Stellen','el puesto de trabajo / vacante','Die Stelle wird ab März neu besetzt.','El puesto se cubrirá de nuevo a partir de marzo.'],
['die Weiterbildung, die Weiterbildungen','la formación continua','Durch eine Weiterbildung kann ich mich spezialisieren.','Mediante una formación continua puedo especializarme.'],
['zuverlässig','fiable / responsable','Ein zuverlässiger Mitarbeiter hält seine Zusagen ein.','Un empleado fiable cumple sus compromisos.'],
['die Gehaltsvorstellung, die Gehaltsvorstellungen','la expectativa salarial','Im Gespräch fragte man mich nach meinen Gehaltsvorstellungen.','En la entrevista me preguntaron por mis expectativas salariales.'],
['die Rückmeldung, die Rückmeldungen','la respuesta / retroalimentación','Nach dem Gespräch erhielt ich eine positive Rückmeldung.','Después de la entrevista recibí una respuesta positiva.']
],lessons:[
['Describir la trayectoria profesional','Resume tu formación, experiencia y habilidades relevantes para un puesto.','El vocabulario de candidaturas suele combinarse con verbos específicos: eine Bewerbung schreiben, Berufserfahrung sammeln. Las oraciones relativas permiten añadir detalles sin repetir sustantivos.'],
['Leer una oferta de empleo','Identifica requisitos, responsabilidades y condiciones de una vacante.','Voraussetzung y Fähigkeit ayudan a distinguir requisitos de competencias. En una oración relativa: eine Stelle, die ...; el verbo va al final.'],
['Preparar una candidatura','Explica por qué te postulas y qué puedes aportar.','Sich bewerben um + acusativo indica el puesto solicitado. Um ... zu expresa finalidad cuando el sujeto de ambas acciones coincide.'],
['Participar en una entrevista','Formula preguntas corteses y responde sobre tus expectativas.','Konjunktiv II de können y würden suaviza peticiones: Könnten Sie ...? Ich würde gern ... La forma es más cortés que una pregunta directa.'],
['Planificar el desarrollo profesional','Habla de formación continua, objetivos y retroalimentación.','Para expresar una posibilidad hipotética usa wenn + Konjunktiv II. Zuverlässig describe a una persona en la que se puede confiar; Rückmeldung puede ser positiva o crítica.']
]}
];
const makeVocab=(unitNo,rows)=>rows.map((r,i)=>({id:'de_b1_u'+unitNo+'_v'+String(i+1).padStart(2,'0'),target:r[0],esp:r[1],ex:r[2],exEsp:r[3],verification:{status:'not_checked',sources:[]}}));
const lessonGroups=[[0,1,2],[3,4,5],[6,7],[8,9],[10,11]];
const types=['mc','order','translate_es_target','write'];
function buildExercise(word,type,unitWords,tag,index){
 const common={vocabId:word.id,explanation:'Ejercicio de práctica de nivel B1; vocabulario pendiente de cotejo editorial.'};
 if(type==='mc'){
  const distractors=unitWords.filter(x=>x.id!==word.id).slice((index*2)%11).concat(unitWords.filter(x=>x.id!==word.id)).slice(0,3);
  return {...common,type,prompt:tag+' Selecciona el significado correcto de «'+word.target+'».',options:[word.esp,...distractors.slice(0,2).map(x=>x.esp)],answer:0};
 }
 if(type==='order'){
  const correctOrder=word.ex.replace(/[.!?]$/,'').split(/\s+/);
  return {...common,type,prompt:tag+' Ordena las palabras para reconstruir el ejemplo de «'+word.target+'».',words:[...correctOrder].reverse(),correctOrder};
 }
 if(type==='translate_es_target')return {...common,type,prompt:tag+' Traduce al alemán: «'+word.exEsp+'».',answer:word.ex,answerLanguage:'de'};
 return {...common,type,prompt:tag+' Escribe una frase propia con «'+word.target+'» y explica brevemente el contexto.',hint:'Usa la expresión en una situación realista de nivel B1.',modelAnswer:word.ex+' '+(word.exEsp.startsWith('Esta')?'Das war für mich eine wichtige Erfahrung.':'Das ist in dieser Situation besonders wichtig.'),answerLanguage:'de'};
}
function makeExercises(words,count,tag,offset=0){
 return Array.from({length:count},(_,i)=>buildExercise(words[(i+offset)%words.length],types[i%types.length],words,tag+' '+(i+1)+'.',i+offset));
}
const units=DATA.map(d=>{
 const vocab=makeVocab(d.n,d.v);
 let introduced=[];
 const lessons=d.lessons.map((spec,i)=>{
  const current=lessonGroups[i].map(index=>vocab[index].id);
  const review=[...introduced];
  const available=[...review,...current].map(id=>vocab.find(w=>w.id===id));
  const exercises=makeExercises(available,12,'Lección '+(i+1));
  introduced.push(...current);
  return {title:'Lección '+(i+1)+': '+spec[0],objective:spec[1],grammar:spec[2],vocabIds:current,reviewVocabIds:review,exercises};
 });
 return {unitNumber:d.n,id:'de_b1_u'+d.n,title:'Unidad '+d.n+': '+d.title,desc:d.desc,grammar:d.grammar,trap:{title:'Atención a la estructura',detail:d.trap},vocab,lessons,exercises:makeExercises(vocab,16,'Repaso de unidad')};
});
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.de=root.GUARDI_CURRICULUM_BLOCKS.de||{};
root.GUARDI_CURRICULUM_BLOCKS.de.B1=root.GUARDI_CURRICULUM_BLOCKS.de.B1||{};
root.GUARDI_CURRICULUM_BLOCKS.de.B1['01-03']={units};
})(typeof window!=='undefined'?window:globalThis);
