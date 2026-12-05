/* German A2 curriculum batch U10-U12. Vocabulary verification remains explicitly pending. */
(function(root){
'use strict';
const DATA=[
{n:10,title:"Educación y aprendizaje",desc:"Habla de cursos, métodos de estudio, exámenes y progreso personal.",grammar:"Teilnehmen an + dativo expresa participar en algo; sich vorbereiten auf + acusativo expresa prepararse para. Seit + dativo indica cuánto tiempo continúa una actividad.",trap:"Teilnehmen exige an + dativo: Ich nehme an einem Kurs teil. Sich vorbereiten usa auf + acusativo.",v:[
["der Kurs, die Kurse","el curso","Ich besuche einen Deutschkurs am Abend.","Asisto a un curso de alemán por la noche."],
["die Ausbildung, die Ausbildungen","la formación profesional","Meine Ausbildung dauert drei Jahre.","Mi formación profesional dura tres años."],
["teilnehmen an","participar en","Sie nimmt an einem Sprachkurs teil.","Ella participa en un curso de idiomas."],
["die Prüfung, die Prüfungen","el examen","Die Prüfung beginnt um neun Uhr.","El examen empieza a las nueve."],
["sich vorbereiten auf","prepararse para","Wir bereiten uns auf die Prüfung vor.","Nos preparamos para el examen."],
["bestehen","aprobar","Er hat die Prüfung beim ersten Versuch bestanden.","Él aprobó el examen en el primer intento."],
["durchfallen","suspender","Ich möchte diesmal nicht durchfallen.","Esta vez no quiero suspender."],
["die Note, die Noten","la nota / calificación","Sie hat eine gute Note bekommen.","Ella recibió una buena nota."],
["die Hausaufgabe, die Hausaufgaben","la tarea escolar","Die Hausaufgaben sind heute nicht schwierig.","La tarea de hoy no es difícil."],
["üben","practicar","Ich übe jeden Tag zehn neue Wörter.","Practico diez palabras nuevas cada día."],
["der Fortschritt, die Fortschritte","el progreso","Du machst große Fortschritte beim Deutschlernen.","Estás progresando mucho al aprender alemán."],
["die Fähigkeit, die Fähigkeiten","la habilidad / capacidad","Lesen ist eine wichtige Fähigkeit.","Leer es una habilidad importante."]],
lessons:[
["Cursos y formación","Describe cursos actuales y formación profesional.","Kurs es masculino; Ausbildung es femenino. Einen Kurs besuchen es una combinación frecuente."],
["Participar y prepararse","Explica en qué curso participas y cómo te preparas.","Teilnehmen an rige dativo y es separable: Sie nimmt teil. Sich vorbereiten auf rige acusativo."],
["Exámenes y resultados","Habla de exámenes, aprobados y suspensos.","Bestehen y durchfallen se usan con die Prüfung; bestehen puede llevar acusativo sin preposición."],
["Tareas y práctica","Describe tareas y hábitos de estudio.","Hausaufgabe suele aparecer en plural Hausaufgaben; üben puede llevar un objeto directo."],
["Progreso y habilidades","Evalúa tu aprendizaje y menciona capacidades.","Fortschritt es masculino; Fortschritte machen es una expresión habitual. Fähigkeit es femenino."]]},
{n:11,title:"Medios y comunicación",desc:"Comprende noticias, mensajes, llamadas y conversaciones sobre medios digitales.",grammar:"Über + acusativo indica el tema de una conversación; mit + dativo introduce interlocutor o medio. Dass introduce una subordinada con el verbo al final.",trap:"En una subordinada con dass, el verbo conjugado va al final: Ich glaube, dass die Nachricht wichtig ist.",v:[
["die Nachricht, die Nachrichten","el mensaje / la noticia","Ich habe deine Nachricht gerade gelesen.","Acabo de leer tu mensaje."],
["die Zeitung, die Zeitungen","el periódico","Mein Vater liest morgens die Zeitung.","Mi padre lee el periódico por la mañana."],
["die Sendung, die Sendungen","el programa (de radio o TV)","Die Sendung beginnt nach den Nachrichten.","El programa empieza después de las noticias."],
["die Webseite, die Webseiten","la página web","Auf dieser Webseite findest du viele Informationen.","En esta página web encuentras mucha información."],
["herunterladen","descargar","Ich muss die Datei noch herunterladen.","Todavía tengo que descargar el archivo."],
["hochladen","subir (un archivo)","Kannst du das Foto bitte hochladen?","¿Puedes subir la foto, por favor?"],
["die Datei, die Dateien","el archivo","Die Datei ist zu groß für eine E-Mail.","El archivo es demasiado grande para un correo."],
["der Anruf, die Anrufe","la llamada telefónica","Ich habe gestern einen Anruf von ihr bekommen.","Ayer recibí una llamada de ella."],
["zurückrufen","devolver la llamada","Ich rufe dich nach der Arbeit zurück.","Te devuelvo la llamada después del trabajo."],
["die Meinung, die Meinungen","la opinión","Meiner Meinung nach ist das eine gute Idee.","En mi opinión, esa es una buena idea."],
["berichten über","informar sobre","Der Journalist berichtet über das Ereignis.","El periodista informa sobre el acontecimiento."],
["die Verbindung, die Verbindungen","la conexión","Die Internetverbindung ist heute sehr langsam.","La conexión a internet está muy lenta hoy."]],
lessons:[
["Mensajes y noticias","Comprende mensajes personales y noticias breves.","Nachricht puede significar mensaje o noticia según el contexto; lesen es un verbo irregular."],
["Prensa y programas","Habla de periódicos y programas de medios.","Zeitung es femenino y Sendung también. Nach + dativo expresa posterioridad."],
["Archivos y páginas web","Describe cómo encuentras y compartes información digital.","Herunterladen y hochladen son verbos separables; Datei es femenino."],
["Llamadas y opiniones","Devuelve llamadas y expresa tu punto de vista.","Zurückrufen es separable; meiner Meinung nach es una expresión fija con dativo."],
["Información y conexión","Explica de qué trata una noticia y si tienes conexión.","Berichten über rige acusativo; dass lleva el verbo conjugado al final de la subordinada."]]},
{n:12,title:"Naturaleza y medio ambiente",desc:"Describe el tiempo, los espacios naturales y acciones cotidianas para proteger el entorno.",grammar:"Wegen + genitivo expresa causa en el registro estándar; für + acusativo expresa finalidad. Comparativos como weniger y mehr permiten comparar consumo y hábitos.",trap:"Wegen se enseña aquí con genitivo: wegen des Wetters. Para finalidad, usa für + acusativo.",v:[
["die Umwelt","el medio ambiente","Wir müssen die Umwelt besser schützen.","Tenemos que proteger mejor el medio ambiente."],
["der Müll","la basura","Bitte wirf den Müll in den richtigen Behälter.","Por favor, tira la basura en el contenedor correcto."],
["die Mülltrennung","la separación de residuos","Mülltrennung ist in diesem Haus Pflicht.","Separar los residuos es obligatorio en esta casa."],
["recyceln","reciclar","Wir recyceln Papier, Glas und Plastik.","Reciclamos papel, vidrio y plástico."],
["die Energie","la energía","Diese Lampe spart Energie.","Esta lámpara ahorra energía."],
["die Luft","el aire","In den Bergen ist die Luft oft sauber.","En las montañas el aire suele estar limpio."],
["der Wald, die Wälder","el bosque","Am Wochenende gehen wir im Wald spazieren.","El fin de semana paseamos por el bosque."],
["die Natur","la naturaleza","Viele Menschen verbringen gern Zeit in der Natur.","A muchas personas les gusta pasar tiempo en la naturaleza."],
["der Verkehr","el tráfico","Wegen des Verkehrs komme ich heute später.","Por el tráfico hoy llegaré más tarde."],
["vermeiden","evitar","Wir sollten unnötigen Plastikmüll vermeiden.","Deberíamos evitar los residuos plásticos innecesarios."],
["sparen","ahorrar","Beim Duschen kann man Wasser sparen.","Al ducharse se puede ahorrar agua."],
["die Möglichkeit, die Möglichkeiten","la posibilidad","Es gibt viele Möglichkeiten, Energie zu sparen.","Hay muchas posibilidades de ahorrar energía."]],
lessons:[
["Natur y espacios verdes","Describe la naturaleza y los lugares al aire libre.","Natur y Umwelt son femeninos; Wald es masculino y su plural cambia a Wälder."],
["Residuos y reciclaje","Habla de basura, separación y reciclaje.","Müll es un sustantivo incontable; Mülltrennung es femenino. Recyceln es regular."],
["Energía y recursos","Explica cómo ahorrar energía y cuidar el aire.","Energie y Luft son femeninos; sparen puede llevar Wasser o Energie como objeto directo."],
["Movilidad y contaminación","Describe problemas del tráfico y acciones para evitarlos.","Wegen + genitivo expresa causa; Verkehr es masculino. Vermeiden es un verbo irregular."],
["Soluciones cotidianas","Propón posibilidades para proteger el entorno.","Möglichkeit es femenino; es gibt rige acusativo. Un infinitivo puede complementar Möglichkeit."]]}
];
const vocab=(n,rows)=>rows.map((r,i)=>({id:'de_a2_u'+n+'_v'+String(i+1).padStart(2,'0'),target:r[0],esp:r[1],ex:r[2],exEsp:r[3],verification:{status:'not_checked',sources:[]}}));
const types=['mc','translate_es_target','fill','order','listen','write'];
const exercise=(item,type,tag,i,all)=>{
 const base={vocabId:item.id,explanation:'Práctica de recuperación; pendiente de cotejo lingüístico editorial.'};
 if(type==='mc')return {...base,type,prompt:tag+' ¿Qué significa «'+item.target+'»?',options:[item.esp,all[(i+1)%all.length].esp,all[(i+2)%all.length].esp],answer:0};
 if(type==='translate_es_target')return {...base,type,prompt:tag+' Traduce «'+item.esp+'» al alemán.',answer:item.target,answerLanguage:'de'};
 if(type==='fill')return {...base,type,prompt:tag+' Completa con la expresión alemana para: «'+item.esp+'».',answer:item.target,acceptedAnswers:[item.target],answerLanguage:'de'};
 if(type==='order'){const words=item.target.split(' ');return {...base,type,prompt:tag+' Ordena la expresión: «'+item.esp+'».',words:[...words].reverse(),correctOrder:words};}
 if(type==='listen')return {...base,type,prompt:tag+' Escucha y transcribe la expresión alemana.',audioText:item.ex,answer:item.ex,answerLanguage:'de'};
 return {...base,type:'write',prompt:tag+' Escribe una frase breve con «'+item.target+'».',hint:'Utiliza la expresión en un contexto cotidiano.',modelAnswer:item.ex,answerLanguage:'de'};
};
const make=(items,count,tag)=>Array.from({length:count},(_,i)=>exercise(items[i%items.length],types[i%types.length],tag+' '+(i+1)+'.',i,items));
const units=DATA.map(d=>{
 const words=vocab(d.n,d.v),groups=[[0,1,2],[3,4,5],[6,7],[8,9],[10,11]];
 let introduced=[];
 const lessons=d.lessons.map((spec,i)=>{
  const current=groups[i].map(x=>words[x].id),review=[...introduced],available=[...review,...current].map(id=>words.find(w=>w.id===id));
  const result={title:'Lección '+(i+1)+': '+spec[0],objective:spec[1],grammar:spec[2],vocabIds:current,reviewVocabIds:review,exercises:make(available,12,'Lección '+(i+1))};
  introduced.push(...current);return result;
 });
 return {unitNumber:d.n,id:'de_a2_u'+d.n,title:'Unidad '+d.n+': '+d.title,desc:d.desc,grammar:d.grammar,trap:{title:'Atención a la estructura',detail:d.trap},vocab:words,lessons,exercises:make(words,15,'Repaso de unidad')};
});
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.de=root.GUARDI_CURRICULUM_BLOCKS.de||{};
root.GUARDI_CURRICULUM_BLOCKS.de.A2=root.GUARDI_CURRICULUM_BLOCKS.de.A2||{};
root.GUARDI_CURRICULUM_BLOCKS.de.A2['10-12']={units};
})(typeof window!=='undefined'?window:globalThis);
