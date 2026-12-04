(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const mc=(vocabId,prompt,options,answer)=>({vocabId,type:'mc',prompt,options,answer,explanation:'Práctica estructural; pendiente de cotejo lingüístico.'});
const order=(vocabId,prompt,words,correctOrder)=>({vocabId,type:'order',prompt,words,correctOrder,explanation:'Construye la frase con los tokens disponibles.'});
const tr=(vocabId,prompt,answer)=>({vocabId,type:'translate_es_target',prompt,answer,answerLanguage:'it',explanation:'Traduce al italiano.'});
const fill=(vocabId,prompt,answer,acceptedAnswers=[])=>({vocabId,type:'fill',prompt,answer,acceptedAnswers:acceptedAnswers.length?acceptedAnswers:[answer],answerLanguage:'it',explanation:'Completa la frase con la forma italiana adecuada.'});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});

const u1=[
v('it_a1_u1_v01','ciao','hola / adiós informal','Ciao, Marco!','¡Hola, Marco!'),
v('it_a1_u1_v02','buongiorno','buenos días / buenos días y buenas tardes','Buongiorno, signora.','Buenos días, señora.'),
v('it_a1_u1_v03','buonasera','buenas tardes / buenas noches al saludar','Buonasera, Paolo.','Buenas tardes, Paolo.'),
v('it_a1_u1_v04','buonanotte','buenas noches al despedirse o antes de dormir','Buonanotte, Anna.','Buenas noches, Anna.'),
v('it_a1_u1_v05','arrivederci','adiós / hasta luego formal o neutro','Arrivederci, a domani.','Adiós, hasta mañana.'),
v('it_a1_u1_v06','grazie','gracias','Grazie, Maria!','¡Gracias, Maria!'),
v('it_a1_u1_v07','prego','de nada / adelante / por favor en ciertos usos','Grazie. — Prego.','Gracias. — De nada.'),
v('it_a1_u1_v08','per favore','por favor','Un caffè, per favore.','Un café, por favor.'),
v('it_a1_u1_v09','io','yo','Io sono Luis.','Yo soy Luis.'),
v('it_a1_u1_v10','tu','tú','Tu sei Ana.','Tú eres Ana.'),
v('it_a1_u1_v11','sono','soy / estoy','Sono Luis.','Soy Luis.'),
v('it_a1_u1_v12','sei','eres / estás','Sei Ana?','¿Eres Ana?')
];

const u2=[
v('it_a1_u2_v01','chiamarsi','llamarse','Mi chiamo Luis.','Me llamo Luis.'),
v('it_a1_u2_v02','mi chiamo','me llamo','Mi chiamo Ana.','Me llamo Ana.'),
v('it_a1_u2_v03','come','cómo / como','Come ti chiami?','¿Cómo te llamas?'),
v('it_a1_u2_v04','nome','nombre','Il mio nome è Luis.','Mi nombre es Luis.'),
v('it_a1_u2_v05','piacere','encantado / placer','Piacere di conoscerti.','Encantado de conocerte.'),
v('it_a1_u2_v06','di dove','de dónde','Di dove sei?','¿De dónde eres?'),
v('it_a1_u2_v07','essere','ser / estar','Sono di Managua.','Soy de Managua.'),
v('it_a1_u2_v08','sono di','soy de','Sono di Managua.','Soy de Managua.'),
v('it_a1_u2_v09','Nicaragua','Nicaragua','Sono del Nicaragua.','Soy de Nicaragua.'),
v('it_a1_u2_v10','Italia','Italia','Sono d’Italia.','Soy de Italia.'),
v('it_a1_u2_v11','abitare','vivir / residir','Abito a Managua.','Vivo en Managua.'),
v('it_a1_u2_v12','a','en / a','Abito a Managua.','Vivo en Managua.')
];

const u3=[
v('it_a1_u3_v01','mamma','mamá','Mia mamma si chiama Ana.','Mi mamá se llama Ana.'),
v('it_a1_u3_v02','papà','papá','Mio papà si chiama Luis.','Mi papá se llama Luis.'),
v('it_a1_u3_v03','fratello','hermano','Mio fratello vive in Italia.','Mi hermano vive en Italia.'),
v('it_a1_u3_v04','sorella','hermana','Mia sorella è studentessa.','Mi hermana es estudiante.'),
v('it_a1_u3_v05','famiglia','familia','La mia famiglia è grande.','Mi familia es grande.'),
v('it_a1_u3_v06','figlio','hijo','Mio figlio ha cinque anni.','Mi hijo tiene cinco años.'),
v('it_a1_u3_v07','figlia','hija','Mia figlia ha cinque anni.','Mi hija tiene cinco años.'),
v('it_a1_u3_v08','mio','mi / mío masculino singular','Mio fratello è qui.','Mi hermano está aquí.'),
v('it_a1_u3_v09','mia','mi / mía femenino singular','Mia sorella è qui.','Mi hermana está aquí.'),
v('it_a1_u3_v10','miei','mis / míos masculino plural','I miei fratelli sono qui.','Mis hermanos están aquí.'),
v('it_a1_u3_v11','mie','mis / mías femenino plural','Le mie sorelle sono qui.','Mis hermanas están aquí.'),
v('it_a1_u3_v12','genitori','padres','I miei genitori sono a casa.','Mis padres están en casa.')
];

const u1Lessons=[
lesson('Lección 1: Saludos básicos','Reconoce ciao, buongiorno y buonasera en situaciones cotidianas.','Ciao es informal y puede servir para saludar o despedirse; buongiorno y buonasera son saludos según el momento.',u1.slice(0,3).map(x=>x.id),[],[
mc(u1[0].id,'¿Qué significa ciao?',['hola / adiós informal','gracias','buenas noches'],0),
mc(u1[1].id,'¿Qué saludo usarías al llegar por la mañana?',['buonanotte','buongiorno','arrivederci'],1),
tr(u1[2].id,'Traduce «buenas tardes».','buonasera')
]),
lesson('Lección 2: Despedidas y cortesía','Usa despedidas y expresiones básicas de cortesía.','Buonanotte se usa normalmente al despedirse por la noche o antes de dormir; arrivederci es una despedida neutra/formal.',u1.slice(3,8).map(x=>x.id),[],[
mc(u1[3].id,'¿Cuál significa «buenas noches» antes de dormir?',['buonasera','buonanotte','prego'],1),
mc(u1[4].id,'¿Cuál es una despedida neutra o formal?',['arrivederci','grazie','per favore'],0),
tr(u1[5].id,'Traduce «gracias».','grazie'),
fill(u1[7].id,'Completa: Un caffè, ___ favore.','per')
]),
lesson('Lección 3: Yo y tú','Reconoce io y tu y las formas sono y sei.','Io corresponde a «yo» y tu a «tú». En presente: io sono, tu sei.',u1.slice(8,12).map(x=>x.id),[],[
mc(u1[8].id,'¿Qué significa io?',['yo','tú','él'],0),
mc(u1[9].id,'¿Qué significa tu?',['yo','tú','nosotros'],1),
fill(u1[10].id,'Completa: Io ___ Luis.','sono'),
fill(u1[11].id,'Completa: Tu ___ Ana.','sei')
]),
lesson('Lección 4: Miniintercambio','Comprende un intercambio corto con saludo, identidad y despedida.','Combina ciao, io sono, tu sei y arrivederci para formar un intercambio sencillo.',[],[u1[8].id,u1[9].id,u1[4].id],[
order(u1[8].id,'Ordena: «Yo soy Luis».',['Luis','sono','Io'],['Io','sono','Luis']),
order(u1[9].id,'Ordena: «Tú eres Ana».',['Ana','sei','Tu'],['Tu','sei','Ana']),
mc(u1[4].id,'Después de una presentación formal, ¿qué despedida encaja mejor?',['arrivederci','buonanotte','grazie'],0)
]),
lesson('Lección 5: Repaso y producción','Produce una presentación mínima usando saludo, nombre y despedida.','Una presentación inicial puede combinar saludo + io sono + despedida; se prioriza la claridad sobre la variedad.',[],[u1[0].id,u1[6].id,u1[10].id],[
tr(u1[0].id,'Traduce «hola».','ciao'),
tr(u1[6].id,'Traduce «de nada».','prego'),
fill(u1[10].id,'Completa: Io ___ Ana.','sono')
])
];

const u2Lessons=[
lesson('Lección 1: Cómo te llamas','Pregunta y responde el nombre con come ti chiami / mi chiamo.','La expresión fija Come ti chiami? pregunta el nombre; Mi chiamo... responde con el verbo pronominal chiamarsi.',u2.slice(0,4).map(x=>x.id),[],[
mc(u2[2].id,'¿Qué pregunta significa «¿Cómo te llamas?»?',['Come ti chiami?','Di dove sei?','Piacere!'],0),
fill(u2[1].id,'Completa: Mi ___ Luis.','chiamo'),
tr(u2[3].id,'Traduce «nombre».','nome')
]),
lesson('Lección 2: Presentarse','Usa piacere y come ti chiami en un primer encuentro.','Piacere es una fórmula breve de cortesía al conocerse; puede aparecer como respuesta a una presentación.',u2.slice(4,6).map(x=>x.id),[u1[0].id],[
mc(u2[4].id,'¿Qué expresa piacere en un primer encuentro?',['encantado / placer','adiós','por favor'],0),
mc(u2[5].id,'¿Qué significa di dove?',['de dónde','cómo','nombre'],0),
order(u2[2].id,'Ordena: «¿Cómo te llamas?».',['chiami','ti','Come'],['Come','ti','chiami']),
mc(u1[0].id,'¿Qué saludo informal sirve para saludar o despedirse?',['ciao','buongiorno','arrivederci'],0)
]),
lesson('Lección 3: De dónde eres','Pregunta y responde el origen con essere y sono di.','Di dove sei? pregunta el origen; Sono di + lugar expresa «soy de...».',u2.slice(6,10).map(x=>x.id),[],[
fill(u2[7].id,'Completa: ___ di Managua.','Sono'),
tr(u2[8].id,'Traduce «Nicaragua».','Nicaragua'),
tr(u2[9].id,'Traduce «Italia».','Italia'),
mc(u2[6].id,'Completa: Di dove ___?',['sei','sono','è'],0)
]),
lesson('Lección 4: Dónde vives','Expresa dónde vives con abitare y a.','Abito a + ciudad expresa «vivo en...». A se usa aquí delante de nombres de ciudades.',u2.slice(10,12).map(x=>x.id),[u2[7].id],[
fill(u2[10].id,'Completa: ___ a Managua.','Abito'),
fill(u2[11].id,'Completa: Abito ___ Managua.','a'),
order(u2[10].id,'Ordena: «Vivo en Managua».',['Managua','Abito','a'],['Abito','a','Managua']),
mc(u2[7].id,'¿Qué expresión significa «soy de»?',['sono di','abito a','mi chiamo'],0)
]),
lesson('Lección 5: Perfil personal','Integra nombre, origen y residencia en un diálogo breve.','Combina Mi chiamo..., Sono di... y Abito a... para dar tres datos personales básicos.',[],[u2[0].id,u2[7].id,u2[11].id],[
mc(u2[0].id,'¿Qué verbo significa «llamarse»?',['chiamarsi','abitare','essere'],0),
mc(u2[7].id,'¿Qué expresión significa «soy de Managua»?',['Abito a Managua.','Sono di Managua.','Mi chiamo Managua.'],1),
tr(u2[11].id,'Traduce «en / a» en «Abito a Managua».','a')
])
];

const u3Lessons=[
lesson('Lección 1: Familia cercana','Reconoce palabras para mamá, papá, hermano y hermana.','Los nombres de parentesco se usan con posesivos para indicar relaciones familiares: mio fratello, mia sorella.',u3.slice(0,4).map(x=>x.id),[],[
mc(u3[0].id,'¿Qué significa mamma?',['mamá','hermana','hija'],0),
mc(u3[1].id,'¿Qué significa papà?',['padre / papá','hermano','hijo'],0),
tr(u3[2].id,'Traduce «hermano».','fratello'),
tr(u3[3].id,'Traduce «hermana».','sorella')
]),
lesson('Lección 2: La familia','Habla de la familia y de hijos e hijas.','Famiglia es femenino singular. Figlio y figlia distinguen hijo e hija.',u3.slice(4,7).map(x=>x.id),[],[
mc(u3[4].id,'¿Qué significa famiglia?',['familia','padres','hija'],0),
mc(u3[5].id,'¿Qué significa figlio?',['hijo','padre','hermano'],0),
mc(u3[6].id,'¿Qué significa figlia?',['hija','mamá','hermana'],0)
]),
lesson('Lección 3: Posesivos singulares','Relaciona mio y mia con sustantivos masculinos y femeninos singulares.','Mio acompaña aquí a sustantivos masculinos singulares; mia a femeninos singulares.',[u3[7].id,u3[8].id],[u3[2].id,u3[3].id],[
mc(u3[7].id,'¿Cuál completa «___ fratello»?',['mio','mia','mie'],0),
mc(u3[8].id,'¿Cuál completa «___ sorella»?',['mio','miei','mia'],2),
fill(u3[7].id,'Completa: ___ fratello.','mio'),
fill(u3[8].id,'Completa: ___ sorella.','mia'),
tr(u3[2].id,'Traduce «hermano».','fratello'),
tr(u3[3].id,'Traduce «hermana».','sorella')
]),
lesson('Lección 4: Posesivos plurales','Reconoce miei y mie y los relaciona con plurales masculinos y femeninos.','Miei acompaña a plurales masculinos; mie a plurales femeninos en estos ejemplos.',[u3[9].id,u3[10].id],[u3[2].id,u3[3].id],[
mc(u3[9].id,'¿Cuál corresponde a «mis hermanos»?',['miei','mie','mia'],0),
mc(u3[10].id,'¿Cuál corresponde a «mis hermanas»?',['mio','mie','miei'],1),
order(u3[9].id,'Ordena: «Mis hermanos están aquí».',['qui','I','miei','fratelli','sono'],['I','miei','fratelli','sono','qui']),
tr(u3[2].id,'Traduce «hermano».','fratello'),
tr(u3[3].id,'Traduce «hermana».','sorella')
]),
lesson('Lección 5: Presentación de la familia','Describe a dos familiares con posesivos y recupera el perfil personal de U2.','Combina nombres de parentesco, posesivos y frases de identificación/residencia.',[u3[11].id],[u3[4].id],[
mc(u3[11].id,'¿Qué significa genitori?',['padres','hijos','hermanos'],0),
fill(u3[11].id,'Completa: I miei ___ sono a casa.','genitori'),
tr(u3[4].id,'Traduce «familia».','famiglia')
])
];

const unit1={
unitNumber:1,id:'it_a1_u1',title:'Unidad 1: Saludos y primeras presentaciones',
desc:'Saluda, se despide y usa io/tu con essere para presentarte.',
grammar:'Ciao, buongiorno y buonasera son saludos frecuentes; io sono y tu sei forman presentaciones básicas.',
trap:{title:'Ciao no es solo «hola»',detail:'Ciao puede funcionar como saludo o despedida informal. Para una despedida neutra/formal, arrivederci es más apropiado.'},
vocab:u1,lessons:u1Lessons,
exercises:[
mc(u1[0].id,'¿Qué significa ciao?',['hola / adiós informal','gracias','buenas noches'],0),
mc(u1[1].id,'¿Qué saludo usarías por la mañana?',['buonanotte','buongiorno','arrivederci'],1),
mc(u1[2].id,'¿Qué significa buonasera?',['buenas tardes / noches al saludar','buenas noches antes de dormir','gracias'],0),
mc(u1[3].id,'¿Cuándo encaja buonanotte?',['al despedirse por la noche o antes de dormir','al llegar por la mañana','para dar las gracias'],0),
mc(u1[4].id,'¿Cuál es una despedida neutra o formal?',['prego','arrivederci','ciao'],1),
tr(u1[5].id,'Traduce «gracias».','grazie'),
tr(u1[6].id,'Traduce «de nada».','prego'),
fill(u1[7].id,'Completa: Un caffè, ___ favore.','per'),
mc(u1[8].id,'¿Qué significa io?',['yo','tú','él'],0),
mc(u1[9].id,'¿Qué significa tu?',['yo','tú','ella'],1),
fill(u1[10].id,'Completa: Io ___ Luis.','sono'),
fill(u1[11].id,'Completa: Tu ___ Ana.','sei'),
order(u1[8].id,'Ordena: «Yo soy Luis».',['Luis','sono','Io'],['Io','sono','Luis']),
order(u1[9].id,'Ordena: «Tú eres Ana».',['Ana','sei','Tu'],['Tu','sei','Ana']),
tr(u1[0].id,'Traduce «hola».','ciao')
]
};

const unit2={
unitNumber:2,id:'it_a1_u2',title:'Unidad 2: Nombre, origen y residencia',
desc:'Pregunta el nombre, di de dónde eres y expresa dónde vives.',
grammar:'Come ti chiami? pregunta el nombre; Sono di... expresa origen; Abito a... expresa residencia en una ciudad.',
trap:{title:'Di dove no pregunta el nombre',detail:'Come ti chiami? pregunta cómo te llamas. Di dove sei? pregunta de dónde eres.'},
vocab:u2,lessons:u2Lessons,
exercises:[
mc(u2[2].id,'¿Qué significa Come ti chiami?',['¿Cómo te llamas?','¿De dónde eres?','¿Dónde vives?'],0),
fill(u2[1].id,'Completa: Mi ___ Luis.','chiamo'),
tr(u2[3].id,'Traduce «nombre».','nome'),
mc(u2[4].id,'¿Qué expresa piacere en un primer encuentro?',['encantado / placer','adiós','por favor'],0),
mc(u2[5].id,'¿Qué significa di dove?',['de dónde','cómo','nombre'],0),
order(u2[2].id,'Ordena: «¿Cómo te llamas?».',['chiami','ti','Come'],['Come','ti','chiami']),
fill(u2[7].id,'Completa: ___ di Managua.','Sono'),
tr(u2[8].id,'Traduce «Nicaragua».','Nicaragua'),
tr(u2[9].id,'Traduce «Italia».','Italia'),
mc(u2[6].id,'Completa: Di dove ___?',['sei','sono','è'],0),
fill(u2[10].id,'Completa: ___ a Managua.','Abito'),
fill(u2[11].id,'Completa: Abito ___ Managua.','a'),
order(u2[10].id,'Ordena: «Vivo en Managua».',['Managua','Abito','a'],['Abito','a','Managua']),
mc(u2[7].id,'¿Qué frase significa «soy de Managua»?',['Mi chiamo Managua.','Sono di Managua.','Abito di Managua.'],1),
tr(u2[11].id,'Traduce «en / a» en «Abito a Managua».','a')
]
};

const unit3={
unitNumber:3,id:'it_a1_u3',title:'Unidad 3: La familia y los posesivos',
desc:'Habla de familiares cercanos y usa mio, mia, miei y mie.',
grammar:'Mio/mia se usan aquí con singular masculino/femenino; miei/mie con plurales masculino/femenino.',
trap:{title:'El posesivo cambia con el sustantivo',detail:'No memorices mio como «mi» para todos los casos: mio fratello, mia sorella, miei fratelli, mie sorelle.'},
vocab:u3,lessons:u3Lessons,
exercises:[
mc(u3[0].id,'¿Qué significa mamma?',['mamá','hermana','hija'],0),
mc(u3[1].id,'¿Qué significa papà?',['papá','hermano','hijo'],0),
tr(u3[2].id,'Traduce «hermano».','fratello'),
tr(u3[3].id,'Traduce «hermana».','sorella'),
mc(u3[4].id,'¿Qué significa famiglia?',['familia','padres','hija'],0),
mc(u3[5].id,'¿Qué significa figlio?',['hijo','padre','hermano'],0),
mc(u3[6].id,'¿Qué significa figlia?',['hija','mamá','hermana'],0),
mc(u3[7].id,'¿Cuál completa «___ fratello»?',['mio','mia','mie'],0),
mc(u3[8].id,'¿Cuál completa «___ sorella»?',['mio','miei','mia'],2),
mc(u3[9].id,'¿Cuál corresponde a «mis hermanos»?',['miei','mie','mia'],0),
mc(u3[10].id,'¿Cuál corresponde a «mis hermanas»?',['mio','mie','miei'],1),
order(u3[9].id,'Ordena: «Mis hermanos están aquí».',['qui','I','miei','fratelli','sono'],['I','miei','fratelli','sono','qui']),
tr(u3[11].id,'Traduce «padres».','genitori'),
fill(u3[11].id,'Completa: I miei ___ sono a casa.','genitori'),
tr(u3[4].id,'Traduce «familia».','famiglia')
]
};



function ensureItalianA1LessonPractice(units) {
  const vocabById = new Map(units.flatMap(item => item.vocab.map(word => [word.id, word])));
  const previouslyIntroduced = new Set();
  for (const unit of units) {
    for (const [lessonIndex, lesson] of unit.lessons.entries()) {
      const exercises = lesson.exercises || (lesson.exercises = []);
      if (exercises.length >= 12) continue;
      const existingPrompts = new Set(exercises.map(item => String(item.prompt || '').trim().toLocaleLowerCase('it')));
      const ids = [...new Set([...(lesson.vocabIds || []), ...(lesson.reviewVocabIds || []), ...previouslyIntroduced])];
      const pool = ids.map(id => vocabById.get(id)).filter(Boolean);
      const generated = [];
      const add = exercise => {
        const prompt = String(exercise.prompt || '').trim().toLocaleLowerCase('it');
        if (!prompt || existingPrompts.has(prompt)) return;
        existingPrompts.add(prompt);
        generated.push(exercise);
      };
      for (const [wordIndex, word] of pool.entries()) {
        const distractors = unit.vocab
          .filter(item => item.id !== word.id && item.esp && item.esp !== word.esp)
          .map(item => item.esp);
        const uniqueDistractors = [...new Set(distractors)].slice(0, 2);
        if (uniqueDistractors.length >= 2) {
          const options = [word.esp, ...uniqueDistractors];
          const shift = (unit.unitNumber + lessonIndex + wordIndex) % options.length;
          const rotated = options.slice(shift).concat(options.slice(0, shift));
          add({ vocabId: word.id, type: 'mc', prompt: '¿Qué significa «' + word.target + '»?', options: rotated, answer: rotated.indexOf(word.esp), explanation: 'Recupera el significado de la palabra en italiano.' });
        }
        add({ vocabId: word.id, type: 'translate_es_target', prompt: 'Traduce al italiano: «' + word.esp + '».', answer: word.target, answerLanguage: 'it', explanation: 'Recuperación activa de vocabulario.' });
        const escaped = word.target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const expression = new RegExp(escaped, 'i');
        if (word.ex && expression.test(word.ex)) {
          const sentence = word.ex.replace(expression, '___');
          add({ vocabId: word.id, type: 'fill', prompt: 'Completa la frase: ' + sentence, answer: word.target, acceptedAnswers: [word.target], answerLanguage: 'it', explanation: 'Recupera la forma italiana dentro de una frase.' });
        }
        const tokens = String(word.ex || '').trim().split(/\s+/);
        if (tokens.length >= 2 && tokens.length <= 12) {
          const scrambled = tokens.slice(1).concat(tokens[0]);
          add({ vocabId: word.id, type: 'order', prompt: 'Ordena las palabras para reconstruir: «' + word.exEsp + '».', words: scrambled, correctOrder: tokens, explanation: 'Reconstruye una frase completa en italiano.' });
        }
        if (word.exEsp && word.ex && word.exEsp !== word.esp) {
          add({ vocabId: word.id, type: 'translate_es_target', prompt: 'Traduce al italiano la frase: «' + word.exEsp + '».', answer: word.ex, answerLanguage: 'it', explanation: 'Aplica el vocabulario en un contexto completo.' });
          const phraseOptions = [word.exEsp, ...unit.vocab.filter(item => item.id !== word.id && item.exEsp && item.exEsp !== word.exEsp).map(item => item.exEsp)];
          const uniquePhraseOptions = [...new Set(phraseOptions)].slice(0, 3);
          if (uniquePhraseOptions.length === 3) {
            add({ vocabId: word.id, type: 'mc', prompt: '¿Qué comunica la frase «' + word.ex + '»?', options: uniquePhraseOptions, answer: 0, explanation: 'Interpreta el significado de una frase contextualizada.' });
          }
        }
      }
      if (exercises.length + generated.length < 12) {
        throw new Error(unit.id + ' / ' + lesson.title + ': vocabulario disponible insuficiente para llegar a 12 ejercicios sin reutilización artificial.');
      }
      const selected = [];
      for (const type of ['mc', 'order', 'translate_es_target', 'fill']) {
        if (!exercises.some(item => item.type === type)) {
          const index = generated.findIndex(item => item.type === type);
          if (index >= 0) selected.push(generated.splice(index, 1)[0]);
        }
      }
      exercises.push(...selected, ...generated.slice(0, Math.max(0, 12 - exercises.length - selected.length)));
      if (exercises.length < 12) throw new Error(unit.id + ' / ' + lesson.title + ': could not reach 12 distinct exercises.');
      for (const id of lesson.vocabIds || []) previouslyIntroduced.add(id);
    }
  }
}

ensureItalianA1LessonPractice([unit1, unit2, unit3]);
root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS['it']=root.GUARDI_CURRICULUM_BLOCKS['it']||{};
root.GUARDI_CURRICULUM_BLOCKS['it'].A1=root.GUARDI_CURRICULUM_BLOCKS['it'].A1||{};
root.GUARDI_CURRICULUM_BLOCKS['it'].A1['01-03']={units:[unit1,unit2,unit3]};
})(typeof window!=='undefined'?window:globalThis);
