(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const mc=(vocabId,prompt,options,answer)=>({vocabId,type:'mc',prompt,options,answer,explanation:'Elige la única equivalencia correcta.'});
const tr=(vocabId,prompt,answer)=>({vocabId,type:'translate_es_target',prompt,answer,answerLanguage:'de',explanation:'Traduce al alemán.'});
const fill=(vocabId,prompt,answer)=>({vocabId,type:'fill',prompt,answer,acceptedAnswers:[answer],answerLanguage:'de',explanation:'Completa con la forma alemana exacta.'});
const order=(vocabId,prompt,words,correctOrder)=>({vocabId,type:'order',prompt,words,correctOrder,explanation:'Ordena los elementos para formar una expresión natural.'});
const listen=(vocabId,prompt,text)=>({vocabId,type:'listen',prompt,audioText:text,answer:text,answerLanguage:'de',explanation:'Escucha y transcribe exactamente la expresión.'});
const write=(vocabId,prompt,hint,modelAnswer)=>({vocabId,type:'write',prompt,hint,modelAnswer,answerLanguage:'de',explanation:'Escribe una respuesta breve y natural.'});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});

const u=[
v('de_a1_u1_v01','hallo','hola','Hallo, Anna!','¡Hola, Ana!'),
v('de_a1_u1_v02','Guten Morgen','buenos días (por la mañana)','Guten Morgen!','¡Buenos días!'),
v('de_a1_u1_v03','Guten Tag','buen día / buenos días (saludo general)','Guten Tag!','¡Buen día!'),
v('de_a1_u1_v04','Guten Abend','buenas tardes/noches (saludo al llegar)','Guten Abend!','¡Buenas tardes!'),
v('de_a1_u1_v05','Gute Nacht','buenas noches (al despedirse antes de dormir)','Gute Nacht!','¡Buenas noches!'),
v('de_a1_u1_v06','tschüss','chao / adiós informal','Tschüss, bis morgen!','¡Chao, hasta mañana!'),
v('de_a1_u1_v07','Auf Wiedersehen','adiós / hasta luego formal o neutro','Auf Wiedersehen!','¡Adiós!'),
v('de_a1_u1_v08','danke','gracias','Danke schön!','¡Muchas gracias!'),
v('de_a1_u1_v09','bitte','por favor','Bitte!','¡De nada!'),
v('de_a1_u1_v10','ja','sí','Ja.','Sí.'),
v('de_a1_u1_v11','nein','no','Nein.','No.'),
v('de_a1_u1_v12','der Morgen, die Morgen','la mañana, las mañanas','Guten Morgen!','¡Buenos días!'),
v('de_a1_u1_v13','der Tag, die Tage','el día, los días','Guten Tag!','¡Buen día!'),
v('de_a1_u1_v14','der Abend, die Abende','la tarde, las tardes (al anochecer)','Guten Abend!','¡Buenas tardes!'),
v('de_a1_u1_v15','die Nacht, die Nächte','la noche, las noches','Gute Nacht!','¡Buenas noches!')
];

const unit1={
unitNumber:1,
id:'de_a1_u1',
title:'Unidad 1: Saludos y cortesía',
desc:'Saluda, despídete y utiliza expresiones básicas de cortesía en alemán.',
grammar:'Guten Morgen se usa por la mañana; Guten Tag es un saludo general durante el día; Guten Abend se usa al llegar por la tarde-noche. Gute Nacht se reserva normalmente para despedirse antes de dormir. Tschüss es informal; Auf Wiedersehen es neutro o formal. Los sustantivos alemanes se escriben con mayúscula y se aprenden con artículo y plural.',
trap:{title:'No confundas los saludos de la tarde y la noche',detail:'Guten Abend sirve para saludar al llegar por la tarde-noche. Gute Nacht se usa al despedirse antes de dormir.'},
vocab:u,
lessons:[
lesson('Lección 1: Primeros saludos','Reconoce y utiliza los saludos más frecuentes.','Hallo es informal. Guten Morgen se usa por la mañana; Guten Tag funciona como saludo general durante el día; Guten Abend se usa por la tarde-noche.',[u[0].id,u[1].id,u[2].id,u[3].id,u[4].id],[],[
mc(u[0].id,'¿Qué significa el saludo informal para iniciar una conversación?',['hola','gracias','buenas noches'],0),
mc(u[1].id,'¿Qué saludo corresponde a la mañana?',['Gute Nacht','Guten Morgen','Auf Wiedersehen'],1),
tr(u[1].id,'Traduce «buenos días» en el saludo específico de la mañana.','Guten Morgen'),
fill(u[0].id,'Completa el saludo: ___, Anna!','Hallo'),
mc(u[2].id,'¿Qué saludo general se utiliza durante el día?',['Guten Tag','Gute Nacht','Tschüss'],0),
tr(u[3].id,'Traduce «buenas tardes» como saludo al llegar por la tarde-noche.','Guten Abend'),
fill(u[1].id,'Completa: Guten ___.','Morgen'),
order(u[0].id,'Ordena las palabras para saludar a Ana.',['Anna!','Hallo,'],['Hallo,','Anna!']),
mc(u[4].id,'¿Qué expresión se usa normalmente al despedirse antes de dormir?',['Guten Abend','Gute Nacht','Guten Tag'],1),
tr(u[4].id,'Traduce «buenas noches» al despedirte antes de dormir.','Gute Nacht'),
fill(u[4].id,'Completa: Gute ___.','Nacht'),
order(u[1].id,'Ordena el saludo de la mañana con un nombre.',['Anna!','Morgen,','Guten'],['Guten','Morgen,','Anna!']),
mc(u[2].id,'¿Qué expresión contiene la palabra alemana para «día»?',['Guten Tag','Gute Nacht','Guten Abend'],0),
write(u[0].id,'Escribe un saludo informal dirigido a Ana.','Saluda a una persona por su nombre.','Hallo, Anna!')
]),
lesson('Lección 2: Despedidas y cortesía','Practica despedidas, agradecimientos y respuestas breves.','Tschüss es una despedida informal. Auf Wiedersehen es neutra o formal. Danke expresa agradecimiento y bitte se usa aquí para decir «por favor». Ja y nein son respuestas afirmativa y negativa.',[u[5].id,u[6].id,u[7].id,u[8].id,u[9].id,u[10].id],[u[0].id,u[1].id,u[2].id,u[3].id,u[4].id],[
mc(u[5].id,'¿Qué significa la despedida informal?',['chao','gracias','por favor'],0),
mc(u[6].id,'¿Cuál es la despedida neutra o formal?',['Tschüss','Auf Wiedersehen','Guten Morgen'],1),
tr(u[6].id,'Traduce «adiós» usando la despedida formal o neutra.','Auf Wiedersehen'),
fill(u[5].id,'Completa la despedida informal: ___!','Tschüss'),
mc(u[7].id,'¿Qué expresión comunica agradecimiento?',['danke','nein','bitte'],0),
tr(u[7].id,'Traduce «gracias».','danke'),
fill(u[7].id,'Completa: Danke ___.','schön'),
mc(u[8].id,'¿Qué significa bitte en la petición «por favor»?',['sí','por favor','adiós'],1),
listen(u[8].id,'Escucha y escribe la respuesta cortés a «Danke».','Bitte!'),
mc(u[9].id,'¿Qué palabra significa «sí»?',['nein','ja','danke'],1),
mc(u[10].id,'¿Qué palabra significa «no»?',['ja','bitte','nein'],2),
order(u[9].id,'Ordena una respuesta afirmativa seguida de un agradecimiento.',['danke!','Ja,'],['Ja,','danke!']),
mc(u[9].id,'¿Qué palabra significa «sí»?',['nein','ja','danke'],1),
mc(u[10].id,'¿Qué palabra significa «no»?',['ja','bitte','nein'],2),
listen(u[5].id,'Escucha y escribe la despedida informal.','Tschüss, bis morgen!'),
write(u[6].id,'Escribe una despedida neutra o formal.','Utiliza la expresión apropiada para una situación formal.','Auf Wiedersehen!')
]),
lesson('Lección 3: Palabras para hablar del día','Aprende los sustantivos del día y relaciónalos con los saludos.','Los sustantivos siempre llevan mayúscula. Aprende cada uno con artículo y plural: der Morgen, die Morgen; der Tag, die Tage; der Abend, die Abende; die Nacht, die Nächte.',[u[11].id,u[12].id,u[13].id,u[14].id],[u[1].id,u[2].id,u[3].id,u[4].id],[
mc(u[11].id,'¿Cuál es el plural correcto de der Morgen?',['die Morgen','die Morgens','der Morgen'],0),
tr(u[12].id,'Traduce «el día, los días» incluyendo artículo y plural.','der Tag, die Tage'),
fill(u[13].id,'Completa: der Abend, die ___.','Abende'),
mc(u[14].id,'¿Cuál es el plural correcto de die Nacht?',['die Nachten','die Nächte','die Nacht'],1),
tr(u[1].id,'Traduce el saludo «¡Buenos días!» de la mañana.','Guten Morgen!'),
order(u[1].id,'Ordena el saludo para Ana por la mañana.',['Anna!','Morgen,','Guten'],['Guten','Morgen,','Anna!']),
mc(u[13].id,'¿Qué sustantivo nombra la tarde-noche?',['der Tag','die Nacht','der Abend'],2),
fill(u[14].id,'Completa el saludo de despedida: Gute ___.','Nacht'),
tr(u[4].id,'Traduce «¡Buenas noches!» al despedirte antes de dormir.','Gute Nacht!'),
mc(u[12].id,'¿Qué significa der Tag, die Tage?',['el día, los días','la mañana, las mañanas','la noche, las noches'],0),
order(u[6].id,'Ordena la despedida formal dirigida a Ana.',['Anna!','Wiedersehen,','Auf'],['Auf','Wiedersehen,','Anna!']),
listen(u[2].id,'Escucha y transcribe el saludo general del día.','Guten Tag!'),
write(u[3].id,'Escribe el saludo adecuado para llegar por la tarde-noche.','Es un saludo, no una despedida antes de dormir.','Guten Abend!'),
mc(u[14].id,'¿Qué sustantivo significa «la noche»?',['der Morgen','die Nacht','der Tag'],1)
]),
lesson('Lección 4: Escuchar y escribir','Reconoce los saludos al escucharlos y escríbelos correctamente.','Presta atención a las mayúsculas de los sustantivos y a la diferencia entre saludos y despedidas. Las respuestas de escucha se transcriben tal como se oyen.',[],u.map(x=>x.id),[
listen(u[0].id,'Escucha y escribe el saludo informal.','Hallo, Anna!'),
listen(u[1].id,'Escucha y escribe el saludo de la mañana.','Guten Morgen!'),
listen(u[6].id,'Escucha y escribe la despedida neutra o formal.','Auf Wiedersehen!'),
mc(u[7].id,'¿Qué expresión comunica agradecimiento?',['danke','nein','bitte'],0),
write(u[2].id,'Escribe el saludo general para el día.','Usa la expresión de dos palabras que incluye Tag.','Guten Tag!'),
write(u[4].id,'Escribe la despedida que se utiliza antes de dormir.','Es una despedida nocturna, no un saludo al llegar.','Gute Nacht!'),
write(u[5].id,'Escribe una despedida informal.','Es una expresión breve y familiar.','Tschüss, bis morgen!'),
fill(u[0].id,'Completa: ___, Anna!','Hallo'),
fill(u[2].id,'Completa: Guten ___.','Tag'),
mc(u[3].id,'¿Qué saludo se utiliza al llegar por la tarde-noche?',['Guten Abend','Gute Nacht','Auf Wiedersehen'],0),
tr(u[7].id,'Traduce «¡Muchas gracias!».','Danke schön!'),
order(u[3].id,'Ordena el saludo adecuado para la tarde-noche.',['Abend!','Guten'],['Guten','Abend!']),
tr(u[6].id,'Traduce «¡Adiós!» usando una despedida neutra o formal.','Auf Wiedersehen!'),
mc(u[5].id,'¿Qué despedida es informal?',['Auf Wiedersehen','Tschüss','Guten Morgen'],1)
]),
lesson('Lección 5: Repaso de la unidad','Mezcla saludos, despedidas, cortesía y vocabulario del día.','Elige la expresión según el momento y el grado de formalidad. Recuerda los artículos, plurales y mayúsculas de los sustantivos.',[],u.map(x=>x.id),[
mc(u[0].id,'¿Qué expresión significa «hola»?',['hallo','danke','nein'],0),
tr(u[1].id,'Traduce el saludo matutino «buenos días».','Guten Morgen'),
fill(u[8].id,'Completa la petición: Ein Wasser, ___.','Bitte'),
order(u[7].id,'Ordena el agradecimiento breve.',['schön!','Danke'],['Danke','schön!']),
listen(u[3].id,'Escucha y escribe el saludo de la tarde-noche.','Guten Abend!'),
mc(u[10].id,'¿Qué palabra expresa una respuesta negativa?',['ja','nein','bitte'],1),
tr(u[12].id,'Traduce «el día, los días» con artículo y plural.','der Tag, die Tage'),
fill(u[11].id,'Completa: der Morgen, die ___.','Morgen'),
order(u[0].id,'Ordena el saludo dirigido a Ana.',['Anna!','Hallo,'],['Hallo,','Anna!']),
listen(u[6].id,'Escucha y transcribe la despedida formal.','Auf Wiedersehen!'),
write(u[2].id,'Escribe el saludo general que se usa durante el día.','Incluye las dos palabras del saludo.','Guten Tag!'),
mc(u[14].id,'¿Cuál es el plural correcto de die Nacht?',['die Nächte','die Nachten','die Nacht'],0),
tr(u[4].id,'Traduce «¡Buenas noches!» como despedida antes de dormir.','Gute Nacht!'),
fill(u[5].id,'Completa la despedida: Tschüss, bis ___.','morgen')
])
],
exercises:[
mc(u[0].id,'¿Qué significa hallo?',['hola','gracias','no'],0),
tr(u[1].id,'Traduce «buenos días» en el saludo matutino.','Guten Morgen'),
fill(u[2].id,'Completa: Guten ___.','Tag'),
order(u[0].id,'Ordena el saludo dirigido a Ana.',['Anna!','Hallo,'],['Hallo,','Anna!']),
mc(u[3].id,'¿Qué saludo corresponde a la tarde-noche?',['Guten Abend','Gute Nacht','Tschüss'],0),
tr(u[4].id,'Traduce «buenas noches» al despedirse antes de dormir.','Gute Nacht!'),
fill(u[5].id,'Completa la despedida informal: ___.','Tschüss'),
mc(u[6].id,'¿Qué expresión es una despedida neutra o formal?',['Danke','Auf Wiedersehen','Bitte'],1),
listen(u[7].id,'Escucha y transcribe el agradecimiento.','Danke schön!'),
write(u[8].id,'Escribe la palabra alemana para pedir algo por favor.','Es una expresión de cortesía de una sola palabra.','Bitte'),
tr(u[12].id,'Traduce «el día, los días» incluyendo artículo y plural.','der Tag, die Tage'),
mc(u[14].id,'¿Cuál es el plural correcto de die Nacht?',['die Nachten','die Nächte','die Nacht'],1),
order(u[6].id,'Ordena la despedida formal.',['Wiedersehen!','Auf'],['Auf','Wiedersehen!']),
mc(u[10].id,'¿Qué palabra significa «no»?',['ja','nein','danke'],1)
]
};
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS['de']=root.GUARDI_CURRICULUM_BLOCKS['de']||{};
root.GUARDI_CURRICULUM_BLOCKS['de'].A1=root.GUARDI_CURRICULUM_BLOCKS['de'].A1||{};
root.GUARDI_CURRICULUM_BLOCKS['de'].A1['01']={units:[unit1]};
})(typeof window!=='undefined'?window:globalThis);
