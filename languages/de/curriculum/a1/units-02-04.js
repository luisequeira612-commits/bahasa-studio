(function(root){
'use strict';
const mc=(id,prompt,options,answer=0)=>({vocabId:id,type:'mc',prompt,options,answer,explanation:'Elige la respuesta correcta.'});
const tr=(id,prompt,answer)=>({vocabId:id,type:'translate_es_target',prompt,answer,answerLanguage:'de',explanation:'Traduce al alemán.'});
const fill=(id,prompt,answer)=>({vocabId:id,type:'fill',prompt,answer,acceptedAnswers:[answer],answerLanguage:'de',explanation:'Escribe la forma alemana correcta.'});
const listen=(id,prompt,text)=>({vocabId:id,type:'listen',prompt,audioText:text,answer:text,answerLanguage:'de',explanation:'Escucha y transcribe exactamente.'});
const write=(id,prompt,hint,modelAnswer)=>({vocabId:id,type:'write',prompt,hint,modelAnswer,answerLanguage:'de',explanation:'Escribe una respuesta breve en alemán.'});
const order=(id,prompt,text)=>{const words=text.split(' ');return {vocabId:id,type:'order',prompt,words,correctOrder:words,explanation:'Ordena las palabras para formar la expresión correcta.'};};
const data=[{"n":2,"title":"Presentarse y decir el nombre","desc":"Preséntate, pregunta el nombre de otra persona y utiliza las formas básicas de sein y heißen.","grammar":"Ich heiße… sirve para decir el nombre. Wie heißt du? es informal; Wie heißen Sie? es formal. Sein se conjuga ich bin, du bist, er/sie ist. En alemán, Sie formal siempre lleva mayúscula.","trap":{"title":"Distingue du y Sie","detail":"Du se usa en situaciones informales. Sie, con mayúscula, es la forma formal y lleva el verbo en tercera persona plural."},"words":[["ich","yo","Ich heiße Luis.","Me llamo Luis."],["du","tú","Wie heißt du?","¿Cómo te llamas?"],["Sie","usted","Wie heißen Sie?","¿Cómo se llama usted?"],["heißen","llamarse","Ich heiße Anna.","Me llamo Ana."],["sein","ser / estar","Ich bin Luis.","Soy Luis."],["der Name, die Namen","el nombre, los nombres","Mein Name ist Anna.","Mi nombre es Ana."],["wie","cómo","Wie heißt du?","¿Cómo te llamas?"],["wer","quién","Wer ist das?","¿Quién es?"],["ich heiße","me llamo","Ich heiße Maria.","Me llamo María."],["du heißt","te llamas","Du heißt Peter.","Te llamas Peter."],["er","él","Er ist Paul.","Él es Paul."],["sie","ella","Sie ist Anna.","Ella es Ana."],["ich bin","yo soy / estoy","Ich bin neu hier.","Soy nuevo aquí."],["du bist","tú eres / estás","Du bist nett.","Eres amable."],["Wie heißen Sie?","¿Cómo se llama usted?","Guten Tag! Wie heißen Sie?","¡Buen día! ¿Cómo se llama usted?"]]},{"n":3,"title":"Países, ciudades e idiomas","desc":"Di de dónde eres, dónde vives y qué idiomas hablas.","grammar":"Woher kommst du? pregunta por el origen; Wo wohnst du? pregunta por el lugar de residencia. La preposición aus indica procedencia y se escribe con mayúscula el nombre de los idiomas: Deutsch, Spanisch, Englisch.","trap":{"title":"Woher no es lo mismo que wo","detail":"Woher pregunta de dónde viene alguien. Wo pregunta dónde está o vive."},"words":[["kommen","venir","Ich komme aus Nicaragua.","Vengo de Nicaragua."],["aus","de / desde","Sie kommt aus Deutschland.","Ella viene de Alemania."],["wohnen","vivir / residir","Wir wohnen in Managua.","Vivimos en Managua."],["sprechen","hablar","Ich spreche Spanisch.","Hablo español."],["Deutsch","alemán (idioma)","Ich lerne Deutsch.","Aprendo alemán."],["Spanisch","español (idioma)","Er spricht Spanisch.","Él habla español."],["Englisch","inglés (idioma)","Sie spricht Englisch.","Ella habla inglés."],["das Land, die Länder","el país, los países","Nicaragua ist ein Land.","Nicaragua es un país."],["die Stadt, die Städte","la ciudad, las ciudades","Managua ist eine Stadt.","Managua es una ciudad."],["Nicaragua","Nicaragua","Ich komme aus Nicaragua.","Vengo de Nicaragua."],["Deutschland","Alemania","Anna wohnt in Deutschland.","Ana vive en Alemania."],["Spanien","España","Paul kommt aus Spanien.","Paul viene de España."],["woher","de dónde","Woher kommst du?","¿De dónde eres?"],["wo","dónde","Wo wohnst du?","¿Dónde vives?"],["in","en","Ich wohne in Managua.","Vivo en Managua."]]},{"n":4,"title":"Números, edad y teléfono","desc":"Cuenta del cero al doce, pregunta la edad y comprende números de teléfono.","grammar":"Los números se escriben en una sola palabra hasta zwölf. Para preguntar la edad se usa Wie alt bist du? La respuesta comienza con Ich bin… Jahre alt. Telefonnummer es un sustantivo femenino: die Telefonnummer.","trap":{"title":"La edad en alemán","detail":"En alemán se dice literalmente «soy… años de edad»: Ich bin zwölf Jahre alt, no se traduce palabra por palabra desde el español."},"words":[["null","cero","Meine Nummer beginnt mit null.","Mi número empieza con cero."],["eins","uno","Ich habe eins.","Tengo uno."],["zwei","dos","Zwei und eins sind drei.","Dos y uno son tres."],["drei","tres","Drei Kinder spielen.","Tres niños juegan."],["vier","cuatro","Vier Tage.","Cuatro días."],["fünf","cinco","Fünf Minuten.","Cinco minutos."],["sechs","seis","Sechs Bücher.","Seis libros."],["sieben","siete","Sieben Tage hat eine Woche.","Una semana tiene siete días."],["acht","ocho","Acht Jahre.","Ocho años."],["neun","nueve","Neun Personen.","Nueve personas."],["zehn","diez","Zehn Finger.","Diez dedos."],["elf","once","Elf Jahre alt.","Once años."],["zwölf","doce","Ich bin zwölf Jahre alt.","Tengo doce años."],["wie alt","qué edad","Wie alt bist du?","¿Cuántos años tienes?"],["die Telefonnummer, die Telefonnummern","el número de teléfono, los números de teléfono","Wie ist deine Telefonnummer?","¿Cuál es tu número de teléfono?"]]}];
function buildUnit(d){
 const vocab=d.words.map((w,i)=>({id:'de_a1_u'+d.n+'_v'+String(i+1).padStart(2,'0'),target:w[0],esp:w[1],ex:w[2],exEsp:w[3],verification:{status:'not_checked',sources:[]}}));
 const makeExercises=(indices,label)=>{
  const group=indices.map(i=>vocab[i]);const a=group[0],b=group[1],c=group[2],e=group[3]||a,f=group[4]||b;
  return [
   mc(a.id,'¿Qué significa «'+a.target+'»?',[a.esp,b.esp,c.esp],0),
   tr(b.id,'Traduce: «'+b.esp+'».',b.target),
   fill(c.id,'Escribe en alemán la expresión correspondiente a: «'+c.esp+'».',c.target),
   listen(a.id,'Escucha y transcribe la frase.',a.ex),
   write(b.id,'Escribe en alemán: «'+b.esp+'».','Usa la expresión estudiada.',b.target),
   order(c.id,'Ordena las palabras de esta frase: «'+c.exEsp+'».',c.ex),
   mc(d.words.indexOf(d.words[indices[1]])>=0?b.id:a.id,'Selecciona la expresión alemana para: «'+b.esp+'».',[b.target,a.target,c.target],0),
   tr(a.id,'Traduce la frase: «'+a.exEsp+'».',a.ex),
   listen(c.id,'Escucha y escribe la expresión alemana.',c.target),
   write(e.id,'Redacta la expresión alemana para: «'+e.esp+'».','Cuida la ortografía y las mayúsculas.',e.target),
   fill(f.id,'Completa: escribe la forma alemana de «'+f.esp+'».',f.target),
   order(e.id,'Ordena la frase alemana que expresa: «'+e.exEsp+'».',e.ex),
   mc(f.id,'¿Cuál de estas expresiones corresponde a «'+f.esp+'»?',[f.target,c.target,a.target],0),
   tr(f.id,'Traduce al alemán: «'+f.exEsp+'».',f.ex)
  ];
 };
 const lessons=[
  {title:'Lección 1: '+d.title+' — primeras expresiones',objective:'Reconoce y utiliza las primeras expresiones del tema.',grammar:d.grammar,vocabIds:vocab.slice(0,5).map(v=>v.id),reviewVocabIds:[],exercises:makeExercises([0,1,2,3,4],'uno')},
  {title:'Lección 2: Ampliar el vocabulario',objective:'Comprende y produce nuevas palabras y expresiones del tema.',grammar:d.grammar,vocabIds:vocab.slice(5,10).map(v=>v.id),reviewVocabIds:vocab.slice(0,5).map(v=>v.id),exercises:makeExercises([5,6,7,8,9],'dos')},
  {title:'Lección 3: Usar las expresiones',objective:'Aplica el vocabulario en frases breves y naturales.',grammar:d.grammar,vocabIds:vocab.slice(10,15).map(v=>v.id),reviewVocabIds:vocab.slice(0,10).map(v=>v.id),exercises:makeExercises([10,11,12,13,14],'tres')},
  {title:'Lección 4: Escuchar y construir frases',objective:'Reconoce las expresiones al escucharlas y forma frases correctas.',grammar:d.grammar,vocabIds:[],reviewVocabIds:vocab.map(v=>v.id),exercises:makeExercises([0,5,10,12,14],'cuatro')},
  {title:'Lección 5: Repaso de la unidad',objective:'Integra el vocabulario y las estructuras de toda la unidad.',grammar:d.grammar,vocabIds:[],reviewVocabIds:vocab.map(v=>v.id),exercises:makeExercises([2,7,9,11,13],'cinco')}
 ];
 return {unitNumber:d.n,id:'de_a1_u'+d.n,title:'Unidad '+d.n+': '+d.title,desc:d.desc,grammar:d.grammar,trap:d.trap,vocab,lessons,exercises:makeExercises([0,3,6,9,12],'repaso')};
}
const units=data.map(buildUnit);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.de=root.GUARDI_CURRICULUM_BLOCKS.de||{};
root.GUARDI_CURRICULUM_BLOCKS.de.A1=root.GUARDI_CURRICULUM_BLOCKS.de.A1||{};
root.GUARDI_CURRICULUM_BLOCKS.de.A1['02-04']={units};
})(typeof window!=='undefined'?window:globalThis);
