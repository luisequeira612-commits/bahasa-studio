/* German B1 curriculum batch U19-U21. Vocabulary verification remains explicitly pending. */
(function(root){
'use strict';
const DATA=[
{n:19,title:'Privacidad digital y protección de datos',desc:'Explica cómo proteger datos personales, evaluar permisos y participar de forma segura en espacios digitales.',grammar:'Infinitivos con zu expresan recomendaciones: Es ist wichtig, persönliche Daten zu schützen. Pasiva con werden destaca procesos: Die Daten werden verschlüsselt. Ob introduce preguntas indirectas.',trap:'En una pregunta indirecta con ob, el verbo conjugado va al final; en la pasiva, werden se conjuga y el participio ocupa el final.',v:[
['der Datenschutz, die Datenschutzbestimmungen','la protección de datos','Datenschutz ist für alle Nutzerinnen und Nutzer wichtig.','La protección de datos es importante para todos los usuarios.'],
['die Zustimmung, die Zustimmungen','el consentimiento','Ohne Zustimmung dürfen die Daten nicht weitergegeben werden.','Sin consentimiento no se pueden compartir los datos.'],
['die Einstellung, die Einstellungen','la configuración','In den Einstellungen kann man die Sichtbarkeit des Profils ändern.','En la configuración se puede cambiar la visibilidad del perfil.'],
['das Passwort, die Passwörter','la contraseña','Ein sicheres Passwort sollte regelmäßig geändert werden.','Una contraseña segura debería cambiarse con regularidad.'],
['die Verschlüsselung, die Verschlüsselungen','el cifrado','Durch Verschlüsselung bleiben vertrauliche Nachrichten geschützt.','Mediante el cifrado, los mensajes confidenciales permanecen protegidos.'],
['die Weitergabe','la divulgación / transferencia','Die Weitergabe persönlicher Informationen muss begründet sein.','La transferencia de información personal debe estar justificada.'],
['die Quelle, die Quellen','la fuente','Vor dem Teilen sollte man die Quelle einer Nachricht prüfen.','Antes de compartir, se debería comprobar la fuente de una noticia.'],
['überprüfen','comprobar / verificar','Ich überprüfe zuerst, ob die Webseite vertrauenswürdig ist.','Primero compruebo si la página web es fiable.'],
['vertraulich','confidencial','Vertrauliche Dokumente gehören nicht in öffentliche Ordner.','Los documentos confidenciales no deben estar en carpetas públicas.'],
['die Täuschung, die Täuschungen','el engaño','Eine überzeugende Nachricht kann trotzdem eine Täuschung sein.','Un mensaje convincente puede ser, aun así, un engaño.'],
['die Sicherheitslücke, die Sicherheitslücken','la vulnerabilidad de seguridad','Das Unternehmen hat eine Sicherheitslücke schnell geschlossen.','La empresa cerró rápidamente una vulnerabilidad de seguridad.'],
['bewusst','consciente','Man sollte bewusst entscheiden, welche Daten man veröffentlicht.','Se debería decidir conscientemente qué datos se publican.']
],lessons:[
['Datos personales','Identifica datos personales y explica por qué deben protegerse.','Datenschutz y vertraulich. Infinitivos con zu: Es ist wichtig, Daten zu schützen.'],
['Permisos y consentimiento','Explica qué permisos necesita una aplicación y cuándo dar consentimiento.','Zustimmung y Einstellung. Ob introduce preguntas indirectas: Ich prüfe, ob ...'],
['Contraseñas y seguridad','Describe hábitos para crear contraseñas y reconocer riesgos.','Passwort y Sicherheitslücke. La pasiva con werden destaca acciones: Das Konto wird geschützt.'],
['Fuentes y desinformación','Evalúa la fiabilidad de una noticia antes de compartirla.','Quelle y Täuschung. Trotzdem introduce una oración principal con inversión; überprüfen rige acusativo.'],
['Participación responsable','Formula reglas para compartir información de manera consciente.','Weitergabe y bewusst. La pasiva y las construcciones con zu permiten formular normas generales.']
]},
{n:20,title:'Desarrollo regional y cambios sociales',desc:'Compara zonas urbanas y rurales, analiza servicios e infraestructuras y propone medidas para mejorar la vida comunitaria.',grammar:'Comparativos y superlativos permiten evaluar servicios: besser, am besten. Oraciones causales con da y weil sitúan el verbo al final. Konjunktiv II formula propuestas y consecuencias hipotéticas.',trap:'Da y weil introducen subordinadas con el verbo al final; en una principal con deshalb, el verbo conjugado ocupa la segunda posición.',v:[
['die Infrastruktur, die Infrastrukturen','la infraestructura','Eine gute Infrastruktur erleichtert den Alltag auf dem Land.','Una buena infraestructura facilita la vida cotidiana en el campo.'],
['die Versorgung','el abastecimiento / suministro','Die medizinische Versorgung ist in kleinen Orten oft schwieriger.','La atención médica suele ser más difícil en localidades pequeñas.'],
['die Gemeinde, die Gemeinden','el municipio / comunidad','Die Gemeinde plant einen neuen öffentlichen Platz.','El municipio planea una nueva plaza pública.'],
['die Landflucht','el éxodo rural','Landflucht kann dazu führen, dass Schulen geschlossen werden.','El éxodo rural puede provocar que se cierren escuelas.'],
['die Förderung, die Förderungen','el apoyo / fomento','Eine gezielte Förderung schafft neue Arbeitsplätze.','Un apoyo específico crea nuevos puestos de trabajo.'],
['der Fachkräftemangel','la escasez de personal cualificado','Der Fachkräftemangel betrifft auch ländliche Regionen.','La escasez de personal cualificado también afecta a las regiones rurales.'],
['die Nahversorgung','los servicios de proximidad','Eine gute Nahversorgung macht kleine Gemeinden attraktiver.','Unos buenos servicios de proximidad hacen más atractivos los municipios pequeños.'],
['ausbauen','ampliar / desarrollar','Die Stadt möchte das Radwegenetz weiter ausbauen.','La ciudad quiere ampliar aún más la red de carriles bici.'],
['die Chancengleichheit','la igualdad de oportunidades','Chancengleichheit sollte nicht vom Wohnort abhängen.','La igualdad de oportunidades no debería depender del lugar de residencia.'],
['der Wohnraum, die Wohnräume','el espacio habitable','In der Region fehlt bezahlbarer Wohnraum.','En la región falta vivienda asequible.'],
['die Pendelstrecke, die Pendelstrecken','el trayecto de desplazamiento diario','Eine lange Pendelstrecke kostet viel Zeit.','Un trayecto diario largo consume mucho tiempo.'],
['lebenswert','habitable / agradable para vivir','Ein lebenswertes Dorf braucht Treffpunkte und gute Verkehrsverbindungen.','Un pueblo agradable para vivir necesita lugares de encuentro y buenas conexiones de transporte.']
],lessons:[
['Ciudad y campo','Compara ventajas y desafíos de vivir en una ciudad o en una zona rural.','Infrastruktur y lebenswert. Comparativos: schneller als; am ruhigsten.'],
['Servicios y abastecimiento','Explica cómo influyen la atención médica y los servicios de proximidad.','Versorgung y Nahversorgung. Da y weil introducen causas con verbo al final.'],
['Empleo y movilidad','Analiza la escasez de personal y los desplazamientos diarios.','Fachkräftemangel y Pendelstrecke. Verbos separables como ausbauen mantienen el prefijo al final en infinitivo.'],
['Proyectos comunitarios','Propón mejoras de transporte, vivienda y espacios públicos.','Gemeinde y Wohnraum. Konjunktiv II suaviza propuestas: Man könnte ...; Es wäre sinnvoll, ...'],
['Igualdad de oportunidades','Explica cómo reducir diferencias entre regiones.','Förderung y Chancengleichheit. Deshalb conecta una consecuencia en oración principal; sollte expresa recomendación.']
]},
{n:21,title:'Voluntariado y compromiso social',desc:'Describe iniciativas solidarias, organiza actividades comunitarias y reflexiona sobre la participación ciudadana.',grammar:'Verbos con preposición expresan participación: sich engagieren für + Akk., teilnehmen an + Dat. Relativas aportan información adicional. Konjunktiv II permite pedir colaboración con cortesía.',trap:'Teilnehmen an rige dativo; sich engagieren für rige acusativo. La preposición determina el caso del complemento.',v:[
['das Ehrenamt, die Ehrenämter','el voluntariado / cargo honorario','Ein Ehrenamt kann das Zusammenleben stärken.','El voluntariado puede fortalecer la convivencia.'],
['die Freiwilligenarbeit','el trabajo voluntario','Freiwilligenarbeit verbindet Menschen mit unterschiedlichen Erfahrungen.','El trabajo voluntario une a personas con experiencias diferentes.'],
['sich engagieren für + Akk.','comprometerse con','Viele Jugendliche engagieren sich für den Umweltschutz.','Muchos jóvenes se comprometen con la protección del medioambiente.'],
['die Spende, die Spenden','la donación','Jede Spende hilft dem lokalen Hilfsprojekt.','Cada donación ayuda al proyecto local de asistencia.'],
['die Unterstützung','el apoyo','Die Initiative bietet älteren Menschen praktische Unterstützung.','La iniciativa ofrece apoyo práctico a las personas mayores.'],
['teilnehmen an + Dat.','participar en','Mehr als hundert Personen nehmen an der Aktion teil.','Más de cien personas participan en la actividad.'],
['die Veranstaltung, die Veranstaltungen','el evento / actividad','Die Veranstaltung findet im Gemeindezentrum statt.','El evento tiene lugar en el centro comunitario.'],
['die Anmeldung, die Anmeldungen','la inscripción','Für die Teilnahme ist eine Anmeldung erforderlich.','Para participar se requiere inscripción.'],
['zuverlässig','fiable','Freiwillige müssen zuverlässig und gut organisiert sein.','Los voluntarios deben ser fiables y estar bien organizados.'],
['die Bedürftigkeit','la necesidad / situación de necesidad','Die Hilfe richtet sich nach der tatsächlichen Bedürftigkeit.','La ayuda se adapta a la necesidad real.'],
['die Zusammenarbeit','la colaboración','Eine gute Zusammenarbeit erleichtert die Planung.','Una buena colaboración facilita la planificación.'],
['gemeinnützig','sin ánimo de lucro','Der Verein unterstützt gemeinnützige Projekte in der Region.','La asociación apoya proyectos sin ánimo de lucro en la región.']
],lessons:[
['Formas de voluntariado','Describe actividades voluntarias y sus objetivos.','Ehrenamt y Freiwilligenarbeit. Relativas: eine Initiative, die ...; ein Projekt, das ...'],
['Organizar una iniciativa','Explica cómo inscribirse y coordinar una actividad comunitaria.','Veranstaltung y Anmeldung. Teilnehmen an + dativo; erforderlich sein expresa requisito.'],
['Apoyo a la comunidad','Describe necesidades locales y formas de ofrecer ayuda.','Spende y Bedürftigkeit. Sich richten nach + dativo indica el criterio que guía una decisión.'],
['Colaboración y compromiso','Explica cómo distribuir tareas y mantener una colaboración fiable.','Zusammenarbeit y zuverlässig. Sich engagieren für + acusativo; Konjunktiv II formula peticiones corteses.'],
['Invitar a participar','Prepara una invitación y anima a otras personas a colaborar.','Gemeinnützig y Unterstützung. Würden + infinitivo suaviza invitaciones: Wir würden uns freuen, wenn ...']
]}
];
const groups=[[0,1,2],[3,4,5],[6,7],[8,9],[10,11]],types=['mc','order','translate_es_target','write'];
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
root.GUARDI_CURRICULUM_BLOCKS.de.B1['19-21']={units};
})(typeof window!=='undefined'?window:globalThis);
