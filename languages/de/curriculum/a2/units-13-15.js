/* German A2 curriculum batch U13-U15. Vocabulary verification remains explicitly pending. */
(function(root){
'use strict';
const DATA=[
{n:13,title:"Dinero y servicios bancarios",desc:"Habla de pagos, cuentas, gastos y operaciones sencillas en el banco.",grammar:"Mit + dativo expresa el medio de pago; von + dativo indica procedencia. Für + acusativo expresa el destinatario o finalidad. Um ... bitten rige acusativo para la cosa solicitada.",trap:"Überweisen es separable en presente: Ich überweise das Geld. Bei einer Überweisung se usa auf + acusativo para la cuenta de destino.",v:[
["das Konto, die Konten","la cuenta bancaria","Ich habe ein Konto bei dieser Bank.","Tengo una cuenta en este banco."],
["das Bargeld","el dinero en efectivo","Kann ich hier mit Bargeld bezahlen?","¿Puedo pagar aquí en efectivo?"],
["die Überweisung, die Überweisungen","la transferencia bancaria","Die Überweisung kommt morgen an.","La transferencia llega mañana."],
["überweisen","transferir (dinero)","Ich überweise die Miete am Monatsanfang.","Transfiero el alquiler al principio del mes."],
["die Rechnung, die Rechnungen","la factura / cuenta","Können Sie mir bitte die Rechnung bringen?","¿Puede traerme la cuenta, por favor?"],
["bezahlen","pagar","Wir bezahlen heute mit Karte.","Hoy pagamos con tarjeta."],
["abheben","retirar (dinero)","Ich muss noch Geld am Automaten abheben.","Todavía tengo que retirar dinero del cajero."],
["der Geldautomat, die Geldautomaten","el cajero automático","Der Geldautomat ist neben dem Eingang.","El cajero está junto a la entrada."],
["die Gebühr, die Gebühren","la comisión / tarifa","Für diese Zahlung gibt es keine Gebühr.","Este pago no tiene comisión."],
["die Ausgabe, die Ausgaben","el gasto","Meine größten Ausgaben sind Miete und Lebensmittel.","Mis mayores gastos son el alquiler y los alimentos."],
["sich leisten","poder permitirse","Wir können uns dieses Hotel nicht leisten.","No podemos permitirnos este hotel."],
["zurückgeben","devolver","Kann ich den Artikel morgen zurückgeben?","¿Puedo devolver el artículo mañana?"]],
lessons:[
["Cuentas y efectivo","Describe una cuenta bancaria y pregunta por pagos en efectivo.","Konto es neutro; Bargeld es incontable. Mit + dativo introduce el medio de pago."],
["Transferencias y facturas","Explica cómo transfieres dinero y pagas una factura.","Überweisen es separable; die Überweisung es el sustantivo femenino correspondiente."],
["Cajeros y retiradas","Pregunta dónde retirar dinero y cómo funciona un cajero.","Abheben es separable; am Automaten es una contracción de an dem, con dativo."],
["Comisiones y gastos","Habla de comisiones y gastos habituales.","Gebühr y Ausgabe son femeninos; für + acusativo introduce el concepto al que se aplica una tarifa."],
["Presupuesto y devoluciones","Explica qué puedes permitirte y cómo devolver una compra.","Sich etwas leisten usa dativo para la persona y acusativo para la cosa; zurückgeben es separable."]]},
{n:14,title:"Relaciones y vida social",desc:"Invita a otras personas, organiza encuentros y expresa acuerdos o desacuerdos con cortesía.",grammar:"Sich treffen mit + dativo indica con quién se queda; sich verabreden mit + dativo expresa concertar una cita. Obwohl introduce una subordinada con verbo al final; trotzdem ocupa normalmente el primer lugar de la oración principal.",trap:"Después de obwohl, el verbo conjugado va al final: Obwohl ich müde bin, komme ich mit. Trotzdem mantiene el orden de oración principal: Ich bin müde, trotzdem komme ich mit.",v:[
["sich treffen","quedar / encontrarse","Wir treffen uns am Samstag im Café.","Quedamos el sábado en el café."],
["sich verabreden","quedar / concertar una cita","Ich habe mich mit Anna für Freitag verabredet.","He quedado con Anna para el viernes."],
["die Einladung, die Einladungen","la invitación","Vielen Dank für die Einladung!","¡Muchas gracias por la invitación!"],
["einladen","invitar","Wir laden unsere Nachbarn zum Essen ein.","Invitamos a nuestros vecinos a comer."],
["absagen","cancelar","Leider muss ich den Termin absagen.","Lamentablemente tengo que cancelar la cita."],
["verschieben","posponer","Können wir das Treffen auf morgen verschieben?","¿Podemos posponer el encuentro para mañana?"],
["sich freuen auf","esperar con ilusión","Ich freue mich auf das Wochenende.","Espero con ilusión el fin de semana."],
["sich freuen über","alegrarse por","Sie freut sich über das Geschenk.","Ella se alegra por el regalo."],
["die Gesellschaft","la compañía / sociedad","In guter Gesellschaft vergeht die Zeit schnell.","En buena compañía el tiempo pasa rápido."],
["gemeinsam","juntos / conjuntamente","Wir kochen heute gemeinsam.","Hoy cocinamos juntos."],
["zustimmen","estar de acuerdo","Ich stimme deinem Vorschlag zu.","Estoy de acuerdo con tu propuesta."],
["widersprechen","contradecir / discrepar","Ich möchte dir nicht widersprechen.","No quiero llevarte la contraria."]],
lessons:[
["Quedar con otras personas","Organiza un encuentro y explica con quién quedas.","Sich treffen y sich verabreden son reflexivos; mit + dativo introduce a la otra persona."],
["Invitaciones y planes","Invita a alguien y responde a una invitación.","Einladen es separable y rige acusativo para la persona; zu + dativo puede indicar el evento."],
["Cambiar o cancelar planes","Cancela una cita o propone cambiar la fecha.","Absagen y verschieben son verbos separables; auf + acusativo expresa la nueva fecha."],
["Expresar alegría","Habla de planes que esperas y de cosas que te alegran.","Sich freuen auf expresa anticipación; sich freuen über expresa alegría por algo existente."],
["Acuerdos y desacuerdos","Expresa acuerdo o desacuerdo de manera respetuosa.","Zustimmen y widersprechen son separables y rigen dativo; gemeinsam funciona como adverbio o adjetivo."]]},
{n:15,title:"Cultura y actividades de ocio",desc:"Habla de películas, música, exposiciones, actividades culturales y preferencias personales.",grammar:"Sich interessieren für + acusativo expresa interés; teilnehmen an + dativo expresa participación. Comparativos como lieber y am liebsten sirven para expresar preferencias.",trap:"Sich interessieren requiere für + acusativo: Ich interessiere mich für Kunst. No confundas gern (hacer algo con gusto) con lieber (preferir).",v:[
["die Ausstellung, die Ausstellungen","la exposición","Die Ausstellung ist bis Sonntag geöffnet.","La exposición está abierta hasta el domingo."],
["das Museum, die Museen","el museo","Am Dienstag ist der Eintritt ins Museum frei.","El martes la entrada al museo es gratis."],
["die Eintrittskarte, die Eintrittskarten","la entrada / boleto","Zwei Eintrittskarten kosten zusammen zwanzig Euro.","Dos entradas cuestan veinte euros en total."],
["die Vorstellung, die Vorstellungen","la función / representación","Die Vorstellung beginnt um halb acht.","La función empieza a las siete y media."],
["die Bühne, die Bühnen","el escenario","Die Musiker stehen schon auf der Bühne.","Los músicos ya están en el escenario."],
["die Veranstaltung, die Veranstaltungen","el evento","Am Wochenende gibt es eine kostenlose Veranstaltung.","El fin de semana hay un evento gratuito."],
["sich interessieren für","interesarse por","Mein Bruder interessiert sich für Fotografie.","A mi hermano le interesa la fotografía."],
["teilnehmen an","participar en","Viele Jugendliche nehmen an dem Wettbewerb teil.","Muchos jóvenes participan en el concurso."],
["die Freizeit","el tiempo libre","In meiner Freizeit lese ich gern.","En mi tiempo libre me gusta leer."],
["die Fähigkeit, die Fähigkeiten","la habilidad","Zeichnen ist eine nützliche Fähigkeit.","Dibujar es una habilidad útil."],
["empfehlen","recomendar","Welchen Film kannst du mir empfehlen?","¿Qué película puedes recomendarme?"],
["beeindruckend","impresionante","Die Musik war wirklich beeindruckend.","La música fue realmente impresionante."]],
lessons:[
["Museos y exposiciones","Pregunta por exposiciones y describe visitas culturales.","Ausstellung es femenino y Museum es neutro; ins Museum = in das Museum, acusativo de destino."],
["Entradas y funciones","Compra entradas y pregunta por horarios de funciones.","Eintrittskarte es femenino; Vorstellung también. Halb acht significa las siete y media."],
["Eventos y escenarios","Describe eventos y actividades que ocurren en un escenario.","Veranstaltung es femenino; auf der Bühne indica ubicación con dativo."],
["Intereses y participación","Expresa tus intereses y cuenta en qué actividades participas.","Sich interessieren für rige acusativo; teilnehmen an rige dativo y es separable."],
["Preferencias y recomendaciones","Compara actividades y recomienda películas o música.","Lieber expresa preferencia; empfehlen puede llevar dativo de persona y acusativo de cosa."]]}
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
root.GUARDI_CURRICULUM_BLOCKS.de.A2['13-15']={units};
})(typeof window!=='undefined'?window:globalThis);
