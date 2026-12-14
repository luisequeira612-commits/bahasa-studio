(function(root){'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const mc=(w,choices,answer)=>({vocabId:w.id,type:'mc',prompt:'¿Qué significa «'+w.target+'»?',options:choices,answer,explanation:'Elige la equivalencia correcta.'});
const tr=w=>({vocabId:w.id,type:'translate_es_target',prompt:'Traduce al alemán: «'+w.esp+'».',answer:w.target.split(',')[0].trim(),answerLanguage:'de',explanation:'Traduce la expresión al alemán.'});
const fill=w=>({vocabId:w.id,type:'fill',prompt:'Completa con la expresión alemana para «'+w.esp+'»: ___',answer:w.target.split(',')[0].trim(),acceptedAnswers:[w.target.split(',')[0].trim()],answerLanguage:'de',explanation:'Escribe la expresión alemana exacta.'});
const listen=w=>({vocabId:w.id,type:'listen',prompt:'Escucha y transcribe la frase.',audioText:w.ex,answer:w.ex,answerLanguage:'de',explanation:'Transcribe la frase alemana.'});
const order=w=>{const correctOrder=w.ex.replace(/[.!?,;:]/g,'').split(/\s+/);return {vocabId:w.id,type:'order',prompt:'Ordena las palabras para formar la frase del ejemplo.',words:correctOrder.slice().reverse(),correctOrder,explanation:'Ordena las palabras para formar una frase correcta.'};};
const write=w=>({vocabId:w.id,type:'write',prompt:'Escribe una frase propia usando «'+w.target+'».',hint:w.esp,modelAnswer:w.ex,answerLanguage:'de',explanation:'Escribe una frase breve y natural.'});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});
const data=[
{n:21,title:'Compras y reclamaciones',desc:'Compra productos, compara ofertas y explica problemas con una compra.',grammar:'Para describir situaciones se usa wenn con el verbo al final. Obwohl introduce un contraste y deshalb expresa una consecuencia. En una reclamación conviene usar frases corteses con könnte.',trap:{title:'Explicar un problema con una compra',detail:'Obwohl die Ware neu ist, ist sie defekt: obwohl manda el verbo conjugado al final.'},g:['Der Einkaufswagen steht am Eingang.','Wenn die Ware defekt ist, kann ich sie zurückgeben.','Obwohl es ein Sonderangebot ist, gilt die Garantie.','Deshalb möchte ich eine Rückerstattung bekommen.','Könnten Sie mir bitte beim Umtausch helfen?'],lessons:['En la tienda','Ofertas y comprobantes','Cambios y devoluciones','Reclamar un producto','Resolver una compra'],words:[
['der Einkaufswagen','el carrito de compras','Der Einkaufswagen steht neben dem Eingang.','El carrito de compras está junto a la entrada.'],
['das Sonderangebot','la oferta especial','Dieses Sonderangebot gilt nur heute.','Esta oferta especial solo es válida hoy.'],
['der Kassenbon','el recibo de caja','Bitte bewahren Sie den Kassenbon auf.','Por favor, conserve el recibo de caja.'],
['zurückgeben','devolver','Ich möchte die Jacke zurückgeben.','Quiero devolver la chaqueta.'],
['die Rückerstattung','el reembolso','Die Rückerstattung erfolgt innerhalb einer Woche.','El reembolso se realiza en una semana.'],
['der Umtausch','el cambio de producto','Der Umtausch ist mit dem Kassenbon möglich.','El cambio es posible con el recibo.'],
['die Größe','la talla / el tamaño','Diese Größe ist mir leider zu klein.','Esta talla me queda demasiado pequeña.'],
['die Quittung','el comprobante de pago','Kann ich bitte eine Quittung bekommen?','¿Puedo recibir un comprobante de pago?'],
['der Rabatt','el descuento','Auf diesen Schuhen gibt es zehn Prozent Rabatt.','Estos zapatos tienen un diez por ciento de descuento.'],
['die Garantie','la garantía','Die Garantie gilt zwei Jahre.','La garantía es válida durante dos años.'],
['die Reklamation','la reclamación','Ich möchte eine Reklamation einreichen.','Quiero presentar una reclamación.'],
['defekt','defectuoso / averiado','Der neue Wasserkocher ist leider defekt.','El hervidor nuevo está defectuoso.'],
['die Verpackung','el embalaje','Die Verpackung ist noch vollständig.','El embalaje todavía está completo.'],
['anprobieren','probarse (ropa)','Darf ich diese Hose anprobieren?','¿Puedo probarme estos pantalones?'],
['die Ware','la mercancía / el producto','Die Ware kommt morgen im Geschäft an.','La mercancía llega mañana a la tienda.'] ]},
{n:22,title:'Comunicación y relaciones',desc:'Mantén conversaciones, responde mensajes y aclara malentendidos con otras personas.',grammar:'Indirekte Fragen con ob y W-Fragen llevan el verbo al final. Sich entschuldigen se construye con bei + dativo y für + acusativo. Zustimmen y ablehnen expresan acuerdo y desacuerdo.',trap:{title:'Preguntas indirectas',detail:'Ich weiß nicht, ob er heute anruft: en la pregunta indirecta el verbo va al final.'},g:['Ob introduce una pregunta indirecta: Ich weiß nicht, ob sie kommt.','Sich entschuldigen: Ich entschuldige mich bei dir für die Verspätung.','Zustimmen expresa acuerdo y ablehnen expresa rechazo.','Zurückrufen es separable: Ich rufe dich später zurück.','Bei + dativo indica la persona con quien se habla o se disculpa.'],lessons:['Mensajes y llamadas','Responder y devolver llamadas','Invitaciones y planes','Aclarar malentendidos','Acuerdos y relaciones'],words:[
['die Nachricht','el mensaje','Ich habe deine Nachricht gestern gelesen.','Leí tu mensaje ayer.'],
['die Sprachnachricht','el mensaje de voz','Sie schickt mir eine kurze Sprachnachricht.','Ella me envía un mensaje de voz breve.'],
['der Anruf','la llamada telefónica','Dein Anruf kam gerade zur richtigen Zeit.','Tu llamada llegó justo a tiempo.'],
['zurückrufen','devolver la llamada','Ich rufe dich nach der Arbeit zurück.','Te devuelvo la llamada después del trabajo.'],
['erreichbar','localizable / disponible','Am Nachmittag bin ich wieder erreichbar.','Por la tarde volveré a estar disponible.'],
['die Telefonnummer','el número de teléfono','Hast du noch meine neue Telefonnummer?','¿Todavía tienes mi nuevo número de teléfono?'],
['die Einladung','la invitación','Vielen Dank für die Einladung zum Essen.','Muchas gracias por la invitación a comer.'],
['die Absicht','la intención','Das war nicht meine Absicht.','Esa no era mi intención.'],
['sich entschuldigen','disculparse','Ich möchte mich für meinen Fehler entschuldigen.','Quiero disculparme por mi error.'],
['zustimmen','estar de acuerdo','Ich kann deinem Vorschlag zustimmen.','Puedo estar de acuerdo con tu propuesta.'],
['ablehnen','rechazar','Sie muss die Einladung leider ablehnen.','Lamentablemente, ella tiene que rechazar la invitación.'],
['der Kompromiss, die Kompromisse','el compromiso / acuerdo mutuo','Wir haben einen guten Kompromiss gefunden.','Hemos encontrado un buen acuerdo.'],
['das Missverständnis','el malentendido','Wir konnten das Missverständnis schnell klären.','Pudimos aclarar rápidamente el malentendido.'],
['das Gespräch','la conversación','Unser Gespräch war sehr hilfreich.','Nuestra conversación fue muy útil.'],
['die Beziehung','la relación','Eine gute Beziehung braucht Vertrauen.','Una buena relación necesita confianza.'] ]},
{n:23,title:'Cultura y eventos',desc:'Habla de exposiciones, espectáculos, libros y actividades culturales.',grammar:'Passiv presente: Die Ausstellung wird eröffnet. Stattfinden es separable y se usa para eventos. Adjetivos como beeindruckend y spannend describen experiencias culturales.',trap:{title:'Hablar de eventos',detail:'Die Vorstellung findet um acht Uhr statt: stattfinden es separable y el prefijo va al final.'},g:['Die Ausstellung wird am Freitag eröffnet.','Stattfinden: Das Konzert findet draußen statt.','Der Eintritt ist für Kinder kostenlos.','Die Hauptrolle spielt eine bekannte Schauspielerin.','Beeindruckend y spannend expresan valoraciones.'],lessons:['Exposiciones y museos','Teatro y espectáculos','Artistas y público','Libros e historias','Opiniones culturales'],words:[
['die Ausstellung','la exposición','Die Ausstellung zeigt moderne Kunst.','La exposición muestra arte moderno.'],
['die Eintrittskarte','la entrada / el boleto','Die Eintrittskarte kostet zwölf Euro.','La entrada cuesta doce euros.'],
['die Bühne','el escenario','Die Schauspielerin steht schon auf der Bühne.','La actriz ya está en el escenario.'],
['die Aufführung','la representación','Die Aufführung beginnt pünktlich um sieben.','La representación empieza puntualmente a las siete.'],
['der Zuschauer','el espectador','Jeder Zuschauer bekommt ein Programm.','Cada espectador recibe un programa.'],
['der Künstler','el artista','Der Künstler erklärt seine Arbeit.','El artista explica su trabajo.'],
['die Galerie','la galería','In der Galerie hängen viele Bilder.','En la galería cuelgan muchos cuadros.'],
['das Museum','el museo','Das Museum ist montags geschlossen.','El museo está cerrado los lunes.'],
['der Roman','la novela','Der Roman erzählt eine wahre Geschichte.','La novela cuenta una historia real.'],
['die Handlung','la trama','Die Handlung ist leicht zu verstehen.','La trama es fácil de entender.'],
['die Hauptrolle','el papel principal','Sie spielt die Hauptrolle im Film.','Ella interpreta el papel principal en la película.'],
['der Eintritt','la entrada / admisión','Der Eintritt ist heute kostenlos.','La entrada hoy es gratuita.'],
['die Vorstellung','la función / presentación','Für die Vorstellung gibt es noch Karten.','Todavía hay entradas para la función.'],
['stattfinden','tener lugar','Das Festival findet im Stadtpark statt.','El festival tiene lugar en el parque de la ciudad.'],
['beeindruckend','impresionante','Die Musik war wirklich beeindruckend.','La música fue realmente impresionante.'] ]},
{n:24,title:'Tráfico y movilidad',desc:'Describe el tráfico, planifica rutas y habla de seguridad vial y transporte.',grammar:'Comparativos y superlativos permiten comparar rutas y medios de transporte. Wegen + genitivo expresa causa. Para dar instrucciones se usan imperativos y expresiones de dirección.',trap:{title:'Explicar retrasos y rutas',detail:'Wegen des Staus komme ich später: wegen va seguido del genitivo en el registro estándar.'},g:['Der Bus ist schneller als die Straßenbahn.','Wegen des Staus nehmen wir eine andere Strecke.','Die Umleitung führt durch das Zentrum.','Mit dem Führerschein darf man ein Auto fahren.','Die Sicherheit im Verkehr ist besonders wichtig.'],lessons:['Tráfico y atascos','Rutas y desvíos','Transporte compartido','Vehículos y combustible','Seguridad vial'],words:[
['die Fahrgemeinschaft','el viaje compartido','Wir bilden eine Fahrgemeinschaft zur Arbeit.','Compartimos el viaje al trabajo.'],
['die Umweltzone','la zona ambiental','In dieser Umweltzone dürfen nicht alle Autos fahren.','No todos los autos pueden circular en esta zona ambiental.'],
['die Umleitung','el desvío','Wegen der Baustelle gibt es eine Umleitung.','Hay un desvío debido a las obras.'],
['die Baustelle','la obra / zona de construcción','Die Baustelle blockiert eine Fahrspur.','La obra bloquea un carril.'],
['der Stau','el atasco','Auf der Autobahn gibt es heute einen langen Stau.','Hoy hay un atasco largo en la autopista.'],
['die Strecke','el trayecto / la ruta','Diese Strecke ist ungefähr fünf Kilometer lang.','Esta ruta tiene unos cinco kilómetros.'],
['die Geschwindigkeit','la velocidad','Bitte reduzieren Sie die Geschwindigkeit.','Por favor, reduzca la velocidad.'],
['der Führerschein','la licencia de conducir','Mein Führerschein ist noch gültig.','Mi licencia de conducir todavía está vigente.'],
['das Verkehrsmittel','el medio de transporte','Der Zug ist mein liebstes Verkehrsmittel.','El tren es mi medio de transporte favorito.'],
['die Tankstelle','la gasolinera','Die nächste Tankstelle ist an der Ausfahrt.','La próxima gasolinera está en la salida.'],
['tanken','cargar combustible','Wir müssen vor der Reise tanken.','Tenemos que cargar combustible antes del viaje.'],
['der Reifen','el neumático','Ein Reifen verliert langsam Luft.','Un neumático pierde aire lentamente.'],
['der Parkplatz','el estacionamiento','Vor dem Hotel gibt es einen großen Parkplatz.','Delante del hotel hay un estacionamiento grande.'],
['die Kreuzung','el cruce / la intersección','An der Kreuzung biegen wir links ab.','En el cruce giramos a la izquierda.'],
['die Verkehrsregel','la norma de tráfico','Jeder Fahrer muss die Verkehrsregeln beachten.','Cada conductor debe respetar las normas de tráfico.'] ]},
{n:25,title:'Dinero y operaciones bancarias',desc:'Habla de cuentas, pagos, transferencias, gastos y planificación del presupuesto.',grammar:'Überweisen se usa con un objeto en acusativo: Ich überweise das Geld. Um ... zu expresa finalidad. Para hablar de cantidades se usan genug, zu viel y weniger.',trap:{title:'Pagos y transferencias',detail:'Ich überweise die Miete auf das Konto: überweisen es separable en presente y el prefijo va al final.'},g:['Das Girokonto wird für tägliche Zahlungen benutzt.','Ich überweise das Geld am Monatsanfang.','Die Gebühr ist höher als erwartet.','Wir sparen, um eine Reise zu machen.','Zu viel Bargeld mitzunehmen ist nicht immer praktisch.'],lessons:['Cuentas y saldos','Transferencias y pagos','Facturas y cuotas','Ingresos y retiros','Presupuesto y ahorro'],words:[
['das Girokonto','la cuenta corriente','Mein Gehalt kommt auf mein Girokonto.','Mi salario llega a mi cuenta corriente.'],
['der Kontostand','el saldo de la cuenta','Ich prüfe den Kontostand am Monatsende.','Reviso el saldo de la cuenta a fin de mes.'],
['die Überweisung','la transferencia bancaria','Die Überweisung dauert einen Werktag.','La transferencia bancaria tarda un día hábil.'],
['überweisen','transferir','Ich überweise die Miete am ersten Tag des Monats.','Transfiero el alquiler el primer día del mes.'],
['die Rechnung','la factura','Die Rechnung muss bis Freitag bezahlt werden.','La factura debe pagarse antes del viernes.'],
['die Rate','la cuota','Wir bezahlen das Gerät in monatlichen Raten.','Pagamos el dispositivo en cuotas mensuales.'],
['die Gebühr','la comisión / tarifa','Für die Überweisung fällt eine kleine Gebühr an.','La transferencia tiene una pequeña comisión.'],
['die Abbuchung','el débito / cargo','Die Abbuchung erfolgt automatisch.','El débito se realiza automáticamente.'],
['die Einzahlung','el depósito','Die Einzahlung ist am Automaten möglich.','El depósito se puede hacer en el cajero automático.'],
['die Auszahlung','el retiro / desembolso','Die Auszahlung erfolgt direkt auf das Konto.','El desembolso se realiza directamente en la cuenta.'],
['die Kreditkarte','la tarjeta de crédito','Ich bezahle das Hotel mit der Kreditkarte.','Pago el hotel con la tarjeta de crédito.'],
['das Bargeld','el dinero en efectivo','Für den Markt brauche ich etwas Bargeld.','Necesito algo de efectivo para el mercado.'],
['die Schulden','las deudas','Sie möchte ihre Schulden Schritt für Schritt bezahlen.','Ella quiere pagar sus deudas poco a poco.'],
['sparen','ahorrar','Wir sparen jeden Monat einen kleinen Betrag.','Ahorramos una pequeña cantidad cada mes.'],
['die Ausgabe','el gasto','Die größte Ausgabe ist unsere Miete.','El gasto más grande es nuestro alquiler.'] ]}
];
const units=data.map(d=>{const vocab=d.words.map((w,i)=>v('de_a2_u'+d.n+'_v'+String(i+1).padStart(2,'0'),...w));const lessons=[];for(let k=0;k<5;k++){const group=vocab.slice(k*3,k*3+3),review=vocab.slice(0,k*3),ex=[];group.forEach(w=>ex.push(tr(w)));group.forEach((w,i)=>ex.push(mc(w,[w.esp,vocab[(k*3+i+4)%15].esp,vocab[(k*3+i+8)%15].esp],0)));group.forEach(w=>ex.push(fill(w)));ex.push(listen(group[0]),order(group[1]),write(group[2]),tr(review.length?vocab[(k*3+12)%15]:group[0]),mc(group[0],[group[0].esp,group[1].esp,group[2].esp],0));lessons.push(lesson(d.lessons[k],d.g[k],d.g[k],group.map(w=>w.id),review.slice(-3).map(w=>w.id),ex));}const exercises=[];for(let i=0;i<14;i++){const w=vocab[(i*7)%15],kind=i%7;if(kind===1||kind===6)exercises.push(mc(w,[w.esp,vocab[((i*7)%15+3)%15].esp,vocab[((i*7)%15+6)%15].esp],0));else exercises.push([tr,null,fill,listen,order,write][kind](w));}return {unitNumber:d.n,id:'de_a2_u'+d.n,title:'Unidad '+d.n+': '+d.title,desc:d.desc,grammar:d.grammar,trap:d.trap,vocab,lessons,exercises};});
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};root.GUARDI_CURRICULUM_BLOCKS.de=root.GUARDI_CURRICULUM_BLOCKS.de||{};root.GUARDI_CURRICULUM_BLOCKS.de.A2=root.GUARDI_CURRICULUM_BLOCKS.de.A2||{};root.GUARDI_CURRICULUM_BLOCKS.de.A2['21-25']={units};
})(typeof window!=='undefined'?window:globalThis);
