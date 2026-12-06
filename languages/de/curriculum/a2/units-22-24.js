/* German A2 curriculum batch U22-U24. Vocabulary verification remains explicitly pending. */
(function(root){
'use strict';
const DATA=[
{n:22,title:"Aparatos y tecnología cotidiana",desc:"Utiliza aparatos domésticos y resuelve problemas sencillos de conexión o funcionamiento.",grammar:"Los verbos separables einschalten, ausschalten y herunterladen colocan el prefijo al final en una oración principal. Para indicar el medio o instrumento se usa mit + dativo: mit dem Ladegerät. Funktionieren describe si algo funciona correctamente.",
trap:"En una oración principal, el prefijo separable va al final: Ich schalte den Computer ein.",
v:[
["das Gerät, die Geräte","el aparato / dispositivo","Dieses Gerät ist sehr einfach zu bedienen.","Este aparato es muy fácil de usar."],
["einschalten","encender","Bitte schalten Sie den Bildschirm ein.","Por favor, encienda la pantalla."],
["ausschalten","apagar","Ich schalte das Gerät nach der Arbeit aus.","Apago el aparato después del trabajo."],
["aufladen","cargar (una batería)","Ich muss mein Handy aufladen.","Tengo que cargar mi teléfono."],
["das Ladegerät, die Ladegeräte","el cargador","Hast du mein Ladegerät gesehen?","¿Has visto mi cargador?"],
["der Bildschirm, die Bildschirme","la pantalla","Der Bildschirm ist zu dunkel.","La pantalla está demasiado oscura."],
["die Einstellung, die Einstellungen","el ajuste / configuración","Die Sprache kann man in den Einstellungen ändern.","Se puede cambiar el idioma en la configuración."],
["verbinden","conectar","Ich verbinde den Drucker mit dem Computer.","Conecto la impresora con la computadora."],
["das Passwort, die Passwörter","la contraseña","Ich habe mein Passwort vergessen.","He olvidado mi contraseña."],
["herunterladen","descargar","Du kannst die Datei kostenlos herunterladen.","Puedes descargar el archivo gratis."],
["funktionieren","funcionar","Die Fernbedienung funktioniert nicht.","El control remoto no funciona."],
["die Anleitung, die Anleitungen","el manual / las instrucciones","In der Anleitung steht, wie das Gerät funktioniert.","En el manual se explica cómo funciona el aparato."]
],
lessons:[
["Usar aparatos","Nombra dispositivos y explica para qué sirven.","Gerät es neutro. Zu bedienen es una construcción con zu + infinitivo que expresa facilidad de uso."],
["Encender y apagar","Da instrucciones sencillas para encender o apagar un dispositivo.","Einschalten y ausschalten son separables: el prefijo aparece al final de la oración principal."],
["Baterías y cargadores","Explica que necesitas cargar un teléfono o buscar un cargador.","Aufladen es separable. Mit + dativo indica el instrumento: mit dem Ladegerät."],
["Conexión y configuración","Describe cómo conectar un aparato y cambiar una configuración.","Verbinden puede construirse con mit + dativo. Einstellung es femenino."],
["Problemas y manuales","Explica un problema y busca instrucciones para resolverlo.","Funktionieren suele aparecer en frases negativas; herunterladen es separable."]
]},
{n:23,title:"Aclaraciones y malentendidos",desc:"Pide aclaraciones, explica lo que querías decir y responde con cortesía cuando hay un malentendido.",grammar:"Las expresiones Ich meine..., Was meinst du damit? y Können Sie das wiederholen? ayudan a aclarar mensajes. Widersprechen suele construirse con dativo; sich entschuldigen puede combinarse con für + acusativo para indicar el motivo.",
trap:"Widersprechen rige dativo: Ich widerspreche dir. Para disculparse por algo: sich für etwas entschuldigen.",
v:[
["das Missverständnis, die Missverständnisse","el malentendido","Es gab ein kleines Missverständnis.","Hubo un pequeño malentendido."],
["erklären","explicar","Kannst du das bitte noch einmal erklären?","¿Puedes explicarlo otra vez, por favor?"],
["meinen","querer decir / opinar","Was meinst du mit diesem Satz?","¿Qué quieres decir con esta frase?"],
["wiederholen","repetir","Könnten Sie die Frage bitte wiederholen?","¿Podría repetir la pregunta, por favor?"],
["nachfragen","preguntar para aclarar","Wenn ich etwas nicht verstehe, frage ich nach.","Si no entiendo algo, pregunto para aclararlo."],
["zustimmen","estar de acuerdo","Ich stimme dir vollkommen zu.","Estoy completamente de acuerdo contigo."],
["widersprechen","contradecir / no estar de acuerdo","Ich möchte dir nicht widersprechen.","No quiero contradecirte."],
["sich entschuldigen","disculparse","Ich möchte mich für meinen Fehler entschuldigen.","Quiero disculparme por mi error."],
["höflich","educado / cortés","Bitte bleiben Sie höflich.","Por favor, mantenga la cortesía."],
["deutlich","claramente","Sprich bitte etwas deutlicher.","Por favor, habla un poco más claro."],
["die Aussage, die Aussagen","la afirmación / declaración","Ich habe deine Aussage anders verstanden.","Entendí tu afirmación de otra manera."],
["falsch verstehen","entender mal","Bitte versteh mich nicht falsch.","Por favor, no me malinterpretes."]
],
lessons:[
["Detectar un malentendido","Explica que algo no quedó claro en una conversación.","Missverständnis es neutro. Es gab expresa que ocurrió algo."],
["Explicar lo que quieres decir","Pregunta por el significado de una frase y aclara tu intención.","Meinen se usa para preguntar o explicar qué quiere decir alguien."],
["Pedir que repitan","Solicita que repitan una pregunta o hablen con más claridad.","Wiederholen es un verbo no separable. Deutlich es un adverbio frecuente con sprechen."],
["Mostrar acuerdo o desacuerdo","Expresa acuerdo y desacuerdo de forma respetuosa.","Zustimmen y widersprechen se construyen con dativo: dir, Ihnen."],
["Disculparse con cortesía","Reconoce un error y evita que la otra persona te malinterprete.","Sich entschuldigen für + acusativo indica el motivo de la disculpa."]
]},
{n:24,title:"Deseos, objetivos y decisiones",desc:"Habla de tus deseos, expresa planes y explica por qué eliges una posibilidad.",grammar:"Vorhaben y planen introducen actividades futuras. Sich entscheiden für + acusativo expresa una elección. Hoffen puede construirse con dass: Ich hoffe, dass alles klappt. Vielleicht y wahrscheinlich expresan distintos grados de certeza.",
trap:"Sich entscheiden für rige acusativo: Ich entscheide mich für den Kurs.",
v:[
["der Wunsch, die Wünsche","el deseo","Mein größter Wunsch ist eine lange Reise.","Mi mayor deseo es un viaje largo."],
["das Ziel, die Ziele","la meta / objetivo","Mein Ziel ist es, besser Deutsch zu sprechen.","Mi objetivo es hablar mejor alemán."],
["sich entscheiden für","decidirse por","Ich entscheide mich für den kleineren Tisch.","Me decido por la mesa más pequeña."],
["vorhaben","tener pensado / planear","Was hast du am Wochenende vor?","¿Qué tienes pensado para el fin de semana?"],
["planen","planear","Wir planen einen Besuch bei unseren Freunden.","Planeamos una visita a nuestros amigos."],
["hoffen","esperar / tener esperanza","Ich hoffe, dass das Wetter gut bleibt.","Espero que el tiempo siga bueno."],
["vielleicht","quizás / tal vez","Vielleicht fahren wir im Sommer ans Meer.","Quizás vayamos al mar en verano."],
["wahrscheinlich","probablemente","Der Zug kommt wahrscheinlich später.","Probablemente el tren llegue más tarde."],
["sich leisten","poder permitirse","Dieses Jahr kann ich mir keinen Urlaub leisten.","Este año no puedo permitirme unas vacaciones."],
["schaffen","lograr / conseguir","Mit etwas Übung schaffst du die Prüfung.","Con algo de práctica lograrás el examen."],
["wählen","elegir","Du kannst zwischen zwei Möglichkeiten wählen.","Puedes elegir entre dos posibilidades."],
["die Möglichkeit, die Möglichkeiten","la posibilidad","Gibt es eine andere Möglichkeit?","¿Hay otra posibilidad?"]
],
lessons:[
["Hablar de deseos y metas","Describe algo que quieres conseguir y explica tu objetivo.","Wunsch es masculino y Ziel neutro. Es ist, ... zu + infinitivo expresa un objetivo."],
["Expresar planes","Cuenta qué tienes pensado hacer y cómo lo vas a organizar.","Vorhaben aparece a menudo con was ... vor; planen puede llevar un sustantivo como complemento."],
["Tomar decisiones","Explica por qué eliges una opción entre varias.","Sich entscheiden für + acusativo introduce la opción elegida."],
["Hablar de posibilidades","Expresa esperanza y distintos grados de probabilidad.","Vielleicht expresa posibilidad; wahrscheinlich indica una probabilidad mayor. Hoffen puede introducir una oración con dass."],
["Elegir y alcanzar objetivos","Habla de lo que puedes permitirte y de lo que esperas conseguir.","Sich leisten es reflexivo; schaffen puede significar lograr algo difícil."]
]}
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
root.GUARDI_CURRICULUM_BLOCKS.de.A2['22-24']={units};
})(typeof window!=='undefined'?window:globalThis);
