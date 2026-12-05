/* German B1 curriculum batch U10-U12. Vocabulary verification remains explicitly pending. */
(function(root){
'use strict';
const DATA=[
{n:10,title:'Sociedad, participación y administración',desc:'Participa en conversaciones sobre la comunidad, comprende trámites cotidianos y expresa propuestas para mejorar la vida pública.',grammar:'Infinitiv mit zu expresa planes y objetivos: Es ist wichtig, sich zu informieren. Verbos separables colocan zu entre el prefijo y el verbo: teilzunehmen. Relativas en dativo y genitivo amplían información sobre personas e instituciones.',trap:'Con verbos separables, zu se coloca entre el prefijo y la raíz: teilzunehmen, vorzuschlagen. No se escribe *zu teilnehmen.',v:[
['das Engagement','el compromiso / la participación','Freiwilliges Engagement stärkt die Gemeinschaft.','La participación voluntaria fortalece la comunidad.'],
['die Gemeinde, die Gemeinden','el municipio / la comunidad','Die Gemeinde organisiert ein Treffen für die Bewohner.','El municipio organiza un encuentro para los habitantes.'],
['die Behörde, die Behörden','la autoridad / oficina pública','Bei der zuständigen Behörde bekommt man weitere Informationen.','En la oficina competente se obtiene más información.'],
['der Antrag, die Anträge','la solicitud','Für den Zuschuss muss man einen Antrag stellen.','Para la ayuda hay que presentar una solicitud.'],
['die Genehmigung, die Genehmigungen','la autorización','Ohne Genehmigung darf das Gebäude nicht genutzt werden.','Sin autorización no se puede utilizar el edificio.'],
['sich beteiligen an + Dat.','participar en','Viele Nachbarn möchten sich an dem Projekt beteiligen.','Muchos vecinos quieren participar en el proyecto.'],
['vorschlagen','proponer','Ich möchte vorschlagen, einen sicheren Radweg zu bauen.','Quiero proponer construir un carril bici seguro.'],
['die Unterstützung','el apoyo','Das Projekt braucht die Unterstützung der Bevölkerung.','El proyecto necesita el apoyo de la población.'],
['zuständig','responsable / competente','Welche Stelle ist für diese Frage zuständig?','¿Qué organismo es responsable de este asunto?'],
['die Abstimmung, die Abstimmungen','la votación','Bei der Abstimmung haben alle Mitglieder eine Stimme.','En la votación todos los miembros tienen un voto.'],
['ehrenamtlich','voluntario / honorario','Sie arbeitet ehrenamtlich in einem Nachbarschaftszentrum.','Ella trabaja como voluntaria en un centro vecinal.'],
['die Voraussetzung, die Voraussetzungen','el requisito','Eine gültige Anmeldung ist Voraussetzung für die Teilnahme.','Una inscripción válida es un requisito para participar.']
],lessons:[
['Vida comunitaria','Describe necesidades de tu comunidad y actividades en las que podrías colaborar.','Sich beteiligen an + dativo. Infinitiv mit zu: Es macht Spaß, gemeinsam zu planen.'],
['Trámites y solicitudes','Explica qué documentos necesitas y a qué oficina debes dirigirte.','Einen Antrag stellen es una colocación fija. Relativas: die Behörde, bei der ...; la preposición determina el caso.'],
['Propuestas y participación','Formula propuestas y explica cómo podrían beneficiar a los vecinos.','Vorschlagen puede llevar una subordinada con dass o infinitivo con zu. Los verbos separables colocan zu en medio: vorzuschlagen.'],
['Decisiones y votaciones','Compara opciones y explica cómo se toman decisiones colectivas.','Bei der Abstimmung indica el contexto. Dafür y dagegen expresan argumentos a favor y en contra.'],
['Colaboración y responsabilidad','Presenta un proyecto comunitario y las condiciones necesarias para realizarlo.','Zuständig für + acusativo. Voraussetzung für + acusativo; um ... zu expresa finalidad con el mismo sujeto.']
]},
{n:11,title:'Conflictos, acuerdos y negociación',desc:'Explica desacuerdos, escucha distintas perspectivas y busca soluciones razonables en situaciones personales y profesionales.',grammar:'Konjunktiv II permite formular peticiones y propuestas corteses: Könnten wir ...? Wäre es möglich ...? Während y wohingegen contrastan situaciones. Zwar ... aber reconoce un punto y presenta una limitación.',trap:'Könnten Sie ...? y Wäre es möglich ...? suavizan una petición; el indicativo directo puede sonar demasiado brusco en una negociación.',v:[
['der Konflikt, die Konflikte','el conflicto','Ein offenes Gespräch kann einen Konflikt lösen.','Una conversación abierta puede resolver un conflicto.'],
['das Missverständnis, die Missverständnisse','el malentendido','Das Missverständnis entstand durch eine unklare Nachricht.','El malentendido surgió por un mensaje poco claro.'],
['der Kompromiss, die Kompromisse','el compromiso / acuerdo','Beide Seiten müssen einen Kompromiss finden.','Ambas partes deben encontrar un acuerdo.'],
['die Vereinbarung, die Vereinbarungen','el acuerdo','Wir halten die Vereinbarung schriftlich fest.','Dejamos constancia escrita del acuerdo.'],
['Rücksicht nehmen auf + Akk.','tener consideración por','In einer Diskussion sollte man auf andere Rücksicht nehmen.','En una discusión se debería tener consideración por los demás.'],
['die Forderung, die Forderungen','la exigencia','Die Forderung muss gut begründet werden.','La exigencia debe estar bien fundamentada.'],
['entgegenkommen','ceder / mostrarse flexible','Wenn beide Seiten einander entgegenkommen, ist eine Lösung möglich.','Si ambas partes ceden un poco, es posible encontrar una solución.'],
['die Lösung, die Lösungen','la solución','Wir suchen gemeinsam nach einer langfristigen Lösung.','Buscamos juntos una solución a largo plazo.'],
['vermitteln','mediar','Eine neutrale Person kann zwischen den Gruppen vermitteln.','Una persona neutral puede mediar entre los grupos.'],
['der Standpunkt, die Standpunkte','el punto de vista','Ich verstehe deinen Standpunkt, sehe aber ein Problem.','Entiendo tu punto de vista, pero veo un problema.'],
['angemessen','adecuado','Eine angemessene Reaktion hilft, die Situation zu beruhigen.','Una reacción adecuada ayuda a calmar la situación.'],
['die Einigung, die Einigungen','el acuerdo / consenso','Nach längeren Gesprächen kam es zu einer Einigung.','Después de conversaciones más largas se llegó a un acuerdo.']
],lessons:[
['Desacuerdos cotidianos','Describe un desacuerdo y explica por qué surgieron distintas opiniones.','Konflikt y Missverständnis. Wegen + genitivo explica la causa; obwohl introduce una objeción con verbo al final.'],
['Escuchar perspectivas','Resume el punto de vista de otra persona sin perder tu propia posición.','Meiner Meinung nach introduce una opinión. Zwar ... aber presenta dos aspectos contrastantes.'],
['Peticiones y propuestas','Formula peticiones corteses y propone alternativas concretas.','Konjunktiv II: Könnten wir ...? Wäre es möglich, ... zu ...? La forma cortés reduce la contundencia.'],
['Negociar un compromiso','Compara exigencias y explica qué concesiones permitirían llegar a un acuerdo.','Entgegenkommen puede usarse con dativo: jemandem entgegenkommen. Rücksicht nehmen auf + acusativo.'],
['Confirmar acuerdos','Resume una solución y establece cómo se pondrá en práctica.','Zu einer Einigung kommen. Vereinbarungen schriftlich festhalten. Damit expresa finalidad cuando cambia el sujeto.']
]},
{n:12,title:'Arte, literatura y expresión cultural',desc:'Habla de obras artísticas y literarias, describe impresiones y explica cómo la cultura refleja distintas épocas y perspectivas.',grammar:'Adjektivdeklination aparece después de artículos definidos, indefinidos y sin artículo. Relativas con dessen/deren expresan posesión. Verbos con preposición como sich interessieren für y sprechen über requieren el caso correspondiente.',trap:'Sich interessieren für rige acusativo; teilnehmen an rige dativo. Aprende cada verbo junto con su preposición y caso.',v:[
['das Kunstwerk, die Kunstwerke','la obra de arte','Das Kunstwerk beeindruckt durch seine ungewöhnliche Form.','La obra de arte impresiona por su forma poco habitual.'],
['die Ausstellung, die Ausstellungen','la exposición','Die Ausstellung zeigt Werke junger Künstlerinnen.','La exposición muestra obras de artistas jóvenes.'],
['die Erzählung, die Erzählungen','el relato','Die Erzählung handelt von einer Reise durch Europa.','El relato trata de un viaje por Europa.'],
['die Aufführung, die Aufführungen','la representación','Die Aufführung beginnt heute Abend um acht Uhr.','La representación comienza esta noche a las ocho.'],
['der Eindruck, die Eindrücke','la impresión','Der erste Eindruck war überraschend positiv.','La primera impresión fue sorprendentemente positiva.'],
['darstellen','representar','Der Film stellt das Leben in einer Großstadt dar.','La película representa la vida en una gran ciudad.'],
['die Aussage, die Aussagen','el mensaje / la afirmación','Die Aussage des Romans bleibt lange im Gedächtnis.','El mensaje de la novela permanece mucho tiempo en la memoria.'],
['sich interessieren für + Akk.','interesarse por','Ich interessiere mich besonders für moderne Literatur.','Me interesa especialmente la literatura moderna.'],
['die Perspektive, die Perspektiven','la perspectiva','Die Geschichte wird aus einer anderen Perspektive erzählt.','La historia se cuenta desde otra perspectiva.'],
['zeitgenössisch','contemporáneo','Zeitgenössische Kunst stellt oft gesellschaftliche Fragen.','El arte contemporáneo a menudo plantea cuestiones sociales.'],
['die Epoche, die Epochen','la época','Jede Epoche entwickelt ihren eigenen künstlerischen Stil.','Cada época desarrolla su propio estilo artístico.'],
['vielschichtig','complejo / de múltiples capas','Die Figuren des Romans sind vielschichtig und glaubwürdig.','Los personajes de la novela son complejos y creíbles.']
],lessons:[
['Arte y exposiciones','Describe una obra y explica qué elementos llaman tu atención.','Kunstwerk y Ausstellung. Adjetivos tras artículo definido: das ungewöhnliche Kunstwerk; sin artículo: zeitgenössische Kunst.'],
['Relatos y literatura','Resume el tema de un relato y describe sus personajes.','Handeln von + dativo. Relativas posesivas: ein Autor, dessen Roman ...; dessen/deren concuerdan con el poseedor.'],
['Teatro y cine','Compara una representación y una película desde tu punto de vista.','Eine Aufführung besuchen. Sich interessieren für + acusativo. La pasiva puede destacar cómo se presenta una historia.'],
['Interpretar mensajes','Explica el mensaje de una obra y las perspectivas que presenta.','Die Aussage eines Werks. Sprechen über + acusativo; aus einer Perspektive + dativo.'],
['Cultura y sociedad','Relaciona una obra cultural con su época y con preguntas actuales.','Zeitgenössisch y vielschichtig. Relativas con deren/dessen y conectores obwohl/trotzdem para matizar interpretaciones.']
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
root.GUARDI_CURRICULUM_BLOCKS.de.B1['10-12']={units};
})(typeof window!=='undefined'?window:globalThis);
