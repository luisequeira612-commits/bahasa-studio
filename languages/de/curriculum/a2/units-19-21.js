/* German A2 curriculum batch U19-U21. Vocabulary verification remains explicitly pending. */
(function(root){
'use strict';
const DATA=[
{n:19,title:"Fiestas y tradiciones",desc:"Invita a otras personas, organiza una celebración y habla de costumbres.",grammar:"Zu + infinitivo expresa finalidad o propósito: Ich lade dich ein, um meinen Geburtstag zu feiern. Antes de infinitivo se usa zu; en verbos separables, zu se coloca entre prefijo y raíz: einzuladen. Wegen introduce una causa y suele aparecer con genitivo en el registro formal.",
trap:"En una construcción um ... zu, zu va antes del infinitivo: Ich spare Geld, um eine Reise zu machen. En verbos separables: einzuladen.",
v:[
["die Einladung, die Einladungen","la invitación","Danke für die Einladung zu deiner Feier.","Gracias por la invitación a tu celebración."],
["einladen","invitar","Wir laden unsere Nachbarn zum Essen ein.","Invitamos a nuestros vecinos a comer."],
["die Feier, die Feiern","la celebración / fiesta","Die Feier beginnt um sieben Uhr.","La celebración empieza a las siete."],
["das Geschenk, die Geschenke","el regalo","Ich habe ein kleines Geschenk für dich.","Tengo un pequeño regalo para ti."],
["mitbringen","traer consigo","Soll ich einen Salat mitbringen?","¿Debo llevar una ensalada?"],
["stattfinden","tener lugar / celebrarse","Das Konzert findet draußen statt.","El concierto tiene lugar al aire libre."],
["vorbereiten","preparar","Wir bereiten das Fest gemeinsam vor.","Preparamos la fiesta juntos."],
["die Tradition, die Traditionen","la tradición","Diese Tradition ist sehr alt.","Esta tradición es muy antigua."],
["feiern","celebrar","Meine Familie feiert jedes Jahr zusammen.","Mi familia celebra junta cada año."],
["die Überraschung, die Überraschungen","la sorpresa","Die Überraschung ist gelungen.","La sorpresa salió bien."],
["sich freuen auf","tener ilusión por / esperar con ganas","Ich freue mich auf das Wochenende.","Tengo muchas ganas de que llegue el fin de semana."],
["absagen","cancelar","Wegen des Wetters müssen wir das Picknick absagen.","Por el clima tenemos que cancelar el picnic."]],
lessons:[
["Invitar y aceptar","Invita a alguien y responde a una invitación.","Einladen es separable: Wir laden dich ein. Zu + dativo puede indicar la ocasión: zur Feier."],
["Preparar una celebración","Organiza comida, regalos y tareas para una fiesta.","Mitbringen y vorbereiten son separables; el prefijo va al final en la oración principal."],
["Hablar de tradiciones","Describe una costumbre familiar o local.","Tradition es femenino. Jedes Jahr expresa frecuencia anual."],
["Planes y cambios","Explica dónde tendrá lugar un evento y cómo cambian los planes.","Stattfinden es separable. Wegen des Wetters muestra una causa."],
["Expresar ilusión y sorpresa","Habla de expectativas y de una sorpresa.","Sich freuen auf rige acusativo y se refiere a algo esperado."]]},
{n:20,title:"Naturaleza y actividades al aire libre",desc:"Describe el paisaje, organiza una excursión y habla del tiempo durante una actividad.",grammar:"Bei actividades se usan gern y lieber para expresar preferencias. Los verbos de movimiento como wandern y fahren forman Perfekt con sein cuando expresan desplazamiento. Trotz + genitivo expresa contraste: trotz des Regens.",
trap:"En Perfekt, el participio va al final: Wir sind am See spazieren gegangen. Trotz des Regens conserva el genitivo en el registro estándar.",
v:[
["die Landschaft, die Landschaften","el paisaje","Die Landschaft ist hier besonders schön.","El paisaje aquí es especialmente bonito."],
["der Wald, die Wälder","el bosque","Wir gehen am Sonntag im Wald spazieren.","El domingo paseamos por el bosque."],
["der See, die Seen","el lago","Im Sommer schwimmen viele Menschen im See.","En verano muchas personas nadan en el lago."],
["die Wanderung, die Wanderungen","la excursión a pie","Für die Wanderung brauchen wir feste Schuhe.","Para la excursión necesitamos zapatos resistentes."],
["wandern","hacer senderismo","Wir wandern jedes Wochenende in den Bergen.","Hacemos senderismo cada fin de semana en las montañas."],
["der Weg, die Wege","el camino / sendero","Der Weg zum Wasserfall ist nicht schwer.","El camino a la cascada no es difícil."],
["der Wasserfall, die Wasserfälle","la cascada","Hinter dem Wald gibt es einen Wasserfall.","Detrás del bosque hay una cascada."],
["die Aussicht, die Aussichten","la vista / panorámica","Von hier hat man eine tolle Aussicht.","Desde aquí se tiene una vista estupenda."],
["die Natur","la naturaleza","Wir möchten mehr Zeit in der Natur verbringen.","Queremos pasar más tiempo en la naturaleza."],
["der Regenschirm, die Regenschirme","el paraguas","Nimm einen Regenschirm mit.","Llévate un paraguas."],
["die Sonnencreme","la crema solar","Bei starkem Sonnenschein benutzen wir Sonnencreme.","Con sol fuerte usamos crema solar."],
["sich ausruhen","descansar","Nach der Wanderung ruhen wir uns aus.","Después de la excursión descansamos."]],
lessons:[
["Describir paisajes","Nombra elementos del paisaje y describe una vista.","Landschaft es femenino; im Wald combina in + dativo para ubicación."],
["Organizar una excursión","Habla de rutas, caminos y equipo necesario.","Wanderung es femenino. Für introduce el propósito o lo que se necesita."],
["Actividades en la naturaleza","Cuenta qué actividades haces al aire libre.","Wandern es un verbo regular; al indicar desplazamiento, Perfekt suele usar sein."],
["Tiempo y preparación","Explica qué llevar según el tiempo.","Mitnehmen es separable: Nimm ... mit. Sonnencreme es un sustantivo femenino."],
["Descanso y experiencias","Cuenta una excursión y explica cómo descansaste.","Sich ausruhen es separable y reflexivo; aus aparece al final en presente."]]},
{n:21,title:"Barrio y vida comunitaria",desc:"Describe tu barrio, pregunta por servicios locales y participa en actividades de la comunidad.",grammar:"Wo? pregunta por ubicación y suele requerir dativo con preposiciones de doble régimen; Wohin? pregunta por dirección y suele requerir acusativo. Es gibt se construye con acusativo. Man se usa para hablar de la gente en general.",
trap:"Es gibt rige acusativo: In meinem Viertel gibt es einen Park. Para ubicación fija: im Park; para dirección: in den Park.",
v:[
["das Viertel, die Viertel","el barrio","Unser Viertel ist ruhig und sauber.","Nuestro barrio es tranquilo y limpio."],
["die Nachbarschaft, die Nachbarschaften","la vecindad / comunidad vecinal","In unserer Nachbarschaft helfen sich viele Menschen.","En nuestra comunidad muchos se ayudan."],
["die Veranstaltung, die Veranstaltungen","el evento / actividad organizada","Am Samstag gibt es eine Veranstaltung im Park.","El sábado hay un evento en el parque."],
["das Gemeindezentrum, die Gemeindezentren","el centro comunitario","Das Gemeindezentrum ist neben der Bibliothek.","El centro comunitario está al lado de la biblioteca."],
["die Bücherei, die Büchereien","la biblioteca (local)","Die Bücherei ist heute bis sechs Uhr geöffnet.","La biblioteca está abierta hoy hasta las seis."],
["der Spielplatz, die Spielplätze","el parque infantil","Die Kinder spielen auf dem Spielplatz.","Los niños juegan en el parque infantil."],
["die Kreuzung, die Kreuzungen","el cruce / intersección","An der nächsten Kreuzung gehen Sie nach links.","En el próximo cruce vaya a la izquierda."],
["die Ecke, die Ecken","la esquina","Die Apotheke ist gleich um die Ecke.","La farmacia está aquí cerca, a la vuelta de la esquina."],
["erreichen","llegar a / contactar","Das Zentrum erreichen Sie mit dem Bus.","Puede llegar al centro en autobús."],
["öffentliche Verkehrsmittel (Plural)","el transporte público","Ich benutze oft öffentliche Verkehrsmittel.","Uso a menudo el transporte público."],
["sich treffen","reunirse / encontrarse","Wir treffen uns vor dem Gemeindezentrum.","Nos encontramos delante del centro comunitario."],
["teilnehmen an","participar en","Viele Familien nehmen an dem Fest teil.","Muchas familias participan en la fiesta."]],
lessons:[
["Describir el barrio","Explica cómo es tu barrio y qué lugares hay.","Es gibt rige acusativo; Viertel es neutro y Nachbarschaft femenino."],
["Servicios locales","Pregunta por bibliotecas, centros y espacios públicos.","Neben + dativo indica ubicación. Geöffnet es el participio usado como adjetivo predicativo."],
["Dar indicaciones","Explica cómo llegar a un lugar del barrio.","An der Kreuzung indica ubicación; nach links indica dirección."],
["Actividades comunitarias","Habla de eventos y encuentros vecinales.","Sich treffen es reflexivo. Vor + dativo indica posición delante de un lugar."],
["Participar y desplazarse","Explica cómo llegar y participar en una actividad.","Teilnehmen an rige dativo; öffentliche Verkehrsmittel se usa en plural."]]}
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
const units=DATA.map(d=>{
 const words=vocab(d.n,d.v),groups=[[0,1,2],[3,4,5],[6,7],[8,9],[10,11]];
 let introduced=[];
 const lessons=d.lessons.map((spec,i)=>{
  const current=groups[i].map(x=>words[x].id),review=[...introduced],available=[...review,...current].map(id=>words.find(w=>w.id===id));
  const result={title:'Lección '+(i+1)+': '+spec[0],objective:spec[1],grammar:spec[2],vocabIds:current,reviewVocabIds:review,exercises:Array.from({length:12},(_,j)=>exercise(available[j%available.length],types[j%types.length],'Lección '+(i+1)+' '+(j+1)+'.',j,available))};
  introduced.push(...current);return result;
 });
 const review=Array.from({length:15},(_,i)=>exercise(words[i%words.length],types[i%types.length],'Repaso '+(i+1)+'.',i,words));
 return {unitNumber:d.n,id:'de_a2_u'+d.n,title:'Unidad '+d.n+': '+d.title,desc:d.desc,grammar:d.grammar,trap:{title:'Atención a la estructura',detail:d.trap},vocab:words,lessons,exercises:review};
});
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.de=root.GUARDI_CURRICULUM_BLOCKS.de||{};
root.GUARDI_CURRICULUM_BLOCKS.de.A2=root.GUARDI_CURRICULUM_BLOCKS.de.A2||{};
root.GUARDI_CURRICULUM_BLOCKS.de.A2['19-21']={units};
})(typeof window!=='undefined'?window:globalThis);
