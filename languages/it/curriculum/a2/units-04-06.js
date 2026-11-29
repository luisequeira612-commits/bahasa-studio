(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const mc=(vocabId,prompt,options,answer)=>({vocabId,type:'mc',prompt,options,answer,explanation:'Práctica estructural; pendiente de cotejo lingüístico.'});
const tr=(vocabId,prompt,answer)=>({vocabId,type:'translate_es_target',prompt,answer,answerLanguage:'it',explanation:'Traduce al italiano.'});
const fill=(vocabId,prompt,answer)=>({vocabId,type:'fill',prompt,answer,acceptedAnswers:[answer],answerLanguage:'it',explanation:'Completa la frase con la forma italiana adecuada.'});
const order=(vocabId,prompt,words,correctOrder)=>({vocabId,type:'order',prompt,words,correctOrder,explanation:'Construye la frase con los tokens disponibles.'});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});

const u4=[
v('it_a2_u4_v01','comprare','comprar','Oggi compro la frutta al mercato.','Hoy compro fruta en el mercado.'),
v('it_a2_u4_v02','il prezzo','el precio','Il prezzo è scritto sul cartellino.','El precio está escrito en la etiqueta.'),
v('it_a2_u4_v03','quanto costa?','¿cuánto cuesta?','Quanto costa un chilo di mele?','¿Cuánto cuesta un kilo de manzanas?'),
v('it_a2_u4_v04','un chilo di','un kilo de','Vorrei un chilo di pomodori.','Quisiera un kilo de tomates.'),
v('it_a2_u4_v05','mezzo chilo di','medio kilo de','Prendo mezzo chilo di pere.','Llevo medio kilo de peras.'),
v('it_a2_u4_v06','un etto di','cien gramos de','Vorrei un etto di prosciutto.','Quisiera cien gramos de jamón.'),
v('it_a2_u4_v07','una confezione di','un paquete / envase de','Compro una confezione di pasta.','Compro un paquete de pasta.'),
v('it_a2_u4_v08','fresco','fresco','Il pane è fresco.','El pan está fresco.'),
v('it_a2_u4_v09','economico','económico / barato','Questo negozio è economico.','Esta tienda es económica.'),
v('it_a2_u4_v10','pagare in contanti','pagar en efectivo','Preferisco pagare in contanti.','Prefiero pagar en efectivo.'),
v('it_a2_u4_v11','lo scontrino','el recibo / ticket','Conservo lo scontrino.','Guardo el recibo.'),
v('it_a2_u4_v12','costare','costar','Quanto costa questa bottiglia?','¿Cuánto cuesta esta botella.')
];
const u5=[
v('it_a2_u5_v01','i vestiti','la ropa','Compro i vestiti in centro.','Compro la ropa en el centro.'),
v('it_a2_u5_v02','la taglia','la talla','Che taglia porti?','¿Qué talla usas?'),
v('it_a2_u5_v03','provare','probarse','Posso provare questa giacca?','¿Puedo probarme esta chaqueta?'),
v('it_a2_u5_v04','indossare','llevar puesto / ponerse','Oggi indosso una camicia blu.','Hoy llevo puesta una camisa azul.'),
v('it_a2_u5_v05','stare bene','quedar bien / sentar bien','Questa giacca mi sta bene.','Esta chaqueta me queda bien.'),
v('it_a2_u5_v06','stretto','ajustado / estrecho','Questi pantaloni sono stretti.','Estos pantalones están ajustados.'),
v('it_a2_u5_v07','largo','holgado / ancho','Il vestito è troppo largo.','El vestido está demasiado holgado.'),
v('it_a2_u5_v08','comodo','cómodo','Queste scarpe sono comode.','Estos zapatos son cómodos.'),
v('it_a2_u5_v09','elegante','elegante','Cerco un vestito elegante.','Busco un vestido elegante.'),
v('it_a2_u5_v10','preferire','preferir','Preferisco il colore nero.','Prefiero el color negro.'),
v('it_a2_u5_v11','il camerino','el probador','Il camerino è libero.','El probador está libre.'),
v('it_a2_u5_v12','in saldo','en rebajas / en oferta','Queste scarpe sono in saldo.','Estos zapatos están en oferta.')
];
const u6=[
v('it_a2_u6_v01','sentirsi','sentirse','Oggi mi sento stanco.','Hoy me siento cansado.'),
v('it_a2_u6_v02','avere mal di testa','tener dolor de cabeza','Ho mal di testa da stamattina.','Tengo dolor de cabeza desde esta mañana.'),
v('it_a2_u6_v03','la febbre','la fiebre','Ha la febbre da ieri.','Tiene fiebre desde ayer.'),
v('it_a2_u6_v04','la tosse','la tos','La tosse non passa.','La tos no se pasa.'),
v('it_a2_u6_v05','la farmacia','la farmacia','Vado in farmacia dopo il lavoro.','Voy a la farmacia después del trabajo.'),
v('it_a2_u6_v06','il medico di base','el médico de cabecera','Chiamo il medico di base.','Llamo al médico de cabecera.'),
v('it_a2_u6_v07','l’appuntamento','la cita','Ho un appuntamento alle dieci.','Tengo una cita a las diez.'),
v('it_a2_u6_v08','prenotare','reservar / pedir cita','Devo prenotare una visita.','Tengo que pedir una cita médica.'),
v('it_a2_u6_v09','la ricetta','la receta médica','Il medico prepara la ricetta.','El médico prepara la receta.'),
v('it_a2_u6_v10','riposarsi','descansar','Oggi devo riposarmi.','Hoy tengo que descansar.'),
v('it_a2_u6_v11','prendere una medicina','tomar un medicamento','Prendo una medicina dopo aver parlato con il medico.','Tomo un medicamento después de hablar con el médico.'),
v('it_a2_u6_v12','urgente','urgente','È una richiesta urgente.','Es una solicitud urgente.')
];

const unit4={
unitNumber:4,id:'it_a2_u4',title:'Unidad 4: Compras y cantidades',
desc:'Pregunta precios, pide cantidades y habla de formas sencillas de pago.',
grammar:'Para pedir una cantidad se usa un chilo di, mezzo chilo di y un etto di. Quanto costa? pregunta por el precio; costare concuerda con el sujeto: quanto costa questa bottiglia?',
trap:{title:'Un etto equivale a cien gramos',detail:'Un etto di se usa al comprar cantidades pequeñas, por ejemplo un etto di prosciutto. Mezzo chilo equivale a 500 gramos.'},
vocab:u4,
lessons:[
lesson('Lección 1: Comprar y preguntar precios','Pregunta cuánto cuesta un producto y comprende su precio.','Comprare es un verbo regular en -are. Quanto costa? se usa en singular; il prezzo nombra el importe.',u4.slice(0,3).map(x=>x.id),[],[
tr(u4[0].id,'Traduce «comprar».','comprare'),mc(u4[1].id,'¿Qué significa il prezzo?',['el precio','el recibo','el mercado'],0),tr(u4[2].id,'Traduce «¿cuánto cuesta?».','quanto costa?')
]),
lesson('Lección 2: Pedir cantidades','Pide kilos y medios kilos de productos.','Un chilo di y mezzo chilo di van seguidos de un nombre; mezzo concuerda con chilo, que es masculino.',u4.slice(3,6).map(x=>x.id),[],[
tr(u4[3].id,'Traduce «un kilo de».','un chilo di'),tr(u4[4].id,'Traduce «medio kilo de».','mezzo chilo di'),mc(u4[5].id,'¿Qué cantidad expresa un etto?',['cien gramos','medio kilo','un kilo'],0)
]),
lesson('Lección 3: Paquetes y productos frescos','Pide productos envasados y describe su frescura.','Una confezione di indica un paquete o envase de algo. Fresco concuerda con el sustantivo al que acompaña.',u4.slice(6,9).map(x=>x.id),[],[
tr(u4[6].id,'Traduce «un paquete de».','una confezione di'),tr(u4[7].id,'Traduce «fresco».','fresco'),mc(u4[8].id,'¿Qué significa economico?',['económico','urgente','elegante'],0)
]),
lesson('Lección 4: Pagar y guardar el recibo','Explica cómo pagas y qué haces con el recibo.','Pagare in contanti es una expresión verbal. Lo scontrino es masculino singular y lleva el artículo lo.',u4.slice(9,12).map(x=>x.id),[],[
tr(u4[9].id,'Traduce «pagar en efectivo».','pagare in contanti'),tr(u4[10].id,'Traduce «el recibo».','lo scontrino'),mc(u4[11].id,'¿Qué significa costare?',['costar','comprar','pagar'],0)
]),
lesson('Lección 5: En una tienda','Integra preguntas, cantidades y pago en una compra sencilla.','Repasa las expresiones de cantidad y precio dentro de un intercambio breve.',[],['it_a2_u1_v04','it_a2_u3_v01'],[
mc(u4[2].id,'¿Qué pregunta significa «¿cuánto cuesta?»?',['quanto costa?','un etto di','lo scontrino'],0),tr(u4[3].id,'Traduce «un kilo de».','un chilo di'),mc('it_a2_u1_v04','¿Qué significa ogni giorno?',['todos los días','rara vez','después'],0),mc('it_a2_u3_v01','¿Qué significa il quartiere?',['el barrio','el precio','la ropa'],0)
])
],
exercises:[
tr(u4[0].id,'Traduce «comprar».','comprare'),mc(u4[1].id,'¿Qué significa il prezzo?',['el precio','el recibo','el mercado'],0),tr(u4[2].id,'Traduce «¿cuánto cuesta?».','quanto costa?'),tr(u4[3].id,'Traduce «un kilo de».','un chilo di'),tr(u4[4].id,'Traduce «medio kilo de».','mezzo chilo di'),mc(u4[5].id,'¿Qué cantidad expresa un etto?',['cien gramos','medio kilo','un kilo'],0),tr(u4[6].id,'Traduce «un paquete de».','una confezione di'),tr(u4[7].id,'Traduce «fresco».','fresco'),mc(u4[8].id,'¿Qué significa economico?',['económico','urgente','elegante'],0),tr(u4[9].id,'Traduce «pagar en efectivo».','pagare in contanti'),tr(u4[10].id,'Traduce «el recibo».','lo scontrino'),tr(u4[11].id,'Traduce «costar».','costare'),fill(u4[3].id,'Completa: Vorrei ___ chilo di mele.','un'),order(u4[2].id,'Ordena: «¿Cuánto cuesta esta botella?».',['costa','Quanto','bottiglia','questa'],['Quanto','costa','questa','bottiglia']),mc('it_a2_u1_v04','¿Qué significa ogni giorno?',['todos los días','rara vez','después'],0)
]
};

const unit5={
unitNumber:5,id:'it_a2_u5',title:'Unidad 5: Ropa y preferencias',
desc:'Pregunta por tallas, prueba prendas y expresa preferencias al comprar ropa.',
grammar:'Preferire presenta una forma irregular en algunas personas: io preferisco. Stare bene expresa que una prenda queda bien; el adjetivo concuerda con el nombre: pantaloni stretti, scarpe comode.', 
trap:{title:'Stare bene puede hablar del ajuste',detail:'Questa giacca mi sta bene significa «esta chaqueta me queda bien». No se traduce literalmente como «estar bien» en este contexto.'},
vocab:u5,
lessons:[
lesson('Lección 1: La ropa y las tallas','Nombra la ropa y pregunta qué talla usa alguien.','I vestiti es plural; la taglia es femenino singular. Che taglia porti? pregunta por la talla que usa una persona.',u5.slice(0,2).map(x=>x.id),[],[
tr(u5[0].id,'Traduce «la ropa».','i vestiti'),tr(u5[1].id,'Traduce «la talla».','la taglia'),mc(u5[0].id,'¿Qué significa i vestiti?',['la ropa','la talla','el probador'],0)
]),
lesson('Lección 2: Probarse y ponerse prendas','Pide permiso para probarte una prenda y describe qué llevas puesto.','Provare se usa para probarse una prenda; indossare significa llevar puesta o ponerse ropa.',u5.slice(2,5).map(x=>x.id),[],[
tr(u5[2].id,'Traduce «probarse».','provare'),tr(u5[3].id,'Traduce «llevar puesto».','indossare'),mc(u5[4].id,'En «mi sta bene», ¿qué expresa?',['que me queda bien','que es barato','que está en oferta'],0)
]),
lesson('Lección 3: Cómo queda la ropa','Describe si una prenda queda ajustada o holgada.','Stretto y largo concuerdan con el sustantivo: pantaloni stretti, vestito largo. Troppo intensifica el adjetivo.',u5.slice(5,8).map(x=>x.id),[],[
tr(u5[5].id,'Traduce «ajustado».','stretto'),tr(u5[6].id,'Traduce «holgado».','largo'),mc(u5[7].id,'¿Qué significa comodo?',['cómodo','elegante','estrecho'],0)
]),
lesson('Lección 4: Preferencias y probadores','Expresa qué estilo prefieres y localiza el probador.','Preferire usa preferisco en primera persona singular. Il camerino es el lugar donde se prueban las prendas.',u5.slice(8,11).map(x=>x.id),[],[
tr(u5[8].id,'Traduce «elegante».','elegante'),fill(u5[9].id,'Completa: Io ___ il colore nero.','preferisco'),tr(u5[10].id,'Traduce «el probador».','il camerino')
]),
lesson('Lección 5: Comprar ropa en oferta','Integra preferencias, tallas y ofertas en una tienda.','In saldo indica que un producto está rebajado. Se recupera vocabulario de actividades y lugares ya estudiados.',[u5[11].id],['it_a2_u2_v09','it_a2_u1_v07'],[
tr(u5[11].id,'Traduce «en oferta».','in saldo'),mc(u5[4].id,'¿Qué significa questa giacca mi sta bene?',['esta chaqueta me queda bien','esta chaqueta está en oferta','esta chaqueta es cómoda'],0),mc('it_a2_u2_v09','¿Qué significa il soggiorno?',['la sala','la farmacia','el probador'],0),mc('it_a2_u1_v07','¿Qué significa fare colazione?',['desayunar','probarse ropa','pagar'],0)
])
],
exercises:[
tr(u5[0].id,'Traduce «la ropa».','i vestiti'),tr(u5[1].id,'Traduce «la talla».','la taglia'),tr(u5[2].id,'Traduce «probarse».','provare'),tr(u5[3].id,'Traduce «llevar puesto».','indossare'),mc(u5[4].id,'En «mi sta bene», ¿qué expresa?',['que me queda bien','que es barato','que está en oferta'],0),tr(u5[5].id,'Traduce «ajustado».','stretto'),tr(u5[6].id,'Traduce «holgado».','largo'),tr(u5[7].id,'Traduce «cómodo».','comodo'),tr(u5[8].id,'Traduce «elegante».','elegante'),fill(u5[9].id,'Completa: Io ___ il colore nero.','preferisco'),tr(u5[10].id,'Traduce «el probador».','il camerino'),tr(u5[11].id,'Traduce «en oferta».','in saldo'),order(u5[9].id,'Ordena: «Prefiero el color negro».',['il','Preferisco','nero','colore'],['Preferisco','il','colore','nero']),mc('it_a2_u2_v09','¿Qué significa il soggiorno?',['la sala','la farmacia','el probador'],0),mc('it_a2_u1_v07','¿Qué significa fare colazione?',['desayunar','probarse ropa','pagar'],0)
]
};

const unit6={
unitNumber:6,id:'it_a2_u6',title:'Unidad 6: Salud y citas',
desc:'Describe malestares comunes, contacta con servicios de salud y organiza una cita.',
grammar:'Sentirsi es reflexivo: mi sento. Avere mal di testa expresa un síntoma; prenotare una visita significa pedir o reservar una cita. Las expresiones se practican en situaciones cotidianas sin dar consejos médicos.', 
trap:{title:'Avere mal di testa',detail:'En italiano se usa avere («tener») para expresar dolor: ho mal di testa. La expresión no lleva un artículo delante de mal.'},
vocab:u6,
lessons:[
lesson('Lección 1: Cómo te sientes','Expresa cómo te sientes y nombra un dolor frecuente.','Sentirsi es reflexivo: mi sento. Avere mal di testa se construye con avere.',u6.slice(0,2).map(x=>x.id),[],[
tr(u6[0].id,'Traduce «sentirse».','sentirsi'),tr(u6[1].id,'Traduce «tener dolor de cabeza».','avere mal di testa'),mc(u6[0].id,'¿Cómo se dice «hoy me siento cansado»?',['Oggi mi sento stanco','Oggi ho la ricetta','Oggi prenoto'],0)
]),
lesson('Lección 2: Síntomas comunes','Reconoce palabras frecuentes para hablar de síntomas.','La febbre y la tosse son sustantivos femeninos; se usan con avere o con el verbo essere según la frase.',u6.slice(2,5).map(x=>x.id),[],[
tr(u6[2].id,'Traduce «la fiebre».','la febbre'),tr(u6[3].id,'Traduce «la tos».','la tosse'),mc(u6[4].id,'¿Qué significa la farmacia?',['la farmacia','la cita','la receta'],0)
]),
lesson('Lección 3: El médico y la cita','Nombra al médico y habla de una cita.','Il medico di base es el médico de cabecera. L’appuntamento es masculino y comienza por vocal; se usa el artículo l’.',u6.slice(5,8).map(x=>x.id),[],[
tr(u6[5].id,'Traduce «el médico de cabecera».','il medico di base'),tr(u6[6].id,'Traduce «la cita».','l’appuntamento'),tr(u6[7].id,'Traduce «reservar / pedir cita».','prenotare')
]),
lesson('Lección 4: Recetas y descanso','Comprende palabras relacionadas con una consulta y el descanso.','La ricetta puede referirse a una receta médica; riposarsi es un verbo reflexivo. Prendere una medicina se presenta como expresión de vocabulario, no como recomendación.',u6.slice(8,11).map(x=>x.id),[],[
tr(u6[8].id,'Traduce «la receta médica».','la ricetta'),tr(u6[9].id,'Traduce «descansar».','riposarsi'),tr(u6[10].id,'Traduce «tomar un medicamento».','prendere una medicina')
]),
lesson('Lección 5: Organizar una consulta','Integra síntomas, farmacia y organización de una cita.','Urgente describe una necesidad que requiere atención pronta. Se recupera el lugar farmacia y una secuencia temporal cotidiana.',[u6[11].id],['it_a2_u3_v02','it_a2_u1_v10'],[
tr(u6[11].id,'Traduce «urgente».','urgente'),mc(u6[7].id,'¿Qué significa prenotare una visita?',['pedir una cita médica','tomar el autobús','comprar ropa'],0),mc('it_a2_u3_v02','¿Qué significa la farmacia?',['la farmacia','el ayuntamiento','la biblioteca'],0),mc('it_a2_u1_v10','¿Qué significa tornare a casa?',['volver a casa','sentirse mal','pedir una cita'],0)
])
],
exercises:[
tr(u6[0].id,'Traduce «sentirse».','sentirsi'),tr(u6[1].id,'Traduce «tener dolor de cabeza».','avere mal di testa'),tr(u6[2].id,'Traduce «la fiebre».','la febbre'),tr(u6[3].id,'Traduce «la tos».','la tosse'),tr(u6[4].id,'Traduce «la farmacia».','la farmacia'),tr(u6[5].id,'Traduce «el médico de cabecera».','il medico di base'),tr(u6[6].id,'Traduce «la cita».','l’appuntamento'),tr(u6[7].id,'Traduce «reservar / pedir cita».','prenotare'),tr(u6[8].id,'Traduce «la receta médica».','la ricetta'),tr(u6[9].id,'Traduce «descansar».','riposarsi'),tr(u6[10].id,'Traduce «tomar un medicamento».','prendere una medicina'),tr(u6[11].id,'Traduce «urgente».','urgente'),fill(u6[0].id,'Completa: Oggi mi ___ stanco.','sento'),order(u6[7].id,'Ordena: «Tengo que pedir una cita médica».',['prenotare','Devo','visita','una'],['Devo','prenotare','una','visita']),mc('it_a2_u3_v02','¿Qué significa la farmacia?',['la farmacia','el ayuntamiento','la biblioteca'],0)
]
};

root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS['it']=root.GUARDI_CURRICULUM_BLOCKS['it']||{};
root.GUARDI_CURRICULUM_BLOCKS['it'].A2=root.GUARDI_CURRICULUM_BLOCKS['it'].A2||{};
root.GUARDI_CURRICULUM_BLOCKS['it'].A2['04-06']={units:[unit4,unit5,unit6]};
})(typeof window!=='undefined'?window:globalThis);
